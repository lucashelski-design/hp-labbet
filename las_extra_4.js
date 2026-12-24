window.HP_EXTRA_LAS = (window.HP_EXTRA_LAS || []).concat([
  {
    title: "Förankringseffekten och lyckohjulet",
    text: "När människor uppskattar en osäker siffra utgår de ofta från det första tal de stöter på – ett så kallat ankare – och justerar därefter bedömningen i riktning mot ett rimligt svar. Problemet är att justeringen sällan räcker hela vägen. I en klassisk studie från 1974 lät psykologerna Amos Tversky och Daniel Kahneman deltagarna se ett lyckohjul snurra och stanna på antingen 10 eller 65. Försökspersonerna fick först svara på om andelen afrikanska länder i FN var högre eller lägre än siffran på hjulet, och därefter ange sin egen gissning. Trots att hjulet uppenbart saknade all koppling till FN landade medianvärdet på 25 procent för gruppen som såg 10, men på 45 procent för gruppen som såg 65. Effekten kallas förankringseffekten och klassas som en heuristik snarare än ren okunskap, eftersom den kvarstår även när människor vet att ankaret är slumpmässigt. Enkel varning eller ekonomisk belöning för precision minskar den sällan nämnvärt; den bäst belagda motstrategin är att aktivt formulera skäl till varför ankaret kan vara fel.",
    qs: [
      {
        q: "Vad visar utfallet i Tversky och Kahnemans försök från 1974 främst?",
        opts: [
          "Att deltagarna blandade ihop FN:s medlemsantal med sannolikheten på ett lyckohjul.",
          "Att kunniga deltagare kunde ignorera slumpade siffror helt när de motiverades.",
          "Att även ett uppenbart irrelevant startvärde drar människors uppskattningar mot sig.",
          "Att försökspersonerna regelmässigt överskattade justeringen och hamnade på motsatt sida."
        ],
        ans: 2,
        exp: "Hjulet var slumpmässigt men skilde medianerna åt med 20 procentenheter (25 % mot 45 %)."
      },
      {
        q: "Varför räknar texten förankringseffekten som en heuristik snarare än en 'okunskapsbias'?",
        opts: [
          "Därför att effekten består även när människor är medvetna om att startvärdet är slumpmässigt.",
          "Därför att den bara förekommer hos experter som arbetar under tidspress.",
          "Därför att den helt försvinner så fort man erbjuder en belöning för rätt svar.",
          "Därför att den enbart uppstår i matematiska uppgifter som saknar facit."
        ],
        ans: 0,
        exp: "Texten anger att effekten kvarstår även när människor känner till att ankaret är slumpmässigt."
      },
      {
        q: "Vilken strategi framhålls i texten som mest effektiv för att dämpa förankringseffekten?",
        opts: [
          "Att få en tydlig förvarning om att förankring kan förekomma.",
          "Att utlova en bonus till den som gissar närmast det sanna värdet.",
          "Att upprepa gissningen snabbt innan man hinner tvivla.",
          "Att medvetet leta efter argument som talar emot ankaret."
        ],
        ans: 3,
        exp: "Enligt texten är den bäst belagda motstrategin att aktivt formulera skäl till varför ankaret kan vara fel."
      },
      {
        q: "Hur stor skillnad i procentenheter skilde de två gruppernas medianuppskattningar åt?",
        opts: [
          "15 procentenheter.",
          "20 procentenheter.",
          "45 procentenheter.",
          "55 procentenheter."
        ],
        ans: 1,
        exp: "Skillnaden mellan 45 procent och 25 procent är 20 procentenheter."
      }
    ]
  },
  {
    title: "Bekräftelsebias och Wasons logiktest",
    text: "Människor har en stark benägenhet att söka uppgifter som stödjer deras befintliga antaganden snarare än att testa dem mot motbevis. Den brittiske psykologen Peter Cathcart Wason konstruerade två klassiska uppgifter som synliggjorde detta. I 2–4–6-testet från 1960 fick försökspersonerna veta att en dold regel styrde talföljder på tre tal. Regeln var helt enkelt 'godtycklig stigande följd', men de flesta gissade snävare regler – som jämna tal med steget två – och prövade nästan bara exempel som bekräftade den egna idén. Sex år senare skapade han fyrkortstestet (Wason selection task). Deltagarna ser fyra kort med en bokstav eller siffra på framsidan och ombeds pröva regeln: 'Om ett kort har en vokal på ena sidan har det ett jämnt tal på andra sidan.' Vid korten A, D, 4 och 7 måste man vända A (för att se om det döljer ett udda tal) och 7 (för att se om det döljer en vokal), men endast omkring tio procent löste den abstrakta uppgiften korrekt. Intressant nog blir träffsäkerheten betydligt högre när samma logiska struktur kläs i en välkänd social regel, exempelvis att kontrollera om någon bryter mot en åldersgräns.",
    qs: [
      {
        q: "Vilket misstag gjorde de flesta deltagarna i 2–4–6-testet enligt texten?",
        opts: [
          "De vägrade att formulera någon hypotes innan de sett fem talföljder.",
          "De prövade främst exempel som bekräftade deras snävare gissning i stället för att försöka motbevisa den.",
          "De blandade ihop stigande följder med fallande följder.",
          "De utgick från att regeln var slumpvis ändrad mellan varje försök."
        ],
        ans: 1,
        exp: "Deltagarna formulerade för snäva regler och testade nästan bara positiva, bekräftande exempel."
      },
      {
        q: "Varför måste man vända kortet med siffran 7 i exemplet A, D, 4, 7?",
        opts: [
          "För att visa att alla udda tal automatiskt sitter ihop med konsonanter.",
          "För att bevisa att regeln gäller för alla jämna tal.",
          "För att räkna ut hur många vokaler som finns totalt i leken.",
          "För att utesluta det falsifierande fallet att en vokal sitter på baksidan av ett udda tal."
        ],
        ans: 3,
        exp: "Ett udda tal med vokal på baksidan skulle motbevisa regeln 'vokal -> jämnt tal'."
      },
      {
        q: "Vad händer med lösningsgraden när fyrkortstestet formuleras som en social regel?",
        opts: [
          "Deltagarna blir betydligt bättre på att identifiera rätt kort att kontrollera.",
          "Resultaten sjunker under tio procent eftersom känslor tar över.",
          "Uppgiften blir olöslig eftersom sociala regler inte är logiska.",
          "Ingen skillnad syns, vilket visar att sammanhang saknar betydelse."
        ],
        ans: 0,
        exp: "Texten anger att träffsäkerheten ökar markant när logiken kläs i en välkänd social kontext."
      },
      {
        q: "Vad vore en logiskt onödig åtgärd enligt den beskrivna regeln 'vokal -> jämnt tal'?",
        opts: [
          "Att vända på kortet A.",
          "Att vända på kortet 7.",
          "Att vända på kortet 4.",
          "Att pröva en följd som inte följer ens första hypotes."
        ],
        ans: 2,
        exp: "Regeln säger inget om vad som måste stå bakom ett jämnt tal (4) – både vokal och konsonant är tillåtet."
      }
    ]
  },
  {
    title: "Ebbinghaus glömskekurva och återinlärning",
    text: "Hur snabbt bleknar ett nytt minne? År 1885 publicerade den tyske psykologen Hermann Ebbinghaus boken Über das Gedächtnis efter att under lång tid ha använt sig själv som enda försöksperson. För att undvika att tidigare associationer underlättade inlärningen konstruerade han omkring 2 300 meningslösa stavelser, bestående av två konsonanter runt en vokal. Han läste listorna i jämn takt tills han kunde rabbla dem felfritt, väntade en bestämd tid och mätte sedan hur stor andel av den ursprungliga inlärningstiden han sparade vid återinlärning. Denna 'besparing' sjönk brantast direkt i början: efter omkring tjugo minuter sparade han cirka 58 procent, efter en timme krävdes redan ungefär halva det ursprungliga arbetet igen, och efter 24 timmar hade besparingen fallit till 33,7 procent. Därefter planade kurvan ut kraftigt. Samma mönster replikerades 2015 av forskarna Murre och Dros, också med en enskild deltagare. Viktigt är dock att 33,7 procents besparing inte ska feltolkas som att exakt lika mycket innehåll 'finns kvar' ordagrant, utan som att återinlärningen gick snabbare. Dessutom fann Ebbinghaus att 38 repetitioner utspridda över tre dagar gav lika god effekt som 68 sammanpressade under en enda dag.",
    qs: [
      {
        q: "Varför använde Ebbinghaus meningslösa stavelser i sina experiment?",
        opts: [
          "För att förhindra att förkunskaper och ordassociationer snedvred mätningen av minnet.",
          "För att visa att hjärnan inte kan lagra verkliga ord längre än ett dygn.",
          "För att tvinga sig själv att öva på uttal i hög hastighet.",
          "För att göra experimentet roligare för de många deltagarna."
        ],
        ans: 0,
        exp: "Meningslösa stavelser valdes för att undvika att tidigare associationer underlättade inlärningen."
      },
      {
        q: "Vilken vanlig feltolkning av Ebbinghaus siffror varnar texten för?",
        opts: [
          "Att glömskan skulle gå snabbast mellan dag sju och dag trettio.",
          "Att experimentet saknade mätbara tidsintervall.",
          "Att siffran 33,7 procent skulle betyda exakt den andel fakta man ordagrant kan återge.",
          "Att utspridd repetition skulle vara mindre effektiv än intensivplugg."
        ],
        ans: 2,
        exp: "33,7 procent anger tidsbesparingen vid återinlärning, inte en exakt andel ordagrant kvarvarande fakta."
      },
      {
        q: "Vad visade Ebbinghaus jämförelse mellan 38 och 68 repetitioner?",
        opts: [
          "Att repetition saknar betydelse efter första dygnet.",
          "Att repetitioner fördelade över flera dagar är betydligt mer tidseffektiva än att samla dem på en dag.",
          "Att man måste öka antalet repetitioner med 30 för varje ny vecka.",
          "Att intensivplugg fungerar bäst för meningslösa stavelser men sämre för texter."
        ],
        ans: 1,
        exp: "38 utspridda repetitioner över tre dagar motsvarade 68 sammanpressade under en dag."
      },
      {
        q: "Vilken metodbegränsning delade både originalstudien från 1885 och replikationen från 2015?",
        opts: [
          "Båda saknade kontrollerad uppläsningstakt.",
          "Båda utfördes i mörker utan skriftligt material.",
          "Båda mätte bara minnet under de första tjugo minuterna.",
          "Båda byggde på en enda försöksperson."
        ],
        ans: 3,
        exp: "Texten anger uttryckligen att både Ebbinghaus och Murre & Dros testade en enskild deltagare."
      }
    ]
  },
  {
    title: "Arbetsminnets magiska siffra – sju eller fyra?",
    text: "År 1956 publicerade Harvardpsykologen George A. Miller en av psykologihistoriens mest citerade artiklar: 'The Magical Number Seven, Plus or Minus Two'. Miller sammanfattade en rad försök där människor bedömde ljudtoner eller upprepade korta sekvenser och påpekade att den omedelbara minnes- och bearbetningskapaciteten tycktes kretsa kring sju enheter – ofta mellan fem och nio. En nyckelinsikt var begreppet 'chunking', eller omgruppering: genom att slå ihop enskilda siffror eller bokstäver till meningsfulla block, exempelvis telefonnumrets riktnummer eller kända förkortningar, kan vi hålla betydligt mer råinformation aktiv samtidigt. Decennier senare ifrågasattes dock siffran sju som mått på rent lagringsutrymme. År 2001 argumenterade kognitionsforskaren Nelson Cowan för att när man hindrar försökspersoner från att gruppera om och tyst upprepa materialet ligger den rena kapacitetsgränsen i uppmärksamhetens fokus snarare kring cirka fyra chunks. De två resultaten står inte nödvändigtvis i skarp motsättning: vardagens sju siffror bygger ofta på att vi aktivt kombinerar arbetsminne med tyst repetition och stöd från långtidsminnet, medan fyra fångar det omedelbara flödet utan sådana knep.",
    qs: [
      {
        q: "Vad innebär begreppet 'chunking' enligt texten?",
        opts: [
          "Att stänga av uppmärksamheten för att skydda långtidsminnet.",
          "Att upprepa samma siffra i snabb takt utan paus.",
          "Att radera gammal information för att ge plats åt en enskild ny ton.",
          "Att bunta ihop enskilda tecken till större, meningsfulla enheter."
        ],
        ans: 3,
        exp: "Chunking definieras som omgruppering där enskilda delar slås ihop till meningsfulla block."
      },
      {
        q: "Vad skilde Nelson Cowans slutsats från 2001 från den populära tolkningen av Millers artikel?",
        opts: [
          "Cowan visade att långtidsminnet endast rymmer fyra fakta.",
          "Cowan hävdade att den rena lagringsgränsen snarare är omkring fyra enheter när repetition och omgruppering hindras.",
          "Cowan fann att människor klarar nio orelaterade enheter utan strategi.",
          "Cowan avvisade helt att mänskligt arbetsminne har någon övre gräns."
        ],
        ans: 1,
        exp: "Cowan (2001) satte gränsen för rent lagringsutrymme i uppmärksamhetsfokus kring fyra chunks."
      },
      {
        q: "Hur förklarar texten att både siffran fyra och siffran sju kan vara rimliga?",
        opts: [
          "Människors arbetsminne växte kraftigt mellan 1956 och 2001.",
          "Millers resultat gällde bara barn medan Cowans gällde äldre.",
          "Vardagsresultat kring sju bygger ofta på att tyst repetition och långtidsminnesstöd hjälper arbetsminnet.",
          "Hjärnan använder fyra enheter för syn och sju för känsel."
        ],
        ans: 2,
        exp: "Utan repetition och omgruppering framträder en lägre ren gräns kring fyra enheter."
      },
      {
        q: "Vilket påstående stämmer bäst med textens beskrivning av Millers artikel?",
        opts: [
          "Den blev mycket citerad och pekade på ett ungefärligt spann mellan fem och nio enheter.",
          "Den bevisade att inga minnestekniker kan öka mängden råinformation vi håller aktiv.",
          "Den publicerades först 2001 efter årtionden av opublicerade tester.",
          "Den drog slutsatsen att telefonnummer aldrig bör delas in i block."
        ],
        ans: 0,
        exp: "Artikeln från 1956 talade om 'sju plus/minus två', alltså fem till nio, och nämnde chunking."
      }
    ]
  },
  {
    title: "Åskådareffekten i laboratoriet och på gatan",
    text: "En av socialpsykologins mest kända teorier – åskådareffekten – växte fram ur John Darleys och Bibb Latanés experiment 1968. När försökspersoner hörde en annan deltagare få ett simulerat anfall över snabbtelefon sökte 85 procent hjälp om de trodde sig vara ensamma lyssnare, 62 procent om de trodde att en ytterligare person hörde, och bara 31 procent om de trodde att fyra andra också lyssnade. Förklaringen var ansvarsdiffusion: varje individs upplevda skyldighet minskar när fler är närvarande. Bilden av passiva folkmassor fick dock en kraftig motvikt när Richard Philpot och kollegor 2020 granskade 219 verkliga övervakningsfilmer av offentliga konflikter från tre länder. I 90,9 procent av fallen ingrep minst en förbipasserande, och i genomsnitt agerade 3,76 personer per händelse. Än viktigare ökade sannolikheten att offret faktiskt fick hjälp ju fler åskådare som var på plats. Studien motsäger inte nödvändigtvis att varje enskild individs benägenhet att ingripa kan sjunka i grupp; skillnaden är att laboratoriemiljöns isolerade, mångtydiga situation utan ögonkontakt skiljer sig från synliga gatumiljöer – och att fler närvarande ändå ger fler potentiella hjälpare.",
    qs: [
      {
        q: "Hur förändrades hjälpsökandet i Darleys och Latanés försök 1968 när gruppen blev större?",
        opts: [
          "Andelen steg från 31 till 85 procent när fyra andra lyssnare lades till.",
          "Andelen förblev oförändrad kring 62 procent oavsett gruppstorlek.",
          "Andelen sjönk från 85 procent i ensamhet till 31 procent med fyra andra lyssnare.",
          "Ingen sökte hjälp så länge kommunikationen skedde via snabbtelefon."
        ],
        ans: 2,
        exp: "Siffrorna var 85 % ensam, 62 % med en annan lyssnare och 31 % med fyra andra."
      },
      {
        q: "Vilket resultat framkom i Philpots och kollegors genomgång av övervakningsfilmer från 2020?",
        opts: [
          "Förbipasserande ingrep i ungefär vart tionde bråk.",
          "Ingripanden skedde bara när det fanns färre än tre personer på gatan.",
          "Kulturella skillnader gjorde att endast ett av länderna visade hjälpsamhet.",
          "Minst en person grep in i 90,9 procent av konflikterna, och chansen till hjälp steg med fler åskådare."
        ],
        ans: 3,
        exp: "I 90,9 % av de 219 klippen ingrep minst en person, med ett snitt på 3,76 ingripande personer."
      },
      {
        q: "Varför menar texten att studierna från 1968 och 2020 inte nödvändigtvis motsäger varandra helt?",
        opts: [
          "De mäter olika nivåer och situationer: individuell passivitet i en isolerad labbmiljö kontra faktisk chans att någon hjälper i en synlig offentlig miljö.",
          "Övervakningsfilmerna filmade enbart skådespelare som kände varandra.",
          "Darley och Latané studerade aldrig fler än två deltagare samtidigt.",
          "Philpot undersökte endast olyckor som skedde inomhus."
        ],
        ans: 0,
        exp: "Även om individens sannolikhet sjunker kan gruppens samlade chans att någon ingriper öka."
      },
      {
        q: "Vad avses med 'ansvarsdiffusion' i sammanhanget?",
        opts: [
          "Att en person tappar minnet av händelsen när många talar samtidigt.",
          "Att den enskildes känsla av ansvar tunnas ut när fler personer delar situationen.",
          "Att myndigheter sprider ut poliser över större geografiska ytor.",
          "Att kameror gör att människor inte längre vågar ingripa."
        ],
        ans: 1,
        exp: "Ansvarsdiffusion innebär att upplevd skyldighet att agera minskar per person när fler närvarar."
      }
    ]
  },
  {
    title: "Dunning–Kruger-effekten under lupp",
    text: "År 1999 publicerade Justin Kruger och David Dunning en uppmärksammad studie som påstod att personer med låg kompetens på ett område också saknar förmågan att inse sina brister, vilket leder till kraftigt uppblåsta självskattningar. Effekten fick snabbt stort genomslag i populärvetenskapen som förklaring till allt från självsäkra amatörer till politiska debatter. Metodkritiska forskare har dock länge påpekat att den karakteristiska grafen kan uppstå av helt andra, statistiska skäl. Redan 2002 lyfte Krueger och Mueller – och senare Gilles Gignac och Marcin Zajenkowski 2020 – fram kombinationen av en allmän 'bättre än genomsnittet'-effekt och regression mot medelvärdet. Eftersom självskattningar aldrig korrelerar perfekt med verkliga provresultat på grund av mätfel och begränsad självkännedom, kommer personer med mycket låga poäng matematiskt sett att i snitt gissa högre än sitt utfall, medan toppresterande gissar lägre. Gignac och Zajenkowski fann i data om intelligens ingen större felbedömning i den nedre änden än i den övre. Samtidigt fortsätter debatten om mätmetoder och om psykologiska faktorer ändå bidrar, men studien visar hur försiktig man bör vara med att tolka statistiska kurvor som rena psykologiska fenomen.",
    qs: [
      {
        q: "Vilken huvudtes drev Kruger och Dunning i sin ursprungliga studie från 1999?",
        opts: [
          "Att personer med hög kompetens alltid överskattar sina kunskaper mest.",
          "Att låg kompetens ofta åtföljs av bristande förmåga att upptäcka den egna bristen.",
          "Att självskattning och provresultat alltid korrelerar perfekt hos vuxna.",
          "Att alla försökspersoner medvetet ljuger om sina testresultat."
        ],
        ans: 1,
        exp: "Originaltesen var att låg förmåga gör det svårare att känna igen brister, vilket ger överskattning."
      },
      {
        q: "Vilken statistisk förklaring förde kritiker fram till det välkända kurvmönstret?",
        opts: [
          "Regression mot medelvärdet i kombination med en generell 'bättre än genomsnittet'-effekt.",
          "Att endast högutbildade deltog i testen år 2020.",
          "Att provet hade för få deltagare för att beräkna ett medelvärde.",
          "Att medelvärdet alltid stiger när man upprepar ett IQ-test."
        ],
        ans: 0,
        exp: "Imperfekt korrelation och mätfel drar automatiskt gissningar mot mitten från båda ändar."
      },
      {
        q: "Vad kom Gignac och Zajenkowski (2020) fram till när de analyserade självskattad och uppmätt intelligens?",
        opts: [
          "Att lågpresterande var dubbelt så pricksäkra som högpresterande.",
          "Att inget samband över huvud taget existerar mellan självbild och verklighet.",
          "Att storleken på felbedömningen inte var större i den lägre änden än i den övre.",
          "Att effekten bara gällde fysiska sporter och inte kognitiva test."
        ],
        ans: 2,
        exp: "Enligt texten fann de inte någon större felbedömning bland dem med lägre resultat än bland dem med högre."
      },
      {
        q: "Vilken övergripande lärdom drar texten av forskningsdebatten?",
        opts: [
          "Att man bör sluta använda självskattningar i all samhällsvetenskap.",
          "Att Kruger och Dunnings studie aldrig har haft något genomslag utanför universiteten.",
          "Att all debatt numera är avslutad och bevisad i en enda riktning.",
          "Att man måste vara försiktig innan man översätter en statistisk kurva direkt till en psykologisk egenskap."
        ],
        ans: 3,
        exp: "Avslutningen varnar för att förhastat tolka statistiska mönster som rena psykologiska fenomen."
      }
    ]
  },
  {
    title: "De svaga bandens styrka",
    text: "Man kan lätt tro att våra närmaste vänner är de som hjälper oss mest när vi söker arbete. År 1973 utmanade sociologen Mark Granovetter den tanken i en studie av 282 män i Boston-området. Bland dem som fått sitt jobb via en personlig kontakt hade endast 16,7 procent träffat kontakten ofta. Omkring 55,6 procent såg personen ibland och hela 27,8 procent sällan – ungefär en gång per år eller mer sällan. Granovetters förklaring är nätverkets struktur: nära vänner rör sig oftast i samma kretsar, läser samma nyheter och hör om samma lediga tjänster som du själv. En ytlig bekant utgör däremot en bro till en annan social grupp med information som annars inte hade nått dig. Under lång tid kritiserades dock teorin för att bygga på ett litet urval som bara visade samband, inte orsak. År 2022 prövades den i ett femårigt randomiserat experiment på LinkedIn med omkring 20 miljoner användare. Resultatet gav kausalt stöd åt teorin: svagare kontakter ledde till högre jobbrörlighet än starka – men kurvan var omvänt U-formad, med störst effekt kring måttligt svaga band med ungefär tio gemensamma kontakter.",
    qs: [
      {
        q: "Varför leder ytliga bekanta enligt Granovetter ofta till fler nya jobbtips än nära vänner?",
        opts: [
          "De överbryggar skilda sociala kretsar och förmedlar därför ny information som den egna gruppen saknar.",
          "De är alltid beredda att ge bort sina egna anställningar till främlingar.",
          "De har högre utbildningsnivå än personer i den egna familjen.",
          "De läser färre platsannonser och litar enbart på slumpen."
        ],
        ans: 0,
        exp: "Nära vänner delar samma informationsflöde, medan svaga band fungerar som broar till andra kretsar."
      },
      {
        q: "Hur stor andel av jobbkontakterna i Granovetters studie (1973) var personer som deltagaren såg ofta?",
        opts: [
          "55,6 procent.",
          "27,8 procent.",
          "Exakt 50 procent.",
          "16,7 procent."
        ],
        ans: 3,
        exp: "Endast 16,7 % träffades ofta, 55,6 % ibland och 27,8 % sällan."
      },
      {
        q: "Vilken viktig nyans tillförde LinkedIn-experimentet från 2022?",
        opts: [
          "Att starka band helt saknar betydelse för all karriärutveckling.",
          "Att teorin inte gick att bevisa eftersom ingen bytte jobb på fem år.",
          "Att sambandet är omvänt U-format, där måttligt svaga kontakter fungerar bäst.",
          "Att helt okända personer utan några gemensamma vänner gav starkast effekt."
        ],
        ans: 2,
        exp: "Optimum låg vid måttligt svaga kontakter (runt tio gemensamma bekanta), inte vid helt främmande band."
      },
      {
        q: "Vad var den största metodologiska begränsningen hos Granovetters ursprungliga studie?",
        opts: [
          "Den pågick i tjugo år och tappade kontakten med hälften av Boston.",
          "Den var liten och visade endast samband, inte ett bevisat orsakssamband.",
          "Den genomfördes enbart digitalt via algoritmer.",
          "Den skilde inte alls på hur ofta man träffade sina kontakter."
        ],
        ans: 1,
        exp: "Texten anger att urvalet var litet och korrelationellt, medan 2022 års studie prövade kausaliteten."
      }
    ]
  },
  {
    title: "Allmänningens dilemma och självstyrande samarbete",
    text: "I en inflytelserik essä i Science 1968 beskrev biologen Garrett Hardin 'allmänningens tragedi'. Han bad läsaren föreställa sig en betesmark öppen för alla herdar. Varje herde som lägger till ett djur får hela försäljningsintäkten själv (+1), medan kostnaden för överbetning delas av alla (endast en bråkdel av −1). För den enskilda rationella herden lönar det sig därför alltid att utöka hjorden – tills marken kollapsar för samtliga. Hardin påpekade senare själv att han borde ha skrivit 'den oreglerade allmänningens tragedi', men slutsatsen som ofta drogs var att gemensamma resurser bara kan räddas genom privatisering eller central statlig styrning. Statsvetaren Elinor Ostrom utmanade den dogmen. I boken Governing the Commons (1990) och genom fältstudier av bland annat grundvattenbassänger i Kalifornien, betesmarker, skogar och fiskebestånd visade hon att lokala användare ofta själva utformar hållbara regler och sanktioner mot fripassagerare. När rättigheter är tydliga, beslutsprocesser är förankrade och staten erkänner gruppens rätt att organisera sig, kan gemensam förvaltning fungera lika väl – ibland bättre – än både marknad och central kontroll. För detta tilldelades Ostrom Ekonomipriset till Alfred Nobels minne 2009.",
    qs: [
      {
        q: "Varför leder en helt oreglerad betesmark enligt Hardins resonemang till överutnyttjande?",
        opts: [
          "Därför att boskap automatiskt växer snabbare på delade ytor.",
          "Därför att alla herdar får betala straffskatt för varje djur de tar bort.",
          "Därför att marken bara tål att användas av en enda familj i taget.",
          "Därför att vinsten av ytterligare ett djur tillfaller individen medan skadan sprids på hela gruppen."
        ],
        ans: 3,
        exp: "Skeva incitament (+1 privat nytta, delad kostnad) gör överbetning rationell för individen."
      },
      {
        q: "Vad syftade Hardin på med sitt senare tillägg om 'den oreglerade allmänningen'?",
        opts: [
          "Att betesmarker alltid förstörs oavsett vilka lagar som införs.",
          "Att han ångrade exemplet eftersom betesdjur inte förstör mark.",
          "Att kärnan i problemet är avsaknaden av regler och begränsningar, inte gemensamt bruk i sig.",
          "Att enbart statliga jordbruk kan kallas allmänningar."
        ],
        ans: 2,
        exp: "Det är frånvaron av styrning och fritt tillträde som driver tragedin, inte nödvändigtvis delat ägande."
      },
      {
        q: "Hur motbevisade Elinor Ostrom den gängse uppfattningen att gemensamma resurser alltid missköts?",
        opts: [
          "Genom att visa att privatisering aldrig har fungerat i något land.",
          "Genom empiriska studier av hur lokala grupper skapar fungerande regler och kontroll utan vare sig privatisering eller centralstyrning.",
          "Genom att argumentera för att naturresurser är oändliga.",
          "Genom att föreslå att domstolar ska förbjuda allt lokalt samarbete."
        ],
        ans: 1,
        exp: "Ostroms forskning visade att användare kan samarbeta hållbart via gemensamma institutioner och regler."
      },
      {
        q: "Vilket villkor nämns i texten som gynnsamt för fungerande lokal självförvaltning?",
        opts: [
          "Tydliga regler och att omvärlden respekterar gruppens rätt att organisera sig.",
          "Att ingen får reda på vem som tar mest ur resursen.",
          "Att staten sätter ett högt fast pris på allt fiske och tar över alla beslut.",
          "Att antalet användare hålls helt hemligt."
        ],
        ans: 0,
        exp: "Tydliga rättigheter, förankrade beslut och erkänd rätt att organisera sig lyfts fram som viktiga faktorer."
      }
    ]
  },
  {
    title: "Hawthorneeffekten – mellan läroboksmyten och originaldata",
    text: "Mellan 1924 och 1932 genomfördes en serie uppmärksammade arbetsplatsstudier vid Western Electrics fabrik Hawthorne Works utanför Chicago. Inledningsvis testades hur belysningens styrka påverkade monteringsarbetet. Enligt den klassiska läroboksversionen steg produktiviteten både när ljuset skruvades upp och när det sänktes, vilket tolkades som att arbetarna arbetade hårdare helt enkelt för att de kände sig sedda av forskarna. Begreppet 'Hawthorneeffekten' myntades 1953 av John R. P. French, och tolkningen spreds även genom Elton Mayos och Henry Landsbergers arbeten. År 2011 gick dock ekonomerna Steven Levitt och John List tillbaka till de ursprungliga belysningsdata och granskade dem statistiskt på nytt. De konstaterade att många av de dramatiska mönster som ofta återberättas i läroböcker saknar stöd i rådata och närmast kan liknas vid skrönor. Någon omedelbar produktionsökning just den dag ljuset ändrades fanns inte; däremot såg de små tecken på en svag och fördröjd ökning dagarna efter en förändring – mindre än en procent per standardavvikelse i artificiellt ljus. Slutsatsen nyanserar alltså en av metodlärans mest berömda effekter.",
    qs: [
      {
        q: "Vad innebär den klassiska beskrivningen av Hawthorneeffekten?",
        opts: [
          "Att starkt solljus alltid halverar arbetsmoralen på fabriker.",
          "Att människors beteende och prestation påverkas av vetskapen om att de studeras.",
          "Att ekonomisk bonus saknar effekt på industriproduktion.",
          "Att fabriksarbete alltid fungerar bäst i skymning."
        ],
        ans: 1,
        exp: "Den traditionella tolkningen säger att ökad uppmärksamhet och känslan av att bli studerad höjer prestationen."
      },
      {
        q: "Vad visade Levitts och Lists omvärdering från 2011 av de ursprungliga belysningsdata?",
        opts: [
          "Att effekten var tio gånger starkare än läroböckerna hävdat.",
          "Att inga data över huvud taget bevarats från 1920-talet.",
          "Att de klassiskt återgivna mönstren inte stämde med rådata, även om mycket svaga och fördröjda spår syntes.",
          "Att fabrikens belysning aldrig ändrades under försöksperioden."
        ],
        ans: 2,
        exp: "Många populära påståenden avfärdades som obelagda, medan spår under 1 % per standardavvikelse artificiellt ljus noterades."
      },
      {
        q: "När och av vem myntades själva termen 'Hawthorneeffekten'?",
        opts: [
          "År 1924 av fabrikens direktör i Chicago.",
          "År 2011 av Steven Levitt och John List.",
          "År 1928 av Henry Landsberger.",
          "År 1953 av John R. P. French."
        ],
        ans: 3,
        exp: "Texten anger att John R. P. French myntade begreppet 1953, alltså långt efter studierna."
      },
      {
        q: "Vilken praktisk lärdom för samhällsvetenskaplig undervisning ligger närmast textens budskap?",
        opts: [
          "Även berömda klassiska studier bör återgranskas mot sina ursprungliga rådata.",
          "Experiment i fabriker är alltid oetiska och värdelösa.",
          "Statistiska analyser bör undvikas när man studerar mänskliga relationer.",
          "Läroböcker bör aldrig nämna studier äldre än tio år."
        ],
        ans: 0,
        exp: "Fallstudien illustrerar vikten av att kontrollera populära återberättelser mot primärdata."
      }
    ]
  },
  {
    title: "Självuppfyllande profetior och Pygmalioneffekten",
    text: "Sociologen Robert K. Merton myntade 1948 begreppet självuppfyllande profetia: en ursprungligen falsk definition av en situation som framkallar nya beteenden, vilka i sin tur gör den falska tron sann. Hans klassiska exempel var banken Last National Bank under bankchefen Cartwright Millingville 1932. Även om banken är fullt solvent leder ett falskt rykte om obestånd till att spararna ställer sig i kö för att ta ut sina pengar samtidigt – vilket faktiskt driver banken i konkurs. Tjugo år senare testade Robert Rosenthal och Lenore Jacobson en närliggande tanke i klassrummet, den så kallade Pygmalioneffekten. Efter ett maskerat IQ-test pekades cirka tjugo procent av eleverna på en grundskola i Kalifornien slumpvis ut som 'intellektuella blomstrare'. Lärarna kände inte till lottningen. När eleverna testades igen ett år senare hade de utpekade i genomsnitt ökat med omkring 12,2 IQ-poäng mot 8,4 för övriga, med störst statistiskt signifikant skillnad i årskurs ett och två. Studien har dock kritiserats för metodsvagheter och blandad replikerbarhet; senare översikter menar att lärares förväntningar oftast speglar elevernas faktiska nivå, men att smärre effekter av felaktiga förväntningar ändå kan förekomma.",
    qs: [
      {
        q: "Varför blir en bankrusning enligt Mertons exempel en självuppfyllande profetia?",
        opts: [
          "Därför att spararnas agerande på ett falskt rykte självt framkallar den konkurs de fruktade.",
          "Därför att bankchefer ofta gissar fel på ränteutvecklingen.",
          "Därför att pengar förlorar sitt värde så fort en kö bildas utomhus.",
          "Därför att en insolvent bank alltid räddas om bara ryktet tystnar."
        ],
        ans: 0,
        exp: "Banken var ursprungligen solvent; det var uttagen drivna av det falska ryktet som orsakade kollapsen."
      },
      {
        q: "Vad visade jämförelsen mellan de slumpvist utpekade eleverna och övriga i Rosenthals och Jacobsons studie?",
        opts: [
          "Att bara sjätteklassare förbättrade sina poäng.",
          "Att 'blomstrarna' i snitt ökade med 3,8 IQ-poäng mer än övriga, främst tydligt i de lägre årskurserna.",
          "Att kontrollgruppen minskade med i genomsnitt 8,4 IQ-poäng.",
          "Att lärarna genomskådade lottningen redan efter en vecka."
        ],
        ans: 1,
        exp: "12,2 minus 8,4 ger 3,8 poängs skillnad totalt, med signifikanta vinster i årskurs 1 och 2."
      },
      {
        q: "Hur beskriver texten nutida forskningens syn på Pygmalioneffekten i skolan?",
        opts: [
          "Den anses helt ogiltig i alla åldrar och länder.",
          "Den anses förklara hundra procent av alla betygsskillnader.",
          "Den ger aldrig några utslag hos yngre elever.",
          "Lärares förväntningar speglar oftast elevernas faktiska prestationer, men en liten självuppfyllande effekt kan kvarstå."
        ],
        ans: 3,
        exp: "Studien har kritiserats metodologiskt; nutida översikter talar om oftast träffsäkra förväntningar men små möjliga effekter."
      },
      {
        q: "Vad är den gemensamma nämnaren mellan Mertons bankexempel och Pygmalioneffekten?",
        opts: [
          "Båda handlar om banklagstiftning i Kalifornien.",
          "Båda utgår från att förväntningar aldrig kan påverka verkliga utfall.",
          "Båda visar hur en ogrundad föreställning via ändrat beteende kan bidra till att skapa sitt eget bevis.",
          "Båda genomfördes samma år av samma forskarpar."
        ],
        ans: 2,
        exp: "Tron påverkar beteendet hos aktörerna, vilket förändrar utfallet så att förväntningen verkar bekräftad."
      }
    ]
  },
  {
    title: "Panoptikon – från fängelseritning till samhällsmetafor",
    text: "I slutet av 1780-talet utformade den brittiske reformatorn och filosofen Jeremy Bentham ritningen till Panoptikon, publicerad 1791 under titeln Panopticon, or The Inspection House. Idén byggde delvis på hans bror Samuels cirkulära verkstadsplan i Ryssland: en rund byggnad där cellerna låg längs ytterväggen och ett övervakningstorn stod i mitten. Genom jalusier och ljussättning skulle fångarna aldrig veta exakt när en väktare faktiskt tittade, vilket enligt Bentham skulle få dem att följa reglerna av sig själva. Samtidigt betonade Bentham en aspekt som ofta hamnar i skymundan: allmänheten skulle ha insyn och granska fängelsechefen, som dessutom skulle driva verksamheten på kontrakt med ekonomiskt ansvar. När den franske filosofen Michel Foucault tog upp modellen i Övervakning och straff (1975) gjorde han Panoptikon till en kraftfull sinnebild för det moderna disciplinära samhället, där osäkerheten om ständig övervakning skapar självkontroll i skolor, sjukhus och fabriker. Forskare kring Bentham har dock invänt att Foucaults tolkning förenklar originalet genom att utelämna både kontraktssystemet och den offentliga kontrollen över själva övervakarna.",
    qs: [
      {
        q: "Vilken mekanism gjorde enligt Bentham övervakningen i Panoptikon så effektiv?",
        opts: [
          "Att varje fånge fick en personlig väktare inne i cellen.",
          "Att byggnaden saknade fönster och helt stängde ute dagsljuset.",
          "Att intagna aldrig kunde avgöra när de var iakttagna, vilket skapade självkontroll.",
          "Att väktarna ständigt talade med fångarna via högtalare."
        ],
        ans: 2,
        exp: "Osäkerheten om man observeras just nu gör att reglerna följs kontinuerligt."
      },
      {
        q: "Vilken sida av Benthams ursprungliga plan framhåller texten att Foucault utelämnade?",
        opts: [
          "Att cellerna var ordnade längs en cirkels ytterkant.",
          "Att fängelsechefen själv skulle stå under offentlig insyn och ekonomiskt kontraktsansvar.",
          "Att principen bara var tänkt för djurparker.",
          "Att inspirationen delvis kom från en verkstad i Ryssland."
        ],
        ans: 1,
        exp: "Bentham-forskare påpekar att Foucault utelämnade både kontraktssystemet och allmänhetens granskning av ledningen."
      },
      {
        q: "Hur använde Michel Foucault begreppet Panoptikon i boken från 1975?",
        opts: [
          "Som en allmän metafor för disciplinär kontroll och självkontroll i moderna institutioner.",
          "Som en teknisk byggnadsritning för nya motorvägstunnlar.",
          "Som ett argument för att återinföra offentliga straff på torg.",
          "Som en kritik mot att bibliotek lånar ut böcker gratis."
        ],
        ans: 0,
        exp: "Foucault gjorde arkitekturen till en abstrakt modell för det disciplinära samhällets sociala kontroll."
      },
      {
        q: "Vad bidrog Benthams bror Samuel med till idén?",
        opts: [
          "Han finansierade det största fängelset i London.",
          "Han skrev förordet till Foucaults bok 1975.",
          "Han oppfann jalusier i metall för privata hem.",
          "Han utformade en cirkulär arbetsplan för att övervaka arbetare i Ryssland."
        ],
        ans: 3,
        exp: "Texten anger att modellen delvis byggde på brodern Samuels cirkulära verkstadsplan i Ryssland."
      }
    ]
  },
  {
    title: "Socialt kapital: superlim och smörjmedel",
    text: "I boken Bowling Alone (2000) analyserade statsvetaren Robert Putnam det vikande föreningslivet i USA och populariserade begreppet socialt kapital – de sociala nätverk och normer om ömsesidighet och tillit som växer fram mellan människor. Putnam betonar att ett samhälle med många välmenande men isolerade individer inte automatiskt har högt socialt kapital. Hans kanske viktigaste distinktion går mellan två former. Bindande socialt kapital ('bonding') är inåtriktat och förstärker sammanhållningen i homogena grupper som familjer, nära vänkretsar eller slutna sällskap; Putnam liknar det vid sociologiskt superlim. Överbryggande socialt kapital ('bridging') är i stället utåtriktat och förbinder människor över klass-, ålders- och bakgrundsgränser – ett slags sociologisk WD-40 som hjälper individer vidare och bygger bredare samhällstillit. Båda formerna har värde, men Putnam framhåller en tydlig risk med obalans: extremt bindande kapital kan visserligen ge stark lojalitet och stöd inåt, men samtidigt skapa skarpa murar och fientlighet mot utomstående grupper.",
    qs: [
      {
        q: "Varför räcker det enligt texten inte med många dygdiga individer för att ett samhälle ska ha högt socialt kapital?",
        opts: [
          "Därför att dygdiga människor sällan betalar skatt.",
          "Därför att socialt kapital kräver att man bor i en storstad.",
          "Därför att bowlinghallar måste vara statligt ägda.",
          "Därför att socialt kapital sitter i förbindelserna, nätverken och tilliten mellan människor."
        ],
        ans: 3,
        exp: "Isolerade individer saknar de nätverk och ömsesidighetsnormer som utgör socialt kapital."
      },
      {
        q: "Vad illustrerar Putnams liknelse med 'sociologisk WD-40'?",
        opts: [
          "Överbryggande socialt kapital som smörjer relationer mellan skilda grupper i samhället.",
          "Bindande socialt kapital som låser fast människor vid en enda identitet.",
          "En metod för att minska antalet bilar i stadskärnor.",
          "Statliga subventioner till privata industriföretag."
        ],
        ans: 0,
        exp: "WD-40 står för bridging – utåtriktade band som underlättar kontakt över sociala gränser."
      },
      {
        q: "Vilken möjlig baksida kan alltför starkt bindande socialt kapital ha enligt texten?",
        opts: [
          "Att medlemmarna glömmer bort vilka som ingår i den egna familjen.",
          "Att stark lojalitet inåt kan föda exkludering och motvilja mot utomstående grupper.",
          "Att den ömsesidiga tilliten helt försvinner även inom den egna gruppen.",
          "Att föreningar tvingas öppna dörrarna för alla medborgare."
        ],
        ans: 1,
        exp: "Stark inåtriktad sammanhållning kan samtidigt skapa avstånd och antagonism mot andra grupper."
      },
      {
        q: "Vilken av följande situationer är det tydligaste exemplet på överbryggande socialt kapital?",
        opts: [
          "En sluten klubb för personer med exakt samma familjebakgrund och yrke.",
          "Ett hem där familjen aldrig umgås med grannarna.",
          "En ideell ungdomsverksamhet som för samman deltagare från olika stadsdelar och bakgrunder.",
          "Ett enskilt medlemskap i en nättjänst utan någon mänsklig kontakt."
        ],
        ans: 2,
        exp: "Överbryggande kapital kopplar ihop människor över sociala, ålders- eller bakgrundsgränser."
      }
    ]
  },
  {
    title: "Komparativa fördelar – varför även bäst i klassen handlar",
    text: "En vanlig missuppfattning är att ett land bara tjänar på utrikeshandel om det är bättre än sina handelspartners på att producera vissa varor. År 1817 visade ekonomen David Ricardo att även ett land som är effektivare på allt tjänar på att specialisera sig. I sitt klassiska räkneexempel behövde England 100 arbetare för att tillverka en enhet tyg och 120 för en enhet vin, medan Portugal behövde 90 för tyg och 80 för vin. Portugal hade alltså absolut fördel i båda varorna. Men se på alternativkostnaden: att tillverka en enhet tyg kostar England ungefär 0,83 enheter vin (100/120), medan samma tyg kostar Portugal 1,13 enheter vin (90/80). England har därför en komparativ fördel i tyg och Portugal i vin (där alternativkostnaden är 0,89 mot Englands 1,20 tyg). Utan handel använder länderna tillsammans 390 arbetare (220 + 170) för 2 tyg och 2 vin; specialiserar de sig helt blir resultatet 2,2 tyg och 2,125 vin med exakt samma arbetskraft. Samtidigt vilar modellen på starka förenklingar: bara en produktionsfaktor (arbete), inga transportkostnader, orörligt kapital över gränser och ingen hänsyn till hur vinster och förluster fördelas mellan olika yrkesgrupper.",
    qs: [
      {
        q: "Varför bör Portugal enligt Ricardos exempel ändå importera tyg från England?",
        opts: [
          "Därför att England kan tillverka tyg med färre arbetare än Portugal.",
          "Därför att England har lägre alternativkostnad för tyg mätt i vin än Portugal har.",
          "Därför att Portugal saknar tillgång till arbetskraft för textilproduktion.",
          "Därför att vin inte går att lagra under sjötransporter."
        ],
        ans: 1,
        exp: "Att avstå från 0,83 vin per tyg är billigare än Portugals alternativkostnad på 1,13 vin."
      },
      {
        q: "Vad blir den sammanlagda produktionen om båda länderna specialiserar sig helt med sina 220 respektive 170 arbetare?",
        opts: [
          "Exakt 2,0 enheter tyg och 2,0 enheter vin.",
          "2,0 enheter tyg och 2,5 enheter vin.",
          "1,8 enheter tyg och 2,125 enheter vin.",
          "2,2 enheter tyg och 2,125 enheter vin."
        ],
        ans: 3,
        exp: "220/100 = 2,2 tyg i England och 170/80 = 2,125 vin i Portugal."
      },
      {
        q: "Vad skiljer en 'absolut fördel' från en 'komparativ fördel'?",
        opts: [
          "Absolut fördel handlar om lägre total resursåtgång, medan komparativ fördel handlar om lägre alternativkostnad.",
          "Komparativ fördel kräver att ett land inte exporterar några varor alls.",
          "Absolut fördel existerar bara när transportkostnaderna är noll.",
          "De två begreppen betyder exakt samma sak."
        ],
        ans: 0,
        exp: "Portugal är absolut effektivare i båda varor, men England har komparativ fördel i tyg via lägre alternativkostnad."
      },
      {
        q: "Vilken begränsning i Ricardos modell nämns i textens avslutning?",
        opts: [
          "Den bortser från fördelningseffekter mellan yrkesgrupper samt från transportkostnader.",
          "Den förutsätter att länderna redan använder exakt samma valuta.",
          "Den tillåter tio olika produktionsfaktorer i en och samma ekvation.",
          "Den antar att arbetare inte kan byta yrke inom sitt eget land."
        ],
        ans: 0,
        exp: "Modellen räknar endast med arbete, bortser från transportkostnader, kapitalrörlighet och inkomstfördelning."
      }
    ]
  },
  {
    title: "Greshams lag – när sämre mynt stannar i omlopp",
    text: "Uttrycket 'dåliga pengar driver ut bra pengar' kallas Greshams lag efter den engelske finansmannen sir Thomas Gresham, som under 1500-talet gav råd till drottning Elisabet I om landets försämrade mynt. Principen var dock känd långt tidigare: den grekiske dramatikern Aristofanes använde den som liknelse i pjäsen Grodorna, Nicole Oresme analyserade den på 1300-talet och Nicolaus Copernicus beskrev den i en avhandling 1526. Kärnan är att när lagstiftning tvingar två sorters pengar att gälla till exakt samma nominella värde – exempelvis ett silverrikt mynt och ett utspätt eller avfilat mynt – agerar hushåll och köpmän rationellt. Man betalar räkningar med de övervärderade 'dåliga' mynten och sparar, smälter ned eller exporterar de undervärderade 'goda' mynten vars metallvärde är högre. En avgörande detalj glöms ofta bort i vardagsdebatten: effekten uppstår bara vid lagstadgad lika kurs eller prisreglering. När växelkurser och priser i stället får flyta fritt vägrar säljare ofta ta emot svag valuta, varpå 'bra' pengar kan ta över i vad som brukar kallas Thiers lag.",
    qs: [
      {
        q: "Vilket villkor är nödvändigt för att Greshams lag ska verka?",
        opts: [
          "Att alla medborgare är omedvetna om vilket mynt som innehåller mest ädelmetall.",
          "Att växelkurserna flyter helt fritt utan några lagar.",
          "Att lagar eller fasta kurser tvingar olika värda pengar att accepteras till samma nominella värde.",
          "Att bara papperssedlar finns i landet."
        ],
        ans: 2,
        exp: "Utan tvingande lika betalningsvärde skulle säljare bara avvisa eller prissätta om de sämre mynten."
      },
      {
        q: "Varför försvinner de 'goda' mynten ur vardagshandeln när lagen gäller?",
        opts: [
          "De hamstras, smälts ned eller förs utomlands där deras verkliga värde räknas.",
          "De förstörs omedelbart av centralbanken för att stoppa inflation.",
          "De har sämre hållbarhet och slits ned på några dagar.",
          "Köpare vägrar ta emot dem när de erbjuds som växel."
        ],
        ans: 0,
        exp: "Eftersom metallvärdet överstiger eller ligger nära det lagstadgade värdet lönar det sig att spara, smälta eller exportera dem."
      },
      {
        q: "Vad visar omnämnandet av Aristofanes, Oresme och Copernicus?",
        opts: [
          "Att Gresham inte hade något med engelska pengar att göra.",
          "Att själva fenomenet iakttagits och beskrivits långt före Thomas Gresham.",
          "Att mynt med ädelmetall förbjöds först år 1526.",
          "Att lagen endast gäller inom europeiska kungariken."
        ],
        ans: 1,
        exp: "Flera tänkare från antiken och renässansen formulerade eller anspelade på mekanismen före Gresham."
      },
      {
        q: "Vad skiljer Thiers lag från Greshams lag enligt texten?",
        opts: [
          "Thiers lag gäller bara metallskrot och inte valutor.",
          "Thiers lag uppstår när straffen för falskmynteri avskaffas.",
          "Thiers lag förutsätter att priser fryses av parlamentet.",
          "Vid fria priser och flytande kurser tränger starkare pengar i stället ut svaga."
        ],
        ans: 3,
        exp: "Utan fast kurs vägrar säljare svag valuta så att starka, stabila pengar vinner mark."
      }
    ]
  },
  {
    title: "Citronmarknaden och asymmetrisk information",
    text: "Varför tappar en ny bil så mycket i värde samma dag den lämnar bilhallen? År 1970 gav ekonomen George Akerlof ett berömt svar i artikeln 'The Market for Lemons', som bidrog till att han – tillsammans med Michael Spence och Joseph Stiglitz – fick Ekonomipriset 2001. Akerlof beskrev marknaden för begagnade bilar, där säljaren vet om bilen är en pärla eller ett måndagsexemplar (på amerikansk slang en 'citron'), medan köparen inte kan skilja dem åt före köp. Denna snedfördelning kallas asymmetrisk information. Eftersom köparen riskerar att få ett felaktigt exemplar bjuder hon bara ett pris motsvarande genomsnittskvaliteten. Det priset blir för lågt för ägare av fina bilar, som drar sig ur marknaden – vilket sänker genomsnittskvaliteten ytterligare och driver priset ännu längre ned. Till skillnad från Greshams lag, där alla ser vilket mynt som är bättre men lagen låser priset, beror citronmarknaden på dold information. Fenomenet kan motverkas av institutioner som skapar tillit: garantier, besiktningskrav, licensiering och etablerade varumärken som har rykte att förlora.",
    qs: [
      {
        q: "Vad menas med 'asymmetrisk information' i Akerlofs exempel?",
        opts: [
          "Att säljaren vet betydligt mer om bilens verkliga skick än vad köparen gör.",
          "Att bilfirmor inte får annonsera samma pris i två olika städer.",
          "Att köparen alltid kan reparera bilen billigare än säljaren.",
          "Att staten undanhåller statistik om nybilsförsäljning."
        ],
        ans: 0,
        exp: "En sida av affären (säljaren) har bättre information om varans kvalitet än den andra (köparen)."
      },
      {
        q: "Vilken mekanism leder till att de bästa bilarna försvinner från marknaden?",
        opts: [
          "Köpare vägrar köpa någon bil som inte är helt ny.",
          "Ägare av fina bilar säljer bara till utländska samlare.",
          "Efterfrågan ökar tills inga dåliga bilar längre tillverkas.",
          "Köparnas försiktiga genomsnittspris understiger värdet på fina bilar, så deras ägare avstår från att sälja."
        ],
        ans: 3,
        exp: "Negativt urval uppstår när kvalitetsbilar dras bort från ett pris som speglar osäker genomsnittskvalitet."
      },
      {
        q: "Hur skiljer sig citronmarknaden från Greshams lag enligt texten?",
        opts: [
          "Citronmarknaden kräver fast statlig växelkurs.",
          "I citronmarknaden är kvaliteten dold för köparen, medan alla i Greshams lag vet vilket mynt som är bäst.",
          "Greshams lag gäller enbart fordon och bostäder.",
          "Det finns ingen skillnad; de är två namn på samma modell."
        ],
        ans: 1,
        exp: "Texten ställer dold information mot lagstadgad prislåsning trots känd skillnad."
      },
      {
        q: "Vilken typ av åtgärd motverkar citronmarknadens sammanbrott?",
        opts: [
          "Att förbjuda köpare att läsa omdömen om säljare.",
          "Att ta bort alla konsumentskyddsregler på begagnatmarknaden.",
          "Garantier, licensiering och etablerade varumärken som signalerar och säkrar kvalitet.",
          "Att införa hemliga priser som bara säljaren känner till."
        ],
        ans: 2,
        exp: "Garantier, besiktning, licensiering och starka varumärken minskar informationsgapet."
      }
    ]
  },
  {
    title: "När högre pris ökar efterfrågan: Giffen- och Veblenvaror",
    text: "En av nationalekonomins grundregler är att efterfrågan sjunker när priset stiger. Två kända undantag går dock åt motsatt håll – av helt skilda orsaker. Det första är Veblenvaror, döpta efter ekonomen Thorstein Veblen som i The Theory of the Leisure Class (1899) beskrev 'iögonfallande konsumtion': lyxartiklar där ett högt pris självt fungerar som statussignal och därför kan locka köpare. Det andra, långt mer sällsynta fallet är Giffenvaror, förknippade med Robert Giffen och beskrivna av Alfred Marshall på 1890-talet. Här rör det sig om en starkt 'inferior' basvara utan nära substitut som tar en mycket stor del av budgeten hos fattiga hushåll. När priset på basvaran stiger blir hushållet så mycket fattigare i reella termer (inkomsteffekten) att det tvingas slopa dyrare, godare livsmedel som kött och i stället köpa ännu mer av den billigare kalorikällan – basvaran. År 2008 fann Robert Jensen och Nolan Miller ett av de tydligaste fältbevisen i Kina: när rispriserna subventionerades för fattiga hushåll i Hunan-provinsen minskade deras risinköp, och när subventionen togs bort köpte de mer ris igen. Bevisen för vete i Gansu var dock svagare, och modellen gäller bara hushåll som är fattiga men ännu inte nere på ren svältnivå.",
    qs: [
      {
        q: "Vad skiljer drivkraften bakom Veblenvaror från drivkraften bakom Giffenvaror?",
        opts: [
          "Veblenvaror styrs av brist på kalorier, Giffenvaror av modetrender.",
          "Veblenvaror säljs bara i Kina, Giffenvaror bara i Europa.",
          "Båda beror på att konsumenterna inte förstår vad priset är.",
          "Veblenvaror lockar genom social status kopplad till högt pris, medan Giffenvaror styrs av inkomsteffekten för fattiga hushåll."
        ],
        ans: 3,
        exp: "Statuskonsumtion kontrasteras mot en överlevnads- och budgetbegränsning i fattiga hushåll."
      },
      {
        q: "Vilka villkor måste enligt texten sammanfalla för att en Giffenvara ska uppstå?",
        opts: [
          "Det är en lyxvara som köps av höginkomsttagare för att imponera på grannar.",
          "Det finns gott om billigare och godare ersättningsvaror.",
          "Det är en starkt inferior basvara utan nära substitut som upptar en stor del av en fattig budget.",
          "Priset sänks varaktigt av staten så att alla får råd med kött."
        ],
        ans: 2,
        exp: "Inferior basvara, få substitut och stor budgetandel gör att inkomsteffekten slår ut substitutionseffekten."
      },
      {
        q: "Vad hände när rispriset subventionerades för fattiga hushåll i Hunan i studien från 2008?",
        opts: [
          "Hushållen minskade sin efterfrågan på ris.",
          "Hushållen fördubblade sitt risinköp omedelbart.",
          "Effekten syntes bara för vete i Gansu, inte för ris i Hunan.",
          "Hushållen slutade äta helt och sparade alla pengar."
        ],
        ans: 0,
        exp: "Lägre pris gjorde hushållen reellt rikare så att de bytte ut en del av riset mot dyrare mat."
      },
      {
        q: "Vilken avgränsning gör texten kring vilka hushåll som kan uppvisa Giffenbeteende?",
        opts: [
          "Enbart hushåll i storstäder med hög skuldsättning.",
          "Hushåll som är fattiga, men inte så extremt fattiga att de redan bara äter basvaran.",
          "Alla hushåll som har fler än fyra barn.",
          "Inga verkliga hushåll, eftersom beteendet bara finns i läroböcker."
        ],
        ans: 1,
        exp: "Om ett hushåll redan endast köper basvaran finns inget dyrare att välja bort när priset stiger."
      }
    ]
  },
  {
    title: "Riksbankens inflationsmål och bytet till KPIF",
    text: "Under stora delar av efterkrigstiden använde Sverige en fast växelkurs som ankare för priser och löner. I början av 1990-talets ekonomiska kris utsattes kronan för hårt tryck, och den 19 november 1992 tvingades Riksbanken överge den fasta kursen. I januari 1993 meddelades en ny ordning: Sverige skulle ha flytande växelkurs och ett siffersatt inflationsmål på 2 procent årlig prisökning, formellt gällande från 1995. Från början mättes målet i konsumentprisindex (KPI) med ett toleransintervall på plus/minus en procentenhet. Efter hand blev dock en teknisk hake tydlig: KPI påverkas direkt av räntekostnader för bolån. När Riksbanken höjde styrräntan för att dämpa inflationen pressades KPI kortsiktigt uppåt, och vice versa – vilket skapade kommunikationsproblem. I september 2017 gjordes därför KPIF (KPI med fast ränta) till formell målvariabel, åtföljd av ett variationsband på 1–3 procent. Riksbanken betonar att bandet inte är ett målintervall; siktet ligger alltid på 2 procent, men i en flexibel inflationsmålspolitik tas även hänsyn till produktion och sysselsättning så länge inflationsmålet inte äventyras.",
    qs: [
      {
        q: "Vad utlöste införandet av Sveriges siffersatta inflationsmål på 2 procent?",
        opts: [
          "Ett EU-beslut som tvingade fram gemensam valuta 1993.",
          "Att den fasta växelkursen fick överges i november 1992 och ett nytt ankare behövdes.",
          "Att KPIF redan hade varit målvariabel i tio år.",
          "Att Sverige ville få en kraftigt stigande inflation över tio procent."
        ],
        ans: 1,
        exp: "Efter kronfallet 19 nov 1992 behövdes ett nytt nominellt ankare med flytande växelkurs."
      },
      {
        q: "Varför skapade KPI som målvariabel problem för Riksbankens kommunikation?",
        opts: [
          "Riksbankens egna ränteförändringar slår direkt igenom på bolånekostnaderna i KPI.",
          "KPI mäter bara priset på importerade lyxvaror.",
          "KPI publicerades bara en gång vart femte år.",
          "KPI tar ingen hänsyn till livsmedelspriser eller kläder."
        ],
        ans: 0,
        exp: "En räntehöjning för att kyla ner ekonomin höjer kortsiktigt KPI genom dyrare bolåneräntor."
      },
      {
        q: "Vad betyder variationsbandet på 1–3 procent som infördes 2017?",
        opts: [
          "Att Riksbanken är lika nöjd med 1 procent som med 3 procent på lång sikt.",
          "Att räntan måste vara mellan 1 och 3 procent varje år.",
          "Att bankerna förbjuds höja avgifter mer än 3 procent.",
          "Att inflationen naturligt varierar runt målet, som fortfarande är exakt 2 procent."
        ],
        ans: 3,
        exp: "Variationsbandet är inget målintervall; målet förblir 2 procents årlig KPIF-ökning."
      },
      {
        q: "Vilken roll spelar produktion och sysselsättning i Riksbankens 'flexibla inflationsmålspolitik'?",
        opts: [
          "De väger alltid tyngre än prisstabilitet.",
          "De får aldrig nämnas i penningpolitiska rapporter.",
          "Riksbanken tar hänsyn till dem förutsatt att förtroendet för inflationsmålet inte åsidosätts.",
          "De styr enbart vilken skattesats riksdagen beslutar om."
        ],
        ans: 2,
        exp: "Målet är prisstabilitet, men hänsyn tas till real ekonomi så länge inflationsmålet inte äventyras."
      }
    ]
  },
  {
    title: "Externiteter: Pigouskatt mot Coases förhandling",
    text: "När en fabrik släpper ut rök som skadar grannarnas hälsa uppstår en negativ externitet – en kostnad som inte syns i företagets egen kalkyl utan drabbar tredje part. Den brittiske ekonomen Arthur Cecil Pigou beskrev denna klyfta mellan privat och samhällsekonomisk nytta i verket The Economics of Welfare (1920), som var en utvidgad upplaga av Wealth and Welfare (1912). Pigous kända botemedel var en statlig skatt – i dag kallad Pigouskatt – motsvarande skadan, så att priset tvingar förorenaren att ta med miljö- eller hälsokostnaden i beräkningen. Fyrtio år senare riktade Ronald Coase i artikeln 'The Problem of Social Cost' (1960) skarp kritik mot bilden av staten som självklar problemlösare. Coase påpekade att om äganderätterna är tydligt fördelade och transaktionskostnaderna (förhandling, information, avtal) är nära noll, kan berörda parter själva förhandla fram en effektiv lösning utan statlig skatt. Rättshistoriker har senare nyanserat motsättningen: även Pigou uppmärksammade privata avtal och 'förflyttningskostnader' som liknar transaktionskostnader, och Coases eget resonemang betonar just att verkliga förhandlingar ofta stupar när tusentals personer berörs och kostnaderna för avtal blir höga.",
    qs: [
      {
        q: "Vad kännetecknar en negativ externitet enligt texten?",
        opts: [
          "Att en statlig skatt alltid blir högre än företagets vinst.",
          "Att en säljare och köpare enas om ett lågt pris utan avtal.",
          "Att en verksamhet orsakar kostnader för utomstående som inte ingår i aktörens egen priskalkyl.",
          "Att två konkurrerande fabriker slås samman till ett monopol."
        ],
        ans: 2,
        exp: "Exemplet är fabriksrök som drabbar grannar utanför själva affärsrelationen."
      },
      {
        q: "Vilka två förutsättningar krävs för att Coases privata förhandlingslösning ska fungera effektivt?",
        opts: [
          "Statligt ägande av alla fabriker och förbud mot domstolar.",
          "Ingen marknadskonkurrens och fasta priser på energi.",
          "Ett ensidigt skattetillägg som fastställs av en kommitté.",
          "Tydliga äganderätter och mycket låga transaktionskostnader."
        ],
        ans: 3,
        exp: "Utan tydliga rättigheter och billiga förhandlingar blir privata uppgörelser svåra att nå."
      },
      {
        q: "Hur nyanserar nyare läsningar den skarpa konflikten mellan Pigou och Coase?",
        opts: [
          "De visar att båda skrev samma artikel i samarbete redan 1920.",
          "De framhåller att även Pigou kände till privata lösningar och förflyttningskostnader, medan Coase erkände att höga transaktionskostnader hindrar avtal.",
          "De bevisar att externiteter inte existerar i moderna industriländer.",
          "De drar slutsatsen att Pigou var motståndare till all statlig beskattning."
        ],
        ans: 1,
        exp: "Skillnaden mellan de två har i efterhand ofta överdrivits; båda såg begränsningar i såväl avtal som styrning."
      },
      {
        q: "Varför blir Coases förhandlingsmodell ofta svår att tillämpa på storskaliga luftföroreningar?",
        opts: [
          "När väldigt många människor berörs blir förhandlings- och transaktionskostnaderna mycket höga.",
          "Det saknas helt äganderätt till fabriker i demokratiska länder.",
          "Pigouskatter är förbjudna i alla internationella avtal.",
          "Föroreningar påverkar bara företagets egna aktieägare."
        ],
        ans: 0,
        exp: "Tusentals berörda parter driver upp kostnaderna för samordning och avtal."
      }
    ]
  },
  {
    title: "Goodharts lag och Campbells lag – när måttet styr beteendet",
    text: "Många organisationer försöker förbättra skolor, sjukhus eller företag genom att knyta belöningar och resurser till tydliga siffermål. Två välkända samhällsvetenskapliga varningar visar varför detta ofta slår fel. År 1975 noterade den brittiske ekonomen Charles Goodhart – i en diskussion om brittisk penningpolitik – att varje observerad statistisk regelbundenhet tenderar att kollapsa när man utsätter den för styrningstryck. Ungefär samtidigt (1976, utvecklat 1979) formulerade psykologen och metodforskaren Donald T. Campbell en besläktad princip: ju mer en kvantitativ social indikator används för samhälleliga beslut, desto mer utsätts den för korruptionstryck och desto lättare förvränger den just de processer den var tänkt att mäta. Socialantropologen Marilyn Strathern sammanfattade kärnan 1997 i den ofta citerade meningen: 'När ett mått blir ett mål upphör det att vara ett bra mått.' Mekanismerna syns i praktiken som 'undervisning för provet' när skolor smalnar av läroplanen, eller när sjukhus fokuserar på att skriva ut patienter strax före en fyratimmarsgräns i väntetidsmätningen i stället för att förbättra helhetsvården. Måtten förblir användbara som diagnos – faran uppstår när en enda siffra bär för tunga konsekvenser.",
    qs: [
      {
        q: "Vad är kärnbudskapet som förenar Goodharts lag, Campbells lag och Stratherns formulering?",
        opts: [
          "När en sifferindikator görs till styrmål för beslut eller belöningar riskerar den att förvränga beteenden och förlora sin mätkvalitet.",
          "Kvantitativa mätningar är alltid mer pålitliga än kvalitativa bedömningar.",
          "Ekonomer bör helt sluta mäta penningmängd och väntetider.",
          "Ju hårdare straff som kopplas till en siffra, desto ärligare blir rapporteringen."
        ],
        ans: 0,
        exp: "Styrningstrycket gör att aktörer optimerar själva måttet snarare än det bakomliggande syftet."
      },
      {
        q: "Vilket praktiskt problem skiljer särskilt Campbells betoning från Goodharts ursprungliga sammanhang?",
        opts: [
          "Campbell studerade endast aktiekurser i London.",
          "Goodhart var motståndare till all offentlig skola.",
          "Goodhart skrev om penningpolitiska samband, medan Campbell betonade etisk erosion och förvrängning av sociala program och processer.",
          "Campbell ansåg att mått aldrig kan missbrukas av vuxna."
        ],
        ans: 2,
        exp: "Goodhart fokuserade på statistiska samband i penningpolitik; Campbell på programutvärdering och processförvrängning."
      },
      {
        q: "Vad är ett exempel i texten på att själva aktiviteten förvrängs av ett mått?",
        opts: [
          "Att en bank räknar ut årsräntan på ett sparkonto.",
          "Att forskare väljer att inte publicera sina rådata.",
          "Att ett sjukhus anställer fler sjuksköterskor utan tidsgräns.",
          "Att skolor smalnar av undervisningen mot testade provfrågor eller att sjukhus stressar ut patienter före en väntetidsgräns."
        ],
        ans: 3,
        exp: "Undervisning för provet och taktisk utskrivning före fyratimmarsgränsen lyfts fram som tydliga exempel."
      },
      {
        q: "När menar texten att kvantitativa mått faktiskt fungerar väl?",
        opts: [
          "När de ersätter allt mänskligt omdöme och bestämmer löner automatiskt.",
          "När de används som informativa diagnosinstrument utan att ensamma bära för tunga insatser.",
          "Enbart i små familjeföretag med färre än tio anställda.",
          "Aldrig – alla siffror bör kasseras inom offentlig sektor."
        ],
        ans: 1,
        exp: "Texten avslutar med att mått fungerar som diagnos; faran uppstår när en enda siffra får för stora konsekvenser."
      }
    ]
  },
  {
    title: "Duvergers lag – hur valsystem formar partisystem",
    text: "Varför har länder som USA och Storbritannien länge dominerats av två stora partier, medan Sverige och Nederländerna har mångfacetterade flerpartisystem? År 1951 lanserade den franske statsvetaren Maurice Duverger i boken Political Parties en förklaring som senare blev känd som Duvergers lag (och som han vidareutvecklade 1954 och 1959). Enligt tesen tenderar majoritetsval i enmansvalkretsar som avgörs i en enda valomgång att driva fram ett tvåpartisystem. Två mekanismer samverkar: dels missgynnar valreglerna rent matematiskt mindre partier eftersom bara ettan i varje valkrets vinner, dels röstar väljarna strategiskt på det mer gångbara alternativet för att inte 'kasta bort sin röst'. Proportionella valsystem – liksom majoritetsval i två omgångar – ger däremot bättre villkor för flerpartisystem. Själv betonade Duverger att effekten inte ska ses som en mekanisk naturlag, utan snarare som en broms eller gaspedal: sociala och regionala klyftor spelar också stor roll. I exempelvis Indien har starka regionala partier gjort att fler än två kraftcentrum består trots enmansvalkretsar.",
    qs: [
      {
        q: "Vilka två mekanismer driver enligt texten fram tvåpartisystem i enmansvalkretsar?",
        opts: [
          "Obligatorisk röstplikt och statlig partifinansiering.",
          "Förbud mot nya partier och krav på en enda valsedel.",
          "Krav på kvalificerad majoritet i parlamentet och höga spärrar i EU.",
          "Att bara vinnaren tar mandatet i varje valkrets samt att väljare taktikröstar för att inte slösa bort sin röst."
        ],
        ans: 3,
        exp: "En mekanisk effekt (vinnaren tar allt) samverkar med en psykologisk (strategisk röstning)."
      },
      {
        q: "Vad syftade Duverger på när han liknade valsystemet vid 'en broms eller gaspedal'?",
        opts: [
          "Att rösträkningen alltid måste ske snabbare vid proportionella val.",
          "Att valsystemet förstärker eller dämpar mångfalden av partier men inte ensamt avgör hela partisystemet.",
          "Att småpartier aldrig kan överleva längre än en mandatperiod.",
          "Att parlament i Europa borde minska antalet ledamöter."
        ],
        ans: 1,
        exp: "Även sociala och geografiska klyftor påverkar hur många partier som växer fram."
      },
      {
        q: "Varför nämns Indien i slutet av texten?",
        opts: [
          "Som ett undantag som visar att regionala klyftor kan upprätthålla flerpartisystem även i enmansvalkretsar.",
          "Som ett exempel på ett land som avskaffat politiska partier.",
          "Som bevis för att Indien använder proportionella val med låga spärrar.",
          "Som det land där Duverger skrev sin bok 1951."
        ],
        ans: 0,
        exp: "Trots enmansvalkretsar stödjer många väljare i Indien regionala partier utanför de två huvudblocken."
      },
      {
        q: "Vilket valsystem kopplar Duverger ihop med gynnsamma villkor för flerpartisystem?",
        opts: [
          "Majoritetsval i enmansvalkretsar med en enda valomgång.",
          "Ett system där vinnaren får alla platser i hela landet.",
          "Proportionella valsystem samt majoritetsval med två omgångar.",
          "Lottning av platser bland de två största partierna."
        ],
        ans: 2,
        exp: "Både proportionella system och tvåomgångssystem uppmuntrar enligt Duverger flera partier."
      }
    ]
  },
  {
    title: "Condorcets valparadox – när majoriteten saknar klar vinnare",
    text: "Vi tar ofta för givet att en majoritet kan rangordna politiska alternativ lika konsekvent som en enskild person. Redan 1785 bevisade den franske matematikern och upplysningsfilosofen markis de Condorcet att detta inte alltid stämmer – ett fenomen känt som Condorcets paradox. Föreställ dig tre lika stora väljargrupper som ska välja mellan tre kandidater: A, B och C. Grupp 1 föredrar ordningen A–B–C, grupp 2 vill ha B–C–A och grupp 3 väljer C–A–B. Varje enskild väljare är fullt logisk och konsekvent i sina preferenser. Ändå uppstår en cyklisk majoritet i parvisa omröstningar: två tredjedelar föredrar A framför B, två tredjedelar föredrar B framför C, och två tredjedelar föredrar C framför A (A > B > C > A). Situationen liknar leken sten–sax–påse: oavsett vilket alternativ man väljer finns alltid ett annat som en majoritet hellre vill ha. Följden blir att ingen entydig 'Condorcet-vinnare' existerar, och att till synes harmlösa detaljer – som i vilken ordning omröstningarna hålls eller om en förlorande kandidat står kvar – kan avgöra vem som vinner.",
    qs: [
      {
        q: "Vad visar Condorcets paradox i exemplet med tre lika stora väljargrupper?",
        opts: [
          "Att väljarna är irrationella och inte kan rangordna tre namn.",
          "Att individuellt konsekventa preferenser kan ge en motsägelsefull, cyklisk majoritet.",
          "Att alternativ A alltid vinner så fort tre grupper är lika stora.",
          "Att parvisa omröstningar alltid utser exakt samma segrare som lottning."
        ],
        ans: 1,
        exp: "Trots att varje väljargrupp har en stabil ordning uppstår cykeln A > B > C > A."
      },
      {
        q: "Hur stor andel av väljarna i exemplet föredrar C framför A?",
        opts: [
          "En tredjedel (enbart grupp 1).",
          "Hälften av väljarna.",
          "Två tredjedelar (grupp 2 och grupp 3).",
          "Samtliga väljare."
        ],
        ans: 2,
        exp: "Både grupp 2 (B–C–A) och grupp 3 (C–A–B) sätter C före A."
      },
      {
        q: "Vad är den praktiska konsekvensen när en Condorcet-vinnare saknas?",
        opts: [
          "Omröstningsordningen eller vilka förlorande alternativ som deltar kan avgöra slutsegraren.",
          "Valet blir olagligt och alla tre kandidater måste avgå.",
          "Varje väljare tvingas ändra sin åsikt efter första röstningen.",
          "Alternativet i mitten vinner automatiskt med hundra procent."
        ],
        ans: 0,
        exp: "Eftersom varje alternativ kan slås av ett annat blir dagordning och bortfall av alternativ avgörande."
      },
      {
        q: "Varför liknar texten paradoxen vid leken sten–sax–påse?",
        opts: [
          "Därför att politiker ofta avgör tvister genom handrörelser.",
          "Därför att bara ett alternativ kan vinna alla matcher.",
          "Därför att leken bara har tre spelare åt gången.",
          "Därför att varje val besegras av ett annat i en cirkulär ordning."
        ],
        ans: 3,
        exp: "Sten slår sax, sax slår påse, påse slår sten – precis som A > B > C > A."
      }
    ]
  },
  {
    title: "Simpsons paradox – när summan berättar motsatt historia",
    text: "En tabell som slår ihop siffror från flera grupper kan peka i rakt motsatt riktning jämfört med vad siffrorna visar inom varje grupp för sig. Detta statistiska fenomen beskrevs formellt av Edward H. Simpson 1951 (efter liknande iakttagelser av Karl Pearson 1899 och Udny Yule 1903) och döptes till Simpsons paradox av Colin R. Blyth 1972. Det mest berömda verkliga fallet rör forskarutbildningen vid UC Berkeley hösten 1973. Bland totalt 12 763 sökande antogs omkring 44 procent av de 8 442 männen, men bara cirka 35 procent av de 4 321 kvinnorna – ett glapp som vid första anblick såg ut som tydlig diskriminering. När statistikerna Peter Bickel, Eugene Hammel och J. W. O'Connell (Science, 1975) bröt ned datan på de 85 institutionerna försvann mönstret. Endast ett fåtal visade statistiskt signifikanta avvikelser – fyra till nackdel för kvinnor och sex till nackdel för män. Förklaringen låg i en bakomliggande faktor: kvinnor sökte oftare till institutioner med låga antagningschanser, medan män oftare sökte till institutioner där de flesta antogs. Paradoxen bevisar inte att strukturella problem saknas i samhället, men varnar oss för att dra snabba orsaksslutsatser enbart utifrån hopslagna totalsiffror.",
    qs: [
      {
        q: "Vad innebär Simpsons paradox i grunden?",
        opts: [
          "Att statistik alltid är medvetet manipulerad av universitet.",
          "Att man måste ha minst tio tusen deltagare för att räkna ut ett snitt.",
          "Att ett samband eller övertag inom delgrupper kan vändas eller försvinna när grupperna slås ihop.",
          "Att män och kvinnor alltid söker exakt samma utbildningar."
        ],
        ans: 2,
        exp: "Sammanslagna totalvärden kan peka åt motsatt håll jämfört med undergrupperna."
      },
      {
        q: "Vad förklarade enligt Bickel m.fl. (1975) skillnaden mellan 44 och 35 procents antagning på totalnivå vid Berkeley?",
        opts: [
          "Att samtliga 85 institutioner systematiskt gav män högre poäng.",
          "Att kvinnor oftare sökte till institutioner som hade hårdare konkurrens och lägre antagningssiffror.",
          "Att ansökningstiden var kortare för kvinnliga sökande.",
          "Att databasen av misstag hade dubbelräknat fyra tusen män."
        ],
        ans: 1,
        exp: "Olika fördelning av sökande mellan lätta och svåra institutioner skapade den totala skillnaden."
      },
      {
        q: "Vilken fördelning av statistiskt signifikanta avvikelser visade sig bland de 85 institutionerna?",
        opts: [
          "85 av 85 institutioner diskriminerade kvinnor.",
          "Inga institutioner visade någon avvikelse alls.",
          "Tjugo gynnade kvinnor och tjugo gynnade män.",
          "Fyra avvek till kvinnors nackdel och sex till mäns nackdel."
        ],
        ans: 3,
        exp: "Resultatet var fyra mot kvinnor och sex mot män bland de 85 institutionerna."
      },
      {
        q: "Vilken slutsats avvisar texten uttryckligen?",
        opts: [
          "Att paradoxen automatiskt bevisar att inga bredare samhälleliga eller strukturella hinder existerar.",
          "Att Karl Pearson iakttog liknande effekter före 1951.",
          "Att bakomliggande variabler kan påverka tolkningen av statistik.",
          "Att totalsiffror alltid bör granskas kritiskt innan man uttalar sig om orsak."
        ],
        ans: 0,
        exp: "Texten påpekar att paradoxen inte motbevisar bredare strukturella problem, bara förhastade slutsatser av totalsiffror."
      }
    ]
  },
  {
    title: "Tryckfrihetsförordningen 1766 och offentlighetsprincipen",
    text: "Den 2 december 1766 antog Sveriges riksdag världens första tryckfrihetsförordning med grundlagsstatus – och samtidigt världens första lagfästa offentlighetsprincip. Reformen växte fram under frihetstidens partikamp mellan hattar och mössor, där kritiken riktades mot den politiskt färgade förhandscensuren under censor Niclas von Oelreich. En nyckelgestalt var prästen och riksdagsmannen Anders Chydenius från Österbotten i den östra rikshalvan, som författade det avgörande utskottsbetänkandet. Genom förordningen avskaffades den statliga förhandscensuren för politiska och samhälleliga skrifter – ansvaret flyttades i stället till författaren eller boktryckaren i efterhand. Helt obegränsad var friheten dock inte: religiösa skrifter fortsatte granskas i förhand, och det förblev förbjudet att häda Gud eller kungen liksom att angripa grundlagen. Det mest banbrytande steget var ändå rätten för medborgare att få ut och trycka förvaltningens och domstolarnas handlingar. Arvet blev dock kortvarigt i första vändan; redan 1772 inskränktes tryckfriheten igen, innan principerna återuppstod i grundlagen efter 1809 års statsvälvning.",
    qs: [
      {
        q: "Vilket inslag i 1766 års tryckfrihetsförordning framhålls i texten som särskilt banbrytande?",
        opts: [
          "Medborgarnas rätt att ta del av och publicera myndigheters och domstolars allmänna handlingar.",
          "Att all religiös litteratur befriades från varje form av granskning.",
          "Att kungens uttalanden fick kritiseras utan några rättsliga gränser.",
          "Att boktryckarna befriades från allt ansvar för anonyma skrifter."
        ],
        ans: 0,
        exp: "Offentlighetsprincipen – tillgång till allmänna handlingar – var världsunik i lagform."
      },
      {
        q: "Hur förändrades ansvaret för tryckta politiska skrifter efter reformen?",
        opts: [
          "Censorämbetet utökades med dubbelt så många granskare.",
          "Förhandscensuren togs bort och ansvaret lades i efterhand på författaren eller boktryckaren.",
          "Alla tidningar fick godkännas av en präst i förväg.",
          "Det blev förbjudet att trycka skrifter utanför Stockholm."
        ],
        ans: 1,
        exp: "Förhandscensuren avskaffades utom för religiösa skrifter, och efterhandsansvar infördes."
      },
      {
        q: "Vilket undantag gällde fortfarande i 1766 års förordning?",
        opts: [
          "Domstolshandlingar fick aldrig läsas av någon medborgare.",
          "Författare från östra rikshalvan fick inte publicera texter.",
          "Religiösa skrifter låg kvar under förhandscensur, och hädelse samt angrepp på grundlagen var förbjudna.",
          "Endast hattarnas tidningar tilläts tryckas."
        ],
        ans: 2,
        exp: "Texten anger att religiösa texter, hädelse och ifrågasättande av grundlagen fortfarande begränsades."
      },
      {
        q: "Vad hände med 1766 års tryckfrihetsförordning bara sex år senare?",
        opts: [
          "Den spreds oförändrad till hela Europa.",
          "Den ersattes av en helt censurfri religiös lag.",
          "Den förlängdes på livstid av Niclas von Oelreich.",
          "Den inskränktes 1772, innan principerna återkom efter 1809."
        ],
        ans: 3,
        exp: "Friheten bröts redan 1772 och återupprättades i samband med 1809 års förändringar."
      }
    ]
  },
  {
    title: "Medianväljarteoremet – varför partier dras mot mitten",
    text: "Varför påminner de två huvudpartiernas valprogram i ett tvåpartisystem ofta förvånande mycket om varandra? Statsvetenskapens mest kända svar är medianväljarteoremet. Grunden lades av Duncan Black 1948: om politiska frågor kan ordnas längs en enda skala – till exempel från vänster till höger – och varje väljares preferenser är 'enkeltoppiga' (ju längre från ens favorit, desto sämre), finns inga Condorcet-cykler. Då vinner medianväljarens ståndpunkt – punkten där lika många väljare står till vänster som till höger – varje parvis majoritetsomröstning. År 1957 byggde Anthony Downs vidare på ekonomen Harold Hotellings rumsliga konkurrensmodell från 1929. Downs visade att två partier som enbart vill vinna röster kommer att flytta sig mot mitten för att locka just medianväljaren, eftersom ett parti som lämnar mitten öppnar för motståndaren att ta mer än hälften av rösterna. Verkligheten bryter dock ofta mot modellens villkor: om väljare stannar hemma när deras parti blir för slätstruket, om kandidater måste vinna ideologiskt skarpa primärval eller om konflikten rymmer flera dimensioner samtidigt (som ekonomi och kultur) dras partierna bort från centrum.",
    qs: [
      {
        q: "Vem är 'medianväljaren' längs en politisk vänster–högerskala?",
        opts: [
          "Den väljare som aldrig deltar i några val.",
          "Den väljare som står längst ut till vänster i ett parti.",
          "Den väljare som röstar olika i kommunval och riksdagsval.",
          "Den väljare vars ståndpunkt har lika många väljare på sin vänstra som på sin högra sida."
        ],
        ans: 3,
        exp: "Medianen är mittpunkten som delar väljarkåren i två lika stora halvor."
      },
      {
        q: "Varför dras två röstmaximerande partier enligt Downs modell (1957) mot mitten?",
        opts: [
          "Om ett parti håller sig kvar långt ut på kanten kan motståndaren placera sig närmare medianväljaren och vinna majoritet.",
          "Partiledare har enligt lag inte rätt att företräda egna åsikter.",
          "Medianväljaren har alltid två röster i parlamentariska val.",
          "Endast partier i mitten får ekonomiskt stöd från staten."
        ],
        ans: 0,
        exp: "Den som ligger närmast mittpunkten fångar mer än hälften av väljarna i en endimensionell tävling."
      },
      {
        q: "Vad innebär begreppet 'enkeltoppiga' preferenser i Duncan Blacks sats från 1948?",
        opts: [
          "Att väljaren bara godkänner en kandidat och vägrar rösta på någon annan.",
          "Att alla väljare i ett land delar samma favoritparti.",
          "Att väljaren har en klar favoritpunkt och att uppskattningen avtar ju längre bort från den ett förslag ligger.",
          "Att en politisk fråga bara har ett möjligt ja-svar."
        ],
        ans: 2,
        exp: "Enkeltoppighet betyder att värderingen bara vänder en gång – nedåt i båda riktningar från favoriten."
      },
      {
        q: "Vilken verklig faktor kan enligt texten hindra partier från att samlas i mitten?",
        opts: [
          "Att väljare aldrig följer med i nyhetsrapporteringen.",
          "Om lågt valdeltagande i ytterkanterna, ideologiska primärval eller flerdimensionella sakfrågor råder.",
          "Om det bara finns två partier i stället för fem.",
          "Att Harold Hotellings modell förbjöd konkurrens 1929."
        ],
        ans: 1,
        exp: "Lågt valdeltagande, primärval och flera konfliktlinjer bryter modellens endimensionella antaganden."
      }
    ]
  }
]);
