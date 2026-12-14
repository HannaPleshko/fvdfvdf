import s from "./Section.module.scss";

export function Section({ id, index, eyebrow, title, lead, aside, children }) {
  return (
    <section id={id} className={s.section}>
      <div className={s.rail}>
        <span className={s.index}>{index}</span>
        <span className={s.railLine} aria-hidden="true" />
        <span className={s.eyebrow}>{eyebrow}</span>
      </div>
      <div className={s.body}>
        <header className={s.head}>
          <h2 className={s.title}>{title}</h2>
          {lead ? <p className={s.lead}>{lead}</p> : null}
          {aside ? <div className={s.aside}>{aside}</div> : null}
        </header>
        {children}
      </div>
    </section>
  );
}
