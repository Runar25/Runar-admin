-- 2026-12-27 (CODE-tune) — stropy délky u textů, které smí psát prohlížeč (owner T-19 „ano“, druhá část zkoušky odolnosti).
--
-- Proč: zkouška scripts/utils/zkouska_odolnosti.js na zkušební kopii uložila jméno o milionu znaků. Databáze má na všechno 500 MB,
-- takže jeden přihlášený člověk s upraveným prohlížečem by ji zaplnil a appka by přestala ukládat všem.
-- Stropy jsou daleko nad skutečností: nejdelší hodnoty v produkci 2026-12-27 byly jméno 12, text životní runy 1 750, popis obrazovky 74,
-- prohlížeč 137 znaků, poznámka 677. Appka sama pustí jméno do 40 a jméno stromu do 60 znaků.
-- Nic se nemaže ani nemění; kdyby nějaký řádek strop překročil, skript skončí chybou a neudělá nic.
-- Spustit JEDNOU v Supabase → SQL Editor.

begin;
alter table public.user_profiles
  add constraint user_profiles_delky_chk check (
    char_length(name) <= 120 and char_length(tree_name) <= 120 and char_length(life_rune_text) <= 10000
    and char_length(lang) <= 10 and char_length(life_rune_lang) <= 10 and char_length(address_gender) <= 10);
alter table public.bug_reports
  add constraint bug_reports_delky_chk check (
    char_length(tester) <= 320 and char_length(i18n_key) <= 300 and char_length(screen_context) <= 1000
    and char_length(locale) <= 40 and char_length(app_version) <= 100 and char_length(user_agent) <= 1000 and char_length(notes) <= 10000);
commit;

-- Ověření (vrátí 2 řádky):
--   select conname from pg_constraint where conname in ('user_profiles_delky_chk', 'bug_reports_delky_chk');
