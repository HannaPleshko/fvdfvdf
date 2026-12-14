"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import s from "./RankingSection.module.scss";

const nf = new Intl.NumberFormat("ru-RU");

const SORTS = [
  { key: "messages", label: "по сообщениям" },
  { key: "name", label: "по имени" },
  { key: "joined", label: "по появлению" },
];

const PER_PAGE = [
  { v: 10, l: "10" },
  { v: 25, l: "25" },
  { v: 50, l: "50" },
  { v: 100, l: "100" },
  { v: Infinity, l: "все" },
];

export default function RankingSection({ ranking }) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("messages");
  const [dir, setDir] = useState("desc");
  const [perPage, setPerPage] = useState(25);
  const [page, setPage] = useState(1);

  const max = ranking[0]?.count ?? 1;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = q
      ? ranking.filter((r) => r.name.toLowerCase().includes(q))
      : ranking.slice();
    const cmp = {
      messages: (a, b) => a.count - b.count,
      name: (a, b) => a.name.localeCompare(b.name, "ru"),
      joined: (a, b) => a.first.localeCompare(b.first),
    }[sort];
    base.sort(cmp);
    if (dir === "desc") base.reverse();
    return base;
  }, [ranking, query, sort, dir]);

  const total = filtered.length;
  const pageSize = perPage === Infinity ? total || 1 : perPage;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(page, pages);
  const start = (current - 1) * pageSize;
  const from = total === 0 ? 0 : start + 1;
  const to = Math.min(current * pageSize, total);
  const rows = filtered.slice(start, to);
  const shares = filtered.reduce((a, r) => a + r.count, 0);

  const reset = () => setPage(1);

  return (
    <div className={s.wrap}>
      <div className={s.controls}>
        <label className={s.search}>
          <span className={s.groupLabel}>Найти участника</span>
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              reset();
            }}
            placeholder="имя…"
            className={s.input}
          />
        </label>

        <div className={s.filters}>
          <div className={s.group}>
            <span className={s.groupLabel}>сортировка</span>
            <div className={s.btnRow} role="group" aria-label="Поле сортировки">
              {SORTS.map((o) => (
                <button
                  key={o.key}
                  type="button"
                  onClick={() => {
                    setSort(o.key);
                    reset();
                  }}
                  className={sort === o.key ? `${s.btn} ${s.btnOn}` : s.btn}
                  aria-pressed={sort === o.key}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>

          <div className={s.group}>
            <span className={s.groupLabel}>порядок</span>
            <div className={s.btnRow} role="group" aria-label="Направление сортировки">
              <button
                type="button"
                onClick={() => {
                  setDir("asc");
                  reset();
                }}
                className={dir === "asc" ? `${s.btn} ${s.btnOn}` : s.btn}
                aria-pressed={dir === "asc"}
              >
                <span className={s.arrow}>↑</span> по возрастанию
              </button>
              <button
                type="button"
                onClick={() => {
                  setDir("desc");
                  reset();
                }}
                className={dir === "desc" ? `${s.btn} ${s.btnOn}` : s.btn}
                aria-pressed={dir === "desc"}
              >
                <span className={s.arrow}>↓</span> по убыванию
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={s.counters}>
        <span>
          {total === 0 ? (
            "ничего не найдено"
          ) : (
            <>
              показано <b className="num">{from}–{to}</b> из{" "}
              <b className="num">{total}</b> участников
            </>
          )}
        </span>
        <span>
          суммарный вклад отобранных —{" "}
          <b className="num">{nf.format(shares)}</b> сообщений
        </span>
      </div>

      <p className={s.hint}>
        <span className={s.hintIcon} aria-hidden="true">
          ↗
        </span>
        Все участники кликабельны — нажмите на строку, чтобы открыть подробную
        карточку с детальной информацией.
      </p>

      <ol className={s.list}>
        {rows.map((r) => (
          <li key={r.key + r.name} className={s.item}>
            <Link href={`/person/${r.rank}`} className={s.row}>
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
            </Link>
          </li>
        ))}
        {rows.length === 0 ? (
          <li className={s.empty}>Никого не найдено — попробуйте другое имя.</li>
        ) : null}
      </ol>

      <div className={s.pagination}>
        <div className={s.group}>
          <span className={s.groupLabel}>на странице</span>
          <div className={s.btnRow} role="group" aria-label="Строк на странице">
            {PER_PAGE.map((o) => (
              <button
                key={o.l}
                type="button"
                onClick={() => {
                  setPerPage(o.v);
                  reset();
                }}
                className={perPage === o.v ? `${s.btn} ${s.btnOn}` : s.btn}
                aria-pressed={perPage === o.v}
              >
                {o.l}
              </button>
            ))}
          </div>
        </div>

        {pages > 1 ? (
          <nav className={s.pager} aria-label="Страницы рейтинга">
            <button
              type="button"
              className={s.pageBtn}
              disabled={current <= 1}
              onClick={() => setPage(current - 1)}
              aria-label="Предыдущая страница"
            >
              ‹
            </button>
            {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                type="button"
                className={n === current ? `${s.pageBtn} ${s.pageBtnOn}` : s.pageBtn}
                onClick={() => setPage(n)}
                aria-current={n === current ? "page" : undefined}
              >
                {n}
              </button>
            ))}
            <button
              type="button"
              className={s.pageBtn}
              disabled={current >= pages}
              onClick={() => setPage(current + 1)}
              aria-label="Следующая страница"
            >
              ›
            </button>
          </nav>
        ) : null}
      </div>
    </div>
  );
}
