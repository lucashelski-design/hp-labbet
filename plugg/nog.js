/* HP-Labbet – Pluggsektion: Kvantitativa resonemang (NOG) */
/* Lägg den här filen som plugg/nog.js i repot. */
window.HP_PLUGG = window.HP_PLUGG || [];
window.HP_PLUGG.push({
  "id": "nog",
  "group": "Kvantitativ del",
  "code": "NOG",
  "title": "Kvantitativa resonemang",
  "summary": "Hur delprovet NOG är upplagt, hur du disponerar 10 minuter på 6 uppgifter, testar (1) och (2) var för sig och utnyttjar uteslutningslogiken i A–E.",
  "readTime": "6 min",
  "practiceSec": "NOG",
  "sections": [
    {
      "heading": "Hur delprovet NOG fungerar",
      "blocks": [
        {
          "type": "p",
          "text": "I **NOG** (Kvantitativa resonemang) innehåller varje uppgift en fråga markerad med fet stil och ofta viss inledande information, följd av två numrerade påståenden **(1)** och **(2)**. Du ska inte alltid räkna ut själva slutsvaret – i stället ska du avgöra **hur mycket information, utöver den som anges i inledningen, som är tillräcklig för att entydigt besvara frågan**."
        },
        {
          "type": "p",
          "text": "I ett kvantitativt provhäfte ligger NOG som **uppgift 23–28**, efter XYZ (1–12) och KVA (13–22) och före DTK (29–40). Ett kvantitativt häfte har 40 uppgifter och **55 minuters** total provtid. På provdagen ingår fem provpass varav ett är ett utprövningspass som inte räknas (till exempel var Provpass 2 utprövningspass i HP 2025-10-19) och fyra räknade pass på sammanlagt **160 uppgifter**."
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
              "6",
              "12",
              "Uppgift 23–28 i det kvantitativa provhäftet"
            ],
            [
              "Svarsalternativ",
              "5 (A–E)",
              "5 (A–E)",
              "Samma fem fasta alternativ på varje uppgift"
            ],
            [
              "Rekommenderad provtid",
              "10 min",
              "20 min",
              "1 min 40 sek (100 sek) per uppgift"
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
              "0–12 råpoäng",
              "Fyll alltid i ett svar för varje uppgift"
            ],
            [
              "Ren slumpgissning",
              "20 %",
              "Ca 2,4 rätt av 12",
              "1 av 5 chans på varje uppgift"
            ]
          ]
        },
        {
          "type": "h3",
          "text": "De fem fasta svarsalternativen"
        },
        {
          "type": "p",
          "text": "Innan alternativen står alltid inledningen **”Tillräcklig information för lösningen erhålls”**, som ska avslutas med exakt ett av alternativen A–E:"
        },
        {
          "type": "table",
          "headers": [
            "Alternativ",
            "Exakt lydelse i provhäftet",
            "Officiell förklaring"
          ],
          "rows": [
            [
              "**A**",
              "i (1) men ej i (2)",
              "Informationen i (1) är i sig tillräcklig. Informationen i (2) är i sig inte tillräcklig."
            ],
            [
              "**B**",
              "i (2) men ej i (1)",
              "Informationen i (2) är i sig tillräcklig. Informationen i (1) är i sig inte tillräcklig."
            ],
            [
              "**C**",
              "i (1) tillsammans med (2)",
              "För att få tillräcklig information krävs att (1) används tillsammans med (2). Enbart (1) eller enbart (2) ger inte tillräcklig information."
            ],
            [
              "**D**",
              "i (1) och (2) var för sig",
              "(1) och (2) innehåller var för sig tillräckligt mycket information."
            ],
            [
              "**E**",
              "ej genom de båda påståendena",
              "Inte ens (1) tillsammans med (2) ger tillräcklig information."
            ]
          ]
        },
        {
          "type": "callout",
          "title": "Svarshäftet, kladdpapper och tillåtna hjälpmedel",
          "text": "Du får **inte minuspoäng** om du svarar fel, och du får använda provhäftet som kladdpapper – men alla svar måste föras in i **svarshäftet** inom provtiden. Enligt studera.nu (uppdaterat 8 september 2026) omfattar tillåtna hjälpmedel **blyertspenna, suddgummi, rak linjal** (med markeringar för tum, cm och mm), **överstrykningspenna (neonpenna)** samt **enkla öronproppar från apotek** (du kan behöva visa dem för provledaren). Smarta eller digitala klockor, hörlurar, mobiltelefon och andra hjälpmedel som kan lagra eller ta emot information är förbjudna vid skrivplatsen – och miniräknare finns inte med bland tillåtna hjälpmedel. Kontrollera alltid din kallelse och studera.nu för aktuella provregler."
        }
      ]
    },
    {
      "heading": "Arbetsgång för 10 minuter (1 min 40 sek per fråga)",
      "blocks": [
        {
          "type": "p",
          "text": "I NOG är tempot generösare per fråga än i XYZ och KVA – du har i genomsnitt **100 sekunder per uppgift**. Det är ändå lätt att fastna om man råkar blanda ihop påstående (1) och (2). Följ därför alltid samma fasta ordning:"
        },
        {
          "type": "ol",
          "items": [
            "**Läs inledningen och frågan i fet stil först:** Skriv upp alla villkor och vad som faktiskt efterfrågas. Står det ”Hur många…?”, ”Efter hur lång tid…?” eller ett ja/nej-påstående som ”Är … ett jämnt tal?”? Kom ihåg: du behöver ett **entydigt** svar.",
            "**Testa (1) helt för sig:** Låtsas att (2) inte finns. Avgör om inledningen + (1) ger exakt ett möjligt svar. Stryk direkt de alternativ som faller bort i häftet (A/D om (1) räcker; B/C/E om (1) inte räcker).",
            "**Glöm (1) och testa (2) helt för sig:** Det här är det viktigaste steget. Dra inte med dig fakta från (1) när du prövar (2)! Avgör om inledningen + (2) ensamt ger ett entydigt svar.",
            "**Kombinera (1) och (2) bara om inget räckte ensamt:** Behöver du kombinera dem hamnar du på **C** (om kombinationen ger ett entydigt svar) eller **E** (om flera utfall fortfarande är möjliga). Pausa efter ungefär en och en halv minut om det kör ihop sig, ringa in uppgiften, dubbelkolla att nästa svar hamnar på rätt frågenummer i svarshäftet och gå vidare."
          ]
        },
        {
          "type": "callout",
          "title": "Sluta räkna så fort du vet att svaret är entydigt",
          "text": "Om du till exempel får fram en ekvation med **en obekant** (och inget delas med noll eller tappar tecken) behöver du sällan räkna ut det exakta decimaltalet – det räcker att veta att lösningen är unik. För ja/nej-frågor gäller samma princip: ett entydigt **nej** är precis lika tillräckligt som ett entydigt **ja**!"
        }
      ]
    },
    {
      "heading": "Fem riktiga exempel – ett för varje svarsalternativ (A–E)",
      "blocks": [
        {
          "type": "h3",
          "text": "Svar A – endast (1) är tillräckligt"
        },
        {
          "type": "example",
          "title": "Officiellt exempel från studera.nu (anvisningar)",
          "text": "Linn har `125 kr` i tjugokronorssedlar och femkronor. **Hur många femkronor har Linn?** (1) Linn har färre än 5 femkronor. (2) Linn har fler än 4 tjugokronorssedlar. Lösning: Med enbart `20`-lappar och `5`-kronor kan summan `125 kr` bara byggas upp av `6` tjugor + `1` femma (`120 + 5`), `5` tjugor + `5` femmor (`100 + 25`), `4` tjugor + `9` femmor och så vidare nedåt. **(1)** färre än 5 femkronor lämnar bara **1 femkrona** (tillräckligt). **(2)** fler än 4 tjugokronorssedlar lämnar både **5 femkronor** (5 tjugor) och **1 femkrona** (6 tjugor), alltså inte entydigt. Rätt svar är **A**.",
          "sub": "Heltalsvillkor (man kan bara ha hela mynt och sedlar) avgör ofta NOG-uppgifter utan att du behöver några krångliga formler."
        },
        {
          "type": "h3",
          "text": "Svar B – endast (2) är tillräckligt"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2018-04-14, Provpass 4, uppgift 23)",
          "text": "Två löpare springer ett antal varv runt samma motionsslinga. Båda startar samtidigt från samma plats, åt samma håll, med var sin konstant hastighet. **Efter hur lång tid blir den långsammare löparen varvad av den snabbare löparen?** (1) Slingan är `800 m` lång och det tar den långsammare löparen `6 min` att springa ett varv. (2) Efter `9 min` har den långsammare löparen sprungit ett och ett halvt varv (`1 200 m`), och samtidigt har den snabbare sprungit `2 000 m`. Lösning: **(1)** säger inget om den snabbare löparens hastighet (otillräckligt). **(2)** visar att `1,5 varv = 1 200 m`, alltså är ett helt varv `800 m`. Efter exakt `9 min` ligger den snabbare `2 000 − 1 200 = 800 m` före – alltså exakt ett helt varv! Varvningen sker efter `9 min` (tillräckligt). Rätt svar är **B**.",
          "sub": "Notera hur lite huvudräkning som faktiskt behövdes när du ställde upp skillnaden i sträcka direkt i meter och varv."
        },
        {
          "type": "h3",
          "text": "Svar C – (1) och (2) behövs tillsammans"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2018-04-14, Provpass 4, uppgift 24)",
          "text": "I en låda finns fyra sorters spik: nubb, kopparspik, pappspik och dyckert. **Hur många spikar finns det i lådan?** (1) Det finns `24` kopparspikar, vilket är `50 %` mer än antalet dyckertar. (2) Dyckert och kopparspik utgör tillsammans `50 %` av antalet spikar i lådan. Lösning: **(1)** ger `24 = 1,5 × dyckert`, alltså `16` dyckertar och `24 + 16 = 40` spikar av dessa två sorter – men inget om nubb och pappspik (otillräckligt). **(2)** anger bara andelen `50 %`, inte något antal (otillräckligt). **Tillsammans** innebär det att `40` spikar motsvarar `50 %` av hela lådan, vilket entydigt ger `80` spikar. Rätt svar är **C**.",
          "sub": "Kombinera aldrig (1) och (2) förrän du först har bekräftat att varken (1) eller (2) räckte var för sig."
        },
        {
          "type": "h3",
          "text": "Svar D – (1) och (2) räcker var för sig"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2025-10-19, Provpass 1, uppgift 24)",
          "text": "Påse A innehåller dubbelt så många äpplen som påse B. **Hur många äpplen innehåller de båda påsarna tillsammans?** (1) Om man tar bort `10` äpplen från vardera påse så innehåller påse A tre gånger så många äpplen som påse B. (2) Påse A innehåller `20` fler äpplen än påse B. Lösning: Låt påse B ha `b` äpplen och påse A ha `2b`; totalen är `3b`. **(1)** ger `2b − 10 = 3(b − 10)`, alltså `2b − 10 = 3b − 30`, vilket ger `b = 20` och totalt `60` äpplen (tillräckligt). **(2)** ger `2b = b + 20`, vilket också ger `b = 20` och totalt `60` äpplen (tillräckligt). Rätt svar är **D**.",
          "sub": "Glöm inte att testa (2) separat även när (1) var superenkel att lösa – det är den vanligaste orsaken till att tappa en D-fråga."
        },
        {
          "type": "h3",
          "text": "Svar E – inte ens tillsammans räcker det"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2025-10-19, Provpass 1, uppgift 23)",
          "text": "I en julklappssäck finns `25` paket: hårda och mjuka. Varje paket är inslaget i antingen enfärgat eller mönstrat papper. **Hur många hårda paket finns det i säcken?** (1) Det finns `18` paket i mönstrat papper. (2) Av de paket som är inslagna i enfärgat papper är `5` hårda och `2` mjuka. Lösning: **(1)** ger `25 − 18 = 7` enfärgade paket, men inget om hårda kontra mjuka (otillräckligt). **(2)** ger `5 + 2 = 7` enfärgade paket och därmed `18` mönstrade paket, men inget om hur många av de `18` mönstrade som är hårda (otillräckligt). **Tillsammans** ger (1) och (2) exakt samma lucka: vi vet bara att de `18` mönstrade paketen kan ha allt från `0` till `18` hårda paket (totalt `5–23` hårda). Rätt svar är **E**.",
          "sub": "Rita gärna en snabb 2×2-tabell (hårda/mjuka × enfärgat/mönstrat) i provhäftet – då syns direkt vilken ruta som saknar siffra."
        }
      ]
    },
    {
      "heading": "NOG:s unika uteslutningslogik",
      "blocks": [
        {
          "type": "p",
          "text": "Även när ett av de två påståendena ser krångligt ut ger det **enda påstående du hinner lösa** en enorm fördel, eftersom de fem svarsalternativen är logiskt sammankopplade:"
        },
        {
          "type": "table",
          "headers": [
            "Vad du just har avgjort",
            "Alternativ som stryks direkt",
            "Kvarvarande val (odds)"
          ],
          "rows": [
            [
              "(1) är **tillräckligt**",
              "B, C och E",
              "**A** eller **D** (50 %)"
            ],
            [
              "(1) är **inte** tillräckligt",
              "A och D",
              "**B**, **C** eller **E** (ca 33 %)"
            ],
            [
              "(2) är **tillräckligt**",
              "A, C och E",
              "**B** eller **D** (50 %)"
            ],
            [
              "(2) är **inte** tillräckligt",
              "B och D",
              "**A**, **C** eller **E** (ca 33 %)"
            ]
          ]
        },
        {
          "type": "p",
          "text": "Med fem svarsalternativ (**A–E**) klättrar chansen att gissa rätt snabbt för varje bortstruket alternativ:"
        },
        {
          "type": "table",
          "headers": [
            "Uteslutna alternativ",
            "Kvarvarande alternativ",
            "Sannolikhet för rätt (A–E)"
          ],
          "rows": [
            [
              "0 bortstrukna",
              "5 alternativ",
              "20 % (1 av 5)"
            ],
            [
              "1 bortstruket",
              "4 alternativ",
              "25 % (1 av 4)"
            ],
            [
              "2 bortstrukna",
              "3 alternativ",
              "Ca 33 % (1 av 3)"
            ],
            [
              "3 bortstrukna",
              "2 alternativ",
              "50 % (1 av 2)"
            ]
          ]
        },
        {
          "type": "example",
          "title": "Räkneexempel: gissa blint jämfört med att bara klara påstående (1)",
          "text": "Anta att du inte hinner lösa båda påståendena på **6 NOG-frågor** (A–E). Ren slumpgissning ger i genomsnitt `6 × 0,20 = 1,2 rätt`. Om du åtminstone lyckas avgöra **(1)** på alla sex frågor hamnar varje fråga på antingen **B/C/E** (`33 %`) eller **A/D** (`50 %`), vilket i genomsnitt ger mellan `2` och `3 rätt` i stället för `1,2`.",
          "sub": "Öva på att stryka bort de omöjliga bokstäverna direkt med ×-knappen i Öva & provpass så att du aldrig gissar på en redan utesluten bokstav."
        }
      ]
    },
    {
      "heading": "Officiella konventioner och klassiska fällor",
      "blocks": [
        {
          "type": "p",
          "text": "De officiella anvisningarna för den kvantitativa delen på **studera.nu** listar fasta spelregler som gäller XYZ, KVA och NOG. Flera av dem är direkt avgörande för att bedöma om informationen räcker:"
        },
        {
          "type": "table",
          "headers": [
            "Område",
            "Officiell regel (studera.nu)",
            "Varför det spelar roll i NOG"
          ],
          "rows": [
            [
              "**Slumpmässigt val**",
              "Alla objekt har samma sannolikhet att bli utvalda.",
              "Ger exakta sannolikheter utifrån gynnsamma delat med totala utfall."
            ],
            [
              "**Totalt antal**",
              "Anges antalet av ett visst slags objekt avses det totala antalet.",
              "Står det `10` bollar i en låda och `3` röda vet du säkert att de övriga `7` inte är röda."
            ],
            [
              "**Geometriska sträckor**",
              "`AB` avser både sträckan mellan A och B och sträckans längd.",
              "`AB = CD` innebär att sträckorna är lika långa."
            ],
            [
              "**Godtyckliga figurer**",
              "Illustrationer antas vara godtyckligt ritade, men givna värden och beteckningar stämmer.",
              "En okänd vinkel eller längd kan aldrig antas utifrån hur bilden ser ut. En kurva som inte ser rät ut är inte en linje."
            ],
            [
              "**Punktordning**",
              "Punkter på en linje eller kurva ligger i visad ordning och på visad sida om en utritad linje.",
              "Du kan lita på ordningsföljden mellan punkter, men inte på omarkerade proportioner."
            ],
            [
              "**Kvadratrot och helhet**",
              "`√x` avser den positiva kvadratroten; fråga och alternativ utgör en helhet.",
              "`√4 = 2` (inte `−2`). Om en beräkning avser andelar framgår det alltid i frågan eller svarsförslagen."
            ]
          ]
        },
        {
          "type": "h3",
          "text": "Fem vanliga fällor i NOG"
        },
        {
          "type": "ul",
          "items": [
            "**Att smitta (2) med fakta från (1):** När du nyss har läst `(1)` är det lätt att omedvetet ta med sig den siffran in i `(2)` och råka svara **D** eller **B** när svaret egentligen är **C**. Sätt handen över `(1)` eller stryk ett streck mellan dem i häftet.",
            "**Att ge sig efter ett enda ja eller svara A utan att kolla (2):** Om `(1)` räcker måste du fortfarande kontrollera `(2)` för att skilja **A** från **D**.",
            "**Att missa att två olika giltiga svar ger ”otillräckligt”:** Får du till exempel både `1 femkrona` och `5 femkronor` (som i Linn-exemplet under `(2)`) är informationen inte tillräcklig – svaret ska vara **entydigt**.",
            "**Att blanda ihop ”antal” med ”andel”:** Precis som i spikexemplet (`HP 2018-04-14`, Provpass 4, uppgift 24) ger bara procent eller förhållanden sällan ett exakt antal, och bara en delmängd ger sällan totalen.",
            "**Att missa dolda villkor som heltal eller överlappande info:** Kontrollera alltid om antalet måste vara ett positivt heltal (som mynt, sedlar eller paket) – och kontrollera som i julklappssäcken (`HP 2025-10-19`, Provpass 1, uppgift 23) om `(2)` i själva verket bara upprepar en del av `(1)` utan att ge ny information."
          ]
        }
      ]
    },
    {
      "heading": "Träna NOG långsiktigt och snabb checklista",
      "blocks": [
        {
          "type": "p",
          "text": "NOG tränar logisk skärpa lika mycket som matte – uppgifterna spänner från enkla heltals- och ekvationsproblem till logikgåtor (som placering av klossar eller filmer i biosalonger), delbarhet, förhållanden och 2×2-tabeller:"
        },
        {
          "type": "ul",
          "items": [
            "**Öva på riktiga prov på tid:** Hämta tidigare kvantitativa prov och facit gratis från `studera.nu` och lös uppgift 23–28 på `10 minuter` för att träna känslan för när man ska räkna klart och när man redan vet tillräckligt.",
            "**Bygg upp vanan med 2×2-tabell och små ekvationer:** Vid två kategorier (som hårda/mjuka × enfärgat/mönstrat) sparar en liten fyrfältsruta mycket tid och avslöjar direkt vad som saknas.",
            "**Analysera orsaken till varje felsvar:** Skilj på om du blandade ihop `(1)` och `(2)`, glömde kolla `(2)` efter `(1)`, missade ett heltalsvillkor eller missbedömde om `(1) + (2)` gav ny information.",
            "**Koppla ihop appens flikar:** Läs metoden här i `Plugga`, träna utan miniräknare i `Formler & räkning`, kör tidtagna pass i `Öva & provpass`, följ framstegen i `Resultatlogg` och planera jämna pass i `Studieplan`."
          ]
        },
        {
          "type": "h3",
          "text": "Snabb checklista för NOG"
        },
        {
          "type": "ul",
          "items": [
            "**Riktid 10 minuter:** Uppgift 23–28 (6 frågor), i snitt 1 min 40 sek per fråga.",
            "**Testa (1) ensamt först, sedan (2) ensamt:** Ta aldrig med siffror från `(1)` när du prövar `(2)`.",
            "**Stryk bokstäver direkt i häftet:** `(1)` räcker ger **A/D**; `(1)` räcker inte ger **B/C/E**; `(2)` räcker ger **B/D**; `(2)` räcker inte ger **A/C/E**.",
            "**Kombinera bara när inget räckte ensamt:** Ger kombinationen ett entydigt svar är det **C**, annars **E**.",
            "**Lämna aldrig en fråga tom:** Kontrollera att du håller ordning på raderna i svarshäftet och fyll i exakt ett alternativ (A–E) på alla 6 uppgifter."
          ]
        }
      ]
    }
  ]
});
