/**
 * INFORMATIKAI ÉS TÁVKÖZLÉSI ALAPOK – 15 kérdéses tudáspróba
 * Google Apps Script: szerveroldali kérdésválasztás + pontozás + visszaigazolt Sheets-mentés.
 * A Questions.gs kérdésbank NEM kerül át a böngészőbe.
 */
const SETTINGS = {
  // Ha már létrehoztuk a táblázatot, ide kerül a hiteles Google Sheet azonosítója.
  // Üres értéknél a setup() maga hoz létre Google Táblázatot a Drive-ban.
  SPREADSHEET_ID: '1Aa3KcBvCUgFBmQ5aG7x1oLuiEFNdusoHevsohwZE8OY',
  EXAM_NAME: 'Informatikai és távközlési alapok – 15 kérdés',
  TIME_LIMIT_MINUTES: 30,
  TOPICS: [
    {id:'T01', name:'Elektronikai alapfogalmak', count:1},
    {id:'T02', name:'Operációs rendszerek', count:3},
    {id:'T03', name:'PC-k és mobil eszközök', count:2},
    {id:'T04', name:'Karbantartás', count:1},
    {id:'T05', name:'Hálózati alapok', count:1},
    {id:'T06', name:'Vállalati hálózatok', count:1},
    {id:'T07', name:'Hálózatbiztonság', count:1},
    {id:'T08', name:'Modern IT-technológiák', count:3},
    {id:'T09', name:'Git és csoportmunka', count:1},
    {id:'T10', name:'Projektmenedzsment', count:1}
  ]
};

const RESULT_HEADERS = [
 'Beérkezett (szerver)', 'Vizsga', 'Egyedi próbálkozás', 'Tanuló neve', 'Osztály',
 'Kezdés (szerver)', 'Befejezés (szerver)', 'Eltelt idő (mp)', 'Pont /15', 'Százalék',
 'Érdemjegy', 'Minősítés', 'Helyes', 'Hibás', 'Üres', 'Lezárás oka',
 'Elektronika /1','Operációs rendszerek /3','PC és mobil /2','Karbantartás /1',
 'Hálózati alapok /1','Vállalati hálózatok /1','Hálózatbiztonság /1',
 'Modern IT /3','Git és csoportmunka /1','Projektmenedzsment /1',
 'Válaszok JSON'
];
const ANSWER_HEADERS = [
 'Próbálkozás azonosító','Tanuló neve','Osztály','Sorszám a tesztben',
 'Témakör','Kérdés ID','Kérdés szövege','Megjelölt válasz sorszáma',
 'Megjelölt válasz szövege','Helyes válasz sorszáma',
 'Helyes válasz szövege','Pontszám','Elérhető pont','Magyarázat'
];
const SESSION_HEADERS = [
 'Próbálkozás azonosító','Tanuló neve','Osztály','Kezdés (szerver)',
 'Kérdések és válaszsorrend JSON','Állapot','Befejezés (szerver)',
 'Mentési visszaigazolás','Lezárás oka','Eredmény JSON'
];

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('Informatikai és távközlési alapok – Interaktív teszt')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

/** Ezt egyszer futtassa a TANÁR az Apps Script szerkesztőből. */
function setup() {
  const p = PropertiesService.getScriptProperties();
  let id = SETTINGS.SPREADSHEET_ID || p.getProperty('SPREADSHEET_ID');
  if (!id) {
    const created = SpreadsheetApp.create('Informatikai és távközlési alapok – tanulói eredmények');
    id = created.getId();
    p.setProperty('SPREADSHEET_ID', id);
  }
  const ss = SpreadsheetApp.openById(id);
  initSheet_(ss, 'Eredmények', RESULT_HEADERS, '#0f766e');
  initSheet_(ss, 'Válaszok', ANSWER_HEADERS, '#0c4a6e');
  initSheet_(ss, 'Munkamenetek', SESSION_HEADERS, '#475569');
  const guide = ss.getSheetByName('Útmutató') || ss.insertSheet('Útmutató');
  if (!guide.getRange('A1').getValue()) {
    guide.getRange('A1:B12').setValues([
      ['INFORMATIKAI ÉS TÁVKÖZLÉSI ALAPOK', '15 kérdéses interaktív vizsga'],
      ['Rögzítés', 'Csak a szerver által visszaigazolt dolgozat tekinthető beadottnak.'],
      ['Újrapróbálás', 'A feladatlap automatikus helyi mentést, kézi újraküldést és JSON biztonsági másolatot is támogat.'],
      ['Pontozás', '15 kérdés, kérdésenként 1 pont.'],
      ['1 – elégtelen', '0–39,99%'],
      ['2 – elégséges', '40–49,99%'],
      ['3 – közepes', '50–59,99%'],
      ['4 – jó', '60–79,99%'],
      ['5 – jeles', '80–100%'],
      ['Részletek', 'A Válaszok lapon minden beadott kérdés külön sorban látszik.'],
      ['Munkamenetek', 'A folyamatban lévő és lezárt próbálkozások azonosítóinak nyilvántartása.'],
      ['Adatkezelés', 'Csak a tanuló neve, osztálya, válaszai és a vizsgához szükséges adatok kerülnek rögzítésre.']
    ]);
    guide.getRange('A1:B1').setFontWeight('bold').setBackground('#e2e8f0');
    guide.setColumnWidth(1, 235);
    guide.setColumnWidth(2, 760);
    guide.getRange('B1:B12').setWrap(true);
  }
  Logger.log('EREDMÉNYTÁBLÁZAT: ' + ss.getUrl());
  return {spreadsheetUrl: ss.getUrl(), spreadsheetId:id};
}

