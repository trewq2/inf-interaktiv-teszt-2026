// 90 tanári kérdés: ez a fájl SOHA nem kerül a kliensbe.
const QUESTION_BANK = [
  {
    "id": "T01-01",
    "topic": "T01",
    "q": "Melyik összefüggés fejezi ki az Ohm-törvényt?",
    "options": [
      "U = R · I",
      "P = U + I",
      "R = U · I",
      "I = U · R"
    ],
    "correct": 0,
    "explanation": "A feszültség az ellenállás és az áramerősség szorzata."
  },
  {
    "id": "T01-02",
    "topic": "T01",
    "q": "Milyen mértékegységben mérjük az elektromos ellenállást?",
    "options": [
      "Ohm (Ω)",
      "Volt (V)",
      "Amper (A)",
      "Watt (W)"
    ],
    "correct": 0,
    "explanation": "Az ellenállás SI-mértékegysége az ohm."
  },
  {
    "id": "T01-03",
    "topic": "T01",
    "q": "Hogyan csatlakoztatjuk a voltmérőt egy alkatrész feszültségének méréséhez?",
    "options": [
      "Az alkatrésszel párhuzamosan",
      "Az alkatrésszel sorosan",
      "Csak földelésre",
      "Áramkör nélkül a tápegységhez"
    ],
    "correct": 0,
    "explanation": "A voltmérő a vizsgált alkatrész két pontja közötti feszültséget méri."
  },
  {
    "id": "T01-04",
    "topic": "T01",
    "q": "Hogyan kötjük be az árammérőt az adott ág áramerősségének méréséhez?",
    "options": [
      "Soros kapcsolással",
      "Párhuzamos kapcsolással",
      "Csak a védővezetőbe",
      "Az áramkörtől külön"
    ],
    "correct": 0,
    "explanation": "Az adott ágon folyó áramnak át kell haladnia az árammérőn."
  },
  {
    "id": "T01-05",
    "topic": "T01",
    "q": "Mi a dióda egyik jellemző tulajdonsága?",
    "options": [
      "Alapvetően az egyik irányban vezeti az áramot",
      "Minden körülmények között mindkét irányban vezet",
      "Mindig energiát termel",
      "Váltakozó feszültséget mér"
    ],
    "correct": 0,
    "explanation": "A dióda megfelelő előfeszítés mellett az egyik irányban vezet, ellenkező irányban többnyire zár."
  },
  {
    "id": "T01-06",
    "topic": "T01",
    "q": "Mire szolgál a kondenzátor egy elektronikus áramkörben?",
    "options": [
      "Elektromos töltés és energia tárolására",
      "Adatok mágneses mentésére",
      "A vezeték hosszának mérésére",
      "IP-címek kiosztására"
    ],
    "correct": 0,
    "explanation": "A kondenzátor elektromos térben tárol energiát."
  },
  {
    "id": "T02-01",
    "topic": "T02",
    "q": "Milyen adathordozót használnak gyakran operációs rendszer tiszta telepítéséhez?",
    "options": [
      "Bootolható USB-meghajtót",
      "Üres szöveges fájlt",
      "HDMI-kábelt",
      "Kizárólag nyomtatópatront"
    ],
    "correct": 0,
    "explanation": "A telepítő médiáról indított rendszer végezheti az új telepítést."
  },
  {
    "id": "T02-02",
    "topic": "T02",
    "q": "Mi az UEFI szerepe egy korszerű számítógép indításakor?",
    "options": [
      "Hardver inicializálása és az operációs rendszer indításának támogatása",
      "Böngészési előzmények mentése",
      "Felhőalapú levelezés kezelése",
      "PDF-dokumentum szerkesztése"
    ],
    "correct": 0,
    "explanation": "Az UEFI firmware a gép indulásának korai szakaszában működik."
  },
  {
    "id": "T02-03",
    "topic": "T02",
    "q": "Mi a biztonsági frissítések elsődleges célja?",
    "options": [
      "Ismert sérülékenységek javítása",
      "A képernyő fizikai méretének növelése",
      "Az SSD RAM-má alakítása",
      "Minden program automatikus eltávolítása"
    ],
    "correct": 0,
    "explanation": "A javítások csökkentik a kihasználható hibák kockázatát."
  },
  {
    "id": "T02-04",
    "topic": "T02",
    "q": "Mi javasolt nagy operációsrendszer-frissítés előtt?",
    "options": [
      "Fontos adatok biztonsági mentése",
      "A hálózati kábelek levágása",
      "Az összes rendszernapló véletlenszerű törlése",
      "Az akkumulátor lemerítése"
    ],
    "correct": 0,
    "explanation": "A mentés segít helyreállítani az adatokat hibás frissítés esetén."
  },
  {
    "id": "T02-05",
    "topic": "T02",
    "q": "Mi a hardver-illesztőprogram feladata?",
    "options": [
      "Az operációs rendszer és az eszköz együttműködésének biztosítása",
      "A képernyő üvegének tisztítása",
      "A monitor felbontásának fizikai megduplázása",
      "A processzor órajelének nullázása"
    ],
    "correct": 0,
    "explanation": "Az illesztőprogram biztosítja az eszköz megfelelő vezérlését."
  },
  {
    "id": "T02-06",
    "topic": "T02",
    "q": "Melyik fájlrendszer elterjedt Windows rendszerpartíción?",
    "options": [
      "NTFS",
      "ext4 kizárólag",
      "ISO 9660 kizárólag",
      "FAT12 kizárólag"
    ],
    "correct": 0,
    "explanation": "A Windows jellemzően NTFS fájlrendszert alkalmaz a rendszerköteten."
  },
  {
    "id": "T02-07",
    "topic": "T02",
    "q": "Melyik fájlrendszer gyakori Linux rendszerpartíción?",
    "options": [
      "ext4",
      "NTFS kizárólag",
      "HFS+ kizárólag",
      "FAT12 kizárólag"
    ],
    "correct": 0,
    "explanation": "Az ext4 a Linux egyik gyakran alkalmazott fájlrendszere."
  },
  {
    "id": "T02-08",
    "topic": "T02",
    "q": "Mi történik általában egy lemezpartíció formázásakor?",
    "options": [
      "Fájlrendszer-struktúra jön létre vagy kerül újra létrehozásra",
      "A CPU fizikai magjainak száma megnő",
      "A hálózati switch firmware-e frissül",
      "Automatikusan minden adat felhőbe kerül"
    ],
    "correct": 0,
    "explanation": "A formázás előkészíti a partíciót az adott fájlrendszer használatára, és adatvesztéssel járhat."
  },
  {
    "id": "T02-09",
    "topic": "T02",
    "q": "Honnan ajánlott telepíteni a mobil operációs rendszer hivatalos frissítését?",
    "options": [
      "Az eszköz beépített rendszerfrissítési felületéről",
      "Ismeretlen feladótól kapott APK-ból",
      "Véletlenszerű hirdetési linkről",
      "Bármilyen e-mail mellékletből"
    ],
    "correct": 0,
    "explanation": "A gyártó által támogatott beépített frissítés megbízhatóbb forrás."
  },
  {
    "id": "T02-10",
    "topic": "T02",
    "q": "Mit biztosít az operációs rendszerben a felhasználói jogosultságkezelés?",
    "options": [
      "Korlátozza, ki milyen erőforráshoz férhet hozzá",
      "Mindenkinek teljes rendszergazdai jogot ad",
      "A RAM-ot véglegessé alakítja",
      "Megváltoztatja a hálózati kábel típusát"
    ],
    "correct": 0,
    "explanation": "A jogosultságok a hozzáférések szabályozására szolgálnak."
  },
  {
    "id": "T02-11",
    "topic": "T02",
    "q": "Mikor indokolt rendszergazdai jogosultsággal futtatni egy alkalmazást?",
    "options": [
      "Csak amikor a feladat ténylegesen magasabb jogosultságot igényel",
      "Mindig, minden programnál",
      "Kizárólag böngészés közben",
      "Soha semmilyen rendszerbeállításhoz"
    ],
    "correct": 0,
    "explanation": "A legkisebb jogosultság elve csökkenti a kockázatokat."
  },
  {
    "id": "T02-12",
    "topic": "T02",
    "q": "Mi a helyreállítási pont szerepe Windowsban?",
    "options": [
      "Bizonyos rendszerbeállítások és rendszerállapot visszaállításának segítése",
      "Minden személyes dokumentum teljes értékű biztonsági mentése",
      "Az SSD fizikai cseréje",
      "Internetkapcsolat gyorsítása"
    ],
    "correct": 0,
    "explanation": "A helyreállítási pont nem helyettesíti a felhasználói fájlok mentését."
  },
  {
    "id": "T02-13",
    "topic": "T02",
    "q": "Mire használható a BitLocker támogatott Windows-kiadásokban?",
    "options": [
      "Meghajtók adatainak titkosítására",
      "Wi-Fi jelerősség mérésére",
      "Nyomtatófej tisztítására",
      "RAM-modulok tesztelésére"
    ],
    "correct": 0,
    "explanation": "A BitLocker teljes meghajtó- vagy kötettitkosítást biztosíthat."
  },
  {
    "id": "T02-14",
    "topic": "T02",
    "q": "Mit jelent a többfaktoros hitelesítés?",
    "options": [
      "Különböző típusú azonosítási tényezők kombinálása",
      "Kétszer ugyanazt a jelszót megadni",
      "Két böngészőablakot megnyitni",
      "Két azonos felhasználónevet használni"
    ],
    "correct": 0,
    "explanation": "Például jelszó és hitelesítő alkalmazás együtt."
  },
  {
    "id": "T02-15",
    "topic": "T02",
    "q": "Mi a különbség a frissítés és a tiszta telepítés között?",
    "options": [
      "Tiszta telepítésnél a korábbi rendszer megtartása nem cél, frissítésnél gyakran megőrizhetők adatok és alkalmazások",
      "Mindkettő mindig minden fájlt megőriz",
      "Frissítés csak hálózat nélkül lehetséges",
      "Tiszta telepítést csak mobilon lehet végezni"
    ],
    "correct": 0,
    "explanation": "Frissítés és tiszta telepítés eltérő adatmegőrzési lehetőségekkel jár."
  },
  {
    "id": "T02-16",
    "topic": "T02",
    "q": "Mit érdemes ellenőrizni egy OS telepítése előtt?",
    "options": [
      "Hardverkövetelmények és kompatibilitás",
      "A háttérkép kedvenc színét",
      "A monitor márkájának népszerűségét",
      "Az egérpad fizikai méretét"
    ],
    "correct": 0,
    "explanation": "A telepítéshez megfelelő processzor, memória, tárhely és firmware-támogatás szükséges."
  },
  {
    "id": "T02-17",
    "topic": "T02",
    "q": "Mi a Secure Boot egyik célja?",
    "options": [
      "A rendszerindítás során nem megbízható kód betöltésének akadályozása",
      "A felhasználói fájlok tömörítése",
      "A monitor fényerejének állítása",
      "A Wi-Fi csatorna automatikus kiválasztása"
    ],
    "correct": 0,
    "explanation": "A Secure Boot az indítási lánc ellenőrzését támogatja."
  },
  {
    "id": "T02-18",
    "topic": "T02",
    "q": "Milyen előny adódik külön standard és rendszergazdai fiók használatából?",
    "options": [
      "Csökken a hétköznapi tevékenységek magas jogosultságú kockázata",
      "Kikapcsolható minden frissítés",
      "A RAM kétszer gyorsabb lesz",
      "A kijelző több pixelt kap"
    ],
    "correct": 0,
    "explanation": "A szokásos munkához elegendő az alacsonyabb jogosultság."
  },
  {
    "id": "T03-01",
    "topic": "T03",
    "q": "Mi a CPU fő feladata a számítógépben?",
    "options": [
      "Utasítások végrehajtása és számítások végzése",
      "Hosszú távú fájltárolás áram nélkül",
      "A kijelző üvegének védelme",
      "Hálózati kábelek összekötése"
    ],
    "correct": 0,
    "explanation": "A CPU a programutasításokat dolgozza fel."
  },
  {
    "id": "T03-02",
    "topic": "T03",
    "q": "Melyik állítás igaz a RAM-ról?",
    "options": [
      "Gyors, jellemzően illékony munkamemória",
      "Mechanikus adattároló lemez",
      "Kizárólag hálózati csatoló",
      "Áram nélkül is biztosan megőrzi minden adatát"
    ],
    "correct": 0,
    "explanation": "A RAM tartalma rendszerint elvész tápellátás nélkül."
  },
  {
    "id": "T03-03",
    "topic": "T03",
    "q": "Mi az SSD egyik előnye a hagyományos HDD-vel szemben?",
    "options": [
      "Nincs benne forgó lemezt tartalmazó mechanika",
      "Mindig korlátlan kapacitású",
      "A processzort helyettesíti",
      "Kizárólag optikai lemezt olvas"
    ],
    "correct": 0,
    "explanation": "Az SSD félvezetős adattároló, így nem tartalmaz hagyományos mozgó író-olvasó szerkezetet."
  },
  {
    "id": "T03-04",
    "topic": "T03",
    "q": "Mi a tápegység (PSU) feladata az asztali PC-ben?",
    "options": [
      "A komponensek számára megfelelő tápfeszültségek biztosítása",
      "IP-címek kiosztása",
      "Operációs rendszer telepítése",
      "Monitor-képpontok renderelése"
    ],
    "correct": 0,
    "explanation": "A tápegység az elektromos energiát a hardver számára használható feszültségekre alakítja."
  },
  {
    "id": "T03-05",
    "topic": "T03",
    "q": "Mi az alaplap egyik fő szerepe?",
    "options": [
      "A számítógép alkatrészei közötti kapcsolatok biztosítása",
      "Kizárólag hang előállítása",
      "Az operációs rendszer felhőbe mentése",
      "A képernyő pixeleinek megvilágítása"
    ],
    "correct": 0,
    "explanation": "A processzor, RAM, háttértár és bővítők az alaplapon keresztül kommunikálnak."
  },
  {
    "id": "T03-06",
    "topic": "T03",
    "q": "Melyik feladathoz különösen hasznos a GPU?",
    "options": [
      "Képi és párhuzamos számítások gyorsítása",
      "Adatok végleges papíralapú tárolása",
      "Áramszünet megelőzése",
      "Ethernet-kábel krimpelése"
    ],
    "correct": 0,
    "explanation": "A GPU grafikus és bizonyos párhuzamos számításokra optimalizált."
  },
  {
    "id": "T03-07",
    "topic": "T03",
    "q": "Mi a hálózati adapter (NIC) szerepe?",
    "options": [
      "Hálózati kommunikáció megvalósítása",
      "Kizárólag hangszóró meghajtása",
      "A BIOS beállításainak nyomtatása",
      "A CPU hűtőventilátorának tisztítása"
    ],
    "correct": 0,
    "explanation": "A NIC vezetékes vagy vezeték nélküli hálózati csatlakozást biztosíthat."
  },
  {
    "id": "T03-08",
    "topic": "T03",
    "q": "Mit jelent a mobil eszköz akkumulátorának Wh értéke?",
    "options": [
      "Az eltárolható energia mennyiségének egyik mértékét",
      "A kijelző képpontjainak számát",
      "A processzor magjainak számát",
      "A Wi-Fi hálózat nevét"
    ],
    "correct": 0,
    "explanation": "A wattóra energiamennyiség mértékegysége."
  },
  {
    "id": "T03-09",
    "topic": "T03",
    "q": "Melyik csatlakozó alkalmas gyakran digitális kép és hang továbbítására?",
    "options": [
      "HDMI",
      "RJ11 kizárólag",
      "SATA adatcsatlakozó kizárólag",
      "3 tűs ventilátorcsatlakozó"
    ],
    "correct": 0,
    "explanation": "A HDMI képet és hangot továbbíthat."
  },
  {
    "id": "T03-10",
    "topic": "T03",
    "q": "Mi igaz az USB-C csatlakozóra?",
    "options": [
      "A csatlakozó formáját írja le, nem önmagában a maximális adatsebességet",
      "Minden USB-C port biztosan Thunderbolt 5",
      "Csak analóg videóhoz használható",
      "Kizárólag töltésre alkalmas"
    ],
    "correct": 0,
    "explanation": "A tényleges funkciókat és sebességet az adott port szabványtámogatása határozza meg."
  },
  {
    "id": "T03-11",
    "topic": "T03",
    "q": "Mire szolgál a hűtőrendszer a számítógépben?",
    "options": [
      "Az alkatrészek üzemi hőmérsékletének megfelelő tartományban tartására",
      "A RAM kapacitásának növelésére",
      "A merevlemez adatainak titkosítására",
      "A MAC-cím módosítására"
    ],
    "correct": 0,
    "explanation": "A hő elvezetése akadályozza a túlmelegedést."
  },
  {
    "id": "T03-12",
    "topic": "T03",
    "q": "Melyik háttértár őrzi meg rendszerint az adatokat kikapcsolt állapotban is?",
    "options": [
      "SSD",
      "CPU-regiszter",
      "L1 cache",
      "DDR4 RAM"
    ],
    "correct": 0,
    "explanation": "Az SSD nem felejtő adattároló."
  },
  {
    "id": "T04-01",
    "topic": "T04",
    "q": "Mi az első biztonságos lépés asztali számítógép belső portalanítása előtt?",
    "options": [
      "Kikapcsolás és áramtalanítás",
      "Fémeszközzel a bekapcsolt tápegységbe nyúlni",
      "Áram alatt folyadékot permetezni",
      "Ventilátort ujjunkkal gyorsítani"
    ],
    "correct": 0,
    "explanation": "Kikapcsolt, leválasztott készülék mellett csökkenthető a veszély; a tápegységet nem szabad felnyitni."
  },
  {
    "id": "T04-02",
    "topic": "T04",
    "q": "Mire használhatók a háttértár SMART-adatai?",
    "options": [
      "A meghajtó egészségi állapotára utaló mutatók követésére",
      "A CPU típusának megváltoztatására",
      "A Wi-Fi jelszó visszafejtésére",
      "A fájlok automatikus javításának garantálására"
    ],
    "correct": 0,
    "explanation": "A SMART állapotjelzők segíthetnek hibák felismerésében, de nem helyettesítik a mentést."
  },
  {
    "id": "T04-03",
    "topic": "T04",
    "q": "Mire kell különösen figyelni monitor tisztításakor?",
    "options": [
      "A gyártó útmutatójának megfelelő, kímélő tisztításra",
      "Erős oldószert közvetlenül a panelre önteni",
      "Fémszivaccsal dörzsölni",
      "Kizárólag magasnyomású vízzel mosni"
    ],
    "correct": 0,
    "explanation": "A nem megfelelő tisztítószer és módszer károsíthatja a kijelzőt."
  },
  {
    "id": "T04-04",
    "topic": "T04",
    "q": "Miért ajánlott rendszeresen biztonsági mentést készíteni?",
    "options": [
      "Hardverhiba, véletlen törlés vagy zsarolóvírus miatti adatvesztés mérséklésére",
      "Mert minden mentés növeli a processzormagok számát",
      "Mert a mentés kiváltja a vírusvédelmet",
      "Mert a felhő minden esetben hibátlan"
    ],
    "correct": 0,
    "explanation": "A mentés az adat-helyreállítás alapvető eszköze."
  },
  {
    "id": "T04-05",
    "topic": "T04",
    "q": "Mi lehet túlmelegedő notebooknál indokolt karbantartási lépés?",
    "options": [
      "Szellőzőnyílások és hűtőrendszer ellenőrzése",
      "A ventilátor tartós letiltása",
      "A készülék letakarása használat közben",
      "A hőmérsékletjelzés figyelmen kívül hagyása"
    ],
    "correct": 0,
    "explanation": "A por és az elégtelen légáramlás növelheti a hőmérsékletet."
  },
  {
    "id": "T04-06",
    "topic": "T04",
    "q": "Miért fontos az alkalmazások és a firmware támogatott frissítése?",
    "options": [
      "Hibajavítások és biztonsági javítások miatt",
      "Hogy minden mentést töröljünk",
      "Hogy a hálózati kábel rövidebb legyen",
      "Hogy megszűnjön a hozzáférés-vezérlés"
    ],
    "correct": 0,
    "explanation": "A támogatott frissítések működési és biztonsági problémákat orvosolhatnak."
  },
  {
    "id": "T05-01",
    "topic": "T05",
    "q": "Mi a DHCP egyik alapvető szolgáltatása?",
    "options": [
      "IP-beállítások automatikus kiosztása a klienseknek",
      "Fizikai kábeljavítás",
      "Monitor fényerejének állítása",
      "Fájlok tömörítése"
    ],
    "correct": 0,
    "explanation": "A DHCP címet, átjárót és DNS-paramétereket is adhat."
  },
  {
    "id": "T05-02",
    "topic": "T05",
    "q": "Mire szolgál a DNS?",
    "options": [
      "Nevek és IP-címek közötti feloldás támogatására",
      "A RAM méretének csökkentésére",
      "Monitor kalibrálására",
      "Áram erősségének mérésére"
    ],
    "correct": 0,
    "explanation": "A DNS többek között tartományneveket tud IP-címekre feloldani."
  },
  {
    "id": "T05-03",
    "topic": "T05",
    "q": "Mi a kliensek alapértelmezett átjárójának feladata?",
    "options": [
      "A helyi hálózaton kívüli célok felé továbbítja a csomagokat",
      "Csak háttérképeket tárol",
      "Minden jelszót helyettesít",
      "A fizikai hálózati kártyát kikapcsolja"
    ],
    "correct": 0,
    "explanation": "Más hálózatok felé rendszerint útválasztóként működik."
  },
  {
    "id": "T05-04",
    "topic": "T05",
    "q": "Melyik rétegben működik tipikusan egy Ethernet-kapcsoló MAC-címek alapján?",
    "options": [
      "Az OSI 2. rétegében",
      "Az OSI 7. rétegében kizárólag",
      "Az OSI 1. rétegében kizárólag",
      "Egyik rétegben sem"
    ],
    "correct": 0,
    "explanation": "Az alap kapcsolási döntés adatkapcsolati rétegbeli MAC-címeket használ."
  },
  {
    "id": "T05-05",
    "topic": "T05",
    "q": "Mire utal az SSID egy Wi-Fi hálózatnál?",
    "options": [
      "A vezeték nélküli hálózat azonosító nevére",
      "A processzor sorozatszámára",
      "A lemez partíciószámára",
      "A DNS-rekord TTL-jére"
    ],
    "correct": 0,
    "explanation": "Az SSID a Wi-Fi hálózatot azonosító név."
  },
  {
    "id": "T05-06",
    "topic": "T05",
    "q": "Melyik protokoll jellemzően kapcsolat-orientált és megbízható adatátvitelt nyújt?",
    "options": [
      "TCP",
      "UDP",
      "ARP",
      "ICMP"
    ],
    "correct": 0,
    "explanation": "A TCP nyugtázást és újraküldést is alkalmaz a megbízható szállításhoz."
  },
  {
    "id": "T06-01",
    "topic": "T06",
    "q": "Mi a patch panel (kábelrendező) egyik szerepe?",
    "options": [
      "Strukturált hálózati kábelezés végpontjainak rendezett kivezetése",
      "IP-címek titkosítása",
      "Hálózati forgalom automatikus internetre NAT-olása",
      "Tűzfal naplók törlése"
    ],
    "correct": 0,
    "explanation": "A patch panel a fix kábelezés rendezését és átpatch-elését segíti."
  },
  {
    "id": "T06-02",
    "topic": "T06",
    "q": "Mire alkalmas egy menedzselhető switch VLAN-funkciója?",
    "options": [
      "Logikai hálózati szegmensek elkülönítésére",
      "A rézkábel optikaira alakítására szoftver nélkül",
      "A felhasználók képernyőjének tisztítására",
      "A RAM órajelének emelésére"
    ],
    "correct": 0,
    "explanation": "A VLAN-ok különálló broadcast-tartományokat hozhatnak létre."
  },
  {
    "id": "T06-03",
    "topic": "T06",
    "q": "Mi a router elsődleges szerepe?",
    "options": [
      "Különböző IP-hálózatok közötti csomagok irányítása",
      "A BIOS beállításainak tárolása",
      "A monitor HDMI-jelének erősítése",
      "A gépház földelésének helyettesítése"
    ],
    "correct": 0,
    "explanation": "A forgalomirányító hálózatok között választ útvonalat."
  },
  {
    "id": "T06-04",
    "topic": "T06",
    "q": "Mit tesz lehetővé a PoE megfelelő eszközökön?",
    "options": [
      "Tápellátás és adatok továbbítása Ethernet-kábelen",
      "RAM modul átalakítása SSD-vé",
      "Minden kábel nélküli kommunikációt",
      "A WAN-portok automatikus titkosítását"
    ],
    "correct": 0,
    "explanation": "A Power over Ethernet például kompatibilis AP vagy IP-telefon tápellátását segíti."
  },
  {
    "id": "T06-05",
    "topic": "T06",
    "q": "Mi az egyik oka a 19 hüvelykes rackszekrény használatának?",
    "options": [
      "Berendezések rendezett és szabványos rögzítése",
      "A monitor képpontjainak növelése",
      "A jelszavak automatikus lecserélése",
      "Az operációs rendszer licencének helyettesítése"
    ],
    "correct": 0,
    "explanation": "A rack segít a hálózati berendezések elhelyezésében, kábelezésében."
  },
  {
    "id": "T06-06",
    "topic": "T06",
    "q": "Milyen eszköz biztosíthat vezeték nélküli hozzáférést egy irodai vezetékes hálózathoz?",
    "options": [
      "Access point (AP)",
      "Passzív patch panel önmagában",
      "Szünetmentes tápegység önmagában",
      "USB-adatkábel önmagában"
    ],
    "correct": 0,
    "explanation": "Az AP a Wi-Fi klienseket kapcsolhatja a hálózathoz."
  },
  {
    "id": "T07-01",
    "topic": "T07",
    "q": "Melyik példa adathalász (phishing) támadásra?",
    "options": [
      "Hamis bejelentkezési oldalra irányító üzenet",
      "Saját jelszókezelő telepítése",
      "Biztonsági mentés tesztelése",
      "Operációs rendszer hivatalos frissítése"
    ],
    "correct": 0,
    "explanation": "Az adathalász üzenetek érzékeny adatok megszerzésére próbálnak rávenni."
  },
  {
    "id": "T07-02",
    "topic": "T07",
    "q": "Melyik megoldás jelent további védelmet a jelszó mellett?",
    "options": [
      "Többfaktoros hitelesítés (MFA)",
      "Ugyanazon jelszó több helyen",
      "A jelszó megosztása a csoporttal",
      "Frissítések végleges tiltása"
    ],
    "correct": 0,
    "explanation": "Az MFA további független hitelesítési tényezőt követel."
  },
  {
    "id": "T07-03",
    "topic": "T07",
    "q": "Mi a tűzfal alapvető feladata?",
    "options": [
      "Hálózati forgalom szűrése szabályok alapján",
      "A billentyűzet fizikai tisztítása",
      "A monitor színhőmérsékletének mérése",
      "A CPU magok elrejtése"
    ],
    "correct": 0,
    "explanation": "A tűzfal megenged vagy tilt hálózati kommunikációt megadott szabályok szerint."
  },
  {
    "id": "T07-04",
    "topic": "T07",
    "q": "Mit jelent a zsarolóvírus (ransomware)?",
    "options": [
      "Adatokat titkosító vagy hozzáférést korlátozó kártevő, amely váltságdíjat követelhet",
      "Felhőmentési szolgáltatás",
      "CPU tesztprogram minden esetben",
      "Hálózati dokumentáció"
    ],
    "correct": 0,
    "explanation": "A zsarolóvírusok gyakran zsarolással próbálnak pénzt szerezni."
  },
  {
    "id": "T07-05",
    "topic": "T07",
    "q": "Melyik Wi-Fi biztonsági mód korszerű megoldás támogatott eszközökön?",
    "options": [
      "WPA3",
      "WEP",
      "Nyílt, jelszó nélküli hálózat minden célra",
      "WPS PIN nyilvánosan kiírva"
    ],
    "correct": 0,
    "explanation": "A WPA3 korszerűbb biztonsági mechanizmusokat kínál, ha az eszközök támogatják."
  },
  {
    "id": "T07-06",
    "topic": "T07",
    "q": "Mit ír elő a legkisebb jogosultság elve?",
    "options": [
      "Csak a feladathoz szükséges hozzáféréseket adjuk meg",
      "Minden felhasználó legyen adminisztrátor",
      "Minden megosztás legyen nyilvános",
      "A tűzfal mindig legyen kikapcsolva"
    ],
    "correct": 0,
    "explanation": "A minimálisan szükséges jogosultság mérsékli a sérülések hatását."
  },
  {
    "id": "T08-01",
    "topic": "T08",
    "q": "Mit nyújt tipikusan az IaaS felhőszolgáltatási modell?",
    "options": [
      "Virtuális gépeket, hálózati és tárolási infrastruktúrát",
      "Kizárólag kész szövegszerkesztő felületet",
      "Csak papíralapú dokumentumtárolást",
      "Kizárólag fizikai szerverek helyszíni értékesítését"
    ],
    "correct": 0,
    "explanation": "Az IaaS infrastruktúra-erőforrásokat tesz bérelhetővé."
  },
  {
    "id": "T08-02",
    "topic": "T08",
    "q": "Mi a SaaS jellemzője?",
    "options": [
      "Kész alkalmazás használata szolgáltatásként",
      "A teljes fizikai adatközpont saját karbantartása szükséges",
      "Csak hálózati kábelvég szerelése",
      "A rendszerindító firmware cseréje"
    ],
    "correct": 0,
    "explanation": "A SaaS esetén a szolgáltató üzemelteti a használt alkalmazást."
  },
  {
    "id": "T08-03",
    "topic": "T08",
    "q": "Mit biztosít a PaaS tipikusan a fejlesztőknek?",
    "options": [
      "Alkalmazásfuttatási és fejlesztési platformot",
      "Kizárólag kézi csavarhúzókat",
      "Egyetlen kész PDF-olvasót minden esetben",
      "Kizárólag alaplapokat"
    ],
    "correct": 0,
    "explanation": "A PaaS a fejlesztés és futtatás alapinfrastruktúráját menedzseli."
  },
  {
    "id": "T08-04",
    "topic": "T08",
    "q": "Mi a virtualizáció egyik célja?",
    "options": [
      "Több elkülönített virtuális rendszer futtatása egy fizikai gépen",
      "Csak mechanikus merevlemezek használata",
      "Az IP-címek végleges törlése",
      "Minden program fordítása assemblyre"
    ],
    "correct": 0,
    "explanation": "A virtualizáció absztrakciót biztosít fizikai erőforrások felett."
  },
  {
    "id": "T08-05",
    "topic": "T08",
    "q": "Miben különbözik a konténer tipikusan egy teljes virtuális géptől?",
    "options": [
      "A gazda operációs rendszerének kernelét osztja meg",
      "Mindig külön fizikai processzora van",
      "Csak monitort tud kezelni",
      "Kizárólag papírnyomtatásra használható"
    ],
    "correct": 0,
    "explanation": "A konténerek az alkalmazásfolyamatokat izolálják, jellemzően közös kernel felett."
  },
  {
    "id": "T08-06",
    "topic": "T08",
    "q": "Mi az IoT (dolgok internete) lényege?",
    "options": [
      "Hálózatra kapcsolt érzékelők és eszközök adatcseréje",
      "Csak vezeték nélküli billentyűzetek gyártása",
      "Minden internetes oldal kézi fordítása",
      "A RAM összes adatának titkosítása"
    ],
    "correct": 0,
    "explanation": "Az IoT eszközök adatokat gyűjthetnek és hálózaton kommunikálhatnak."
  },
  {
    "id": "T08-07",
    "topic": "T08",
    "q": "Mit jelent az edge computing?",
    "options": [
      "Adatok feldolgozása a keletkezési helyükhöz közelebb",
      "Kizárólag távoli adatközpontban futtatott számítás",
      "A számítógép házának peremére szerelt ventilátor",
      "Csak offline szövegszerkesztés"
    ],
    "correct": 0,
    "explanation": "A peremhálózati feldolgozás csökkentheti a késleltetést és az adatforgalmat."
  },
  {
    "id": "T08-08",
    "topic": "T08",
    "q": "Mire képes a generatív mesterséges intelligencia?",
    "options": [
      "Tanult minták alapján új szöveg, kép vagy más tartalom előállítására",
      "Valódi forrásellenőrzés nélküli tévedhetetlenségre",
      "Minden feladat emberi felügyelet nélküli biztonságos végzésére",
      "Kizárólag elektromos áram mérésére"
    ],
    "correct": 0,
    "explanation": "A generatív MI új tartalmakat alkothat, de pontatlan is lehet."
  },
  {
    "id": "T08-09",
    "topic": "T08",
    "q": "Mi a gépi tanulás (machine learning) alapvető megközelítése?",
    "options": [
      "Mintázatok tanulása adatokból modellek segítségével",
      "Minden döntés kizárólag kézzel írt szabályból",
      "Monitorok összecsavarozása",
      "Kizárólag hálózati kábelek javítása"
    ],
    "correct": 0,
    "explanation": "A tanuló algoritmusok adatok alapján alakíthatnak ki előrejelző mintákat."
  },
  {
    "id": "T08-10",
    "topic": "T08",
    "q": "Mit hangsúlyoz a Zero Trust biztonsági modell?",
    "options": [
      "Folyamatos ellenőrzést és minimális jogosultságot, nem automatikus belső bizalmat",
      "A belső hálózat minden eszközének feltétlen megbízhatóságát",
      "A jelszavak teljes elhagyását minden feltétel nélkül",
      "A tűzfalak kötelező kikapcsolását"
    ],
    "correct": 0,
    "explanation": "A Zero Trust nem tekint automatikusan megbízhatónak egy identitást vagy eszközt a helye alapján."
  },
  {
    "id": "T08-11",
    "topic": "T08",
    "q": "Mi az IPv6-címek hossza?",
    "options": [
      "128 bit",
      "32 bit",
      "48 bit",
      "16 bit"
    ],
    "correct": 0,
    "explanation": "Az IPv6-címek 128 bitesek, az IPv4-címek 32 bitesek."
  },
  {
    "id": "T08-12",
    "topic": "T08",
    "q": "Melyik technológia használ fényt az adattovábbításhoz?",
    "options": [
      "Optikai szál",
      "Réz sodrott érpár önmagában",
      "Mechanikus merevlemez",
      "Lítiumion akkumulátor"
    ],
    "correct": 0,
    "explanation": "Az optikai hálózat fényimpulzusokat vezet optikai szálon."
  },
  {
    "id": "T08-13",
    "topic": "T08",
    "q": "Mi a 5G egyik lényeges jellemzője?",
    "options": [
      "Újabb generációs mobilrádiós adatátviteli technológia",
      "Kizárólag vezetékes Ethernet-szabvány",
      "Merevlemezes fájlrendszer",
      "Programozási nyelv"
    ],
    "correct": 0,
    "explanation": "Az 5G mobilhálózati technológia, amely többek között nagyobb kapacitást céloz."
  },
  {
    "id": "T08-14",
    "topic": "T08",
    "q": "Milyen célra használható a CDN?",
    "options": [
      "Tartalmak kiszolgálására földrajzilag elosztott szerverekről",
      "A RAM fizikai javítására",
      "Csak alaplapi ventilátorok szabályozására",
      "Operációs rendszer licencének generálására"
    ],
    "correct": 0,
    "explanation": "A tartalomelosztó hálózat csökkentheti a késleltetést a felhasználóhoz közeli kiszolgálással."
  },
  {
    "id": "T08-15",
    "topic": "T08",
    "q": "Melyik állítás igaz a felhőalapú adattárolásra?",
    "options": [
      "Hálózaton elérhető tárolási szolgáltatást nyújthat, amelynél a jogosultságok és a mentés továbbra is fontosak",
      "Automatikusan szükségtelenné tesz minden adatvédelmet",
      "Minden esetben internet nélkül elérhető",
      "Nem igényel hozzáférési szabályokat"
    ],
    "correct": 0,
    "explanation": "A felhő sem váltja ki a biztonsági szabályokat és a mentési stratégiát."
  },
  {
    "id": "T08-16",
    "topic": "T08",
    "q": "Mi a digitális iker (digital twin) alapelve?",
    "options": [
      "Valós objektum vagy folyamat digitális modellje adatkapcsolattal",
      "Fizikai hardver pontos másolása új processzorral",
      "Kizárólag biztonsági jelszó",
      "Hálózati kábel megfordítása"
    ],
    "correct": 0,
    "explanation": "A digitális iker modellezésre és megfigyelésre használható."
  },
  {
    "id": "T08-17",
    "topic": "T08",
    "q": "Mi a DevOps egyik fő célja?",
    "options": [
      "Fejlesztési és üzemeltetési együttműködés, automatizálás erősítése",
      "A fejlesztők és üzemeltetők teljes elszigetelése",
      "Minden tesztelés elhagyása",
      "Kizárólag manuális telepítések előírása"
    ],
    "correct": 0,
    "explanation": "A DevOps a gyorsabb és megbízhatóbb szállítási folyamatokat támogatja."
  },
  {
    "id": "T08-18",
    "topic": "T08",
    "q": "Mit segít a CI/CD fejlesztési gyakorlat?",
    "options": [
      "A kódváltozások automatikus tesztelését és kiadását",
      "A monitorok mechanikus rögzítését",
      "Az internet teljes kikapcsolását",
      "A jelszavak nyilvános tárolását"
    ],
    "correct": 0,
    "explanation": "A folyamatos integráció és szállítás automatizált folyamatokat jelent."
  },
  {
    "id": "T09-01",
    "topic": "T09",
    "q": "Mire szolgál a git commit?",
    "options": [
      "Egy változásállapot rögzítésére a verziótörténetben",
      "A számítógép automatikus kikapcsolására",
      "A projekt minden fájljának felhőből törlésére",
      "Egy router újraindítására"
    ],
    "correct": 0,
    "explanation": "A commit az adott pillanat kiválasztott változásait rögzíti."
  },
  {
    "id": "T09-02",
    "topic": "T09",
    "q": "Mi a Git-ág (branch) egyik célja?",
    "options": [
      "Párhuzamos fejlesztési vonal elkülönítése",
      "A merevlemez fizikai particionálása",
      "Az IP-cím végleges változtatása",
      "A program automatikus lefordítása minden esetben"
    ],
    "correct": 0,
    "explanation": "Az ágak segítségével egymástól elkülönítve fejlődhetnek változatok."
  },
  {
    "id": "T09-03",
    "topic": "T09",
    "q": "Mire használható egy pull request vagy merge request?",
    "options": [
      "Kódváltoztatások áttekintésére és összeolvasztásának kezdeményezésére",
      "A RAM frekvenciájának megváltoztatására",
      "A DNS-szerver leállítására",
      "Fizikai kapcsolók átkábelezésére"
    ],
    "correct": 0,
    "explanation": "A kódellenőrzés és közös jóváhagyás egyik eszköze."
  },
  {
    "id": "T09-04",
    "topic": "T09",
    "q": "Mi az összeolvasztási ütközés (merge conflict)?",
    "options": [
      "Olyan változásütközés, amelyet a Git nem tud automatikusan feloldani",
      "Két hálózati kábel fizikai találkozása",
      "A processzor automatikus leállítása",
      "A fájlrendszer kötelező formázása"
    ],
    "correct": 0,
    "explanation": "Az ütközést a fejlesztőknek kell kézzel rendezniük."
  },
  {
    "id": "T09-05",
    "topic": "T09",
    "q": "Mire szolgál egy issue a fejlesztői projektben?",
    "options": [
      "Feladat, hiba vagy fejlesztési javaslat nyomon követésére",
      "A hálózati kártya cseréjére",
      "A monitor fényerejének állítására",
      "A CPU hőmérsékletének kézi növelésére"
    ],
    "correct": 0,
    "explanation": "Az issue rendszer segíti a közös feladatkövetést."
  },
  {
    "id": "T09-06",
    "topic": "T09",
    "q": "Mi a git clone parancs hatása?",
    "options": [
      "Távoli tároló helyi másolatának létrehozása",
      "Véletlenszerű fájltörlés",
      "Projektadatbázis automatikus titkosítása",
      "Minden branch végleges megszüntetése"
    ],
    "correct": 0,
    "explanation": "A clone helyi Git-repozitóriumot hoz létre a távoli tároló alapján."
  },
  {
    "id": "T10-01",
    "topic": "T10",
    "q": "Mi a Kanban-tábla fő előnye?",
    "options": [
      "A feladatok állapotának vizuális követése",
      "Fájlok automatikus titkosítása",
      "Hálózati adatcsomagok irányítása",
      "Operációs rendszerek telepítése"
    ],
    "correct": 0,
    "explanation": "A Kanban oszlopokkal szemléltetheti a feladatok folyamatát."
  },
  {
    "id": "T10-02",
    "topic": "T10",
    "q": "Mire szolgál a Gantt-diagram?",
    "options": [
      "Feladatok ütemezésének és időbeli átfedéseinek ábrázolására",
      "Adatcsomagok titkosítására",
      "Hálózati kábelek tesztelésére",
      "BIOS-frissítés telepítésére"
    ],
    "correct": 0,
    "explanation": "A Gantt-diagram idővonalon jeleníti meg a projekt munkáit."
  },
  {
    "id": "T10-03",
    "topic": "T10",
    "q": "Mit jelent a mérföldkő (milestone) a projektben?",
    "options": [
      "Fontos teljesítési vagy ellenőrzési pontot",
      "Kizárólag egy naponként ismétlődő feladatot",
      "A program forráskódjának hibáját",
      "A hálózat fizikai csatlakozóját"
    ],
    "correct": 0,
    "explanation": "A mérföldkő fontos projektállapotot vagy eredményt jelöl."
  },
  {
    "id": "T10-04",
    "topic": "T10",
    "q": "Mi a projekt terjedelmének (scope) meghatározása?",
    "options": [
      "A projektbe tartozó és azon kívüli feladatok tisztázása",
      "A képernyő méretének beállítása",
      "A Git szerver fizikai helyének megváltoztatása",
      "Hálózati IP-címek automatikus kiosztása"
    ],
    "correct": 0,
    "explanation": "A scope egyértelműsíti a projekt határait és elvárásait."
  },
  {
    "id": "T10-05",
    "topic": "T10",
    "q": "Mi a sprint Scrum-környezetben?",
    "options": [
      "Rögzített időtartamú munkaciklus értéket teremtő eredménnyel",
      "Kizárólag egy program futási hibája",
      "Fájlok automatikus titkosítása",
      "Végleges fejlesztés nélküli szünet"
    ],
    "correct": 0,
    "explanation": "A sprint időkerete támogatja a rendszeres tervezést és ellenőrzést."
  },
  {
    "id": "T10-06",
    "topic": "T10",
    "q": "Mire használható a kockázati nyilvántartás?",
    "options": [
      "Lehetséges kockázatok, hatások és válaszlépések követésére",
      "A jelszavak nyilvános közzétételére",
      "Az internetkapcsolat végleges letiltására",
      "A CPU órajelének automatikus növelésére"
    ],
    "correct": 0,
    "explanation": "A kockázatkezelés segíti a problémák előzetes felismerését."
  }
];
