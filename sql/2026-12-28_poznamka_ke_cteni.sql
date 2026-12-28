-- 2026-12-28 (CODE-tune) — poznámka ke čtení v deníku (owner T-35 „10. chtel jsem ke cteni.“, DECISIONS 2026-12-28 (7)).
-- Tytéž dva sloupce jako u runy dne (sql/2026-11-17_rune_day_poznamky.sql): co ve mně zůstalo a pozdější ohlédnutí, každý nejvýš 2 000 znaků.
--
-- POZOR na pořadí: tabulka readings měla od založení plošné právo UPDATE pro přihlášené i nepřihlášené (výchozí nastavení Supabase). Dosud nic
-- nedělalo, protože chybělo řádkové pravidlo pro zápis. Kdyby se přidalo jen pravidlo, směl by si člověk přepsat i text, cenu nebo model svého
-- čtení (táž díra jako u user_profiles 2026-07-16). Proto se plošná práva napřed odeberou a vrátí se jen dva sloupce.
-- Čtení ukládá a mění dál jen server (service_role), toho se to netýká. Nic se nemaže.
-- Spustit JEDNOU v Supabase → SQL Editor. Opakované spuštění nevadí.

begin;
alter table public.readings add column if not exists note text check (note is null or char_length(note) <= 2000);
alter table public.readings add column if not exists note_later text check (note_later is null or char_length(note_later) <= 2000);

revoke insert, update, delete, truncate on public.readings from anon, authenticated;
grant update (note, note_later) on public.readings to authenticated;

drop policy if exists readings_update_own_note on public.readings;
create policy readings_update_own_note on public.readings for update to authenticated
  using (auth.uid() = user_id) with check (auth.uid() = user_id);
commit;

-- Ověření: zapisovatelne = note,note_later · anon = (prázdné) · pravidel = 2
select (select string_agg(column_name, ',' order by column_name) from information_schema.column_privileges
         where table_schema = 'public' and table_name = 'readings' and grantee = 'authenticated' and privilege_type in ('UPDATE', 'INSERT')) as zapisovatelne,
       (select string_agg(column_name, ',' order by column_name) from information_schema.column_privileges
         where table_schema = 'public' and table_name = 'readings' and grantee = 'anon' and privilege_type in ('UPDATE', 'INSERT')) as anon,
       (select count(*) from pg_policies where schemaname = 'public' and tablename = 'readings') as pravidel;
