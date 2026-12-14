"use client";

import { useState } from "react";
import s from "./InactiveSection.module.scss";

const nf = new Intl.NumberFormat("ru-RU");

export default function InactiveSection({ quiet, summary }) {
  const [openKey, setOpenKey] = useState(null);

  const sum = quiet.reduce((a, p) => a + p.count, 0);
  const share = ((sum / summary.messages) * 100).toFixed(2);
  const single = quiet.filter((p) => p.count === 1).length;
  const oneDigits = quiet.filter((p) => p.count <= 5).length;
  const maxCount = quiet.length ? quiet[quiet.length - 1].count : 0;

  return (
    <div className={s.wrap}>
      <div className={s.intro}>
        <div className={s.introMain}>
          <p className={s.introLabel}>Минимальная активность</p>
          <p className={s.introBig + " num"}>{quiet.length}</p>
          <p className={s.introNote}>
            самых тихих участников года. Вместе они написали{" "}
            <b className="num">{nf.format(sum)}</b> сообщений — это{" "}
            <b className="num">{share}%</b> всей переписки. Нажмите на имя, чтобы
            развернуть всю переписку человека с датами.
          </p>
        </div>
        <ul className={s.introStats}>
          <li>
            <b className="num">{single}</b>
            <span>ровно одно сообщение за год</span>
          </li>
          <li>
            <b className="num">{oneDigits}</b>
            <span>написали не больше пяти</span>
          </li>
          <li>
            <b className="num">{maxCount}</b>
            <span>максимум в этом списке</span>
          </li>
        </ul>
      </div>

      <ol className={s.list}>
        {quiet.map((p, i) => {
          const open = openKey === p.key;
          return (
            <li key={p.key + p.name} className={open ? s.item + " " + s.itemOpen : s.item}>
              <button
                type="button"
                className={s.row}
                onClick={() => setOpenKey(open ? null : p.key)}
                aria-expanded={open}
              >
                <span className={s.rank + " num"}>{String(i + 1).padStart(2, "0")}</span>
                <span className={s.body}>
                  <span className={s.head}>
                    <span className={s.name}>{p.name}</span>
                    <span className={s.count + " num"}>
                      {nf.format(p.count)} сообщ.
                    </span>
                  </span>
                  <span className={s.preview}>
                    {p.lastIsMedia ? (
                      <span className={s.media}>{p.lastText}</span>
                    ) : (
                      <>«{p.lastText}»</>
                    )}
                  </span>
                </span>
                <span className={open ? s.toggle + " " + s.toggleOpen : s.toggle} aria-hidden="true" />
              </button>

              {open && p.history && (
                <div className={s.history}>
                  <p className={s.historyMeta + " num"}>
                    вся переписка · {nf.format(p.count)} сообщ. · первое — {p.firstLabel}
                  </p>
                  <ol className={s.msgs}>
                    {p.history.map((m, j) => (
                      <li key={j} className={s.msg}>
                        <span className={s.msgDate + " num"}>{m.label}</span>
                        <span className={s.msgText}>
                          {m.isMedia ? (
                            <span className={s.media}>{m.text}</span>
                          ) : (
                            m.text
                          )}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
