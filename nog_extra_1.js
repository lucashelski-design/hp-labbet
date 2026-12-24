window.HP_EXTRA_NOG = (window.HP_EXTRA_NOG || []).concat([
  {
    q: "En jacka sänktes först med x procent och höjdes sedan med x procent. Vad var jackans ursprungliga pris?",
    s1: "Priset efter båda ändringarna var 960 kr.",
    s2: "x = 20.",
    ans: 2,
    exp: "(1) ger P·(1 - x/100)·(1 + x/100) = 960, vilket inte räcker utan x. (2) ger bara x, inget kr-pris. Tillsammans: P·(1 - 0,2)·(1 + 0,2) = 0,96P = 960 ⇒ P = 1 000 kr."
  },
  {
    q: "Vad är värdet av (a + b) / c?",
    s1: "a + b = 3c och c ≠ 0.",
    s2: "a = 6 och b = 9.",
    ans: 0,
    exp: "(1) ger direkt (a + b) / c = 3c / c = 3 eftersom c ≠ 0. (2) ger a + b = 15 men säger inget om c."
  },
  {
    q: "I en skål ligger endast röda och blå kulor. Hur stor andel av kulorna är röda?",
    s1: "Det finns 4 fler röda kulor än blå kulor.",
    s2: "Antalet blå kulor är ett udda tal som är större än 1.",
    ans: 4,
    exp: "Med r = b + 4 är andelen röda (b + 4) / (2b + 4). Inte ens med (2) blir värdet entydigt: b = 3 ger 7/10, medan b = 5 ger 9/14."
  },
  {
    q: "Två positiva tal x och y uppfyller att x + y = 24. Vad är värdet av x?",
    s1: "x och y är båda större än 8.",
    s2: "x är 50 procent större än y.",
    ans: 1,
    exp: "(1) tillåter många par, t.ex. (10, 14) och (11, 13). (2) ger x = 1,5y; tillsammans med x + y = 24 fås 2,5y = 24 ⇒ y = 9,6 och x = 14,4."
  },
  {
    q: "En vara kostade 800 kr i januari. Hur många procent höjdes priset från januari till februari?",
    s1: "Priset i februari var 120 kr högre än priset i januari.",
    s2: "Priset i februari var 920 kr.",
    ans: 3,
    exp: "(1) ger 120 / 800 = 0,15 = 15 %. (2) ger ökningen 920 - 800 = 120 kr, alltså också 120 / 800 = 15 %. Båda räcker var för sig."
  },
  {
    q: "Vad är värdet av 3x - 6y?",
    s1: "x - 2y = 7.",
    s2: "2x = 4y + 14.",
    ans: 3,
    exp: "(1) multiplicerat med 3 ger 3x - 6y = 21. (2) kan skrivas om till 2x - 4y = 14 ⇒ x - 2y = 7 ⇒ 3x - 6y = 21. Båda räcker var för sig."
  },
  {
    q: "Vad är värdet av x?",
    s1: "2x + 3y = 19.",
    s2: "x - y = 2.",
    ans: 2,
    exp: "Varje ekvation har två obekanta och räcker inte ensam. Tillsammans ger x = y + 2 insatt i (1): 2(y + 2) + 3y = 19 ⇒ 5y = 15 ⇒ y = 3 och x = 5."
  },
  {
    q: "Vad är värdet av a?",
    s1: "a + b = 10.",
    s2: "2a + 6 = 4a - 10.",
    ans: 1,
    exp: "(1) innehåller b som är okänt. (2) ger 16 = 2a ⇒ a = 8 entydigt."
  },
  {
    q: "Vad är värdet av x?",
    s1: "3x + 6y = 12.",
    s2: "5x + 10y = 20.",
    ans: 4,
    exp: "Båda ekvationerna förenklas till samma samband x + 2y = 4. Inte ens tillsammans ger de ett entydigt värde på x (t.ex. x = 4, y = 0 eller x = 2, y = 1)."
  },
  {
    q: "Vad är värdet av x² - y²?",
    s1: "x + y = 9 och x - y = 4.",
    s2: "x = 6,5.",
    ans: 0,
    exp: "(1) ger via konjugatregeln x² - y² = (x + y)(x - y) = 9·4 = 36. (2) säger inget om y."
  },
  {
    q: "Vad är värdet av det reella talet x?",
    s1: "x² = 25.",
    s2: "x³ = 125.",
    ans: 1,
    exp: "(1) ger två lösningar: x = 5 eller x = -5. (2) ger bland reella tal den entydiga lösningen x = 5."
  },
  {
    q: "Vad är värdet av det reella talet x?",
    s1: "|x - 3| = 4.",
    s2: "|x| > 0.",
    ans: 4,
    exp: "(1) ger x = 7 eller x = -1. Båda dessa tal uppfyller |x| > 0 i (2), så inte ens tillsammans kan x avgöras."
  },
  {
    q: "Vad är värdet av 2^a · 4^b?",
    s1: "a + 2b = 5.",
    s2: "a = 3.",
    ans: 0,
    exp: "Eftersom 4^b = 2^(2b) är uttrycket lika med 2^(a + 2b). (1) ger 2^5 = 32 entydigt. (2) säger inget om b."
  },
  {
    q: "Vad är värdet av det positiva talet x?",
    s1: "x² - 9 = 0.",
    s2: "(x - 3)² = 0.",
    ans: 3,
    exp: "(1) ger x = ±3, och eftersom x är positivt måste x = 3. (2) ger direkt x - 3 = 0 ⇒ x = 3. Båda räcker var för sig."
  },
  {
    q: "Vad är värdet av a² + b²?",
    s1: "a + b = 8.",
    s2: "ab = 12.",
    ans: 2,
    exp: "Varje påstående ensamt har oändligt många möjligheter. Tillsammans ger kvadreringsregeln a² + b² = (a + b)² - 2ab = 64 - 24 = 40 (motsvarar t.ex. a = 2, b = 6)."
  },
  {
    q: "Är det reella talet x större än 0?",
    s1: "x³ > 0.",
    s2: "x² > 0.",
    ans: 0,
    exp: "För reella tal gäller x³ > 0 endast då x > 0, så (1) ger ett entydigt JA. (2) gäller både för x = 2 (JA) och x = -2 (NEJ)."
  },
  {
    q: "Är det reella talet a större än det reella talet b?",
    s1: "a² > b².",
    s2: "a + b > 0.",
    ans: 2,
    exp: "(1) tillåter både a = 3, b = 2 (JA) och a = -3, b = 2 (NEJ). (2) tillåter både a = 2, b = 1 (JA) och a = 1, b = 2 (NEJ). Tillsammans ger (a - b)(a + b) > 0 med a + b > 0 att a - b > 0, dvs. a > b (JA)."
  },
  {
    q: "Är produkten x·y positiv?",
    s1: "x > 0 och y > 0.",
    s2: "x / y > 0.",
    ans: 3,
    exp: "(1) ger direkt x·y > 0 (JA). (2) kräver y ≠ 0 och att x och y har samma tecken (båda positiva eller båda negativa), vilket alltid ger x·y > 0 (JA)."
  },
  {
    q: "Är det reella talet x mindre än 1?",
    s1: "x² < 4.",
    s2: "x < 0.",
    ans: 1,
    exp: "(1) ger -2 < x < 2, så x kan vara 0 (JA) eller 1,5 (NEJ). (2) innebär att x är negativt och därför alltid mindre än 1 (JA)."
  },
  {
    q: "För tre reella tal x, y och z gäller vissa olikheter. Är x > z?",
    s1: "x > y.",
    s2: "y < z.",
    ans: 4,
    exp: "Både (1) och (2) säger bara att y är mindre än både x och z. Exempelvis ger (y, x, z) = (0, 2, 1) svaret JA medan (0, 1, 2) ger NEJ."
  },
  {
    q: "Heltalet n är större än 10 och mindre än 30. Vad är värdet av n?",
    s1: "n är delbart med 4.",
    s2: "n är delbart med 3.",
    ans: 4,
    exp: "(1) ger 12, 16, 20, 24 eller 28. (2) ger 12, 15, 18, 21, 24 eller 27. Tillsammans måste n vara delbart med 12, vilket ändå ger två tal: 12 och 24."
  },
  {
    q: "Är heltalet k jämnt?",
    s1: "k² är jämnt.",
    s2: "3k + 1 är udda.",
    ans: 3,
    exp: "(1) Kvadraten av ett udda heltal är udda, så k måste vara jämnt (JA). (2) 3k måste vara jämnt, alltså är k jämnt (JA). Båda räcker var för sig."
  },
  {
    q: "Vilken rest fås när det positiva heltalet n delas med 6?",
    s1: "När n delas med 2 fås resten 1.",
    s2: "När n delas med 3 fås resten 2.",
    ans: 2,
    exp: "(1) ger möjliga rester 1, 3 eller 5 vid division med 6. (2) ger möjliga rester 2 eller 5. Tillsammans är 5 den enda gemensamma resten."
  },
  {
    q: "Det positiva heltalet p är ett primtal. Vad är värdet av p?",
    s1: "p är ett jämnt tal.",
    s2: "p < 6.",
    ans: 0,
    exp: "(1) Det enda jämna primtalet är p = 2, så svaret är entydigt. (2) ger p = 2, 3 eller 5."
  },
  {
    q: "Heltalet m uppfyller att 1 < m < 10. Vad är värdet av m?",
    s1: "m är delbart med 3.",
    s2: "m är kvadraten av ett heltal och m är udda.",
    ans: 1,
    exp: "(1) ger m = 3, 6 eller 9. (2) Heltalskvadrater mellan 1 och 10 är 4 och 9; det enda udda är m = 9."
  },
  {
    q: "I en grupp finns ett antal elever. Vad är summan av alla elevers åldrar?",
    s1: "Elevernas medelålder är 18 år.",
    s2: "Det finns 15 elever i gruppen.",
    ans: 2,
    exp: "(1) saknar antalet elever och (2) saknar medelåldern. Tillsammans fås summan 15 · 18 = 270 år."
  },
  {
    q: "Fyra tal är 5, 9, 11 och x. Vad är värdet av x?",
    s1: "Medianen av de fyra talen är 10.",
    s2: "Medelvärdet av de fyra talen är 10.",
    ans: 1,
    exp: "(1) Alla x ≥ 11 ger sorteringen 5, 9, 11, x med medianen (9 + 11) / 2 = 10, så x är inte entydigt. (2) ger (5 + 9 + 11 + x) / 4 = 10 ⇒ x = 15."
  },
  {
    q: "Tre positiva tal a, b och c uppfyller att a < b < c. Vad är värdet av b?",
    s1: "Summan av alla tre talen är 30 och a + c = 21.",
    s2: "Medelvärdet av a, b och c är 10, och medelvärdet av a och c är 10,5.",
    ans: 3,
    exp: "(1) ger b = 30 - 21 = 9. (2) ger a + b + c = 3·10 = 30 och a + c = 2·10,5 = 21, alltså b = 9. Båda räcker var för sig."
  },
  {
    q: "En klass består av 10 flickor och 15 pojkar. Vad är hela klassens medelpoäng på ett prov?",
    s1: "Flickornas medelpoäng var 24 och pojkarnas medelpoäng var 20.",
    s2: "Högsta poängen i klassen var 30 och lägsta poängen var 14.",
    ans: 0,
    exp: "(1) ger totalpoängen 10·24 + 15·20 = 540 och medelpoängen 540 / 25 = 21,6. (2) bestämmer inte medelvärdet."
  },
  {
    q: "Fem heltal har medianen 10 och medelvärdet 10. Vad är det minsta av de fem talen?",
    s1: "Det största talet är 16.",
    s2: "Talet 10 förekommer exakt två gånger i listan.",
    ans: 4,
    exp: "Summan ska vara 50. Både {5, 9, 10, 10, 16} och {6, 8, 10, 10, 16} uppfyller grundkraven samt både (1) och (2), men ger olika minsta tal (5 respektive 6)."
  },
  {
    q: "Hur stor är vinkel A i triangeln ABC?",
    s1: "Vinkel B är 60°.",
    s2: "Triangeln ABC är liksidig.",
    ans: 1,
    exp: "(1) ger A + C = 120°, vilket lämnar A obestämt. (2) innebär att alla tre vinklarna är lika stora, alltså A = 60°."
  },
  {
    q: "I den rätvinkliga triangeln ABC är vinkel C = 90°. Vad är längden av hypotenusan AB?",
    s1: "Kateterna är AC = 6 cm och BC = 8 cm.",
    s2: "Triangelns area är 24 cm².",
    ans: 0,
    exp: "(1) ger med Pythagoras sats AB = √(6² + 8²) = 10 cm. (2) ger AC·BC = 48, vilket bl.a. tillåter (6, 8) med AB = 10 eller (4, 12) med AB = √160."
  },
  {
    q: "Vad är arean av en triangel med sidlängderna a, b och c?",
    s1: "Triangelns omkrets är 18 cm.",
    s2: "En av triangelns sidor är 6 cm.",
    ans: 4,
    exp: "Både triangeln med sidorna (6, 6, 6) och triangeln med sidorna (6, 5, 7) uppfyller (1) och (2), men har olika areor (9√3 ≈ 15,6 cm² respektive 6√6 ≈ 14,7 cm²)."
  },
  {
    q: "En likbent triangel har sidlängder som är heltal. Vad är längden av triangelns bas?",
    s1: "De två lika långa sidorna (benen) är 5 cm vardera.",
    s2: "Triangelns omkrets är 16 cm.",
    ans: 2,
    exp: "(1) tillåter alla heltalsbaser 1–9 cm. (2) tillåter t.ex. (5, 5, 6) med bas 6 och (6, 6, 4) med bas 4. Tillsammans blir basen entydigt 16 - 5 - 5 = 6 cm."
  },
  {
    q: "Vad är arean av den rätvinkliga triangeln PQR med rät vinkel vid Q?",
    s1: "Kateten PQ = 5 cm och hypotenusan PR = 13 cm.",
    s2: "Triangelns omkrets är 30 cm och hypotenusan är 13 cm.",
    ans: 3,
    exp: "(1) ger QR = √(169 - 25) = 12 cm och arean 5·12 / 2 = 30 cm². (2) ger a + b = 17 och a² + b² = 169, så 2ab = (a + b)² - (a² + b²) = 289 - 169 = 120 ⇒ arean ab / 2 = 30 cm²."
  },
  {
    q: "Vad är arean av en kvadrat?",
    s1: "Kvadratens omkrets är 28 cm.",
    s2: "Kvadratens diagonal är 7√2 cm.",
    ans: 3,
    exp: "(1) ger sidan s = 28 / 4 = 7 cm och arean 49 cm². (2) ger s√2 = 7√2 ⇒ s = 7 cm och arean 49 cm². Båda räcker var för sig."
  },
  {
    q: "Vad är arean av en rektangel?",
    s1: "Rektangelns omkrets är 24 cm.",
    s2: "Både längden och bredden är större än 3 cm.",
    ans: 4,
    exp: "(1) ger l + b = 12. Både 4 × 8 cm (area 32 cm²) och 5 × 7 cm (area 35 cm²) uppfyller även (2)."
  },
  {
    q: "Vad är arean av en cirkel med radien r?",
    s1: "Cirkelns omkrets är 12π cm.",
    s2: "En korda i cirkeln har längden 8 cm.",
    ans: 0,
    exp: "(1) ger 2πr = 12π ⇒ r = 6 cm och arean 36π cm². (2) säger bara att diametern är minst 8 cm (r ≥ 4 cm)."
  },
  {
    q: "Vad är arean av en parallellogram ABCD?",
    s1: "Sidan AB är 10 cm och sidan BC är 6 cm.",
    s2: "Vinkeln mellan sidorna AB och BC är 30°.",
    ans: 2,
    exp: "(1) saknar vinkeln (höjden) och (2) saknar sidlängderna. Tillsammans blir arean 10 · 6 · sin(30°) = 30 cm²."
  },
  {
    q: "En cirkel är inskriven i en kvadrat så att den tangerar alla fyra sidorna. Vad är cirkelns omkrets?",
    s1: "Kvadratens area är större än 16 cm².",
    s2: "Kvadratens omkrets är 24 cm.",
    ans: 1,
    exp: "(1) ger bara att sidan är större än 4 cm. (2) ger kvadratens sida 6 cm, vilket är lika med cirkelns diameter, så omkretsen blir 6π cm."
  },
  {
    q: "Vad är volymen av en rät cirkulär cylinder?",
    s1: "Cylinderns radie är 4 cm.",
    s2: "Cylinderns höjd är 10 cm.",
    ans: 2,
    exp: "Både radie och höjd behövs för volymformeln V = πr²h. Tillsammans fås V = π · 4² · 10 = 160π cm³."
  },
  {
    q: "Vad är volymen av ett klot?",
    s1: "Klotets begränsningsarea är 36π cm².",
    s2: "En punkt på klotets yta ligger mer än 2 cm från medelpunkten.",
    ans: 0,
    exp: "(1) ger 4πr² = 36π ⇒ r = 3 cm och volymen (4/3)·π·3³ = 36π cm³. (2) ger bara r > 2 cm."
  },
  {
    q: "Vad är volymen av ett rätblock med sidlängderna a, b och c?",
    s1: "Två sidoytor har areorna 12 cm² och 15 cm².",
    s2: "En sidoyta har arean 12 cm² och kanten som är vinkelrät mot den är 5 cm.",
    ans: 1,
    exp: "(1) tillåter t.ex. (4, 3, 5) med volym 60 cm³ och (2, 6, 2,5) med volym 30 cm³. (2) ger direkt V = basarea · höjd = 12 · 5 = 60 cm³."
  },
  {
    q: "Vad är begränsningsarean av en kub?",
    s1: "Kubens volym är 64 cm³.",
    s2: "Kubens rymddiagonal är 4√3 cm.",
    ans: 3,
    exp: "(1) ger s³ = 64 ⇒ s = 4 cm och arean 6·16 = 96 cm². (2) ger s√3 = 4√3 ⇒ s = 4 cm och arean 96 cm². Båda räcker var för sig."
  },
  {
    q: "Ett rätblock har heltalskanter a, b och c i centimeter. Vad är rätblockets totala begränsningsarea?",
    s1: "Rätblockets volym är 12 cm³.",
    s2: "Alla tre kanterna är mindre än 7 cm.",
    ans: 4,
    exp: "Både (2, 2, 3) med begränsningsarean 32 cm² och (1, 2, 6) med begränsningsarean 40 cm² uppfyller både (1) och (2)."
  },
  {
    q: "En rät linje i koordinatsystemet går genom punkten (2, 5). Vad är linjens riktningskoefficient k?",
    s1: "Linjen lutar uppåt mot höger.",
    s2: "Linjen skär y-axeln ovanför origo.",
    ans: 4,
    exp: "Påståendena säger bara k > 0 och m > 0. Både y = x + 3 (k = 1) och y = 2x + 1 (k = 2) går genom (2, 5) och uppfyller båda villkoren."
  },
  {
    q: "Vilket värde har m i den räta linjens ekvation y = kx + m?",
    s1: "Linjen går genom punkten (4, 11).",
    s2: "Linjen är parallell med linjen y = 2x - 7.",
    ans: 2,
    exp: "(1) ger 4k + m = 11 och (2) ger k = 2. Inget påstående räcker ensamt, men tillsammans fås 4·2 + m = 11 ⇒ m = 3."
  },
  {
    q: "Funktionen f(x) = ax + b är linjär. Vad är f(5) - f(2)?",
    s1: "a = 4.",
    s2: "b = -3.",
    ans: 0,
    exp: "f(5) - f(2) = (5a + b) - (2a + b) = 3a. (1) ger 3·4 = 12 direkt, medan b tar ut sig själv så (2) ger ingen hjälp."
  },
  {
    q: "Vad är avståndet mellan punkterna P och Q i koordinatsystemet?",
    s1: "Punkt P har koordinaterna (1, 2).",
    s2: "Punkt Q ligger 3 enheter åt höger och 4 enheter uppåt från punkt P.",
    ans: 1,
    exp: "(1) saknar information om Q. (2) ger avståndet direkt via Pythagoras sats: √(3² + 4²) = 5."
  },
  {
    q: "Skär linjen y = kx + m den positiva y-axeln (dvs. är m > 0)?",
    s1: "Linjen går genom (0, 3).",
    s2: "Linjen går genom (2, 7) och har riktningskoefficienten k = 2.",
    ans: 3,
    exp: "(1) ger direkt m = 3 > 0 (JA). (2) ger 7 = 2·2 + m ⇒ m = 3 > 0 (JA). Båda räcker var för sig."
  },
  {
    q: "En bil kör en sträcka på 180 km med konstant hastighet. Hur lång tid tar resan?",
    s1: "Bilen kör en tredjedel av sträckan på 40 minuter.",
    s2: "Bilens hastighet är 90 km/h.",
    ans: 3,
    exp: "(1) ger totaltiden 3·40 = 120 minuter (2 timmar). (2) ger 180 / 90 = 2 timmar. Båda räcker var för sig."
  },
  {
    q: "Anna och Erik startar samtidigt från samma plats och springer i samma riktning med konstanta hastigheter. Hur långt före Erik är Anna efter 30 minuter?",
    s1: "Anna springer 12 km/h.",
    s2: "Anna springer 2 km/h snabbare än Erik.",
    ans: 1,
    exp: "(1) saknar Eriks hastighet. (2) ger skillnaden i sträcka efter 0,5 timme: 2 · 0,5 = 1 km."
  },
  {
    q: "En cyklist kör först en delsträcka s1 med hastigheten 20 km/h och därefter en delsträcka s2 med hastigheten 30 km/h. Vad var cyklistens medelhastighet för hela turen?",
    s1: "Hela sträckan s1 + s2 var 60 km.",
    s2: "Båda delsträckorna var längre än 10 km.",
    ans: 4,
    exp: "Medelhastigheten beror på fördelningen mellan s1 och s2: (30, 30) km ger 24 km/h, medan (40, 20) km ger 22,5 km/h. Båda uppfyller (1) och (2)."
  },
  {
    q: "Två tåg kör rakt mot varandra på parallella spår med konstanta hastigheter. Hur långt ifrån varandra är tågen 15 minuter innan de möts?",
    s1: "Tågens hastigheter är 80 km/h och 100 km/h.",
    s2: "Startavståndet mellan tågen var 360 km.",
    ans: 0,
    exp: "(1) ger den relativa hastigheten 80 + 100 = 180 km/h; på 15 min (0,25 h) närmar de sig 180·0,25 = 45 km. (2) saknar hastigheter."
  },
  {
    q: "En båt kör sträckan d uppströms i en flod och återvänder sedan samma sträcka nedströms. Hur lång tid tar hela resan tur och retur?",
    s1: "Sträckan d är 12 km och båtens fart i stilla vatten är 10 km/h.",
    s2: "Strömmens hastighet i floden är 2 km/h.",
    ans: 2,
    exp: "Båda delarna behövs för att räkna ut farterna mot och med strömmen. Tillsammans: 12 / (10 - 2) + 12 / (10 + 2) = 1,5 + 1 = 2,5 timmar."
  },
  {
    q: "Maskin A och maskin B arbetar tillsammans med konstanta takter för att producera 1 000 detaljer. Hur lång tid tar det när de arbetar samtidigt?",
    s1: "Maskin A producerar 200 detaljer per timme och maskin B producerar 300 detaljer per timme.",
    s2: "Maskin B är 50 procent snabbare än maskin A.",
    ans: 0,
    exp: "(1) ger gemensam takt 500 detaljer/h, så 1 000 detaljer tar 2 timmar. (2) ger bara förhållandet mellan takterna, inga absoluta tal."
  },
  {
    q: "En pool fylls genom två kranar, kran 1 och kran 2, med konstanta flöden. Hur många timmar tar det att fylla en tom pool om båda kranarna är öppna samtidigt?",
    s1: "Kran 1 ensam fyller poolen på 6 timmar och kran 2 ensam fyller den på 3 timmar.",
    s2: "Kran 2 har dubbelt så stort flöde som kran 1, och på 1 timme fyller kran 1 en sjättedel av poolen.",
    ans: 3,
    exp: "(1) ger sammanlagt flöde 1/6 + 1/3 = 1/2 pool/h ⇒ 2 timmar. (2) ger samma sak: 1/6 + 2/6 = 1/2 pool/h ⇒ 2 timmar."
  },
  {
    q: "Sara och Leo målar tillsammans ett staket med konstanta takter. Hur lång tid skulle det ta om Sara målade hela staketet ensam?",
    s1: "Tillsammans målar Sara och Leo hela staketet på 4 timmar.",
    s2: "Leo målar hela staketet ensam på 12 timmar.",
    ans: 2,
    exp: "(1) ger 1/S + 1/L = 1/4 och (2) ger L = 12. Tillsammans fås 1/S = 1/4 - 1/12 = 1/6 ⇒ S = 6 timmar."
  },
  {
    q: "En grupp snickare bygger en brygga på ett visst antal dagar. Om alla arbetar lika fort, hur många dagar skulle det ta för 6 snickare att bygga bryggan?",
    s1: "Bryggan är 24 meter lång.",
    s2: "Varje snickare arbetar 8 timmar om dagen.",
    ans: 4,
    exp: "Ingen av uppgifterna anger arbetstakten (hur mycket en snickare hinner per timme eller dag), så tiden kan inte beräknas."
  },
  {
    q: "En tank läcker vatten med konstant takt och innehåller just nu 500 liter. Efter hur många minuter är tanken helt tom?",
    s1: "Tanken har maxrymden 800 liter.",
    s2: "På 15 minuter minskar vattenmängden i tanken med 75 liter.",
    ans: 1,
    exp: "(1) säger inget om läckagetakten. (2) ger takten 75 / 15 = 5 liter/min, så 500 liter töms på 500 / 5 = 100 minuter."
  },
  {
    q: "Två saltlösningar, A och B, blandas ihop. Hur många procent salt innehåller den färdiga blandningen?",
    s1: "Lösning A innehåller 10 procent salt och lösning B innehåller 30 procent salt.",
    s2: "Lösning A och lösning B blandas i volymförhållandet 3:1.",
    ans: 2,
    exp: "(1) saknar proportionerna och (2) saknar salthalterna. Tillsammans fås (3·10 % + 1·30 %) / 4 = 15 %."
  },
  {
    q: "I en förening finns det både vuxna och barn. Hur många medlemmar har föreningen totalt?",
    s1: "Förhållandet mellan antalet vuxna och antalet barn är 3:2.",
    s2: "Det finns minst 10 vuxna och färre än 30 barn.",
    ans: 4,
    exp: "Med 3k vuxna och 2k barn ger (2) villkoren 3k ≥ 10 och 2k < 30, vilket tillåter alla heltal k från 4 till 14 (20 till 70 medlemmar)."
  },
  {
    q: "Tre bröder delar på ett arv i förhållandet 2:3:5. Hur stort är hela arvet?",
    s1: "Alla tre andelarna är positiva heltal.",
    s2: "Skillnaden mellan den största och den minsta andelen är 36 000 kr.",
    ans: 1,
    exp: "(1) ger oändligt många belopp. (2) ger (5 - 2)k = 3k = 36 000 ⇒ k = 12 000 kr, så hela arvet är 10k = 120 000 kr."
  },
  {
    q: "En guldsmed blandar två legeringar med 50 % respektive 80 % guld till 300 g färdig legering. Hur många gram av 50 %-legeringen används?",
    s1: "Den färdiga legeringen innehåller totalt 180 g rent guld.",
    s2: "Den färdiga legeringen har guldhalten 60 %.",
    ans: 3,
    exp: "(1) ger 0,5x + 0,8(300 - x) = 180 ⇒ x = 200 g. (2) ger 0,60·300 = 180 g rent guld och exakt samma ekvation ⇒ x = 200 g."
  },
  {
    q: "På en karta är avståndet mellan två städer 6 cm. Hur stort är det verkliga avståndet i kilometer?",
    s1: "Kartans skala är 1:500 000.",
    s2: "En sjö på kartan har arean 2 cm².",
    ans: 0,
    exp: "(1) ger 6 · 500 000 cm = 3 000 000 cm = 30 km. (2) anger ingen skala."
  },
  {
    q: "Hur gammal är Maja i dag?",
    s1: "Om 5 år är Maja äldre än 18 år.",
    s2: "För 4 år sedan var Maja hälften så gammal som hon kommer att vara om 8 år.",
    ans: 1,
    exp: "(1) ger bara M > 13. (2) ger M - 4 = (M + 8) / 2 ⇒ 2M - 8 = M + 8 ⇒ M = 16 år."
  },
  {
    q: "Vad kostar en bok?",
    s1: "En bok och en penna kostar tillsammans 140 kr.",
    s2: "Boken kostar 100 kr mer än pennan.",
    ans: 2,
    exp: "Inget av påståendena räcker ensamt. Tillsammans ger B + P = 140 och B - P = 100 att 2B = 240 ⇒ B = 120 kr."
  },
  {
    q: "Två systrar har en sammanlagd ålder på 32 år. Hur gammal är den äldre systern?",
    s1: "Åldersskillnaden mellan systrarna är 6 år.",
    s2: "För 7 år sedan var den äldre systern dubbelt så gammal som den yngre var då.",
    ans: 3,
    exp: "(1) ger A + Y = 32 och A - Y = 6 ⇒ A = 19 år. (2) ger A - 7 = 2(Y - 7) ⇒ A - 2Y = -7; med A + Y = 32 fås 3Y = 39 ⇒ Y = 13 och A = 19 år."
  },
  {
    q: "Kalle köpte äpplen och päron i en fruktbutik. Vad kostar ett äpple?",
    s1: "3 äpplen och 2 päron kostar tillsammans 38 kr.",
    s2: "6 äpplen och 4 päron kostar tillsammans 76 kr.",
    ans: 4,
    exp: "Ekvation (2) är bara det dubbla av ekvation (1). Både (a = 6, p = 10) och (a = 8, p = 7) uppfyller båda."
  },
  {
    q: "En biobiljett för vuxen kostar v kr och en barnbiljett kostar b kr. Hur mycket kostar 2 vuxenbiljetter och 4 barnbiljetter?",
    s1: "1 vuxenbiljett och 2 barnbiljetter kostar tillsammans 260 kr.",
    s2: "En vuxenbiljett kostar 50 kr mer än en barnbiljett.",
    ans: 0,
    exp: "(1) ger v + 2b = 260, och multiplicerat med 2 fås direkt 2v + 4b = 520 kr. (2) ger bara prisskillnaden."
  },
  {
    q: "I en påse ligger 20 kulor som är röda, gröna eller blå. Hur många kulor är gröna?",
    s1: "Sannolikheten att dra en grön kula är 0,35.",
    s2: "Sannolikheten att dra en röd eller blå kula är 13/20.",
    ans: 3,
    exp: "(1) ger 20 · 0,35 = 7 gröna kulor. (2) ger 13 röda/blå kulor, alltså 20 - 13 = 7 gröna kulor. Båda räcker var för sig."
  },
  {
    q: "I en låda ligger svarta och vita strumpor (minst en av varje färg). Du drar en strumpa slumpmässigt. Vad är sannolikheten att den är svart?",
    s1: "Det finns dubbelt så många vita strumpor som svarta strumpor i lådan.",
    s2: "Det ligger sammanlagt 18 strumpor i lådan.",
    ans: 0,
    exp: "(1) ger v = 2s, alltså P(svart) = s / (s + 2s) = 1/3. (2) säger inget om fördelningen mellan färgerna."
  },
  {
    q: "I en klass ska en ordförande och en kassör väljas bland eleverna (samma elev kan inte ha båda posterna). På hur många olika sätt kan posterna fördelas?",
    s1: "Det finns lika många pojkar som flickor i klassen.",
    s2: "Det finns 10 flickor i klassen.",
    ans: 2,
    exp: "(1) saknar antal och (2) saknar antalet pojkar. Tillsammans finns 20 elever, vilket ger 20 · 19 = 380 sätt."
  },
  {
    q: "Hur många olika tresiffriga sifferkoder kan bildas om varje siffra väljs ur mängden M (upprepning är tillåten)?",
    s1: "Mängden M innehåller minst 3 olika siffror mellan 1 och 9.",
    s2: "Mängden M består av exakt 4 olika siffror mellan 1 och 9.",
    ans: 1,
    exp: "(1) ger flera möjliga storlekar på M. (2) ger exakt 4 · 4 · 4 = 64 olika koder."
  },
  {
    q: "I en urna finns kulor i tre färger: röd, blå och gul. Vad är sannolikheten att dra en blå kula?",
    s1: "Sannolikheten att dra en röd kula är 1/4.",
    s2: "Det finns fler gula kulor än röda kulor.",
    ans: 4,
    exp: "Med fördelningarna (röd, blå, gul) = (2, 3, 3) respektive (2, 2, 4) är båda påståendena sanna, men sannolikheten för blå blir 3/8 respektive 1/4."
  },
  {
    q: "I en klass med 30 elever spelar varje elev fotboll, innebandy eller båda sporterna. Hur många elever spelar båda sporterna?",
    s1: "22 elever spelar fotboll och 17 elever spelar innebandy.",
    s2: "13 elever spelar enbart fotboll.",
    ans: 0,
    exp: "(1) ger antalet som spelar båda: 22 + 17 - 30 = 9 elever. (2) innebär att resterande 17 spelar innebandy, men visar inte hur många av dem som även spelar fotboll."
  },
  {
    q: "Fem personer (A, B, C, D och E) står på ett rakt led från vänster till höger. Vem står längst till höger?",
    s1: "A står omedelbart till vänster om B, och C står någonstans till vänster om A.",
    s2: "D står inte längst till vänster.",
    ans: 4,
    exp: "Både ordningen C-A-B-D-E (E längst till höger) och C-A-B-E-D (D längst till höger) uppfyller både (1) och (2)."
  },
  {
    q: "Av 40 anställda på ett kontor talar 25 engelska och 20 spanska. Hur många talar varken engelska eller spanska?",
    s1: "10 anställda talar både engelska och spanska.",
    s2: "15 anställda talar enbart engelska.",
    ans: 3,
    exp: "(1) ger 25 + 20 - 10 = 35 som talar minst ett av språken ⇒ 40 - 35 = 5 talar inget. (2) ger att 25 - 15 = 10 talar båda ⇒ samma svar, 5."
  },
  {
    q: "Fyra löpare (K, L, M och N) kom i mål på fyra olika placeringar (1:a–4:e). Vem kom sist?",
    s1: "K kom före L, och M kom före K.",
    s2: "N kom före M.",
    ans: 2,
    exp: "(1) ger M före K före L men lämnar N:s plats öppen (N kan komma sist). (2) placerar bara N före M. Tillsammans blir ordningen N, M, K, L, så L kom sist."
  },
  {
    q: "I en enkät med 100 deltagare svarade alla ja eller nej på fråga 1 och på fråga 2. Hur många svarade nej på båda frågorna?",
    s1: "60 personer svarade ja på fråga 1.",
    s2: "75 personer svarade ja på minst en av de två frågorna.",
    ans: 1,
    exp: "(1) saknar information om fråga 2. (2) ger direkt komplementet: 100 - 75 = 25 personer svarade nej på båda frågorna."
  },
  {
    q: "I en talföljd är varje tal större än det föregående. Vad är det fjärde talet i talföljden?",
    s1: "De tre första talen är 2, 4 och 8.",
    s2: "Alla tal i talföljden är jämna heltal.",
    ans: 4,
    exp: "Utan att veta vilken regel talföljden följer kan det fjärde talet vara t.ex. 14 (differenser +2, +4, +6) eller 16 (dubblering). Båda uppfyller (1) och (2)."
  },
  {
    q: "En talföljd är aritmetisk (skillnaden mellan två på varandra följande tal är konstant). Vad är det femte talet?",
    s1: "Det första talet är 3.",
    s2: "Det tredje talet är 11 och det sjunde talet är 27.",
    ans: 1,
    exp: "(1) saknar differensen d. (2) ger att det femte talet ligger exakt mitt emellan det tredje och sjunde: (11 + 27) / 2 = 19."
  },
  {
    q: "Vad är summan av 5 på varandra följande heltal?",
    s1: "Det mittersta av de fem talen är 14.",
    s2: "Det största av de fem talen är ett jämnt tal.",
    ans: 0,
    exp: "(1) ger talen 12, 13, 14, 15, 16 och summan 5·14 = 70. (2) tillåter oändligt många talföljder."
  },
  {
    q: "I en geometrisk talföljd av positiva tal multipliceras varje tal med samma positiva faktor q för att få nästa. Vad är det fjärde talet?",
    s1: "Det första talet är 3.",
    s2: "Det andra talet är 6.",
    ans: 2,
    exp: "Inget påstående ger q ensamt. Tillsammans blir q = 6 / 3 = 2 och det fjärde talet 3 · 2³ = 24."
  },
  {
    q: "Summan av tre på varandra följande udda heltal är S. Vad är det minsta av de tre talen?",
    s1: "S = 45.",
    s2: "Det största av de tre talen är 17.",
    ans: 3,
    exp: "(1) ger n + (n + 2) + (n + 4) = 45 ⇒ 3n = 39 ⇒ n = 13. (2) ger talen 13, 15 och 17, så det minsta är 13. Båda räcker var för sig."
  },
  {
    q: "Ett rätblockformat akvarium innehåller vatten (utan att vattnet rinner över). Hur många centimeter högt står vattnet i akvariet?",
    s1: "Akvariets bottenarea är 2 000 cm².",
    s2: "Akvariet innehåller 60 liter vatten.",
    ans: 2,
    exp: "Både bottenarea och vattenvolym krävs. Tillsammans ger 60 liter = 60 000 cm³ höjden 60 000 / 2 000 = 30 cm."
  },
  {
    q: "Hur många minuter lång är en film?",
    s1: "Filmen är 2,25 timmar lång.",
    s2: "Filmen är 8 100 sekunder lång.",
    ans: 3,
    exp: "(1) ger 2,25 · 60 = 135 minuter. (2) ger 8 100 / 60 = 135 minuter. Båda räcker var för sig."
  },
  {
    q: "Hur mycket kostar färgen för att måla hela ytan på en vägg (ett lager)?",
    s1: "Väggen är 18 m² stor.",
    s2: "Färgen kostar 150 kr per liter och till hela väggen går det åt exakt 3 liter.",
    ans: 1,
    exp: "(1) saknar både pris per liter och åtgång. (2) ger direkt kostnaden 3 · 150 = 450 kr."
  },
  {
    q: "En kvadratisk gräsmatta ska förses med ett staket runt hela omkretsen. Vad kostar staketet?",
    s1: "Gräsmattans sida är 12 meter och staketet kostar 250 kr per meter.",
    s2: "Gräsmattans area är 144 m².",
    ans: 0,
    exp: "(1) ger omkretsen 4·12 = 48 m och kostnaden 48·250 = 12 000 kr. (2) saknar meterpriset."
  },
  {
    q: "Oscar körde från stad X till stad Y. Vad blev bränslekostnaden för resan?",
    s1: "Sträckan mellan X och Y är 250 km.",
    s2: "Bilen drar i genomsnitt 0,6 liter bränsle per mil.",
    ans: 4,
    exp: "Tillsammans kan vi räkna ut att det går åt 25·0,6 = 15 liter bränsle, men eftersom bränslepriset per liter saknas kan kostnaden inte beräknas."
  },
  {
    q: "Priset på en soffa sänktes på rea. Hur många procent var rabatten?",
    s1: "Reapriset var 4 000 kr.",
    s2: "Reapriset var 4/5 av det ursprungliga priset.",
    ans: 1,
    exp: "(1) saknar ordinarie pris. (2) ger rabatten 1 - 4/5 = 1/5 = 20 %."
  },
  {
    q: "En aktie ändrades i värde under två år. Med hur många procent förändrades aktiens värde totalt från start till slut?",
    s1: "Under år 1 steg aktien med 25 %.",
    s2: "Under år 2 sjönk aktien med 20 %.",
    ans: 2,
    exp: "Båda årsförändringarna behövs. Tillsammans blir förändringsfaktorn 1,25 · 0,80 = 1,00, vilket innebär 0 % total förändring."
  },
  {
    q: "På ett sparkonto sätts 10 000 kr in med en fast årlig räntesats (ränta på ränta, inga insättningar eller uttag). Hur mycket pengar finns på kontot efter 2 år?",
    s1: "Den årliga räntesatsen är 5 %.",
    s2: "Räntan under det andra året är större än räntan under det första året.",
    ans: 0,
    exp: "(1) ger 10 000 · 1,05² = 11 025 kr. (2) gäller för varje positiv räntesats och ger inget exakt belopp."
  },
  {
    q: "En butik höjde priset på en tröja med a procent och gav senare en rabatt på b procent. Är tröjans slutpris lägre än ursprungspriset?",
    s1: "a > b > 0.",
    s2: "a < 50.",
    ans: 4,
    exp: "Pröva två fall som uppfyller 50 > a > b > 0: med a = 20, b = 10 blir faktorn 1,2·0,9 = 1,08 (NEJ, högre), medan a = 40, b = 30 ger 1,4·0,7 = 0,98 (JA, lägre)."
  },
  {
    q: "Vad kostade en jacka efter en prishöjning?",
    s1: "Prishöjningen var 150 kr och motsvarade 20 % av det ursprungliga priset.",
    s2: "Det nya priset är 120 % av 750 kr.",
    ans: 3,
    exp: "(1) ger ursprungspriset 150 / 0,20 = 750 kr och nytt pris 900 kr. (2) ger direkt 1,20 · 750 = 900 kr. Båda räcker var för sig."
  },
  {
    q: "Vilket av de två positiva talen x och y är störst?",
    s1: "1 / x > 1 / y.",
    s2: "y - x = 0,25.",
    ans: 3,
    exp: "(1) Eftersom x, y > 0 ger multiplikation med xy att y > x, så y är störst. (2) ger också y > x. Båda räcker var för sig."
  },
  {
    q: "Ett positivt tal t avrundas till närmaste heltal och blir då 8. Vad är talet t avrundat till en decimal?",
    s1: "t < 8,2.",
    s2: "t > 7,9.",
    ans: 4,
    exp: "Även tillsammans gäller bara 7,9 < t < 8,2, vilket kan ge både 7,9 (t.ex. t = 7,92), 8,0 (t = 7,98) och 8,1 (t = 8,12)."
  },
  {
    q: "Talet N är ett tvåsiffrigt positivt heltal (10–99). Vad är värdet av N?",
    s1: "Siffersumman i N är 9.",
    s2: "Tiotalssiffran är dubbelt så stor som entalssiffran.",
    ans: 2,
    exp: "(1) ger 18, 27, 36, 45, 54, 63, 72, 81 eller 90. (2) ger 21, 42, 63 eller 84. Det enda gemensamma talet är N = 63."
  },
  {
    q: "Vad är värdet av uttrycket (x² - 1) / (x - 1), där x ≠ 1?",
    s1: "|x| = 4.",
    s2: "x = 4.",
    ans: 1,
    exp: "För x ≠ 1 förenklas uttrycket till x + 1. (1) ger x = 4 (värde 5) eller x = -4 (värde -3). (2) ger entydigt värdet 5."
  },
  {
    q: "Hur många procent av talet y utgör talet x (där x och y är positiva)?",
    s1: "x = 0,35y.",
    s2: "y - x = 26.",
    ans: 0,
    exp: "(1) ger direkt x / y = 0,35 = 35 %. (2) tillåter olika kvoter, t.ex. (y = 40, x = 14) ⇒ 35 % och (y = 52, x = 26) ⇒ 50 %."
  },
  {
    q: "Vad är värdet av det reella talet x?",
    s1: "√(x + 7) = 5.",
    s2: "x > 10.",
    ans: 0,
    exp: "(1) Kvadrering ger x + 7 = 25 ⇒ x = 18 (vilket uppfyller √25 = 5). (2) ger oändligt många värden."
  },
  {
    q: "För två reella tal a och b: vad är värdet av produkten a · b?",
    s1: "a + b = 10.",
    s2: "a = 0.",
    ans: 1,
    exp: "(1) ger oändligt många produkter. (2) ger oavsett värde på b att a · b = 0 · b = 0."
  },
  {
    q: "Vad är värdet av kvoten a / b (där b ≠ 0)?",
    s1: "a² = 16b².",
    s2: "a > -100 och b > 0.",
    ans: 4,
    exp: "(1) ger a / b = 4 eller a / b = -4. Med t.ex. b = 1 uppfyller både a = 4 och a = -4 villkoren i (2), så tecknet kan inte avgöras."
  },
  {
    q: "Är det positiva reella talet x större än 1?",
    s1: "x² > x.",
    s2: "1 / x < 1.",
    ans: 3,
    exp: "(1) Eftersom x > 0 får vi dividera med x och får x > 1 (JA). (2) Eftersom x > 0 får vi multiplicera med x och får 1 < x (JA). Båda räcker var för sig."
  },
  {
    q: "Vad är värdet av 3^x · 9^y?",
    s1: "x = 2.",
    s2: "y = 1.",
    ans: 2,
    exp: "Uttrycket är 3^(x + 2y), så varken x ensamt eller y ensamt räcker. Tillsammans fås 3² · 9¹ = 9 · 9 = 81."
  },
  {
    q: "Två likformiga trianglar har längdskalan 1:k (där k > 1). Vad är arean av den större triangeln?",
    s1: "Den mindre triangelns area är 12 cm².",
    s2: "Förhållandet mellan motsvarande sidor i trianglarna är 1:3.",
    ans: 2,
    exp: "(1) saknar skalfaktorn k och (2) saknar den mindre triangelns area. Tillsammans är areaskalan 1²:3² = 1:9, så den större arean blir 9·12 = 108 cm²."
  },
  {
    q: "En reguljär månghörning (alla sidor och vinklar lika stora) har n sidor. Vad är värdet av n?",
    s1: "Varje yttervinkel är 60°.",
    s2: "Varje innervinkel är 120°.",
    ans: 3,
    exp: "(1) ger 360° / n = 60° ⇒ n = 6. (2) ger yttervinkeln 180° - 120° = 60° ⇒ n = 6. Båda räcker var för sig."
  },
  {
    q: "I en fyrhörning är två av vinklarna 80° och 100°. Hur stor är den största av de två återstående vinklarna?",
    s1: "Skillnaden mellan de två återstående vinklarna är 40°.",
    s2: "Minst en av de två återstående vinklarna är trubbig (större än 90°).",
    ans: 0,
    exp: "Vinkelsumman i en fyrhörning är 360°, så de två återstående summerar till 180°. (1) ger u + v = 180° och u - v = 40° ⇒ u = 110° och v = 70° (största 110°). (2) tillåter t.ex. 100° och 110°."
  },
  {
    q: "En punkt P ligger inuti en cirkel med radien 10 cm och medelpunkten M. Hur långt är det kortaste avståndet från P till cirkelns kant?",
    s1: "P ligger inte i cirkelns medelpunkt M.",
    s2: "Avståndet PM är större än 4 cm.",
    ans: 4,
    exp: "Kortaste avståndet till kanten är 10 - PM. Även tillsammans gäller bara 4 < PM < 10, så avståndet kan vara t.ex. 5 cm (PM = 5) eller 3 cm (PM = 7)."
  },
  {
    q: "Vad är arean av en romb?",
    s1: "Rombens sida är 10 cm.",
    s2: "Rombens två diagonaler är 12 cm och 16 cm.",
    ans: 1,
    exp: "(1) räcker inte utan rombens vinkel eller höjd. (2) ger direkt arean via diagonalerna: (12 · 16) / 2 = 96 cm²."
  },
  {
    q: "I en lista med 6 heltal är typvärdet unikt och lika med 5. Vad är medianen av talen?",
    s1: "Talet 5 förekommer exakt två gånger i listan.",
    s2: "Det minsta talet i listan är 1.",
    ans: 4,
    exp: "Både {1, 2, 5, 5, 8, 9} (median 5) och {1, 5, 5, 9, 10, 12} (median 7) uppfyller grundkraven samt både (1) och (2)."
  },
  {
    q: "Ett tåg består av ett lok och 8 lika långa vagnar. Hur långt är hela tåget?",
    s1: "Loket är 20 meter långt och varje vagn är 5 meter längre än loket.",
    s2: "Loket är kortare än en vagn.",
    ans: 0,
    exp: "(1) ger längden 20 + 8·25 = 220 meter. (2) saknar faktiska längdmått."
  },
  {
    q: "Produkten av två positiva heltal a och b är 36. Vad är värdet av a + b?",
    s1: "a och b är båda jämna.",
    s2: "a = b.",
    ans: 1,
    exp: "(1) tillåter t.ex. (2, 18) med summa 20 och (6, 6) med summa 12. (2) ger a² = 36 ⇒ a = b = 6 ⇒ a + b = 12."
  },
  {
    q: "En buss har ett antal passagerare när den lämnar station A. Hur många passagerare finns på bussen när den lämnar station B?",
    s1: "Vid station A gick 28 passagerare på den tomma bussen.",
    s2: "Vid station B klev 5 passagerare av och 9 passagerare på.",
    ans: 2,
    exp: "Båda delarna krävs. Tillsammans blir antalet 28 - 5 + 9 = 32 passagerare."
  },
  {
    q: "Ett lopp är 10 km långt. Hur många minuter tog det för Lukas att springa hela loppet?",
    s1: "Lukas höll en genomsnittlig fart på 12 km/h.",
    s2: "Lukas höll i genomsnitt ett tempo på 5 minuter per kilometer.",
    ans: 3,
    exp: "(1) ger tiden 10 / 12 timme = 50 minuter. (2) ger direkt 10 · 5 = 50 minuter. Båda räcker var för sig."
  },
  {
    q: "Är det positiva heltalet n delbart med 12?",
    s1: "n är delbart med 6.",
    s2: "n är delbart med 24.",
    ans: 1,
    exp: "(1) tillåter n = 6 (NEJ) och n = 12 (JA). (2) innebär att n är en multipel av 24 och därmed alltid delbart med 12 (JA)."
  },
  {
    q: "Om x och y är positiva tal, vilket av talen x och y är störst?",
    s1: "3x + 2y = 2x + 3y + 5.",
    s2: "x / y = 5 / 4.",
    ans: 3,
    exp: "(1) förenklas till x = y + 5 ⇒ x > y. (2) ger med y > 0 att x = 1,25y ⇒ x > y. Båda visar var för sig att x är störst."
  },
  {
    q: "I ett visst land är skatten på en vara antingen 12 % eller 25 %. Hur mycket skatt betalades på en köpt vara?",
    s1: "Varans pris före skatt var ett heltal kronor som är större än 100 kr.",
    s2: "Priset före skatt var 200 kr.",
    ans: 4,
    exp: "Varken (1) eller (2) anger vilken av skattesatserna som gäller för varan. Med (2) kan skatten vara både 24 kr (12 %) och 50 kr (25 %)."
  },
  {
    q: "En vanlig, rättvis sexsidig tärning (1–6) kastas en gång och utfallet kallas x. Vad är sannolikheten att x > k?",
    s1: "k = 4.",
    s2: "k är ett jämnt heltal som uppfyller 1 < k < 5.",
    ans: 0,
    exp: "(1) ger gynnsamma utfall {5, 6}, alltså P = 2/6 = 1/3. (2) ger k = 2 (P = 4/6) eller k = 4 (P = 2/6)."
  },
  {
    q: "Vad är värdet av a + b + c?",
    s1: "a + b = 15.",
    s2: "b + c = 19 och a + c = 14.",
    ans: 2,
    exp: "(1) saknar c, och (2) räcker inte för att få fram a + b + c. Tillsammans ger summan av alla tre ekvationerna 2(a + b + c) = 15 + 19 + 14 = 48 ⇒ a + b + c = 24."
  },
  {
    q: "En cirkelsektor har medelpunktsvinkeln v och radien r. Vad är cirkelsektorns area?",
    s1: "v = 72°.",
    s2: "r = 10 cm.",
    ans: 2,
    exp: "Både vinkel och radie behövs. Tillsammans ger arean (72 / 360) · π · 10² = (1/5) · 100π = 20π cm²."
  }
]);
