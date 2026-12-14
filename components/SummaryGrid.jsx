import s from "./SummaryGrid.module.scss";

const nf = new Intl.NumberFormat("ru-RU");

export default function SummaryGrid({ summary }) {
  const rows = [
    ["Реальных сообщений", nf.format(summary.messages), "type = message"],
    ["Системных уведомлений", nf.format(summary.services), "type = service"],
    ["Разделителей дат", nf.format(summary.dateSeps), "заголовки дней в экспорте"],
    ["Уникальных участников", nf.format(summary.participants), `в шапке чата — ${summary.headerMembers}`],
    ["Ботов и служебных аккаунтов", nf.format(summary.bots.length), summary.bots.join(", ")],
    ["Удалённых аккаунтов", nf.format(summary.deleted.length), summary.deleted.join(", ")],
    ["Первое сообщение", summary.firstMessageLabel, "старт переписки"],
    ["Последнее сообщение", summary.lastMessageLabel, `автор — ${summary.lastMessageAuthor}`],
    ["Длительность периода", `${nf.format(summary.spanDays)} дн.`, "календарных"],
    ["Дней с активностью", nf.format(summary.activeDays), `без сообщений — ${summary.idleDays}`],
    ["Сообщений в день", nf.format(summary.avgPerDay), "среднее по календарю"],
    ["Сообщений в активный день", nf.format(summary.avgPerActiveDay), "среднее"],
  ];

  return (
    <div className={s.wrap}>
      <div className={s.grid}>
        {rows.map(([label, value, note]) => (
          <div className={s.item} key={label}>
            <div className={s.itemMain}>
              <span className={s.label}>{label}</span>
              <span className={s.value + " num"}>{value}</span>
            </div>
            <span className={s.note}>{note}</span>
          </div>
        ))}
      </div>

      <p className={s.legend}>
        <span className={s.legendKey}>Как читать</span>
        <code>type=message</code> — сообщения, <code>type=service</code> —
        системные, <code>from_id</code> — файл аватарки{" "}
        <code>photos/author_&lt;ID&gt;.jpg</code>. Смена имени объединяется в
        одного человека, тёзки с разными id остаются раздельными.
      </p>
    </div>
  );
}
