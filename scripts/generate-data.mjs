// Генератор данных для сайта-аналитики.
// Читает HTML-экспорт Telegram и сохраняет data/chat.json
// Запуск: node scripts/generate-data.mjs [путь_к_экспорту]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, '..');
const EXPORT_DIR =
  process.argv[2] ||
  path.join(projectRoot, '..', 'ChatExport_Детки 🌿 весна 2026 РБ');
const OUT = path.join(projectRoot, 'data', 'chat.json');
// для участников с небольшим числом сообщений сохраняем полную историю —
// она нужна секции «Кто почти не оставил следа» и карточке участника
const HISTORY_LIMIT = 500;

const MONTHS = { 'января':1,'февраля':2,'марта':3,'апреля':4,'мая':5,'июня':6,'июля':7,'августа':8,'сентября':9,'октября':10,'ноября':11,'декабря':12 };
const MGEN = ['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
const MGEN_NOM = ['Январь','Февраль','Март','Апрель','Май','Июнь','Июль','Август','Сентябрь','Октябрь','Ноябрь','Декабрь'];
const WD = ['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];
const WD_SHORT = ['Вс','Пн','Вт','Ср','Чт','Пт','Сб'];
const WD_MON = ['воскресенье','понедельник','вторник','среда','четверг','пятница','суббота'];

const pad = (n) => String(n).padStart(2, '0');
const stripTags = (s) => s.replace(/<[^>]+>/g, ' ')
  .replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();

const cut = (t, n = 220) => {
  if (t.length <= n) return t;
  let s = t.slice(0, n - 1);
  // не разрываем суррогатную пару (эмодзи), иначе JSON содержит одиночный суррогат
  const last = s.charCodeAt(s.length - 1);
  if (last >= 0xd800 && last <= 0xdbff) s = s.slice(0, -1);
  return s.trimEnd() + '…';
};
const MEDIA_LABELS = [
  ['voice', 'голосовое сообщение'], ['round', 'видео-кружочек'], ['sticker', 'стикер'],
  ['video', 'видео'], ['gif', 'GIF'], ['photo', 'фото'], ['file', 'документ'],
  ['audio', 'аудиофайл'], ['poll', 'опрос'], ['geo', 'геолокация'], ['contact', 'контакт'],
];
const mediaLabel = (m) => (MEDIA_LABELS.find(([k]) => m.media[k]) || [null, 'без текста'])[1];

function parseTitle(t) {
  const m = t.match(/(\d{1,2}) (\S+) (\d{4}), (\d{2}):(\d{2}):(\d{2})/);
  if (!m) return null;
  const mo = MONTHS[m[2]];
  if (!mo) return null;
  return { y:+m[3], mo, d:+m[1], h:+m[4], mi:+m[5], s:+m[6], dateKey:`${m[3]}-${pad(mo)}-${pad(+m[1])}` };
}
function parseDateSep(t) {
  const m = t.match(/(\d{1,2}) (\S+) (\d{4})/);
  if (!m) return null;
  const mo = MONTHS[m[2]];
  if (!mo) return null;
  return { y:+m[3], mo, d:+m[1], dateKey:`${m[3]}-${pad(mo)}-${pad(+m[1])}` };
}
const fmtD = (e) => `${e.d} ${MGEN[e.mo-1]} ${e.y}`;
const tsStr = (t) => `${t.d} ${MGEN[t.mo-1]} ${t.y}, ${pad(t.h)}:${pad(t.mi)}:${pad(t.s)}`;
const tsKey = (t) => `${t.dateKey} ${pad(t.h)}:${pad(t.mi)}:${pad(t.s)}`;
const isoOf = (t) => `${t.dateKey}T${pad(t.h)}:${pad(t.mi)}:${pad(t.s)}`;
const dow = (e) => new Date(Date.UTC(e.y, e.mo-1, e.d)).getUTCDay();

// ---------------- PARSE ----------------
const files = ['messages.html'];
for (let i = 2; i <= 200; i++) if (fs.existsSync(path.join(EXPORT_DIR, `messages${i}.html`))) files.push(`messages${i}.html`);

const events = [];
let curDate = null;

for (const f of files) {
  const html = fs.readFileSync(path.join(EXPORT_DIR, f), 'utf8');
  const parts = html.split('<div class="message ');
  for (let i = 1; i < parts.length; i++) {
    const raw = parts[i];
    const cEnd = raw.indexOf('">');
    const cls = raw.slice(0, cEnd >= 0 ? cEnd : 40).replace(/[">]/g, '');
    const idM = raw.match(/^[^>]*id="([^"]+)"/);
    const id = idM ? idM[1] : null;

    if (cls.startsWith('service')) {
      const bm = raw.match(/class="body details">([\s\S]*?)<\/div>/);
      const txt = bm ? stripTags(bm[1]) : '';
      const dm = parseDateSep(txt);
      if (!id && dm) { curDate = dm; events.push({ kind:'dateSep', date:dm, text:txt }); continue; }
      events.push({ kind:'service', id, text:txt, date:curDate });
      continue;
    }

    const tm = raw.match(/class="pull_right date details" title="([^"]+)"/);
    const ts = tm ? parseTitle(tm[1]) : null;
    if (ts) curDate = { y:ts.y, mo:ts.mo, d:ts.d, dateKey:ts.dateKey };
    const am = raw.match(/photos\/author_(\d+)\.jpg/);
    const fnm = raw.match(/class="from_name"[^>]*>([\s\S]*?)<\/div>/);
    const isRound = /video_file_wrap[^"]*\bround\b/.test(raw);
    const isVid = /video_file_wrap/.test(raw) && !isRound;
    const txm = raw.match(/<div class="text">([\s\S]*?)<\/div>/);

    events.push({
      kind:'message', id, ts,
      authorId: am ? am[1] : null,
      name: fnm ? stripTags(fnm[1]) : null,
      text: txm ? stripTags(txm[1]) : '',
      photoCount: (raw.match(/class="photo_wrap/g) || []).length,
      media: {
        voice: /media_voice_message/.test(raw),
        round: isRound,
        video: isVid,
        gif: /href="gifs\//.test(raw),
        sticker: /sticker_wrap/.test(raw),
        photo: /class="photo_wrap/.test(raw),
        file: /media_file/.test(raw),
        audio: /media_audio_file/.test(raw),
        poll: /media_poll/.test(raw),
        geo: /media_location/.test(raw),
        contact: /media_contact/.test(raw),
      },
      hasText: /<div class="text">/.test(raw),
      hasRoundOrVideo: isRound || isVid,
    });
  }
}

// автор для «joined»-блоков наследуется от предыдущего
let lastNm = null, lastId = null;
for (const e of events) {
  if (e.kind !== 'message') continue;
  if (e.name) { lastNm = e.name; lastId = e.authorId || null; }
  e.rName = lastNm; e.rId = lastId;
}
const messages = events.filter((e) => e.kind === 'message');
const services = events.filter((e) => e.kind === 'service');
const dateSeps = events.filter((e) => e.kind === 'dateSep');

// таймстампы service-сообщений (у них нет времени — берём из соседей в тот же день)
for (let i = 0; i < events.length; i++) {
  const e = events[i];
  if (e.kind !== 'service') continue;
  if (!e.date) { e.time = '00:00'; continue; }
  let t = null;
  for (let j = i + 1; j < events.length; j++) {
    const m = events[j];
    if (m.kind === 'message' && m.ts) { if (m.ts.dateKey === e.date.dateKey) t = `${pad(m.ts.h)}:${pad(m.ts.mi)}`; break; }
  }
  if (!t) for (let j = i - 1; j >= 0; j--) {
    const m = events[j];
    if (m.kind === 'message' && m.ts) { if (m.ts.dateKey === e.date.dateKey) t = `${pad(m.ts.h)}:${pad(m.ts.mi)}`; break; }
  }
  e.time = t || '00:00';
}

// ---------------- ГРУППИРОВКА ПО ЛЮДЯМ ----------------
// по имени; внутри имени — по from_id; «фото/инициалы» одного человека склеиваются,
// если их временные отрезки не пересекаются; пересекающиеся id остаются раздельными (тёзки).
const byName = new Map();
for (const m of messages) {
  if (!byName.has(m.rName)) byName.set(m.rName, []);
  byName.get(m.rName).push(m);
}

const persons = [];
for (const [name, list] of byName) {
  const segs = new Map();
  for (const m of list) {
    const k = m.rId ? `id:${m.rId}` : 'none';
    if (!segs.has(k)) segs.set(k, []);
    segs.get(k).push(m);
  }
  const idKeys = [...segs.keys()].filter((k) => k !== 'none');
  let finalSegs;
  if (idKeys.length <= 1) {
    finalSegs = [[idKeys[0] ? idKeys[0].slice(3) : null, list.slice()]];
  } else {
    finalSegs = idKeys.map((k) => [k.slice(3), segs.get(k).slice()]);
    const noneMsgs = segs.get('none') || [];
    const ranges = finalSegs.map(([id, ms]) => {
      const ks = ms.map((m) => tsKey(m.ts)).sort();
      return { id, first: ks[0], last: ks[ks.length - 1] };
    });
    for (const m of noneMsgs) {
      const k = tsKey(m.ts);
      let best = 0, bestDist = Infinity;
      ranges.forEach((r, idx) => {
        const dist = (k >= r.first && k <= r.last) ? 0 : Math.min(
          Math.abs(Date.parse(r.first.replace(/-/g, '/')) - Date.parse(k.replace(/-/g, '/'))),
          Math.abs(Date.parse(r.last.replace(/-/g, '/')) - Date.parse(k.replace(/-/g, '/')))
        );
        if (dist < bestDist) { bestDist = dist; best = idx; }
      });
      finalSegs[best][1].push(m);
    }
  }
  for (const [id, ms] of finalSegs) {
    const s = ms.slice().sort((a, b) => tsKey(a.ts).localeCompare(tsKey(b.ts)));
    const lastMsg = s[s.length - 1];
    const history = s.length <= HISTORY_LIMIT
      ? s.map((m) => ({
          label: `${fmtD(m.ts)}, ${pad(m.ts.h)}:${pad(m.ts.mi)}`,
          date: m.ts.dateKey,
          weekday: WD[m.ts ? dow(m.ts) : 0],
          text: cut(m.text || mediaLabel(m), 320),
          isMedia: !m.text,
        }))
      : null;
    persons.push({
      name, id, key: id ? `id:${id}` : `name:${name}`, count: s.length,
      first: isoOf(s[0].ts), last: isoOf(lastMsg.ts),
      firstLabel: `${fmtD(s[0].ts)}, ${pad(s[0].ts.h)}:${pad(s[0].ts.mi)}`,
      lastLabel: `${fmtD(lastMsg.ts)}, ${pad(lastMsg.ts.h)}:${pad(lastMsg.ts.mi)}`,
      lastText: cut(lastMsg.text || mediaLabel(lastMsg)),
      lastIsMedia: !lastMsg.text,
      photos: s.reduce((a, m) => a + m.photoCount, 0),
      isBot: /bot$/i.test(name),
      history,
    });
  }
}
const rank = persons.slice().sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'ru'));
rank.forEach((a, i) => { a.rank = i + 1; });

// ---------------- АГРЕГАТЫ ----------------
const byDay = {}, byHour = {}, byDow = {}, byMonth = {};
const daySet = new Set();
for (const m of messages) {
  if (!byDay[m.ts.dateKey]) byDay[m.ts.dateKey] = 0;
  byDay[m.ts.dateKey]++;
  byHour[m.ts.h] = (byHour[m.ts.h] || 0) + 1;
  const w = dow(m.ts);
  byDow[w] = (byDow[w] || 0) + 1;
  const ym = `${m.ts.y}-${pad(m.ts.mo)}`;
  byMonth[ym] = (byMonth[ym] || 0) + 1;
  daySet.add(m.ts.dateKey);
}

const FORMAT_DEFS = [
  ['textOnly', 'Обычный текст', 'Сообщения без вложений'],
  ['photo', 'Фото', 'media_photo'],
  ['round', 'Видео-кружочки', 'media_video_message'],
  ['video', 'Видеофайлы', 'video_files'],
  ['voice', 'Голосовые', 'media_voice_message'],
  ['sticker', 'Стикеры', 'media_sticker'],
  ['file', 'Документы', 'media_file'],
  ['gif', 'GIF / анимации', 'gifs'],
  ['poll', 'Опросы', 'media_poll'],
  ['audio', 'Аудиофайлы', 'media_audio_file'],
  ['geo', 'Геолокация', 'media_location'],
  ['contact', 'Контакты', 'media_contact'],
  ['other', 'Прочее', 'без текста и распознанных медиа'],
];

const CATS = { voice:0, round:0, video:0, gif:0, sticker:0, photo:0, file:0, audio:0, poll:0, geo:0, contact:0, textOnly:0, other:0 };
for (const m of messages) {
  const d = m.media;
  if (d.voice) CATS.voice++;
  else if (d.round) CATS.round++;
  else if (d.video) CATS.video++;
  else if (d.gif) CATS.gif++;
  else if (d.sticker) CATS.sticker++;
  else if (d.photo) CATS.photo++;
  else if (d.file) CATS.file++;
  else if (d.audio) CATS.audio++;
  else if (d.poll) CATS.poll++;
  else if (d.geo) CATS.geo++;
  else if (d.contact) CATS.contact++;
  else if (m.hasText) CATS.textOnly++;
  else CATS.other++;
}
const formats = FORMAT_DEFS.map(([key, label, note]) => ({
  key, label, note, count: CATS[key],
  pct: +(CATS[key] / messages.length * 100).toFixed(2),
})).sort((a, b) => b.count - a.count);

// входы в чат
const joins = [];
for (const s of services) {
  if (!s.text) continue;
  let mm = s.text.match(/^(.*?)\s+пригласил\(а\)\s+(.+)$/);
  if (mm) joins.push({ type: 'invite', inviter: mm[1].trim(), who: mm[2].split(',').map((x) => x.trim()).filter(Boolean), date: s.date ? s.date.dateKey : null, dateLabel: s.date ? fmtD(s.date) : '—', time: s.time, text: s.text });
  mm = s.text.match(/^(.*?)\s+вступил\(а\) в группу по ссылке-приглашению$/);
  if (mm) joins.push({ type: 'link', inviter: null, who: [mm[1].trim()], date: s.date ? s.date.dateKey : null, dateLabel: s.date ? fmtD(s.date) : '—', time: s.time, text: s.text });
}
joins.sort((a, b) => (`${a.date} ${a.time}`).localeCompare(`${b.date} ${b.time}`));

const joinByName = new Map();
for (const j of joins) for (const w of j.who) {
  if (!joinByName.has(w)) joinByName.set(w, []);
  joinByName.get(w).push(j);
}
for (const v of joinByName.values()) v.sort((a, b) => (`${a.date} ${a.time}`).localeCompare(`${b.date} ${b.time}`));

const personsByName = new Map();
for (const p of persons) {
  if (!personsByName.has(p.name)) personsByName.set(p.name, []);
  personsByName.get(p.name).push(p);
}
const joinUsed = new Set();
const appear = [];
for (const [name, list] of personsByName) {
  const pl = list.slice().sort((a, b) => a.first.localeCompare(b.first));
  const jl = joinByName.get(name) || [];
  pl.forEach((p, idx) => {
    if (jl[idx]) {
      joinUsed.add(jl[idx]);
      appear.push({ name, sk: `${jl[idx].date} ${jl[idx].time}`, label: `${jl[idx].dateLabel}, ${jl[idx].time}`,
        src: 'system', how: jl[idx].type, inviter: jl[idx].inviter, count: p.count, rank: p.rank });
    } else {
      appear.push({ name, sk: p.first, label: p.firstLabel, src: 'first-message', how: null, inviter: null, count: p.count, rank: p.rank });
    }
  });
}
appear.sort((a, b) => a.sk.localeCompare(b.sk) || b.count - a.count);
const ghostJoins = joins.filter((j) => !joinUsed.has(j));

// пики
const dayArr = Object.entries(byDay).map(([k, n]) => {
  const [y, mo, d] = k.split('-').map(Number);
  const e = { y, mo, d };
  return { date: k, label: fmtD(e), weekday: WD[dow(e)], dow: dow(e), count: n };
}).sort((a, b) => b.count - a.count || a.date.localeCompare(b.date));

const dowArr = [0, 1, 2, 3, 4, 5, 6].map((k) => ({
  dow: k, label: WD_MON[k], short: WD_SHORT[k], count: byDow[k] || 0,
  pct: +(((byDow[k] || 0) / messages.length) * 100).toFixed(2),
})).sort((a, b) => b.count - a.count);

const hours = Array.from({ length: 24 }, (_, h) => ({
  h, label: `${pad(h)}:00`, count: byHour[h] || 0,
  pct: +(((byHour[h] || 0) / messages.length) * 100).toFixed(2),
}));
const busiestHour = hours.slice().sort((a, b) => b.count - a.count)[0];

const monthly = Object.keys(byMonth).sort().map((ym) => {
  const [y, mo] = ym.split('-').map(Number);
  return { ym, label: `${MGEN_NOM[mo - 1]} ${y}`, short: `${MGEN_NOM[mo - 1].slice(0, 3)}`, count: byMonth[ym] };
});

const firstTs = messages[0].ts, lastTs = messages[messages.length - 1].ts;
const spanDays = Math.round((Date.UTC(lastTs.y, lastTs.mo - 1, lastTs.d) - Date.UTC(firstTs.y, firstTs.mo - 1, firstTs.d)) / 86400000) + 1;
const lastMsgAuthor = (() => {
  const last = messages[messages.length - 1];
  const found = persons.find((p) => p.name === last.rName);
  return found ? found.name : last.rName;
})();
const bots = persons.filter((p) => p.isBot).map((p) => p.name);
const deleted = persons.filter((p) => /Удал[её]нный аккаунт/i.test(p.name)).map((p) => p.name);

const data = {
  meta: {
    chatTitle: 'Детки 🌿 весна 2026 РБ',
    source: 'HTML-экспорт Telegram',
    filesCount: files.length,
    generatedAt: new Date().toISOString(),
  },
  summary: {
    messages: messages.length,
    services: services.length,
    dateSeps: dateSeps.length,
    participants: persons.length,
    bots, deleted,
    headerMembers: 73,
    firstEventLabel: fmtD(events[0].date),
    firstMessageLabel: tsStr(firstTs),
    lastMessageLabel: tsStr(lastTs),
    lastMessageAuthor: lastMsgAuthor,
    spanDays, activeDays: daySet.size, idleDays: spanDays - daySet.size,
    avgPerDay: +(messages.length / spanDays).toFixed(2),
    avgPerActiveDay: +(messages.length / daySet.size).toFixed(2),
    msgsWithText: messages.filter((m) => m.hasText).length,
    msgsWithVideo: messages.filter((m) => m.hasRoundOrVideo).length,
    photoFilesTotal: messages.reduce((a, m) => a + m.photoCount, 0),
  },
  ranking: rank,
  joins,
  appear,
  ghostJoins,
  formats,
  peaks: {
    topDays: dayArr.slice(0, 10),
    top3: dayArr.slice(0, 3),
    busiestDow: dowArr[0],
    dow: dowArr,
    busiestHour,
    hours,
    monthly,
  },
};

fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(data, null, 2));
console.log(`OK → ${OUT}`);
console.log(`messages=${data.summary.messages} participants=${data.summary.participants} joins=${joins.length} formats=${formats.length} months=${monthly.length}`);
