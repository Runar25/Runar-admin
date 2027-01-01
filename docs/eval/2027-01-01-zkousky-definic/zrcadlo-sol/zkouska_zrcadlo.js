// zkouska_zrcadlo.js — P26 (CODE-v4, 2027-01-01): napíše model appky (gpt-6-sol bez přemýšlení) Zrcadlo k hotovému čtení?
// Owner 2027-01-01 k V-206: „ano, pusť obojí, pět run i živá Zrcadla. napred mi ale rekni jak chces presne zacit!“ — pouští se až po ano k plánu (lab §11).
// Model dostane Rúnarovu postavu z appky, celé čtení a jednu otázku. Nedostane napětí, jméno runy, vzorové Zrcadlo ani zakázaná slova (H241, H253).
// Zadání se skládá a vypisuje v zadani_zrcadlo.js; tenhle soubor volá model (10×) a podruhé se nepustí.
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const Z = require('./zadani_zrcadlo.js');

async function sol(system, user, key) {   // jako claude-proxy: gpt-6-sol, reasoning_effort none
  const res = await fetch('https://api.openai.com/v1/chat/completions', { method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key },
    body: JSON.stringify({ model: 'gpt-6-sol', reasoning_effort: 'none', max_completion_tokens: 300,
      messages: [{ role: 'system', content: system }, { role: 'user', content: user }] }) });
  if (!res.ok) throw new Error('sol ' + res.status + ' ' + (await res.text()).slice(0, 200));
  const d = await res.json();
  return { text: String(d.choices[0].message.content || '').trim(), usage: d.usage };
}

(async () => {
  const c = Z.appka(), system = Z.postava(c);
  const soubor = path.join(__dirname, 'vysledky.json');
  if (fs.existsSync(soubor)) throw new Error('vysledky.json už je — druhý běh by byl další volání, než kolik bylo schváleno');
  const key = fs.readFileSync(path.join(os.homedir(), '.claude', 'runar-openai-key.txt'), 'utf8').trim();
  const out = { kdy: new Date().toISOString(), pokus: 'P26', model: 'gpt-6-sol', effort: 'none', system, radky: [] };
  for (const klic of Object.keys(Z.CTENI)) for (const rameno of Z.RAMENA) {
    const p = Z.zadani(Z.cteni(c, klic), rameno), r = await sol(system, p, key);
    out.radky.push({ klic, rameno, psane: Z.CTENI[klic], prompt: p, text: r.text, usage: r.usage });
    fs.writeFileSync(soubor, JSON.stringify(out, null, 1), 'utf8');
    console.log('\n== ' + klic + ' · ' + rameno + ' ==\n' + r.text);
  }
})().catch((e) => { console.error('CHYBA', e.message); process.exit(1); });
