-- ⛔ ZRUŠENO, NESPOUŠTĚT (údržba 2026-12-26): sloupec smazalo sql/2026-11-14_drop_readings_spread_data.sql; spuštění by ho založilo znovu. Soubor zůstává jako záznam.
-- Vrstva D: 3 READINGS spread
-- Adds spread_data column to readings table for multi-rune spreads
ALTER TABLE readings ADD COLUMN IF NOT EXISTS spread_data jsonb;
