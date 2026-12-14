import Link from "next/link";
import { notFound } from "next/navigation";
import data from "@/data/chat.json";
import s from "./page.module.scss";

const nf = new Intl.NumberFormat("ru-RU");

// карточка целиком зависит от параметра маршрута — разрешаем блокирующий переход
export const instant = false;

export function generateStaticParams() {
  return data.ranking.map((p) => ({ key: String(p.rank) }));
}

export default async function PersonPage({ params }) {
  const { key } = await params;
  const { ranking, appear, summary } = data;

  const person = ranking.find((p) => String(p.rank) === key);
  if (!person) notFound();

  const appearRow =
    appear.find((a) => a.rank === person.rank) ||
    appear.find((a) => a.name === person.name) ||
    null;

  const share = (person.count / summary.messages) * 100;
  const sharePct = share >= 1 ? share.toFixed(1) : share.toFixed(2);

  const activeDays = Math.max(
    1,
    Math.round((Date.parse(person.last) - Date.parse(person.first)) / 86400000)
  );
  const endTs = Math.max(...ranking.map((p) => Date.parse(p.last)));
  const idleDays = Math.round((endTs - Date.parse(person.last)) / 86400000);
  const perActiveDay = Math.round(person.count / activeDays);

  const appearance = appearRow
    ? appearRow.src === "first-message"
      ? "первое сообщение в чате — это и было появление"
      : appearRow.how === "invite"
        ? `присоединился(ась) по приглашению — ${appearRow.inviter}`
        : "присоединился(ась) по ссылке-приглашению"
    : null;

  return (
    <main className={`wrap ${s.page}`}>
      <div className={s.topbar}>
        <Link href="/" className={s.brand}>
          Детки <em>🌿</em> весна 2026 РБ
        </Link>
        <Link href="/#ranking" className={s.back}>
          ← Ко всем участникам
        </Link>
      </div>

      <header className={s.head}>
        <p className={s.eyebrow}>Карточка участника · {person.rank} из {ranking.length}</p>
        <div className={s.titleRow}>
          <h1 className={s.name}>
            {person.name}
            {person.isBot ? <span className={s.tag}>бот</span> : null}
          </h1>
          <p className={s.rank}>
            <span className={s.rankNum + " num"}>№{person.rank}</span>
            <span className={s.rankCap}>место в рейтинге</span>
          </p>
        </div>
      </header>

      <ul className={s.stats}>
        <li>
          <b className="num">{nf.format(person.count)}</b>
          <span>сообщений за год</span>
        </li>
        <li>
          <b className="num">{sharePct}%</b>
          <span>всей переписки чата</span>
        </li>
        <li>
          <b className="num">{person.photos ? nf.format(person.photos) : "—"}</b>
          <span>фотографий</span>
        </li>
        <li>
          <b className="num">{nf.format(perActiveDay)}</b>
          <span>сообщений в день активности</span>
        </li>
      </ul>

      <section className={s.grid}>
        <article className={s.card}>
          <p className={s.cardLabel}>Первый след</p>
          <p className={s.cardValue}>{person.firstLabel}</p>
          <p className={s.cardNote}>
            Длительность активности — {nf.format(activeDays)}{" "}
            {activeDays % 10 === 1 && activeDays % 100 !== 11
              ? "день"
              : [2, 3, 4].includes(activeDays % 10) &&
                  ![12, 13, 14].includes(activeDays % 100)
                ? "дня"
                : "дней"}
            : от первого сообщения до последнего.
          </p>
        </article>

        <article className={s.card}>
          <p className={s.cardLabel}>Последнее сообщение</p>
          <p className={s.cardValue}>{person.lastLabel}</p>
          <p className={s.quote}>
            {person.lastIsMedia ? (
              <span className={s.media}>{person.lastText}</span>
            ) : (
              <>«{person.lastText}»</>
            )}
          </p>
          <p className={s.cardNote}>
            {idleDays <= 1
              ? "человек пишет в чат прямо сейчас"
              : `с тех пор прошло ${nf.format(idleDays)} дней`}
          </p>
        </article>

        <article className={s.card}>
          <p className={s.cardLabel}>Как появился в чате</p>
          <p className={s.cardValue}>
            {appearRow ? appearRow.label : person.firstLabel}
          </p>
          <p className={s.cardNote}>
            {appearance || "данные о появлении недоступны"}
            {appearRow && appearRow.src === "first-message"
              ? " — система не зафиксировала отдельного приглашения."
              : ""}
          </p>
        </article>
      </section>

      {person.history ? (
        <section className={s.history}>
          <header className={s.historyHead}>
            <h2 className={s.historyTitle}>Вся переписка человека</h2>
            <p className={s.historyMeta + " num"}>
              {nf.format(person.count)} сообщений · первое — {person.firstLabel}
            </p>
          </header>
          <ol className={s.msgs}>
            {person.history.map((m, j) => (
              <li key={j} className={s.msg}>
                <span className={s.msgDate + " num"}>{m.label}</span>
                <span className={s.msgText}>
                  {m.isMedia ? <span className={s.media}>{m.text}</span> : m.text}
                </span>
              </li>
            ))}
          </ol>
        </section>
      ) : (
        <section className={s.note}>
          <p className={s.noteTitle}>Тексты сообщений недоступны</p>
          <p className={s.noteText}>
            Полный список реплик с датами сохраняется для участников, которые
            написали не больше пятисот сообщений за год. {person.name} — один из
            самых активных авторов, поэтому в экспорте осталась только сводная
            статистика. Выше приведено последнее сообщение человека в чате.
          </p>
        </section>
      )}
    </main>
  );
}
