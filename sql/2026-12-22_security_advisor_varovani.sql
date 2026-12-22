-- Security Advisor (snímek ownera 2026-12-22): 0 chyb, 6 varování. Tenhle skript zavře 4 z nich. Spouští owner v SQL Editoru.
-- Nemění data ani chování: pevná cesta hledání u dvou funkcí a odebrané právo spustit funkci, která slouží jen jako trigger.
-- Obě funkce volají jen vestavěné funkce a tabulku s plným jménem (public.allowed_emails), prázdná cesta jim tedy stačí.
-- Trigger při běhu právo EXECUTE volajícího nekontroluje (jen při CREATE TRIGGER), kniha kreditů proto zapisuje dál.
-- Zbylá dvě varování zůstávají vědomě: bug_reports (přihlášený smí poslat hlášení) a Leaked password protection (appka hesla nemá).
begin;
alter function public.hook_before_user_created(jsonb) set search_path = '';
alter function public.ledger_append_only() set search_path = '';
revoke execute on function public.ledger_user_profiles() from public, anon, authenticated;
commit;

-- Kontrola (jen čtení): cizí adresa musí vrátit chybu closed_test, ne spadnout.
select public.hook_before_user_created('{"user":{"email":"nikdo@example.com"}}'::jsonb) as registrace_cizi,
       has_function_privilege('anon', 'public.ledger_user_profiles()', 'execute') as anon_smi_spustit;
