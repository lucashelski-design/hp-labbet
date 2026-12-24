/* HP-Labbet – Pluggsektion: Matematisk problemlösning (XYZ) */
/* Lägg den här filen som plugg/xyz.js i repot. */
window.HP_PLUGG = window.HP_PLUGG || [];
window.HP_PLUGG.push({
  "id": "xyz",
  "group": "Kvantitativ del",
  "code": "XYZ",
  "title": "Matematisk problemlösning",
  "summary": "Hur delprovet XYZ är upplagt, hur du disponerar 12 minuter per pass, använder provets officiella konventioner och löser uppgifter snabbare utan miniräknare.",
  "readTime": "6 min",
  "practiceSec": "XYZ",
  "sections": [
    {
      "heading": "Hur delprovet XYZ fungerar",
      "blocks": [
        {
          "type": "p",
          "text": "I **XYZ** (Matematisk problemlösning) prövas din förmåga att lösa matematiska problem inom **aritmetik, algebra, geometri, funktionslära och statistik**. Varje uppgift har **fyra svarsalternativ (A–D)**, varav endast ett är rätt. I ett kvantitativt provhäfte ligger XYZ först, som **uppgift 1–12**."
        },
        {
          "type": "p",
          "text": "Ett kvantitativt provhäfte innehåller totalt 40 uppgifter på **55 minuter**, uppdelade på XYZ (1–12), KVA (13–22), NOG (23–28) och DTK (29–40). Högskoleprovet har två räknade kvantitativa pass och två räknade verbala pass (totalt 160 uppgifter), vilket ger **24 räknade XYZ-uppgifter**."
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
              "12",
              "24",
              "Två räknade kvantitativa pass av fyra"
            ],
            [
              "Uppgiftsnummer",
              "1–12",
              "24 st",
              "Först i det kvantitativa provhäftet"
            ],
            [
              "Svarsalternativ",
              "4 (A–D)",
              "4 (A–D)",
              "Endast ett rätt svar per uppgift"
            ],
            [
              "Rekommenderad tid",
              "12 min",
              "24 min",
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
              "0–24 råpoäng",
              "Fyll alltid i ett svar för varje uppgift"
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
          "title": "Regler på provdagen och tillåtna hjälpmedel",
          "text": "Du får **inga minuspoäng** för fel svar och får använda provhäftet som kladdpapper – men alla svar måste vara ifyllda i **svarshäftet** innan provtiden är slut. Enligt studera.nu omfattar tillåtna hjälpmedel **blyertspenna, suddgummi, rak linjal** (med markeringar för tum, cm och mm), **överstrykningspenna (neonpenna)** och enkla öronproppar från apotek. Mobiltelefon, hörlurar, smarta/digitala klockor och andra hjälpmedel som kan lagra eller ta emot information är förbjudna vid skrivplatsen – och miniräknare finns inte med bland tillåtna hjälpmedel."
        }
      ]
    },
    {
      "heading": "60-sekundersrutin för 12 minuter",
      "blocks": [
        {
          "type": "p",
          "text": "Med en rekommenderad provtid på **12 minuter för 12 uppgifter** har du i snitt **1 minut per fråga**. Eftersom varje uppgift är värd exakt 1 poäng lönar det sig att riva av de snabba uppgifterna först och inte fastna på en enda svår beräkning:"
        },
        {
          "type": "ol",
          "items": [
            "**Läs frågan och kika på alternativen först:** Svarsalternativen A–D visar direkt om svaret ska vara ett exakt tal, ett förenklat algebraiskt uttryck, ett bråk eller en avrundad storleksordning.",
            "**Välj snabbaste lösningsväg:** Fråga dig om det går fortare att förenkla uttrycket, ställa upp en kort ekvation, sätta in ett enkelt testtal eller uppskatta och utesluta.",
            "**Skriv kort och tydligt i provhäftet:** Kladda prydligt i marginalen så att du inte tappar minustecken, parenteser eller enheter.",
            "**Pausa vid stopp och håll radordning:** Om du inte kommer vidare efter ungefär en minut – ringa in uppgiften, dubbelkolla direkt att nästa svar hamnar på rätt rad i svarshäftet och gå vidare till nästa fråga. Återvänd i slutet om tid finns kvar."
          ]
        },
        {
          "type": "callout",
          "title": "Förenkla innan du multiplicerar",
          "text": "Utan miniräknare är förkortning din bästa tidsbesparare. I stället för att först räkna ut `18 × 25 = 450` och sedan dividera med 15, förkorta direkt: `(18 × 25) / 15 = (6 × 25) / 5 = 6 × 5 = 30`. Mindre tal ger både högre fart och färre slarvfel."
        }
      ]
    },
    {
      "heading": "Officiella konventioner i den kvantitativa delen",
      "blocks": [
        {
          "type": "p",
          "text": "I de officiella anvisningarna för den kvantitativa delen på **studera.nu** finns fasta spelregler som gäller för XYZ, KVA och NOG. Kan du dem slipper du gissa hur text, symboler och figurer ska tolkas:"
        },
        {
          "type": "table",
          "headers": [
            "Område",
            "Officiell regel (studera.nu)",
            "Vad det betyder i praktiken"
          ],
          "rows": [
            [
              "**Totalt antal**",
              "Anges antalet objekt avses det totala antalet.",
              "Står det 10 bollar i en låda och 3 är röda så är de övriga 7 inte röda."
            ],
            [
              "**Geometriska storheter**",
              "Sidlängd, radie, area, volym och vinkel är större än noll.",
              "Du behöver inte testa negativa sidlängder eller arean 0."
            ],
            [
              "**Vinklar och sträckor**",
              "Vinklar anges i grader; `AB` avser både sträckan och dess längd.",
              "`AB = CD` betyder att sträckan CD är lika lång som sträckan AB."
            ],
            [
              "**Figurer i skala**",
              "Illustrationer antas vara godtyckligt ritade, men givna värden och beteckningar stämmer.",
              "Lita aldrig på ögonmått eller linjalmätning för att avgöra vilken sida eller vinkel som är störst. En kurva som inte ser rät ut är inte en linje."
            ],
            [
              "**Ordning i figurer**",
              "Punkter på en linje eller kurva ligger i visad ordning och på visad sida om en utritad linje.",
              "Du kan lita på ordningsföljden mellan utritade punkter, men inte på exakta proportioner."
            ],
            [
              "**Kvadratrot**",
              "`√x` avser den positiva kvadratroten.",
              "Exempelvis är `√4 = 2`, inte −2."
            ],
            [
              "**Delbarhet**",
              "Med jämnt delbart avses delbart.",
              "Divisionen ska gå jämnt ut utan rest."
            ]
          ]
        }
      ]
    },
    {
      "heading": "Fyra smarta lösningsstrategier med exempel",
      "blocks": [
        {
          "type": "h3",
          "text": "1. Samla lika termer systematiskt"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2016-04-09, Provpass 5, uppgift 4)",
          "text": "De fyra uttrycken är `4a + 3b + 2c + d`, `−5b + 4c + 3d + 2a`, `−6c + 5d + 4a + 3b` och `−7d − 6a + 5b + 4c`. Frågan gäller **hälften av summan**. Summera en variabel i taget: `a` ger `4 + 2 + 4 − 6 = 4`, `b` ger `3 − 5 + 3 + 5 = 6`, `c` ger `2 + 4 − 6 + 4 = 4` och `d` ger `1 + 3 + 5 − 7 = 2`. Summan blir `4a + 6b + 4c + 2d`, och hälften blir **`2a + 3b + 2c + d` (alternativ D)**.",
          "sub": "Tricket är att inte skriva om hela raden fyra gånger – räkna bara koefficienterna per bokstav och glöm inte sista steget (”hälften”)."
        },
        {
          "type": "h3",
          "text": "2. Kontrollera gränsfall och +1-effekter"
        },
        {
          "type": "example",
          "title": "Tidigare prov (studera.nu, HP 2016-04-09, Provpass 5, uppgift 9)",
          "text": "En rektangulär kaka skärs tvärs över hela kakan **8 gånger på längden** och **5 gånger på bredden**. Hur många kakbitar blir det? (A 13 · B 40 · C 45 · D 54). Testa först med ett litet fall: **1 snitt** ger 2 bitar, alltså antal snitt plus 1. Därför ger 8 snitt `9` remsor och 5 snitt `6` rader, vilket totalt blir `9 × 6 = 54` bitar (**alternativ D**).",
          "sub": "Se hur lockalternativen är byggda: 13 är `8 + 5`, 40 är `8 × 5` och 45 är `9 × 5`."
        },
        {
          "type": "h3",
          "text": "3. Pröva med enkla tal och uteslut"
        },
        {
          "type": "example",
          "title": "Officiellt exempel från studera.nu: vinklar och allmängiltighet",
          "text": "Linjerna L1 och L2 skär varandra så att vinkeln `x ≠ 90°`. Vilket svarsalternativ är **med säkerhet korrekt**? A `x + z = 90°` · B `2x + y − z = 180°` · C `y − x = 90°` · D `2w + z − x = 180°`. Enligt studera.nu:s egen lösning stämmer A och C bara för vissa värden på `x`, och D stämmer aldrig eftersom `x ≠ 90°`. Kvar blir **B** som rätt svar.",
          "sub": "När en fråga ber om vad som ”med säkerhet” gäller, räcker det att hitta ett enda motexempel för att stryka ett alternativ."
        },
        {
          "type": "h3",
          "text": "4. Översätt text till bråk eller förändringsfaktor"
        },
        {
          "type": "p",
          "text": "Många XYZ-uppgifter kombinerar vardagstext med bokstavsuttryck. I till exempel **HP 2026-10-18, Provpass 1** förekommer en låda med endast `x` röda, `y` svarta och `z` vita kulor, där man ska ange sannolikheten att en slumpmässigt vald kula är svart eller vit – vilket ger kvoten `(y + z) / (x + y + z)` (gynnsamma utfall delat med totala antalet kulor). Vid procentförändringar i flera steg är **förändringsfaktor** snabbast: en ökning med 20 % följd av en minskning med 20 % ger `1,2 × 0,8 = 0,96`, alltså **−4 %** och inte 0 %."
        }
      ]
    },
    {
      "heading": "Aktiv uteslutning och vanliga fällor",
      "blocks": [
        {
          "type": "p",
          "text": "Kan du inte räkna fram svaret direkt, börja med att **uppskatta storleksordningen** och stryk alternativ som ligger helt fel. På exempelvis `49 × 19` visar överslaget `50 × 20 = 1 000` att svaret måste ligga strax under tusen (exakt: `49 × 20 − 49 = 980 − 49 = 931`). Varje bortstruket alternativ höjer dina odds direkt:"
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
          "text": "Anta att du behöver gissa på **8 XYZ-frågor** (A–D). Blind gissning ger i genomsnitt `8 × 0,25 = 2 rätt`. Om du stryker ett felaktigt alternativ per fråga (3 kvar) ökar snittet till `8 × 1/3 ≈ 2,7 rätt`. Stryker du två orimliga alternativ per fråga (2 kvar) ger det i snitt `8 × 0,50 = 4 rätt`.",
          "sub": "Öva på att stryka alternativ med ×-knappen i Öva & provpass så att du snabbt sållar bort orimliga svar."
        },
        {
          "type": "h3",
          "text": "Fem vanliga fällor i XYZ"
        },
        {
          "type": "ul",
          "items": [
            "**Att glömma sista steget i frågan:** Precis som i uppgift 4 ovan (”hälften av summan”) händer det lätt att man stannar vid delsvaret. Läs om sista meningen innan du kryssar i svarsalternativet.",
            "**Tecken- och parentesslarv:** Kontrollera varje minustecken när du flyttar termer eller löser upp parenteser – särskilt när uttrycken står huller om buller som `−7d − 6a + 5b + 4c`.",
            "**Att lita på figurens proportioner:** En rätvinklig eller likbent triangel som inte är markerad som sådan får inte antas vara det. Använd bara givna värden och beteckningar.",
            "**Procent i fel riktning:** Att först lägga på 20 % och sedan dra bort 20 % ger inte startvärdet tillbaka, eftersom procenten räknas på olika baser (`1,2 × 0,8 = 0,96`).",
            "**Staketstolpsfel (+1 / −1):** Vid antal snitt, stolpar, intervall eller dagar – testa alltid med ett litet tal (1 eller 2) innan du multiplicerar."
          ]
        }
      ]
    },
    {
      "heading": "Träna XYZ långsiktigt och snabb checklista",
      "blocks": [
        {
          "type": "p",
          "text": "Säkerhet i XYZ kommer av två saker: att behärska grunderna i de fem ämnesområdena och att kunna räkna smidigt för hand under tidspress. Lägg upp träningen i jämna, korta pass:"
        },
        {
          "type": "ul",
          "items": [
            "**Träna huvudräkning utan miniräknare:** Kör korta pass i `Formler & räkning` med bråk, procent, potenser och förkortning tills grundstegen sitter utan ansträngning.",
            "**Öva på riktiga prov på tid:** Ladda ner tidigare kvantitativa prov och facit gratis från `studera.nu` och lös uppgift 1–12 på 12 minuter för att träna tempokänsla.",
            "**Analysera orsaken till varje felsvar:** Dela upp felen i tidsbrist, slarvfel (tecken/enhet/sista steget), metodlucka eller missad konvention – och träna riktat på den största kategorin.",
            "**Koppla ihop appens flikar:** Läs metoden här i `Plugga`, öva direkt i `Öva & provpass`, logga framstegen i `Resultatlogg` och planera in återkommande kvantpass i `Studieplan`."
          ]
        },
        {
          "type": "h3",
          "text": "Snabb checklista för XYZ"
        },
        {
          "type": "ul",
          "items": [
            "**Riktid 12 minuter:** Uppgift 1–12 (12 frågor), i snitt 60 sekunder per fråga.",
            "**Räkna smart för hand:** Förkorta före multiplikation, pröva enkla tal vid bokstavsuttryck och använd förändringsfaktor vid procent.",
            "**Följ studera.nu:s konventioner:** `√x` är positiv, geometriska mått är större än 0 och figurer behöver inte vara skalenliga.",
            "**Dubbelkolla vad som efterfrågas:** Läs sista meningen en extra gång och se upp för tecken-, enhets- och +1-fel.",
            "**Stryk orimliga svar och lämna inga blanka:** Använd provhäftet som kladdpapper (och ×-knappen i `Öva & provpass`), håll ordning på raderna i svarshäftet och svara på alla 12 innan passet tar slut."
          ]
        }
      ]
    }
  ]
});
