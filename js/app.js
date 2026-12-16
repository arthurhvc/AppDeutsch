{
/* ======================= utilidades e estado ======================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
const APP_VERSION = '1.2.5';
const LVLS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const store = {
  get(k, d) { try { const v = localStorage.getItem('app.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('app.' + k, JSON.stringify(v)); } catch (e) {} }
};
const S = Object.assign({lang: 'pt', level: 'B1', all: false, online: true, recorded: true, voice: '', rate: 0.9, fcDeck: 'verb', fcDir: 'de', fcSize: 30, quiz: ['gender', 'case', 'adj', 'conj', 'perf']}, store.get('settings', {}));
const saveS = () => store.set('settings', S);
const fav = new Set(store.get('fav', []));
const saveFav = () => store.set('fav', [...fav]);
let srs = store.get('srs', {});
const saveSrs = () => store.set('srs', srs);
const today = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const addDays = n => { const d = new Date(); d.setDate(d.getDate() + n); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
const rnd = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const lvlOk = l => S.all || LVLS.indexOf(l || 'A1') <= LVLS.indexOf(S.level);
const lvlIn = l => LVLS.indexOf(l || 'A1') <= LVLS.indexOf(S.level); // treino sempre respeita o nível

/* ======================= textos da interface ======================= */
const T = {
  pt: {
    tabDecl: 'Tabelas', tabVerb: 'Verbos', tabStruct: 'Estruturas', tabExtra: 'Extras', tabTrain: 'Treino',
    declHero: 'Declinação', declHeroSub: 'Artigos, pronomes, adjetivos e substantivos nos 4 casos.',
    builder: 'Monte a sua tabela', builderSub: 'Escolha artigo, adjetivo e substantivo e veja todos os casos.',
    det: 'Artigo', adj: 'Adjetivo (opcional)', noun: 'Substantivo', nounPh: 'ex.: Tisch, Frau, Kind…',
    topics: 'Tópicos', verbPh: 'Digite um verbo (ex.: fahren, sich freuen)', conjugate: 'Conjugar',
    allTenses: 'Todos', imperative: 'Imperativo', stamm: 'Formas principais',
    strong: 'irregular', weak: 'regular', mixed: 'misto', modal: 'modal', sep: 'separável', refl: 'reflexivo',
    auxH: 'Perfekt com haben', auxS: 'Perfekt com sein', auxBoth: 'também com',
    confLow: 'Este verbo não está na lista do app. As formas foram calculadas pelas regras dos verbos regulares e podem estar erradas se ele for irregular.',
    confMid: 'Formas deduzidas a partir de um verbo conhecido da lista. Confira se tiver dúvida.',
    checkWiki: 'Consultar Wiktionary', fromWiki: 'Formas conferidas no Wiktionary', offlineWiki: 'Não foi possível consultar o Wiktionary agora (sem internet?).',
    notFoundWiki: 'O Wiktionary não tem tabela para esta palavra.', loadingWiki: 'Consultando o Wiktionary…',
    browse: 'Lista de verbos', fAll: 'Todos', fStrong: 'Irregulares', fSep: 'Separáveis', fRefl: 'Reflexivos', fFav: 'Favoritos',
    search: 'Buscar', searchPh: 'Buscar verbo, substantivo ou tema', verbs: 'Verbos', nouns: 'Substantivos', themes: 'Temas',
    searchWiki: 'Procurar no Wiktionary', nothing: 'Nada encontrado.',
    plural: 'Plural', noPlural: 'sem plural', onlyPlural: 'só plural', declTable: 'Declinação',
    settings: 'Configurações', lang: 'Idioma da interface', level: 'Meu nível', levelS: 'Filtra listas, temas, flashcards e quiz',
    showAll: 'Mostrar conteúdo de todos os níveis', showAllS: 'Flashcards e quiz continuam no seu nível',
    voice: 'Voz alemã', voiceS: 'Voz do próprio Android', rate: 'Velocidade da fala', test: 'Testar',
    noVoice: 'Nenhuma voz alemã encontrada. No Android: Configurações › Acessibilidade › Saída de texto para fala › instale "Alemão".',
    online: 'Consultar o Wiktionary quando online', onlineS: 'Para verbos e substantivos que não estão na lista',
    recorded: 'Usar pronúncias gravadas (Wikimedia)', recordedS: 'Quando online; sem internet usa a voz do aparelho',
    data: 'Dados', resetFc: 'Zerar progresso dos flashcards', clearCache: 'Limpar cache do Wiktionary', done: 'Feito.',
    about: 'Sobre', aboutTxt: 'Dados online: Wiktionary (de.wiktionary.org), licença CC BY-SA 4.0. Pronúncias: Wikimedia Commons, licença indicada em cada arquivo. Funciona offline depois da primeira abertura.',
    install: 'Instalar o app', installed: 'App instalado',
    fc: 'Flashcards', quiz: 'Quiz', deckVerb: 'Verbos', deckNoun: 'Substantivos', deckFav: 'Favoritos',
    dirDe: 'Alemão → Português', version: 'Versão', checkUpd: 'Procurar atualização', updChecking: 'Verificando…', updFound: 'Atualizando para a versão', updNone: 'Você já tem a versão mais recente.', updDone: 'App atualizado para a versão', undo: 'Voltar', prevAns: 'Você tinha marcado', fcMore: 'Mais cards', fcSize: 'Cards por sessão de flashcards', fcSizeS: 'Revisões pendentes entram primeiro', allCards: 'Todos', dirPt: 'Português → Alemão', tapFlip: 'Toque para virar', again: 'Errei', hard: 'Difícil', good: 'Acertei',
    sNew: 'novos', sDue: 'para revisar', sKnown: 'dominados', fcDone: 'Nada para revisar agora. Volte amanhã ou mude o baralho.', fcEmpty: 'Este baralho está vazio. Marque palavras com ★ para criar seus favoritos.',
    qGender: 'Artigo', qCase: 'Casos', qAdj: 'Adjetivos', qConj: 'Conjugação', qPerf: 'Perfekt',
    qStart: 'Começar', qNext: 'Próxima', qAgain: 'Nova rodada', qScore: 'Você acertou', qOf: 'de',
    qWhichArt: 'Qual é o artigo?', qFill: 'Complete', qEnd: 'Qual terminação?', qWhichForm: 'Qual é a forma correta?', qPerfQ: 'Perfekt (er/sie/es):',
    right: 'Certo!', wrong: 'Errado.', level_: 'Nível', favAdd: 'Adicionado aos favoritos', favDel: 'Removido dos favoritos',
    noAudio: 'Não há voz alemã instalada neste aparelho.', tapRow: 'Toque numa linha para ouvir.', back: 'Voltar',
    sgl: 'Singular', custom: 'Outro (digite e escolha o gênero)', gender: 'Gênero', preps: 'Com preposição', prepGuess: 'Caso não indicado: veja o exemplo.', prepSrc: 'Definições e exemplos em alemão do Wiktionary (CC BY-SA). Toque no exemplo para ouvir.'
  },
  de: {
    tabDecl: 'Tabellen', tabVerb: 'Verben', tabStruct: 'Satzbau', tabExtra: 'Extras', tabTrain: 'Üben',
    declHero: 'Deklination', declHeroSub: 'Artikel, Pronomen, Adjektive und Nomen in allen 4 Fällen.',
    builder: 'Eigene Tabelle', builderSub: 'Wähle Artikel, Adjektiv und Nomen und sieh alle Fälle.',
    det: 'Artikel', adj: 'Adjektiv (optional)', noun: 'Nomen', nounPh: 'z. B. Tisch, Frau, Kind…',
    topics: 'Themen', verbPh: 'Verb eingeben (z. B. fahren, sich freuen)', conjugate: 'Konjugieren',
    allTenses: 'Alle', imperative: 'Imperativ', stamm: 'Stammformen',
    strong: 'unregelmäßig', weak: 'regelmäßig', mixed: 'gemischt', modal: 'Modalverb', sep: 'trennbar', refl: 'reflexiv',
    auxH: 'Perfekt mit haben', auxS: 'Perfekt mit sein', auxBoth: 'auch mit',
    confLow: 'Dieses Verb steht nicht in der Liste. Die Formen wurden nach den Regeln für regelmäßige Verben gebildet und können falsch sein.',
    confMid: 'Formen von einem bekannten Verb abgeleitet. Im Zweifel prüfen.',
    checkWiki: 'Im Wiktionary prüfen', fromWiki: 'Formen aus dem Wiktionary', offlineWiki: 'Wiktionary gerade nicht erreichbar (offline?).',
    notFoundWiki: 'Im Wiktionary gibt es keine Tabelle für dieses Wort.', loadingWiki: 'Wiktionary wird abgefragt…',
    browse: 'Verbliste', fAll: 'Alle', fStrong: 'Unregelmäßig', fSep: 'Trennbar', fRefl: 'Reflexiv', fFav: 'Favoriten',
    search: 'Suchen', searchPh: 'Verb, Nomen oder Thema suchen', verbs: 'Verben', nouns: 'Nomen', themes: 'Themen',
    searchWiki: 'Im Wiktionary suchen', nothing: 'Nichts gefunden.',
    plural: 'Plural', noPlural: 'kein Plural', onlyPlural: 'nur Plural', declTable: 'Deklination',
    settings: 'Einstellungen', lang: 'Sprache der Oberfläche', level: 'Mein Niveau', levelS: 'Filtert Listen, Themen, Karteikarten und Quiz',
    showAll: 'Inhalte aller Niveaus zeigen', showAllS: 'Karteikarten und Quiz bleiben auf deinem Niveau',
    voice: 'Deutsche Stimme', voiceS: 'Stimme des Android-Geräts', rate: 'Sprechtempo', test: 'Test',
    noVoice: 'Keine deutsche Stimme gefunden. Android: Einstellungen › Bedienungshilfen › Text-in-Sprache › „Deutsch“ installieren.',
    online: 'Online im Wiktionary nachschlagen', onlineS: 'Für Verben und Nomen, die nicht in der Liste stehen',
    recorded: 'Aufnahmen verwenden (Wikimedia)', recordedS: 'Online; offline wird die Gerätestimme genutzt',
    data: 'Daten', resetFc: 'Karteikarten-Fortschritt zurücksetzen', clearCache: 'Wiktionary-Cache leeren', done: 'Erledigt.',
    about: 'Über', aboutTxt: 'Online-Daten: Wiktionary (de.wiktionary.org), Lizenz CC BY-SA 4.0. Aussprache: Wikimedia Commons, Lizenz je Datei. Funktioniert nach dem ersten Öffnen offline.',
    install: 'App installieren', installed: 'App installiert',
    fc: 'Karteikarten', quiz: 'Quiz', deckVerb: 'Verben', deckNoun: 'Nomen', deckFav: 'Favoriten',
    dirDe: 'Deutsch → Portugiesisch', version: 'Version', checkUpd: 'Nach Updates suchen', updChecking: 'Wird geprüft…', updFound: 'Update auf Version', updNone: 'Du hast die neueste Version.', updDone: 'App aktualisiert auf Version', undo: 'Zurück', prevAns: 'Vorher markiert', fcMore: 'Weitere Karten', fcSize: 'Karten pro Lerneinheit', fcSizeS: 'Fällige Wiederholungen kommen zuerst', allCards: 'Alle', dirPt: 'Portugiesisch → Deutsch', tapFlip: 'Zum Umdrehen tippen', again: 'Falsch', hard: 'Schwer', good: 'Gewusst',
    sNew: 'neu', sDue: 'fällig', sKnown: 'gelernt', fcDone: 'Gerade nichts fällig. Komm morgen wieder oder wechsle den Stapel.', fcEmpty: 'Dieser Stapel ist leer. Markiere Wörter mit ★.',
    qGender: 'Artikel', qCase: 'Fälle', qAdj: 'Adjektive', qConj: 'Konjugation', qPerf: 'Perfekt',
    qStart: 'Start', qNext: 'Weiter', qAgain: 'Neue Runde', qScore: 'Richtig:', qOf: 'von',
    qWhichArt: 'Welcher Artikel?', qFill: 'Ergänze', qEnd: 'Welche Endung?', qWhichForm: 'Welche Form ist richtig?', qPerfQ: 'Perfekt (er/sie/es):',
    right: 'Richtig!', wrong: 'Falsch.', level_: 'Niveau', favAdd: 'Zu Favoriten hinzugefügt', favDel: 'Aus Favoriten entfernt',
    noAudio: 'Keine deutsche Stimme installiert.', tapRow: 'Zeile antippen zum Anhören.', back: 'Zurück',
    sgl: 'Singular', custom: 'Anderes (eingeben und Genus wählen)', gender: 'Genus', preps: 'Mit Präposition', prepGuess: 'Kasus nicht angegeben: siehe Beispiel.', prepSrc: 'Bedeutungen und Beispiele aus dem Wiktionary (CC BY-SA). Beispiel antippen zum Anhören.'
  }
};
const t = k => T[S.lang][k] ?? T.pt[k] ?? k;
const L = o => o ? (o[S.lang] || o.pt || '') : '';

/* ======================= elementos fixos ======================= */
const view = $('#view'), titleEl = $('#title'), btnBack = $('#btnBack');
let toastTm;
function toast(msg) { const e = $('#toast'); e.textContent = msg; e.classList.add('on'); clearTimeout(toastTm); toastTm = setTimeout(() => e.classList.remove('on'), 2200); }
function applyLang() {
  document.documentElement.lang = S.lang === 'de' ? 'de' : 'pt-BR';
  $$('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
}
function net() { $('#net').classList.toggle('off', !navigator.onLine); $('#net').title = navigator.onLine ? 'online' : 'offline'; }
addEventListener('online', net); addEventListener('offline', net);

function speak(text, title) {
  const ok = Wiki.play(title || text, text, {recorded: S.recorded && S.online && !!title, voice: S.voice, rate: S.rate});
  Promise.resolve(ok).then(r => { if (!r) toast(t('noAudio')); });
}

/* ======================= componentes de renderização ======================= */
const hl = s => esc(s).replace(/·(\S*)/g, (m, x) => '<b>' + x + '</b>').replace(/(\S*)·/g, '$1');
function tableHTML(b) {
  const head = b.h.map((h, i) => {
    const cls = ['m', 'f', 'n'].includes(h) ? ` class="g-${h}"` : h === 'Plural' ? ' class="g-p"' : '';
    const lab = h === 'm' ? 'm (der)' : h === 'f' ? 'f (die)' : h === 'n' ? 'n (das)' : h;
    return `<th${cls}>${esc(lab)}</th>`;
  }).join('');
  const rows = b.r.map(r => '<tr>' + r.map((c, i) => i === 0 && b.c ? `<th class="cs c-${esc(c)}">${esc(c)}</th>` : `<td>${hl(c)}</td>`).join('') + '</tr>').join('');
  return `<div class="scroll"><table class="tbl"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`;
}
function blocksHTML(bs) {
  return bs.map(b => {
    if (b.p) return `<p>${esc(L(b.p))}</p>`;
    if (b.tbl) return tableHTML(b.tbl);
    if (b.ex) return `<ul class="examples">${b.ex.map(x => `<li data-say="${esc(x.replace(/\s*\(.*?\)\s*/g, ' '))}">${esc(x)}</li>`).join('')}</ul>`;
    if (b.li) return `<div class="terms">${b.li.map(([w, n]) => `<div data-say="${esc(w.replace(/\+.*$/, ''))}"><b>${esc(w)}</b>${L(n) ? `<span>${esc(L(n))}</span>` : ''}</div>`).join('')}</div>`;
    return '';
  }).join('');
}
const lvlBadge = l => l ? `<span class="badge lvl">${esc(l)}</span>` : '';
const starBtn = id => `<button class="ico star" data-fav="${esc(id)}" aria-pressed="${fav.has(id)}" aria-label="Favorito"><svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg></button>`;
const sayBtn = (text, title) => `<button class="ico" data-speak="${esc(text)}" ${title ? `data-title="${esc(title)}"` : ''} aria-label="Ouvir"><svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg></button>`;

/* ======================= roteamento ======================= */
const TABS = ['decl', 'verb', 'struct', 'extra', 'train'];
let cur = {tab: 'decl', arg: ''};
function route() {
  const h = decodeURIComponent(location.hash.slice(1));
  const [tab, ...rest] = h.split('/');
  cur = {tab: TABS.includes(tab) || tab === 'topic' || tab === 'noun' ? tab : 'decl', arg: rest.join('/')};
  const tabFor = cur.tab === 'topic' ? (rest[0] || 'decl') : cur.tab === 'noun' ? 'decl' : cur.tab;
  $$('#tabs a').forEach(a => a.toggleAttribute('aria-current', a.dataset.tab === tabFor));
  btnBack.hidden = !(cur.tab === 'topic' || cur.tab === 'noun' || (cur.tab === 'verb' && cur.arg));
  window.speechSynthesis && speechSynthesis.cancel();
  ({decl: viewDecl, verb: viewVerb, struct: () => viewTopics('struct'), extra: () => viewTopics('extra'), train: viewTrain, topic: viewTopic, noun: viewNoun})[cur.tab]();
  view.scrollTop = 0; window.scrollTo(0, 0);
}
addEventListener('hashchange', () => { closeSheet(); route(); });
btnBack.onclick = () => history.length > 1 ? history.back() : (location.hash = cur.tab === 'topic' ? cur.arg.split('/')[0] : 'decl');

/* ======================= Tabelas (declinação) ======================= */
const bState = Object.assign({det: 'def', adj: '', noun: 'Tisch', g: 'm'}, store.get('builder', {}));
function findNoun(w) {
  const l = (Decl.BYWORD[w.trim().toLowerCase()] || []);
  return l[0] || null;
}
function nounObj() {
  const n = findNoun(bState.noun);
  if (n) return n;
  const w = bState.noun.trim();
  if (!w) return null;
  const W = w[0].toUpperCase() + w.slice(1);
  return {g: bState.g, w: W, pl: null, pt: '', lvl: '', flag: '', custom: true};
}
function declTableHTML(n, det, adj) {
  const rows = Decl.table(n, det, adj);
  const cell = c => {
    if (!c) return '<td class="mute">—</td>';
    const d = c.det ? (c.detEnd ? esc(c.det.slice(0, c.det.length - c.detEnd.length)) + '<b>' + esc(c.detEnd) + '</b>' : esc(c.det)) + ' ' : '';
    const a = c.adj ? esc(c.adj) + (c.adjEnd ? '<b>' + esc(c.adjEnd) + '</b>' : '') + ' ' : '';
    return `<td data-say="${esc((c.det ? c.det + ' ' : '') + (c.adj ? c.adj + c.adjEnd + ' ' : '') + c.noun)}">${d}${a}<span class="g-${c.g}">${esc(c.noun)}</span></td>`;
  };
  return `<div class="scroll"><table class="tbl"><thead><tr><th></th><th>${t('sgl')}</th><th class="g-p">Plural</th></tr></thead><tbody>${rows.map((r, i) => `<tr><th class="cs c-${CASES[i]}">${CASES[i]}</th>${cell(r[0])}${cell(r[1])}</tr>`).join('')}</tbody></table></div>`;
}
function viewDecl() {
  titleEl.textContent = 'Deutsch';
  const topics = GRAMMAR.decl.filter(x => lvlOk(x.lvl));
  view.innerHTML = `
  <section class="hero"><h2>${t('declHero')}</h2><p>${t('declHeroSub')}</p>
   <div class="casekey">${CASES.map(c => `<span class="c-${c}">${c}</span>`).join('')}</div></section>
  <section class="card builder"><h3 style="margin-top:0">${t('builder')}</h3><p class="mute small">${t('builderSub')}</p>
   <div class="row"><label><span class="small mute">${t('det')}</span><select class="input" id="bDet">${Decl.DETS.map(d => `<option value="${d.id}" ${d.id === bState.det ? 'selected' : ''}>${esc(d.label)}</option>`).join('')}</select></label>
   <label><span class="small mute">${t('adj')}</span><input class="input" id="bAdj" value="${esc(bState.adj)}" placeholder="neu, groß, rot…" autocapitalize="off" autocomplete="off"></label></div>
   <div class="row" style="margin-top:8px"><label class="suggest grow"><span class="small mute">${t('noun')}</span><input class="input" id="bNoun" value="${esc(bState.noun)}" placeholder="${t('nounPh')}" autocomplete="off"><div id="bSug"></div></label>
   <label id="bGwrap" style="flex:0 0 110px" ${findNoun(bState.noun) ? 'hidden' : ''}><span class="small mute">${t('gender')}</span><select class="input" id="bG">${['m', 'f', 'n'].map(g => `<option value="${g}" ${g === bState.g ? 'selected' : ''}>${{m: 'der', f: 'die', n: 'das'}[g]}</option>`).join('')}</select></label></div>
   <div id="bOut"></div></section>
  <div class="sec-h"><h3>${t('topics')}</h3></div>
  <ul class="list listcard">${topics.map(x => `<li><a href="#topic/decl/${x.id}"><span class="t">${esc(L(x.t))}</span>${lvlBadge(x.lvl)}</a></li>`).join('')}</ul>`;
  const out = () => {
    store.set('builder', bState);
    const n = nounObj();
    $('#bGwrap').hidden = !!findNoun(bState.noun);
    $('#bOut').innerHTML = n ? `<p class="small mute" style="margin-top:12px">${t('tapRow')}${n.custom ? ' · plural desconhecido' : ''}</p>` + declTableHTML(n, bState.det, bState.adj) : '';
  };
  $('#bDet').onchange = e => { bState.det = e.target.value; out(); };
  $('#bAdj').oninput = e => { bState.adj = e.target.value; out(); };
  $('#bG').onchange = e => { bState.g = e.target.value; out(); };
  const nIn = $('#bNoun');
  nIn.oninput = () => {
    bState.noun = nIn.value; out();
    const res = Decl.search(nIn.value).slice(0, 8);
    $('#bSug').innerHTML = res.length && !findNoun(nIn.value) ? `<ul class="list listcard">${res.map(n => `<li><button class="item" data-pick="${esc(n.w)}"><span class="t"><span class="g-${n.g}">${Decl.art(n)}</span> ${esc(n.w)}</span></button></li>`).join('')}</ul>` : '';
  };
  $('#bSug').onclick = e => { const b = e.target.closest('[data-pick]'); if (b) { nIn.value = bState.noun = b.dataset.pick; $('#bSug').innerHTML = ''; out(); } };
  nIn.onblur = () => setTimeout(() => $('#bSug') && ($('#bSug').innerHTML = ''), 200);
  out();
}

/* ======================= tópicos ======================= */
function viewTopics(kind) {
  titleEl.textContent = t(kind === 'struct' ? 'tabStruct' : 'tabExtra');
  const list = GRAMMAR[kind];
  const groups = LVLS.map(l => [l, list.filter(x => x.lvl === l && lvlOk(l))]).filter(g => g[1].length);
  view.innerHTML = groups.map(([l, xs]) => `<div class="sec-h"><h3>${t('level_')} ${l}</h3></div><ul class="list listcard">${xs.map(x => `<li><a href="#topic/${kind}/${x.id}"><span class="t">${esc(L(x.t))}</span></a></li>`).join('')}</ul>`).join('') || `<p class="mute">${t('nothing')}</p>`;
}
function viewTopic() {
  const [kind, id] = cur.arg.split('/');
  const x = (GRAMMAR[kind] || []).find(y => y.id === id);
  if (!x) { location.hash = kind || 'decl'; return; }
  titleEl.textContent = t(kind === 'decl' ? 'tabDecl' : kind === 'struct' ? 'tabStruct' : 'tabExtra');
  view.innerHTML = `<div class="row"><h2 class="grow">${esc(L(x.t))}</h2>${lvlBadge(x.lvl)}</div>${blocksHTML(x.b)}`;
}

/* ======================= Verbos ======================= */
const PREP_RE = /^(.+?)\s+((?:an|auf|aus|bei|durch|für|gegen|in|mit|nach|über|um|unter|von|vor|zu)(?:\/(?:an|auf|aus|bei|für|in|mit|nach|über|um|unter|von|vor|zu))?\s*\+\s*(?:Akk|Dat|Gen).*)$/;
const LOCAL_PREPS = {};
for (const topic of [...GRAMMAR.struct]) for (const b of topic.b) if (b.li) for (const [w, n] of b.li) {
  const m = w.match(PREP_RE); if (!m) continue;
  for (const v of m[1].split(' / ')) {
    const key = v.trim().replace(/^sich /, '');
    (LOCAL_PREPS[key] = LOCAL_PREPS[key] || []).push({txt: m[2], gloss: n, refl: /^sich /.test(v.trim()) || /^sich /.test(m[1])});
  }
}
function prepHTML(inf, wk) {
  const key = inf.replace(/^sich /, '');
  const local = LOCAL_PREPS[key] || [];
  const seen = new Set(local.flatMap(x => x.txt.split(' / ').map(y => y.replace(/\s+/g, ' ').trim())));
  const online = (wk || []).filter(x => { const k = `${x.p} + ${x.c || '?'}`; if (seen.has(k)) return false; seen.add(k); return true; });
  if (!local.length && !online.length) return '';
  const caseCls = c => c === 'Akk' ? 'Akkusativ' : c === 'Dat' ? 'Dativ' : c === 'Gen' ? 'Genitiv' : '';
  const chip = (p, c) => `<b class="c-${caseCls(c)}" style="color:var(--c,var(--ink))">${esc(p)}${c ? ' + ' + esc(c) : ''}</b>`;
  let h = `<h3>${t('preps')}</h3><div class="terms">`;
  h += local.map(x => `<div data-say="${esc((x.refl ? 'sich ' : '') + key + ' ' + x.txt.split(' ')[0])}"><b>${esc((x.refl ? 'sich ' : '') + key)} ${esc(x.txt)}</b>${L(x.gloss) ? `<span>${esc(L(x.gloss))}</span>` : ''}</div>`).join('');
  h += online.map(x => `<div>${x.refl ? 'sich ' : ''}${esc(key)} ${chip(x.p, x.c)}${x.def ? `<span style="flex-basis:100%">${esc(x.def)}</span>` : ''}${x.guess && !x.c ? `<span style="flex-basis:100%">${t('prepGuess')}</span>` : ''}${x.ex ? `<span style="flex-basis:100%;font-style:italic;cursor:pointer" data-say="${esc(x.ex)}">„${esc(x.ex)}“</span>` : ''}</div>`).join('');
  h += `</div>${online.length ? `<p class="small mute">${t('prepSrc')}</p>` : ''}`;
  return h;
}
let verbFilter = 'all';
const wikiVerb = {};
function verbBadges(r) {
  const b = [];
  b.push(r.modal ? t('modal') : r.mixed ? t('mixed') : r.strong ? t('strong') : t('weak'));
  if (r.sep) b.push(t('sep'));
  if (r.refl) b.push(t('refl'));
  return b.map(x => `<span class="badge">${esc(x)}</span>`).join(' ');
}
function conjHTML(r, tense) {
  const ts = tense === 'all' ? r.tenses : r.tenses.filter(x => x.k === tense);
  const tbl = x => `<h3>${esc(x.n)}</h3><table class="tbl conj"><tbody>${x.r.map(row => { const i = row.indexOf(' '); const p = row.slice(0, i), f = row.slice(i + 1); return `<tr data-say="${esc(row.replace('er/sie/es', 'er').replace('sie/Sie', 'sie'))}"><td>${esc(p)}</td><td><b style="color:inherit">${esc(f)}</b></td></tr>`; }).join('')}</tbody></table>`;
  let h = ts.map(tbl).join('');
  if ((tense === 'all' || tense === 'imp') && r.imp) h += `<h3>${t('imperative')}</h3><table class="tbl conj"><tbody>${['du', 'ihr', 'Sie'].map((p, i) => `<tr data-say="${esc(r.imp[i])}"><td>${p}</td><td><b style="color:inherit">${esc(r.imp[i])}</b></td></tr>`).join('')}</tbody></table>`;
  return h;
}
function renderVerb(input, box) {
  const key = input.trim().toLowerCase();
  let r = wikiVerb[key] || Conj.conjugate(input);
  const known = r.conf === 'alta' || r.conf === 'wiktionary';
  const id = 'v:' + r.inf;
  let tense = store.get('tense', 'prs');
  const tenses = [...r.tenses.map(x => [x.k, x.n]), ...(r.imp ? [['imp', t('imperative')]] : []), ['all', t('allTenses')]];
  if (!tenses.some(x => x[0] === tense)) tense = 'prs';
  const auxTxt = r.aux === 's' ? t('auxS') : t('auxH');
  box.innerHTML = `
   <div class="card">
    <div class="vhead"><h2 class="grow">${esc(r.inf)}</h2>${sayBtn(r.inf, r.inf.replace(/^sich /, ''))}${starBtn(id)}</div>
    <p class="vpt" id="vpt">${r.pt ? esc(r.pt) : ''}</p>
    <div class="row" style="margin-top:6px">${lvlBadge(r.lvl)} ${verbBadges(r)} <span class="badge">${auxTxt}${r.auxAlt ? ' · ' + t('auxBoth') + ' ' + (r.auxAlt === 's' ? 'sein' : 'haben') : ''}</span></div>
    <div class="stamm" aria-label="${t('stamm')}">${r.stamm.map(s => `<span>${esc(s)}</span>`).join('')}</div>
    ${r.conf === 'wiktionary' ? `<p class="small mute">✓ ${t('fromWiki')}</p>` : ''}
   </div>
   ${!known ? `<div class="card warn"><p style="margin-top:0">${r.conf === 'baixa' ? t('confLow') : t('confMid')}${r.note ? ` <span class="mute small">(${esc(r.note)})</span>` : ''}</p><button class="btn small" id="wikiBtn">${t('checkWiki')}</button><span class="small mute" id="wikiMsg"></span></div>` : ''}
   <div id="vprep">${prepHTML(r.inf, r.preps || null)}</div>
   <div class="chips" id="tchips">${tenses.map(([k, n]) => `<button class="chip" data-tense="${k}" aria-pressed="${k === tense}">${esc(n)}</button>`).join('')}</div>
   <div id="ctab">${conjHTML(r, tense)}</div>
   <p class="small mute">${t('tapRow')}</p>`;
  $('#tchips', box).onclick = e => {
    const b = e.target.closest('[data-tense]'); if (!b) return;
    tense = b.dataset.tense; store.set('tense', tense);
    $$('#tchips .chip', box).forEach(c => c.setAttribute('aria-pressed', c === b));
    $('#ctab', box).innerHTML = conjHTML(r, tense);
  };
  const wb = $('#wikiBtn', box);
  const doWiki = async (auto) => {
    const msg = $('#wikiMsg', box);
    if (!navigator.onLine) { if (!auto) msg.textContent = ' ' + t('offlineWiki'); return; }
    msg.textContent = ' ' + t('loadingWiki');
    try {
      const d = await Wiki.wikitext(r.inf.replace(/^sich /, ''));
      if (d && d.verb && d.verb.prt) { wikiVerb[key] = Conj.fromWiki(input, d.verb); wikiVerb[key].preps = d.preps; if (d.pt) wikiVerb[key].pt = d.pt + ' (Wiktionary)'; renderVerb(input, box); }
      else if (d && d.preps && d.preps.length) { $('#vprep', box).innerHTML = prepHTML(r.inf, d.preps); msg.textContent = ' ' + t('notFoundWiki'); }
      else msg.textContent = ' ' + t('notFoundWiki');
    } catch (e) { msg.textContent = ' ' + t('offlineWiki'); }
  };
  if (wb) { wb.onclick = () => doWiki(false); if (S.online && navigator.onLine) doWiki(true); }
  else if (S.online && navigator.onLine) {
    const vp = $('#vprep', box);
    vp.insertAdjacentHTML('beforeend', `<p class="small mute" id="prepLoad">${t('loadingWiki')}</p>`);
    Wiki.wikitext(r.inf.replace(/^sich /, '')).then(d => {
      if (!vp.isConnected) return;
      vp.innerHTML = prepHTML(r.inf, d && d.preps);
      const pe = $('#vpt', box); if (pe && !r.pt && d && d.pt) pe.innerHTML = `${esc(d.pt)} <span class="small mute">(Wiktionary)</span>`;
    })
      .catch(() => { const l = $('#prepLoad', box); if (l) l.remove(); });
  }
}
function viewVerb() {
  titleEl.textContent = t('tabVerb');
  const arg = cur.arg;
  view.innerHTML = `
   <form id="vform" class="row" autocomplete="off"><label class="suggest grow"><input class="input" id="vin" type="search" placeholder="${t('verbPh')}" value="${esc(arg)}" autocapitalize="off" enterkeyhint="go"><div id="vsug"></div></label><button class="btn pri">${t('conjugate')}</button></form>
   <div id="vres"></div>
   <div id="vbrowse"></div>`;
  const vin = $('#vin');
  $('#vform').onsubmit = e => { e.preventDefault(); const v = vin.value.trim(); if (v) location.hash = 'verb/' + encodeURIComponent(v.toLowerCase()); };
  vin.oninput = () => {
    const res = Conj.search(vin.value).filter(e => lvlOk(e.lvl)).slice(0, 8);
    $('#vsug').innerHTML = res.length ? `<ul class="list listcard">${res.map(e => `<li><a href="#verb/${encodeURIComponent(e.key)}"><span class="t">${esc(e.key)}</span></a></li>`).join('')}</ul>` : '';
  };
  vin.onblur = () => setTimeout(() => $('#vsug') && ($('#vsug').innerHTML = ''), 200);
  if (arg) { renderVerb(arg, $('#vres')); return; }
  const fl = [['all', t('fAll')], ['strong', t('fStrong')], ['sep', t('fSep')], ['refl', t('fRefl')], ['fav', t('fFav')]];
  const draw = () => {
    let list = Conj.LIST.filter(e => lvlOk(e.lvl));
    if (verbFilter === 'strong') list = list.filter(e => e.special || e.prt || (e.rest && Conj.DB[e.rest] && (Conj.DB[e.rest].prt || Conj.DB[e.rest].special)));
    if (verbFilter === 'sep') list = list.filter(e => e.sep);
    if (verbFilter === 'refl') list = list.filter(e => e.refl);
    if (verbFilter === 'fav') list = list.filter(e => fav.has('v:' + e.key));
    list = list.slice().sort((a, b) => a.inf.localeCompare(b.inf, 'de'));
    $('#vlist').innerHTML = list.length ? list.map(e => `<li><a href="#verb/${encodeURIComponent(e.key)}"><span class="t">${esc(e.key)}<span class="s">${esc(Conj.conjugate(e.key).stamm.slice(1).join(' · '))}</span></span>${lvlBadge(e.lvl)}</a></li>`).join('') : `<li><p class="mute" style="padding:12px">${t('nothing')}</p></li>`;
  };
  $('#vbrowse').innerHTML = `<div class="sec-h"><h3>${t('browse')}</h3></div><div class="chips" id="vf">${fl.map(([k, n]) => `<button class="chip" data-f="${k}" aria-pressed="${k === verbFilter}">${n}</button>`).join('')}</div><ul class="list listcard" id="vlist"></ul>`;
  $('#vf').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; verbFilter = b.dataset.f; $$('#vf .chip').forEach(c => c.setAttribute('aria-pressed', c === b)); draw(); };
  draw();
}

/* ======================= Substantivo ======================= */
const wikiNoun = {};
async function viewNoun() {
  titleEl.textContent = t('nouns');
  const [g, w] = cur.arg.replace(/^n:/, '').split(':');
  let n = Decl.NOUNS.find(x => x.g === g && x.w === w) || wikiNoun[cur.arg];
  if (!n) { location.hash = 'decl'; return; }
  const id = 'n:' + n.g + ':' + n.w;
  const art = Decl.art(n);
  const forms = n.wikiForms || Decl.nounForms(n);
  const plTxt = n.g === 'p' ? t('onlyPlural') : n.pl ? 'die ' + n.pl : t('noPlural');
  let det = 'def', adj = '';
  view.innerHTML = `
   <div class="card"><div class="vhead"><p class="noun-big grow"><span class="g-${n.g}">${art}</span> ${esc(n.w)}</p>${sayBtn(art + ' ' + n.w, n.w)}${n.wiki ? '' : starBtn(id)}</div>
   <div class="row" style="margin-top:6px">${lvlBadge(n.lvl)} <span class="badge">${t('plural')}: ${esc(plTxt)}</span> ${n.flag.startsWith('n') ? '<span class="badge">n-Deklination</span>' : ''} ${n.wiki ? `<span class="badge">Wiktionary</span>` : ''}</div></div>
   <h3>${t('declTable')}</h3>
   <div class="row builder"><select class="input" id="nDet">${Decl.DETS.map(d => `<option value="${d.id}">${esc(d.label)}</option>`).join('')}</select><input class="input" id="nAdj" placeholder="${t('adj')}" autocapitalize="off" autocomplete="off"></div>
   <div id="nOut"></div><p class="small mute">${t('tapRow')}</p>`;
  const out = () => $('#nOut').innerHTML = n.wikiForms && det === 'def' && !adj ? wikiTableHTML(n) : declTableHTML(n, det, adj);
  $('#nDet').onchange = e => { det = e.target.value; out(); };
  $('#nAdj').oninput = e => { adj = e.target.value; out(); };
  out();
}
function wikiTableHTML(n) {
  const f = n.wikiForms; const art = Decl.DEF;
  const g = n.g === 'p' ? null : n.g;
  return `<div class="scroll"><table class="tbl"><thead><tr><th></th><th>${t('sgl')}</th><th class="g-p">Plural</th></tr></thead><tbody>${CASES.map((c, i) => `<tr><th class="cs c-${c}">${c}</th><td>${g && f.sg && f.sg[i] ? esc(art[g][i] + ' ' + f.sg[i]) : '—'}</td><td>${f.pl && f.pl[i] ? esc(art.p[i] + ' ' + f.pl[i]) : '—'}</td></tr>`).join('')}</tbody></table></div>`;
}

/* ======================= Busca ======================= */
function openSearch() {
  openSheet(t('search'), `<input class="input" id="sq" type="search" placeholder="${t('searchPh')}" autocapitalize="off" autocomplete="off" enterkeyhint="search"><div id="sres"></div>`);
  const q = $('#sq'); q.focus();
  const run = () => {
    const v = q.value.trim();
    if (!v) { $('#sres').innerHTML = ''; return; }
    const vs = Conj.search(v).slice(0, 8), ns = Decl.search(v).slice(0, 8);
    const low = v.toLowerCase();
    const ts = ['decl', 'struct', 'extra'].flatMap(k => GRAMMAR[k].filter(x => (L(x.t) + ' ' + x.t.pt + ' ' + x.t.de).toLowerCase().includes(low)).map(x => [k, x]));
    let h = '';
    if (vs.length) h += `<div class="sec-h"><h3>${t('verbs')}</h3></div><ul class="list listcard">${vs.map(e => `<li><a href="#verb/${encodeURIComponent(e.key)}" data-close><span class="t">${esc(e.key)}</span>${lvlBadge(e.lvl)}</a></li>`).join('')}</ul>`;
    if (ns.length) h += `<div class="sec-h"><h3>${t('nouns')}</h3></div><ul class="list listcard">${ns.map(n => `<li><a href="#noun/${encodeURIComponent(n.id)}" data-close><span class="t"><span class="g-${n.g}">${Decl.art(n)}</span> ${esc(n.w)}</span>${lvlBadge(n.lvl)}</a></li>`).join('')}</ul>`;
    if (ts.length) h += `<div class="sec-h"><h3>${t('themes')}</h3></div><ul class="list listcard">${ts.slice(0, 8).map(([k, x]) => `<li><a href="#topic/${k}/${x.id}" data-close><span class="t">${esc(L(x.t))}</span>${lvlBadge(x.lvl)}</a></li>`).join('')}</ul>`;
    const word = v.replace(/^(der|die|das|sich)\s+/i, '');
    h += `<div class="card"><div class="row"><button class="btn" id="sConj">${t('conjugate')}: ${esc(v.toLowerCase())}</button>${S.online ? `<button class="btn" id="sWiki">${t('searchWiki')}</button>` : ''}</div><p class="small mute" id="sMsg"></p></div>`;
    if (!vs.length && !ns.length && !ts.length) h = `<p class="mute">${t('nothing')}</p>` + h;
    $('#sres').innerHTML = h;
    $('#sConj').onclick = () => { closeSheet(); location.hash = 'verb/' + encodeURIComponent(v.toLowerCase()); };
    const sw = $('#sWiki');
    if (sw) sw.onclick = async () => {
      const msg = $('#sMsg');
      if (!navigator.onLine) { msg.textContent = t('offlineWiki'); return; }
      msg.textContent = t('loadingWiki');
      try {
        let d = await Wiki.wikitext(word);
        let title = word;
        if (!d || (!d.noun && !d.verb)) { title = word[0].toUpperCase() + word.slice(1); d = await Wiki.wikitext(title); }
        if (!d || (!d.noun && !d.verb)) { title = word.toLowerCase(); d = await Wiki.wikitext(title); }
        if (d && d.noun && d.noun.g) {
          const nn = d.noun;
          const obj = {g: nn.g, w: nn.g === 'p' ? (nn.pl ? nn.pl[0] : title) : (nn.sg[0] || title), pl: nn.pl ? nn.pl[0] : null, pt: '', lvl: '', flag: '', wiki: true, wikiForms: {sg: nn.g === 'p' ? null : nn.sg, pl: nn.pl}};
          obj.id = 'w:' + obj.g + ':' + obj.w;
          wikiNoun[obj.id] = obj;
          closeSheet(); location.hash = 'noun/' + encodeURIComponent(obj.id);
        } else if (d && d.verb && d.verb.prt) {
          wikiVerb[title.toLowerCase()] = Conj.fromWiki(title.toLowerCase(), d.verb);
          closeSheet(); location.hash = 'verb/' + encodeURIComponent(title.toLowerCase());
        } else msg.textContent = t('notFoundWiki');
      } catch (e) { msg.textContent = t('offlineWiki'); }
    };
  };
  q.oninput = run;
}

/* ======================= Folha genérica ======================= */
function openSheet(title, html) {
  $('#sheetTitle').textContent = title; $('#sheetBody').innerHTML = html; $('#sheet').hidden = false;
}
function closeSheet() { $('#sheet').hidden = true; $('#sheetBody').innerHTML = ''; }
$('#sheet').addEventListener('click', e => { if (e.target.closest('[data-close]')) closeSheet(); });

/* ======================= Configurações ======================= */
let installEvt = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
function openSettings() {
  Wiki.loadVoices();
  const vs = Wiki.voices;
  const seg = (name, opts, val) => `<div class="seg" data-seg="${name}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(val)}">${esc(l)}</button>`).join('')}</div>`;
  openSheet(t('settings'), `
   <div class="set"><label>${t('lang')}</label>${seg('lang', [['pt', 'Português'], ['de', 'Deutsch']], S.lang)}</div>
   <div class="set" style="display:block"><label>${t('level')}<span class="s">${t('levelS')}</span></label><div style="margin-top:8px">${seg('level', LVLS.map(l => [l, l]), S.level)}</div></div>
   <div class="set" style="display:block"><label>${t('fcSize')}<span class="s">${t('fcSizeS')}</span></label><div style="margin-top:8px">${seg('fcSize', [[15, '15'], [30, '30'], [50, '50'], [100, '100'], [0, t('allCards')]], S.fcSize)}</div></div>
   <div class="set"><label for="sAll">${t('showAll')}<span class="s">${t('showAllS')}</span></label><input type="checkbox" class="sw" id="sAll" ${S.all ? 'checked' : ''}></div>
   <div class="set" style="display:block"><label>${t('voice')}<span class="s">${t('voiceS')}</span></label>
     ${vs.length ? `<div class="row" style="margin-top:8px"><select class="input grow" id="sVoice">${vs.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === S.voice ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select><button class="btn" id="sTest">${t('test')}</button></div>` : `<p class="small warn card">${t('noVoice')}</p><button class="btn small" id="sTest">${t('test')}</button>`}
     <label class="row" style="margin-top:10px"><span class="small mute">${t('rate')}</span><input type="range" id="sRate" min="0.5" max="1.3" step="0.05" value="${S.rate}" class="grow"></label></div>
   <div class="set"><label for="sOnline">${t('online')}<span class="s">${t('onlineS')}</span></label><input type="checkbox" class="sw" id="sOnline" ${S.online ? 'checked' : ''}></div>
   <div class="set"><label for="sRec">${t('recorded')}<span class="s">${t('recordedS')}</span></label><input type="checkbox" class="sw" id="sRec" ${S.recorded ? 'checked' : ''}></div>
   ${installEvt ? `<div class="set"><button class="btn pri" id="sInstall">${t('install')}</button></div>` : ''}
   <h3>${t('data')}</h3>
   <div class="row"><button class="btn small" id="sReset">${t('resetFc')}</button><button class="btn small" id="sCache">${t('clearCache')}</button></div>
   <h3>${t('about')}</h3><p class="small mute">${t('aboutTxt')}</p><p class="small mute">${t('version')} ${APP_VERSION} · ${Conj.LIST.length} verbos · ${Decl.NOUNS.length} substantivos</p>`);
  const body = $('#sheetBody');
  body.onclick = e => {
    const b = e.target.closest('[data-seg] [data-v]');
    if (b) {
      const name = b.closest('[data-seg]').dataset.seg; S[name] = name === 'fcSize' ? +b.dataset.v : b.dataset.v; saveS();
      $$('button', b.parentNode).forEach(x => x.setAttribute('aria-pressed', x === b));
      if (name === 'lang') { applyLang(); openSettings(); }
      route();
    }
  };
  $('#sAll').onchange = e => { S.all = e.target.checked; saveS(); route(); };
  $('#sOnline').onchange = e => { S.online = e.target.checked; saveS(); };
  $('#sRec').onchange = e => { S.recorded = e.target.checked; saveS(); };
  $('#sRate').oninput = e => { S.rate = +e.target.value; saveS(); };
  const sv = $('#sVoice'); if (sv) sv.onchange = e => { S.voice = e.target.value; saveS(); };
  $('#sTest').onclick = () => { if (!Wiki.speak('Guten Tag! Wie geht es dir?', {voice: S.voice, rate: S.rate})) toast(t('noAudio')); };
  $('#sReset').onclick = () => { srs = {}; saveSrs(); toast(t('done')); };
  $('#sCache').onclick = () => { try { Object.keys(localStorage).filter(k => /^wk\d?:/.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) {} toast(t('done')); };
  const si = $('#sInstall'); if (si) si.onclick = async () => { installEvt.prompt(); await installEvt.userChoice; installEvt = null; closeSheet(); };
}

/* ======================= Treino ======================= */
let trainMode = 'fc';
function viewTrain() {
  titleEl.textContent = t('tabTrain');
  view.innerHTML = `<div class="seg" id="tmode" style="margin-bottom:12px">${[['fc', t('fc')], ['quiz', t('quiz')]].map(([k, n]) => `<button data-v="${k}" aria-pressed="${k === trainMode}">${n}</button>`).join('')}</div><div id="tbody"></div>`;
  $('#tmode').onclick = e => { const b = e.target.closest('[data-v]'); if (!b) return; trainMode = b.dataset.v; viewTrain(); };
  trainMode === 'fc' ? fcView($('#tbody')) : quizHome($('#tbody'));
}

/* ---------- flashcards ---------- */
function deckItems(deck) {
  const verbs = Conj.LIST.filter(e => lvlIn(e.lvl) && e.pt).map(e => ({id: 'v:' + e.key, kind: 'v', e}));
  const nouns = Decl.NOUNS.filter(n => lvlIn(n.lvl)).map(n => ({id: n.id, kind: 'n', n}));
  if (deck === 'verb') return verbs;
  if (deck === 'noun') return nouns;
  const allV = Conj.LIST.map(e => ({id: 'v:' + e.key, kind: 'v', e})), allN = Decl.NOUNS.map(n => ({id: n.id, kind: 'n', n}));
  return [...allV, ...allN].filter(x => fav.has(x.id));
}
const BOX_DAYS = [0, 1, 3, 7, 16, 35];
function fcView(box) {
  const items = deckItems(S.fcDeck);
  const now = today();
  const due = items.filter(x => srs[x.id] && srs[x.id].d <= now);
  const fresh = items.filter(x => !srs[x.id]);
  const known = items.filter(x => srs[x.id] && srs[x.id].b >= 4).length;
  const lvOf = x => LVLS.indexOf((x.e || x.n).lvl || 'A1');
  const freshSorted = shuffle(fresh).sort((a, b) => lvOf(a) - lvOf(b));
  const size = +S.fcSize || Infinity;
  const queue = [...shuffle(due).slice(0, size), ...freshSorted.slice(0, Math.max(0, size - due.length))];
  const hist = [];
  box.innerHTML = `
   <div class="chips">${[['verb', t('deckVerb')], ['noun', t('deckNoun')], ['fav', t('deckFav')]].map(([k, n]) => `<button class="chip" data-deck="${k}" aria-pressed="${k === S.fcDeck}">${n}</button>`).join('')}</div>
   <div class="chips">${[['de', t('dirDe')], ['pt', t('dirPt')]].map(([k, n]) => `<button class="chip" data-dir="${k}" aria-pressed="${k === S.fcDir}">${n}</button>`).join('')}</div>
   <div class="stats"><span><b>${fresh.length}</b>${t('sNew')}</span><span><b>${due.length}</b>${t('sDue')}</span><span><b>${known}</b>${t('sKnown')}</span></div>
   <div id="fcArea"></div>`;
  $$('.chips', box).forEach(c => c.onclick = e => {
    const d = e.target.closest('[data-deck]'), r = e.target.closest('[data-dir]');
    if (d) S.fcDeck = d.dataset.deck; else if (r) S.fcDir = r.dataset.dir; else return;
    saveS(); fcView(box);
  });
  const area = $('#fcArea', box);
  if (!items.length) { area.innerHTML = `<p class="card mute">${t('fcEmpty')}</p>`; return; }
  let i = 0;
  const show = () => {
    const undoBtn = hist.length ? `<button class="btn" id="fcUndo">↶ ${t('undo')}</button>` : '';
    if (i >= queue.length) {
      area.innerHTML = `<p class="card mute">${t('fcDone')}</p><div class="row" style="justify-content:center">${undoBtn}<button class="btn pri" id="fcMore">${t('fcMore')}</button></div>`;
      const u = $('#fcUndo', area); if (u) u.onclick = undo;
      $('#fcMore', area).onclick = () => fcView(box);
      return;
    }
    const it = queue[i];
    let de, pt, sub, say, title;
    if (it.kind === 'v') {
      const r = Conj.conjugate(it.e.key);
      de = esc(it.e.key); pt = esc(it.e.pt); sub = esc(r.stamm.slice(1).join(' · ')); say = it.e.key; title = it.e.inf;
    } else {
      const n = it.n, a = Decl.art(n);
      de = `<span class="g-${n.g}">${a}</span> ${esc(n.w)}`; pt = esc(n.pt);
      sub = n.g === 'p' ? t('onlyPlural') : n.pl ? `${t('plural')}: die ${esc(n.pl)}` : t('noPlural'); say = a + ' ' + n.w; title = n.w;
    }
    const ANS = [t('again'), t('hard'), t('good')];
    const prevNote = it.redo != null ? `<p class="small mute" style="text-align:center;margin:8px 0 0">${t('prevAns')}: <b>${ANS[it.redo]}</b></p>` : '';
    const front = S.fcDir === 'de' ? `<div class="fc-word">${de}</div>` : `<div class="fc-word">${pt}</div>`;
    const back = S.fcDir === 'de' ? `<div class="fc-word">${pt}</div><div class="fc-sub">${de}</div><div class="fc-sub small">${sub}</div>` : `<div class="fc-word">${de}</div><div class="fc-sub small">${sub}</div>`;
    area.innerHTML = `
     <div class="bar" style="margin-top:12px"><i style="width:${Math.round(i / queue.length * 100)}%"></i></div>
     <div class="fc" id="fc"><div class="fc-in"><button class="fc-face fc-front" aria-label="${t('tapFlip')}">${front}<span class="small mute">${t('tapFlip')}</span></button><div class="fc-face fc-back">${back}${sayBtn(say, title)}</div></div></div>
     <div class="fc-btns" hidden><button class="btn b-bad" data-a="0">${t('again')}</button><button class="btn" data-a="1">${t('hard')}</button><button class="btn b-ok" data-a="2">${t('good')}</button></div>
     ${prevNote}<div class="row" style="justify-content:center;margin-top:6px">${undoBtn}${it.kind === 'v' ? `<a class="btn small" href="#verb/${encodeURIComponent(it.e.key)}">${t('conjugate')}</a>` : `<a class="btn small" href="#noun/${encodeURIComponent(it.n.id)}">${t('declTable')}</a>`}${starBtn(it.id)}</div>`;
    const fc = $('#fc', area);
    $('.fc-front', area).onclick = () => { fc.classList.add('flip'); $('.fc-btns', area).hidden = false; if (S.fcDir === 'pt') speak(say, title); };
    $('.fc-btns', area).onclick = e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const a = +b.dataset.a, prev = srs[it.id] ? {...srs[it.id]} : null, s = srs[it.id] ? {...srs[it.id]} : {b: 0};
      hist.push({i, id: it.id, prev, a, pushed: a === 0});
      delete it.redo;
      if (a === 0) { s.b = 1; s.d = today(); queue.push(it); }
      else if (a === 1) { s.b = Math.max(1, s.b); s.d = addDays(1); }
      else { s.b = Math.min(5, (s.b || 0) + 1); s.d = addDays(BOX_DAYS[s.b]); }
      srs[it.id] = s; saveSrs(); i++; show();
    };
    const u = $('#fcUndo', area); if (u) u.onclick = undo;
  };
  function undo() {
    const h = hist.pop(); if (!h) return;
    if (h.pushed) queue.pop();
    if (h.prev) srs[h.id] = h.prev; else delete srs[h.id];
    saveSrs();
    i = h.i; queue[i].redo = h.a;
    show();
  }
  show();
}

/* ---------- quiz ---------- */
const QTYPES = [['gender', 'qGender'], ['case', 'qCase'], ['adj', 'qAdj'], ['conj', 'qConj'], ['perf', 'qPerf']];
function quizHome(box) {
  box.innerHTML = `<div class="chips" id="qt">${QTYPES.map(([k, n]) => `<button class="chip" data-q="${k}" aria-pressed="${S.quiz.includes(k)}">${t(n)}</button>`).join('')}</div>
   <p class="small mute">${t('level_')}: ${S.level}</p><button class="btn pri" id="qgo" style="width:100%">${t('qStart')}</button>`;
  $('#qt', box).onclick = e => {
    const b = e.target.closest('[data-q]'); if (!b) return;
    const k = b.dataset.q; S.quiz = S.quiz.includes(k) ? S.quiz.filter(x => x !== k) : [...S.quiz, k];
    if (!S.quiz.length) S.quiz = [k];
    saveS(); quizHome(box);
  };
  $('#qgo', box).onclick = () => quizRun(box);
}
const ADJS = ['neu', 'alt', 'groß', 'klein', 'gut', 'schön', 'rot', 'teuer', 'billig', 'lang', 'kurz', 'jung', 'warm', 'kalt', 'interessant', 'nett'];
const QN = () => Decl.NOUNS.filter(n => lvlIn(n.lvl) && n.g !== 'p' && (Decl.BYWORD[n.w.toLowerCase()] || []).length === 1);
const CASE_T = {
  Nominativ: ['___ {N} ist hier.', 'Wo ist ___ {N}?', '___ {N} ist sehr schön.'],
  Akkusativ: ['Ich sehe ___ {N}.', 'Wir brauchen ___ {N}.', 'Ich suche ___ {N}.', 'Das ist für ___ {N}.', 'Er geht ohne ___ {N}.'],
  Dativ: ['Wir sprechen von ___ {N}.', 'Was machst du mit ___ {N}?', 'Ich träume von ___ {N}.', 'Sie wartet bei ___ {N}.'],
  Genitiv: ['Wegen ___ {N} bleiben wir hier.', 'Trotz ___ {N} sind wir froh.']
};
function makeQ(type) {
  if (type === 'gender') {
    const n = rnd(QN()); const a = Decl.art(n);
    return {prompt: `${t('qWhichArt')}<br><span style="font-size:30px">___ ${esc(n.w)}</span>`, opts: ['der', 'die', 'das'], ans: a, expl: `${a} ${n.w}${n.pl ? ' · die ' + n.pl : ''}`, say: a + ' ' + n.w};
  }
  if (type === 'case') {
    const cases = LVLS.indexOf(S.level) >= 2 ? CASES : CASES.slice(0, 3);
    const ci = Math.floor(Math.random() * cases.length), c = cases[ci];
    const n = rnd(QN()); const det = n.pl ? rnd(['def', 'ein']) : 'def';
    const row = Decl.table(n, det, '')[ci][0];
    const opts = [...new Set(Decl.table(n, det, '').map(r => r[0].det))].filter(Boolean);
    const tpl = rnd(CASE_T[c]);
    const sent = tpl.replace('{N}', row.noun);
    const full = sent.replace('___', row.det);
    return {prompt: `${t('qFill')} <span class="badge c-${c}" style="color:var(--c);border-color:var(--c)">${c}</span><br>${esc(sent).replace('___', '<u>&nbsp;&nbsp;&nbsp;&nbsp;</u>')}`, opts: opts.length > 1 ? opts : ['der', 'den', 'dem', 'des'], ans: row.det, expl: full, say: full};
  }
  if (type === 'adj') {
    const cases = LVLS.indexOf(S.level) >= 2 ? CASES : CASES.slice(0, 3);
    const ci = Math.floor(Math.random() * cases.length);
    const n = rnd(QN()); const det = rnd(['def', 'ein', 'kein', 'mein', 'none']); const adj = rnd(ADJS);
    const num = Math.random() < .25 && n.pl ? 1 : 0;
    const cell = Decl.table(n, det, adj)[ci][num];
    if (!cell) return makeQ('gender');
    const phrase = `${cell.det ? cell.det + ' ' : ''}${cell.adj}___ ${cell.noun}`;
    const full = phrase.replace('___', cell.adjEnd);
    return {prompt: `${t('qEnd')} <span class="badge c-${CASES[ci]}" style="color:var(--c);border-color:var(--c)">${CASES[ci]}${num ? ' · Plural' : ''}</span><br>${esc(phrase).replace('___', '<u>&nbsp;&nbsp;</u>')}`, opts: ['-e', '-en', '-er', '-es', '-em'], ans: '-' + cell.adjEnd, expl: full, say: full};
  }
  if (type === 'conj') {
    const pool = Conj.LIST.filter(e => lvlIn(e.lvl));
    const e = rnd(pool); const r = Conj.conjugate(e.key);
    const lv = LVLS.indexOf(S.level);
    const keys = ['prs', 'prs', 'perf', ...(lv >= 1 ? ['prt'] : []), ...(lv >= 2 ? ['k2', 'fut1'] : [])];
    const k = rnd(keys); const tn = r.tenses.find(x => x.k === k);
    const pi = Math.floor(Math.random() * 6);
    const strip = s => s.slice(s.indexOf(' ') + 1);
    const ans = strip(tn.r[pi]);
    const pool2 = new Set([ans]);
    const others = shuffle([...tn.r.map(strip), ...r.tenses.filter(x => ['prs', 'prt', 'perf'].includes(x.k)).map(x => strip(x.r[pi]))]);
    for (const o of others) { if (pool2.size >= 4) break; pool2.add(o); }
    const opts = shuffle([...pool2]);
    return {prompt: `${t('qWhichForm')}<br><b>${esc(Conj.PRON[pi])}</b> · ${esc(r.inf)} · <span class="mute">${esc(tn.n)}</span>`, opts, ans, expl: tn.r[pi], say: tn.r[pi].replace('er/sie/es', 'er').replace('sie/Sie', 'sie')};
  }
  // perf
  const pool = Conj.LIST.filter(e => lvlIn(e.lvl) && !e.refl);
  const e = rnd(pool); const r = Conj.conjugate(e.key);
  const p2 = r.p2;
  const base = e.sep ? p2.slice(e.sep.length) : p2;
  let wrong;
  if (r.strong) wrong = base.replace(/en$/, 't').replace(/n$/, 't');
  else wrong = base.replace(/e?t$/, 'en');
  if (wrong === base) wrong = base.startsWith('ge') ? base.slice(2) : 'ge' + base;
  const wp2 = (e.sep || '') + wrong;
  const correct = (r.aux === 's' ? 'ist ' : 'hat ') + p2;
  const opts = shuffle([...new Set(['hat ' + p2, 'ist ' + p2, 'hat ' + wp2, 'ist ' + wp2])]);
  return {prompt: `${t('qPerfQ')}<br><span style="font-size:28px">${esc(r.inf)}</span>`, opts, ans: correct, expl: 'er ' + correct + (r.auxAlt ? ` (${t('auxBoth')} ${r.auxAlt === 's' ? 'ist' : 'hat'})` : ''), say: 'er ' + correct, alt: r.auxAlt ? (r.auxAlt === 's' ? 'ist ' : 'hat ') + p2 : null};
}
function quizRun(box) {
  const qs = Array.from({length: 10}, () => makeQ(rnd(S.quiz)));
  let i = 0, score = 0;
  const show = () => {
    if (i >= qs.length) {
      box.innerHTML = `<div class="card" style="text-align:center"><p class="mute">${t('qScore')}</p><p style="font-size:44px;font-weight:800;margin:0">${score} <span class="mute" style="font-size:20px">${t('qOf')} ${qs.length}</span></p></div><button class="btn pri" style="width:100%" id="qa">${t('qAgain')}</button>`;
      $('#qa', box).onclick = () => quizRun(box); return;
    }
    const q = qs[i];
    box.innerHTML = `<div class="bar"><i style="width:${i * 10}%"></i></div><p class="small mute">${i + 1} / ${qs.length}</p>
     <div class="q-prompt">${q.prompt}</div><div class="q-opts">${q.opts.map(o => `<button class="btn" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div><div id="qfb"></div>`;
    $('.q-opts', box).onclick = e => {
      const b = e.target.closest('[data-o]'); if (!b || box.dataset.lock === '1') return;
      box.dataset.lock = '1';
      const ok = b.dataset.o === q.ans || (q.alt && b.dataset.o === q.alt);
      if (ok) score++;
      $$('.q-opts .btn', box).forEach(x => { if (x.dataset.o === q.ans || (q.alt && x.dataset.o === q.alt)) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
      $('#qfb', box).innerHTML = `<div class="card ${ok ? '' : 'warn'}"><b style="color:var(${ok ? '--ok' : '--bad'})">${ok ? t('right') : t('wrong')}</b> ${esc(q.expl)} ${sayBtn(q.say)}</div><button class="btn pri" style="width:100%" id="qn">${t('qNext')}</button>`;
      $('#qn', box).onclick = () => { box.dataset.lock = ''; i++; show(); };
    };
  };
  show();
}

/* ======================= eventos globais ======================= */
document.addEventListener('click', e => {
  const f = e.target.closest('[data-fav]');
  if (f) { const id = f.dataset.fav; fav.has(id) ? fav.delete(id) : fav.add(id); saveFav(); f.setAttribute('aria-pressed', fav.has(id)); toast(fav.has(id) ? t('favAdd') : t('favDel')); return; }
  const s = e.target.closest('[data-speak]');
  if (s) { speak(s.dataset.speak, s.dataset.title); return; }
  const say = e.target.closest('[data-say]');
  if (say) speak(say.dataset.say);
});
$('#btnSearch').onclick = openSearch;
$('#btnSettings').onclick = openSettings;
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('#sheet').hidden) closeSheet(); });

applyLang(); net(); route();

if (location.search.includes('debug')) window.__makeQ = makeQ;
/* atualização automática: ao abrir e ao voltar para o app, procura versão nova; quando ela assume, recarrega sozinho */
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  const hadCtrl = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadCtrl || reloading) return;
    reloading = true;
    try { sessionStorage.setItem('updated', '1'); } catch (e) {}
    location.reload();
  });
  const check = async () => {
    if (!navigator.onLine) return;
    try { const reg = await navigator.serviceWorker.getRegistration(); if (reg) await reg.update(); } catch (e) {}
  };
  addEventListener('load', () => navigator.serviceWorker.register('sw.js').then(check).catch(() => {}));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') check(); });
  addEventListener('online', check);
  try { if (sessionStorage.getItem('updated')) { sessionStorage.removeItem('updated'); setTimeout(() => toast(t('updDone') + ' ' + APP_VERSION), 600); } } catch (e) {}
}
}
