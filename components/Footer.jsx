import s from "./Footer.module.scss";

export default function Footer({ meta, summary }) {
  return (
    <footer className={s.footer}>
      <div className={`wrap ${s.inner}`}>
        <div className={s.col}>
          <p className={s.title}>Источник и метод</p>
          <p>
            {meta.source}, {meta.filesCount} файлов{" "}
            <code>messages*.html</code>. Разобрано{" "}
            {summary.messages.toLocaleString("ru-RU")} сообщений,{" "}
            {summary.services} системных уведомлений и {summary.participants}{" "}
            участников.
          </p>
        </div>

        <div className={s.col}>
          <p className={s.title}>Группировка людей</p>
          <p>
            Идентификатор — файл аватарки{" "}
            <code>photos/author_&lt;ID&gt;.jpg</code>. Смена имени объединяется
            в одного человека, а тёзки с разными id остаются раздельными.
          </p>
        </div>

        <div className={s.col}>
          <p className={s.title}>Ограничения</p>
          <p>
            Экспорт HTML: у части участников нет аватарки, поэтому{" "}
            <code>from_id</code> недоступен и группировка идёт по имени. У
            системных сообщений нет времени — дата берётся из разделителя дней.
          </p>
        </div>
      </div>

      <div className={`wrap ${s.bottom}`}>
        <span>
          Данные: <code>data/chat.json</code> · пересборка:{" "}
          <code>node scripts/generate-data.mjs</code>
        </span>
        <span>
          сгенерировано{" "}
          {new Date(meta.generatedAt).toLocaleDateString("ru-RU", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </span>
      </div>
    </footer>
  );
}
