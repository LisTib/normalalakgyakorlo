// A feladatgenerátorok és a lépések ellenőrzése: node tests/verify.js
const fs = require('fs');
const html = fs.readFileSync(require('path').join(__dirname, '..', 'index.html'), 'utf8');
const eng = html.split('// ENGINE START')[1].split('// ENGINE END')[0];
const E = new Function(eng + '; return {TOPICS, makeTask, start, commit, expected, derive, defaultExp, D, dparse, dstr, dshift, deq, isNorm, ddiv, dmul};')();
let bad = 0, count = 0;
const fail = (...a) => { bad++; if (bad < 15) console.log('HIBA', ...a); };
const val = (m, e) => E.dshift(m, e);

for (const t of E.TOPICS.filter(x => x.gen)) for (const L of [1, 2, 3]) for (let i = 0; i < 3000; i++) {
  const q = E.makeTask(t.id, L, ''); count++;
  const tag = t.id + ' L' + L + ' ' + q.key.replace(/<\/?sup>/g, '^');
  if (!E.isNorm(q.ans.m)) fail('az eredmény nem normálalak', tag);
  if (q.kind !== 'conv' && !(E.isNorm(q.A.m) && E.isNorm(q.B.m))) fail('a kiinduló számok nem normálalakúak', tag);
  if (q.kind === 'conv' && E.isNorm(q.A.m) && !q.A.plain) fail('már normálalak', tag);
  if (q.kind === 'div' && E.ddiv(q.A.m, q.B.m) === null) fail('nem véges hányados', tag);
  if (L === 1 && q.kind !== 'conv' && E.derive(q).rows.some(r => /vessző/.test(r.note))) fail('könnyű szinten normálalakra hozás kell', tag);
  // levezetés (mindkét kitevőválasztással)
  const choices = q.kind === 'add' || q.kind === 'sub' ? [q.A.e, q.B.e] : [null];
  for (const ch of choices) {
    const W = E.start(q); let g = 0;
    while (W.stage !== 'done' && g++ < 10) E.commit(W, W.stage === 'align' ? ch : undefined);
    if (W.stage !== 'done') { fail('nem ér véget', tag); continue; }
    if (!(E.deq(W.cur.m, q.ans.m) && W.cur.e === q.ans.e)) fail('rossz eredmény', tag, E.dstr(W.cur.m), W.cur.e);
    if (/NaN|undefined|null/.test(JSON.stringify(W.rows))) fail('hibás megjelenítés', tag);
  }
}
// pontos tizedes műveletek
const chk = (a, b, m) => { if (E.dstr(a) !== b) fail(m, E.dstr(a), b); };
chk(E.dparse('0,00072'), '0,00072', 'dparse');
chk(E.dshift(E.dparse('34,5'), -1), '3,45', 'dshift');
chk(E.ddiv(E.dparse('1,2'), E.dparse('8')), '0,15', 'ddiv');
chk(E.dmul(E.dparse('2,5'), E.dparse('4')), '10', 'dmul');
if (!E.deq(E.dparse('0,50'), E.dparse('0,5'))) fail('deq');

console.log('ellenőrzött feladat:', count, 'hibás:', bad);
process.exit(bad ? 1 : 0);
