-- 2026-12-19 (CODE-tune) — časy slov hlasu u uloženého čtení (owner „ano, zapni ukládání časů“; lab docs/eval/2026-12-19-casy-hlasu/).
--
-- Proč: u výkladu (varianta D) appka zlatí část, kterou hlas právě čte. Do té doby to odhadovala z délky textu (o 0,4–1,0 s napřed).
-- elevenlabs-proxy teď bere od ElevenLabs i časy (/with-timestamps, stejná cena) a spočítá začátek každého slova čtení
-- (_shared/voice_casy.ts). U uloženého čtení se časy drží u zámku hlasu, aby je dostalo i další přehrání z úložiště.
-- casy = pole čísel (sekundy, na setiny), jedno na každé slovo čtení; žádný text. NULL = časy nejsou (starý hlas, slova nesedla) →
-- appka odhaduje jako dřív. Tabulku dál píše jen elevenlabs-proxy (service_role); smaže se s účtem (on delete cascade).
-- Proxy funguje i bez sloupce (čte select("*"), časy zapisuje zvlášť) — bez něj jen přehrání z úložiště jede na odhad.
-- Spustit JEDNOU v Supabase → SQL Editor.

alter table public.voice_tickets add column if not exists casy jsonb;

-- Ověření (vrátí 1 řádek: casy | jsonb):
--   select column_name, data_type from information_schema.columns where table_schema = 'public' and table_name = 'voice_tickets' and column_name = 'casy';
