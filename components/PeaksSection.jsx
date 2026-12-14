import s from "./PeaksSection.module.scss";

const nf = new Intl.NumberFormat("ru-RU");

export default function PeaksSection({ peaks }) {
  const { monthly, hours, dow, busiestHour, busiestDow, topDays, top3 } = peaks;

  const monthMax = Math.max(...monthly.map((m) => m.count));
  const hourMax = Math.max(...hours.map((h) => h.count));
  const dowMax = Math.max(...dow.map((d) => d.count));

  return (
    <div className={s.wrap}>
      <figure className={s.block}>
        <figcaption className={s.cap}>
          <span className={s.capTitle}>Сообщения по месяцам</span>
          <span className={s.capNote}>
            {monthly.length} месяцев · от первого месяца истории до последнего
          </span>
        </figcaption>
        <div className={s.monthly}>
          {monthly.map((m) => (
            <div key={m.ym} className={s.col} title={`${m.label}: ${nf.format(m.count)}`}>
              <span className={s.colValue + " num"}>{nf.format(m.count)}</span>
              <span className={s.colTrack}>
                <span
                  className={s.colBar}
                  style={{ height: `${Math.max((m.count / monthMax) * 100, 1)}%` }}
                />
              </span>
              <span className={s.colLabel}>
                {m.short}
                <em>{m.ym.slice(2, 4)}</em>
              </span>
            </div>
          ))}
        </div>
      </figure>

      <div className={s.two}>
        <figure className={s.block}>
          <figcaption className={s.cap}>
            <span className={s.capTitle}>Активность по часам суток</span>
            <span className={s.capNote}>
              пик — {busiestHour.label}, {nf.format(busiestHour.count)} сообщений (
              {busiestHour.pct}%)
            </span>
          </figcaption>
          <div className={s.hours}>
            {hours.map((h) => (
              <div
                key={h.h}
                className={h.count === hourMax ? `${s.hcol} ${s.hcolPeak}` : s.hcol}
                title={`${h.label}: ${nf.format(h.count)} (${h.pct}%)`}
              >
                <span className={s.hTrack}>
                  <span
                    className={s.hBar}
                    style={{ height: `${Math.max((h.count / hourMax) * 100, 1)}%` }}
                  />
                </span>
                <span className={s.hLabel + " num"}>
                  {h.h % 3 === 0 ? String(h.h).padStart(2, "0") : ""}
                </span>
              </div>
            ))}
          </div>
        </figure>

        <figure className={s.block}>
          <figcaption className={s.cap}>
            <span className={s.capTitle}>Дни недели</span>
            <span className={s.capNote}>
              самый активный — {busiestDow.label}, {busiestDow.pct}% сообщений
            </span>
          </figcaption>
          <ul className={s.dow}>
            {dow.map((d) => (
              <li key={d.dow} className={s.dowRow}>
                <span className={s.dowLabel}>{d.short}</span>
                <span className={s.dowTrack}>
                  <span
                    className={d.count === dowMax ? `${s.dowBar} ${s.dowBarPeak}` : s.dowBar}
                    style={{ width: `${Math.max((d.count / dowMax) * 100, 1)}%` }}
                  />
                </span>
                <span className={s.dowValue + " num"}>{nf.format(d.count)}</span>
                <span className={s.dowPct + " num"}>{d.pct}%</span>
              </li>
            ))}
          </ul>
        </figure>
      </div>

      <div className={s.days}>
        <figure className={`${s.block} ${s.blockPodium}`}>
          <figcaption className={s.cap}>
            <span className={s.capTitle}>Абсолютные рекорды</span>
            <span className={s.capNote}>три самых громких дня чата</span>
          </figcaption>
          <ol className={s.podium}>
            {top3.map((d, i) => (
              <li key={d.date} className={s.podiumItem}>
                <span className={s.podiumPlace + " num"}>{i + 1}</span>
                <span className={s.podiumValue + " num"}>{nf.format(d.count)}</span>
                <span className={s.podiumDate}>
                  {d.label}
                  <em>{d.weekday}</em>
                </span>
              </li>
            ))}
          </ol>
        </figure>

        <figure className={s.block}>
          <figcaption className={s.cap}>
            <span className={s.capTitle}>Топ-10 дней</span>
            <span className={s.capNote}>по количеству сообщений</span>
          </figcaption>
          <ol className={s.top10}>
            {topDays.map((d, i) => (
              <li key={d.date} className={s.topRow}>
                <span className={s.topRank + " num"}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.topDate}>{d.label}</span>
                <span className={s.topWd}>{d.weekday}</span>
                <span className={s.topCount + " num"}>{nf.format(d.count)}</span>
              </li>
            ))}
          </ol>
        </figure>
      </div>
    </div>
  );
}
