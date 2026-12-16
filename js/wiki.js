/* Consulta ao Wiktionary alemão (quando online) + áudio do Wikimedia Commons + voz do Android. */
const Wiki = (() => {
  const API = 'https://de.wiktionary.org/w/api.php?action=parse&prop=wikitext&format=json&formatversion=2&origin=*&redirects=1&page=';
  const TTL = 1000 * 60 * 60 * 24 * 60; // 60 dias
  const mem = {};

  function cacheGet(k) {
    if (mem[k]) return mem[k];
    try { const v = JSON.parse(localStorage.getItem('wk3:' + k)); if (v && Date.now() - v.t < TTL) return (mem[k] = v.d); } catch (e) {}
    return undefined;
  }
  function cacheSet(k, d) { mem[k] = d; try { localStorage.setItem('wk3:' + k, JSON.stringify({t: Date.now(), d})); } catch (e) {} }

  async function wikitext(title) {
    const c = cacheGet(title);
    if (c !== undefined) return c;
    if (!navigator.onLine) throw new Error('offline');
    const ctl = new AbortController();
    const tm = setTimeout(() => ctl.abort(), 9000);
    try {
      const r = await fetch(API + encodeURIComponent(title), {signal: ctl.signal});
      const j = await r.json();
      const txt = j && j.parse ? j.parse.wikitext : null;
      const d = txt ? extract(txt) : null;
      cacheSet(title, d);
      return d;
    } finally { clearTimeout(tm); }
  }

  const field = (t, re) => { const m = t.match(re); return m ? m[1].replace(/<[^>]+>/g, '').replace(/\[\[|\]\]/g, '').trim() : ''; };

  // extrai só a seção "Deutsch" e os dados úteis
  function extract(txt) {
    const i = txt.search(/==\s*[^=\n]*\(\{\{Sprache\|Deutsch\}\}\)\s*==/);
    if (i < 0) return null;
    let sec = txt.slice(i);
    const j = sec.slice(5).search(/\n==\s*[^=\n]*\(\{\{Sprache\|/);
    if (j > 0) sec = sec.slice(0, j + 5);
    const out = {};
    const audio = sec.match(/\{\{Audio\|([^}|]+\.(?:ogg|oga|mp3|wav|flac))/i);
    if (audio) out.audio = audio[1].trim();
    const v = sec.match(/\{\{Deutsch Verb Übersicht([\s\S]*?)\n\}\}/);
    if (v) {
      const t = v[1];
      out.verb = {
        ich: field(t, /\|Präsens_ich=([^\n|]*)/), du: field(t, /\|Präsens_du=([^\n|]*)/), er: field(t, /\|Präsens_er, sie, es=([^\n|]*)/),
        prt: field(t, /\|Präteritum_ich=([^\n|]*)/), p2: field(t, /\|Partizip II=([^\n|]*)/), k2: field(t, /\|Konjunktiv II_ich=([^\n|]*)/),
        imp: field(t, /\|Imperativ Singular=([^\n|]*)/), aux: /\|Hilfsverb=\s*sein/.test(t) ? 's' : 'h',
        aux2: /\|Hilfsverb\*=\s*sein/.test(t) ? 's' : /\|Hilfsverb\*=\s*haben/.test(t) ? 'h' : ''
      };
    }
    out.preps = preps(sec);
    out.pt = [...new Set([...sec.matchAll(/\{\{Ü\|pt\|([^}|]+)/g)].map(m => m[1].trim()))].slice(0, 4).join(', ');
    const n = sec.match(/\{\{Deutsch (?:Substantiv|Nachname|Toponym) Übersicht[^\n]*([\s\S]*?)\n\}\}/);
    if (n) {
      const t = n[1];
      const gen = field(t, /\|Genus(?: 1)?=([mfn])/);
      out.noun = {
        g: gen || (/Pluraletantum|\|Genus=0/.test(t) ? 'p' : ''),
        sg: [field(t, /\|Nominativ Singular(?: 1)?=([^\n|]*)/), field(t, /\|Akkusativ Singular(?: 1)?=([^\n|]*)/), field(t, /\|Dativ Singular(?: 1)?=([^\n|]*)/), field(t, /\|Genitiv Singular(?: 1)?=([^\n|]*)/)],
        pl: [field(t, /\|Nominativ Plural(?: 1)?=([^\n|]*)/), field(t, /\|Akkusativ Plural(?: 1)?=([^\n|]*)/), field(t, /\|Dativ Plural(?: 1)?=([^\n|]*)/), field(t, /\|Genitiv Plural(?: 1)?=([^\n|]*)/)]
      };
      if (out.noun.pl.every(x => !x || x === '—' || x === '-')) out.noun.pl = null;
    }
    return out;
  }

  /* preposições: o Wiktionary marca cada sentido com {{K|...|Prä=auf|Kas=Akkusativ|...}} */
  const PREPS = 'an|auf|aus|bei|durch|für|gegen|hinter|in|mit|nach|neben|ohne|über|um|unter|von|vor|zu|zwischen|wegen|gegenüber|bis';
  const CASE = {akkusativ: 'Akk', akk: 'Akk', dativ: 'Dat', dat: 'Dat', genitiv: 'Gen', gen: 'Gen'};
  const clean = x => x.replace(/<ref[^>]*\/>|<ref[\s\S]*?<\/ref>/g, '').replace(/\{\{[^{}]*\}\}/g, '').replace(/\[\[(?:[^|\]]*\|)?([^\]]*)\]\]/g, '$1').replace(/'{2,}/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  function preps(sec) {
    const part = (name) => { const i = sec.indexOf('{{' + name + '}}'); if (i < 0) return ''; const r = sec.slice(i + name.length + 4); const j = r.search(/\n\{\{[A-ZÄÖÜ][^|}]*\}\}\s*\n|\n==/); return j < 0 ? r : r.slice(0, j); };
    const bed = part('Bedeutungen'), bsp = part('Beispiele');
    const exs = bsp.split('\n').map(l => l.match(/^:\[([\d, –-]+)\]\s*(.*)$/)).filter(Boolean).map(m => ({n: m[1], t: clean(m[2])})).filter(e => e.t && e.t.length < 130 && !/^[„"»]/.test(e.t));
    const out = [];
    for (const line of bed.split('\n')) {
      const m = line.match(/^:\[(\d+[a-z]?)\]\s*(.*)$/); if (!m) continue;
      const num = m[1], rest = m[2];
      const k = rest.match(/\{\{K\|([^{}]*(?:\{\{[^{}]*\}\}[^{}]*)*)\}\}/);
      if (!k) continue;
      const prm = {}; k[1].split('|').forEach(x => { const q = x.indexOf('='); if (q > 0) prm[x.slice(0, q).trim()] = x.slice(q + 1).trim(); else prm[x.trim()] = true; });
      const def = clean(rest.replace(k[0], '')).replace(/^[,;:]\s*/, '');
      for (const sfx of ['', '2', '3']) {
        const pr = (prm['Prä' + sfx] || '').toLowerCase();
        if (!pr || !new RegExp('^(' + PREPS + ')$').test(pr)) continue;
        const cs = CASE[(prm['Kas' + sfx] || '').toLowerCase().replace('.', '')] || '';
        const re = new RegExp('(^|[^\\wäöüß])' + pr + '($|[^\\wäöüß])', 'i');
        const ex = exs.find(e => e.n.split(/[, ]+/).includes(num.replace(/[a-z]$/, '')) && re.test(e.t));
        out.push({p: pr, c: cs, refl: !!(prm['refl.'] || prm['refl']), def: def.slice(0, 160), ex: ex ? ex.t : ''});
      }
    }
    if (!out.length) {
      // sem marcação: procura da(r)+preposição ou "preposição + etwas/jemand…" nos exemplos e combinações
      const txt = clean(bsp + '\n' + part('Charakteristische Wortkombinationen'));
      const DAT = ['aus', 'bei', 'mit', 'nach', 'von', 'zu', 'gegenüber'], AKK = ['durch', 'für', 'gegen', 'ohne', 'um', 'bis'];
      const found = {};
      const add = (pr, src) => { pr = pr.toLowerCase(); (found[pr] = found[pr] || []).push(src); };
      for (const m of txt.matchAll(/\b(?:da|wo)r?(an|auf|aus|bei|für|gegen|in|mit|nach|über|um|unter|von|vor|zu)\b/gi)) add(m[1], m[0]);
      for (const m of txt.matchAll(new RegExp('\\b(' + PREPS + ')\\s+(etwas|jemanden|jemandem|jemandes|einer Sache|eine Sache)\\b', 'gi'))) add(m[1], m[0]);
      for (const [pr, srcs] of Object.entries(found)) {
        const ex = exs.find(e => new RegExp('\\b(?:da|wo)r?' + pr + '\\b|\\b' + pr + '\\s', 'i').test(e.t));
        const c = DAT.includes(pr) ? 'Dat' : AKK.includes(pr) ? 'Akk' : /jemandem|einer Sache/.test(srcs.join(' ')) ? 'Dat' : /jemanden|eine Sache/.test(srcs.join(' ')) ? 'Akk' : '';
        out.push({p: pr, c, refl: false, def: '', ex: ex ? ex.t : '', guess: true});
      }
    }
    return out;
  }

  const audioUrl = f => 'https://commons.wikimedia.org/wiki/Special:FilePath/' + encodeURIComponent(f.replace(/ /g, '_'));

  /* ---------- voz ---------- */
  let voices = [];
  function loadVoices() { try { voices = speechSynthesis.getVoices().filter(v => /^de(-|_|$)/i.test(v.lang)); } catch (e) {} return voices; }
  if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
  let player = null;

  function speak(text, opt = {}) {
    if (!('speechSynthesis' in window)) return false;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace(/[!/]/g, ' ').replace(/\s+/g, ' '));
      u.lang = 'de-DE';
      const v = voices.find(x => x.voiceURI === opt.voice) || voices.find(x => /de-DE/i.test(x.lang)) || voices[0];
      if (v) u.voice = v;
      u.rate = opt.rate || 0.9;
      speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }

  // toca a gravação do Commons se existir; senão usa a voz do aparelho
  async function play(title, text, opt = {}) {
    if (opt.recorded && navigator.onLine) {
      try {
        const d = await wikitext(title);
        if (d && d.audio) {
          if (player) player.pause();
          player = new Audio(audioUrl(d.audio));
          await player.play();
          return 'rec';
        }
      } catch (e) {}
    }
    return speak(text || title, opt) ? 'tts' : false;
  }

  return {wikitext, play, speak, loadVoices, get voices() { return voices; }, audioUrl};
})();
