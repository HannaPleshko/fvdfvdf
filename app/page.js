import data from "@/data/chat.json";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Section } from "@/components/Section";
import SummaryGrid from "@/components/SummaryGrid";
import RankingSection from "@/components/RankingSection";
import InactiveSection from "@/components/InactiveSection";
import DormantSection from "@/components/DormantSection";
import FormatsSection from "@/components/FormatsSection";
import PeaksSection from "@/components/PeaksSection";

const nf = new Intl.NumberFormat("ru-RU");

export default function Page() {
  const { summary, ranking, formats, peaks, meta } = data;

  const top = ranking[0];
  const topShare = ((top.count / summary.messages) * 100).toFixed(1);
  const core = ranking.filter((r) => r.count >= 4000);
  const coreShare = (
    (core.reduce((a, r) => a + r.count, 0) / summary.messages) *
    100
  ).toFixed(0);
  const text = formats.find((f) => f.key === "textOnly");

  // в клиентский компонент рейтинга историю сообщений не передаём —
  // она нужна только на странице участника
  const rankingLight = ranking.map((p) => ({
    key: p.key,
    name: p.name,
    rank: p.rank,
    count: p.count,
    first: p.first,
    firstLabel: p.firstLabel,
    photos: p.photos,
    isBot: p.isBot,
  }));

  const TOP_QUIET = 20;
  const quiet = ranking
    .filter((p) => !p.isBot && !/Удал[её]нный аккаунт/i.test(p.name))
    .sort((a, b) => a.count - b.count || a.last.localeCompare(b.last))
    .slice(0, TOP_QUIET);
  const quietSingle = quiet.filter((p) => p.count === 1).length;
  const quietSum = quiet.reduce((a, p) => a + p.count, 0);
  const quietMax = quiet.length ? quiet[quiet.length - 1].count : 0;

  // «замолчавшие»: активные участники, которые давно не пишут в чат
  const endTs = Math.max(...ranking.map((p) => Date.parse(p.last)));
  const dormant = ranking
    .filter((p) => !p.isBot && !/Удал[её]нный аккаунт/i.test(p.name))
    .map((p) => ({
      ...p,
      idleDays: Math.round((endTs - Date.parse(p.last)) / 86400000),
    }))
    .filter((p) => p.count >= 100 && p.idleDays >= 60)
    .sort((a, b) => b.idleDays - a.idleDays || b.count - a.count);
  const dormMax = dormant[0];

  return (
    <>
      <Nav />

      <Hero summary={summary} meta={meta} />

      <main className="wrap">
        <Section
          id="summary"
          index="01"
          eyebrow="Общая сводка"
          title="Двенадцать месяцев разговора в цифрах"
          lead={
            <>
              Чат прожил {nf.format(summary.spanDays)} дней — и почти каждый из
              них что-то происходило: без единого сообщения прошло всего{" "}
              {summary.idleDays} дня. В среднем это{" "}
              {nf.format(summary.avgPerDay)} сообщений в сутки.
            </>
          }
        >
          <SummaryGrid summary={summary} />
        </Section>

        <Section
          id="ranking"
          index="02"
          eyebrow="Все участники"
          title="Рейтинг активности по сообщениям"
          lead={
            <>
              Все {ranking.length} участников, которые написали хотя бы одно
              сообщение. Первое место — {top.name} с {nf.format(top.count)}{" "}
              сообщениями, это {topShare}% всей переписки. Ядро из {core.length}{" "}
              человек даёт {coreShare}% всех сообщений чата.
            </>
          }
        >
          <RankingSection ranking={rankingLight} />
        </Section>

        <Section
          id="quiet"
          index="03"
          eyebrow="Наименее активные"
          title="Кто почти не оставил следа"
          lead={
            <>
              Двадцать самых незаметных голосов чата: {quietSingle} из них
              написали за весь год ровно одно сообщение и исчезли, а самый
              «разговорчивый» в этом списке осилил лишь {quietMax}. Вместе это{" "}
              {nf.format(quietSum)} сообщений — капля в океане из{" "}
              {nf.format(summary.messages)}. Нажмите на имя, чтобы прочитать всё,
              что человек написал, — с датами.
            </>
          }
        >
          <InactiveSection quiet={quiet} summary={summary} />
        </Section>

        <Section
          id="dormant"
          index="04"
          eyebrow="Ушли в тишину"
          title="Замолчали, хотя писали много"
          lead={
            <>
              Бывает наоборот: счётчик сообщений давно перевалил за сотню — а
              человека в чате не слышно уже несколько месяцев. {dormant.length}{" "}
              таких участников; дольше всех молчит {dormMax.name} —
              последнее сообщение ещё {dormMax.lastLabel}, это{" "}
              {nf.format(dormMax.idleDays)} дней назад.
            </>
          }
        >
          <DormantSection dormant={dormant} />
        </Section>

        <Section
          id="formats"
          index="05"
          eyebrow="Форматы контента"
          title="Из чего состоит разговор"
          lead={
            <>
              {text.pct}% сообщений — обычный текст без вложений. На фото,
              видео, голосовые и стикеры приходится оставшаяся десятая часть, но
              именно она задаёт лицо чата: {nf.format(summary.photoFilesTotal)}{" "}
              фотографий и {nf.format(peaks.busiestHour.count)} сообщений в один
              только пиковый час.
            </>
          }
        >
          <FormatsSection formats={formats} summary={summary} />
        </Section>

        <Section
          id="peaks"
          index="06"
          eyebrow="Пики активности"
          title="Ритм: когда здесь говорят"
          lead={
            <>
              Самое активное время — {peaks.busiestHour.label}: в среднем{" "}
              {peaks.busiestHour.count} сообщений суммарно за все дни. Самый
              громкий день истории — {peaks.top3[0].label} (
              {nf.format(peaks.top3[0].count)} сообщений).
            </>
          }
        >
          <PeaksSection peaks={peaks} />
        </Section>
      </main>

      <Footer meta={meta} summary={summary} />
    </>
  );
}
