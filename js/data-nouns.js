/* Substantivos: gênero|palavra|plural|português|nível|marca
   gênero: m = der, f = die, n = das. Plural "-" = sem plural.
   marca "n" = n-Deklination (ex.: der Junge → den Jungen); "n:Herrn" = forma especial no singular. */
const NOUN_DATA = `
m|Mann|Männer|homem|A1
f|Frau|Frauen|mulher, senhora|A1
n|Kind|Kinder|criança|A1
m|Junge|Jungen|menino|A1|n
n|Mädchen|Mädchen|menina|A1
m|Vater|Väter|pai|A1
f|Mutter|Mütter|mãe|A1
p|Eltern|Eltern|pais (plural)|A1
m|Bruder|Brüder|irmão|A1
f|Schwester|Schwestern|irmã|A1
m|Sohn|Söhne|filho|A1
f|Tochter|Töchter|filha|A1
f|Familie|Familien|família|A1
m|Freund|Freunde|amigo, namorado|A1
f|Freundin|Freundinnen|amiga, namorada|A1
m|Mensch|Menschen|ser humano, pessoa|A1|n
m|Herr|Herren|senhor|A1|n:Herrn
m|Name|Namen|nome|A1|n:Namen
m|Kollege|Kollegen|colega (de trabalho)|A2|n
m|Nachbar|Nachbarn|vizinho|A2|n:Nachbarn
m|Student|Studenten|estudante (universitário)|A1|n
m|Kunde|Kunden|cliente|A2|n
m|Tourist|Touristen|turista|A2|n
m|Polizist|Polizisten|policial|A2|n
m|Arzt|Ärzte|médico|A1
f|Ärztin|Ärztinnen|médica|A1
m|Lehrer|Lehrer|professor|A1
f|Lehrerin|Lehrerinnen|professora|A1
m|Chef|Chefs|chefe|A2
m|Großvater|Großväter|avô|A1
f|Großmutter|Großmütter|avó|A1
n|Baby|Babys|bebê|A1
m|Onkel|Onkel|tio|A1
f|Tante|Tanten|tia|A1
m|Gast|Gäste|convidado, hóspede|A2
n|Haus|Häuser|casa|A1
f|Wohnung|Wohnungen|apartamento|A1
n|Zimmer|Zimmer|quarto, cômodo|A1
f|Küche|Küchen|cozinha|A1
n|Bad|Bäder|banheiro|A1
n|Schlafzimmer|Schlafzimmer|quarto de dormir|A1
n|Wohnzimmer|Wohnzimmer|sala de estar|A1
m|Garten|Gärten|jardim|A1
m|Balkon|Balkone|varanda|A1
f|Tür|Türen|porta|A1
n|Fenster|Fenster|janela|A1
f|Wand|Wände|parede|A2
m|Boden|Böden|chão|A2
f|Decke|Decken|teto, cobertor|A2
f|Treppe|Treppen|escada|A2
m|Aufzug|Aufzüge|elevador|A2
m|Keller|Keller|porão|A2
n|Dach|Dächer|telhado|A2
m|Tisch|Tische|mesa|A1
m|Stuhl|Stühle|cadeira|A1
n|Bett|Betten|cama|A1
m|Schrank|Schränke|armário|A1
n|Sofa|Sofas|sofá|A1
f|Lampe|Lampen|lâmpada, luminária|A1
n|Regal|Regale|estante|A1
m|Teppich|Teppiche|tapete|A2
m|Spiegel|Spiegel|espelho|A2
m|Kühlschrank|Kühlschränke|geladeira|A1
m|Herd|Herde|fogão|A2
m|Ofen|Öfen|forno|A2
f|Waschmaschine|Waschmaschinen|máquina de lavar|A2
f|Heizung|Heizungen|aquecimento|A2
f|Miete|Mieten|aluguel|A2
m|Schlüssel|Schlüssel|chave|A1
n|Brot|Brote|pão|A1
n|Brötchen|Brötchen|pãozinho|A1
f|Butter|-|manteiga|A1
m|Käse|-|queijo|A1
f|Wurst|Würste|linguiça, frios|A1
n|Fleisch|-|carne|A1
m|Fisch|Fische|peixe|A1
n|Hähnchen|Hähnchen|frango|A1
n|Ei|Eier|ovo|A1
f|Milch|-|leite|A1
m|Kaffee|Kaffees|café|A1
m|Tee|Tees|chá|A1
n|Wasser|-|água|A1
m|Saft|Säfte|suco|A1
n|Bier|Biere|cerveja|A1
m|Wein|Weine|vinho|A1
m|Zucker|-|açúcar|A1
n|Salz|Salze|sal|A1
m|Pfeffer|-|pimenta|A2
m|Reis|-|arroz|A1
f|Nudel|Nudeln|macarrão|A1
f|Kartoffel|Kartoffeln|batata|A1
n|Gemüse|-|verduras, legumes|A1
n|Obst|-|frutas|A1
m|Apfel|Äpfel|maçã|A1
f|Banane|Bananen|banana|A1
f|Orange|Orangen|laranja|A1
f|Tomate|Tomaten|tomate|A1
f|Zwiebel|Zwiebeln|cebola|A2
f|Suppe|Suppen|sopa|A1
m|Salat|Salate|salada, alface|A1
m|Kuchen|Kuchen|bolo|A1
f|Schokolade|Schokoladen|chocolate|A1
n|Eis|-|sorvete, gelo|A1
n|Frühstück|Frühstücke|café da manhã|A1
n|Mittagessen|Mittagessen|almoço|A1
n|Abendessen|Abendessen|jantar|A1
n|Essen|Essen|comida, refeição|A1
n|Getränk|Getränke|bebida|A1
f|Speisekarte|Speisekarten|cardápio|A1
f|Rechnung|Rechnungen|conta, fatura|A1
n|Restaurant|Restaurants|restaurante|A1
n|Glas|Gläser|copo, vidro|A1
f|Tasse|Tassen|xícara|A1
m|Teller|Teller|prato|A1
f|Gabel|Gabeln|garfo|A1
n|Messer|Messer|faca|A1
m|Löffel|Löffel|colher|A1
f|Flasche|Flaschen|garrafa|A1
f|Stadt|Städte|cidade|A1
n|Dorf|Dörfer|aldeia, vilarejo|A2
n|Land|Länder|país, campo|A1
f|Straße|Straßen|rua|A1
m|Platz|Plätze|praça, lugar|A1
m|Bahnhof|Bahnhöfe|estação de trem|A1
m|Flughafen|Flughäfen|aeroporto|A1
f|Haltestelle|Haltestellen|ponto (de ônibus)|A1
m|Zug|Züge|trem|A1
m|Bus|Busse|ônibus|A1
f|U-Bahn|U-Bahnen|metrô|A1
f|Straßenbahn|Straßenbahnen|bonde|A1
n|Auto|Autos|carro|A1
n|Fahrrad|Fahrräder|bicicleta|A1
n|Flugzeug|Flugzeuge|avião|A1
n|Taxi|Taxis|táxi|A1
n|Schiff|Schiffe|navio|A2
f|Fahrkarte|Fahrkarten|passagem, bilhete|A1
n|Ticket|Tickets|bilhete, ingresso|A1
m|Fahrplan|Fahrpläne|horário (de transporte)|A2
n|Gleis|Gleise|plataforma, trilho|A1
f|Ampel|Ampeln|semáforo|A2
f|Kreuzung|Kreuzungen|cruzamento|A2
f|Brücke|Brücken|ponte|A2
f|Kirche|Kirchen|igreja|A1
n|Museum|Museen|museu|A1
n|Kino|Kinos|cinema|A1
n|Theater|Theater|teatro|A1
f|Bank|Banken|banco (dinheiro)|A1
f|Post|-|correio|A1
f|Apotheke|Apotheken|farmácia|A1
n|Krankenhaus|Krankenhäuser|hospital|A1
f|Praxis|Praxen|consultório|A2
f|Schule|Schulen|escola|A1
f|Universität|Universitäten|universidade|A1
m|Kindergarten|Kindergärten|jardim de infância|A1
m|Supermarkt|Supermärkte|supermercado|A1
n|Geschäft|Geschäfte|loja, negócio|A1
m|Markt|Märkte|mercado, feira|A1
f|Bäckerei|Bäckereien|padaria|A1
n|Hotel|Hotels|hotel|A1
m|Park|Parks|parque|A1
n|Rathaus|Rathäuser|prefeitura|A2
f|Behörde|Behörden|repartição pública|B1
n|Amt|Ämter|repartição, cargo|B1
n|Büro|Büros|escritório|A1
f|Firma|Firmen|empresa|A1
f|Arbeit|Arbeiten|trabalho|A1
m|Beruf|Berufe|profissão|A1
f|Stelle|Stellen|vaga, posto|A2
m|Termin|Termine|compromisso, horário marcado|A1
f|Besprechung|Besprechungen|reunião|B1
f|Sitzung|Sitzungen|sessão, reunião|B2
n|Gehalt|Gehälter|salário|B1
m|Lohn|Löhne|salário (por hora)|B1
m|Vertrag|Verträge|contrato|B1
f|Bewerbung|Bewerbungen|candidatura|B1
m|Lebenslauf|Lebensläufe|currículo|B1
n|Zeugnis|Zeugnisse|boletim, certificado|B1
f|Ausbildung|Ausbildungen|formação profissional|A2
f|Prüfung|Prüfungen|prova, exame|A2
f|Aufgabe|Aufgaben|tarefa|A2
f|Frage|Fragen|pergunta|A1
f|Antwort|Antworten|resposta|A1
n|Problem|Probleme|problema|A1
f|Lösung|Lösungen|solução|B1
f|Idee|Ideen|ideia|A2
f|Meinung|Meinungen|opinião|A2
m|Grund|Gründe|motivo, razão|B1
n|Ziel|Ziele|objetivo, destino|B1
f|Erfahrung|Erfahrungen|experiência|B1
f|Entscheidung|Entscheidungen|decisão|B1
f|Möglichkeit|Möglichkeiten|possibilidade|B1
f|Bedingung|Bedingungen|condição|B2
f|Voraussetzung|Voraussetzungen|pré-requisito|B2
f|Wirkung|Wirkungen|efeito|B2
f|Ursache|Ursachen|causa|B2
f|Folge|Folgen|consequência|B2
m|Zusammenhang|Zusammenhänge|contexto, relação|B2
f|Gesellschaft|Gesellschaften|sociedade|B2
f|Umwelt|-|meio ambiente|B1
f|Wirtschaft|-|economia|B2
f|Politik|-|política|B1
f|Regierung|Regierungen|governo|B2
n|Gesetz|Gesetze|lei|B2
n|Recht|Rechte|direito|B2
f|Forschung|Forschungen|pesquisa|C1
f|Entwicklung|Entwicklungen|desenvolvimento|B2
m|Fortschritt|Fortschritte|progresso|C1
f|Herausforderung|Herausforderungen|desafio|C1
m|Ansatz|Ansätze|abordagem|C1
m|Aspekt|Aspekte|aspecto|C1
f|Auswirkung|Auswirkungen|impacto|C1
f|Maßnahme|Maßnahmen|medida|C1
n|Verhältnis|Verhältnisse|relação, proporção|C1
n|Ergebnis|Ergebnisse|resultado|B1
n|Ereignis|Ereignisse|acontecimento|B2
f|Zeit|Zeiten|tempo|A1
f|Uhr|Uhren|relógio, hora|A1
f|Stunde|Stunden|hora (duração)|A1
f|Minute|Minuten|minuto|A1
f|Sekunde|Sekunden|segundo|A2
m|Tag|Tage|dia|A1
f|Woche|Wochen|semana|A1
m|Monat|Monate|mês|A1
n|Jahr|Jahre|ano|A1
n|Wochenende|Wochenenden|fim de semana|A1
m|Morgen|Morgen|manhã|A1
m|Vormittag|Vormittage|fim da manhã|A1
m|Mittag|Mittage|meio-dia|A1
m|Nachmittag|Nachmittage|tarde|A1
m|Abend|Abende|noite (início)|A1
f|Nacht|Nächte|noite|A1
m|Montag|Montage|segunda-feira|A1
m|Dienstag|Dienstage|terça-feira|A1
m|Mittwoch|Mittwoche|quarta-feira|A1
m|Donnerstag|Donnerstage|quinta-feira|A1
m|Freitag|Freitage|sexta-feira|A1
m|Samstag|Samstage|sábado|A1
m|Sonntag|Sonntage|domingo|A1
m|Januar|Januare|janeiro|A1
m|Sommer|Sommer|verão|A1
m|Winter|Winter|inverno|A1
m|Frühling|Frühlinge|primavera|A1
m|Herbst|Herbste|outono|A1
m|Geburtstag|Geburtstage|aniversário|A1
m|Urlaub|Urlaube|férias (do trabalho)|A1
p|Ferien|Ferien|férias (escolares)|A1
f|Reise|Reisen|viagem|A1
n|Wetter|-|tempo (clima)|A1
f|Sonne|Sonnen|sol|A1
m|Regen|-|chuva|A1
m|Schnee|-|neve|A1
m|Wind|Winde|vento|A1
f|Wolke|Wolken|nuvem|A2
n|Gewitter|Gewitter|tempestade (com raios)|A2
m|Himmel|Himmel|céu|A2
m|Berg|Berge|montanha|A1
m|See|Seen|lago|A1
f|See|Seen|mar|A2
n|Meer|Meere|mar|A1
m|Strand|Strände|praia|A1
m|Fluss|Flüsse|rio|A2
m|Wald|Wälder|floresta|A1
m|Baum|Bäume|árvore|A1
f|Blume|Blumen|flor|A1
n|Tier|Tiere|animal|A1
m|Hund|Hunde|cachorro|A1
f|Katze|Katzen|gato|A1
n|Pferd|Pferde|cavalo|A1
m|Vogel|Vögel|pássaro|A1
f|Kuh|Kühe|vaca|A2
m|Körper|Körper|corpo|A1
m|Kopf|Köpfe|cabeça|A1
n|Gesicht|Gesichter|rosto|A1
n|Auge|Augen|olho|A1
n|Ohr|Ohren|orelha, ouvido|A1
f|Nase|Nasen|nariz|A1
m|Mund|Münder|boca|A1
m|Zahn|Zähne|dente|A1
n|Haar|Haare|cabelo|A1
m|Hals|Hälse|pescoço, garganta|A1
m|Arm|Arme|braço|A1
f|Hand|Hände|mão|A1
m|Finger|Finger|dedo|A1
n|Bein|Beine|perna|A1
m|Fuß|Füße|pé|A1
m|Rücken|Rücken|costas|A1
m|Bauch|Bäuche|barriga|A1
n|Herz|Herzen|coração|A2
f|Gesundheit|-|saúde|A2
f|Krankheit|Krankheiten|doença|A2
n|Fieber|-|febre|A1
f|Erkältung|Erkältungen|resfriado|A2
m|Schmerz|Schmerzen|dor|A2
n|Medikament|Medikamente|remédio|A2
f|Tablette|Tabletten|comprimido|A2
n|Rezept|Rezepte|receita|A2
f|Versicherung|Versicherungen|seguro|B1
f|Kleidung|-|roupa|A1
f|Hose|Hosen|calça|A1
n|Hemd|Hemden|camisa|A1
n|Kleid|Kleider|vestido|A1
m|Rock|Röcke|saia|A1
f|Jacke|Jacken|jaqueta|A1
m|Mantel|Mäntel|casaco|A1
m|Schuh|Schuhe|sapato|A1
m|Pullover|Pullover|suéter|A1
n|T-Shirt|T-Shirts|camiseta|A1
f|Mütze|Mützen|gorro|A2
f|Brille|Brillen|óculos|A2
f|Tasche|Taschen|bolsa, bolso|A1
m|Koffer|Koffer|mala|A1
m|Rucksack|Rucksäcke|mochila|A1
n|Geld|-|dinheiro|A1
m|Preis|Preise|preço, prêmio|A1
n|Konto|Konten|conta bancária|A2
f|Karte|Karten|cartão, mapa|A1
n|Handy|Handys|celular|A1
m|Computer|Computer|computador|A1
m|Laptop|Laptops|notebook|A1
m|Fernseher|Fernseher|televisor|A1
n|Telefon|Telefone|telefone|A1
f|Nachricht|Nachrichten|mensagem, notícia|A1
f|E-Mail|E-Mails|e-mail|A1
m|Brief|Briefe|carta|A1
n|Paket|Pakete|pacote|A1
n|Buch|Bücher|livro|A1
f|Zeitung|Zeitungen|jornal|A1
n|Heft|Hefte|caderno|A1
m|Kuli|Kulis|caneta|A1
m|Bleistift|Bleistifte|lápis|A1
n|Papier|Papiere|papel|A1
n|Formular|Formulare|formulário|A1
m|Ausweis|Ausweise|documento de identidade|A2
m|Pass|Pässe|passaporte|A1
n|Foto|Fotos|foto|A1
n|Bild|Bilder|imagem, quadro|A1
n|Lied|Lieder|canção|A1
f|Musik|-|música|A1
m|Film|Filme|filme|A1
n|Spiel|Spiele|jogo|A1
m|Sport|-|esporte|A1
m|Fußball|Fußbälle|futebol, bola|A1
n|Hobby|Hobbys|hobby|A1
f|Freizeit|-|tempo livre|A1
f|Party|Partys|festa|A1
n|Fest|Feste|festa, festival|A2
n|Geschenk|Geschenke|presente|A1
f|Sprache|Sprachen|língua, idioma|A1
n|Wort|Wörter|palavra|A1
m|Satz|Sätze|frase|A1
m|Text|Texte|texto|A1
f|Seite|Seiten|página, lado|A1
f|Farbe|Farben|cor|A1
f|Zahl|Zahlen|número|A1
f|Nummer|Nummern|número (de telefone etc.)|A1
f|Adresse|Adressen|endereço|A1
n|Ende|Enden|fim|A2
m|Anfang|Anfänge|começo|A2
f|Hilfe|Hilfen|ajuda|A1
f|Liebe|-|amor|A2
n|Glück|-|sorte, felicidade|A2
f|Angst|Ängste|medo|A2
m|Spaß|Späße|diversão|A1
f|Ruhe|-|calma, silêncio|A2
n|Leben|Leben|vida|A1
m|Tod|Tode|morte|B1
f|Welt|Welten|mundo|A2
m|Weg|Wege|caminho|A2
f|Richtung|Richtungen|direção|A2
f|Mitte|Mitten|meio, centro|A2
n|Zentrum|Zentren|centro|A2
f|Gegend|Gegenden|região|B1
f|Heimat|-|terra natal|B1
f|Hauptstadt|Hauptstädte|capital|A2
n|Mittel|Mittel|meio, recurso|B2
n|Thema|Themen|tema|A2
n|Beispiel|Beispiele|exemplo|A1
f|Information|Informationen|informação|A1
n|Datum|Daten|data|A1
f|Gruppe|Gruppen|grupo|A1
m|Kurs|Kurse|curso|A1
f|Klasse|Klassen|turma, classe|A1
f|Pause|Pausen|pausa, intervalo|A1
m|Unterricht|-|aula|A2
f|Hausaufgabe|Hausaufgaben|lição de casa|A1
f|Note|Noten|nota|A2
n|Fach|Fächer|matéria, disciplina|A2
n|Studium|Studien|curso superior|A2
n|Wissen|-|conhecimento|B1
f|Kenntnis|Kenntnisse|conhecimento (de algo)|B1
f|Fähigkeit|Fähigkeiten|habilidade|B2
f|Geschichte|Geschichten|história|A2
m|Unfall|Unfälle|acidente|A2
m|Notfall|Notfälle|emergência|B1
f|Feuerwehr|Feuerwehren|bombeiros|A2
f|Polizei|-|polícia|A1
m|Krieg|Kriege|guerra|B1
m|Frieden|-|paz|B1
f|Zukunft|-|futuro|A2
f|Vergangenheit|-|passado|B1
f|Gegenwart|-|presente (tempo)|B1
m|Verkäufer|Verkäufer|vendedor|A1
f|Verkäuferin|Verkäuferinnen|vendedora|A1
m|Kellner|Kellner|garçom|A1
f|Kellnerin|Kellnerinnen|garçonete|A1
m|Koch|Köche|cozinheiro|A1
f|Köchin|Köchinnen|cozinheira|A1
m|Ingenieur|Ingenieure|engenheiro|A2
m|Krankenpfleger|Krankenpfleger|enfermeiro|A2
f|Krankenschwester|Krankenschwestern|enfermeira|A2
m|Friseur|Friseure|cabeleireiro|A2
m|Bäcker|Bäcker|padeiro|A1
m|Mechaniker|Mechaniker|mecânico|A2
m|Anwalt|Anwälte|advogado|B1
m|Richter|Richter|juiz|B2
m|Fahrer|Fahrer|motorista|A1
m|Pilot|Piloten|piloto|A2|n
m|Soldat|Soldaten|soldado|B1|n
m|Journalist|Journalisten|jornalista|B1|n
m|Architekt|Architekten|arquiteto|B1|n
m|Präsident|Präsidenten|presidente|B1|n
m|Kandidat|Kandidaten|candidato|B2|n
m|Bauer|Bauern|agricultor|A2|n:Bauern
m|Handwerker|Handwerker|artesão, técnico|A2
m|Schüler|Schüler|aluno (escola)|A1
f|Schülerin|Schülerinnen|aluna (escola)|A1
f|Studentin|Studentinnen|estudante (mulher)|A1
m|Professor|Professoren|professor (universidade)|A2
m|Direktor|Direktoren|diretor|B1
m|Mitarbeiter|Mitarbeiter|funcionário|A2
m|Arbeitgeber|Arbeitgeber|empregador|B1
m|Arbeitnehmer|Arbeitnehmer|empregado, trabalhador|B1
m|Rentner|Rentner|aposentado|B1
m|Bürger|Bürger|cidadão|B1
m|Ausländer|Ausländer|estrangeiro|A2
m|Einwohner|Einwohner|habitante|B1
m|Partner|Partner|parceiro|A2
f|Partnerin|Partnerinnen|parceira|A2
m|Ehemann|Ehemänner|marido|A2
f|Ehefrau|Ehefrauen|esposa|A2
m|Enkel|Enkel|neto|A2
f|Enkelin|Enkelinnen|neta|A2
m|Cousin|Cousins|primo|A2
f|Cousine|Cousinen|prima|A2
m|Neffe|Neffen|sobrinho|B1|n
f|Nichte|Nichten|sobrinha|B1
m|Zwilling|Zwillinge|gêmeo|B1
f|Hochzeit|Hochzeiten|casamento|A2
f|Ehe|Ehen|matrimônio|B1
f|Beziehung|Beziehungen|relacionamento|B1
f|Freundschaft|Freundschaften|amizade|A2
m|Besuch|Besuche|visita|A2
m|Besucher|Besucher|visitante|B1
p|Leute|Leute|pessoas|A1
p|Geschwister|Geschwister|irmãos|A1
n|Lebensmittel|Lebensmittel|alimento|A2
f|Birne|Birnen|pera|A1
f|Erdbeere|Erdbeeren|morango|A1
f|Zitrone|Zitronen|limão|A1
f|Kirsche|Kirschen|cereja|A2
f|Traube|Trauben|uva|A2
f|Ananas|Ananas|abacaxi|A2
f|Karotte|Karotten|cenoura|A1
f|Gurke|Gurken|pepino|A1
m|Paprika|Paprikas|pimentão|A1
m|Knoblauch|-|alho|A2
f|Bohne|Bohnen|feijão|A2
f|Erbse|Erbsen|ervilha|B1
m|Pilz|Pilze|cogumelo|A2
m|Kohl|-|repolho|B1
m|Spinat|-|espinafre|B1
n|Mehl|-|farinha|A2
n|Öl|Öle|óleo|A2
m|Essig|-|vinagre|B1
m|Honig|-|mel|A2
f|Marmelade|Marmeladen|geleia|A1
m|Joghurt|Joghurts|iogurte|A1
f|Sahne|-|creme de leite|A2
m|Quark|-|quark (queijo fresco)|A2
m|Schinken|Schinken|presunto|A1
n|Steak|Steaks|bife|A2
n|Rindfleisch|-|carne bovina|A2
n|Schweinefleisch|-|carne de porco|A2
f|Pizza|Pizzas|pizza|A1
n|Sandwich|Sandwiches|sanduíche|A1
f|Soße|Soßen|molho|A2
m|Senf|-|mostarda|A2
m|Keks|Kekse|biscoito|A2
f|Torte|Torten|torta|A2
m|Nachtisch|Nachtische|sobremesa|A2
f|Vorspeise|Vorspeisen|entrada (prato)|A2
f|Hauptspeise|Hauptspeisen|prato principal|A2
f|Mahlzeit|Mahlzeiten|refeição|B1
f|Limonade|Limonaden|refrigerante, limonada|A1
m|Sekt|Sekte|espumante|B1
f|Dose|Dosen|lata|A2
f|Packung|Packungen|embalagem|A2
n|Kilo|Kilos|quilo|A1
m|Liter|Liter|litro|A1
n|Stück|Stücke|pedaço|A1
f|Scheibe|Scheiben|fatia|A2
m|Topf|Töpfe|panela|A2
f|Pfanne|Pfannen|frigideira|A2
f|Schüssel|Schüsseln|tigela|B1
f|Zutat|Zutaten|ingrediente|B1
m|Geschmack|-|sabor, gosto|B1
m|Hunger|-|fome|A1
m|Durst|-|sede|A1
f|Kantine|Kantinen|refeitório|A2
f|Bar|Bars|bar|A2
n|Café|Cafés|café (lugar)|A1
f|Kneipe|Kneipen|bar, boteco|A2
m|Imbiss|Imbisse|lanchonete|A2
m|Haushalt|Haushalte|lar, tarefas domésticas|B1
m|Müll|-|lixo|A2
m|Mülleimer|Mülleimer|lixeira|A2
f|Dusche|Duschen|chuveiro|A1
f|Badewanne|Badewannen|banheira|A2
f|Toilette|Toiletten|banheiro, vaso sanitário|A1
n|Waschbecken|Waschbecken|pia (banheiro)|A2
n|Handtuch|Handtücher|toalha|A2
f|Seife|Seifen|sabonete|A2
f|Zahnbürste|Zahnbürsten|escova de dentes|A2
m|Kamm|Kämme|pente|B1
n|Kissen|Kissen|almofada, travesseiro|A2
m|Vorhang|Vorhänge|cortina|B1
f|Steckdose|Steckdosen|tomada|B1
m|Stecker|Stecker|plugue|B1
n|Kabel|Kabel|cabo|A2
m|Akku|Akkus|bateria (recarregável)|A2
f|Batterie|Batterien|pilha, bateria|A2
m|Wecker|Wecker|despertador|A1
n|Radio|Radios|rádio|A1
f|Kamera|Kameras|câmera|A1
m|Drucker|Drucker|impressora|A2
f|Maus|Mäuse|rato, mouse|A2
f|Tastatur|Tastaturen|teclado|A2
m|Bildschirm|Bildschirme|tela|A2
n|Internet|-|internet|A1
f|Webseite|Webseiten|site|A2
n|Passwort|Passwörter|senha|A2
f|Datei|Dateien|arquivo|A2
n|Programm|Programme|programa|A2
f|App|Apps|aplicativo|A1
n|Gerät|Geräte|aparelho|A2
f|Maschine|Maschinen|máquina|A2
n|Werkzeug|Werkzeuge|ferramenta|B1
m|Hammer|Hämmer|martelo|B1
f|Schere|Scheren|tesoura|A2
m|Kleber|Kleber|cola|B1
f|Kerze|Kerzen|vela|A2
f|Vase|Vasen|vaso|A2
m|Nagel|Nägel|prego, unha|B1
f|Leiter|Leitern|escada (portátil)|B1
m|Eimer|Eimer|balde|B1
m|Besen|Besen|vassoura|B1
m|Staubsauger|Staubsauger|aspirador de pó|A2
n|Licht|Lichter|luz|A1
p|Möbel|Möbel|móveis|A2
m|Sessel|Sessel|poltrona|A2
m|Schreibtisch|Schreibtische|escrivaninha|A1
f|Kommode|Kommoden|cômoda|B1
f|Garage|Garagen|garagem|A2
m|Hof|Höfe|pátio|B1
m|Zaun|Zäune|cerca|B1
n|Erdgeschoss|Erdgeschosse|térreo|A2
f|Etage|Etagen|andar|A2
m|Flur|Flure|corredor|A2
m|Eingang|Eingänge|entrada|A2
m|Ausgang|Ausgänge|saída|A2
f|Klingel|Klingeln|campainha|A2
m|Briefkasten|Briefkästen|caixa de correio|A2
m|Vermieter|Vermieter|locador|B1
m|Mieter|Mieter|inquilino|B1
p|Nebenkosten|Nebenkosten|despesas extras (aluguel)|B1
f|Kaution|Kautionen|caução|B1
m|Umzug|Umzüge|mudança|A2
f|Autobahn|Autobahnen|rodovia|A2
m|Parkplatz|Parkplätze|estacionamento|A2
m|Stau|Staus|engarrafamento|A2
m|Verkehr|-|trânsito|A2
f|Tankstelle|Tankstellen|posto de gasolina|A2
m|Führerschein|Führerscheine|carteira de motorista|A2
f|Reparatur|Reparaturen|conserto|B1
f|Werkstatt|Werkstätten|oficina|B1
m|Reifen|Reifen|pneu|B1
n|Motorrad|Motorräder|moto|A2
m|Lastwagen|Lastwagen|caminhão|B1
m|Hafen|Häfen|porto|B1
f|Grenze|Grenzen|fronteira|B1
m|Zoll|Zölle|alfândega|B1
f|Abfahrt|Abfahrten|partida|A2
f|Ankunft|Ankünfte|chegada|A2
f|Verspätung|Verspätungen|atraso|A2
m|Anschluss|Anschlüsse|conexão|B1
m|Flug|Flüge|voo|A1
m|Reiseführer|Reiseführer|guia de viagem|A2
f|Unterkunft|Unterkünfte|hospedagem|B1
f|Jugendherberge|Jugendherbergen|albergue|A2
f|Pension|Pensionen|pousada|A2
f|Rezeption|Rezeptionen|recepção|A2
n|Doppelzimmer|Doppelzimmer|quarto duplo|A1
n|Einzelzimmer|Einzelzimmer|quarto individual|A1
f|Aussicht|Aussichten|vista|B1
f|Sehenswürdigkeit|Sehenswürdigkeiten|ponto turístico|A2
n|Schloss|Schlösser|castelo, fechadura|A2
m|Dom|Dome|catedral|B1
m|Turm|Türme|torre|A2
n|Denkmal|Denkmäler|monumento|B1
f|Altstadt|Altstädte|centro histórico|A2
m|Stadtplan|Stadtpläne|mapa da cidade|A1
f|Landkarte|Landkarten|mapa|A2
f|Ecke|Ecken|esquina, canto|A1
f|Nähe|-|proximidade|A2
f|Entfernung|Entfernungen|distância|B1
f|Fußgängerzone|Fußgängerzonen|calçadão|A2
m|Bürgersteig|Bürgersteige|calçada|B1
f|Bibliothek|Bibliotheken|biblioteca|A2
f|Galerie|Galerien|galeria|B1
m|Zoo|Zoos|zoológico|A1
n|Schwimmbad|Schwimmbäder|piscina pública|A1
n|Stadion|Stadien|estádio|A2
n|Kaufhaus|Kaufhäuser|loja de departamentos|A2
m|Laden|Läden|loja|A2
m|Kiosk|Kioske|banca|A2
f|Metzgerei|Metzgereien|açougue|A2
m|Flohmarkt|Flohmärkte|feira de usados|B1
f|Kasse|Kassen|caixa (pagamento)|A1
f|Quittung|Quittungen|recibo|A2
m|Kassenbon|Kassenbons|cupom fiscal|B1
m|Rabatt|Rabatte|desconto|B1
n|Angebot|Angebote|oferta|A2
f|Größe|Größen|tamanho|A1
f|Qualität|Qualitäten|qualidade|B1
f|Marke|Marken|marca, selo|B1
f|Garantie|Garantien|garantia|B1
f|Lieferung|Lieferungen|entrega|B1
f|Bestellung|Bestellungen|pedido, encomenda|A2
f|Schulter|Schultern|ombro|A2
m|Ellenbogen|Ellenbogen|cotovelo|B1
n|Knie|Knie|joelho|A2
m|Zeh|Zehen|dedo do pé|A2
f|Haut|Häute|pele|B1
n|Blut|-|sangue|B1
m|Knochen|Knochen|osso|B1
m|Magen|Mägen|estômago|A2
f|Lunge|Lungen|pulmão|B1
f|Leber|Lebern|fígado|B1
n|Gehirn|Gehirne|cérebro|B1
f|Lippe|Lippen|lábio|A2
f|Zunge|Zungen|língua (órgão)|A2
f|Stirn|Stirnen|testa|B1
f|Wange|Wangen|bochecha|B1
n|Kinn|Kinne|queixo|B1
m|Bart|Bärte|barba|A2
m|Husten|-|tosse|A2
m|Schnupfen|-|coriza|A2
f|Grippe|Grippen|gripe|A2
f|Allergie|Allergien|alergia|B1
f|Verletzung|Verletzungen|ferimento|B1
f|Wunde|Wunden|ferida|B1
n|Pflaster|Pflaster|curativo|A2
f|Spritze|Spritzen|injeção|B1
f|Operation|Operationen|cirurgia|B1
m|Patient|Patienten|paciente|A2|n
m|Zahnarzt|Zahnärzte|dentista|A2
f|Sprechstunde|Sprechstunden|horário de atendimento|A2
f|Krankenkasse|Krankenkassen|plano de saúde|B1
f|Krankmeldung|Krankmeldungen|atestado médico|B1
f|Untersuchung|Untersuchungen|exame|B1
m|Notarzt|Notärzte|médico de emergência|B1
m|Krankenwagen|Krankenwagen|ambulância|A2
f|Ernährung|-|alimentação|B1
f|Diät|Diäten|dieta|B1
m|Stress|-|estresse|A2
m|Schlaf|-|sono|A2
f|Müdigkeit|-|cansaço|B1
f|Bluse|Blusen|blusa|A1
m|Anzug|Anzüge|terno|A2
f|Krawatte|Krawatten|gravata|A2
m|Gürtel|Gürtel|cinto|A2
m|Hut|Hüte|chapéu|A2
m|Schal|Schals|cachecol|A2
m|Handschuh|Handschuhe|luva|A2
m|Stiefel|Stiefel|bota|A2
f|Socke|Socken|meia|A1
f|Unterwäsche|-|roupa íntima|B1
m|Schlafanzug|Schlafanzüge|pijama|A2
f|Jeans|Jeans|calça jeans|A1
f|Mode|Moden|moda|A2
m|Ring|Ringe|anel|A2
f|Kette|Ketten|corrente, colar|B1
m|Regenschirm|Regenschirme|guarda-chuva|A2
f|Geldbörse|Geldbörsen|carteira|A2
n|Portemonnaie|Portemonnaies|carteira|A2
f|Natur|-|natureza|A2
f|Landschaft|Landschaften|paisagem|B1
n|Tal|Täler|vale|B1
m|Hügel|Hügel|colina|B1
f|Insel|Inseln|ilha|A2
f|Küste|Küsten|costa, litoral|B1
f|Wüste|Wüsten|deserto|B1
m|Stein|Steine|pedra|A2
m|Sand|-|areia|A2
f|Erde|-|terra|A2
f|Luft|-|ar|A2
n|Feuer|Feuer|fogo|A2
m|Mond|Monde|lua|A2
m|Stern|Sterne|estrela|A2
m|Planet|Planeten|planeta|B1|n
n|Klima|Klimas|clima|B1
f|Temperatur|Temperaturen|temperatura|A2
m|Grad|Grade|grau|A2
m|Nebel|Nebel|neblina|B1
m|Sturm|Stürme|tempestade|B1
f|Hitze|-|calor|A2
f|Kälte|-|frio|A2
f|Jahreszeit|Jahreszeiten|estação do ano|A2
f|Pflanze|Pflanzen|planta|A2
m|Strauch|Sträucher|arbusto|B2
n|Gras|Gräser|grama|A2
n|Blatt|Blätter|folha|A2
f|Rose|Rosen|rosa|A2
f|Wurzel|Wurzeln|raiz|B2
m|Löwe|Löwen|leão|A2|n
m|Bär|Bären|urso|A2|n
m|Affe|Affen|macaco|A2|n
m|Elefant|Elefanten|elefante|A2|n
n|Schwein|Schweine|porco|A2
n|Schaf|Schafe|ovelha|A2
f|Ziege|Ziegen|cabra|B1
n|Huhn|Hühner|galinha|A2
f|Ente|Enten|pato|A2
m|Hase|Hasen|lebre, coelho|A2|n
n|Kaninchen|Kaninchen|coelho|A2
f|Biene|Bienen|abelha|B1
f|Fliege|Fliegen|mosca|B1
f|Mücke|Mücken|mosquito|B1
f|Spinne|Spinnen|aranha|B1
f|Schlange|Schlangen|cobra, fila|B1
m|Wolf|Wölfe|lobo|B1
m|Fuchs|Füchse|raposa|B1
m|Hai|Haie|tubarão|B1
n|Insekt|Insekten|inseto|B1
m|Umweltschutz|-|proteção ambiental|B1
f|Energie|Energien|energia|B1
m|Strom|-|eletricidade|A2
n|Gas|Gase|gás|B1
m|Abfall|Abfälle|resíduo|B1
f|Verschmutzung|Verschmutzungen|poluição|B2
m|Klimawandel|-|mudança climática|B1
f|Bildung|-|educação, formação|B1
f|Erziehung|-|educação (criação)|B2
n|Semester|Semester|semestre|B1
f|Vorlesung|Vorlesungen|aula (universidade)|B1
m|Abschluss|Abschlüsse|diploma, conclusão|B1
n|Diplom|Diplome|diploma|B1
f|Wissenschaft|Wissenschaften|ciência|B1
f|Mathematik|-|matemática|A2
f|Kunst|Künste|arte|A2
f|Literatur|Literaturen|literatura|B1
f|Grammatik|Grammatiken|gramática|A2
m|Wortschatz|-|vocabulário|B1
f|Aussprache|Aussprachen|pronúncia|A2
m|Fehler|Fehler|erro|A1
f|Übung|Übungen|exercício|A1
m|Test|Tests|teste|A1
n|Wörterbuch|Wörterbücher|dicionário|A1
f|Tafel|Tafeln|quadro (lousa)|A1
m|Radiergummi|Radiergummis|borracha|A1
n|Lineal|Lineale|régua|A2
m|Ordner|Ordner|pasta (arquivo)|A2
m|Zettel|Zettel|bilhete, papel|A2
f|Unterschrift|Unterschriften|assinatura|A2
n|Dokument|Dokumente|documento|B1
m|Antrag|Anträge|requerimento|B1
f|Genehmigung|Genehmigungen|autorização|B2
f|Aufenthaltserlaubnis|Aufenthaltserlaubnisse|autorização de residência|B1
f|Anmeldung|Anmeldungen|registro, inscrição|A2
f|Steuer|Steuern|imposto|B1
f|Gebühr|Gebühren|taxa|B1
p|Kosten|Kosten|custos|A2
m|Betrag|Beträge|valor (quantia)|B1
f|Überweisung|Überweisungen|transferência|B1
f|Kreditkarte|Kreditkarten|cartão de crédito|A2
n|Bargeld|-|dinheiro em espécie|A2
f|Münze|Münzen|moeda|A2
m|Schein|Scheine|nota (dinheiro), certificado|A2
m|Kredit|Kredite|empréstimo|B1
p|Schulden|Schulden|dívidas|B1
f|Abteilung|Abteilungen|departamento|B1
f|Leitung|Leitungen|direção, linha|B2
m|Erfolg|Erfolge|sucesso|B1
m|Misserfolg|Misserfolge|fracasso|B2
m|Gewinn|Gewinne|lucro, prêmio|B1
m|Verlust|Verluste|perda|B1
m|Umsatz|Umsätze|faturamento|B2
f|Konkurrenz|-|concorrência|B2
f|Branche|Branchen|setor|B2
m|Arbeitsplatz|Arbeitsplätze|local de trabalho|A2
f|Arbeitszeit|Arbeitszeiten|horário de trabalho|A2
f|Überstunde|Überstunden|hora extra|B1
f|Kündigung|Kündigungen|demissão, rescisão|B1
m|Streik|Streiks|greve|B1
f|Gewerkschaft|Gewerkschaften|sindicato|B2
n|Praktikum|Praktika|estágio|A2
f|Verantwortung|Verantwortungen|responsabilidade|B1
f|Pflicht|Pflichten|dever|B1
f|Regel|Regeln|regra|A2
f|Ordnung|-|ordem|A2
m|Zweck|Zwecke|finalidade|B2
m|Vorteil|Vorteile|vantagem|B1
m|Nachteil|Nachteile|desvantagem|B1
f|Ansicht|Ansichten|ponto de vista|B1
m|Standpunkt|Standpunkte|posição (opinião)|B2
m|Vorschlag|Vorschläge|sugestão|B1
f|Diskussion|Diskussionen|discussão|B1
m|Streit|-|briga|B1
m|Kompromiss|Kompromisse|meio-termo, acordo|B2
f|Einigung|Einigungen|acordo|B2
f|Vereinbarung|Vereinbarungen|acordo, combinação|B1
f|Absicht|Absichten|intenção|B2
m|Wunsch|Wünsche|desejo|A2
f|Hoffnung|Hoffnungen|esperança|B1
m|Traum|Träume|sonho|A2
f|Sorge|Sorgen|preocupação|B1
f|Freude|Freuden|alegria|B1
f|Trauer|-|luto, tristeza|B2
m|Ärger|-|irritação, problema|B1
f|Wut|-|raiva|B1
f|Überraschung|Überraschungen|surpresa|A2
n|Gefühl|Gefühle|sentimento|A2
f|Laune|Launen|humor (estado)|B1
m|Humor|-|humor (graça)|B1
n|Vertrauen|-|confiança|B1
f|Geduld|-|paciência|B1
m|Mut|-|coragem|B1
f|Ehrlichkeit|-|honestidade|B2
f|Freiheit|Freiheiten|liberdade|B1
f|Gerechtigkeit|-|justiça|B2
f|Gleichberechtigung|-|igualdade de direitos|C1
f|Sicherheit|Sicherheiten|segurança|B1
f|Gefahr|Gefahren|perigo|B1
n|Risiko|Risiken|risco|B1
f|Tatsache|Tatsachen|fato|B2
f|Wahrheit|Wahrheiten|verdade|B1
f|Lüge|Lügen|mentira|B1
m|Beweis|Beweise|prova|B2
f|Behauptung|Behauptungen|afirmação|B2
f|Annahme|Annahmen|suposição|C1
f|Erkenntnis|Erkenntnisse|constatação, conhecimento|C1
f|Bedeutung|Bedeutungen|significado|B1
m|Begriff|Begriffe|conceito|B2
m|Inhalt|Inhalte|conteúdo|B1
f|Form|Formen|forma|B1
m|Teil|Teile|parte|A2
f|Menge|Mengen|quantidade|B1
f|Anzahl|-|número, quantidade|B2
m|Durchschnitt|Durchschnitte|média|B2
f|Mehrheit|Mehrheiten|maioria|B2
f|Minderheit|Minderheiten|minoria|C1
f|Bevölkerung|Bevölkerungen|população|B2
f|Kultur|Kulturen|cultura|B1
f|Tradition|Traditionen|tradição|B1
f|Religion|Religionen|religião|B1
f|Demokratie|Demokratien|democracia|B2
f|Wahl|Wahlen|eleição, escolha|B1
f|Partei|Parteien|partido|B2
m|Staat|Staaten|estado (país)|B2
n|Bundesland|Bundesländer|estado federado|B1
f|Verwaltung|Verwaltungen|administração|C1
m|Bürgermeister|Bürgermeister|prefeito|B1
p|Medien|Medien|mídia|B1
f|Sendung|Sendungen|programa (TV, rádio)|A2
m|Sender|Sender|emissora|B1
f|Werbung|-|propaganda|A2
m|Artikel|Artikel|artigo|B1
f|Zeitschrift|Zeitschriften|revista|A2
m|Roman|Romane|romance|B1
n|Gedicht|Gedichte|poema|B1
m|Autor|Autoren|autor|B1
f|Ausstellung|Ausstellungen|exposição|B1
n|Konzert|Konzerte|show, concerto|A2
f|Veranstaltung|Veranstaltungen|evento|B1
f|Eintrittskarte|Eintrittskarten|ingresso|A2
m|Eintritt|Eintritte|entrada (preço)|A2
f|Mannschaft|Mannschaften|time, equipe|A2
m|Verein|Vereine|clube, associação|A2
n|Training|Trainings|treino|A2
m|Sieg|Siege|vitória|B1
f|Niederlage|Niederlagen|derrota|B1
n|Tor|Tore|gol, portão|A2
m|Ball|Bälle|bola|A1
m|Spieler|Spieler|jogador|A2
f|Gitarre|Gitarren|violão|A2
n|Klavier|Klaviere|piano|A2
n|Instrument|Instrumente|instrumento|B1
m|Augenblick|Augenblicke|instante|B1
m|Moment|Momente|momento|A2
m|Zeitpunkt|Zeitpunkte|momento (ponto no tempo)|B2
m|Zeitraum|Zeiträume|período|B2
f|Frist|Fristen|prazo|B1
n|Jahrhundert|Jahrhunderte|século|B1
n|Jahrzehnt|Jahrzehnte|década|B2
f|Epoche|Epochen|época|C1
f|Kindheit|-|infância|B1
f|Jugend|-|juventude|B1
n|Alter|Alter|idade, velhice|A2
f|Geburt|Geburten|nascimento|B1
f|Rente|Renten|aposentadoria|B1
m|Ruhestand|-|aposentadoria (condição)|C1
m|Alltag|-|cotidiano|B1
f|Gewohnheit|Gewohnheiten|hábito|B1
f|Erinnerung|Erinnerungen|lembrança|B1
n|Erlebnis|Erlebnisse|vivência|B1
n|Abenteuer|Abenteuer|aventura|B1
f|Gelegenheit|Gelegenheiten|oportunidade|B1
f|Chance|Chancen|chance|B1
n|Schicksal|Schicksale|destino|C1
m|Zufall|Zufälle|acaso|B2
f|Absage|Absagen|cancelamento, recusa|B1
f|Zusage|Zusagen|confirmação|B1
f|Einladung|Einladungen|convite|A2
f|Verabredung|Verabredungen|encontro marcado|A2
m|Treffpunkt|Treffpunkte|ponto de encontro|A2
f|Entschuldigung|Entschuldigungen|desculpa|A1
m|Dank|-|agradecimento|A2
m|Gruß|Grüße|saudação|A1
m|Glückwunsch|Glückwünsche|felicitação|A2
f|Feier|Feiern|festa, comemoração|A2
n|Weihnachten|-|Natal|A1
n|Ostern|-|Páscoa|A1
n|Silvester|-|réveillon|A2
m|Feiertag|Feiertage|feriado|A2
m|Kalender|Kalender|calendário|A1
m|Plan|Pläne|plano|A2
n|Projekt|Projekte|projeto|B1
f|Planung|Planungen|planejamento|B1
f|Vorbereitung|Vorbereitungen|preparação|B1
m|Vortrag|Vorträge|palestra|B1
f|Präsentation|Präsentationen|apresentação|B1
m|Bericht|Berichte|relatório|B1
f|Statistik|Statistiken|estatística|B2
f|Tabelle|Tabellen|tabela|A2
f|Grafik|Grafiken|gráfico|B1
f|Umfrage|Umfragen|pesquisa (de opinião)|B2
f|Studie|Studien|estudo|B2
m|Experte|Experten|especialista|B2|n
f|Theorie|Theorien|teoria|B2
f|Methode|Methoden|método|B2
n|System|Systeme|sistema|B1
f|Struktur|Strukturen|estrutura|B2
f|Technik|Techniken|técnica, tecnologia|B1
f|Technologie|Technologien|tecnologia|B2
f|Erfindung|Erfindungen|invenção|B1
f|Digitalisierung|-|digitalização|C1
f|Globalisierung|-|globalização|C1
f|Nachhaltigkeit|-|sustentabilidade|C1
m|Wohlstand|-|prosperidade|C1
f|Armut|-|pobreza|B2
m|Reichtum|Reichtümer|riqueza|B2
f|Arbeitslosigkeit|-|desemprego|B2
f|Integration|-|integração|B1
f|Migration|-|migração|B2
m|Flüchtling|Flüchtlinge|refugiado|B1
f|Herkunft|-|origem|B1
f|Muttersprache|Muttersprachen|língua materna|A2
f|Fremdsprache|Fremdsprachen|língua estrangeira|A2
m|Dialekt|Dialekte|dialeto|B1
m|Akzent|Akzente|sotaque|B1
f|Übersetzung|Übersetzungen|tradução|B1
m|Dolmetscher|Dolmetscher|intérprete|B2
f|Kommunikation|-|comunicação|B1
n|Gespräch|Gespräche|conversa|A2
f|Unterhaltung|Unterhaltungen|conversa, entretenimento|B1
m|Anruf|Anrufe|chamada (telefone)|A2
m|Anrufbeantworter|Anrufbeantworter|secretária eletrônica|A2
f|Verbindung|Verbindungen|conexão, ligação|B1
n|Netz|Netze|rede|B1
f|Rede|Reden|discurso|B2
`;