function initSheet_(ss, name, headers, bg) {
  let sheet = ss.getSheetByName(name) || ss.insertSheet(name);
  if (sheet.getMaxColumns() < headers.length) sheet.insertColumnsAfter(sheet.getMaxColumns(), headers.length-sheet.getMaxColumns());
  // Az első sort szándékosan frissítjük, a már meglévő tanulói adatokat nem bántjuk.
  sheet.getRange(1,1,1,headers.length).setValues([headers]);
  sheet.setFrozenRows(1);
  sheet.getRange(1,1,1,headers.length).setFontWeight('bold').setBackground(bg).setFontColor('#ffffff').setWrap(true);
  sheet.setRowHeight(1, 42);
  sheet.setColumnWidth(1, 175);
  if (headers.length > 2) sheet.setColumnWidth(3, 230);
}

function getDb_() {
  const id = SETTINGS.SPREADSHEET_ID || PropertiesService.getScriptProperties().getProperty('SPREADSHEET_ID');
  if (!id) throw new Error('A tanári beállítás hiányzik. A tanár futtassa a setup() függvényt az Apps Scriptben.');
  return SpreadsheetApp.openById(id);
}

function publicConfig() {
  return {title:SETTINGS.EXAM_NAME, minutes:SETTINGS.TIME_LIMIT_MINUTES,
    total:SETTINGS.TOPICS.reduce((s,t)=>s+t.count,0), topics:SETTINGS.TOPICS};
}

function startAttempt(data) {
  data = data || {};
  const name = plain_(data.name, 70), schoolClass = plain_(data.schoolClass, 35);
  if (name.length<2 || schoolClass.length<1) throw new Error('A név és osztály megadása kötelező.');
  const selected = [];
  SETTINGS.TOPICS.forEach(function(t){
    const pool = QUESTION_BANK.filter(q => q.topic === t.id);
    if (pool.length < t.count) throw new Error('Hiányos kérdésbank: '+t.id);
    shuffled_(pool).slice(0,t.count).forEach(q => selected.push({id:q.id, order:shuffled_([0,1,2,3])}));
  });
  shuffled_(selected);
  const id = Utilities.getUuid();
  const startedAt = new Date();
  getDb_().getSheetByName('Munkamenetek').appendRow([
    id, safeCell_(name), safeCell_(schoolClass), startedAt,
    JSON.stringify(selected), 'FOLYAMATBAN', '', '', '', ''
  ]);
  return {id:id, name:name, schoolClass:schoolClass, startedAt:startedAt.toISOString(),
    questions:publicQuestions_(selected), config:publicConfig()};
}

function resumeAttempt(data) {
  const id = String((data||{}).id || '').trim();
  const session = readSession_(id);
  if (!session) throw new Error('Ez a próbálkozás nem található a táblázatban.');
  if (session.status === 'LEZÁRVA') {
    if (!session.result) throw new Error('A dolgozat már be van adva, de a részletes visszaigazolás még nem érhető el. Kérd a tanár segítségét.');
    return {completed:true, result:JSON.parse(session.result)};
  }
  return {completed:false, attempt:{id:id,name:session.name,schoolClass:session.schoolClass,
    startedAt:session.startedAt.toISOString(),questions:publicQuestions_(session.selected),config:publicConfig()}};
}

