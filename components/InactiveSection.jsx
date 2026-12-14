import s from "./InactiveSection.module.scss";

const nf = new Intl.NumberFormat("ru-RU");
const THRESHOLD = 20;

export default function InactiveSection({ quiet, summary }) {
  const sum = quiet.reduce((a, p) => a + p.count, 0);
  const share = ((sum / summary.messages) * 100).toFixed(2);
  const single = quiet.filter((p) => p.count === 1).length;
  const underTen = quiet.filter((p) => p.count <= 10).length;

  return (
    <div className={s.grid}>
      <ol className={s.list}>
        {quiet.map((p) => (
          <li key={p.key + p.name} className={s.row}>
            <span className={s.rank + " num"}>№{p.rank}</span>
            <div className={s.body}>
              <div className={s.head}>
                <span className={s.name}>{p.name}</span>
                <span className={s.count + " num"}>
                  {nf.format(p.count)} сообщ.
                </span>
              </div>
              <p className={s.quote}>
                {p.lastIsMedia ? (
                  <span className={s.media}>{p.lastText}</span>
                ) : (
                  <>«{p.lastText}»</>
                )}
              </p>
              <p className={s.meta}>последнее сообщение — {p.lastLabel}</p>
            </div>
          </li>
        ))}
      </ol>

      <aside className={s.side}>
        <div className={s.card}>
          <p className={s.cardTitle}>Минимальная активность</p>
          <p className={s.cardBig + " num"}>{quiet.length}</p>
          <p className={s.cardNote}>
            участников написали {THRESHOLD} сообщений или меньше за весь год.
            Вместе — всего <b className="num">{nf.format(sum)}</b> сообщений, это{" "}
            <b className="num">{share}%</b> всей переписки.
          </p>
          <ul className={s.cardRows}>
            <li>
              ровно одно сообщение
              <b className="num">{single}</b>
            </li>
            <li>
              не больше десяти
              <b className="num">{underTen}</b>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
