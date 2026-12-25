/* HP-Labbet – Pluggsektion: Kvantitativa jämförelser (KVA) */
/* Lägg den här filen som plugg/kva.js i repot. */
window.HP_PLUGG = window.HP_PLUGG || [];
window.HP_PLUGG.push({
  "id": "kva",
  "group": "Kvantitativ del",
  "code": "KVA",
  "title": "Kvantitativa jämförelser",
  "summary": "Hur delprovet KVA är upplagt, hur du disponerar 10 minuter per pass, jämför kvantiteter snabbt utan onödiga beräkningar och sätter dit D-fällorna.",
  "readTime": "6 min",
  "practiceSec": "KVA",
  "sections": [
    {
      "heading": "Hur delprovet KVA fungerar",
      "blocks": [
        {
          "type": "p",
          "text": "I **KVA** (Kvantitativa jämförelser) får du beskrivningar av två kvantiteter (**I** och **II**), ibland tillsammans med inledande information som ska användas vid jämförelsen. Delprovet prövar din förmåga att göra kvantitativa jämförelser inom **aritmetik, algebra, geometri, funktionslära och statistik**, och varje uppgift har **fyra svarsalternativ (A–D)** varav endast ett är rätt."
        },
        {
          "type": "p",
          "text": "I ett kvantitativt provhäfte ligger KVA som **uppgift 13–22**, direkt efter XYZ (1–12) och före NOG (23–28) och DTK (29–40). Totalt innehåller provet fem provpass: två verbala, två kvantitativa och ett utprövningspass som testar uppgifter till framtida prov och inte ger något resultat. De fyra räknade passen har sammanlagt 160 uppgifter (80 verbala och 80 kvantitativa), vilket innebär **20 räknade KVA-uppgifter**."
        },
        {
          "type": "table",
          "headers": [
            "Mått",
            "Per kvantitativt pass",
            "Totalt (räknade)",
            "Notering"
          ],
          "rows": [
            [
              "Antal uppgifter",
              "10",
              "20",
              "Två räknade kvantitativa pass av fyra"
            ],
            [
              "Uppgiftsnummer",
              "13–22",
              "20 st",
              "Mellan XYZ (1–12) och NOG (23–28)"
            ],
            [
              "Svarsalternativ",
              "4 (A–D)",
              "4 (A–D)",
              "Endast ett rätt alternativ per uppgift"
            ],
            [
              "Rekommenderad tid",
              "10 min",
              "20 min",
              "60 sekunder per uppgift"
            ],
            [
              "Hela provhäftet",
              "40 uppgifter",
              "55 min per pass",
              "XYZ + KVA + NOG + DTK i samma häfte"
            ],
            [
              "Poängsättning",
              "Inga minuspoäng",
              "0–20 råpoäng",
              "Rätt ger 1 p; fel eller tomt ger 0 p"
            ],
            [
              "Ren slumpgissning",
              "25 %",
              "Ca 5 rätt av 20",
              "1 av 4 chans på varje uppgift"
            ]
          ]
        },
        {
          "type": "h3",
          "text": "De fyra fasta svarsalternativen"
        },
        {
          "type": "table",
          "headers": [
            "Alternativ",
            "Kort text i provhäftet",
            "Officiell förklaring (studera.nu)"
          ],
          "rows": [
            [
              "**A**",
              "I är större än II.",
              "Kvantitet I är större än kvantitet II."
            ],
            [
              "**B**",
              "II är större än I.",
              "Kvantitet II är större än kvantitet I."
            ],
            [
              "**C**",
              "I är lika med II.",
              "De två kvantiteterna är lika stora."
            ],
            [
              "**D**",
              "informationen är otillräcklig.",
              "Förhållandet mellan de två kvantiteterna kan inte entydigt bestämmas utifrån den givna informationen."
            ]
          ]
        },
        {
          "type": "callout",
          "title": "Svarshäftet, kladdpapper och tillåtna hjälpmedel",
          "text": "Du får **inte minuspoäng** om du svarar fel, och du får använda provhäftet som kladdpapper – men alla svar måste vara ifyllda i **svarshäftet** innan provtiden är slut. Enligt studera.nu (uppdaterat 8 september 2026) är de tillåtna hjälpmedlen **blyertspenna, suddgummi, rak linjal** (med markeringar för tum, cm och mm), **överstrykningspenna (neonpenna)** och enkla öronproppar från apotek. Miniräknare finns inte med bland tillåtna hjälpmedel – kontrollera alltid din kallelse och studera.nu för aktuella provregler."
        }
      ]
    },
    {
      "heading": "60-sekundersrutin för 10 minuter",
      "blocks": [
        {
          "type": "p",
          "text": "Med en rekommenderad provtid på **10 minuter för 10 uppgifter** har du i snitt **60 sekunder per fråga**. Hemligheten i KVA är att komma ihåg vad som faktiskt efterfrågas: du behöver inte alltid veta exakt vad I och II är lika med – bara vilken relation som gäller mellan dem."
        },
        {
          "type": "ol",
          "items": [
            "**Läs inledningen noga först:** Ringa in villkor som `positiva heltal`, `x är större än 1` eller andra begränsningar. De avgör vilka värden du ens får testa.",
            "**Jämför innan du räknar ut allt:** Förenkla uttrycken sida vid sida. Stryk lika termer från både I och II eller skriv om dem med samma faktorer så att jämförelsen blir direkt synlig.",
            "**Testa smarta värden vid bokstäver:** När inledningen inte låser fast ett enda värde, pröva olika typer av tillåtna tal (till exempel ett stort positivt tal, `1`, ett tal mellan `0` och `1`, `0` eller ett negativt tal). Får du två olika utfall mellan I och II är svaret direkt **D**.",
            "**Pausa vid stopp och håll radordning:** Fastnar du i mer än ungefär en minut – ringa in uppgiften i häftet, dubbelkolla direkt att nästa svar hamnar på rätt frågenummer i svarshäftet och gå vidare."
          ]
        },
        {
          "type": "example",
          "title": "Officiellt exempel från studera.nu (anvisningar)",
          "text": "`x` och `y` är positiva heltal. `xy = 42` och `x² + y² = 85`. **Kvantitet I:** `x`. **Kvantitet II:** `y`. Lösning: Antingen är `x = 6` och `y = 7` eller så är `x = 7` och `y = 6`. Det går alltså inte att entydigt bestämma om `x` eller `y` är störst. Rätt svar är **D**.",
          "sub": "Kontrollera själv: `6 × 7 = 42` och `6² + 7² = 36 + 49 = 85`. Symmetri mellan två obekanta leder ofta till D."
        }
      ]
    },
    {
      "heading": "Fem snabba jämförelsemetoder med riktiga exempel",
      "blocks": [
        {
          "type": "h3",
          "text": "1. Omstrukturera och jämför faktorer utan att räkna ut allt"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2018-10-21, Provpass 2, uppgift 20)",
          "text": "**Kvantitet I:** `21 % av 2 482`. **Kvantitet II:** `42 % av 1 241`. Lägg märke till att `2 482 = 2 × 1 241` och `42 % = 2 × 21 %`. I kvantitet II tar du alltså dubbelt så stor procent av hälften så stort tal, vilket ger exakt samma värde (`521,22`). Rätt svar är **C**.",
          "sub": "Utan miniräknare sparar den här typen av faktorjämförelse massor av sekunder och minskar risken för räknefel."
        },
        {
          "type": "h3",
          "text": "2. Kontrollera tecken och talområde"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2018-10-21, Provpass 2, uppgift 13)",
          "text": "`x` är större än `1`. **Kvantitet I:** `x⁵`. **Kvantitet II:** `x⁴`. Eftersom `x` är större än `1` är `x⁴` positivt, och att multiplicera ett positivt tal med något som är större än `1` gör det större (`x⁵ = x × x⁴`). Rätt svar är **A**.",
          "sub": "Hade `x` i stället legat mellan `0` och `1` hade resultatet vänt: för `x = 0,5` blir `0,5⁵ = 0,03125` mindre än `0,5⁴ = 0,0625`."
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2018-04-14, Provpass 1, uppgift 18)",
          "text": "**Kvantitet I:** Resultatet då ett negativt tal subtraheras från noll. **Kvantitet II:** Resultatet då ett positivt tal subtraheras från noll. Att subtrahera ett negativt tal från noll ger ett positivt tal (`0 − (−5) = 5`), medan att subtrahera ett positivt tal från noll ger ett negativt tal (`0 − 5 = −5`). Rätt svar är **A**.",
          "sub": "Du behöver inga exakta tal här – det räcker att jämföra tecknet: positivt är alltid större än negativt."
        },
        {
          "type": "h3",
          "text": "3. Lös ekvationen steg för steg och lita på minustecknet"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2015-10-24, Provpass 3, uppgift 22)",
          "text": "`35 % av x` är lika med `55 % av (x + 10)`. **Kvantitet I:** `x`. **Kvantitet II:** `0`. Ställ upp ekvationen: `0,35x = 0,55x + 5,5`, vilket ger `−0,20x = 5,5` och `x = −27,5`. Eftersom `−27,5` är mindre än `0` är kvantitet II störst. Rätt svar är **B**.",
          "sub": "Snabbkontroll: `0,35 × (−27,5) = −9,625` och `0,55 × (−17,5) = −9,625`."
        },
        {
          "type": "h3",
          "text": "4. Var noga med antal ytor och gynnsamma utfall"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2015-10-24, Provpass 3, uppgift 19)",
          "text": "**Kvantitet I:** Den sammanlagda arean av sidoytorna på en kub med volymen `125 cm³`. **Kvantitet II:** `125 cm²`. Volymen `s³ = 125` ger sidlängden `s = 5 cm`. Varje sidoyta har arean `5 × 5 = 25 cm²`, och en kub har **sex** sidoytor: `6 × 25 = 150 cm²`. Eftersom `150 cm²` är större än `125 cm²` är rätt svar **A**.",
          "sub": "En vanlig fälla är att blanda ihop volymen i cm³ med begränsningsarean i cm² eller att räkna fel på antalet ytor."
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2015-10-24, Provpass 3, uppgift 16)",
          "text": "På planeten Zeta går det `400` dagar på ett år, varje månad har `40` dagar och varje vecka har `5` dagar. **Kvantitet I:** Sannolikheten att en slumpmässigt vald dag ligger i årets första månad. **Kvantitet II:** Sannolikheten att en slumpmässigt vald dag är den första dagen i någon av årets veckor. Kvantitet I är `40 / 400 = 1/10` (`10 %`). Det går `400 / 5 = 80` veckor på året, så kvantitet II är `80 / 400 = 1/5` (`20 %`). Rätt svar är **B**.",
          "sub": "Uttryck båda sannolikheterna med samma nämnare (`400`) – då syns jämförelsen direkt."
        },
        {
          "type": "h3",
          "text": "5. Pröva vad informationen faktiskt låser fast"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2015-10-24, Provpass 3, uppgift 14)",
          "text": "En klass består av `30` elever. Medellängden ändras inte om Anna och Bosse lämnar klassen och Christina och Daniel tillkommer. **Kvantitet I:** Annas längd. **Kvantitet II:** Christinas längd. Oförändrat antal och oförändrad medellängd betyder bara att `Anna + Bosse = Christina + Daniel`. Vi kan exempelvis ha `170 + 170 = 160 + 180` (Anna längst) eller `160 + 180 = 170 + 170` (Christina längst). Rätt svar är **D**.",
          "sub": "Låt dig inte luras av vardagliga namnpar: lika summa för två par säger inget om enskilda personer."
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2018-04-14, Provpass 1, uppgift 21)",
          "text": "`m` och `n` är två på varandra följande heltal sådana att även `m − 1` och `n + 1` är två på varandra följande heltal. **Kvantitet I:** `m`. **Kvantitet II:** `n`. Testa de två möjliga fallen: om `n = m + 1` blir talen `m − 1` och `m + 2` (skillnad `3`, inte på varandra följande). Om `m = n + 1` blir talen `n` och `n + 1` (skillnad `1`, på varandra följande!). Alltså måste `m` vara större än `n`. Rätt svar är **A**.",
          "sub": "När antalet fall är litet (här bara två ordningar) går det snabbast att testa alla möjligheter direkt."
        }
      ]
    },
    {
      "heading": "Officiella konventioner att ha koll på",
      "blocks": [
        {
          "type": "p",
          "text": "I de officiella anvisningarna för den kvantitativa delen på **studera.nu** finns fasta spelregler som gäller XYZ, KVA och NOG. Kan du dem slipper du gissa hur text, symboler och figurer ska tolkas:"
        },
        {
          "type": "table",
          "headers": [
            "Område",
            "Officiell regel (studera.nu)",
            "Varför det spelar roll i KVA"
          ],
          "rows": [
            [
              "**Koordinatsystem**",
              "Axlarna är ritade i en och samma skala.",
              "Lutningar och proportioner i utritade koordinatsystem stämmer i båda led."
            ],
            [
              "**Slumpmässigt val**",
              "Alla objekt har samma sannolikhet att bli valda.",
              "Du räknar alltid gynnsamma utfall delat med totala antalet utfall."
            ],
            [
              "**Totalt antal**",
              "Anges antalet objekt avses det totala antalet.",
              "Står det `10` bollar och `3` röda är de övriga `7` inte röda."
            ],
            [
              "**Vinklar och sträckor**",
              "Vinklar anges i grader; `AB` avser både sträckan och dess längd.",
              "`AB = CD` betyder att sträckan CD är lika lång som sträckan AB."
            ],
            [
              "**Godtyckliga figurer**",
              "Illustrationer antas vara godtyckligt ritade, men givna värden och beteckningar stämmer.",
              "Det framgår inte av bilden om en sida eller vinkel är större än en annan – använd inte ögonmått."
            ],
            [
              "**Linjer och ordning**",
              "En kurva som ser rät ut är en linje (annars inte); punkter ligger i visad ordning och på visad sida om en utritad linje.",
              "Du kan lita på ordningsföljden mellan punkter, men inte på omarkerade längder eller vinklar."
            ],
            [
              "**Kvadratrot**",
              "`√x` avser den positiva kvadratroten.",
              "Exempelvis är `√4 = 2`, inte `−2`."
            ]
          ]
        }
      ]
    },
    {
      "heading": "Aktiv uteslutning och vanliga fällor i KVA",
      "blocks": [
        {
          "type": "p",
          "text": "KVA har en unik genväg för uteslutning: **ett enda giltigt testfall stryker direkt två svarsalternativ**. Om du bara hinner räkna ut ett enda tillåtet exempel hamnar du alltså direkt på 50/50:"
        },
        {
          "type": "table",
          "headers": [
            "Resultat av ett giltigt testfall",
            "Alternativ som ryker direkt",
            "Kvarvarande val"
          ],
          "rows": [
            [
              "I är större än II",
              "B och C",
              "**A** eller **D**"
            ],
            [
              "II är större än I",
              "A och C",
              "**B** eller **D**"
            ],
            [
              "I är lika med II",
              "A och B",
              "**C** eller **D**"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Får du fram två olika resultat i två giltiga testfall (till exempel både `I är större än II` och `I är lika med II`) är svaret utan tvekan **D** – du behöver inte testa fler tal. Ju fler alternativ du stryker, desto starkare blir dina odds:"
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
          "text": "Anta att du är osäker på **6 KVA-frågor** (A–D). Blind slumpgissning ger i genomsnitt `6 × 0,25 = 1,5 rätt`. Om du hinner utesluta ett alternativ per fråga (3 kvar) ökar snittet till `6 × 1/3 = 2 rätt`. Om du testar ett tillåtet tal per fråga och därmed stryker två alternativ (2 kvar) landar snittet på `6 × 0,50 = 3 rätt`.",
          "sub": "Öva på att stryka alternativ med ×-knappen i Öva & provpass så att du snabbt ringar in rätt par (till exempel A eller D)."
        },
        {
          "type": "h3",
          "text": "Fem klassiska fällor i KVA"
        },
        {
          "type": "ul",
          "items": [
            "**Att bara testa snälla positiva heltal:** Om det inte står `positiva heltal` kan `0`, negativa tal eller tal mellan `0` och `1` vända resultatet helt.",
            "**Att glömma vad D egentligen betyder:** D innebär inte att uppgiften är olöslig, utan att det finns flera giltiga fall som ger olika relation mellan I och II – som i exemplet med `Anna` och `Christina` eller `xy = 42` och `x² + y² = 85`.",
            "**Att gå på ögonmått i en figur:** Om det inte uttryckligen står att en triangel är rätvinklig eller att två sidor är lika långa får du inte anta det utifrån ritningen.",
            "**Att förkorta med noll eller ett negativt tal:** När du förenklar en jämförelse genom att multiplicera eller dividera båda sidor måste du veta om faktorn är positiv, negativ eller noll – ett negativt tal vänder olikheten.",
            "**Att räkna ut hela uttrycket i onödan:** Tidsbrist uppstår ofta när man multiplicerar stora tal för hand i stället för att jämföra faktorer som i `21 % av 2 482` mot `42 % av 1 241`."
          ]
        }
      ]
    },
    {
      "heading": "Träna KVA långsiktigt och snabb checklista",
      "blocks": [
        {
          "type": "p",
          "text": "KVA är ett av de delprov där rätt tankesätt ger snabbast utväxling, eftersom du kan spara mycket räknetid med vassa jämförelser och bra testtal:"
        },
        {
          "type": "ul",
          "items": [
            "**Träna huvudräkning utan miniräknare:** Öva regelbundet i `Formler & räkning` på bråk, procent, potenser och förkortning tills jämförelserna sitter direkt.",
            "**Kör riktiga provpass på tid:** Hämta tidigare kvantitativa prov och facit gratis från `studera.nu` och lös uppgift 13–22 på `10 minuter` för att öva tempot.",
            "**Analysera orsaken till varje felsvar:** Markera om felet berodde på att du missade **D** (för få testtal), missade ett villkor i inledningen, litade på en figur, slarvade med tecken eller fick tidsbrist.",
            "**Använd appens flikar tillsammans:** Läs metoden här i `Plugga`, kör riktade pass i `Öva & provpass`, följ din utveckling i `Resultatlogg` och planera in återkommande kvantpass i `Studieplan`."
          ]
        },
        {
          "type": "callout",
          "title": "Därför spelar varje säker KVA-poäng roll",
          "text": "Enligt studera.nu (uppdaterat 21 april 2026) normeras den kvantitativa delen (XYZ, KVA, NOG och DTK) och den verbala delen var för sig till en normerad poäng mellan **0,00 och 2,00**. Medelvärdet av de två delarna med två decimaler (i steg om `0,05`) blir ditt högskoleprovsresultat, som är giltigt i **åtta år** – och det är alltid ditt bästa giltiga resultat som används vid urvalet."
        },
        {
          "type": "h3",
          "text": "Snabb checklista för KVA"
        },
        {
          "type": "ul",
          "items": [
            "**Riktid 10 minuter:** Uppgift 13–22 (10 frågor), i genomsnitt 60 sekunder per fråga.",
            "**Läs villkoren först:** Kolla om talen är heltal, positiva, negativa eller obegränsade.",
            "**Jämför hellre än räkna klart:** Förenkla lika termer och faktorer sida vid sida innan du räknar ut talvärden.",
            "**Testa ett tal – stryk två alternativ:** Ett giltigt fall stryker alltid två förslag; två olika utfall ger direkt **D**.",
            "**Håll ordning på raderna och lämna inga blanka svar:** Kontrollera frågenumret i svarshäftet om du hoppar över en fråga, och fyll i ett svar för alla 10 innan passet tar slut."
          ]
        }
      ]
    }
  ]
});