function submitAttempt(data) {
  data = data || {};
  const id = String(data.id||'').trim();
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error('Hibás próbálkozás-azonosító.');
  const given = data.answers || {};
  const reason = plain_(data.reason||'Kézi beadás',50);
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(25000)) throw new Error('A mentés éppen foglalt. Kérjük, próbáld újra!');
  try {
    const ss = getDb_();
    const session = readSession_(id, ss);
    if (!session) throw new Error('A vizsgamunkamenet nem található. A helyi biztonsági másolatot NE töröld!');
    if (session.status==='LEZÁRVA' && session.result) return JSON.parse(session.result);
    const byId={}; QUESTION_BANK.forEach(q => byId[q.id]=q);
    const detail = session.selected.map(function(item,idx){
      const q=byId[item.id];
      if (!q) throw new Error('Hibás kérdésazonosító: '+item.id);
      const submitted = Object.prototype.hasOwnProperty.call(given,item.id) ? given[item.id] : null;
      const selectedPos = Number.isInteger(submitted) && submitted>=0 && submitted<4 ? submitted : null;
      const selectedOriginal = selectedPos===null ? null : item.order[selectedPos];
      const correctPos = item.order.indexOf(q.correct);
      const correct = selectedOriginal === q.correct;
      return {index:idx+1,topic:q.topic,topicName:topicName_(q.topic),id:q.id,
        q:q.q,options:item.order.map(i=>q.options[i]), selected:selectedPos,
        correctPos:correctPos,score:correct?1:0, explanation:q.explanation};
    });
    const score=detail.reduce((s,d)=>s+d.score,0), total=detail.length;
    const percent=Math.round((score/total)*10000)/100;
    const grade=percent<40?1:percent<50?2:percent<60?3:percent<80?4:5;
    const gradeText=['','elégtelen','elégséges','közepes','jó','jeles'][grade];
    const now = new Date();
    const durationSec=Math.max(0,Math.round((now-session.startedAt)/1000));
    const breakdown=SETTINGS.TOPICS.map(t=>({id:t.id,name:t.name,total:t.count,
      score:detail.filter(d=>d.topic===t.id).reduce((s,d)=>s+d.score,0)}));
    const empty=detail.filter(d=>d.selected===null).length;
    const result={saved:true,receipt:id,serverAt:now.toISOString(),id:id,
      student:session.name,schoolClass:session.schoolClass,
      startedAt:session.startedAt.toISOString(),finishedAt:now.toISOString(),
      durationSec:durationSec,score:score,total:total,percent:percent,
      grade:grade,gradeText:gradeText,correctCount:score,wrongCount:total-score-empty,
      emptyCount:empty,reason:reason,breakdown:breakdown,detail:detail};

    // Idempotens mentés: ha a táblázatba írás sikerült, de a visszajelzés megszakadt,
    // újraküldéskor ugyanazt a dolgozatot nem duplázzuk meg.
    const resultsSheet=ss.getSheetByName('Eredmények');
    if (!findExactRow_(resultsSheet,3,id)) {
      const scores=SETTINGS.TOPICS.map(t=>breakdown.find(b=>b.id===t.id).score);
      resultsSheet.appendRow([
        now,SETTINGS.EXAM_NAME,id,safeCell_(session.name),safeCell_(session.schoolClass),
        session.startedAt,now,durationSec,score,percent,grade,gradeText,
        score,total-score-empty,empty,reason,...scores,
        JSON.stringify(detail.map(d=>({id:d.id,selected:d.selected})))
      ]);
    }
    const answerSheet=ss.getSheetByName('Válaszok');
    if (!findExactRow_(answerSheet,1,id)) {
      const rows=detail.map(d=>[
        id,safeCell_(session.name),safeCell_(session.schoolClass),d.index,d.topicName,d.id,d.q,
        d.selected===null?'':d.selected+1,d.selected===null?'':d.options[d.selected],
        d.correctPos+1,d.options[d.correctPos],d.score,1,d.explanation
      ]);
      answerSheet.getRange(answerSheet.getLastRow()+1,1,rows.length,ANSWER_HEADERS.length).setValues(rows);
    }
    const sessionSheet=ss.getSheetByName('Munkamenetek');
    sessionSheet.getRange(session.row,6,1,5).setValues([[
      'LEZÁRVA',now,'RÖGZÍTVE '+id.substring(0,8),reason,JSON.stringify(result)
    ]]);
    SpreadsheetApp.flush();
    return result;
  } finally { lock.releaseLock(); }
}

function publicQuestions_(selected) {
  const map={}; QUESTION_BANK.forEach(q=>map[q.id]=q);
  return selected.map(function(item) {
    const q=map[item.id];
    return {id:q.id,topic:q.topic,topicName:topicName_(q.topic),q:q.q,
      options:item.order.map(i=>q.options[i])};
  });
}
function topicName_(id) {const t=SETTINGS.TOPICS.find(x=>x.id===id);return t?t.name:id;}
function readSession_(id, ss) {
  if (!id) return null;
  ss=ss||getDb_();
  const sheet=ss.getSheetByName('Munkamenetek');
  const row=findExactRow_(sheet,1,id);
  if (!row) return null;
  const v=sheet.getRange(row,1,1,SESSION_HEADERS.length).getValues()[0];
  return {row:row,id:v[0],name:String(v[1]),schoolClass:String(v[2]),
    startedAt: v[3] instanceof Date ? v[3]:new Date(v[3]),
    selected:JSON.parse(v[4]),status:String(v[5]),result:String(v[9]||'')};
}
function findExactRow_(sheet,col,value) {
  const last=sheet.getLastRow(); if (last<2) return 0;
  const cell=sheet.getRange(2,col,last-1,1).createTextFinder(value).matchEntireCell(true).findNext();
  return cell?cell.getRow():0;
}
function shuffled_(a) {for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function plain_(x,maxLen) {return String(x==null?'':x).replace(/[\u0000-\u001f]/g,' ').trim().slice(0,maxLen);}
function safeCell_(s){s=String(s);return /^[=+@\-]/.test(s)?"'"+s:s;}
