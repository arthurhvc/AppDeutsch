/* Substantivos e declinação (artigo + adjetivo + substantivo). Usa NOUN_DATA. */
const Decl = (() => {
  const ART = {de: {m: 'der', f: 'die', n: 'das', p: 'die'}};
  const DEF = {m: ['der', 'den', 'dem', 'des'], f: ['die', 'die', 'der', 'der'], n: ['das', 'das', 'dem', 'des'], p: ['die', 'die', 'den', 'der']};
  const EIN_END = {m: ['', 'en', 'em', 'es'], f: ['e', 'e', 'er', 'er'], n: ['', '', 'em', 'es'], p: ['e', 'e', 'en', 'er']};
  const DER_END = {m: ['er', 'en', 'em', 'es'], f: ['e', 'e', 'er', 'er'], n: ['es', 'es', 'em', 'es'], p: ['e', 'e', 'en', 'er']};
  const ADJ = {
    weak:   {m: ['e', 'en', 'en', 'en'], f: ['e', 'e', 'en', 'en'], n: ['e', 'e', 'en', 'en'], p: ['en', 'en', 'en', 'en']},
    mixed:  {m: ['er', 'en', 'en', 'en'], f: ['e', 'e', 'en', 'en'], n: ['es', 'es', 'en', 'en'], p: ['en', 'en', 'en', 'en']},
    strong: {m: ['er', 'en', 'em', 'en'], f: ['e', 'e', 'er', 'er'], n: ['es', 'es', 'em', 'en'], p: ['e', 'e', 'en', 'er']}
  };
  const DETS = [
    {id: 'def', label: 'der / die / das'},
    {id: 'ein', label: 'ein / eine'},
    {id: 'kein', label: 'kein / keine'},
    {id: 'mein', label: 'mein'}, {id: 'dein', label: 'dein'}, {id: 'sein', label: 'sein'}, {id: 'ihr', label: 'ihr / Ihr'},
    {id: 'unser', label: 'unser'}, {id: 'euer', label: 'euer'},
    {id: 'dieser', label: 'dieser'}, {id: 'welcher', label: 'welcher'}, {id: 'jeder', label: 'jeder'},
    {id: 'none', label: '— (sem artigo)'}
  ];

  const NOUNS = [];
  const BYWORD = {};
  for (const line of NOUN_DATA.split('\n')) {
    if (!line.trim()) continue;
    const [g, w, pl, pt, lvl, flag] = line.split('|');
    const n = {g, w, pl: pl === '-' ? null : pl, pt, lvl, flag: flag || '', id: 'n:' + g + ':' + w};
    NOUNS.push(n);
    (BYWORD[w.toLowerCase()] = BYWORD[w.toLowerCase()] || []).push(n);
  }

  const syll = w => (w.toLowerCase().match(/[aeiouäöüy]+/g) || []).length;
  function nForm(n) {
    if (n.flag.startsWith('n:')) return n.flag.slice(2);
    return n.w.endsWith('e') ? n.w + 'n' : n.w + 'en';
  }
  function genS(n) {
    const w = n.w;
    if (/nis$/.test(w)) return w + 'ses';
    if (/(s|ß|x|z)$/.test(w) || syll(w) === 1) return w + 'es';
    return w + 's';
  }
  // formas do substantivo [Nom, Akk, Dat, Gen]
  function nounForms(n) {
    let sg = null, pl = null;
    if (n.g !== 'p') {
      if (n.flag.startsWith('n')) { const f = nForm(n); sg = [n.w, f, f, n.w === 'Name' ? 'Namens' : f]; }
      else sg = [n.w, n.w, n.w, (n.g === 'f') ? n.w : genS(n)];
    }
    const P = n.g === 'p' ? n.w : n.pl;
    if (P) pl = [P, P, /[ns]$/.test(P) ? P : P + 'n', P];
    return {sg, pl};
  }

  function adjStem(a) {
    a = a.trim().toLowerCase();
    if (!a) return '';
    if (['lila', 'rosa', 'orange', 'prima', 'super', 'extra', 'beige'].includes(a)) return {inv: a};
    if (a === 'hoch') return 'hoh';
    if (/(au|eu)er$/.test(a)) return a.slice(0, -2) + 'r';
    if (/el$/.test(a) && a.length > 3) return a.slice(0, -2) + 'l';
    return a;
  }

  function determiner(det, g, ci) {
    if (det === 'none') return {w: '', kind: 'strong'};
    if (det === 'def') return {w: DEF[g][ci], kind: 'weak', end: DEF[g][ci].slice(1)};
    if (['dieser', 'welcher', 'jeder'].includes(det)) {
      if (det === 'jeder' && g === 'p') return {w: 'alle'.slice(0, 3) + DER_END[g][ci], kind: 'weak', end: DER_END[g][ci]};
      const stem = det.slice(0, -2);
      return {w: stem + DER_END[g][ci], kind: 'weak', end: DER_END[g][ci]};
    }
    if (det === 'ein' && g === 'p') return {w: '', kind: 'strong'};
    let stem = det === 'ihr' ? 'ihr' : det;
    const end = EIN_END[g][ci];
    if (stem === 'euer' && end) stem = 'eur';
    const kind = end ? 'weak' : 'mixed';
    return {w: stem + end, kind: end === '' ? 'mixed' : (g === 'p' ? 'weak' : 'mixedE'), end};
  }

  // tabela completa: linhas = casos, colunas = singular/plural
  function table(n, det, adj) {
    const forms = nounForms(n);
    const st = adjStem(adj || '');
    const rows = [];
    for (let ci = 0; ci < 4; ci++) {
      const row = [];
      for (const num of ['sg', 'pl']) {
        const g = num === 'pl' ? 'p' : n.g;
        const nf = forms[num];
        if (!nf || (num === 'sg' && n.g === 'p')) { row.push(null); continue; }
        const d = determiner(det, g, ci);
        let a = null, aEnd = '';
        if (st) {
          if (st.inv) a = st.inv;
          else {
            let kind = d.kind === 'strong' ? 'strong' : d.kind === 'mixed' ? 'mixed' : 'weak';
            aEnd = ADJ[kind][g][ci];
            a = st;
          }
        }
        row.push({det: d.w, detEnd: d.end || '', adj: a, adjEnd: aEnd, noun: nf[ci], g});
      }
      rows.push(row);
    }
    return rows;
  }

  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    const strip = q.replace(/^(der|die|das)\s+/, '');
    return NOUNS.filter(n => n.w.toLowerCase().startsWith(strip) || n.pt.toLowerCase().includes(q)).slice(0, 30);
  }

  const art = n => n.g === 'p' ? 'die' : ART.de[n.g];

  return {NOUNS, BYWORD, DETS, ADJ, DEF, nounForms, table, search, art, adjStem};
})();
