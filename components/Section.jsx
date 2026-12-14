"use client";

import { useEffect, useRef, useState } from "react";
import s from "./Section.module.scss";

export function Section({ id, index, eyebrow, title, lead, aside, children }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      id={id}
      className={shown ? `${s.section} ${s.shown}` : s.section}
    >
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
