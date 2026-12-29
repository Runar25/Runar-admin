// zkouska_sol.js — P25 (CODE-v4, 2026-12-29): píše sol 6 bez přemýšlení věty 2–4 ze vstupů V4 (řádky 115, 117, 123, 121, 127)?
// Owner 2026-12-29: „zkus to na solu. max 10 cteni. chceme to jen vyzkouset.“ Věta 1 = schválený obraz, model ji nepíše.
// Vstupy pod obrazem (záměr, co fáze sdílejí, co pohyb dává a stojí) jsou NÁVRHY labu, ne schválené texty. Runa se nejmenuje.
//   node docs/eval/2026-12-19-jadro-cteni/sol/zkouska_sol.js --dry     (vypíše zadání, nic nevolá)
'use strict';
const fs = require('fs'), path = require('path'), os = require('os');
const DRY = process.argv.includes('--dry');

const SYSTEM = 'You write one short reading in the voice of a calm rune keeper. Write in English, in the third person, in plain everyday words, one thought per sentence.';

const VZORY = [
  'You set a bowl under the drip and glance up at the loft hatch. As long as a trouble stays manageable, life arranges itself around it. Then a pot joins the bowl, then another, and you stop looking up. What else in the house has a pot under it?',
  'The spoon is half carved when the knife stops. Most plans look smoother from the beginning than from the middle. There is a knot right where the handle was meant to go. What spoon does the wood still leave room for?',
  'The kettle whistles, but the page on the table is only half written. Two things can matter at once and still not fit into the same moment. The chair is pushed back, the whistle dies, and half a sentence stays on the page. When the pen returns to the page, what is left of the line that stopped halfway?',
];

const OBRAZY = {
  K27: {
    obraz: 'On the way up the slope, something starts rubbing inside your boot.',
    ctenar: 'The reader is in the picture and is called "you".',
    zamer: 'What is not looked at stays whatever size it is feared or hoped to be.',
    sdili: 'A person goes on while a thing can still be borne, and arranges their steps around it.',
    dava: 'the pace and the company are kept', stoji: 'the thing may grow while nobody looks',
    a: 'going on while it can still be borne', b: 'stopping, and seeing how big it really is',
  },
  K09: {
    obraz: 'The torch lights only a few steps of the way ahead.',
    ctenar: 'The reader watches; the picture has no "you".',
    zamer: 'Only a little comes into view at a time, and it may be enough to go on with.',
    sdili: 'A person acts on the small part they can see, while the rest stays unknown.',
    dava: 'a next step that is certain', stoji: 'what lies further on is not looked at',
    a: 'going on while it can still be borne', b: 'stopping, and seeing how big it really is',
  },
  K04: {
    obraz: 'The forge glows in the dark shed and the iron takes its shape.',
    ctenar: 'The reader watches; the picture has no "you".',
    zamer: 'A plan meets what it is made of, and both have a say.',
    sdili: 'A person holds a picture of the finished thing and then meets what the material, the time or other people allow.',
    dava: 'a thing that can really exist', stoji: 'some part of what was pictured',
    a: 'the shape as it was imagined', b: 'the shape the material allows',
  },
  K61: {
    obraz: 'The fire is getting low, and the only log within reach is still wet.',
    ctenar: 'The reader watches; the picture has no "you".',
    zamer: 'What is cared for goes on only while somebody feeds it.',
    sdili: 'A person wants a good thing to last and has to choose between staying with it and going for what it needs.',
    dava: 'more of it later', stoji: 'the comfort of this moment',
    a: 'keeping one\'s place', b: 'getting up so it keeps going',
  },
};

// obraz · se vzory? — 4 obrazy × 2 běhy se vzory, 2 běhy bez nich (páka: co dělají vzory)
const POKUSY = [['K27', 1], ['K27', 1], ['K09', 1], ['K09', 1], ['K04', 1], ['K04', 1], ['K61', 1], ['K61', 1], ['K27', 0], ['K61', 0]];

function zadani(k, vzory) {
  const o = OBRAZY[k];
  const casti = [
    'A reading is four sentences that stay with one picture. Sentence 1 is already written. Write sentences 2, 3 and 4.',
    'SENTENCE 1 (already written): ' + o.obraz + '\n' + o.ctenar,
    'WHAT THE READING SAYS: ' + o.zamer,
    'SENTENCE 2: how such a thing goes in a life: what a person does instead, what shows outside and what happens inside, or what it may cost. '
      + 'It speaks of people in general and leaves the turn to sentence 3.\nIt grows from: ' + o.sdili + ' What it gives: ' + o.dava + '. What it may cost: ' + o.stoji + '.',
    'SENTENCE 3: back in the picture, something shifts and another force comes in. It stays between these two: ' + o.a + ' / ' + o.b + '.',
    'SENTENCE 4: an open, impersonal question inside the picture that grows out of sentence 3. It has at least two honest answers.',
  ];
  if (vzory) casti.push('Three approved readings. Learn the craft from them and write your own sentences:\n- ' + VZORY.join('\n- '));
  casti.push('Answer with sentences 2, 3 and 4 only, each on its own line.');
  return casti.join('\n\n');
}

async function sol(user, key) {   // jako claude-proxy: gpt-6-sol, reasoning_effort none
  const res = await fetch('https://api.openai.com/v1/chat/completions', { method: 'POST',
    headers: { 'content-type': 'application/json', authorization: 'Bearer ' + key },
    body: JSON.stringify({ model: 'gpt-6-sol', reasoning_effort: 'none', max_completion_tokens: 300,
      messages: [{ role: 'system', content: SYSTEM }, { role: 'user', content: user }] }) });
  if (!res.ok) throw new Error('sol ' + res.status + ' ' + (await res.text()).slice(0, 200));
  const d = await res.json();
  return { text: String(d.choices[0].message.content || '').trim(), usage: d.usage };
}

(async () => {
  if (DRY) { console.log('SYSTEM: ' + SYSTEM + '\n\n' + zadani('K27', 1) + '\n\n===\n\n' + zadani('K61', 0)); return; }
  const key = fs.readFileSync(path.join(os.homedir(), '.claude', 'runar-openai-key.txt'), 'utf8').trim();
  const out = { kdy: new Date().toISOString(), pokus: 'P25', model: 'gpt-6-sol', effort: 'none', system: SYSTEM, radky: [] };
  const soubor = path.join(__dirname, 'vysledky.json');
  if (fs.existsSync(soubor)) throw new Error('vysledky.json už je — druhý běh by byl další volání, než kolik bylo schváleno');
  for (const [obraz, vzory] of POKUSY) {
    const p = zadani(obraz, vzory), r = await sol(p, key);
    out.radky.push({ obraz, vzory, veta1: OBRAZY[obraz].obraz, prompt: p, text: r.text, usage: r.usage });
    fs.writeFileSync(soubor, JSON.stringify(out, null, 1), 'utf8');
    console.log('\n== ' + obraz + (vzory ? '' : ' · bez vzorů') + ' ==\n' + r.text);
  }
})().catch((e) => { console.error('CHYBA', e.message); process.exit(1); });
