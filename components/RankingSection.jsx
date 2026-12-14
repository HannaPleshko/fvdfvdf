"use client";

import { useMemo, useState } from "react";
import s from "./RankingSection.module.scss";

const nf = new Intl.NumberFormat("ru-RU");

const SORTS = [
  { key: "messages", label: "по сообщениям" },
  { key: "name", label: "по имени" },
  { key: "joined", label: "по появлению" },
];

export default function RankingSection({ ranking }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("messages");

  const max = ranking[0]?.count ?? 1;

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? ranking.filter((r) => r.name.toLowerCase().includes(q))
      : ranking.slice();
    if (sort === "name") {
      filtered.sort((a, b) => a.name.localeCompare(b.name, "ru"));
    } else if (sort === "joined") {
      filtered.sort((a, b) => a.first.localeCompare(b.first));
    } else {
      filtered.sort((a, b) => b.count - a.count);
    }
    return filtered;
  }, [ranking, query, sort]);

  const shares = rows.reduce((acc, r) => acc + r.count, 0);

  return (
    <div className={s.wrap}>
      <div className={s.controls}>
        <label className={s.search}>
          <span className={s.searchLabel}>Найти участника</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="имя…"
            className={s.input}
          />
        </label>

        <div className={s.sorts}>
          <span className={s.sortLabel}>сортировка</span>
          <div className={s.sortBtns} role="group">
            {SORTS.map((o) => (
              <button
                key={o.key}
                type="button"
                onClick={() => setSort(o.key)}
                className={sort === o.key ? `${s.sortBtn} ${s.sortBtnOn}` : s.sortBtn}
                aria-pressed={sort === o.key}
              >
                {o.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className={s.counters}>
        <span>
          показано <b className="num">{rows.length}</b> из{" "}
          <b className="num">{ranking.length}</b> участников
        </span>
        <span>
          их суммарный вклад — <b className="num">{nf.format(shares)}</b> сообщений
        </span>
      </div>

      <ol className={s.list}>
        {rows.map((r) => (
          <li key={r.key + r.name} className={s.row}>
            <span className={s.rank + " num"}>
              {String(r.rank).padStart(2, "0")}
            </span>

            <div className={s.who}>
              <span className={s.name}>
                {r.name}
                {r.isBot ? <span className={s.tag}>бот</span> : null}
              </span>
              <span className={s.meta}>
                первые сообщения — {r.firstLabel}
                {r.photos ? ` · фото: ${nf.format(r.photos)}` : ""}
              </span>
            </div>

            <div className={s.track} aria-hidden="true">
              <span
                className={s.bar}
                style={{ width: `${Math.max((r.count / max) * 100, 1.5)}%` }}
              />
            </div>

            <span className={s.count + " num"}>{nf.format(r.count)}</span>
          </li>
        ))}
        {rows.length === 0 ? (
          <li className={s.empty}>Никого не найдено — попробуйте другое имя.</li>
        ) : null}
      </ol>
    </div>
  );
}
