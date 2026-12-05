-- 2026-12-05 (CODE-tune, BACKLOG „credit_ledger.actor je vždy postgres“, owner 2026-12-05 „7. opravit“ k bodu 6 přehledu)
-- Kniha pohybů kreditů (credit_ledger) zapisovala jako autora current_user. Trigger ledger_user_profiles je SECURITY DEFINER (musí být:
-- credit_ledger nemá INSERT pro nikoho), takže current_user uvnitř je vždy vlastník funkce = postgres. Ze 106/106 záznamů (2026-11-02)
-- nešlo poznat, jestli zůstatek změnil server, prohlížeč nebo ruční SQL.
-- Oprava: autor = role z JWT požadavku (auth.role(): service_role / authenticated / anon), bez JWT session_user (SQL editor = postgres).
-- Mění se JEN autor zápisu; co se zapisuje a kdy, zůstává (tělo převzaté beze změny z sql/2026-07-19_credit_ledger.sql).
-- Spustit: Supabase → SQL Editor, celý soubor naráz. Ověření je na konci.

create or replace function public.ledger_user_profiles() returns trigger
language plpgsql security definer set search_path = pg_catalog, public as $$
declare
  v_reason text := coalesce(nullif(current_setting('runar.reason', true), ''), 'unattributed');
  v_ref    text := nullif(current_setting('runar.ref', true), '');
  -- 2026-12-05: kdo změnu udělal. Aktuální role je uvnitř SECURITY DEFINER vždy vlastník (postgres) — proto role z JWT:
  -- service_role = server (edge funkce), authenticated = prohlížeč přihlášeného; bez JWT (SQL editor, psql) session_user.
  v_actor  text := coalesce(nullif(auth.role(), ''), session_user::text);
begin
  if TG_OP = 'INSERT' then
    -- Otevírací zůstatek. free_balance má DEFAULT 1 (balance_migration.sql) — hodnota,
    -- která vznikne bez kódu. Bez tohoto řádku vypadá první čtení jako odečet z ničeho.
    if coalesce(new.free_balance, 0) <> 0 then
      insert into public.credit_ledger(user_id, asset, delta, balance_after, reason, actor)
      values (new.id, 'free', new.free_balance, new.free_balance, 'onboarding', v_actor);
    end if;
    if coalesce(new.credits_balance, 0) <> 0 then
      insert into public.credit_ledger(user_id, asset, delta, balance_after, reason, ref, actor)
      values (new.id, 'credit', new.credits_balance, new.credits_balance, v_reason, v_ref, v_actor);
    end if;
    return new;
  end if;

  if TG_OP = 'DELETE' then
    -- Zánik řádku (delete-account, kaskáda z auth.users, ruka v dashboardu) = uzavírací
    -- položka. Bez ní by zůstatek zmizel beze stopy a součty by přestaly sedět.
    if coalesce(old.credits_balance, 0) <> 0 then
      insert into public.credit_ledger(user_id, asset, delta, balance_after, reason, actor)
      values (old.id, 'credit', -old.credits_balance, 0, 'account_delete', v_actor);
    end if;
    if coalesce(old.free_balance, 0) <> 0 then
      insert into public.credit_ledger(user_id, asset, delta, balance_after, reason, actor)
      values (old.id, 'free', -old.free_balance, 0, 'account_delete', v_actor);
    end if;
    return old;
  end if;

  -- UPDATE
  if new.credits_balance is distinct from old.credits_balance then
    insert into public.credit_ledger(user_id, asset, delta, balance_after, reason, ref, actor)
    values (new.id, 'credit',
            coalesce(new.credits_balance,0) - coalesce(old.credits_balance,0),
            new.credits_balance, v_reason, v_ref, v_actor);
  end if;

  if new.free_balance is distinct from old.free_balance then
    insert into public.credit_ledger(user_id, asset, delta, balance_after, reason, ref, actor)
    values (new.id, 'free',
            coalesce(new.free_balance,0) - coalesce(old.free_balance,0),
            new.free_balance, v_reason, v_ref, v_actor);
  end if;

  -- month_units: při přechodu na nový měsíc se čítač RESETUJE, takže delta NENÍ rozdíl
  -- hodnot — je to celá nová spotřeba. Bez téhle větve by rollover vypadal jako vratka.
  if new.month_units is distinct from old.month_units
     or new.month_key is distinct from old.month_key then
    insert into public.credit_ledger(user_id, asset, delta, balance_after, reason, ref, actor, meta)
    values (new.id, 'month_unit',
            case when new.month_key is distinct from old.month_key
                 then coalesce(new.month_units,0)
                 else coalesce(new.month_units,0) - coalesce(old.month_units,0) end,
            new.month_units, v_reason, v_ref, v_actor,
            jsonb_build_object('month_key', new.month_key,
                               'rollover', (new.month_key is distinct from old.month_key)));
  end if;

  -- Změna tieru mění NÁROK, ne zůstatek → delta 0, ale zapsat se musí:
  -- jinak by pozdější skok ve spotřebě neměl vysvětlení.
  if new.tier is distinct from old.tier then
    insert into public.credit_ledger(user_id, asset, delta, balance_after, reason, ref, actor, meta)
    values (new.id, 'tier', 0, null, v_reason, v_ref, v_actor,
            jsonb_build_object('from', old.tier, 'to', new.tier));
  end if;

  return new;
end $$;

-- ── OVĚŘENÍ (pustit po CREATE) ────────────────────────────────────────────────
-- (1) Funkce už current_user nečte — musí vrátit false:
select pg_get_functiondef('public.ledger_user_profiles()'::regprocedure) like '%current_user%' as cte_current_user;
-- (2) Další pohyb kreditů (čtení v appce) má ve sloupci actor service_role, ne postgres:
-- select at, asset, delta, reason, actor from public.credit_ledger order by at desc limit 5;
