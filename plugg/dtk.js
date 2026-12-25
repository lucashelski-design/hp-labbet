/* HP-Labbet – Pluggsektion: Diagram, tabeller och kartor (DTK) */
/* Lägg den här filen som plugg/dtk.js i repot. */
window.HP_PLUGG = window.HP_PLUGG || [];
window.HP_PLUGG.push({
  "id": "dtk",
  "group": "Kvantitativ del",
  "code": "DTK",
  "title": "Diagram, tabeller och kartor",
  "summary": "Hur delprovet DTK är upplagt, hur du disponerar 23 minuter på 12 uppgifter, läser tabeller, diagram och kartor med linjal och överslagsräknar utan miniräknare.",
  "readTime": "6 min",
  "practiceSec": "DTK",
  "sections": [
    {
      "heading": "Hur delprovet DTK fungerar",
      "blocks": [
        {
          "type": "p",
          "text": "I **DTK** (Diagram, tabeller och kartor) prövas din förmåga att hämta och tolka information ur diagram, tabeller, kartor och andra grafiska framställningar. Varje uppgift ska lösas med hjälp av den information som finns på respektive uppslag och har **fyra svarsförslag (A–D)**, där du väljer det som bäst besvarar frågan."
        },
        {
          "type": "p",
          "text": "I ett kvantitativt provhäfte ligger DTK sist, som **uppgift 29–40**, efter XYZ (1–12), KVA (13–22) och NOG (23–28). Hela det kvantitativa provhäftet har 40 uppgifter och **55 minuters** total provtid (12 + 10 + 10 + 23 = 55). På provdagen ingår fem provpass – två verbala (80 uppgifter), två kvantitativa (80 uppgifter) och ett utprövningspass som inte ger något resultat (till exempel Provpass 1 i HP 2026-04-18, Provpass 2 i HP 2025-10-19 och Provpass 1 i HP 2023-10-22). De två räknade kvantitativa passen ger totalt **24 DTK-uppgifter** av provets 160."
        },
        {
          "type": "table",
          "headers": [
            "Mått",
            "Per kvantitativt pass",
            "Totalt (två kvantpass)",
            "Notering"
          ],
          "rows": [
            [
              "Antal uppgifter",
              "12",
              "24",
              "Uppgift 29–40 i det kvantitativa provhäftet"
            ],
            [
              "Svarsalternativ",
              "4 (A–D)",
              "4 (A–D)",
              "Välj det förslag som bäst besvarar frågan"
            ],
            [
              "Rekommenderad provtid",
              "23 min",
              "46 min",
              "1 min 55 sek (115 sek) per uppgift"
            ],
            [
              "Hela provhäftet",
              "40 uppgifter",
              "55 min per pass",
              "XYZ (12) + KVA (10) + NOG (6) + DTK (12)"
            ],
            [
              "Poängsättning",
              "Inga minuspoäng",
              "0–24 råpoäng",
              "Rätt ger 1 p; fel eller tomt ger 0 p"
            ],
            [
              "Ren slumpgissning",
              "25 %",
              "Ca 6 rätt av 24",
              "1 av 4 chans på varje uppgift"
            ]
          ]
        },
        {
          "type": "callout",
          "title": "Svarshäftet, kladdpapper och tillåtna hjälpmedel",
          "text": "Du får **inga minuspoäng** om du svarar fel, och du får använda provhäftet som kladdpapper – men det är bara det du fyller i **svarshäftet** inom provtiden som ger resultat. Enligt studera.nu (uppdaterat 8 september 2026) omfattar tillåtna hjälpmedel **blyertspenna, suddgummi, rak linjal** (med markeringar för tum, cm och mm), **överstrykningspenna (neonpenna)** och enkla öronproppar från apotek (du kan behöva visa dem för provledaren). Smarta eller digitala klockor, hörlurar, mobiltelefon och andra hjälpmedel som kan lagra eller ta emot information är förbjudna vid skrivplatsen – och miniräknare finns inte med bland tillåtna hjälpmedel. Ta alltså med en **rak linjal** till DTK."
        }
      ]
    },
    {
      "heading": "Tidsplanering för 23 minuter",
      "blocks": [
        {
          "type": "p",
          "text": "Med en rekommenderad provtid på **23 minuter för 12 uppgifter** har du i genomsnitt **1 minut och 55 sekunder (115 sekunder) per fråga**. DTK-uppgifterna är grupperade i uppslag (ofta med 2–4 frågor per diagram, tabell eller karta). Planera tiden utifrån antalet frågor på uppslaget:"
        },
        {
          "type": "table",
          "headers": [
            "Antal frågor på uppslaget",
            "Rikttid (115 sek/fr)",
            "Sekunder totalt",
            "Tips för upplägget"
          ],
          "rows": [
            [
              "2 frågor",
              "3 min 50 sek",
              "230 sek",
              "Ögna rubrik och enheter snabbt och gå rakt på rätt rad eller stapel"
            ],
            [
              "3 frågor",
              "5 min 45 sek",
              "345 sek",
              "Orientera dig ordentligt en gång – då tjänar du tid på alla tre frågor"
            ],
            [
              "4 frågor",
              "7 min 40 sek",
              "460 sek",
              "Lägg en knapp minut på att förstå axlar, teckenförklaring och fotnoter"
            ],
            [
              "6 frågor (halva DTK)",
              "11 min 30 sek",
              "690 sek",
              "Bra kontrollpunkt mitt i DTK för att se om tempot håller"
            ],
            [
              "Hela DTK (12 frågor)",
              "23 min",
              "1 380 sek",
              "Spara en liten marginal på slutet till överhoppade uppgifter"
            ]
          ]
        },
        {
          "type": "h3",
          "text": "En enkel 4-stegsmetod för varje uppslag"
        },
        {
          "type": "ol",
          "items": [
            "**Läs rubrik, enheter och teckenförklaring först:** Kolla om värdena anges i antal, procent, per 1 000 invånare, tusental eller miljoner, och vilka år eller kategorier som visas.",
            "**Läs frågan och spana in avståndet mellan alternativen A–D:** Ligger svarsförslagen långt isär (t.ex. `0,20`, `0,30`, `0,35`, `0,45` eller `1:17`, `1:13`, `1:6`, `1:3`) räcker ofta en snabb och prydlig överslagsräkning. Ligger de tätt måste du läsa av extra noga med linjalen.",
            "**Lägg linjalen rakt mot axel, rad eller skala:** På DTK är linjalen till stor hjälp både för att inte hoppa snett i stora tabeller och för att läsa av stapel- och linjediagram samt kartskalor. Till skillnad från geometriskisserna i XYZ/KVA/NOG (som är godtyckligt ritade) ska du på DTK-kartor faktiskt mäta mot kartans utritade skala.",
            "**Pausa vid tidskrävande stopp:** Fastnar du på en enda lång uträkning – ringa in uppgiften, dubbelkolla direkt att nästa svar hamnar på rätt frågenummer i svarshäftet och gå vidare."
          ]
        },
        {
          "type": "example",
          "title": "Officiellt exempel från studera.nu: Vattenståndet i Mälaren",
          "text": "Diagrammet visar medelvärde, minimivärde och maximivärde för varje månad 1996 samt månadernas normalvärde (meter över havet). Fråga: **”Studera det högsta och det lägsta vattenstånd som uppmättes i Mälaren under 1996. Hur stor var skillnaden?”** A `0,20 m` · B `0,30 m` · C `0,35 m` · D `0,45 m`. Lösning: Högsta värdet var ungefär `0,55 m ö.h.` och lägsta ungefär `0,21 m ö.h.` Skillnaden blev `0,55 − 0,21 = 0,34 m`. Det svarsförslag som bäst besvarar frågan är `0,35 m`, alltså **alternativ C**.",
          "sub": "Märk hur frågan ber om det svar som bäst besvarar frågan – små avläsningsmarginaler ryms i avståndet mellan alternativen."
        }
      ]
    },
    {
      "heading": "Fyra vanliga uppgiftstyper med riktiga exempel",
      "blocks": [
        {
          "type": "h3",
          "text": "1. Procentenheter jämfört med procent"
        },
        {
          "type": "p",
          "text": "Den vanligaste begreppsfällan i DTK är att blanda ihop **procentenheter** (ren subtraktion mellan två procentsatser) med **procentuell förändring** (skillnaden dividerad med startvärdet). Om en andel ökar från `20 %` till `25 %` är ökningen **`5 procentenheter`**, men **`25 %`** relativt sett (`5 / 20 = 0,25`)."
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2022-03-12, Provpass 5, uppgift 30)",
          "text": "Tabellen ”Kvinnor och män i näringslivet” visar chefer respektive samtliga anställda i privat sektor 2012. Fråga: **”Studera Gävleborgs län. Hur stor var skillnaden mellan andelen män bland samtliga anställda och andelen män bland chefer?”** Alternativ: `8`, `10`, `13` eller `16` procentenheter. Enligt Matteboken.se:s genomgång läser man av andelen män bland chefer (`80 %`) och bland samtliga anställda (`64 %`), och tar skillnaden `80 − 64 = 16 procentenheter`. Officiellt facit från studera.nu: **D**.",
          "sub": "I samma provpass (uppgift 34, facit **D**) frågas för vilken hushållsstorlek andelen ändrats med `33 procentenheter` mellan 1910 och 1990 – kolla alltid enheten i alternativen!"
        },
        {
          "type": "h3",
          "text": "2. Andel, totalantal och ”baklängesräkning”"
        },
        {
          "type": "example",
          "title": "Tidigare prov (HP 2022-03-12, Provpass 5, uppgift 33 & HP 2024-04-13, Provpass 5, uppgift 35–36)",
          "text": "I **HP 2022-03-12 PP5, uppgift 33** ges att det år 1980 fanns cirka `3 498 000` hushåll. Enligt Matteboken.se läser man först ut andelen 2-personershushåll i det staplade diagrammet som skillnaden mellan stapelnivåerna (`ca 64 % − 32 % = 32 %`) och gör sedan överslaget `30 % av 3 500 000 = 1 050 000` (exakt `32 %` ger ca `1 119 360`), närmast `1 100 000` (**officiellt facit: A**). I **HP 2024-04-13 PP5, uppgift 35** (enligt Matteboken.se) beräknas andelen jordbruk i Gävleborgs län som `1 774 / 4 434 ≈ 0,40 = 40 %` (**svar C**), och i **uppgift 36** görs ”baklängesräkning” för Gotlands län (`1 744` utgör `6,44 %`): `1 744 / 0,0644 ≈ 27 081`, närmast `27 000` (**svar B**).",
          "sub": "När du får delen och andelen och ska hitta helheten – dividera alltid delen med andelen i decimalform."
        },
        {
          "type": "h3",
          "text": "3. Kvoter, förhållanden och värden per 1 000"
        },
        {
          "type": "example",
          "title": "Tidigare prov (HP 2022-03-12 PP5, uppgift 39–40 & HP 2023-10-22 PP2, uppgift 29–30)",
          "text": "I **HP 2022-03-12 PP5, uppgift 39** (enligt Matteboken.se) summeras `50 + 45 + 35 + 15 = 145` och andelen `35 / 145` överslagsräknas smidigt genom att avrunda nämnaren till `140` (delbart med 7): `35 / 140 = 1/4 = 25 %` (exakt `24,1 %`). I **uppgift 40** läses `150` förskrivningar per `1 000` kvinnor (`70 + 45 + 20 + 15`); med `3 500 000` kvinnor (`3 500` tusental) blir överslaget `3 500 × 150 = 525 000`, närmast `510 000` (**svar C**). I **HP 2023-10-22 PP2** (studera.nu) testas både förhållandet mellan döda lodjur och totala antalet 2007/2008 (`A 1:17 · B 1:13 · C 1:6 · D 1:3`, **facit B**) och andelen dödade i jakt 2008/2009 (`A 55 % · B 65 % · C 75 % · D 85 %`, **facit C**).",
          "sub": "Glöm inte att kontrollera vilken enhet y-axeln har (per person, per 1 000 eller i tusental) innan du multiplicerar."
        },
        {
          "type": "h3",
          "text": "4. Kartor: väderstreck, symboler, skala och area"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu & Matteboken.se, HP 2022-03-12, Provpass 5, uppgift 35–37)",
          "text": "I **uppgift 35** frågas: **”Utgå från fågeltornet som ligger vid Gungflyet. I vilken riktning ligger det andra fågeltornet?”** Enligt Matteboken.se:s lösning kollar man väderstrecken (norr uppåt, öster åt höger, väster åt vänster, söder nedåt), slår upp kartsymbolen för fågeltorn (cirkel med prick i) och drar en rät linje *från* startpunkten vid Gungflyet till det andra tornet – riktningen blir nord-nordöstlig (**svar D**). I **uppgift 36** approximeras ett område med tillträdesförbud som en rektangel (`ca 2 km × 3 km = 6 km²` mot kartans skala), närmast `7 km²` (**svar B**). I **uppgift 37** rätas en vägsträcka ut mot skalan till `12,5 km` – och eftersom en verklig kurvig väg är lite längre väljer man `13 km` (**svar D**).",
          "sub": "Även i **HP 2025-04-05, Provpass 5** finns ett klassiskt kartuppslag (”Arkeologiska undersökningar i Lovö socken” med 1600-talets bytomter och gravar). Var alltid noggrann med vilket objekt du utgår *från*!"
        }
      ]
    },
    {
      "heading": "Snabb överslagsräkning utan miniräknare",
      "blocks": [
        {
          "type": "p",
          "text": "Med bara penna, papper och rak linjal vinner du massor av tid i DTK på att räkna smart i stället för att göra långa uppställningar med fyra siffrors noggrannhet. Här är fem praktiska knep:"
        },
        {
          "type": "table",
          "headers": [
            "Räknemoment",
            "Snabbt knep för hand",
            "Exempel"
          ],
          "rows": [
            [
              "**Enkla procentdelar**",
              "Bygg ihop med `10 %`, `5 %`, `1 %`, `25 %` och `50 %`",
              "`32 %` av `3 500 000`: börja med `30 % = 1 050 000` och lägg till `2 % = 70 000` → `1 120 000`"
            ],
            [
              "**Avrunda åt snällt delbart tal**",
              "Justera nämnaren till ett tal som går jämnt att förkorta",
              "`35 / 145` → `35 / 140 = 1/4 = 25 %` (och kom ihåg att större nämnare ger något mindre svar: exakt `24,1 %`)"
            ],
            [
              "**Håll koll på nollorna**",
              "Skriv om tusental, miljoner och per 1 000 som små faktorer",
              "`150 per 1 000 × 3 500 000` = `150 × 3 500 = 525 000`"
            ],
            [
              "**Räkna åt rätt håll**",
              "När du avrundar uppåt eller nedåt – notera pilriktningen",
              "En uträtad väg mätt till `12,5 km` är *kortare* än den verkliga slingriga vägen → pekar mot `13 km`"
            ],
            [
              "**Dubbla axlar & staplade staplar**",
              "Dra alltid *skillnaden* mellan topp och botten av ett segment",
              "Om ett segment i ett 100 %-diagram går från `32 %` till `64 %` är dess värde **`32 %`**, inte `64 %`"
            ]
          ]
        }
      ]
    },
    {
      "heading": "Aktiv uteslutning och sex klassiska DTK-fällor",
      "blocks": [
        {
          "type": "p",
          "text": "I DTK kan du ofta utesluta två orimliga alternativ på bara några sekunder genom att avgöra **storleksordning** eller **riktning** (till exempel om svaret måste vara mer än hälften, mindre än en fjärdedel eller nordost i stället för sydväst). Med fyra alternativ (A–D) klättrar dina chanser direkt:"
        },
        {
          "type": "table",
          "headers": [
            "Uteslutna alternativ",
            "Kvarvarande alternativ",
            "Sannolikhet för rätt (A–D)"
          ],
          "rows": [
            [
              "0 bortstrukna",
              "4 alternativ",
              "25 % (1 av 4)"
            ],
            [
              "1 bortstruket",
              "3 alternativ",
              "Ca 33 % (1 av 3)"
            ],
            [
              "2 bortstrukna",
              "2 alternativ",
              "50 % (1 av 2)"
            ]
          ]
        },
        {
          "type": "example",
          "title": "Räkneexempel: gissa blint jämfört med att utesluta",
          "text": "Anta att du är osäker på **6 DTK-frågor** (A–D). Blind slumpgissning ger i genomsnitt `6 × 0,25 = 1,5 rätt`. Om du hinner utesluta ett alternativ per fråga (3 kvar) ökar snittet till `6 × 1/3 = 2 rätt`. Om du med snabb överslagsräkning stryker två orimliga alternativ per fråga (2 kvar) hamnar snittet på `6 × 0,50 = 3 rätt`.",
          "sub": "Öva på att stryka bort orimliga svar med ×-knappen i Öva & provpass så att du håller fokus på de rimliga alternativen."
        },
        {
          "type": "h3",
          "text": "Sex klassiska fällor i DTK"
        },
        {
          "type": "ul",
          "items": [
            "**Procent vs procentenheter:** Läs alltid noga om frågan och svarsförslagen gäller `procent` eller `procentenheter`.",
            "**Fel höger- eller vänsteraxel:** I kombinerade diagram (som staplar för *antal* ihop med punkter/linje för *andel* – exempelvis i ”Förlossningar efter IVF-behandling” i HP 2018-04-14, Provpass 4) är det lätt att läsa av en punkt mot fel axel. Följ linjalen hela vägen till rätt sida.",
            "**Att läsa av översta gränsen i ett staplat stapeldiagram:** Ett segment som inte börjar på 0 måste alltid beräknas som `övre gräns − undre gräns` (som `64 % − 32 % = 32 %`).",
            "**Omvänd väderstrecksriktning på kartan:** Frågas ”I vilken riktning ligger B från A?” ska du stå i **A** och titta mot **B** – inte tvärtom.",
            "**Missad enhet eller faktor:** Kontrollera alltid kolumnrubrik och fotnot för ord som `tusental`, `miljoner` eller `per 1 000`.",
            "**Avrundning och ojämn skala:** Kontrollera om en axel börjar på `0` eller på ett högre värde (en ”kapad” axel kan få små skillnader att se stora ut), och se upp för oregelbundna steg."
          ]
        }
      ]
    },
    {
      "heading": "Träna DTK långsiktigt och snabb checklista",
      "blocks": [
        {
          "type": "p",
          "text": "DTK spänner över många olika statistik- och karttyper – från ”Folkskollärarföreningen 1880–1909” (HP 2020-10-25 PP3) och ”Resor med övernattning” (HP 2024-04-13 PP5) till natur- och samhällsstatistik och historiska kartor. Regelbunden övning med papper och linjal ger bäst utväxling:"
        },
        {
          "type": "ul",
          "items": [
            "**Träna på utskrivna prov med din riktiga linjal:** Hämta tidigare kvantitativa prov och facit gratis från `studera.nu` och lös uppgift 29–40 på `23 minuter`. Det ger äkta provkänsla för avläsning och kartmätning.",
            "**Bygg upp snabb huvudräkning i procent och bråk:** Kör korta pass i `Formler & räkning` utan miniräknare tills överslag som `30 %` + `2 %` och `35 / 140` sitter automatiskt.",
            "**Analysera orsaken till varje felsvar:** Dela upp felen i avläsningsfel (fel rad/axel/segment), begreppsfel (procent vs procentenheter), kartfel (riktning/skala), slarv med nollor eller tidsbrist.",
            "**Koppla ihop appens flikar:** Läs metoden här i `Plugga`, kör riktade pass i `Öva & provpass`, logga utvecklingen i `Resultatlogg` och planera in jämna kvantpass i `Studieplan`."
          ]
        },
        {
          "type": "callout",
          "title": "Så räknas DTK in i ditt slutresultat",
          "text": "Enligt studera.nu (uppdaterat 21 april 2026) är provet uppdelat i en verbal och en kvantitativ del om 80 uppgifter vardera, som normeras var för sig. Medelvärdet av de två normerade poängen anges med två decimaler på en skala mellan **0,00 och 2,00** (i steg om `0,05`). Rättning och normering tar en dryg månad, och ditt resultat är giltigt till utgången av det kalenderhalvår som infaller **åtta år** efter provtillfället – där alltid ditt bästa giltiga resultat används vid urvalet."
        },
        {
          "type": "h3",
          "text": "Snabb checklista för DTK"
        },
        {
          "type": "ul",
          "items": [
            "**Riktid 23 minuter:** Uppgift 29–40 (12 frågor), i genomsnitt 1 min 55 sek per fråga.",
            "**Ta med rak linjal (tum/cm/mm):** Använd den rakt över tabeller, dubbla axlar och kartskalor.",
            "**Kolla enhet och axelstart först:** Antal, procent, procentenheter, per 1 000, tusental – och om y-axeln börjar på 0.",
            "**Överslagsräkna smart:** Anpassa noggrannheten efter avståndet mellan A–D och håll koll på avrundningsriktningen.",
            "**Stryk orimliga svar och lämna inga blanka:** Håll ordning på raderna i svarshäftet och fyll i exakt ett svar (A–D) på alla 12 uppgifter innan tiden tar slut."
          ]
        }
      ]
    }
  ]
});
