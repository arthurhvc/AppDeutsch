/* Gerador de conjugação alemã. Usa VERB_DATA (data-verbs.js). */
const Conj = (() => {
  const PRON = ['ich', 'du', 'er/sie/es', 'wir', 'ihr', 'sie/Sie'];
  const REFL = ['mich', 'dich', 'sich', 'uns', 'euch', 'sich'];
  const SEP = ['zusammen','gegenüber','entgegen','herunter','hinunter','zurück','weiter','heraus','herein','hinaus','hinein','vorbei','voraus','entlang','spazieren','kennen','statt','fest','fort','teil','fern','nieder','empor','dar','her','hin','los','mit','nach','vor','weg','zu','ab','an','auf','aus','bei','ein','um','durch','wieder','über','unter'].sort((a, b) => b.length - a.length);
  const INSEP = ['miss','emp','ent','zer','ver','be','ge','er'];
  const AMBIG_INSEP = ['über','unter','wider','hinter']; // padrão: inseparável quando desconhecido
  const VOW = /[aeiouäöüy]/;

  const SPECIAL = {
    sein:   {pt:'ser, estar', lvl:'A1', prs:['bin','bist','ist','sind','seid','sind'], prt:['war','warst','war','waren','wart','waren'], k2:['wäre','wärst','wäre','wären','wärt','wären'], k1:['sei','seist','sei','seien','seiet','seien'], imp:{du:'sei', ihr:'seid', Sie:'seien'}, p2:'gewesen', aux:'s'},
    haben:  {pt:'ter', lvl:'A1', prs:['habe','hast','hat','haben','habt','haben'], prt:['hatte','hattest','hatte','hatten','hattet','hatten'], k2:['hätte','hättest','hätte','hätten','hättet','hätten'], k1:['habe','habest','habe','haben','habet','haben'], imp:{du:'hab', ihr:'habt'}, p2:'gehabt', aux:'h'},
    werden: {pt:'tornar-se, ficar', lvl:'A1', prs:['werde','wirst','wird','werden','werdet','werden'], prt:['wurde','wurdest','wurde','wurden','wurdet','wurden'], k2:['würde','würdest','würde','würden','würdet','würden'], k1:['werde','werdest','werde','werden','werdet','werden'], imp:{du:'werde', ihr:'werdet'}, p2:'geworden', aux:'s'},
    wissen: {pt:'saber', lvl:'A1', prs:['weiß','weißt','weiß','wissen','wisst','wissen'], prt:['wusste','wusstest','wusste','wussten','wusstet','wussten'], k2:['wüsste','wüsstest','wüsste','wüssten','wüsstet','wüssten'], k1:['wisse','wissest','wisse','wissen','wisset','wissen'], imp:{du:'wisse', ihr:'wisst'}, p2:'gewusst', aux:'h'},
    tun:    {pt:'fazer', lvl:'A1', prs:['tue','tust','tut','tun','tut','tun'], prt:['tat','tatest','tat','taten','tatet','taten'], k2:['täte','tätest','täte','täten','tätet','täten'], k1:['tue','tuest','tue','tuen','tuet','tuen'], imp:{du:'tu', ihr:'tut'}, p2:'getan', aux:'h'},
    können: {pt:'poder (capacidade)', lvl:'A1', modal:1, prs:['kann','kannst','kann','können','könnt','können'], prt:['konnte','konntest','konnte','konnten','konntet','konnten'], k2:['könnte','könntest','könnte','könnten','könntet','könnten'], k1:['könne','könnest','könne','können','könnet','können'], p2:'gekonnt', aux:'h'},
    müssen: {pt:'ter que, precisar', lvl:'A1', modal:1, prs:['muss','musst','muss','müssen','müsst','müssen'], prt:['musste','musstest','musste','mussten','musstet','mussten'], k2:['müsste','müsstest','müsste','müssten','müsstet','müssten'], k1:['müsse','müssest','müsse','müssen','müsset','müssen'], p2:'gemusst', aux:'h'},
    dürfen: {pt:'poder (permissão)', lvl:'A1', modal:1, prs:['darf','darfst','darf','dürfen','dürft','dürfen'], prt:['durfte','durftest','durfte','durften','durftet','durften'], k2:['dürfte','dürftest','dürfte','dürften','dürftet','dürften'], k1:['dürfe','dürfest','dürfe','dürfen','dürfet','dürfen'], p2:'gedurft', aux:'h'},
    wollen: {pt:'querer', lvl:'A1', modal:1, prs:['will','willst','will','wollen','wollt','wollen'], prt:['wollte','wolltest','wollte','wollten','wolltet','wollten'], k2:['wollte','wolltest','wollte','wollten','wolltet','wollten'], k1:['wolle','wollest','wolle','wollen','wollet','wollen'], p2:'gewollt', aux:'h'},
    sollen: {pt:'dever', lvl:'A1', modal:1, prs:['soll','sollst','soll','sollen','sollt','sollen'], prt:['sollte','solltest','sollte','sollten','solltet','sollten'], k2:['sollte','solltest','sollte','sollten','solltet','sollten'], k1:['solle','sollest','solle','sollen','sollet','sollen'], p2:'gesollt', aux:'h'},
    mögen:  {pt:'gostar de', lvl:'A1', modal:1, prs:['mag','magst','mag','mögen','mögt','mögen'], prt:['mochte','mochtest','mochte','mochten','mochtet','mochten'], k2:['möchte','möchtest','möchte','möchten','möchtet','möchten'], k1:['möge','mögest','möge','mögen','möget','mögen'], p2:'gemocht', aux:'h'}
  };

  /* ---------- leitura da base ---------- */
  const DB = {};
  const LIST = [];
  for (const line of VERB_DATA.split('\n')) {
    if (!line.trim()) continue;
    const f = line.split('|');
    let raw = f[0].trim();
    const refl = raw.startsWith('sich ');
    let v = raw.replace(/^sich /, '');
    let sep = '', insep = '', base = v;
    if (v.includes('+')) { [sep, base] = v.split('+'); }
    if (base.includes('~')) { [insep, base] = base.split('~'); base = base; }
    const inf = v.replace(/[+~]/g, '');
    const key = (refl ? 'sich ' : '') + inf;
    if (DB[key]) continue;
    const e = {key, inf, refl, sep, insep, rest: base, pt: f[1] || '', lvl: f[2] || 'A1',
      prs: f[3] || '', prt: f[4] || '', p2: f[5] || '', aux: f[6] || '', k2: f[7] || '', imp: f[8] || ''};
    DB[key] = e; LIST.push(e);
  }
  for (const k in SPECIAL) { const s = SPECIAL[k]; const e = {key:k, inf:k, refl:false, sep:'', insep:'', rest:k, pt:s.pt, lvl:s.lvl, special:true}; DB[k] = e; LIST.push(e); }

  const known = v => !!(DB[v] || SPECIAL[v]);

  /* ---------- regras ---------- */
  function stemOf(v) {
    if (/[^e](el|er)n$/.test(v) || /^(el|er)n$/.test(v)) return {stem: v.slice(0, -1), el: true};
    if (v.endsWith('en')) return {stem: v.slice(0, -2), el: false};
    if (v.endsWith('n')) return {stem: v.slice(0, -1), el: false};
    return {stem: v, el: false};
  }
  const needsE = s => /[dt]$/.test(s) || /(([^lrmnhaeiouäöüy])|ch)[mn]$/.test(s);
  const sibilant = s => /(s|ß|x|z)$/.test(s);

  function weakCore(v, p2over) {
    const {stem, el} = stemOf(v);
    const e = !el && needsE(stem), sib = !el && sibilant(stem);
    const ich = el ? (stem.endsWith('el') ? stem.slice(0, -2) + 'le' : stem + 'e') : stem + 'e';
    const prs = [ich, el ? stem + 'st' : e ? stem + 'est' : sib ? stem + 't' : stem + 'st', el ? stem + 't' : e ? stem + 'et' : stem + 't', v, e ? stem + 'et' : stem + 't', v];
    const p = stem + (e ? 'ete' : 'te');
    const prt = [p, p + 'st', p, p + 'n', p + 't', p + 'n'];
    const k1 = el ? [ich, stem + 'st', ich, v, stem + 't', v] : [stem + 'e', stem + 'est', stem + 'e', stem + 'en', stem + 'et', stem + 'en'];
    const p2 = p2over || (/ieren$/.test(v) ? stem + 't' : 'ge' + stem + (e ? 'et' : 't'));
    return {prs, prt, k2: prt.slice(), k1, imp: {du: el ? ich : e ? stem + 'e' : stem, ihr: prs[4]}, p2, aux: 'h', weak: true};
  }

  function strongCore(e) {
    const v = e.inf;
    const w = weakCore(v);
    const {stem} = stemOf(v);
    const prs = w.prs.slice();
    if (e.prs) { const [du, er] = e.prs.split(','); prs[1] = du; prs[2] = er; }
    const P = e.prt;
    let prt;
    if (/te$/.test(P)) prt = [P, P + 'st', P, P + 'n', P + 't', P + 'n'];
    else {
      const endE = /e$/.test(P), td = /[td]$/.test(P), sib = sibilant(P);
      prt = [P, (td || sib) ? P + 'est' : P + 'st', P, endE ? P + 'n' : P + 'en', td ? P + 'et' : P + 't', endE ? P + 'n' : P + 'en'];
    }
    const K = e.k2 || P;
    const k2 = /e$/.test(K) ? [K, K + 'st', K, K + 'n', K + 't', K + 'n'] : prt.slice();
    const k1 = [stem + 'e', stem + 'est', stem + 'e', stem + 'en', stem + 'et', stem + 'en'];
    let impDu = e.imp || (needsE(stem) ? stem + 'e' : stem);
    return {prs, prt, k2, k1, imp: {du: impDu, ihr: prs[4]}, p2: e.p2 || w.p2, aux: e.aux || 'h', weak: !e.prt || /te$/.test(P), mixed: !!e.prt && /te$/.test(P) && !/^ge\w+t$/.test(e.p2 || '') ? true : (!!e.prt && /te$/.test(P) && e.k2 && e.k2 !== P)};
  }

  function prefixCore(c, pre) {
    const m = a => a.map(x => pre + x);
    let p2 = c.p2.startsWith('ge') ? c.p2.slice(2) : c.p2;
    return {...c, prs: m(c.prs), prt: m(c.prt), k2: m(c.k2), k1: m(c.k1), imp: c.imp ? {du: c.imp.du && pre + c.imp.du, ihr: c.imp.ihr && pre + c.imp.ihr} : null, p2: pre + p2};
  }

  function specialCore(k) {
    const s = SPECIAL[k];
    return {prs: s.prs.slice(), prt: s.prt.slice(), k2: s.k2.slice(), k1: s.k1.slice(), imp: s.imp || null, p2: s.p2, aux: s.aux, modal: !!s.modal, special: true};
  }

  // núcleo de um verbo SEM prefixo separável
  function core(v) {
    let conf = 'alta';
    if (SPECIAL[v]) return {c: specialCore(v), conf};
    const e = DB[v] || DB['sich ' + v];
    if (e && !e.sep) {
      if (e.prt) return {c: strongCore(e), conf};
      if (e.insep) { const r = known(e.rest) ? core(e.rest) : {c: weakCore(e.rest), conf}; return {c: {...prefixCore(r.c, e.insep), aux: e.aux || r.c.aux}, conf: r.conf}; }
      return {c: {...weakCore(v, e.p2), aux: e.aux || 'h'}, conf};
    }
    for (const pre of [...INSEP, ...AMBIG_INSEP]) {
      const rest = v.slice(pre.length);
      if (v.startsWith(pre) && rest.length > 2 && known(rest)) {
        const r = core(rest); return {c: prefixCore(r.c, pre), conf: 'média', note: pre + '- + ' + rest};
      }
    }
    for (const pre of [...INSEP, ...AMBIG_INSEP]) {
      const rest = v.slice(pre.length);
      if (v.startsWith(pre) && rest.length >= 4 && VOW.test(rest)) {
        return {c: prefixCore(weakCore(rest), pre), conf: 'baixa', note: pre + '- ?'};
      }
    }
    return {c: weakCore(v), conf: 'baixa'};
  }

  function analyze(input) {
    let s = input.trim().toLowerCase().replace(/\s+/g, ' ');
    let refl = /^sich /.test(s);
    let v = s.replace(/^sich /, '');
    let e = (refl && DB['sich ' + v]) || DB[v] || DB['sich ' + v] || null;
    if (e) refl = refl || (e.refl && !DB[v]) || (refl && e.refl);
    let sep = '', note = '', conf = 'alta';
    if (e && e.sep) sep = e.sep;
    else if (!e || (!e.prt && !e.special && !e.insep && !DB[v])) {
      if (!e) {
        for (const p of SEP) {
          const rest = v.slice(p.length);
          if (v.startsWith(p) && rest.length > 2 && (known(rest) || INSEP.some(i => rest.startsWith(i) && known(rest.slice(i.length))))) {
            if (AMBIG_INSEP.includes(p)) continue;
            sep = p; note = p + '- + ' + rest; conf = 'média'; break;
          }
        }
        if (!sep) for (const p of SEP) {
          const rest = v.slice(p.length);
          if (v.startsWith(p) && !AMBIG_INSEP.includes(p) && rest.length >= 5 && /(e[lr]?n)$/.test(rest) && VOW.test(rest.slice(0, -2))) {
            sep = p; note = p + '- ?'; conf = 'baixa'; break;
          }
        }
      }
    }
    const coreInf = sep ? v.slice(sep.length) : v;
    const r = core(coreInf);
    if (!e && r.conf === 'baixa' && !sep) conf = 'baixa';
    else if (!e) conf = conf === 'baixa' || r.conf === 'baixa' ? 'baixa' : 'média';
    note = note || r.note || '';
    let aux = (e && e.aux) || r.c.aux || 'h';
    return {input: s, inf: v, refl, sep, coreInf, c: r.c, aux, entry: e, conf, note};
  }

  /* monta a tabela completa a partir de uma análise */
  function build(a) {
    const {c, sep, refl} = a;
    const auxMain = a.aux[0] === 's' ? 's' : 'h';
    const auxAlt = a.aux.length > 1 ? (a.aux[1] === 's' ? 's' : 'h') : null;
    const AUX = specialCore(auxMain === 's' ? 'sein' : 'haben');
    const WER = specialCore('werden');
    const p2 = (sep || '') + c.p2;
    const inf = (sep || '') + a.coreInf;
    const R = i => refl ? ' ' + REFL[i] : '';
    const S = sep ? ' ' + sep : '';
    const fin = forms => forms.map((f, i) => `${PRON[i]} ${f}${R(i)}${S}`);
    const comp = (auxForms, tail) => auxForms.map((f, i) => `${PRON[i]} ${f}${R(i)} ${tail}`);
    const auxInf = auxMain === 's' ? 'sein' : 'haben';
    const t = [
      {k: 'prs', n: 'Präsens', r: fin(c.prs)},
      {k: 'prt', n: 'Präteritum', r: fin(c.prt)},
      {k: 'perf', n: 'Perfekt', r: comp(AUX.prs, p2)},
      {k: 'plq', n: 'Plusquamperfekt', r: comp(AUX.prt, p2)},
      {k: 'fut1', n: 'Futur I', r: comp(WER.prs, inf)},
      {k: 'fut2', n: 'Futur II', r: comp(WER.prs, p2 + ' ' + auxInf)},
      {k: 'k2', n: 'Konjunktiv II', r: fin(c.k2)},
      {k: 'k2w', n: 'Konjunktiv II (würde)', r: comp(WER.k2, inf)},
      {k: 'k2v', n: 'Konjunktiv II Vergangenheit', r: comp(AUX.k2, p2)},
      {k: 'k1', n: 'Konjunktiv I', r: fin(c.k1)}
    ];
    if (auxMain === 'h' && !refl && !c.modal && !c.special) {
      t.push({k: 'pas', n: 'Passiv Präsens', r: WER.prs.map((f, i) => `${PRON[i]} ${f} ${p2}`)});
      t.push({k: 'pasp', n: 'Passiv Präteritum', r: WER.prt.map((f, i) => `${PRON[i]} ${f} ${p2}`)});
      t.push({k: 'pasf', n: 'Passiv Perfekt', r: specialCore('sein').prs.map((f, i) => `${PRON[i]} ${f} ${p2} worden`)});
    }
    let imp = null;
    if (c.imp && !c.modal) {
      const sieForm = c.imp.Sie || c.prs[3];
      imp = [
        c.imp.du + (refl ? ' dich' : '') + S + '!',
        c.imp.ihr + (refl ? ' euch' : '') + S + '!',
        sieForm + ' Sie' + (refl ? ' sich' : '') + S + '!'
      ];
    }
    const RS = refl ? ' sich' : '';
    const stamm = [(refl ? 'sich ' : '') + inf, 'er ' + c.prs[2] + RS + S, 'er ' + c.prt[2] + RS + S, (auxMain === 's' ? 'ist ' : 'hat ') + (refl ? 'sich ' : '') + p2];
    const e = a.entry;
    return {inf: (refl ? 'sich ' : '') + inf, pt: e ? e.pt : '', lvl: e ? e.lvl : '', aux: auxMain, auxAlt, p2, tenses: t, imp, stamm,
      conf: a.conf, note: a.note, sep, refl, strong: !c.weak, mixed: !!c.mixed, modal: !!c.modal};
  }

  function conjugate(input) { return build(analyze(input)); }

  /* versão a partir dos dados do Wiktionary */
  function fromWiki(input, w) {
    const a = analyze(input);
    const first = x => (x || '').trim().split(/\s+/)[0];
    const erTok = (w.er || '').trim().split(/\s+/);
    let sep = a.sep;
    const last = erTok[erTok.length - 1];
    if (erTok.length > 1 && a.inf.startsWith(last) && last !== 'sich' && SEP.includes(last)) sep = last;
    if (erTok.length === 1) sep = '';
    const coreInf = sep ? a.inf.slice(sep.length) : a.inf;
    let p2 = (w.p2 || '').trim();
    if (sep && p2.startsWith(sep)) p2 = p2.slice(sep.length);
    const e = {inf: coreInf, prs: first(w.du) + ',' + first(w.er), prt: first(w.prt), p2, k2: first(w.k2), imp: first(w.imp)};
    let c;
    if (SPECIAL[coreInf]) c = specialCore(coreInf);
    else c = strongCore(e);
    if (!e.prt) c = {...core(coreInf).c};
    const aux = (w.aux || 'h') + (w.aux2 && w.aux2 !== w.aux ? w.aux2 : '');
    const refl = a.refl || /\bsich\b/.test(w.ich || '') || /\b(mich|dich)\b/.test(w.ich || '');
    return build({...a, sep, coreInf, c, aux, refl, conf: 'wiktionary', note: ''});
  }

  function search(q) {
    q = q.trim().toLowerCase();
    if (!q) return [];
    return LIST.filter(e => e.inf.startsWith(q) || e.key.includes(q) || e.pt.toLowerCase().includes(q)).slice(0, 30);
  }

  return {PRON, LIST, DB, SPECIAL, analyze, conjugate, fromWiki, search, known};
})();
