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
`;
