import s from "./Hero.module.scss";

const nf = new Intl.NumberFormat("ru-RU");

const FACTS = (sum) => [
  { k: "участников", v: nf.format(sum.participants), note: "писали в чат" },
  { k: "дней истории", v: nf.format(sum.spanDays), note: `${sum.activeDays} с сообщениями` },
  { k: "в среднем за день", v: nf.format(sum.avgPerDay), note: "сообщений" },
  { k: "в самый тихий…", v: nf.format(sum.idleDays), note: "дня без сообщений" },
];

export default function Hero({ summary, meta }) {
  const periodEnd = summary.lastMessageLabel.split(",")[0];
  const lead = (
    <>
      Полный разбор переписки: кто и сколько писал, когда участники попадали в
      чат, из чего состоит контент и в какие часы жизнь здесь кипит сильнее
      всего.
    </>
  );

  return (
    <header className={s.hero}>
      <div className="wrap">
        <div className={s.masthead}>
          <span className={s.eyebrow}>Telegram · аналитика чата</span>
          <span className={s.mastheadRight}>
            {meta.source} · {meta.filesCount} файлов
          </span>
        </div>

        <div className={s.titleRow}>
          <h1 className={s.title}>
            «Детки <span className={s.leaf}>🌿</span> весна 2026 РБ»
          </h1>
          <p className={s.period}>
            <span className={s.periodLabel}>период наблюдения</span>
            {summary.firstEventLabel}
            <span className={s.arrow}>→</span>
            {periodEnd}
          </p>
        </div>

        <div className={s.figureRow}>
          <p className={s.lede}>{lead}</p>
          <div className={s.figure}>
            <span className={s.figureValue + " num"}>{nf.format(summary.messages)}</span>
            <span className={s.figureCap}>
              сообщений
              <br />≈ {nf.format(Math.round(summary.avgPerDay))} в день
            </span>
          </div>
        </div>

        <ul className={s.facts}>
          {FACTS(summary).map((f) => (
            <li key={f.k} className={s.fact}>
              <span className={s.factValue + " num"}>{f.v}</span>
              <span className={s.factKey}>{f.k}</span>
              <span className={s.factNote}>{f.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
