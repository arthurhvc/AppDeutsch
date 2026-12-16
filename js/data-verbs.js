/* Base de verbos.
   Formato de cada linha:  infinitivo|português|nível|du,er (presente se muda)|Präteritum (ich)|Partizip II|aux|Konjunktiv II (ich)|Imperativ du
   - "an+kommen"  = prefixo separável     - "ver~stehen" = prefixo inseparável
   - "sich ..."   = reflexivo             - aux: h = haben, s = sein, "sh"/"hs" = os dois (o primeiro é o mais comum)
   Campos vazios são calculados pelas regras (verbos regulares ou compostos de um verbo da lista). */
const VERB_DATA = `
backen|assar (no forno)|B1|bäckst,bäckt|backte|gebacken|h|backte|
befehlen|ordenar|B2|befiehlst,befiehlt|befahl|befohlen|h|beföhle|befiehl
beginnen|começar|A1||begann|begonnen|h|begänne|
beißen|morder|B1||biss|gebissen|h|bisse|
bergen|resgatar|C1|birgst,birgt|barg|geborgen|h|bärge|birg
betrügen|enganar|B2||betrog|betrogen|h|betröge|
biegen|dobrar, virar (numa rua)|B1||bog|gebogen|hs|böge|
bieten|oferecer|B1||bot|geboten|h|böte|
binden|amarrar|B1||band|gebunden|h|bände|
bitten|pedir (um favor)|A2||bat|gebeten|h|bäte|
blasen|soprar|B2|bläst,bläst|blies|geblasen|h|bliese|
bleiben|ficar, permanecer|A1||blieb|geblieben|s|bliebe|
braten|fritar, assar|B1|brätst,brät|briet|gebraten|h|briete|
brechen|quebrar|B1|brichst,bricht|brach|gebrochen|hs|bräche|brich
brennen|queimar|B1||brannte|gebrannt|h|brennte|
bringen|trazer, levar|A1||brachte|gebracht|h|brächte|
denken|pensar|A1||dachte|gedacht|h|dächte|
dringen|penetrar, insistir|C1||drang|gedrungen|s|dränge|
empfehlen|recomendar|A2|empfiehlst,empfiehlt|empfahl|empfohlen|h|empföhle|empfiehl
erschrecken|assustar-se|B2|erschrickst,erschrickt|erschrak|erschrocken|s|erschräke|erschrick
essen|comer|A1|isst,isst|aß|gegessen|h|äße|iss
fahren|ir (de veículo), dirigir|A1|fährst,fährt|fuhr|gefahren|sh|führe|
fallen|cair|A2|fällst,fällt|fiel|gefallen|s|fiele|
fangen|pegar, apanhar|B1|fängst,fängt|fing|gefangen|h|finge|
finden|encontrar, achar|A1||fand|gefunden|h|fände|
fliegen|voar|A1||flog|geflogen|sh|flöge|
fliehen|fugir|B2||floh|geflohen|s|flöhe|
fließen|fluir, correr (líquido)|B1||floss|geflossen|s|flösse|
fressen|comer (animais)|B1|frisst,frisst|fraß|gefressen|h|fräße|friss
frieren|sentir frio, congelar|B1||fror|gefroren|hs|fröre|
geben|dar|A1|gibst,gibt|gab|gegeben|h|gäbe|gib
gefallen|agradar, gostar de|A1|gefällst,gefällt|gefiel|gefallen|h|gefiele|
gehen|ir (a pé)|A1||ging|gegangen|s|ginge|
gelingen|dar certo|B2||gelang|gelungen|s|gelänge|
gelten|valer|B1|giltst,gilt|galt|gegolten|h|gälte|
genießen|aproveitar, desfrutar|B1||genoss|genossen|h|genösse|
geschehen|acontecer|B1|geschiehst,geschieht|geschah|geschehen|s|geschähe|
gewinnen|ganhar, vencer|A2||gewann|gewonnen|h|gewänne|
gießen|regar, despejar|B1||goss|gegossen|h|gösse|
gleichen|parecer-se com|B2||glich|geglichen|h|gliche|
gleiten|deslizar|C1||glitt|geglitten|s|glitte|
graben|cavar|B2|gräbst,gräbt|grub|gegraben|h|grübe|
greifen|agarrar|B1||griff|gegriffen|h|griffe|
halten|segurar, parar|A2|hältst,hält|hielt|gehalten|h|hielte|
hängen|estar pendurado|A2||hing|gehangen|h|hinge|
heben|levantar, erguer|B1||hob|gehoben|h|höbe|
heißen|chamar-se|A1||hieß|geheißen|h|hieße|
helfen|ajudar|A1|hilfst,hilft|half|geholfen|h|hülfe|hilf
kennen|conhecer|A1||kannte|gekannt|h|kennte|
klingen|soar|B1||klang|geklungen|h|klänge|
kommen|vir|A1||kam|gekommen|s|käme|
kriechen|rastejar|B2||kroch|gekrochen|s|kröche|
laden|carregar|B1|lädst,lädt|lud|geladen|h|lüde|
lassen|deixar|A2|lässt,lässt|ließ|gelassen|h|ließe|
laufen|correr, andar|A1|läufst,läuft|lief|gelaufen|s|liefe|
leiden|sofrer|B1||litt|gelitten|h|litte|
leihen|emprestar|A2||lieh|geliehen|h|liehe|
lesen|ler|A1|liest,liest|las|gelesen|h|läse|lies
liegen|estar deitado, ficar (lugar)|A1||lag|gelegen|h|läge|
lügen|mentir|B1||log|gelogen|h|löge|
meiden|evitar|C1||mied|gemieden|h|miede|
messen|medir|B1|misst,misst|maß|gemessen|h|mäße|miss
nehmen|pegar, tomar|A1|nimmst,nimmt|nahm|genommen|h|nähme|nimm
nennen|nomear, chamar|A2||nannte|genannt|h|nennte|
pfeifen|assobiar|B2||pfiff|gepfiffen|h|pfiffe|
raten|aconselhar, adivinhar|A2|rätst,rät|riet|geraten|h|riete|
reißen|rasgar|B2||riss|gerissen|hs|risse|
reiten|cavalgar|B1||ritt|geritten|sh|ritte|
rennen|correr|A2||rannte|gerannt|s|rennte|
riechen|cheirar|A2||roch|gerochen|h|röche|
rufen|chamar|A1||rief|gerufen|h|riefe|
saufen|beber (muito)|B2|säufst,säuft|soff|gesoffen|h|söffe|
scheiden|separar|C1||schied|geschieden|hs|schiede|
scheinen|brilhar, parecer|A2||schien|geschienen|h|schiene|
schieben|empurrar|B1||schob|geschoben|h|schöbe|
schießen|atirar, chutar|B2||schoss|geschossen|hs|schösse|
schlafen|dormir|A1|schläfst,schläft|schlief|geschlafen|h|schliefe|
schlagen|bater|B1|schlägst,schlägt|schlug|geschlagen|h|schlüge|
schleichen|esgueirar-se|C1||schlich|geschlichen|s|schliche|
schließen|fechar|A2||schloss|geschlossen|h|schlösse|
schmeißen|jogar, atirar|C1||schmiss|geschmissen|h|schmisse|
schmelzen|derreter|B2|schmilzt,schmilzt|schmolz|geschmolzen|sh|schmölze|schmilz
schneiden|cortar|A2||schnitt|geschnitten|h|schnitte|
schreiben|escrever|A1||schrieb|geschrieben|h|schriebe|
schreien|gritar|B1||schrie|geschrien|h|schriee|
schweigen|calar-se|B2||schwieg|geschwiegen|h|schwiege|
schwimmen|nadar|A1||schwamm|geschwommen|sh|schwömme|
schwören|jurar|C1||schwor|geschworen|h|schwüre|
sehen|ver|A1|siehst,sieht|sah|gesehen|h|sähe|sieh
singen|cantar|A1||sang|gesungen|h|sänge|
sinken|afundar, baixar|B2||sank|gesunken|s|sänke|
sitzen|estar sentado|A1||saß|gesessen|h|säße|
sprechen|falar|A1|sprichst,spricht|sprach|gesprochen|h|spräche|sprich
springen|pular|A2||sprang|gesprungen|s|spränge|
stechen|picar|B2|stichst,sticht|stach|gestochen|h|stäche|stich
stehen|estar em pé|A1||stand|gestanden|h|stünde|
stehlen|roubar|B1|stiehlst,stiehlt|stahl|gestohlen|h|stähle|stiehl
steigen|subir|A2||stieg|gestiegen|s|stiege|
sterben|morrer|A2|stirbst,stirbt|starb|gestorben|s|stürbe|stirb
stinken|feder|B2||stank|gestunken|h|stänke|
stoßen|empurrar, esbarrar|B2|stößt,stößt|stieß|gestoßen|hs|stieße|
streichen|pintar, riscar|B1||strich|gestrichen|h|striche|
streiten|discutir, brigar|B1||stritt|gestritten|h|stritte|
tragen|carregar, vestir|A2|trägst,trägt|trug|getragen|h|trüge|
treffen|encontrar (alguém), acertar|A1|triffst,trifft|traf|getroffen|h|träfe|triff
treiben|praticar (esporte), impelir|B1||trieb|getrieben|hs|triebe|
treten|pisar, chutar|B1|trittst,tritt|trat|getreten|hs|träte|tritt
trinken|beber|A1||trank|getrunken|h|tränke|
verderben|estragar|C1|verdirbst,verdirbt|verdarb|verdorben|sh|verdürbe|verdirb
vergessen|esquecer|A1|vergisst,vergisst|vergaß|vergessen|h|vergäße|vergiss
verlieren|perder|A2||verlor|verloren|h|verlöre|
verschwinden|desaparecer|B1||verschwand|verschwunden|s|verschwände|
verzeihen|perdoar|B1||verzieh|verziehen|h|verziehe|
wachsen|crescer|A2|wächst,wächst|wuchs|gewachsen|s|wüchse|
waschen|lavar|A2|wäschst,wäscht|wusch|gewaschen|h|wüsche|
weisen|indicar, apontar|C1||wies|gewiesen|h|wiese|
werben|fazer propaganda|B2|wirbst,wirbt|warb|geworben|h|würbe|wirb
werfen|jogar, lançar|B1|wirfst,wirft|warf|geworfen|h|würfe|wirf
wiegen|pesar|B1||wog|gewogen|h|wöge|
ziehen|puxar, mudar-se|A2||zog|gezogen|hs|zöge|
zwingen|obrigar|B2||zwang|gezwungen|h|zwänge|
machen|fazer|A1
arbeiten|trabalhar|A1
wohnen|morar|A1
lernen|aprender, estudar|A1
spielen|jogar, brincar, tocar|A1
kaufen|comprar|A1
kochen|cozinhar|A1
hören|ouvir|A1
sagen|dizer|A1
fragen|perguntar|A1
antworten|responder|A1
brauchen|precisar|A1
suchen|procurar|A1
zahlen|pagar|A1
be~suchen|visitar|A1
lieben|amar|A1
leben|viver|A1
legen|colocar (deitado)|A1
stellen|colocar (em pé)|A1
setzen|sentar, colocar|A2
holen|buscar|A1
zeigen|mostrar|A1
glauben|acreditar, achar|A1
hoffen|esperar (ter esperança)|A2
warten|esperar (aguardar)|A1
tanzen|dançar|A1
reisen|viajar|A1||||s
studieren|estudar (na faculdade)|A1
telefonieren|telefonar|A1
buchstabieren|soletrar|A1
öffnen|abrir|A1
schmecken|ter gosto, saber (comida)|A1
kosten|custar|A1
fehlen|faltar|A2
heiraten|casar|A2
mieten|alugar (de alguém)|A2
packen|fazer as malas, empacotar|A2
putzen|limpar|A1
duschen|tomar banho (chuveiro)|A1
frühstücken|tomar café da manhã|A1
danken|agradecer|A1
schenken|presentear|A1
wünschen|desejar|A2
zählen|contar (números)|A1
malen|pintar|A1
feiern|comemorar|A1
regnen|chover|A1
schneien|nevar|A1
enden|terminar|A2
dauern|durar|A1
reparieren|consertar|A2
korrigieren|corrigir|A1
lachen|rir|A1
weinen|chorar|A2
träumen|sonhar|A2
wandern|fazer trilha, caminhar|A1||||s
klingeln|tocar (campainha)|A1
probieren|provar, experimentar|A1
passen|servir, caber, combinar|A1
fotografieren|fotografar|A1
joggen|correr (jogging)|A1
ändern|mudar, alterar|A2
wechseln|trocar|A2
bauen|construir|A2
drucken|imprimir|A2
parken|estacionar|A2
landen|aterrissar|A2||||s
folgen|seguir|B1||||s
passieren|acontecer|A2||||s
klappen|dar certo|A2
schicken|enviar|A1
reden|falar, conversar|A2
diskutieren|discutir|B1
informieren|informar|A2
lächeln|sorrir|A2
sammeln|colecionar, juntar|A2
bügeln|passar (roupa)|A2
klettern|escalar|A2||||s
rauchen|fumar|A1
lehren|ensinar|B1
kämpfen|lutar|B1
retten|salvar|B1
atmen|respirar|B1
rechnen|calcular|A2
zeichnen|desenhar|A2
trocknen|secar|B1
kleben|colar|B1
füllen|encher|A2
prüfen|verificar, examinar|B1
üben|praticar|A1
teilen|dividir, compartilhar|A2
dienen|servir|C1
handeln|agir, negociar|B2
fordern|exigir|B2
fördern|promover, apoiar|B2
wählen|escolher, votar|A2
melden|comunicar, informar|B1
merken|notar, perceber|B1
leisten|realizar, prestar|B2
schützen|proteger|B1
stören|incomodar|A2
stimmen|estar certo, votar|A2
lösen|resolver|B1
stecken|enfiar, estar enfiado|B1
gratulieren|parabenizar|A2
ver~trauen|confiar|B1
bereiten|preparar|B1|||bereitet
sich freuen|alegrar-se|A1
sich fühlen|sentir-se|A2
sich setzen|sentar-se|A2
sich interessieren|interessar-se|A2
sich kümmern|cuidar|B1
sich ärgern|irritar-se|B1
sich langweilen|entediar-se|B1
sich treffen|encontrar-se|A2
sich waschen|lavar-se|A2
sich duschen|tomar banho|A2
sich be~eilen|apressar-se|A2
sich ver~lieben|apaixonar-se|A2
sich wundern|admirar-se, estranhar|B2
an+kommen|chegar|A1||||s
an+fangen|começar|A1||||h
an+rufen|telefonar (para alguém)|A1||||h
auf+stehen|levantar-se|A1||||s
auf+hören|parar (de fazer)|A1
auf+machen|abrir|A1
zu+machen|fechar|A1
ein+kaufen|fazer compras|A1
ein+laden|convidar|A1||||h
ein+steigen|embarcar, entrar (veículo)|A1||||s
aus+steigen|descer, sair (veículo)|A1||||s
um+steigen|fazer baldeação|A1||||s
mit+bringen|trazer junto|A1||||h
mit+kommen|vir junto|A1||||s
mit+nehmen|levar junto|A2||||h
fern+sehen|assistir TV|A1||||h
kennen+lernen|conhecer (alguém pela 1ª vez)|A1
ab+holen|buscar (alguém ou algo)|A1
ab+fahren|partir (veículo)|A1||||s
an+ziehen|vestir|A2||||h
sich an+ziehen|vestir-se|A2||||h
aus+ziehen|tirar (roupa), mudar-se (sair)|A2||||hs
um+ziehen|mudar-se (de casa)|A2||||s
ein+ziehen|mudar-se para|A2||||s
aus+sehen|parecer (aparência)|A1||||h
vor+stellen|apresentar|A1
sich vor+stellen|apresentar-se, imaginar|A2
vor+bereiten|preparar|A2
zurück+kommen|voltar|A2||||s
zurück+geben|devolver|A2||||h
statt+finden|acontecer (evento)|A2||||h
teil+nehmen|participar|A2||||h
ein+schlafen|adormecer|A2||||s
auf+wachen|acordar|A2||||s
aus+geben|gastar (dinheiro)|A2||||h
an+bieten|oferecer|A2||||h
auf+passen|prestar atenção, cuidar|A2
aus+füllen|preencher|A1
an+melden|inscrever, registrar|A2
ab+geben|entregar|A2||||h
zu+hören|escutar|A1
nach+denken|refletir|B1||||h
vor+schlagen|sugerir|B1||||h
herunter+laden|baixar (download)|A2||||h
hin+fallen|cair (no chão)|A2||||s
los+gehen|começar, sair|A2||||s
weg+gehen|ir embora|A2||||s
aus+gehen|sair (para se divertir)|A1||||s
an+kreuzen|marcar com x|A1
ab+schließen|trancar, concluir|B1||||h
ein+richten|mobiliar|B1
aus+packen|desempacotar|A2
ein+packen|empacotar|A2
an+machen|ligar (aparelho)|A1
aus+machen|desligar|A1
auf+räumen|arrumar|A2
ab+waschen|lavar a louça|A2||||h
fest+stellen|constatar|B1
her+stellen|fabricar|B1
dar+stellen|representar|B2
zu+stimmen|concordar|B1
ab+lehnen|recusar|B1
an+erkennen|reconhecer|B2||||h
aus+wählen|escolher|B1
ein+setzen|empregar, usar|B2
um+setzen|implementar|B2
vor+kommen|ocorrer, parecer|B1||||s
zusammen+fassen|resumir|B1
weiter+machen|continuar|A2
zu+nehmen|engordar, aumentar|B1||||h
ab+nehmen|emagrecer, diminuir|B1||||h
an+sehen|olhar para|A2||||h
an+hören|escutar (algo)|A2
auf+schreiben|anotar|A1||||h
ein+laden|convidar|A1||||h
mit+machen|participar|A2
vor+haben|planejar, pretender|A2
be~kommen|receber, ganhar|A1||||h
ver~stehen|entender|A1||||h
be~zahlen|pagar|A1
er~zählen|contar (história)|A2
ver~kaufen|vender|A1
ver~sprechen|prometer|A2||||h
ver~bieten|proibir|B1||||h
be~schreiben|descrever|A2||||h
be~stehen|passar (prova), insistir|A2||||h
ent~scheiden|decidir|B1||||h
er~halten|receber|B1||||h
ent~halten|conter|B1||||h
ent~stehen|surgir|B1||||s
ver~bringen|passar (tempo)|A2||||h
ver~lassen|deixar, sair de|B1||||h
unter~schreiben|assinar|A2||||h
über~setzen|traduzir|A2
über~weisen|transferir (dinheiro)|B1||||h
wieder~holen|repetir|A1
über~nachten|pernoitar|A2
um~armen|abraçar|B1
er~klären|explicar|A1
be~stellen|pedir, encomendar|A1
ver~dienen|ganhar (salário)|A2
ver~suchen|tentar|A2
er~lauben|permitir|A2
ge~hören|pertencer|A1
ver~gleichen|comparar|B1||||h
be~weisen|provar|B2||||h
sich be~werben|candidatar-se|B1||||h
er~fahren|ficar sabendo|B1||||h
ver~meiden|evitar|B1||||h
be~treffen|dizer respeito a|B2||||h
ver~treten|representar, substituir|B2||||h
be~halten|manter, guardar|B1||||h
sich unter~halten|conversar|B1||||h
über~legen|ponderar|B1
unter~richten|lecionar|B2
über~raschen|surpreender|B1
ver~mieten|alugar (para alguém)|A2
ent~wickeln|desenvolver|B1
ver~bessern|melhorar|B1
be~merken|notar|B1
be~haupten|afirmar|B1
be~achten|observar, respeitar|B1
er~reichen|alcançar|B1
er~warten|esperar (expectativa)|B1
sich er~innern|lembrar-se|A2
sich er~holen|descansar, recuperar-se|A2
sich be~schweren|reclamar|B1
sich ent~schuldigen|desculpar-se|A1
sich be~danken|agradecer|A2
sich ver~letzen|machucar-se|A2
sich ver~abreden|marcar encontro|A2
sich ver~abschieden|despedir-se|A2
sich be~schäftigen|ocupar-se|B1
sich er~kälten|resfriar-se|A2
sich ent~spannen|relaxar|A2
sich ver~späten|atrasar-se|A2
be~nutzen|usar|A2
be~deuten|significar|A2
be~richten|relatar|B1
be~gegnen|encontrar por acaso|B1||||s
ver~reisen|viajar|A2||||s
be~antworten|responder (a algo)|B1
er~ledigen|resolver, despachar|B1
ver~zichten|renunciar|B2
ver~ursachen|causar|B2
be~sitzen|possuir|B1||||h
be~raten|aconselhar|B2||||h
ver~ändern|modificar|B1
be~kommen|receber, ganhar|A1||||h
er~kennen|reconhecer|B1||||h
ver~binden|ligar, conectar|B1||||h
be~finden|encontrar-se (localização)|B2||||h
er~finden|inventar|B1||||h
ver~schieben|adiar|B1||||h
be~schließen|decidir (formalmente)|B2||||h
ver~langen|exigir|B2
be~stätigen|confirmar|B1
be~grüßen|cumprimentar|A2
be~enden|encerrar|B1
`;
