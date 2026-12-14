import s from "./DormantSection.module.scss";

const nf = new Intl.NumberFormat("ru-RU");

const plural = (n, [one, few, many]) => {
  const a = Math.abs(n) % 100;
  const b = a % 10;
  if (a > 10 && a < 20) return many;
  if (b > 1 && b < 5) return few;
  if (b === 1) return one;
  return many;
};
const MONTHS = ["месяц", "месяца", "месяцев"];

export default function DormantSection({ dormant }) {
  return (
    <ol className={s.list}>
      {dormant.map((p) => {
        const months = Math.max(1, Math.round(p.idleDays / 30));
        return (
          <li key={p.key + p.name} className={s.row}>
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
              <p className={s.meta}>
                последнее сообщение — {p.lastLabel}
              </p>
            </div>
            <div className={s.silence}>
              <span className={s.silenceNum + " num"}>{months}</span>
              <span className={s.silenceWord}>
                {plural(months, MONTHS)} тишины
              </span>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
