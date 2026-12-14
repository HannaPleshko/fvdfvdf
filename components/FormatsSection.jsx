import s from "./FormatsSection.module.scss";

const nf = new Intl.NumberFormat("ru-RU");

const COLORS = {
  textOnly: "#cfc4b4",
  photo: "#b8461f",
  round: "#d4693d",
  video: "#e08b5f",
  voice: "#1f4a3b",
  sticker: "#3a6b57",
  file: "#6d7f78",
  gif: "#8a8175",
  poll: "#a79e92",
  audio: "#bdb4a6",
  geo: "#d5cdc0",
  contact: "#e3ddd3",
  other: "#efe9df",
};

export default function FormatsSection({ formats, summary }) {
  const text = formats.find((f) => f.key === "textOnly");
  const media = formats.filter((f) => f.key !== "textOnly" && f.key !== "other");
  const mediaCount = media.reduce((a, f) => a + f.count, 0);
  const mediaPct = +((mediaCount / summary.messages) * 100).toFixed(2);
  const max = Math.max(...media.map((f) => f.count));

  return (
    <div className={s.wrap}>
      <div className={s.headline}>
        <div className={s.headlineItem}>
          <span className={s.headlineValue + " num"}>{text.pct}%</span>
          <span className={s.headlineKey}>просто текст</span>
          <span className={s.headlineNote + " num"}>
            {nf.format(text.count)} сообщений без вложений
          </span>
        </div>
        <div className={s.headlineItem}>
          <span className={s.headlineValue + " num"}>{mediaPct}%</span>
          <span className={s.headlineKey}>медиа и вложения</span>
          <span className={s.headlineNote + " num"}>
            {nf.format(mediaCount)} файлов, фото, видео, стикеров
          </span>
        </div>
        <div className={s.headlineItem}>
          <span className={s.headlineValue + " num"}>
            {nf.format(summary.photoFilesTotal)}
          </span>
          <span className={s.headlineKey}>фото всего</span>
          <span className={s.headlineNote}>отдельных файлов-картинок</span>
        </div>
      </div>

      <div className={s.strip} role="img" aria-label="Доли форматов контента">
        {formats.map((f) => (
          <span
            key={f.key}
            className={s.segment}
            style={{ flexGrow: Math.max(f.count, 0.02), background: COLORS[f.key] }}
            title={`${f.label}: ${nf.format(f.count)} (${f.pct}%)`}
          />
        ))}
      </div>
      <div className={s.stripCap}>
        <span>одна полоса = все {nf.format(summary.messages)} сообщений</span>
        <span className={s.stripCapRight}>ширина сегмента пропорциональна количеству</span>
      </div>

      <table className={s.table}>
        <thead>
          <tr>
            <th>Формат</th>
            <th className={s.thNote}>media_type / класс</th>
            <th className={s.thBar} aria-hidden="true" />
            <th className={s.thNum}>Сообщений</th>
            <th className={s.thNum}>Доля</th>
          </tr>
        </thead>
        <tbody>
          {formats.map((f) => (
            <tr key={f.key} className={f.key === "textOnly" ? s.rowMuted : ""}>
              <td className={s.tdLabel}>
                <span
                  className={s.swatch}
                  style={{ background: COLORS[f.key] }}
                  aria-hidden="true"
                />
                {f.label}
              </td>
              <td className={s.tdNote}>{f.note}</td>
              <td className={s.tdBar}>
                <span className={s.miniTrack}>
                  <span
                    className={s.miniBar}
                    style={{
                      width: `${Math.min(Math.max((f.count / max) * 100, 0.8), 100)}%`,
                      background: COLORS[f.key],
                    }}
                  />
                </span>
              </td>
              <td className={s.tdNum + " num"}>{nf.format(f.count)}</td>
              <td className={s.tdNum + " num"}>{f.pct}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
