import s from "./Nav.module.scss";

const LINKS = [
  ["summary", "01", "Сводка"],
  ["ranking", "02", "Рейтинг"],
  ["quiet", "03", "Тихие"],
  ["dormant", "04", "Замолчали"],
  ["formats", "05", "Форматы"],
  ["peaks", "06", "Пики"],
];

export default function Nav() {
  return (
    <nav className={s.nav} aria-label="Разделы отчёта">
      <div className={`wrap ${s.inner}`}>
        <span className={s.brand}>
          Детки <em>🌿</em> весна 2026 РБ
        </span>
        <ul className={s.links}>
          {LINKS.map(([id, num, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={s.link}>
                <span className={s.linkNum}>{num}</span>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
