# Informatikai és távközlési alapok – interaktív 15 kérdéses teszt

## Kész eredménytáblázat

[Google Táblázat – tanulói eredmények](https://docs.google.com/spreadsheets/d/1Aa3KcBvCUgFBmQ5aG7x1oLuiEFNdusoHevsohwZE8OY/edit?usp=drivesdk)

A munkafüzet már létezik, külön **Eredmények**, **Válaszok**, **Munkamenetek** és **Útmutató** munkalappal. A tanulók ne kapjanak közvetlen szerkesztési jogot a táblázathoz.

## Telepítés – 5 lépés

1. Nyisd meg: https://script.google.com/ és válaszd az **Új projekt** lehetőséget.
2. Az alapértelmezett `Code.gs` fájl teljes tartalmát cseréld ki a csomagban lévő **Code.gs** tartalmára.
3. A bal oldali **+** ikon segítségével hozz létre egy új `Questions` nevű **szkriptfájlt** (`Questions.gs`), és illeszd be a csomag **Questions.gs** tartalmát. Ez tartalmazza a 90 megoldásos kérdést – **ne publikáld nyilvánosan**.
4. Hozz létre egy új `Index` nevű **HTML-fájlt** (`Index.html`) és másold bele a csomag **Index.html** fájljának teljes tartalmát.
5. Mentsd el a projektet. A felső függvényválasztóban válaszd ki a `setup` függvényt, majd kattints a **Futtatás** gombra. Első alkalommal engedélyezd a szükséges Google-hozzáférést. A függvény a meglévő eredménytáblázatot beállítja. Ezután **Telepítés → Új telepítés → Webalkalmazás**; a **Futtatás mint** mezőnél saját fiókodat válaszd, a **Hozzáférés** mezőnél állítsd be a tényleges tanulói körnek megfelelő jogosultságot (például intézményi fiókok vagy „Bárki” ha az intézményi szabályok megengedik). Másold ki a `.../exec` webalkalmazás-URL-t, és ezt add meg a Classroom-feladatban.

**FONTOS:** Ez a weboldal **Google Apps Script webalkalmazásként** működik, nem hagyományos statikus GitHub Pages-oldalként. A kliens a `google.script.run` módszert használja, ezért a helyes megoldások a szerveren maradhatnak, és az eredmények a saját jogosultságoddal kerülnek a Google Táblázatba. Ha később GitHub Pages-en szeretnéd hostolni, külön hitelesített API-réteg és eltérő kommunikációs kialakítás szükséges.

## Főbb funkciók

- 15 kérdés / teszt, 90 kérdéses szerveroldali bankból, a megadott 10 témakör szerinti **pontos darabszámmal**.
- 30 perces időkeret (az óra időtartamát a `Code.gs` fájlban lévő `TIME_LIMIT_MINUTES` változóval lehet átállítani).
- Kérdés- és válaszsorrend véletlenszerű; 1 jó megoldás / kérdés; előre-hátra navigáció; megjelölés; folyamatjelző; megválaszolatlanok számolása.
- Értékelés: **0–39,99% = 1**, **40–49,99% = 2**, **50–59,99% = 3**, **60–79,99% = 4**, **80–100% = 5**.
- A javítás **csak a szerveren** történik; részletes helyes/hibás/üres visszajelzés és magyarázat csak beadás után.
- A beadás egyedi azonosítója megakadályozza a duplikált összesítő- és válaszsorok rögzítését újrapróbáláskor.
- Megszakadt internetkapcsolat vagy blokkolás esetén nincs hamis „sikeres mentés” visszajelzés: helyi mentés, **Mentés újrapróbálása** és **JSON biztonsági másolat** érhető el. A helyi mentéshez a böngésző tárolója szükséges, ezért teljes adattárolás-tiltás vagy böngésző-adattisztítás esetén a JSON-fájl a fontos tartalék.
- A jegyzőkönyv az **Eredmények** lapon, a részletes kérdés- és válaszadatok a **Válaszok** lapon, a munkamenet-azonosítók a **Munkamenetek** lapon jelennek meg.

## Reklámblokkoló és mentési kapcsolat

A kommunikáció közvetlenül a Google Apps Script szolgáltatás beépített `google.script.run` hívásain keresztül zajlik, nem harmadik féltől származó mérési pixelen vagy reklámkiszolgálón. Ha valamilyen reklámblokkoló magát a Google-szolgáltatást is tiltja, a mentést **egyetlen webalkalmazás sem tudja garantálni**. Ezért a rendszer 3 próbálkozás után egyértelműen jelzi, ha nincs mentési visszaigazolás, és lehetővé teszi a dolgozat JSON-fájlként való kimentését.

A dolgozat **csak akkor számít beadottnak**, amikor a Google szerver visszaadja a **„Sikeres rögzítés”** üzenetet és a visszaigazolási azonosítót. Éles használat előtt próbálj ki legalább egy tesztbeküldést az iskolai gépeken, a jellemző reklámblokkolókkal is.

## Tanári ellenőrzés telepítés után

1. Nyisd meg a webalkalmazás `.../exec` címét és kezdj egy tesztet saját névvel.
2. Jelölj meg néhány választ; lapozz a kérdések között; ellenőrizd az időzítőt.
3. Add be, majd nyisd meg az eredménytáblázatot: egy sor legyen az **Eredmények** lapon és 15 sor a **Válaszok** lapon.
4. Frissítsd az eredményoldalt, és ellenőrizd, hogy nem keletkezik újabb eredménysor.
5. Próbáld ki tiltott hálózati kapcsolattal is a helyi újrapróbálást és a JSON-mentést.

**Fontos adatvédelmi megjegyzés:** ha a webalkalmazás „Bárki” hozzáféréssel fut, bárki, aki ismeri a URL-t, kezdeményezhet beküldést. A beküldött név önmagában nem bizonyít személyazonosságot. Valódi, azonosított számonkéréshez intézményi Google-fiókhoz kötött hozzáférést ajánlunk.
