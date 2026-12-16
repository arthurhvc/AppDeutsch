/* Conteúdo gramatical. Cada tópico: id, nível, título {pt,de} e blocos:
   {p:{pt,de}}  parágrafo explicativo
   {tbl:{h:[...], r:[[...],...], c:true}}  tabela (c:true = 1ª coluna são casos, colorida). "·" marca a terminação em destaque.
   {ex:[...]}   exemplos em alemão
   {li:[[termo, {pt,de}], ...]}  lista de termos alemães com explicação */
const CASES = ['Nominativ','Akkusativ','Dativ','Genitiv'];
const G4 = ['', 'm', 'f', 'n', 'Plural'];

const GRAMMAR = {
decl: [
{id:'art-def', lvl:'A1', t:{pt:'Artigo definido (der, die, das)', de:'Bestimmter Artikel'}, b:[
 {p:{pt:'O artigo muda conforme gênero, número e caso. Decore a tabela por colunas: o masculino é o que mais muda.', de:'Der Artikel ändert sich nach Genus, Numerus und Kasus. Das Maskulinum ändert sich am meisten.'}},
 {tbl:{h:G4, c:true, r:[
  ['Nominativ','d·er','d·ie','d·as','d·ie'],
  ['Akkusativ','d·en','d·ie','d·as','d·ie'],
  ['Dativ','d·em','d·er','d·em','d·en (+n)'],
  ['Genitiv','d·es (+s)','d·er','d·es (+s)','d·er']]}},
 {ex:['Der Mann sieht den Hund.','Ich gebe dem Kind das Buch.','Das Auto des Lehrers ist neu.','Ich helfe den Kindern.']},
 {p:{pt:'Dativo plural: o substantivo ganha -n (den Kindern), exceto se já termina em -n ou -s (den Frauen, den Autos). Genitivo masculino/neutro: -s ou -es (des Mannes, des Autos).', de:'Dativ Plural: Das Nomen bekommt -n (den Kindern), außer es endet schon auf -n oder -s. Genitiv m/n: -s oder -es (des Mannes, des Autos).'}}
]},
{id:'art-indef', lvl:'A1', t:{pt:'Artigo indefinido e negação (ein, kein)', de:'Unbestimmter Artikel und kein'}, b:[
 {tbl:{h:G4, c:true, r:[
  ['Nominativ','ein','ein·e','ein','—'],
  ['Akkusativ','ein·en','ein·e','ein','—'],
  ['Dativ','ein·em','ein·er','ein·em','—'],
  ['Genitiv','ein·es','ein·er','ein·es','—']]}},
 {p:{pt:'"kein" segue exatamente as mesmas terminações e tem plural:', de:'"kein" hat dieselben Endungen und einen Plural:'}},
 {tbl:{h:G4, c:true, r:[
  ['Nominativ','kein','kein·e','kein','kein·e'],
  ['Akkusativ','kein·en','kein·e','kein','kein·e'],
  ['Dativ','kein·em','kein·er','kein·em','kein·en'],
  ['Genitiv','kein·es','kein·er','kein·es','kein·er']]}},
 {ex:['Ich habe einen Bruder.','Ich habe keine Zeit.','Sie wohnt mit einer Freundin.','Wir haben keine Kinder.']},
 {p:{pt:'Atenção: no masculino nominativo e no neutro nominativo/acusativo não há terminação (ein Mann, ein Kind).', de:'Achtung: Maskulinum Nominativ und Neutrum Nominativ/Akkusativ haben keine Endung.'}}
]},
{id:'poss', lvl:'A1', t:{pt:'Possessivos (mein, dein, sein...)', de:'Possessivartikel'}, b:[
 {p:{pt:'Os possessivos usam as terminações de "kein". Escolha a raiz pelo dono e a terminação pela coisa possuída.', de:'Possessivartikel haben die Endungen von "kein". Der Stamm hängt vom Besitzer ab, die Endung vom Besitz.'}},
 {tbl:{h:['Pessoa / Person','Raiz / Stamm','Exemplo / Beispiel'], r:[
  ['ich','mein','mein Vater, meine Mutter'],
  ['du','dein','dein Auto, deine Tasche'],
  ['er / es','sein','sein Haus, seine Freundin'],
  ['sie','ihr','ihr Sohn, ihre Kinder'],
  ['wir','unser','unser Garten, unsere Wohnung'],
  ['ihr','euer','euer Lehrer, eure Lehrerin (euer → eur-)'],
  ['sie (pl.)','ihr','ihr Haus'],
  ['Sie (formal)','Ihr','Ihr Pass, Ihre Adresse']]}},
 {tbl:{h:G4, c:true, r:[
  ['Nominativ','mein','mein·e','mein','mein·e'],
  ['Akkusativ','mein·en','mein·e','mein','mein·e'],
  ['Dativ','mein·em','mein·er','mein·em','mein·en'],
  ['Genitiv','mein·es','mein·er','mein·es','mein·er']]}},
 {ex:['Ich besuche meinen Bruder.','Sie spricht mit ihrer Mutter.','Kennst du unsere Nachbarn?','Das ist das Auto meines Vaters.']}
]},
{id:'dieser', lvl:'A2', t:{pt:'Demonstrativos e palavras-der (dieser, jeder, welcher)', de:'Demonstrativartikel (dieser, jeder, welcher)'}, b:[
 {p:{pt:'dieser, jener, jeder (só singular), welcher, mancher, solcher e alle (plural) seguem as terminações do artigo definido.', de:'dieser, jener, jeder (nur Singular), welcher, mancher, solcher und alle (Plural) haben die Endungen des bestimmten Artikels.'}},
 {tbl:{h:G4, c:true, r:[
  ['Nominativ','dies·er','dies·e','dies·es','dies·e'],
  ['Akkusativ','dies·en','dies·e','dies·es','dies·e'],
  ['Dativ','dies·em','dies·er','dies·em','dies·en'],
  ['Genitiv','dies·es','dies·er','dies·es','dies·er']]}},
 {ex:['Dieser Film ist langweilig.','Welches Kleid nimmst du?','Jeden Tag lerne ich Deutsch.','Mit welchem Bus fährst du?']}
]},
{id:'pers', lvl:'A1', t:{pt:'Pronomes pessoais', de:'Personalpronomen'}, b:[
 {tbl:{h:['','Nominativ','Akkusativ','Dativ'], r:[
  ['eu','ich','mich','mir'],['tu/você','du','dich','dir'],['ele','er','ihn','ihm'],['ela','sie','sie','ihr'],['(neutro)','es','es','ihm'],
  ['nós','wir','uns','uns'],['vocês','ihr','euch','euch'],['eles/elas','sie','sie','ihnen'],['o senhor / a senhora','Sie','Sie','Ihnen']]}},
 {ex:['Ich liebe dich.','Kannst du mir helfen?','Ich gebe es ihm.','Wie geht es Ihnen?']},
 {p:{pt:'O pronome também segue o gênero gramatical: der Tisch → er; die Lampe → sie; das Buch → es.', de:'Das Pronomen folgt dem grammatischen Genus: der Tisch → er, die Lampe → sie, das Buch → es.'}}
]},
{id:'refl', lvl:'A2', t:{pt:'Pronomes reflexivos', de:'Reflexivpronomen'}, b:[
 {tbl:{h:['','Akkusativ','Dativ'], r:[
  ['ich','mich','mir'],['du','dich','dir'],['er / sie / es','sich','sich'],['wir','uns','uns'],['ihr','euch','euch'],['sie / Sie','sich','sich']]}},
 {p:{pt:'Usa-se o dativo quando já há outro objeto no acusativo na frase.', de:'Der Dativ steht, wenn schon ein Akkusativobjekt im Satz ist.'}},
 {ex:['Ich wasche mich.','Ich wasche mir die Hände.','Er freut sich auf den Urlaub.','Kannst du dir das vorstellen?']}
]},
{id:'rel', lvl:'B1', t:{pt:'Pronomes relativos', de:'Relativpronomen'}, b:[
 {tbl:{h:G4, c:true, r:[
  ['Nominativ','der','die','das','die'],
  ['Akkusativ','den','die','das','die'],
  ['Dativ','dem','der','dem','denen'],
  ['Genitiv','dessen','deren','dessen','deren']]}},
 {p:{pt:'Gênero e número vêm da palavra a que se refere; o caso vem da função dentro da oração relativa. O verbo vai para o fim.', de:'Genus und Numerus kommen vom Bezugswort, der Kasus von der Funktion im Relativsatz. Das Verb steht am Ende.'}},
 {ex:['Der Mann, der dort steht, ist mein Chef.','Die Frau, der ich helfe, heißt Anna.','Die Kinder, mit denen ich spiele, sind laut.','Der Kollege, dessen Auto kaputt ist, kommt zu spät.']}
]},
{id:'wer', lvl:'A1', t:{pt:'Pronomes interrogativos (wer, was)', de:'Fragepronomen'}, b:[
 {tbl:{h:['','Pessoa / Person','Coisa / Sache'], c:true, r:[['Nominativ','wer','was'],['Akkusativ','wen','was'],['Dativ','wem','—'],['Genitiv','wessen','—']]}},
 {ex:['Wer ist das?','Wen besuchst du?','Wem gehört das Handy?','Wessen Tasche ist das?']}
]},
{id:'adj', lvl:'A2', t:{pt:'Declinação do adjetivo (3 tabelas)', de:'Adjektivdeklination'}, b:[
 {p:{pt:'Regra de ouro: se o artigo já mostra o caso e o gênero, o adjetivo fica "fraco" (-e/-en). Se o artigo não mostra (ou não existe), o adjetivo assume a terminação "forte".', de:'Faustregel: Zeigt der Artikel Kasus und Genus, ist die Endung schwach (-e/-en). Zeigt er sie nicht (oder fehlt er), übernimmt das Adjektiv die starke Endung.'}},
 {p:{pt:'1) Depois de der/dieser/jeder (declinação fraca):', de:'1) Nach der/dieser/jeder (schwache Deklination):'}},
 {tbl:{h:G4, c:true, r:[
  ['Nominativ','der neu·e','die neu·e','das neu·e','die neu·en'],
  ['Akkusativ','den neu·en','die neu·e','das neu·e','die neu·en'],
  ['Dativ','dem neu·en','der neu·en','dem neu·en','den neu·en'],
  ['Genitiv','des neu·en','der neu·en','des neu·en','der neu·en']]}},
 {p:{pt:'2) Depois de ein/kein/mein (declinação mista):', de:'2) Nach ein/kein/mein (gemischte Deklination):'}},
 {tbl:{h:G4, c:true, r:[
  ['Nominativ','ein neu·er','eine neu·e','ein neu·es','keine neu·en'],
  ['Akkusativ','einen neu·en','eine neu·e','ein neu·es','keine neu·en'],
  ['Dativ','einem neu·en','einer neu·en','einem neu·en','keinen neu·en'],
  ['Genitiv','eines neu·en','einer neu·en','eines neu·en','keiner neu·en']]}},
 {p:{pt:'3) Sem artigo (declinação forte):', de:'3) Ohne Artikel (starke Deklination):'}},
 {tbl:{h:G4, c:true, r:[
  ['Nominativ','neu·er','neu·e','neu·es','neu·e'],
  ['Akkusativ','neu·en','neu·e','neu·es','neu·e'],
  ['Dativ','neu·em','neu·er','neu·em','neu·en'],
  ['Genitiv','neu·en','neu·er','neu·en','neu·er']]}},
 {ex:['Ich trinke heißen Kaffee.','Sie trägt ein rotes Kleid.','Mit dem neuen Auto fahren wir nach Berlin.','Wir suchen eine große Wohnung.']},
 {p:{pt:'Casos especiais: hoch → hoh- (ein hoher Berg); dunkel → dunkl- (das dunkle Zimmer); teuer → teur- (ein teures Auto); lila, rosa, orange não mudam.', de:'Sonderfälle: hoch → hoh-, dunkel → dunkl-, teuer → teur-; lila, rosa, orange bleiben unverändert.'}}
]},
{id:'ndekl', lvl:'B1', t:{pt:'n-Deklination (substantivos fracos)', de:'n-Deklination'}, b:[
 {p:{pt:'Alguns substantivos masculinos ganham -n/-en em todos os casos menos no nominativo singular. São sobretudo: masculinos em -e para pessoas e animais (der Junge, der Kollege, der Löwe), e em -ent, -ant, -ist, -at, -oge (der Student, der Polizist, der Soldat, der Biologe), além de der Mensch, der Herr, der Nachbar, der Bauer.', de:'Einige maskuline Nomen bekommen in allen Kasus außer Nominativ Singular -n/-en: Maskulina auf -e (Personen, Tiere), auf -ent, -ant, -ist, -at, -oge sowie Mensch, Herr, Nachbar, Bauer.'}},
 {tbl:{h:['','Singular','Plural'], c:true, r:[
  ['Nominativ','der Student','die Student·en'],['Akkusativ','den Student·en','die Student·en'],['Dativ','dem Student·en','den Student·en'],['Genitiv','des Student·en','der Student·en']]}},
 {ex:['Ich frage den Polizisten.','Das ist das Buch des Studenten.','Ich spreche mit dem Herrn.','Kennst du meinen Kollegen?']},
 {p:{pt:'Exceções com -ns no genitivo: der Name → des Namens, der Gedanke → des Gedankens, der Glaube → des Glaubens.', de:'Ausnahmen mit -ns im Genitiv: des Namens, des Gedankens, des Glaubens.'}}
]},
{id:'plural', lvl:'A1', t:{pt:'Formação do plural', de:'Pluralbildung'}, b:[
 {p:{pt:'O plural é sempre "die". Não há uma regra única, por isso aprenda cada substantivo com o plural. Tendências:', de:'Der Plural hat immer "die". Es gibt keine einheitliche Regel – lerne jedes Nomen mit Plural. Tendenzen:'}},
 {tbl:{h:['Terminação / Endung','Típico para / Typisch für','Exemplo / Beispiel'], r:[
  ['-e (às vezes com umlaut)','masculinos, neutros de 1 sílaba','der Tisch → die Tische; der Stuhl → die Stühle'],
  ['-(e)n','quase todos os femininos','die Frau → die Frauen; die Lampe → die Lampen'],
  ['-er (com umlaut)','neutros de 1 sílaba','das Kind → die Kinder; das Haus → die Häuser'],
  ['— (às vezes umlaut)','-er, -el, -en, -chen, -lein','der Lehrer → die Lehrer; der Vater → die Väter'],
  ['-s','estrangeirismos, siglas, -a/-o/-i','das Auto → die Autos; das Handy → die Handys'],
  ['-nen','femininos em -in','die Lehrerin → die Lehrerinnen']]}}
]}
],

struct: [
{id:'v2', lvl:'A1', t:{pt:'Posição do verbo (V2, V1, verbo no fim)', de:'Verbposition'}, b:[
 {p:{pt:'Na oração principal o verbo conjugado fica SEMPRE na 2ª posição. A 1ª posição pode ser o sujeito ou qualquer outro elemento — aí o sujeito vai para depois do verbo (inversão).', de:'Im Hauptsatz steht das konjugierte Verb immer auf Position 2. Position 1 kann das Subjekt oder ein anderes Satzglied sein – dann steht das Subjekt nach dem Verb.'}},
 {tbl:{h:['Posição 1','Posição 2 (verbo)','Resto'], r:[['Ich','fahre','morgen nach Berlin.'],['Morgen','fahre','ich nach Berlin.'],['Nach Berlin','fahre','ich morgen.']]}},
 {p:{pt:'Pergunta sim/não: verbo na 1ª posição (Fährst du morgen?). Pergunta com W: palavra W + verbo (Wann fährst du?). Oração subordinada: verbo no fim (..., weil ich morgen fahre).', de:'Ja/Nein-Frage: Verb auf Position 1. W-Frage: W-Wort + Verb. Nebensatz: Verb am Ende.'}},
 {ex:['Fährst du morgen nach Berlin?','Wann fährst du nach Berlin?','Ich bleibe zu Hause, weil ich krank bin.']}
]},
{id:'klammer', lvl:'A1', t:{pt:'Satzklammer (o "parêntese" do verbo)', de:'Satzklammer'}, b:[
 {p:{pt:'Quando o verbo tem duas partes, a parte conjugada fica na posição 2 e a outra vai para o FIM da frase. Isso acontece com verbos separáveis, modais, Perfekt, Futur e Passiv.', de:'Hat das Verb zwei Teile, steht der konjugierte Teil auf Position 2 und der andere Teil am Satzende: trennbare Verben, Modalverben, Perfekt, Futur, Passiv.'}},
 {tbl:{h:['','Pos. 2','meio / Mittelfeld','fim / Ende'], r:[
  ['Ich','stehe','jeden Tag um 7 Uhr','auf.'],['Ich','muss','heute lange','arbeiten.'],['Wir','haben','gestern Pizza','gegessen.'],['Sie','wird','nächstes Jahr','heiraten.'],['Das Haus','wurde','1900','gebaut.']]}}
]},
{id:'tekamolo', lvl:'A2', t:{pt:'Ordem no meio da frase (TeKaMoLo)', de:'TeKaMoLo'}, b:[
 {p:{pt:'Complementos adverbiais costumam seguir a ordem: Temporal (quando) – Kausal (por quê) – Modal (como) – Lokal (onde).', de:'Angaben stehen meist in der Reihenfolge: temporal – kausal – modal – lokal.'}},
 {ex:['Ich fahre morgen wegen der Arbeit mit dem Zug nach Hamburg.','Sie ist gestern trotz des Regens zu Fuß ins Büro gegangen.']},
 {p:{pt:'Objetos: pronome antes de substantivo. Dois substantivos: dativo antes do acusativo (Ich gebe dem Kind das Buch). Dois pronomes: acusativo antes do dativo (Ich gebe es ihm).', de:'Objekte: Pronomen vor Nomen. Zwei Nomen: Dativ vor Akkusativ. Zwei Pronomen: Akkusativ vor Dativ.'}}
]},
{id:'konj', lvl:'A2', t:{pt:'Conjunções (posição 0) e subordinadas', de:'Konjunktionen und Nebensätze'}, b:[
 {p:{pt:'und, aber, oder, denn, sondern ficam na "posição 0": não mudam a ordem da frase.', de:'und, aber, oder, denn, sondern stehen auf Position 0 und ändern die Wortstellung nicht.'}},
 {ex:['Ich bin müde, aber ich arbeite noch.','Ich bleibe zu Hause, denn ich bin krank.']},
 {p:{pt:'Conjunções subordinativas mandam o verbo conjugado para o FIM:', de:'Subordinierende Konjunktionen schicken das konjugierte Verb ans Ende:'}},
 {li:[['weil / da',{pt:'causa',de:'Grund'}],['dass',{pt:'"que" (conteúdo)',de:'Inhalt'}],['wenn',{pt:'condição; ou "sempre que"',de:'Bedingung, Wiederholung'}],['als',{pt:'uma vez no passado',de:'einmalig in der Vergangenheit'}],['ob',{pt:'"se" em pergunta indireta',de:'indirekte Ja/Nein-Frage'}],['obwohl',{pt:'concessão (apesar de)',de:'Gegengrund'}],['damit',{pt:'finalidade',de:'Zweck'}],['während',{pt:'simultaneidade',de:'Gleichzeitigkeit'}],['nachdem',{pt:'anterioridade',de:'Vorzeitigkeit'}],['bevor',{pt:'posterioridade',de:'Nachzeitigkeit'}],['bis',{pt:'até que',de:'Endpunkt'}],['seit(dem)',{pt:'desde que',de:'Anfangspunkt'}],['sodass',{pt:'consequência',de:'Folge'}],['falls',{pt:'caso',de:'Bedingung'}]]},
 {ex:['Ich lerne Deutsch, weil ich in Deutschland arbeite.','Ich weiß nicht, ob er heute kommt.','Als ich ein Kind war, wohnte ich in Brasilien.','Wenn es regnet, bleiben wir zu Hause.']},
 {p:{pt:'Se a subordinada vem primeiro, ela ocupa a posição 1 e o verbo principal vem logo depois: "Wenn es regnet, bleiben wir zu Hause."', de:'Steht der Nebensatz vorne, ist er Position 1 – danach folgt sofort das Verb des Hauptsatzes.'}}
]},
{id:'adverb', lvl:'B1', t:{pt:'Advérbios de ligação (deshalb, trotzdem...)', de:'Konjunktionaladverbien'}, b:[
 {p:{pt:'Eles ocupam a posição 1, então o verbo vem logo depois e o sujeito vai para trás.', de:'Sie stehen auf Position 1, danach folgt das Verb, dann das Subjekt.'}},
 {li:[['deshalb / deswegen / darum',{pt:'consequência',de:'Folge'}],['trotzdem',{pt:'concessão',de:'Gegengrund'}],['dann / danach',{pt:'sequência',de:'Reihenfolge'}],['außerdem',{pt:'adição',de:'Ergänzung'}],['sonst',{pt:'alternativa/ameaça',de:'Alternative'}],['stattdessen',{pt:'substituição',de:'Ersatz'}],['allerdings',{pt:'restrição',de:'Einschränkung'}]]},
 {ex:['Ich bin krank, deshalb bleibe ich zu Hause.','Es regnet, trotzdem gehen wir spazieren.','Beeil dich, sonst verpassen wir den Zug.']}
]},
{id:'doppel', lvl:'B1', t:{pt:'Conjunções duplas', de:'Zweiteilige Konnektoren'}, b:[
 {li:[['entweder … oder',{pt:'ou … ou',de:'Alternative'}],['weder … noch',{pt:'nem … nem',de:'doppelte Verneinung'}],['sowohl … als auch',{pt:'tanto … quanto',de:'Aufzählung'}],['nicht nur … sondern auch',{pt:'não só … mas também',de:'Steigerung'}],['zwar … aber',{pt:'é verdade que … mas',de:'Einschränkung'}],['je … desto/umso',{pt:'quanto mais … mais',de:'Proportion'}]]},
 {ex:['Wir fahren entweder mit dem Zug oder mit dem Auto.','Er spricht weder Englisch noch Deutsch.','Je mehr ich übe, desto besser spreche ich.']}
]},
{id:'praep', lvl:'A1', t:{pt:'Preposições e seus casos', de:'Präpositionen und Kasus'}, b:[
 {tbl:{h:['Caso / Kasus','Preposições / Präpositionen'], c:true, r:[
  ['Akkusativ','bis, durch, für, gegen, ohne, um, entlang (depois do subst.)'],
  ['Dativ','aus, bei, mit, nach, seit, von, zu, gegenüber, ab, außer'],
  ['Genitiv','wegen, trotz, während, (an)statt, innerhalb, außerhalb, aufgrund'],
  ['Akk / Dat','an, auf, hinter, in, neben, über, unter, vor, zwischen']]}},
 {p:{pt:'Preposições de duas vias (Wechselpräpositionen): Wohin? (movimento para um destino) → acusativo. Wo? (lugar, sem mudar de lugar) → dativo.', de:'Wechselpräpositionen: Wohin? → Akkusativ; Wo? → Dativ.'}},
 {ex:['Ich lege das Buch auf den Tisch. (wohin?)','Das Buch liegt auf dem Tisch. (wo?)','Ich gehe in die Küche. / Ich bin in der Küche.','Wir fahren mit dem Bus zur Arbeit.','Wegen des Regens bleiben wir zu Hause.']},
 {p:{pt:'Contrações comuns: an dem → am, in dem → im, zu dem → zum, zu der → zur, in das → ins, an das → ans, bei dem → beim, von dem → vom.', de:'Häufige Verschmelzungen: am, im, zum, zur, ins, ans, beim, vom.'}},
 {p:{pt:'Verbos de posição × colocação: stellen/stehen (em pé), legen/liegen (deitado), setzen/sitzen (sentado), hängen (pendurar/estar pendurado), stecken. O primeiro de cada par pede acusativo (wohin), o segundo dativo (wo).', de:'stellen/stehen, legen/liegen, setzen/sitzen, hängen, stecken: Bewegung → Akkusativ, Position → Dativ.'}}
]},
{id:'verbpraep', lvl:'B1', t:{pt:'Verbos com preposição fixa', de:'Verben mit Präpositionen'}, b:[
 {p:{pt:'Muitos verbos exigem uma preposição fixa com um caso fixo. Aprenda-os como bloco. Para coisas usa-se da-/wo- (darauf, worauf); para pessoas, preposição + pronome (auf ihn, auf wen).', de:'Viele Verben haben eine feste Präposition mit festem Kasus. Für Sachen: da-/wo- (darauf, worauf); für Personen: Präposition + Pronomen.'}},
 {li:[['abhängen von + Dat',{pt:'depender de',de:''}],['achten auf + Akk',{pt:'prestar atenção em',de:''}],['anfangen mit + Dat',{pt:'começar com',de:''}],['ankommen auf + Akk',{pt:'depender de (es kommt darauf an)',de:''}],['sich anpassen an + Akk',{pt:'adaptar-se a',de:''}],['antworten auf + Akk',{pt:'responder a',de:''}],['arbeiten an + Dat / bei + Dat',{pt:'trabalhar em (projeto) / na (empresa)',de:''}],['sich ärgern über + Akk',{pt:'irritar-se com',de:''}],['aufhören mit + Dat',{pt:'parar com',de:''}],['aufpassen auf + Akk',{pt:'tomar conta de',de:''}],['sich aufregen über + Akk',{pt:'irritar-se com',de:''}],['ausgeben für + Akk',{pt:'gastar com',de:''}],['sich auswirken auf + Akk',{pt:'ter efeito sobre',de:''}],['sich bedanken bei + Dat / für + Akk',{pt:'agradecer a / por',de:''}],['beginnen mit + Dat',{pt:'começar com',de:''}],['beitragen zu + Dat',{pt:'contribuir para',de:''}],['sich bemühen um + Akk',{pt:'esforçar-se por',de:''}],['berichten über + Akk / von + Dat',{pt:'relatar sobre',de:''}],['sich beschäftigen mit + Dat',{pt:'ocupar-se com',de:''}],['sich beschweren über + Akk / bei + Dat',{pt:'reclamar de / com',de:''}],['bestehen aus + Dat / auf + Dat',{pt:'consistir em / insistir em',de:''}],['sich beteiligen an + Dat',{pt:'participar de',de:''}],['sich bewerben um + Akk / bei + Dat',{pt:'candidatar-se a / em',de:''}],['sich beziehen auf + Akk',{pt:'referir-se a',de:''}],['bitten um + Akk',{pt:'pedir algo',de:''}],['danken für + Akk',{pt:'agradecer por',de:''}],['denken an + Akk',{pt:'pensar em',de:''}],['denken über + Akk',{pt:'achar de, opinar sobre',de:''}],['dienen zu + Dat',{pt:'servir para',de:''}],['diskutieren über + Akk / mit + Dat',{pt:'discutir sobre / com',de:''}],['sich eignen für + Akk',{pt:'ser adequado para',de:''}],['einladen zu + Dat',{pt:'convidar para',de:''}],['sich einsetzen für + Akk',{pt:'empenhar-se por',de:''}],['sich engagieren für + Akk',{pt:'engajar-se em',de:''}],['sich entscheiden für + Akk / gegen + Akk',{pt:'decidir-se por / contra',de:''}],['sich entschließen zu + Dat',{pt:'decidir-se a',de:''}],['sich entschuldigen bei + Dat / für + Akk',{pt:'desculpar-se com / por',de:''}],['sich entwickeln zu + Dat',{pt:'transformar-se em',de:''}],['sich erholen von + Dat',{pt:'recuperar-se de',de:''}],['sich erinnern an + Akk',{pt:'lembrar-se de',de:''}],['erkennen an + Dat',{pt:'reconhecer por',de:''}],['sich erkundigen nach + Dat',{pt:'informar-se sobre',de:''}],['erzählen von + Dat / über + Akk',{pt:'contar sobre',de:''}],['fehlen an + Dat',{pt:'faltar (es fehlt an …)',de:''}],['fliehen vor + Dat',{pt:'fugir de',de:''}],['fragen nach + Dat',{pt:'perguntar por',de:''}],['sich freuen auf + Akk',{pt:'aguardar com alegria (futuro)',de:''}],['sich freuen über + Akk',{pt:'alegrar-se com (presente/passado)',de:''}],['führen zu + Dat',{pt:'levar a',de:''}],['sich fürchten vor + Dat',{pt:'temer',de:''}],['gehen um + Akk',{pt:'tratar-se de (es geht um …)',de:''}],['gehören zu + Dat',{pt:'fazer parte de',de:''}],['sich gewöhnen an + Akk',{pt:'acostumar-se com',de:''}],['glauben an + Akk',{pt:'acreditar em',de:''}],['gratulieren zu + Dat',{pt:'parabenizar por',de:''}],['halten von + Dat',{pt:'achar de (opinião)',de:''}],['halten für + Akk',{pt:'considerar como',de:''}],['sich halten an + Akk',{pt:'seguir (regras, combinado)',de:''}],['handeln von + Dat',{pt:'tratar de (livro, filme)',de:''}],['handeln mit + Dat',{pt:'negociar com, comerciar',de:''}],['helfen bei + Dat',{pt:'ajudar com',de:''}],['hoffen auf + Akk',{pt:'ter esperança de',de:''}],['hören von + Dat',{pt:'ouvir falar de',de:''}],['hören auf + Akk',{pt:'obedecer, dar ouvidos a',de:''}],['sich informieren über + Akk',{pt:'informar-se sobre',de:''}],['sich interessieren für + Akk',{pt:'interessar-se por',de:''}],['kämpfen für + Akk / gegen + Akk',{pt:'lutar por / contra',de:''}],['kämpfen um + Akk',{pt:'lutar para conseguir',de:''}],['sich konzentrieren auf + Akk',{pt:'concentrar-se em',de:''}],['sich kümmern um + Akk',{pt:'cuidar de',de:''}],['lachen über + Akk',{pt:'rir de',de:''}],['leben von + Dat',{pt:'viver de',de:''}],['leiden an/unter + Dat',{pt:'sofrer de / com',de:''}],['liegen an + Dat',{pt:'dever-se a',de:''}],['nachdenken über + Akk',{pt:'refletir sobre',de:''}],['neigen zu + Dat',{pt:'tender a',de:''}],['passen zu + Dat',{pt:'combinar com',de:''}],['protestieren gegen + Akk',{pt:'protestar contra',de:''}],['reagieren auf + Akk',{pt:'reagir a',de:''}],['rechnen mit + Dat',{pt:'contar com',de:''}],['reden über + Akk / mit + Dat',{pt:'falar sobre / com',de:''}],['riechen nach + Dat',{pt:'cheirar a',de:''}],['sagen zu + Dat',{pt:'achar de (Was sagst du dazu?)',de:''}],['schicken an + Akk',{pt:'enviar para',de:''}],['schimpfen über + Akk / mit + Dat',{pt:'reclamar de / brigar com',de:''}],['schmecken nach + Dat',{pt:'ter gosto de',de:''}],['schreiben an + Akk / über + Akk',{pt:'escrever para / sobre',de:''}],['schützen vor + Dat',{pt:'proteger de',de:''}],['sich sehnen nach + Dat',{pt:'ter saudade de',de:''}],['sorgen für + Akk',{pt:'cuidar de, providenciar',de:''}],['sich sorgen um + Akk',{pt:'preocupar-se com',de:''}],['sprechen über + Akk / mit + Dat',{pt:'falar sobre / com',de:''}],['sprechen von + Dat',{pt:'falar de',de:''}],['sterben an + Dat',{pt:'morrer de',de:''}],['streiten mit + Dat / über + Akk',{pt:'brigar com / por',de:''}],['suchen nach + Dat',{pt:'procurar por',de:''}],['teilnehmen an + Dat',{pt:'participar de',de:''}],['telefonieren mit + Dat',{pt:'telefonar para',de:''}],['träumen von + Dat',{pt:'sonhar com',de:''}],['sich treffen mit + Dat',{pt:'encontrar-se com',de:''}],['übersetzen in + Akk',{pt:'traduzir para',de:''}],['überreden zu + Dat',{pt:'convencer a (fazer)',de:''}],['überzeugen von + Dat',{pt:'convencer de',de:''}],['umgehen mit + Dat',{pt:'lidar com',de:''}],['sich unterhalten über + Akk / mit + Dat',{pt:'conversar sobre / com',de:''}],['sich verabreden mit + Dat',{pt:'marcar encontro com',de:''}],['sich verabschieden von + Dat',{pt:'despedir-se de',de:''}],['verfügen über + Akk',{pt:'dispor de',de:''}],['vergleichen mit + Dat',{pt:'comparar com',de:''}],['sich verlassen auf + Akk',{pt:'contar com, confiar em',de:''}],['sich verlieben in + Akk',{pt:'apaixonar-se por',de:''}],['verstehen von + Dat',{pt:'entender de',de:''}],['sich verstehen mit + Dat',{pt:'dar-se bem com',de:''}],['verzichten auf + Akk',{pt:'abrir mão de',de:''}],['sich vorbereiten auf + Akk',{pt:'preparar-se para',de:''}],['warnen vor + Dat',{pt:'alertar sobre',de:''}],['warten auf + Akk',{pt:'esperar por',de:''}],['sich wehren gegen + Akk',{pt:'defender-se de',de:''}],['sich wenden an + Akk',{pt:'dirigir-se a',de:''}],['wissen von + Dat / über + Akk',{pt:'saber de / sobre',de:''}],['sich wundern über + Akk',{pt:'admirar-se com',de:''}],['zählen zu + Dat',{pt:'fazer parte de',de:''}],['zählen auf + Akk',{pt:'contar com',de:''}],['zweifeln an + Dat',{pt:'duvidar de',de:''}],['zwingen zu + Dat',{pt:'obrigar a',de:''}]]},
 {ex:['Ich warte auf den Bus. – Worauf wartest du? – Ich warte darauf.','Ich warte auf meine Freundin. – Auf wen wartest du? – Auf sie.']}
]},
{id:'dativverb', lvl:'A2', t:{pt:'Verbos que pedem dativo', de:'Verben mit Dativ'}, b:[
 {p:{pt:'Estes verbos têm o objeto (geralmente uma pessoa) no dativo:', de:'Diese Verben haben ein Dativobjekt (meist eine Person):'}},
 {li:[['helfen',{pt:'ajudar',de:''}],['danken',{pt:'agradecer',de:''}],['gefallen',{pt:'agradar',de:''}],['gehören',{pt:'pertencer',de:''}],['antworten',{pt:'responder',de:''}],['gratulieren',{pt:'parabenizar',de:''}],['schmecken',{pt:'ter bom gosto (para alguém)',de:''}],['passen',{pt:'servir',de:''}],['stehen',{pt:'ficar bem (roupa)',de:''}],['fehlen',{pt:'fazer falta',de:''}],['folgen',{pt:'seguir',de:''}],['glauben',{pt:'acreditar (em alguém)',de:''}],['vertrauen',{pt:'confiar',de:''}],['zuhören',{pt:'escutar',de:''}],['begegnen',{pt:'encontrar por acaso',de:''}],['wehtun',{pt:'doer',de:''}],['leidtun',{pt:'lamentar',de:''}],['gelingen',{pt:'dar certo',de:''}]]},
 {ex:['Das Kleid gefällt mir.','Kannst du mir helfen?','Wem gehört das?','Der Kopf tut mir weh.','Es tut mir leid.']},
 {p:{pt:'Verbos com dativo + acusativo (alguém + algo): geben, schenken, zeigen, erklären, schicken, bringen, leihen, empfehlen, sagen, erzählen. "Ich zeige dem Kunden (Dat) die Wohnung (Akk)."', de:'Verben mit Dativ + Akkusativ: geben, schenken, zeigen, erklären, schicken, bringen, leihen, empfehlen, sagen, erzählen.'}}
]},
{id:'negation', lvl:'A1', t:{pt:'Negação: nicht ou kein?', de:'Negation: nicht oder kein?'}, b:[
 {p:{pt:'"kein" nega substantivos com artigo indefinido ou sem artigo. "nicht" nega todo o resto: verbos, adjetivos, advérbios e substantivos com artigo definido.', de:'"kein" verneint Nomen mit unbestimmtem Artikel oder ohne Artikel. "nicht" verneint alles andere.'}},
 {ex:['Ich habe ein Auto. → Ich habe kein Auto.','Ich trinke Kaffee. → Ich trinke keinen Kaffee.','Ich komme heute nicht.','Das ist nicht mein Auto.','Ich habe das Buch nicht gelesen.']},
 {p:{pt:'Posição de "nicht": nega a frase inteira → no fim do meio da frase (antes da 2ª parte do verbo). Nega um elemento → antes desse elemento.', de:'Satznegation: am Ende des Mittelfelds. Teilnegation: direkt vor dem verneinten Element.'}}
]},
{id:'tempus', lvl:'A2', t:{pt:'Perfekt ou Präteritum?', de:'Perfekt oder Präteritum?'}, b:[
 {p:{pt:'Na fala, o passado normalmente é o Perfekt (haben/sein + Partizip II). O Präteritum é típico da escrita (jornais, livros). Mas sein, haben, os modais e alguns verbos (es gibt → es gab, wissen) usam o Präteritum também na fala.', de:'Gesprochen meist Perfekt, geschrieben oft Präteritum. sein, haben, Modalverben und einige andere Verben stehen auch mündlich im Präteritum.'}},
 {p:{pt:'Perfekt com "sein": verbos de movimento ou mudança de estado sem objeto direto (gehen, fahren, kommen, aufstehen, einschlafen, sterben, werden) e sein, bleiben, passieren. Todos os outros usam "haben".', de:'Perfekt mit "sein": Verben der Bewegung oder Zustandsänderung ohne Akkusativobjekt sowie sein, bleiben, passieren. Sonst "haben".'}},
 {ex:['Ich bin gestern ins Kino gegangen.','Wir haben Pizza gegessen.','Ich war krank und hatte keine Zeit.','Ich konnte nicht kommen.']},
 {p:{pt:'Plusquamperfekt (hatte/war + Partizip II) = algo anterior a outro passado. Futur I (werden + Inf.) = futuro/suposição; no dia a dia o presente + expressão de tempo basta: "Morgen fahre ich nach Berlin."', de:'Plusquamperfekt = Vorvergangenheit. Futur I = Zukunft/Vermutung; im Alltag reicht oft Präsens + Zeitangabe.'}}
]},
{id:'modal', lvl:'A1', t:{pt:'Verbos modais', de:'Modalverben'}, b:[
 {tbl:{h:['','können','müssen','dürfen','wollen','sollen','mögen','möchten'], r:[
  ['ich','kann','muss','darf','will','soll','mag','möchte'],['du','kannst','musst','darfst','willst','sollst','magst','möchtest'],['er/sie/es','kann','muss','darf','will','soll','mag','möchte'],
  ['wir','können','müssen','dürfen','wollen','sollen','mögen','möchten'],['ihr','könnt','müsst','dürft','wollt','sollt','mögt','möchtet'],['sie/Sie','können','müssen','dürfen','wollen','sollen','mögen','möchten']]}},
 {li:[['können',{pt:'poder (capacidade, possibilidade)',de:'Fähigkeit, Möglichkeit'}],['müssen',{pt:'ter que (necessidade)',de:'Notwendigkeit'}],['nicht müssen',{pt:'não precisar',de:'nicht nötig'}],['dürfen',{pt:'poder (permissão)',de:'Erlaubnis'}],['nicht dürfen',{pt:'não poder (proibição)',de:'Verbot'}],['wollen',{pt:'querer (intenção forte)',de:'Wille'}],['sollen',{pt:'dever (ordem de outra pessoa)',de:'Auftrag'}],['mögen',{pt:'gostar de',de:'Vorliebe'}],['möchten',{pt:'gostaria (pedido educado)',de:'höflicher Wunsch'}]]},
 {ex:['Ich kann gut schwimmen.','Du musst nicht kommen.','Hier darf man nicht rauchen.','Ich möchte einen Kaffee, bitte.']},
 {p:{pt:'O modal fica na posição 2 e o infinitivo vai para o fim. Na subordinada, o modal vai para o fim: "..., weil ich arbeiten muss."', de:'Modalverb auf Position 2, Infinitiv am Ende. Im Nebensatz steht das Modalverb ganz am Ende.'}}
]},
{id:'passiv', lvl:'B1', t:{pt:'Voz passiva', de:'Passiv'}, b:[
 {p:{pt:'Vorgangspassiv (processo): werden + Partizip II. O agente, se aparecer, vem com "von" (+ Dat); um meio/causa com "durch" (+ Akk).', de:'Vorgangspassiv: werden + Partizip II. Täter mit "von" (+ Dat), Mittel mit "durch" (+ Akk).'}},
 {tbl:{h:['Tempo / Tempus','Exemplo / Beispiel'], r:[['Präsens','Das Haus wird gebaut.'],['Präteritum','Das Haus wurde gebaut.'],['Perfekt','Das Haus ist gebaut worden.'],['mit Modalverb','Das Haus muss gebaut werden.']]}},
 {p:{pt:'Zustandspassiv (estado/resultado): sein + Partizip II.', de:'Zustandspassiv (Resultat): sein + Partizip II.'}},
 {ex:['Die Tür wird geöffnet. (alguém está abrindo)','Die Tür ist geöffnet. (está aberta)','Der Brief wurde von meiner Mutter geschrieben.','Hier wird nicht geraucht.']}
]},
{id:'konj2', lvl:'B1', t:{pt:'Konjunktiv II (desejos, hipóteses, cortesia)', de:'Konjunktiv II'}, b:[
 {p:{pt:'Usa-se para pedidos educados, desejos, conselhos e situações irreais. Com a maioria dos verbos usa-se würde + infinitivo; com sein, haben, os modais e alguns verbos frequentes usa-se a forma própria (wäre, hätte, könnte, müsste, käme, ginge, wüsste).', de:'Für Höflichkeit, Wünsche, Ratschläge und Irreales. Meist würde + Infinitiv; bei sein, haben, Modalverben und häufigen Verben die eigene Form.'}},
 {ex:['Könnten Sie mir bitte helfen?','Ich hätte gern einen Tee.','Wenn ich Zeit hätte, würde ich mehr lesen.','Ich wäre gern am Meer.','An deiner Stelle würde ich zum Arzt gehen.','Wenn ich das gewusst hätte, wäre ich gekommen. (passado)']}
]},
{id:'konj1', lvl:'B2', t:{pt:'Konjunktiv I (discurso indireto)', de:'Konjunktiv I'}, b:[
 {p:{pt:'Típico de jornais para reproduzir o que alguém disse sem se comprometer. Forma: raiz do infinitivo + -e, -est, -e, -en, -et, -en. Quando coincide com o indicativo, usa-se o Konjunktiv II.', de:'In der indirekten Rede, besonders in Medien. Stamm + -e, -est, -e, -en, -et, -en. Ist die Form gleich wie der Indikativ, nimmt man Konjunktiv II.'}},
 {ex:['Er sagt, er sei krank.','Sie sagte, sie habe keine Zeit.','Der Minister erklärte, die Lage werde besser.','Sie sagen, sie hätten keine Zeit. (KI = Indikativ → KII)']}
]},
{id:'zuinf', lvl:'B1', t:{pt:'zu + infinitivo, um … zu', de:'Infinitiv mit zu'}, b:[
 {p:{pt:'Depois de muitos verbos, substantivos e adjetivos usa-se zu + infinitivo no fim. Em verbos separáveis, o zu vai no meio (anzurufen).', de:'Nach vielen Verben, Nomen und Adjektiven steht zu + Infinitiv am Ende. Bei trennbaren Verben steht zu in der Mitte (anzurufen).'}},
 {ex:['Ich habe keine Lust, heute zu kochen.','Es ist wichtig, pünktlich zu sein.','Vergiss nicht, mich anzurufen.','Ich lerne Deutsch, um in Deutschland zu arbeiten.','Er geht, ohne sich zu verabschieden.','Statt zu lernen, sieht er fern.']},
 {p:{pt:'Sem zu: depois de modais, werden, lassen, e verbos de percepção (sehen, hören) e gehen/bleiben + infinitivo.', de:'Ohne zu: nach Modalverben, werden, lassen, Wahrnehmungsverben und gehen/bleiben.'}}
]},
{id:'komparativ', lvl:'A2', t:{pt:'Comparativo e superlativo', de:'Komparativ und Superlativ'}, b:[
 {tbl:{h:['Positiv','Komparativ','Superlativ'], r:[['schnell','schneller','am schnellsten'],['alt','älter','am ältesten'],['groß','größer','am größten'],['gut','besser','am besten'],['viel','mehr','am meisten'],['gern','lieber','am liebsten'],['hoch','höher','am höchsten'],['nah','näher','am nächsten']]}},
 {p:{pt:'Comparação de igualdade: so … wie. De desigualdade: Komparativ + als. Antes de substantivo, o comparativo e o superlativo também são declinados (der schnellere Zug, das beste Restaurant).', de:'Gleichheit: so … wie. Ungleichheit: Komparativ + als. Vor dem Nomen werden die Formen dekliniert.'}},
 {ex:['Berlin ist größer als München.','Er ist so alt wie ich.','Ich trinke lieber Tee als Kaffee.','Das ist das beste Restaurant der Stadt.']}
]},
{id:'nvv', lvl:'B2', t:{pt:'Expressões verbo-substantivo', de:'Nomen-Verb-Verbindungen'}, b:[
 {p:{pt:'Comuns em textos formais e nas provas B2/C1. O verbo perde parte do significado; o sentido está no substantivo.', de:'Typisch für formelle Texte und Prüfungen B2/C1.'}},
 {li:[['eine Entscheidung treffen',{pt:'tomar uma decisão',de:'entscheiden'}],['in Frage kommen',{pt:'ser uma opção',de:'möglich sein'}],['zur Verfügung stehen / stellen',{pt:'estar / pôr à disposição',de:''}],['Rücksicht nehmen auf',{pt:'ter consideração com',de:''}],['in Kontakt treten mit',{pt:'entrar em contato com',de:''}],['eine Rolle spielen',{pt:'desempenhar um papel',de:''}],['Kritik üben an',{pt:'criticar',de:'kritisieren'}],['einen Antrag stellen',{pt:'fazer um requerimento',de:'beantragen'}],['in Kraft treten',{pt:'entrar em vigor',de:''}],['zur Sprache bringen',{pt:'mencionar, levantar (um tema)',de:''}],['Bescheid geben / sagen',{pt:'avisar',de:''}],['eine Frage stellen',{pt:'fazer uma pergunta',de:'fragen'}],['in Anspruch nehmen',{pt:'utilizar, recorrer a',de:''}],['zum Ausdruck bringen',{pt:'expressar',de:'ausdrücken'}],['unter Druck stehen',{pt:'estar sob pressão',de:''}]]}
]},
{id:'partizip', lvl:'B2', t:{pt:'Particípios como adjetivo', de:'Partizipien als Adjektive'}, b:[
 {p:{pt:'Partizip I (infinitivo + d) = ação em andamento; Partizip II = ação concluída ou passiva. Ambos se declinam como adjetivos.', de:'Partizip I (Infinitiv + d) = gleichzeitig/aktiv; Partizip II = abgeschlossen/passiv. Beide werden wie Adjektive dekliniert.'}},
 {ex:['das schlafende Kind (que está dormindo)','die geschlossene Tür (que foi fechada)','der seit Jahren steigende Preis','das von uns gekaufte Haus']}
]},
{id:'nominal', lvl:'C1', t:{pt:'Nominalização (estilo formal)', de:'Nominalisierung'}, b:[
 {p:{pt:'Em textos acadêmicos e formais transformam-se orações em grupos nominais, geralmente com preposição + genitivo.', de:'In wissenschaftlichen und formellen Texten werden Sätze in Nominalgruppen umgeformt.'}},
 {tbl:{h:['Verbal','Nominal'], r:[['weil es regnet','wegen des Regens'],['obwohl er krank war','trotz seiner Krankheit'],['nachdem er angekommen war','nach seiner Ankunft'],['wenn man es benutzt','bei der Benutzung'],['um die Qualität zu verbessern','zur Verbesserung der Qualität'],['während wir verhandelten','während der Verhandlungen']]}}
]}
],

extra: [
{id:'genus', lvl:'A1', t:{pt:'Gênero pela terminação', de:'Genus an der Endung erkennen'}, b:[
 {tbl:{h:['der (m)','die (f)','das (n)'], r:[
  ['-er (pessoa/aparelho): der Lehrer, der Computer','-ung: die Wohnung','-chen, -lein: das Mädchen'],
  ['-ling: der Frühling','-heit / -keit: die Freiheit, die Möglichkeit','-ment: das Dokument'],
  ['-ismus: der Tourismus','-schaft: die Freundschaft','-um: das Zentrum'],
  ['-or: der Motor','-ion: die Information','-nis (maioria): das Ergebnis'],
  ['-ig, -ich: der Honig, der Teppich','-tät: die Universität','Ge- (coletivo): das Gemüse'],
  ['dias, meses, estações: der Montag, der Mai','-ie, -ik, -ur: die Familie, die Musik, die Natur','infinitivo como subst.: das Essen'],
  ['pontos cardeais, tempo: der Norden, der Regen','-ei, -enz, -anz: die Bäckerei, die Konkurrenz','-o (maioria): das Auto, das Kino'],
  ['bebidas alcoólicas: der Wein (mas das Bier)','números substantivados: die Eins','metais, cores: das Gold, das Rot']]}},
 {p:{pt:'São tendências fortes, não regras absolutas. Em palavras compostas, o gênero é sempre o da última palavra: das Haus + die Tür = die Haustür.', de:'Das sind Tendenzen, keine absoluten Regeln. Bei Komposita bestimmt das letzte Wort das Genus.'}}
]},
{id:'trennbar', lvl:'A1', t:{pt:'Prefixos separáveis e inseparáveis', de:'Trennbare und untrennbare Verben'}, b:[
 {tbl:{h:['Separáveis (tônicos)','Inseparáveis (átonos)','Os dois'], r:[['ab-, an-, auf-, aus-, bei-, ein-, fest-, her-, hin-, los-, mit-, nach-, vor-, weg-, weiter-, zu-, zurück-, zusammen-','be-, emp-, ent-, er-, ge-, miss-, ver-, zer-','durch-, über-, um-, unter-, wieder-, wider-']]}},
 {ex:['Der Zug kommt um 8 Uhr an. → Der Zug ist angekommen.','Ich verstehe dich nicht. → Ich habe dich nicht verstanden.','Er zieht nächste Woche um. (separável)','Kannst du das übersetzen? → Ich habe es übersetzt. (inseparável)']},
 {p:{pt:'Inseparáveis não recebem ge- no Partizip II (bekommen, verstanden). Os separáveis colocam o ge- entre o prefixo e o verbo (angekommen, aufgestanden).', de:'Untrennbare Verben haben kein ge- im Partizip II. Trennbare Verben haben ge- zwischen Präfix und Verb.'}}
]},
{id:'konnektoren', lvl:'B1', t:{pt:'Conectores para textos e opiniões', de:'Redemittel und Konnektoren'}, b:[
 {li:[['Meiner Meinung nach …',{pt:'dar opinião (verbo vem logo depois)',de:'Meinung äußern'}],['Ich bin der Ansicht, dass …',{pt:'dar opinião',de:'Meinung äußern'}],['Einerseits … andererseits …',{pt:'contrapor',de:'abwägen'}],['Im Gegensatz dazu …',{pt:'contrastar',de:'Gegensatz'}],['Zum Beispiel / beispielsweise',{pt:'exemplificar',de:'Beispiel'}],['Außerdem / darüber hinaus',{pt:'acrescentar',de:'Ergänzung'}],['Zunächst … dann … schließlich',{pt:'ordenar',de:'Reihenfolge'}],['Zusammenfassend lässt sich sagen, dass …',{pt:'concluir',de:'Fazit'}],['Ich stimme dir zu. / Da hast du recht.',{pt:'concordar',de:'Zustimmung'}],['Da bin ich anderer Meinung.',{pt:'discordar',de:'Widerspruch'}],['Das stimmt zwar, aber …',{pt:'concordar em parte',de:'Einschränkung'}],['Es kommt darauf an, ob …',{pt:'depende',de:'Bedingung'}]]}
]},
{id:'ausdruecke', lvl:'A1', t:{pt:'Expressões do dia a dia', de:'Alltagsausdrücke'}, b:[
 {li:[['Wie geht\'s? – Gut, danke. Und dir?',{pt:'cumprimento informal',de:'informell'}],['Alles klar.',{pt:'entendido / tudo certo',de:'verstanden'}],['Bis später! / Bis bald! / Tschüss!',{pt:'despedidas',de:'Abschied'}],['Schönes Wochenende!',{pt:'despedida de sexta-feira',de:'Freitag'}],['Feierabend!',{pt:'fim do expediente',de:'Arbeitsende'}],['Mahlzeit!',{pt:'cumprimento na hora do almoço (trabalho)',de:'Mittagsgruß'}],['Guten Appetit!',{pt:'bom apetite',de:''}],['Prost! / Zum Wohl!',{pt:'brinde',de:''}],['Gesundheit!',{pt:'depois de um espirro',de:'nach dem Niesen'}],['Gute Besserung!',{pt:'melhoras',de:'Krankheit'}],['Herzlichen Glückwunsch!',{pt:'parabéns',de:''}],['Das macht nichts. / Kein Problem.',{pt:'tudo bem, sem problema',de:''}],['Gern geschehen. / Gerne.',{pt:'de nada',de:''}],['Keine Ahnung.',{pt:'não faço ideia',de:''}],['Das ist mir egal.',{pt:'tanto faz',de:''}],['Doch!',{pt:'resposta positiva a uma pergunta negativa',de:'Widerspruch auf negative Frage'}],['Genau. / Stimmt.',{pt:'exatamente / é verdade',de:''}],['Schade!',{pt:'que pena',de:''}],['Mach\'s gut!',{pt:'se cuida',de:''}],['Ich drücke dir die Daumen.',{pt:'torço por você',de:'Glück wünschen'}],['Ich verstehe nur Bahnhof.',{pt:'não entendo nada',de:'nichts verstehen'}],['Schwein haben',{pt:'ter sorte',de:'Glück haben'}],['Das ist nicht mein Bier.',{pt:'não é problema meu',de:'nicht meine Sache'}],['Tomaten auf den Augen haben',{pt:'não ver o óbvio',de:'etwas übersehen'}],['den Nagel auf den Kopf treffen',{pt:'acertar em cheio',de:'genau richtig'}],['Da steppt der Bär.',{pt:'está muito animado (festa)',de:'viel los'}],['jemandem auf den Keks gehen',{pt:'irritar alguém',de:'nerven'}],['Ich glaub, mein Schwein pfeift!',{pt:'não acredito! (surpresa)',de:'Überraschung'}]]}
]},
{id:'falsefriends', lvl:'A2', t:{pt:'Falsos cognatos português–alemão', de:'Falsche Freunde Portugiesisch–Deutsch'}, b:[
 {li:[['das Gymnasium',{pt:'escola secundária (não é academia = Fitnessstudio)',de:'Schule, nicht Fitnessstudio'}],['die Rente',{pt:'aposentadoria (renda = Einkommen)',de:'Altersgeld'}],['der Chef',{pt:'chefe (cozinheiro = Koch)',de:'Vorgesetzter'}],['brav',{pt:'bem-comportado (bravo = wütend)',de:'artig'}],['eventuell',{pt:'talvez (eventualmente = gelegentlich)',de:'vielleicht'}],['das Lokal',{pt:'bar/restaurante (local = Ort)',de:'Gaststätte'}],['die Promotion',{pt:'doutorado (promoção = Angebot/Beförderung)',de:'Doktorarbeit'}],['das Tempo',{pt:'velocidade, ritmo (tempo = Zeit/Wetter)',de:'Geschwindigkeit'}],['die Billion',{pt:'trilhão (bilhão = Milliarde)',de:'10¹²'}],['die Mappe',{pt:'pasta de documentos (mapa = Karte)',de:'Ordner'}],['das Menü',{pt:'prato do dia/combinado (cardápio = Speisekarte)',de:'festes Gericht'}],['die Agenda',{pt:'pauta (agenda pessoal = Terminkalender)',de:'Tagesordnung'}],['die Novelle',{pt:'novela literária ou emenda de lei (novela de TV = Seifenoper)',de:'Erzählung'}],['die Prise',{pt:'pitada (presa = Beute)',de:'kleine Menge'}],['realisieren',{pt:'concretizar (perceber = merken)',de:'umsetzen'}],['der Pass',{pt:'passaporte (passe = Fahrkarte/Ausweis)',de:'Reisepass'}],['die Kanne',{pt:'jarra, bule (cana = Rohr)',de:'Gefäß'}],['das Handy',{pt:'celular',de:'Mobiltelefon'}]]}
]},
{id:'uhrzeit', lvl:'A1', t:{pt:'Horas, datas e números ordinais', de:'Uhrzeit, Datum, Ordinalzahlen'}, b:[
 {tbl:{h:['Formal','Informal','Hora'], r:[['acht Uhr','acht','8:00'],['acht Uhr fünfzehn','Viertel nach acht','8:15'],['acht Uhr dreißig','halb neun ⚠','8:30'],['acht Uhr fünfundvierzig','Viertel vor neun','8:45'],['acht Uhr zwanzig','zehn vor halb neun / zwanzig nach acht','8:20']]}},
 {p:{pt:'"halb neun" = 8:30 (meia hora ANTES das nove), não 9:30!', de:'"halb neun" = 8:30.'}},
 {p:{pt:'Ordinais: até 19 somam -te (der zweite, der vierte), a partir de 20 somam -ste (der zwanzigste). Irregulares: der erste, der dritte, der siebte, der achte. Datas: "Heute ist der 3. Mai" (der dritte), "am 3. Mai" (am dritten).', de:'Ordinalzahlen: bis 19 -te, ab 20 -ste. Unregelmäßig: erste, dritte, siebte, achte.'}},
 {ex:['Der Kurs beginnt um Viertel nach neun.','Ich habe am zwölften Juni Geburtstag.','Wir treffen uns um halb drei. (14:30)']}
]},
{id:'partikeln', lvl:'B2', t:{pt:'Partículas modais (doch, mal, ja...)', de:'Modalpartikeln'}, b:[
 {p:{pt:'Pequenas palavras que dão tom à frase. Não se traduzem literalmente.', de:'Kleine Wörter, die den Ton des Satzes verändern.'}},
 {li:[['mal',{pt:'suaviza pedidos',de:'macht Bitten weicher'}],['doch',{pt:'reforça, insiste, ou contradiz',de:'Nachdruck, Widerspruch'}],['ja',{pt:'algo já sabido por todos; ou surpresa',de:'Bekanntes, Erstaunen'}],['denn',{pt:'torna perguntas mais naturais/interessadas',de:'in Fragen: Interesse'}],['eben / halt',{pt:'"é assim mesmo", resignação',de:'Resignation'}],['schon',{pt:'tranquiliza ("vai dar certo")',de:'Beruhigung'}],['eigentlich',{pt:'"na verdade", muda de assunto',de:'Themenwechsel'}],['wohl',{pt:'suposição',de:'Vermutung'}]]},
 {ex:['Komm doch mal vorbei!','Was machst du denn hier?','Das ist ja toll!','Das ist halt so.','Das klappt schon.']}
]},
{id:'aussprache', lvl:'A1', t:{pt:'Pronúncia: pontos difíceis', de:'Aussprache'}, b:[
 {li:[['ei / ie',{pt:'"ei" soa "ai" (mein); "ie" soa "i" longo (Liebe)',de:''}],['eu / äu',{pt:'soam "ói" (heute, Häuser)',de:''}],['ä, ö, ü',{pt:'ä ≈ é; ö = "ê" com lábios arredondados; ü = "i" com lábios arredondados',de:''}],['ch',{pt:'depois de a/o/u: som de garganta (Buch); depois de e/i/ä/ö/ü e consoantes: som chiado suave (ich)',de:''}],['sp / st (início)',{pt:'soam "chp" / "cht" (Sport, Stadt)',de:''}],['z / tz',{pt:'soam "ts" (Zeit, Katze)',de:''}],['w',{pt:'soa como "v" (Wasser)',de:''}],['v',{pt:'geralmente soa como "f" (Vater); em estrangeirismos, "v" (Vase)',de:''}],['s (antes de vogal)',{pt:'soa como "z" (Sonne)',de:''}],['ß',{pt:'"s" forte, como "ss" (Straße)',de:''}],['r final / -er',{pt:'quase um "a" (Lehrer ≈ "lêra")',de:''}],['-ig (final)',{pt:'soa como "ich" (billig, König)',de:''}],['h depois de vogal',{pt:'mudo, alonga a vogal (gehen, Fahrt)',de:''}]]}
]}
]
};
