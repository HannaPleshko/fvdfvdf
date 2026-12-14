module.exports=[(()=>{"use strict";return["[project]/app/favicon.ico.mjs { IMAGE => \"[project]/app/favicon.ico (static in ecmascript, tag client)\" } [app-rsc] (structured image object, ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__ = __turbopack_context__.i("[project]/app/favicon.ico (static in ecmascript, tag client)");
;
const __TURBOPACK__default__export__ = {
    src: __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$favicon$2e$ico__$28$static__in__ecmascript$2c$__tag__client$29$__["default"],
    width: 48,
    height: 48
};
}),"[project]/app/page.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Page
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$chat$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/data/chat.json.[json].cjs [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nav$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Nav.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Hero.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Footer.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/Section.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/SummaryGrid.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/RankingSection.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/InactiveSection.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/DormantSection.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/FormatsSection.jsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/PeaksSection.jsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
;
const nf = new Intl.NumberFormat("ru-RU");
function Page() {
    const { summary, ranking, formats, peaks, meta } = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$chat$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"];
    const top = ranking[0];
    const topShare = (top.count / summary.messages * 100).toFixed(1);
    const core = ranking.filter((r)=>r.count >= 4000);
    const coreShare = (core.reduce((a, r)=>a + r.count, 0) / summary.messages * 100).toFixed(0);
    const text = formats.find((f)=>f.key === "textOnly");
    const TOP_QUIET = 20;
    const quiet = ranking.filter((p)=>!p.isBot && !/Удал[её]нный аккаунт/i.test(p.name)).sort((a, b)=>a.count - b.count || a.last.localeCompare(b.last)).slice(0, TOP_QUIET);
    const quietSingle = quiet.filter((p)=>p.count === 1).length;
    const quietSum = quiet.reduce((a, p)=>a + p.count, 0);
    const quietMax = quiet.length ? quiet[quiet.length - 1].count : 0;
    // «замолчавшие»: активные участники, которые давно не пишут в чат
    const endTs = Math.max(...ranking.map((p)=>Date.parse(p.last)));
    const dormant = ranking.filter((p)=>!p.isBot && !/Удал[её]нный аккаунт/i.test(p.name)).map((p)=>({
            ...p,
            idleDays: Math.round((endTs - Date.parse(p.last)) / 86400000)
        })).filter((p)=>p.count >= 100 && p.idleDays >= 60).sort((a, b)=>b.idleDays - a.idleDays || b.count - a.count);
    const dormMax = dormant[0];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nav$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 50,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                summary: summary,
                meta: meta
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 52,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                className: "wrap",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                        id: "summary",
                        index: "01",
                        eyebrow: "Общая сводка",
                        title: "Двенадцать месяцев разговора в цифрах",
                        lead: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "Чат прожил ",
                                nf.format(summary.spanDays),
                                " дней — и почти каждый из них что-то происходило: без единого сообщения прошло всего",
                                " ",
                                summary.idleDays,
                                " дня. В среднем это",
                                " ",
                                nf.format(summary.avgPerDay),
                                " сообщений в сутки."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 61,
                            columnNumber: 13
                        }, this),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            summary: summary
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 69,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                        id: "ranking",
                        index: "02",
                        eyebrow: "Все участники",
                        title: "Рейтинг активности по сообщениям",
                        lead: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "Все ",
                                ranking.length,
                                " участников, которые написали хотя бы одно сообщение. Первое место — ",
                                top.name,
                                " с ",
                                nf.format(top.count),
                                " ",
                                "сообщениями, это ",
                                topShare,
                                "% всей переписки. Ядро из ",
                                core.length,
                                " ",
                                "человек даёт ",
                                coreShare,
                                "% всех сообщений чата."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 78,
                            columnNumber: 13
                        }, this),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            ranking: ranking
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 86,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 72,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                        id: "quiet",
                        index: "03",
                        eyebrow: "Наименее активные",
                        title: "Кто почти не оставил следа",
                        lead: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "Двадцать самых незаметных голосов чата: ",
                                quietSingle,
                                " из них написали за весь год ровно одно сообщение и исчезли, а самый «разговорчивый» в этом списке осилил лишь ",
                                quietMax,
                                ". Вместе это",
                                " ",
                                nf.format(quietSum),
                                " сообщений — капля в океане из",
                                " ",
                                nf.format(summary.messages),
                                ". Нажмите на имя, чтобы прочитать всё, что человек написал, — с датами."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 95,
                            columnNumber: 13
                        }, this),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            quiet: quiet,
                            summary: summary
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 105,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 89,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                        id: "dormant",
                        index: "04",
                        eyebrow: "Ушли в тишину",
                        title: "Замолчали, хотя писали много",
                        lead: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "Бывает наоборот: счётчик сообщений давно перевалил за сотню — а человека в чате не слышно уже несколько месяцев. ",
                                dormant.length,
                                " ",
                                "таких участников; дольше всех молчит ",
                                dormMax.name,
                                " — последнее сообщение ещё ",
                                dormMax.lastLabel,
                                ", это",
                                " ",
                                nf.format(dormMax.idleDays),
                                " дней назад."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 114,
                            columnNumber: 13
                        }, this),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            dormant: dormant
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 123,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 108,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                        id: "formats",
                        index: "05",
                        eyebrow: "Форматы контента",
                        title: "Из чего состоит разговор",
                        lead: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                text.pct,
                                "% сообщений — обычный текст без вложений. На фото, видео, голосовые и стикеры приходится оставшаяся десятая часть, но именно она задаёт лицо чата: ",
                                nf.format(summary.photoFilesTotal),
                                " ",
                                "фотографий и ",
                                nf.format(peaks.busiestHour.count),
                                " сообщений в один только пиковый час."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 132,
                            columnNumber: 13
                        }, this),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            formats: formats,
                            summary: summary
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 141,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 126,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                        id: "peaks",
                        index: "06",
                        eyebrow: "Пики активности",
                        title: "Ритм: когда здесь говорят",
                        lead: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "Самое активное время — ",
                                peaks.busiestHour.label,
                                ": в среднем",
                                " ",
                                peaks.busiestHour.count,
                                " сообщений суммарно за все дни. Самый громкий день истории — ",
                                peaks.top3[0].label,
                                " (",
                                nf.format(peaks.top3[0].count),
                                " сообщений)."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 150,
                            columnNumber: 13
                        }, this),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            peaks: peaks
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 158,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 144,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.js",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                meta: meta,
                summary: summary
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 162,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.js",
        lineNumber: 49,
        columnNumber: 5
    }, this);
}
}),"[project]/components/DormantSection.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>DormantSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/DormantSection.module.scss [app-rsc] (css module)");
;
;
const nf = new Intl.NumberFormat("ru-RU");
const plural = (n, [one, few, many])=>{
    const a = Math.abs(n) % 100;
    const b = a % 10;
    if (a > 10 && a < 20) return many;
    if (b > 1 && b < 5) return few;
    if (b === 1) return one;
    return many;
};
const MONTHS = [
    "месяц",
    "месяца",
    "месяцев"
];
function DormantSection({ dormant }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].list,
        children: dormant.map((p)=>{
            const months = Math.max(1, Math.round(p.idleDays / 30));
            return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].row,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].body,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].head,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].name,
                                        children: p.name
                                    }, void 0, false, {
                                        fileName: "[project]/components/DormantSection.jsx",
                                        lineNumber: 24,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].count + " num",
                                        children: [
                                            nf.format(p.count),
                                            " сообщ."
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/DormantSection.jsx",
                                        lineNumber: 25,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/DormantSection.jsx",
                                lineNumber: 23,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].quote,
                                children: p.lastIsMedia ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].media,
                                    children: p.lastText
                                }, void 0, false, {
                                    fileName: "[project]/components/DormantSection.jsx",
                                    lineNumber: 31,
                                    columnNumber: 19
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                                    children: [
                                        "«",
                                        p.lastText,
                                        "»"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/DormantSection.jsx",
                                    lineNumber: 33,
                                    columnNumber: 19
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/components/DormantSection.jsx",
                                lineNumber: 29,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].meta,
                                children: [
                                    "последнее сообщение — ",
                                    p.lastLabel
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/DormantSection.jsx",
                                lineNumber: 36,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/DormantSection.jsx",
                        lineNumber: 22,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].silence,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].silenceNum + " num",
                                children: months
                            }, void 0, false, {
                                fileName: "[project]/components/DormantSection.jsx",
                                lineNumber: 41,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$DormantSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].silenceWord,
                                children: [
                                    plural(months, MONTHS),
                                    " тишины"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/DormantSection.jsx",
                                lineNumber: 42,
                                columnNumber: 15
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/DormantSection.jsx",
                        lineNumber: 40,
                        columnNumber: 13
                    }, this)
                ]
            }, p.key + p.name, true, {
                fileName: "[project]/components/DormantSection.jsx",
                lineNumber: 21,
                columnNumber: 11
            }, this);
        })
    }, void 0, false, {
        fileName: "[project]/components/DormantSection.jsx",
        lineNumber: 17,
        columnNumber: 5
    }, this);
}
}),"[project]/components/Footer.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Footer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/Footer.module.scss [app-rsc] (css module)");
;
;
function Footer({ meta, summary }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].footer,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `wrap ${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].inner}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].col,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].title,
                                children: "Источник и метод"
                            }, void 0, false, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 8,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    meta.source,
                                    ", ",
                                    meta.filesCount,
                                    " файлов",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                        children: "messages*.html"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 11,
                                        columnNumber: 13
                                    }, this),
                                    ". Разобрано",
                                    " ",
                                    summary.messages.toLocaleString("ru-RU"),
                                    " сообщений,",
                                    " ",
                                    summary.services,
                                    " системных уведомлений и ",
                                    summary.participants,
                                    " ",
                                    "участников."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 9,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Footer.jsx",
                        lineNumber: 7,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].col,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].title,
                                children: "Группировка людей"
                            }, void 0, false, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 19,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "Идентификатор — файл аватарки",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                        children: "photos/author_<ID>.jpg"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 22,
                                        columnNumber: 13
                                    }, this),
                                    ". Смена имени объединяется в одного человека, а тёзки с разными id остаются раздельными."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 20,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Footer.jsx",
                        lineNumber: 18,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].col,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].title,
                                children: "Ограничения"
                            }, void 0, false, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 28,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                children: [
                                    "Экспорт HTML: у части участников нет аватарки, поэтому",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                        children: "from_id"
                                    }, void 0, false, {
                                        fileName: "[project]/components/Footer.jsx",
                                        lineNumber: 31,
                                        columnNumber: 13
                                    }, this),
                                    " недоступен и группировка идёт по имени. У системных сообщений нет времени — дата берётся из разделителя дней."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 29,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Footer.jsx",
                        lineNumber: 27,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Footer.jsx",
                lineNumber: 6,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `wrap ${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].bottom}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "Данные: ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: "data/chat.json"
                            }, void 0, false, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 39,
                                columnNumber: 19
                            }, this),
                            " · пересборка:",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                children: "node scripts/generate-data.mjs"
                            }, void 0, false, {
                                fileName: "[project]/components/Footer.jsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Footer.jsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "сгенерировано",
                            " ",
                            new Date(meta.generatedAt).toLocaleDateString("ru-RU", {
                                day: "numeric",
                                month: "long",
                                year: "numeric"
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Footer.jsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Footer.jsx",
                lineNumber: 37,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Footer.jsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
}),"[project]/components/FormatsSection.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FormatsSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/FormatsSection.module.scss [app-rsc] (css module)");
;
;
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
    other: "#efe9df"
};
function FormatsSection({ formats, summary }) {
    const text = formats.find((f)=>f.key === "textOnly");
    const media = formats.filter((f)=>f.key !== "textOnly" && f.key !== "other");
    const mediaCount = media.reduce((a, f)=>a + f.count, 0);
    const mediaPct = +(mediaCount / summary.messages * 100).toFixed(2);
    const max = Math.max(...media.map((f)=>f.count));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headline,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineItem,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineValue + " num",
                                children: [
                                    text.pct,
                                    "%"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/FormatsSection.jsx",
                                lineNumber: 32,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineKey,
                                children: "просто текст"
                            }, void 0, false, {
                                fileName: "[project]/components/FormatsSection.jsx",
                                lineNumber: 33,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineNote + " num",
                                children: [
                                    nf.format(text.count),
                                    " сообщений без вложений"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/FormatsSection.jsx",
                                lineNumber: 34,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/FormatsSection.jsx",
                        lineNumber: 31,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineItem,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineValue + " num",
                                children: [
                                    mediaPct,
                                    "%"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/FormatsSection.jsx",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineKey,
                                children: "медиа и вложения"
                            }, void 0, false, {
                                fileName: "[project]/components/FormatsSection.jsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineNote + " num",
                                children: [
                                    nf.format(mediaCount),
                                    " файлов, фото, видео, стикеров"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/FormatsSection.jsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/FormatsSection.jsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineItem,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineValue + " num",
                                children: nf.format(summary.photoFilesTotal)
                            }, void 0, false, {
                                fileName: "[project]/components/FormatsSection.jsx",
                                lineNumber: 46,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineKey,
                                children: "фото всего"
                            }, void 0, false, {
                                fileName: "[project]/components/FormatsSection.jsx",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].headlineNote,
                                children: "отдельных файлов-картинок"
                            }, void 0, false, {
                                fileName: "[project]/components/FormatsSection.jsx",
                                lineNumber: 50,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/FormatsSection.jsx",
                        lineNumber: 45,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FormatsSection.jsx",
                lineNumber: 30,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].strip,
                role: "img",
                "aria-label": "Доли форматов контента",
                children: formats.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].segment,
                        style: {
                            flexGrow: Math.max(f.count, 0.02),
                            background: COLORS[f.key]
                        },
                        title: `${f.label}: ${nf.format(f.count)} (${f.pct}%)`
                    }, f.key, false, {
                        fileName: "[project]/components/FormatsSection.jsx",
                        lineNumber: 56,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/FormatsSection.jsx",
                lineNumber: 54,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].stripCap,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "одна полоса = все ",
                            nf.format(summary.messages),
                            " сообщений"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/FormatsSection.jsx",
                        lineNumber: 65,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].stripCapRight,
                        children: "ширина сегмента пропорциональна количеству"
                    }, void 0, false, {
                        fileName: "[project]/components/FormatsSection.jsx",
                        lineNumber: 66,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FormatsSection.jsx",
                lineNumber: 64,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("table", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].table,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("thead", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    children: "Формат"
                                }, void 0, false, {
                                    fileName: "[project]/components/FormatsSection.jsx",
                                    lineNumber: 72,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].thNote,
                                    children: "media_type / класс"
                                }, void 0, false, {
                                    fileName: "[project]/components/FormatsSection.jsx",
                                    lineNumber: 73,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].thBar,
                                    "aria-hidden": "true"
                                }, void 0, false, {
                                    fileName: "[project]/components/FormatsSection.jsx",
                                    lineNumber: 74,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].thNum,
                                    children: "Сообщений"
                                }, void 0, false, {
                                    fileName: "[project]/components/FormatsSection.jsx",
                                    lineNumber: 75,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("th", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].thNum,
                                    children: "Доля"
                                }, void 0, false, {
                                    fileName: "[project]/components/FormatsSection.jsx",
                                    lineNumber: 76,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/FormatsSection.jsx",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/FormatsSection.jsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("tbody", {
                        children: formats.map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("tr", {
                                className: f.key === "textOnly" ? __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].rowMuted : "",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].tdLabel,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].swatch,
                                                style: {
                                                    background: COLORS[f.key]
                                                },
                                                "aria-hidden": "true"
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormatsSection.jsx",
                                                lineNumber: 83,
                                                columnNumber: 17
                                            }, this),
                                            f.label
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/FormatsSection.jsx",
                                        lineNumber: 82,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].tdNote,
                                        children: f.note
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormatsSection.jsx",
                                        lineNumber: 90,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].tdBar,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].miniTrack,
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].miniBar,
                                                style: {
                                                    width: `${Math.min(Math.max(f.count / max * 100, 0.8), 100)}%`,
                                                    background: COLORS[f.key]
                                                }
                                            }, void 0, false, {
                                                fileName: "[project]/components/FormatsSection.jsx",
                                                lineNumber: 93,
                                                columnNumber: 19
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/components/FormatsSection.jsx",
                                            lineNumber: 92,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormatsSection.jsx",
                                        lineNumber: 91,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].tdNum + " num",
                                        children: nf.format(f.count)
                                    }, void 0, false, {
                                        fileName: "[project]/components/FormatsSection.jsx",
                                        lineNumber: 102,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("td", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].tdNum + " num",
                                        children: [
                                            f.pct,
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/FormatsSection.jsx",
                                        lineNumber: 103,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, f.key, true, {
                                fileName: "[project]/components/FormatsSection.jsx",
                                lineNumber: 81,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/FormatsSection.jsx",
                        lineNumber: 79,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/FormatsSection.jsx",
                lineNumber: 69,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/FormatsSection.jsx",
        lineNumber: 29,
        columnNumber: 5
    }, this);
}
}),"[project]/components/Hero.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Hero
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/Hero.module.scss [app-rsc] (css module)");
;
;
const nf = new Intl.NumberFormat("ru-RU");
const FACTS = (sum)=>[
        {
            k: "участников",
            v: nf.format(sum.participants),
            note: "писали в чат"
        },
        {
            k: "дней истории",
            v: nf.format(sum.spanDays),
            note: `${sum.activeDays} с сообщениями`
        },
        {
            k: "в среднем за день",
            v: nf.format(sum.avgPerDay),
            note: "сообщений"
        },
        {
            k: "в самый тихий…",
            v: nf.format(sum.idleDays),
            note: "дня без сообщений"
        }
    ];
function Hero({ summary, meta }) {
    const periodEnd = summary.lastMessageLabel.split(",")[0];
    const lead = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: "Полный разбор переписки: кто и сколько писал, когда участники попадали в чат, из чего состоит контент и в какие часы жизнь здесь кипит сильнее всего."
    }, void 0, false, {
        fileName: "[project]/components/Hero.jsx",
        lineNumber: 15,
        columnNumber: 5
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].hero,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "wrap",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].masthead,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].eyebrow,
                            children: "Telegram · аналитика чата"
                        }, void 0, false, {
                            fileName: "[project]/components/Hero.jsx",
                            lineNumber: 26,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].mastheadRight,
                            children: [
                                meta.source,
                                " · ",
                                meta.filesCount,
                                " файлов"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Hero.jsx",
                            lineNumber: 27,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Hero.jsx",
                    lineNumber: 25,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].titleRow,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].title,
                            children: [
                                "«Детки ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].leaf,
                                    children: "🌿"
                                }, void 0, false, {
                                    fileName: "[project]/components/Hero.jsx",
                                    lineNumber: 34,
                                    columnNumber: 20
                                }, this),
                                " весна 2026 РБ»"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Hero.jsx",
                            lineNumber: 33,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].period,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].periodLabel,
                                    children: "период наблюдения"
                                }, void 0, false, {
                                    fileName: "[project]/components/Hero.jsx",
                                    lineNumber: 37,
                                    columnNumber: 13
                                }, this),
                                summary.firstEventLabel,
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].arrow,
                                    children: "→"
                                }, void 0, false, {
                                    fileName: "[project]/components/Hero.jsx",
                                    lineNumber: 39,
                                    columnNumber: 13
                                }, this),
                                periodEnd
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Hero.jsx",
                            lineNumber: 36,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Hero.jsx",
                    lineNumber: 32,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].figureRow,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].lede,
                            children: lead
                        }, void 0, false, {
                            fileName: "[project]/components/Hero.jsx",
                            lineNumber: 45,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].figure,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].figureValue + " num",
                                    children: nf.format(summary.messages)
                                }, void 0, false, {
                                    fileName: "[project]/components/Hero.jsx",
                                    lineNumber: 47,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].figureCap,
                                    children: [
                                        "сообщений",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                            fileName: "[project]/components/Hero.jsx",
                                            lineNumber: 50,
                                            columnNumber: 15
                                        }, this),
                                        "≈ ",
                                        nf.format(Math.round(summary.avgPerDay)),
                                        " в день"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/Hero.jsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/Hero.jsx",
                            lineNumber: 46,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Hero.jsx",
                    lineNumber: 44,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].facts,
                    children: FACTS(summary).map((f)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].fact,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].factValue + " num",
                                    children: f.v
                                }, void 0, false, {
                                    fileName: "[project]/components/Hero.jsx",
                                    lineNumber: 58,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].factKey,
                                    children: f.k
                                }, void 0, false, {
                                    fileName: "[project]/components/Hero.jsx",
                                    lineNumber: 59,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].factNote,
                                    children: f.note
                                }, void 0, false, {
                                    fileName: "[project]/components/Hero.jsx",
                                    lineNumber: 60,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, f.k, true, {
                            fileName: "[project]/components/Hero.jsx",
                            lineNumber: 57,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/Hero.jsx",
                    lineNumber: 55,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/Hero.jsx",
            lineNumber: 24,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Hero.jsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}),"[project]/components/InactiveSection.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/InactiveSection.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/InactiveSection.jsx", "default");
}),"[project]/components/InactiveSection.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/InactiveSection.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/components/Nav.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>Nav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nav$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/Nav.module.scss [app-rsc] (css module)");
;
;
const LINKS = [
    [
        "summary",
        "01",
        "Сводка"
    ],
    [
        "ranking",
        "02",
        "Рейтинг"
    ],
    [
        "quiet",
        "03",
        "Тихие"
    ],
    [
        "dormant",
        "04",
        "Замолчали"
    ],
    [
        "formats",
        "05",
        "Форматы"
    ],
    [
        "peaks",
        "06",
        "Пики"
    ]
];
function Nav() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nav$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].nav,
        "aria-label": "Разделы отчёта",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: `wrap ${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nav$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].inner}`,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nav$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].brand,
                    children: [
                        "Детки ",
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                            children: "🌿"
                        }, void 0, false, {
                            fileName: "[project]/components/Nav.jsx",
                            lineNumber: 17,
                            columnNumber: 17
                        }, this),
                        " весна 2026 РБ"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Nav.jsx",
                    lineNumber: 16,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nav$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].links,
                    children: LINKS.map(([id, num, label])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: `#${id}`,
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nav$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].link,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nav$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].linkNum,
                                        children: num
                                    }, void 0, false, {
                                        fileName: "[project]/components/Nav.jsx",
                                        lineNumber: 23,
                                        columnNumber: 17
                                    }, this),
                                    label
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Nav.jsx",
                                lineNumber: 22,
                                columnNumber: 15
                            }, this)
                        }, id, false, {
                            fileName: "[project]/components/Nav.jsx",
                            lineNumber: 21,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/Nav.jsx",
                    lineNumber: 19,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/Nav.jsx",
            lineNumber: 15,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Nav.jsx",
        lineNumber: 14,
        columnNumber: 5
    }, this);
}
}),"[project]/components/PeaksSection.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>PeaksSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/PeaksSection.module.scss [app-rsc] (css module)");
;
;
const nf = new Intl.NumberFormat("ru-RU");
function PeaksSection({ peaks }) {
    const { monthly, hours, dow, busiestHour, busiestDow, topDays, top3 } = peaks;
    const monthMax = Math.max(...monthly.map((m)=>m.count));
    const hourMax = Math.max(...hours.map((h)=>h.count));
    const dowMax = Math.max(...dow.map((d)=>d.count));
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].block,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].cap,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].capTitle,
                                children: "Сообщения по месяцам"
                            }, void 0, false, {
                                fileName: "[project]/components/PeaksSection.jsx",
                                lineNumber: 16,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].capNote,
                                children: [
                                    monthly.length,
                                    " месяцев · от первого месяца истории до последнего"
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/PeaksSection.jsx",
                                lineNumber: 17,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/PeaksSection.jsx",
                        lineNumber: 15,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].monthly,
                        children: monthly.map((m)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].col,
                                title: `${m.label}: ${nf.format(m.count)}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].colValue + " num",
                                        children: nf.format(m.count)
                                    }, void 0, false, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 24,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].colTrack,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].colBar,
                                            style: {
                                                height: `${Math.max(m.count / monthMax * 100, 1)}%`
                                            }
                                        }, void 0, false, {
                                            fileName: "[project]/components/PeaksSection.jsx",
                                            lineNumber: 26,
                                            columnNumber: 17
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 25,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].colLabel,
                                        children: [
                                            m.short,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                children: m.ym.slice(2, 4)
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 33,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 31,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, m.ym, true, {
                                fileName: "[project]/components/PeaksSection.jsx",
                                lineNumber: 23,
                                columnNumber: 13
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/components/PeaksSection.jsx",
                        lineNumber: 21,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PeaksSection.jsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].two,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].block,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].cap,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].capTitle,
                                        children: "Активность по часам суток"
                                    }, void 0, false, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 43,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].capNote,
                                        children: [
                                            "пик — ",
                                            busiestHour.label,
                                            ", ",
                                            nf.format(busiestHour.count),
                                            " сообщений (",
                                            busiestHour.pct,
                                            "%)"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 44,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/PeaksSection.jsx",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].hours,
                                children: hours.map((h)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: h.count === hourMax ? `${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].hcol} ${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].hcolPeak}` : __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].hcol,
                                        title: `${h.label}: ${nf.format(h.count)} (${h.pct}%)`,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].hTrack,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].hBar,
                                                    style: {
                                                        height: `${Math.max(h.count / hourMax * 100, 1)}%`
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PeaksSection.jsx",
                                                    lineNumber: 57,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 56,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].hLabel + " num",
                                                children: h.h % 3 === 0 ? String(h.h).padStart(2, "0") : ""
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 62,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, h.h, true, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 51,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/PeaksSection.jsx",
                                lineNumber: 49,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/PeaksSection.jsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].block,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].cap,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].capTitle,
                                        children: "Дни недели"
                                    }, void 0, false, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 72,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].capNote,
                                        children: [
                                            "самый активный — ",
                                            busiestDow.label,
                                            ", ",
                                            busiestDow.pct,
                                            "% сообщений"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 73,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/PeaksSection.jsx",
                                lineNumber: 71,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].dow,
                                children: dow.map((d)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].dowRow,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].dowLabel,
                                                children: d.short
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 80,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].dowTrack,
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: d.count === dowMax ? `${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].dowBar} ${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].dowBarPeak}` : __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].dowBar,
                                                    style: {
                                                        width: `${Math.max(d.count / dowMax * 100, 1)}%`
                                                    }
                                                }, void 0, false, {
                                                    fileName: "[project]/components/PeaksSection.jsx",
                                                    lineNumber: 82,
                                                    columnNumber: 19
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 81,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].dowValue + " num",
                                                children: nf.format(d.count)
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 87,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].dowPct + " num",
                                                children: [
                                                    d.pct,
                                                    "%"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 88,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, d.dow, true, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 79,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/PeaksSection.jsx",
                                lineNumber: 77,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/PeaksSection.jsx",
                        lineNumber: 70,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PeaksSection.jsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].days,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                        className: `${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].block} ${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].blockPodium}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].cap,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].capTitle,
                                        children: "Абсолютные рекорды"
                                    }, void 0, false, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].capNote,
                                        children: "три самых громких дня чата"
                                    }, void 0, false, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 99,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/PeaksSection.jsx",
                                lineNumber: 97,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].podium,
                                children: top3.map((d, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].podiumItem,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].podiumPlace + " num",
                                                children: i + 1
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 104,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].podiumValue + " num",
                                                children: nf.format(d.count)
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 105,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].podiumDate,
                                                children: [
                                                    d.label,
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("em", {
                                                        children: d.weekday
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/PeaksSection.jsx",
                                                        lineNumber: 108,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 106,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, d.date, true, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 103,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/PeaksSection.jsx",
                                lineNumber: 101,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/PeaksSection.jsx",
                        lineNumber: 96,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figure", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].block,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("figcaption", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].cap,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].capTitle,
                                        children: "Топ-10 дней"
                                    }, void 0, false, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 117,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].capNote,
                                        children: "по количеству сообщений"
                                    }, void 0, false, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 118,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/PeaksSection.jsx",
                                lineNumber: 116,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].top10,
                                children: topDays.map((d, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].topRow,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].topRank + " num",
                                                children: String(i + 1).padStart(2, "0")
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 123,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].topDate,
                                                children: d.label
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 124,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].topWd,
                                                children: d.weekday
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 125,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].topCount + " num",
                                                children: nf.format(d.count)
                                            }, void 0, false, {
                                                fileName: "[project]/components/PeaksSection.jsx",
                                                lineNumber: 126,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, d.date, true, {
                                        fileName: "[project]/components/PeaksSection.jsx",
                                        lineNumber: 122,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/PeaksSection.jsx",
                                lineNumber: 120,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/PeaksSection.jsx",
                        lineNumber: 115,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/PeaksSection.jsx",
                lineNumber: 95,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/PeaksSection.jsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
}),"[project]/components/RankingSection.jsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const __TURBOPACK__default__export__ = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call the default export of [project]/components/RankingSection.jsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/components/RankingSection.jsx", "default");
}),"[project]/components/RankingSection.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/components/RankingSection.jsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/components/Section.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Section",
    ()=>Section
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/Section.module.scss [app-rsc] (css module)");
;
;
function Section({ id, index, eyebrow, title, lead, aside, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        id: id,
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].section,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].rail,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].index,
                        children: index
                    }, void 0, false, {
                        fileName: "[project]/components/Section.jsx",
                        lineNumber: 7,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].railLine,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/components/Section.jsx",
                        lineNumber: 8,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].eyebrow,
                        children: eyebrow
                    }, void 0, false, {
                        fileName: "[project]/components/Section.jsx",
                        lineNumber: 9,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/Section.jsx",
                lineNumber: 6,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].body,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].head,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].title,
                                children: title
                            }, void 0, false, {
                                fileName: "[project]/components/Section.jsx",
                                lineNumber: 13,
                                columnNumber: 11
                            }, this),
                            lead ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].lead,
                                children: lead
                            }, void 0, false, {
                                fileName: "[project]/components/Section.jsx",
                                lineNumber: 14,
                                columnNumber: 19
                            }, this) : null,
                            aside ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].aside,
                                children: aside
                            }, void 0, false, {
                                fileName: "[project]/components/Section.jsx",
                                lineNumber: 15,
                                columnNumber: 20
                            }, this) : null
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/Section.jsx",
                        lineNumber: 12,
                        columnNumber: 9
                    }, this),
                    children
                ]
            }, void 0, true, {
                fileName: "[project]/components/Section.jsx",
                lineNumber: 11,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/Section.jsx",
        lineNumber: 5,
        columnNumber: 5
    }, this);
}
}),"[project]/components/SummaryGrid.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>SummaryGrid
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/SummaryGrid.module.scss [app-rsc] (css module)");
;
;
const nf = new Intl.NumberFormat("ru-RU");
function SummaryGrid({ summary }) {
    const rows = [
        [
            "Реальных сообщений",
            nf.format(summary.messages),
            "type = message"
        ],
        [
            "Системных уведомлений",
            nf.format(summary.services),
            "type = service"
        ],
        [
            "Разделителей дат",
            nf.format(summary.dateSeps),
            "заголовки дней в экспорте"
        ],
        [
            "Уникальных участников",
            nf.format(summary.participants),
            `в шапке чата — ${summary.headerMembers}`
        ],
        [
            "Ботов и служебных аккаунтов",
            nf.format(summary.bots.length),
            summary.bots.join(", ")
        ],
        [
            "Удалённых аккаунтов",
            nf.format(summary.deleted.length),
            summary.deleted.join(", ")
        ],
        [
            "Первое сообщение",
            summary.firstMessageLabel,
            "старт переписки"
        ],
        [
            "Последнее сообщение",
            summary.lastMessageLabel,
            `автор — ${summary.lastMessageAuthor}`
        ],
        [
            "Длительность периода",
            `${nf.format(summary.spanDays)} дн.`,
            "календарных"
        ],
        [
            "Дней с активностью",
            nf.format(summary.activeDays),
            `без сообщений — ${summary.idleDays}`
        ],
        [
            "Сообщений в день",
            nf.format(summary.avgPerDay),
            "среднее по календарю"
        ],
        [
            "Сообщений в активный день",
            nf.format(summary.avgPerActiveDay),
            "среднее"
        ]
    ];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].grid,
                children: rows.map(([label, value, note])=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].item,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].itemMain,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].label,
                                        children: label
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryGrid.jsx",
                                        lineNumber: 27,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].value + " num",
                                        children: value
                                    }, void 0, false, {
                                        fileName: "[project]/components/SummaryGrid.jsx",
                                        lineNumber: 28,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/SummaryGrid.jsx",
                                lineNumber: 26,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].note,
                                children: note
                            }, void 0, false, {
                                fileName: "[project]/components/SummaryGrid.jsx",
                                lineNumber: 30,
                                columnNumber: 13
                            }, this)
                        ]
                    }, label, true, {
                        fileName: "[project]/components/SummaryGrid.jsx",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/SummaryGrid.jsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].legend,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].legendKey,
                        children: "Как читать"
                    }, void 0, false, {
                        fileName: "[project]/components/SummaryGrid.jsx",
                        lineNumber: 36,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                        children: "type=message"
                    }, void 0, false, {
                        fileName: "[project]/components/SummaryGrid.jsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    " — сообщения, ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                        children: "type=service"
                    }, void 0, false, {
                        fileName: "[project]/components/SummaryGrid.jsx",
                        lineNumber: 37,
                        columnNumber: 48
                    }, this),
                    " — системные, ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                        children: "from_id"
                    }, void 0, false, {
                        fileName: "[project]/components/SummaryGrid.jsx",
                        lineNumber: 38,
                        columnNumber: 20
                    }, this),
                    " — файл аватарки",
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                        children: "photos/author_<ID>.jpg"
                    }, void 0, false, {
                        fileName: "[project]/components/SummaryGrid.jsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    ". Смена имени объединяется в одного человека, тёзки с разными id остаются раздельными."
                ]
            }, void 0, true, {
                fileName: "[project]/components/SummaryGrid.jsx",
                lineNumber: 35,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/SummaryGrid.jsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
})]})(),"[externals]/next/dist/server/app-render/module-loading/track-module-loading.external.js [external] (next/dist/server/app-render/module-loading/track-module-loading.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/module-loading/track-module-loading.external.js", () => require("next/dist/server/app-render/module-loading/track-module-loading.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/app/favicon.ico (static in ecmascript, tag client)",((__turbopack_context__) => {

__turbopack_context__.v("/_next/static/media/favicon.117ezoe8m31dk.ico" + (globalThis["NEXT_CLIENT_ASSET_SUFFIX"] || ''));}),"[project]/app/page.js [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/app/page.js [app-rsc] (ecmascript)"));
}),"[project]/components/DormantSection.module.scss [app-rsc] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "body": "DormantSection-module-scss-module__Bn17Ua__body",
  "count": "DormantSection-module-scss-module__Bn17Ua__count",
  "head": "DormantSection-module-scss-module__Bn17Ua__head",
  "list": "DormantSection-module-scss-module__Bn17Ua__list",
  "media": "DormantSection-module-scss-module__Bn17Ua__media",
  "meta": "DormantSection-module-scss-module__Bn17Ua__meta",
  "name": "DormantSection-module-scss-module__Bn17Ua__name",
  "quote": "DormantSection-module-scss-module__Bn17Ua__quote",
  "row": "DormantSection-module-scss-module__Bn17Ua__row",
  "silence": "DormantSection-module-scss-module__Bn17Ua__silence",
  "silenceNum": "DormantSection-module-scss-module__Bn17Ua__silenceNum",
  "silenceWord": "DormantSection-module-scss-module__Bn17Ua__silenceWord",
});
}),"[project]/components/Footer.module.scss [app-rsc] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "bottom": "Footer-module-scss-module__-TkEBW__bottom",
  "col": "Footer-module-scss-module__-TkEBW__col",
  "footer": "Footer-module-scss-module__-TkEBW__footer",
  "inner": "Footer-module-scss-module__-TkEBW__inner",
  "title": "Footer-module-scss-module__-TkEBW__title",
});
}),"[project]/components/FormatsSection.module.scss [app-rsc] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "headline": "FormatsSection-module-scss-module__3hUd3q__headline",
  "headlineItem": "FormatsSection-module-scss-module__3hUd3q__headlineItem",
  "headlineKey": "FormatsSection-module-scss-module__3hUd3q__headlineKey",
  "headlineNote": "FormatsSection-module-scss-module__3hUd3q__headlineNote",
  "headlineValue": "FormatsSection-module-scss-module__3hUd3q__headlineValue",
  "miniBar": "FormatsSection-module-scss-module__3hUd3q__miniBar",
  "miniTrack": "FormatsSection-module-scss-module__3hUd3q__miniTrack",
  "rowMuted": "FormatsSection-module-scss-module__3hUd3q__rowMuted",
  "segment": "FormatsSection-module-scss-module__3hUd3q__segment",
  "strip": "FormatsSection-module-scss-module__3hUd3q__strip",
  "stripCap": "FormatsSection-module-scss-module__3hUd3q__stripCap",
  "stripCapRight": "FormatsSection-module-scss-module__3hUd3q__stripCapRight",
  "swatch": "FormatsSection-module-scss-module__3hUd3q__swatch",
  "table": "FormatsSection-module-scss-module__3hUd3q__table",
  "tdBar": "FormatsSection-module-scss-module__3hUd3q__tdBar",
  "tdLabel": "FormatsSection-module-scss-module__3hUd3q__tdLabel",
  "tdNote": "FormatsSection-module-scss-module__3hUd3q__tdNote",
  "tdNum": "FormatsSection-module-scss-module__3hUd3q__tdNum",
  "thBar": "FormatsSection-module-scss-module__3hUd3q__thBar",
  "thNote": "FormatsSection-module-scss-module__3hUd3q__thNote",
  "thNum": "FormatsSection-module-scss-module__3hUd3q__thNum",
  "wrap": "FormatsSection-module-scss-module__3hUd3q__wrap",
});
}),"[project]/components/Hero.module.scss [app-rsc] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "arrow": "Hero-module-scss-module__mKgCGG__arrow",
  "eyebrow": "Hero-module-scss-module__mKgCGG__eyebrow",
  "fact": "Hero-module-scss-module__mKgCGG__fact",
  "factKey": "Hero-module-scss-module__mKgCGG__factKey",
  "factNote": "Hero-module-scss-module__mKgCGG__factNote",
  "factValue": "Hero-module-scss-module__mKgCGG__factValue",
  "facts": "Hero-module-scss-module__mKgCGG__facts",
  "figure": "Hero-module-scss-module__mKgCGG__figure",
  "figureCap": "Hero-module-scss-module__mKgCGG__figureCap",
  "figureRow": "Hero-module-scss-module__mKgCGG__figureRow",
  "figureValue": "Hero-module-scss-module__mKgCGG__figureValue",
  "hero": "Hero-module-scss-module__mKgCGG__hero",
  "leaf": "Hero-module-scss-module__mKgCGG__leaf",
  "lede": "Hero-module-scss-module__mKgCGG__lede",
  "masthead": "Hero-module-scss-module__mKgCGG__masthead",
  "mastheadRight": "Hero-module-scss-module__mKgCGG__mastheadRight",
  "period": "Hero-module-scss-module__mKgCGG__period",
  "periodLabel": "Hero-module-scss-module__mKgCGG__periodLabel",
  "title": "Hero-module-scss-module__mKgCGG__title",
  "titleRow": "Hero-module-scss-module__mKgCGG__titleRow",
});
}),"[project]/components/Nav.module.scss [app-rsc] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "brand": "Nav-module-scss-module__13yC3a__brand",
  "inner": "Nav-module-scss-module__13yC3a__inner",
  "link": "Nav-module-scss-module__13yC3a__link",
  "linkNum": "Nav-module-scss-module__13yC3a__linkNum",
  "links": "Nav-module-scss-module__13yC3a__links",
  "nav": "Nav-module-scss-module__13yC3a__nav",
});
}),"[project]/components/PeaksSection.module.scss [app-rsc] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "block": "PeaksSection-module-scss-module__pe3wbG__block",
  "blockPodium": "PeaksSection-module-scss-module__pe3wbG__blockPodium",
  "cap": "PeaksSection-module-scss-module__pe3wbG__cap",
  "capNote": "PeaksSection-module-scss-module__pe3wbG__capNote",
  "capTitle": "PeaksSection-module-scss-module__pe3wbG__capTitle",
  "col": "PeaksSection-module-scss-module__pe3wbG__col",
  "colBar": "PeaksSection-module-scss-module__pe3wbG__colBar",
  "colLabel": "PeaksSection-module-scss-module__pe3wbG__colLabel",
  "colTrack": "PeaksSection-module-scss-module__pe3wbG__colTrack",
  "colValue": "PeaksSection-module-scss-module__pe3wbG__colValue",
  "days": "PeaksSection-module-scss-module__pe3wbG__days",
  "dow": "PeaksSection-module-scss-module__pe3wbG__dow",
  "dowBar": "PeaksSection-module-scss-module__pe3wbG__dowBar",
  "dowBarPeak": "PeaksSection-module-scss-module__pe3wbG__dowBarPeak",
  "dowLabel": "PeaksSection-module-scss-module__pe3wbG__dowLabel",
  "dowPct": "PeaksSection-module-scss-module__pe3wbG__dowPct",
  "dowRow": "PeaksSection-module-scss-module__pe3wbG__dowRow",
  "dowTrack": "PeaksSection-module-scss-module__pe3wbG__dowTrack",
  "dowValue": "PeaksSection-module-scss-module__pe3wbG__dowValue",
  "hBar": "PeaksSection-module-scss-module__pe3wbG__hBar",
  "hLabel": "PeaksSection-module-scss-module__pe3wbG__hLabel",
  "hTrack": "PeaksSection-module-scss-module__pe3wbG__hTrack",
  "hcol": "PeaksSection-module-scss-module__pe3wbG__hcol",
  "hcolPeak": "PeaksSection-module-scss-module__pe3wbG__hcolPeak",
  "hours": "PeaksSection-module-scss-module__pe3wbG__hours",
  "monthly": "PeaksSection-module-scss-module__pe3wbG__monthly",
  "podium": "PeaksSection-module-scss-module__pe3wbG__podium",
  "podiumDate": "PeaksSection-module-scss-module__pe3wbG__podiumDate",
  "podiumItem": "PeaksSection-module-scss-module__pe3wbG__podiumItem",
  "podiumPlace": "PeaksSection-module-scss-module__pe3wbG__podiumPlace",
  "podiumValue": "PeaksSection-module-scss-module__pe3wbG__podiumValue",
  "top10": "PeaksSection-module-scss-module__pe3wbG__top10",
  "topCount": "PeaksSection-module-scss-module__pe3wbG__topCount",
  "topDate": "PeaksSection-module-scss-module__pe3wbG__topDate",
  "topRank": "PeaksSection-module-scss-module__pe3wbG__topRank",
  "topRow": "PeaksSection-module-scss-module__pe3wbG__topRow",
  "topWd": "PeaksSection-module-scss-module__pe3wbG__topWd",
  "two": "PeaksSection-module-scss-module__pe3wbG__two",
  "wrap": "PeaksSection-module-scss-module__pe3wbG__wrap",
});
}),"[project]/components/Section.module.scss [app-rsc] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "aside": "Section-module-scss-module__-mlm7q__aside",
  "body": "Section-module-scss-module__-mlm7q__body",
  "eyebrow": "Section-module-scss-module__-mlm7q__eyebrow",
  "head": "Section-module-scss-module__-mlm7q__head",
  "index": "Section-module-scss-module__-mlm7q__index",
  "lead": "Section-module-scss-module__-mlm7q__lead",
  "rail": "Section-module-scss-module__-mlm7q__rail",
  "railLine": "Section-module-scss-module__-mlm7q__railLine",
  "section": "Section-module-scss-module__-mlm7q__section",
  "title": "Section-module-scss-module__-mlm7q__title",
});
}),"[project]/components/SummaryGrid.module.scss [app-rsc] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "grid": "SummaryGrid-module-scss-module__V-1nhW__grid",
  "item": "SummaryGrid-module-scss-module__V-1nhW__item",
  "itemMain": "SummaryGrid-module-scss-module__V-1nhW__itemMain",
  "label": "SummaryGrid-module-scss-module__V-1nhW__label",
  "legend": "SummaryGrid-module-scss-module__V-1nhW__legend",
  "legendKey": "SummaryGrid-module-scss-module__V-1nhW__legendKey",
  "note": "SummaryGrid-module-scss-module__V-1nhW__note",
  "value": "SummaryGrid-module-scss-module__V-1nhW__value",
  "wrap": "SummaryGrid-module-scss-module__V-1nhW__wrap",
});
}),"[project]/data/chat.json.[json].cjs [app-rsc] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = JSON.parse("{\"meta\":{\"chatTitle\":\"Детки 🌿 весна 2026 РБ\",\"source\":\"HTML-экспорт Telegram\",\"filesCount\":18,\"generatedAt\":\"2026-12-14T14:53:23.375Z\"},\"summary\":{\"messages\":85962,\"services\":122,\"dateSeps\":361,\"participants\":85,\"bots\":[\"SaluteSpeech Bot\"],\"deleted\":[\"Удалённый аккаунт\"],\"headerMembers\":73,\"firstEventLabel\":\"15 декабря 2025\",\"firstMessageLabel\":\"15 декабря 2025, 11:43:55\",\"lastMessageLabel\":\"14 декабря 2026, 16:58:18\",\"lastMessageAuthor\":\"Esman Karina\",\"spanDays\":365,\"activeDays\":361,\"idleDays\":4,\"avgPerDay\":235.51,\"avgPerActiveDay\":238.12,\"msgsWithText\":80402,\"msgsWithVideo\":2191,\"photoFilesTotal\":5009},\"ranking\":[{\"name\":\"Catherine Kovel\",\"id\":\"812855600\",\"key\":\"id:812855600\",\"count\":8876,\"first\":\"2025-12-20T09:32:32\",\"last\":\"2026-12-14T10:51:08\",\"firstLabel\":\"20 декабря 2025, 09:32\",\"lastLabel\":\"14 декабря 2026, 10:51\",\"lastText\":\"Творог, пюре манго, банан)\",\"lastIsMedia\":false,\"photos\":576,\"isBot\":false,\"history\":null,\"rank\":1},{\"name\":\"Кайтс 🌱\",\"id\":\"914101125\",\"key\":\"id:914101125\",\"count\":6484,\"first\":\"2025-12-15T11:47:01\",\"last\":\"2026-12-14T15:45:09\",\"firstLabel\":\"15 декабря 2025, 11:47\",\"lastLabel\":\"14 декабря 2026, 15:45\",\"lastText\":\"Ого не знала это, спасибо!)\",\"lastIsMedia\":false,\"photos\":506,\"isBot\":false,\"history\":null,\"rank\":2},{\"name\":\"HANNA 🧬 ❤️ After a storm comes a calm 🧿\",\"id\":\"1384811522\",\"key\":\"id:1384811522\",\"count\":6230,\"first\":\"2026-04-11T19:46:34\",\"last\":\"2026-12-14T16:36:16\",\"firstLabel\":\"11 апреля 2026, 19:46\",\"lastLabel\":\"14 декабря 2026, 16:36\",\"lastText\":\"Нет\",\"lastIsMedia\":false,\"photos\":318,\"isBot\":false,\"history\":null,\"rank\":3},{\"name\":\"Мария\",\"id\":\"35424347284\",\"key\":\"id:35424347284\",\"count\":6227,\"first\":\"2025-12-20T13:33:49\",\"last\":\"2026-12-14T01:05:15\",\"firstLabel\":\"20 декабря 2025, 13:33\",\"lastLabel\":\"14 декабря 2026, 01:05\",\"lastText\":\"Так я как представила, что ей так же больно\",\"lastIsMedia\":false,\"photos\":415,\"isBot\":false,\"history\":null,\"rank\":4},{\"name\":\"Настя\",\"id\":\"485166479\",\"key\":\"id:485166479\",\"count\":5137,\"first\":\"2025-12-20T10:07:44\",\"last\":\"2026-12-14T16:45:14\",\"firstLabel\":\"20 декабря 2025, 10:07\",\"lastLabel\":\"14 декабря 2026, 16:45\",\"lastText\":\"Ахахах\",\"lastIsMedia\":false,\"photos\":274,\"isBot\":false,\"history\":null,\"rank\":5},{\"name\":\"Юльчик\",\"id\":\"966412453\",\"key\":\"id:966412453\",\"count\":4702,\"first\":\"2025-12-20T11:45:02\",\"last\":\"2026-12-14T11:58:13\",\"firstLabel\":\"20 декабря 2025, 11:45\",\"lastLabel\":\"14 декабря 2026, 11:58\",\"lastText\":\"были, купили на размер больше и проблема ушла\",\"lastIsMedia\":false,\"photos\":353,\"isBot\":false,\"history\":null,\"rank\":6},{\"name\":\"hanna\",\"id\":\"36677796684\",\"key\":\"id:36677796684\",\"count\":4140,\"first\":\"2025-12-18T18:59:34\",\"last\":\"2026-12-14T16:35:01\",\"firstLabel\":\"18 декабря 2025, 18:59\",\"lastLabel\":\"14 декабря 2026, 16:35\",\"lastText\":\"Он наверное видел как мы открываем и запомнил\",\"lastIsMedia\":false,\"photos\":153,\"isBot\":false,\"history\":null,\"rank\":7},{\"name\":\"Юлия\",\"id\":\"743784333\",\"key\":\"id:743784333\",\"count\":3809,\"first\":\"2026-02-12T10:15:24\",\"last\":\"2026-12-14T15:55:25\",\"firstLabel\":\"12 февраля 2026, 10:15\",\"lastLabel\":\"14 декабря 2026, 15:55\",\"lastText\":\"Так а что?) государство не обдуришь 😁\",\"lastIsMedia\":false,\"photos\":79,\"isBot\":false,\"history\":null,\"rank\":8},{\"name\":\"Nadya\",\"id\":\"813312360\",\"key\":\"id:813312360\",\"count\":3532,\"first\":\"2026-02-26T23:22:11\",\"last\":\"2026-12-14T09:16:34\",\"firstLabel\":\"26 февраля 2026, 23:22\",\"lastLabel\":\"14 декабря 2026, 09:16\",\"lastText\":\"ИИ постарался\",\"lastIsMedia\":false,\"photos\":70,\"isBot\":false,\"history\":null,\"rank\":9},{\"name\":\"Esman Karina\",\"id\":\"626032739\",\"key\":\"id:626032739\",\"count\":3306,\"first\":\"2026-05-13T22:30:16\",\"last\":\"2026-12-14T16:58:18\",\"firstLabel\":\"13 мая 2026, 22:30\",\"lastLabel\":\"14 декабря 2026, 16:58\",\"lastText\":\"А у меня начала болеть адски грудь левая, если учесть ещё температуру 😩 По этому у меня правая в ноль, а левая иногда до краев\",\"lastIsMedia\":false,\"photos\":185,\"isBot\":false,\"history\":null,\"rank\":10},{\"name\":\"Ульяна\",\"id\":\"739510709\",\"key\":\"id:739510709\",\"count\":2925,\"first\":\"2026-02-11T14:39:15\",\"last\":\"2026-12-14T16:45:00\",\"firstLabel\":\"11 февраля 2026, 14:39\",\"lastLabel\":\"14 декабря 2026, 16:45\",\"lastText\":\"и фурацилином я тоже не протираю только иногда\",\"lastIsMedia\":false,\"photos\":178,\"isBot\":false,\"history\":null,\"rank\":11},{\"name\":\"Дарья Дубова\",\"id\":\"484369116\",\"key\":\"id:484369116\",\"count\":2500,\"first\":\"2025-12-15T12:14:50\",\"last\":\"2026-12-10T14:24:28\",\"firstLabel\":\"15 декабря 2025, 12:14\",\"lastLabel\":\"10 декабря 2026, 14:24\",\"lastText\":\"Ну прелесть 😍😍😍\",\"lastIsMedia\":false,\"photos\":121,\"isBot\":false,\"history\":null,\"rank\":12},{\"name\":\"Алёна\",\"id\":null,\"key\":\"name:Алёна\",\"count\":2432,\"first\":\"2026-07-11T20:17:03\",\"last\":\"2026-12-14T16:36:56\",\"firstLabel\":\"11 июля 2026, 20:17\",\"lastLabel\":\"14 декабря 2026, 16:36\",\"lastText\":\"Мы их сильно недооцениваем 🤣\",\"lastIsMedia\":false,\"photos\":265,\"isBot\":false,\"history\":null,\"rank\":13},{\"name\":\"Vasilisa Petrova\",\"id\":null,\"key\":\"name:Vasilisa Petrova\",\"count\":2431,\"first\":\"2026-02-12T12:58:26\",\"last\":\"2026-12-12T22:46:09\",\"firstLabel\":\"12 февраля 2026, 12:58\",\"lastLabel\":\"12 декабря 2026, 22:46\",\"lastText\":\"Вот это прикол Я в секонде нашла\",\"lastIsMedia\":false,\"photos\":162,\"isBot\":false,\"history\":null,\"rank\":14},{\"name\":\"Ekaterina Stasko\",\"id\":null,\"key\":\"name:Ekaterina Stasko\",\"count\":2357,\"first\":\"2025-12-15T11:47:29\",\"last\":\"2026-12-14T16:46:35\",\"firstLabel\":\"15 декабря 2025, 11:47\",\"lastLabel\":\"14 декабря 2026, 16:46\",\"lastText\":\"Я видела один педиатр говорила что в январе обычно пик гриппа после елок и всяких утренников😭 Поправляйтесь (\",\"lastIsMedia\":false,\"photos\":57,\"isBot\":false,\"history\":null,\"rank\":15},{\"name\":\"Анастасия Роловец\",\"id\":\"771296589\",\"key\":\"id:771296589\",\"count\":2262,\"first\":\"2026-03-04T09:40:28\",\"last\":\"2026-11-17T11:27:18\",\"firstLabel\":\"4 марта 2026, 09:40\",\"lastLabel\":\"17 ноября 2026, 11:27\",\"lastText\":\"До 2 лет памперс на ночь получается?\",\"lastIsMedia\":false,\"photos\":215,\"isBot\":false,\"history\":null,\"rank\":16},{\"name\":\"карина\",\"id\":null,\"key\":\"name:карина\",\"count\":1309,\"first\":\"2025-12-15T11:58:18\",\"last\":\"2026-12-11T11:58:43\",\"firstLabel\":\"15 декабря 2025, 11:58\",\"lastLabel\":\"11 декабря 2026, 11:58\",\"lastText\":\"Мы так месяц сидели а потом отпустила руки и села норм\",\"lastIsMedia\":false,\"photos\":30,\"isBot\":false,\"history\":null,\"rank\":17},{\"name\":\"Настасья\",\"id\":\"36943822768\",\"key\":\"id:36943822768\",\"count\":1276,\"first\":\"2026-07-02T01:29:28\",\"last\":\"2026-12-11T21:51:23\",\"firstLabel\":\"2 июля 2026, 01:29\",\"lastLabel\":\"11 декабря 2026, 21:51\",\"lastText\":\"Про больницу и стационар с детками старше 5 лет\",\"lastIsMedia\":false,\"photos\":61,\"isBot\":false,\"history\":null,\"rank\":18},{\"name\":\"Elena\",\"id\":\"462140219\",\"key\":\"id:462140219\",\"count\":1246,\"first\":\"2026-02-27T01:01:20\",\"last\":\"2026-12-14T13:39:37\",\"firstLabel\":\"27 февраля 2026, 01:01\",\"lastLabel\":\"14 декабря 2026, 13:39\",\"lastText\":\"Я Лена, и меня всегда умудрялись называть Аленой 😂\",\"lastIsMedia\":false,\"photos\":69,\"isBot\":false,\"history\":null,\"rank\":19},{\"name\":\"Poli\",\"id\":null,\"key\":\"name:Poli\",\"count\":1081,\"first\":\"2026-07-11T11:55:17\",\"last\":\"2026-12-13T23:41:46\",\"firstLabel\":\"11 июля 2026, 11:55\",\"lastLabel\":\"13 декабря 2026, 23:41\",\"lastText\":\"Я не знаю, как прикорм приготовить, а ты с двумя справляешься 🤪\",\"lastIsMedia\":false,\"photos\":46,\"isBot\":false,\"history\":null,\"rank\":20},{\"name\":\"Ю.С\",\"id\":null,\"key\":\"name:Ю.С\",\"count\":1045,\"first\":\"2025-12-20T09:34:06\",\"last\":\"2026-11-18T06:38:39\",\"firstLabel\":\"20 декабря 2025, 09:34\",\"lastLabel\":\"18 ноября 2026, 06:38\",\"lastText\":\"Всем привет , девочки нужен совет , что можно подарить на др мальчику на 3 годика ?\",\"lastIsMedia\":false,\"photos\":60,\"isBot\":false,\"history\":null,\"rank\":21},{\"name\":\"SaluteSpeech Bot\",\"id\":\"35309150157\",\"key\":\"id:35309150157\",\"count\":1019,\"first\":\"2026-06-25T08:32:05\",\"last\":\"2026-12-14T16:01:01\",\"firstLabel\":\"25 июня 2026, 08:32\",\"lastLabel\":\"14 декабря 2026, 16:01\",\"lastText\":\"Егор варит борщ, ага, морковку добавляем. Дальше что? Угу, свёклу берём. Помидор и чеснок. Осталось груша, чеснок, чеснок, чеснок. Давай, я тебя подержу. Вот он. Опа, молодец, молодец, все.\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":true,\"history\":null,\"rank\":22},{\"name\":\"Katerina Dashkovskaya\",\"id\":\"774916410\",\"key\":\"id:774916410\",\"count\":980,\"first\":\"2026-04-09T17:12:48\",\"last\":\"2026-12-14T13:40:55\",\"firstLabel\":\"9 апреля 2026, 17:12\",\"lastLabel\":\"14 декабря 2026, 13:40\",\"lastText\":\"Почему-то ассоциация с фамилией, я Дашковская и новым людям запоминаюсь Дашей\",\"lastIsMedia\":false,\"photos\":50,\"isBot\":false,\"history\":null,\"rank\":23},{\"name\":\"Лера\",\"id\":\"747968441\",\"key\":\"id:747968441\",\"count\":973,\"first\":\"2025-12-21T19:21:11\",\"last\":\"2026-12-01T21:49:50\",\"firstLabel\":\"21 декабря 2025, 19:21\",\"lastLabel\":\"1 декабря 2026, 21:49\",\"lastText\":\"Тут больше в плане первых шагов Полезнее тренировать в свободном движении , чем держась за опору\",\"lastIsMedia\":false,\"photos\":77,\"isBot\":false,\"history\":null,\"rank\":24},{\"name\":\"Мария Арт\",\"id\":\"420333692\",\"key\":\"id:420333692\",\"count\":849,\"first\":\"2025-12-18T22:34:13\",\"last\":\"2026-12-13T21:46:21\",\"firstLabel\":\"18 декабря 2025, 22:34\",\"lastLabel\":\"13 декабря 2026, 21:46\",\"lastText\":\"Мы иногда так выходим, на моё зимнее пальто ей норм Пол часа максимум. Она за это время третий сон спит.\",\"lastIsMedia\":false,\"photos\":82,\"isBot\":false,\"history\":null,\"rank\":25},{\"name\":\"Maryia\",\"id\":\"287226118\",\"key\":\"id:287226118\",\"count\":706,\"first\":\"2026-02-11T21:40:14\",\"last\":\"2026-12-14T13:20:24\",\"firstLabel\":\"11 февраля 2026, 21:40\",\"lastLabel\":\"14 декабря 2026, 13:20\",\"lastText\":\"Ну как, 62 ему Так и моим родителям примерно так же, но мышление, кардинально отличается Прикол конечно про Лизу🙈🙈😂 извини\",\"lastIsMedia\":false,\"photos\":75,\"isBot\":false,\"history\":null,\"rank\":26},{\"name\":\"Katerina Rezvinskaya\",\"id\":\"526532153\",\"key\":\"id:526532153\",\"count\":659,\"first\":\"2026-08-24T20:29:41\",\"last\":\"2026-12-12T17:00:05\",\"firstLabel\":\"24 августа 2026, 20:29\",\"lastLabel\":\"12 декабря 2026, 17:00\",\"lastText\":\"А можно ссылку или артикул или просто картинку с сайта?)\",\"lastIsMedia\":false,\"photos\":29,\"isBot\":false,\"history\":null,\"rank\":27},{\"name\":\"Варвара\",\"id\":\"795645181\",\"key\":\"id:795645181\",\"count\":568,\"first\":\"2026-02-23T11:02:16\",\"last\":\"2026-12-14T16:42:17\",\"firstLabel\":\"23 февраля 2026, 11:02\",\"lastLabel\":\"14 декабря 2026, 16:42\",\"lastText\":\"Девочки, мой малыш заболел Приходила педиатр, сказала, что ну очень много вызовов Берегите себя и малышей!!!\",\"lastIsMedia\":false,\"photos\":46,\"isBot\":false,\"history\":null,\"rank\":28},{\"name\":\"Анастасия Горнак\",\"id\":\"739508848\",\"key\":\"id:739508848\",\"count\":556,\"first\":\"2026-02-11T20:30:09\",\"last\":\"2026-12-13T10:51:13\",\"firstLabel\":\"11 февраля 2026, 20:30\",\"lastLabel\":\"13 декабря 2026, 10:51\",\"lastText\":\"Даже муж не всегда поздравляет, пока я не скажу 😂\",\"lastIsMedia\":false,\"photos\":35,\"isBot\":false,\"history\":null,\"rank\":29},{\"name\":\"@pronkostyle Анна Никончик\",\"id\":\"465344380\",\"key\":\"id:465344380\",\"count\":470,\"first\":\"2025-12-20T10:22:04\",\"last\":\"2026-07-08T16:56:01\",\"firstLabel\":\"20 декабря 2025, 10:22\",\"lastLabel\":\"8 июля 2026, 16:56\",\"lastText\":\"Я выше скинула инфо по этой новой вакцине\",\"lastIsMedia\":false,\"photos\":36,\"isBot\":false,\"history\":null,\"rank\":30},{\"name\":\"Maria\",\"id\":\"36492991\",\"key\":\"id:36492991\",\"count\":365,\"first\":\"2025-12-18T19:47:19\",\"last\":\"2026-12-03T14:36:34\",\"firstLabel\":\"18 декабря 2025, 19:47\",\"lastLabel\":\"3 декабря 2026, 14:36\",\"lastText\":\"Любовь к книгам больше от деток зависит: кто-то к книгам тянется, кто-то танцует беспрерывно, как на ножки стал)) Аудиосказки начали включать, как только увидели интерес к сказкам, которые я ему читала. Мне кажется года…\",\"lastIsMedia\":false,\"photos\":21,\"isBot\":false,\"history\":null,\"rank\":31},{\"name\":\"Nadia\",\"id\":\"405483929\",\"key\":\"id:405483929\",\"count\":357,\"first\":\"2026-08-18T22:05:45\",\"last\":\"2026-12-13T10:10:56\",\"firstLabel\":\"18 августа 2026, 22:05\",\"lastLabel\":\"13 декабря 2026, 10:10\",\"lastText\":\"Ну) просто это, действительно, не просто А рилсов сколько ходит. Так что цените таких бабушек. По большей части никто желанием не горит)\",\"lastIsMedia\":false,\"photos\":11,\"isBot\":false,\"history\":null,\"rank\":32},{\"name\":\"Darya Sukhotskaya\",\"id\":null,\"key\":\"name:Darya Sukhotskaya\",\"count\":348,\"first\":\"2026-08-05T17:28:05\",\"last\":\"2026-12-14T15:24:05\",\"firstLabel\":\"5 августа 2026, 17:28\",\"lastLabel\":\"14 декабря 2026, 15:24\",\"lastText\":\"Мы взяли моющий от хаер и пока очень довольны , уже месяц пользуемся и нет никаких нареканий\",\"lastIsMedia\":false,\"photos\":4,\"isBot\":false,\"history\":null,\"rank\":33},{\"name\":\"Anna Elizarova\",\"id\":\"941629745\",\"key\":\"id:941629745\",\"count\":345,\"first\":\"2026-06-18T19:06:15\",\"last\":\"2026-12-14T16:44:26\",\"firstLabel\":\"18 июня 2026, 19:06\",\"lastLabel\":\"14 декабря 2026, 16:44\",\"lastText\":\"Выздоравливайте❤️‍🩹 Даже у нас в чате очень много кто сейчас болеет, а по городу так вообще..\",\"lastIsMedia\":false,\"photos\":61,\"isBot\":false,\"history\":null,\"rank\":34},{\"name\":\"Анэт\",\"id\":\"1628122603\",\"key\":\"id:1628122603\",\"count\":288,\"first\":\"2025-12-19T06:47:07\",\"last\":\"2026-12-14T12:24:13\",\"firstLabel\":\"19 декабря 2025, 06:47\",\"lastLabel\":\"14 декабря 2026, 12:24\",\"lastText\":\"Это от резинки или мал памперс\",\"lastIsMedia\":false,\"photos\":8,\"isBot\":false,\"history\":null,\"rank\":35},{\"name\":\"Ксения\",\"id\":\"451484283\",\"key\":\"id:451484283\",\"count\":272,\"first\":\"2026-10-13T14:46:12\",\"last\":\"2026-12-14T13:47:30\",\"firstLabel\":\"13 октября 2026, 14:46\",\"lastLabel\":\"14 декабря 2026, 13:47\",\"lastText\":\"Бабушка называет Ксеша, меня жутко бесит, как попугая какого-то\",\"lastIsMedia\":false,\"photos\":34,\"isBot\":false,\"history\":null,\"rank\":36},{\"name\":\"Alena\",\"id\":\"1848733028\",\"key\":\"id:1848733028\",\"count\":262,\"first\":\"2025-12-15T11:47:57\",\"last\":\"2026-10-27T13:40:30\",\"firstLabel\":\"15 декабря 2025, 11:47\",\"lastLabel\":\"27 октября 2026, 13:40\",\"lastText\":\"В основном развивашки для ребенка. Качели подвесные. Коврики напольные привозила, цена офигенная и качество огонь. Девочки еще попросили заказать вещи для малых. Для дома что-то\",\"lastIsMedia\":false,\"photos\":4,\"isBot\":false,\"history\":null,\"rank\":37},{\"name\":\"Dasha\",\"id\":null,\"key\":\"name:Dasha\",\"count\":261,\"first\":\"2026-04-09T14:10:07\",\"last\":\"2026-12-10T00:19:37\",\"firstLabel\":\"9 апреля 2026, 14:10\",\"lastLabel\":\"10 декабря 2026, 00:19\",\"lastText\":\"А сколько общее вб выходит?\",\"lastIsMedia\":false,\"photos\":14,\"isBot\":false,\"history\":null,\"rank\":38},{\"name\":\"💃🏻\",\"id\":\"939606986\",\"key\":\"id:939606986\",\"count\":251,\"first\":\"2026-02-20T08:27:16\",\"last\":\"2026-08-15T07:55:17\",\"firstLabel\":\"20 февраля 2026, 08:27\",\"lastLabel\":\"15 августа 2026, 07:55\",\"lastText\":\"Выздоравливайте поскорее ❤️‍🩹\",\"lastIsMedia\":false,\"photos\":9,\"isBot\":false,\"history\":null,\"rank\":39},{\"name\":\"Jane\",\"id\":\"650595102\",\"key\":\"id:650595102\",\"count\":233,\"first\":\"2026-04-06T08:37:35\",\"last\":\"2026-12-14T09:18:58\",\"firstLabel\":\"6 апреля 2026, 08:37\",\"lastLabel\":\"14 декабря 2026, 09:18\",\"lastText\":\"Вообще не зашел ребенку Орет с ним и постоянно снимает 🤪\",\"lastIsMedia\":false,\"photos\":5,\"isBot\":false,\"history\":null,\"rank\":40},{\"name\":\"Кристина\",\"id\":\"1258935081\",\"key\":\"id:1258935081\",\"count\":231,\"first\":\"2025-12-18T15:50:15\",\"last\":\"2026-12-14T16:31:09\",\"firstLabel\":\"18 декабря 2025, 15:50\",\"lastLabel\":\"14 декабря 2026, 16:31\",\"lastText\":\"Ждемс , да )\",\"lastIsMedia\":false,\"photos\":21,\"isBot\":false,\"history\":null,\"rank\":41},{\"name\":\"Svetlana\",\"id\":null,\"key\":\"name:Svetlana\",\"count\":208,\"first\":\"2025-12-15T11:43:55\",\"last\":\"2026-08-30T22:17:20\",\"firstLabel\":\"15 декабря 2025, 11:43\",\"lastLabel\":\"30 августа 2026, 22:17\",\"lastText\":\"Отличный стульчик. И ели в нем и поделки делали, пластилины, краски . Потом помыл целиком и все ок. Моя лет до 2 в нем сидела. Столик снимается, можно к общему столу приставлять. И из него не так просто вылезть самостоя…\",\"lastIsMedia\":false,\"photos\":12,\"isBot\":false,\"history\":null,\"rank\":42},{\"name\":\"Екатерина🪷\",\"id\":null,\"key\":\"name:Екатерина🪷\",\"count\":199,\"first\":\"2026-07-31T10:36:28\",\"last\":\"2026-12-12T18:20:20\",\"firstLabel\":\"31 июля 2026, 10:36\",\"lastLabel\":\"12 декабря 2026, 18:20\",\"lastText\":\"Да Можешь все лекарства проверять https://e-lactation.ru\",\"lastIsMedia\":false,\"photos\":12,\"isBot\":false,\"history\":null,\"rank\":43},{\"name\":\"Мария Никитина\",\"id\":\"1344082467\",\"key\":\"id:1344082467\",\"count\":190,\"first\":\"2026-03-24T13:55:46\",\"last\":\"2026-12-13T14:04:18\",\"firstLabel\":\"24 марта 2026, 13:55\",\"lastLabel\":\"13 декабря 2026, 14:04\",\"lastText\":\"вот я тоже не из тех кто может просить, ну не могу я сказать придите помогите🤷‍♀️ Но благо свекровь всегда предлагает (они близко живут), давай приду приготовлю что-нибудь или с Алёнкой посижу ты дела поделаешь, если е…\",\"lastIsMedia\":false,\"photos\":7,\"isBot\":false,\"history\":null,\"rank\":44},{\"name\":\"Iryna\",\"id\":\"36066659296\",\"key\":\"id:36066659296\",\"count\":186,\"first\":\"2025-12-18T18:31:26\",\"last\":\"2026-10-14T10:19:42\",\"firstLabel\":\"18 декабря 2025, 18:31\",\"lastLabel\":\"14 октября 2026, 10:19\",\"lastText\":\"Каждый день пусть будет наполнен счастьем и задорным смехом Ваших крошек 🫶\",\"lastIsMedia\":false,\"photos\":11,\"isBot\":false,\"history\":null,\"rank\":45},{\"name\":\"Anna Kalinina\",\"id\":\"1474800924\",\"key\":\"id:1474800924\",\"count\":173,\"first\":\"2026-04-26T19:05:32\",\"last\":\"2026-12-14T16:45:27\",\"firstLabel\":\"26 апреля 2026, 19:05\",\"lastLabel\":\"14 декабря 2026, 16:45\",\"lastText\":\"Стаселько в экомедсервисе - читала в тредсе , что кому-то помогла и как раз на следующий день было окошко\",\"lastIsMedia\":false,\"photos\":5,\"isBot\":false,\"history\":null,\"rank\":46},{\"name\":\"Natallia\",\"id\":null,\"key\":\"name:Natallia\",\"count\":151,\"first\":\"2025-12-20T21:40:43\",\"last\":\"2026-12-14T13:23:47\",\"firstLabel\":\"20 декабря 2025, 21:40\",\"lastLabel\":\"14 декабря 2026, 13:23\",\"lastText\":\"Можно позвонить в общество защиты прав потребителей, они подскажут как правильно поступить в ситуации. Я обращалась как-то, меня сориентировали что делать. Была ситуация с WB, не оформляли возврат, хотя это был заводско…\",\"lastIsMedia\":false,\"photos\":7,\"isBot\":false,\"history\":null,\"rank\":47},{\"name\":\"Юлия\",\"id\":\"1293980871\",\"key\":\"id:1293980871\",\"count\":133,\"first\":\"2026-02-27T15:47:33\",\"last\":\"2026-12-14T15:29:57\",\"firstLabel\":\"27 февраля 2026, 15:47\",\"lastLabel\":\"14 декабря 2026, 15:29\",\"lastText\":\"Добавь и нас Саша 16.04)\",\"lastIsMedia\":false,\"photos\":8,\"isBot\":false,\"history\":null,\"rank\":48},{\"name\":\"Hrytsanok Irina\",\"id\":\"1012196083\",\"key\":\"id:1012196083\",\"count\":131,\"first\":\"2025-12-19T15:21:31\",\"last\":\"2026-10-11T10:13:32\",\"firstLabel\":\"19 декабря 2025, 15:21\",\"lastLabel\":\"11 октября 2026, 10:13\",\"lastText\":\"фото\",\"lastIsMedia\":true,\"photos\":21,\"isBot\":false,\"history\":null,\"rank\":49},{\"name\":\"Анастасия Нежевец\",\"id\":\"833873686\",\"key\":\"id:833873686\",\"count\":127,\"first\":\"2026-04-25T07:10:32\",\"last\":\"2026-12-14T14:26:22\",\"firstLabel\":\"25 апреля 2026, 07:10\",\"lastLabel\":\"14 декабря 2026, 14:26\",\"lastText\":\"Я в шоке просто. Я 5 лет отдавала всю зп на врачей, чтобы забеременеть, а тут еще на тебе, -30%\",\"lastIsMedia\":false,\"photos\":18,\"isBot\":false,\"history\":null,\"rank\":50},{\"name\":\"Ma Chérie\",\"id\":null,\"key\":\"name:Ma Chérie\",\"count\":107,\"first\":\"2026-06-14T23:08:44\",\"last\":\"2026-12-14T13:50:36\",\"firstLabel\":\"14 июня 2026, 23:08\",\"lastLabel\":\"14 декабря 2026, 13:50\",\"lastText\":\"А вот так пол жизни называют , на работе особенно все , но я привыкла ) и мне как-то нет разницы ) Наверное Оксана слишком официально ) но там мамина мама, мама хотела назвать Ксюшей, бабушка была против, так как это ру…\",\"lastIsMedia\":false,\"photos\":16,\"isBot\":false,\"history\":null,\"rank\":51},{\"name\":\"Alena\",\"id\":\"222158899\",\"key\":\"id:222158899\",\"count\":104,\"first\":\"2025-12-15T13:19:55\",\"last\":\"2026-12-14T15:38:13\",\"firstLabel\":\"15 декабря 2025, 13:19\",\"lastLabel\":\"14 декабря 2026, 15:38\",\"lastText\":\"Это хорошо. Потестишь дома и будешь знать наверняка. Главное помни, что гарантия на товар продлевается на то время, которое товар находился в ремонте. Так что несколько доп дней у тебя в запасе будет если что Но будем н…\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":null,\"rank\":52},{\"name\":\"Оксана Чернявская\",\"id\":\"704830536\",\"key\":\"id:704830536\",\"count\":102,\"first\":\"2026-06-15T07:49:45\",\"last\":\"2026-12-02T13:35:03\",\"firstLabel\":\"15 июня 2026, 07:49\",\"lastLabel\":\"2 декабря 2026, 13:35\",\"lastText\":\"фото\",\"lastIsMedia\":true,\"photos\":13,\"isBot\":false,\"history\":null,\"rank\":53},{\"name\":\"Вера\",\"id\":\"37012190652\",\"key\":\"id:37012190652\",\"count\":93,\"first\":\"2026-03-22T22:51:03\",\"last\":\"2026-12-14T09:24:14\",\"firstLabel\":\"22 марта 2026, 22:51\",\"lastLabel\":\"14 декабря 2026, 09:24\",\"lastText\":\"Добавь меня тоже 😅Егор 12.04\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":null,\"rank\":54},{\"name\":\"Надежда Литвинова\",\"id\":\"446633098\",\"key\":\"id:446633098\",\"count\":87,\"first\":\"2026-02-24T10:40:17\",\"last\":\"2026-10-14T11:57:30\",\"firstLabel\":\"24 февраля 2026, 10:40\",\"lastLabel\":\"14 октября 2026, 11:57\",\"lastText\":\"фото\",\"lastIsMedia\":true,\"photos\":5,\"isBot\":false,\"history\":null,\"rank\":55},{\"name\":\"Nasta\",\"id\":\"108288237\",\"key\":\"id:108288237\",\"count\":76,\"first\":\"2026-02-12T18:12:24\",\"last\":\"2026-11-11T20:36:01\",\"firstLabel\":\"12 февраля 2026, 18:12\",\"lastLabel\":\"11 ноября 2026, 20:36\",\"lastText\":\"По поводу скорой, смотри, насколько беспокойный малыш. Если плохо себя чувствует и сильно капризный, лучше съездить, побыть под контролем врачей, а потом написать отказ, как температура стабилизируется и пойдете на попр…\",\"lastIsMedia\":false,\"photos\":6,\"isBot\":false,\"history\":null,\"rank\":56},{\"name\":\"Яночка 🩵🩵🩵\",\"id\":null,\"key\":\"name:Яночка 🩵🩵🩵\",\"count\":67,\"first\":\"2026-07-02T15:51:57\",\"last\":\"2026-12-13T11:17:33\",\"firstLabel\":\"2 июля 2026, 15:51\",\"lastLabel\":\"13 декабря 2026, 11:17\",\"lastText\":\"Спасибо 🙏 ты тоже держись 💪\",\"lastIsMedia\":false,\"photos\":17,\"isBot\":false,\"history\":null,\"rank\":57},{\"name\":\"Nastya\",\"id\":null,\"key\":\"name:Nastya\",\"count\":63,\"first\":\"2025-12-20T09:49:51\",\"last\":\"2026-11-29T01:50:21\",\"firstLabel\":\"20 декабря 2025, 09:49\",\"lastLabel\":\"29 ноября 2026, 01:50\",\"lastText\":\"А как это сделать?\",\"lastIsMedia\":false,\"photos\":2,\"isBot\":false,\"history\":null,\"rank\":58},{\"name\":\"Виктория Маляр\",\"id\":\"841456739\",\"key\":\"id:841456739\",\"count\":62,\"first\":\"2025-12-19T15:24:19\",\"last\":\"2026-05-03T20:59:24\",\"firstLabel\":\"19 декабря 2025, 15:24\",\"lastLabel\":\"3 мая 2026, 20:59\",\"lastText\":\"Если что пишите в личку👌\",\"lastIsMedia\":false,\"photos\":8,\"isBot\":false,\"history\":null,\"rank\":59},{\"name\":\"Валерия\",\"id\":\"870629601\",\"key\":\"id:870629601\",\"count\":58,\"first\":\"2026-09-25T13:10:35\",\"last\":\"2026-12-07T13:39:13\",\"firstLabel\":\"25 сентября 2026, 13:10\",\"lastLabel\":\"7 декабря 2026, 13:39\",\"lastText\":\"Блин, я думала только мои все салом хотят накормить…\",\"lastIsMedia\":false,\"photos\":17,\"isBot\":false,\"history\":null,\"rank\":60},{\"name\":\"Александра\",\"id\":\"775116567\",\"key\":\"id:775116567\",\"count\":39,\"first\":\"2026-08-21T09:41:36\",\"last\":\"2026-12-14T11:31:55\",\"firstLabel\":\"21 августа 2026, 09:41\",\"lastLabel\":\"14 декабря 2026, 11:31\",\"lastText\":\"Спасибо)) С мужем только на нем и сошлись, а окончательно выбрали только, когда ехали в роддом\",\"lastIsMedia\":false,\"photos\":1,\"isBot\":false,\"history\":[{\"label\":\"21 августа 2026, 09:41\",\"date\":\"2026-08-21\",\"weekday\":\"пятница\",\"text\":\"Брали у малышки в 2 месяца в гос поликлинике с первого раза попали и быстро взяли, но зрелище было не для слабонервных, такую маленькую ручку держать\",\"isMedia\":false},{\"label\":\"14 октября 2026, 21:48\",\"date\":\"2026-10-14\",\"weekday\":\"среда\",\"text\":\"Здравствуйте! У нас тоже малышка, родилась на 36,4 неделе с весом 2340 и сейчас весит 6 кг и даже в обычной поликлинике не ставят недобор)\",\"isMedia\":false},{\"label\":\"15 октября 2026, 11:25\",\"date\":\"2026-10-15\",\"weekday\":\"четверг\",\"text\":\"А ещё может это поможет\",\"isMedia\":false},{\"label\":\"15 октября 2026, 11:25\",\"date\":\"2026-10-15\",\"weekday\":\"четверг\",\"text\":\"документ\",\"isMedia\":true},{\"label\":\"6 ноября 2026, 16:02\",\"date\":\"2026-11-06\",\"weekday\":\"пятница\",\"text\":\"Фитстарс, оно платное\",\"isMedia\":false},{\"label\":\"11 ноября 2026, 11:38\",\"date\":\"2026-11-11\",\"weekday\":\"среда\",\"text\":\"Девочки, может ещё кто-то ищет пару для покупки в детмире?\",\"isMedia\":false},{\"label\":\"11 ноября 2026, 14:33\",\"date\":\"2026-11-11\",\"weekday\":\"среда\",\"text\":\"Вот это скорость))\",\"isMedia\":false},{\"label\":\"11 ноября 2026, 14:33\",\"date\":\"2026-11-11\",\"weekday\":\"среда\",\"text\":\"Ничего, вытянутся через месяцок-два\",\"isMedia\":false},{\"label\":\"16 ноября 2026, 10:11\",\"date\":\"2026-11-16\",\"weekday\":\"понедельник\",\"text\":\"Девочки, нужна помощь, все родственники спрашивают, что подарить на Новый год дочке, а я понятия не имею, что может быть интересно через 1,5 месяца ребёнку\",\"isMedia\":false},{\"label\":\"16 ноября 2026, 10:14\",\"date\":\"2026-11-16\",\"weekday\":\"понедельник\",\"text\":\"Для кого-то не сильно дорогие подарки, аля какая-то игрушка\",\"isMedia\":false},{\"label\":\"17 ноября 2026, 06:38\",\"date\":\"2026-11-17\",\"weekday\":\"вторник\",\"text\":\"До 30\",\"isMedia\":false},{\"label\":\"18 ноября 2026, 08:59\",\"date\":\"2026-11-18\",\"weekday\":\"среда\",\"text\":\"Было дело, до сих спорб с родителями, что нет смысла\",\"isMedia\":false},{\"label\":\"1 декабря 2026, 20:50\",\"date\":\"2026-12-01\",\"weekday\":\"вторник\",\"text\":\"HappyBook Мягкая книжка игрушка фетровая для детей от года Зайчик https://www.wildberries.by/catalog/482990060/detail.aspx?size=674305214\",\"isMedia\":false},{\"label\":\"1 декабря 2026, 20:50\",\"date\":\"2026-12-01\",\"weekday\":\"вторник\",\"text\":\"Тоже заказывала, очень понравилась, тут она подешевле)\",\"isMedia\":false},{\"label\":\"4 декабря 2026, 16:18\",\"date\":\"2026-12-04\",\"weekday\":\"пятница\",\"text\":\"Да, могу поделиться, смотрела как раз, что для деток 9-10 месяцев лучше подойдет из развивашек\",\"isMedia\":false},{\"label\":\"4 декабря 2026, 16:30\",\"date\":\"2026-12-04\",\"weekday\":\"пятница\",\"text\":\"https://docs.google.com/document/d/11CeuLNus1Tos85F1iqFbkEwOx8DJj_xXYZoYmtGqngE/edit?usp=drivesdk\",\"isMedia\":false},{\"label\":\"9 декабря 2026, 21:27\",\"date\":\"2026-12-09\",\"weekday\":\"среда\",\"text\":\"Девочки, может кто-то уже покупал сенсорные коврики и можете поделиться ссылкой?\",\"isMedia\":false},{\"label\":\"9 декабря 2026, 21:43\",\"date\":\"2026-12-09\",\"weekday\":\"среда\",\"text\":\"Да, я такое имела ввиду\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 06:27\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"Мы🥴 в 6:05 подъем, а у мужа будильник только в 6:15\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 06:48\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"19:30-20:00\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 06:50\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"Ой, по-разному, может неделю вставать в 7, а потом неделю вот так в 6 Один раз за всю жизнь ребёнка проспали до 8😄и то случайно\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 11:34\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"DopDrops Арахисовая паста 250 г https://www.wildberries.by/catalog/172609329/detail.aspx?size=286349521\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 11:35\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"Без сахара\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 12:16\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"У нас нет, все хорошо прошло, теперь добавляю в кашу)\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 12:42\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"У меня так начинает жаловаться, когда ноет или плачет😄\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 12:42\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"видео-кружочек\",\"isMedia\":true},{\"label\":\"10 декабря 2026, 12:44\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"Даа, но главное не плачет😄\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 14:22\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"Я готовила как-то рыбу и добавляла сыр и так могу дать укусить немного\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 14:23\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"Сохраняла как-то себе такой трекер, на него ориентируюсь\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 14:25\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"Общая\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 14:27\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"Вообще педиатр в мерси говорила, что нет чего-то такого, что давать только к году, из тех же аллергенов Вот только исключения: молоко млекопитающих, мед, сырая рыба и мясо, лесные грибы, соль, сахар, чай, компот, сок\",\"isMedia\":false},{\"label\":\"11 декабря 2026, 08:21\",\"date\":\"2026-12-11\",\"weekday\":\"пятница\",\"text\":\"У нас вообще какая-то со сном началась, вчера словно весь день хотела спать, ну решила по первым признакам сегодня уложить, заснула на 20 минут вместо привычного долгого дневного сна\",\"isMedia\":false},{\"label\":\"12 декабря 2026, 09:30\",\"date\":\"2026-12-12\",\"weekday\":\"суббота\",\"text\":\"А из какого творога делаешь?\",\"isMedia\":false},{\"label\":\"14 декабря 2026, 09:31\",\"date\":\"2026-12-14\",\"weekday\":\"понедельник\",\"text\":\"Девочки, у кого какая температура на зубы была? У нас сегодня ночью до 40 поднималась, не понимаю это из-за Зубов или ещё заболела Раньше Зубов не было, а сегодня прям стучат\",\"isMedia\":false},{\"label\":\"14 декабря 2026, 09:35\",\"date\":\"2026-12-14\",\"weekday\":\"понедельник\",\"text\":\"А высокая температура была?\",\"isMedia\":false},{\"label\":\"14 декабря 2026, 09:36\",\"date\":\"2026-12-14\",\"weekday\":\"понедельник\",\"text\":\"Ну вот и у нас примерно так же, как же жалко этих крошек\",\"isMedia\":false},{\"label\":\"14 декабря 2026, 10:51\",\"date\":\"2026-12-14\",\"weekday\":\"понедельник\",\"text\":\"А добавь, пожалуйста, и мне тег Стефания, 02.04\",\"isMedia\":false},{\"label\":\"14 декабря 2026, 10:56\",\"date\":\"2026-12-14\",\"weekday\":\"понедельник\",\"text\":\"Спасибо!\",\"isMedia\":false},{\"label\":\"14 декабря 2026, 11:31\",\"date\":\"2026-12-14\",\"weekday\":\"понедельник\",\"text\":\"Спасибо)) С мужем только на нем и сошлись, а окончательно выбрали только, когда ехали в роддом\",\"isMedia\":false}],\"rank\":61},{\"name\":\"Анастасия\",\"id\":null,\"key\":\"name:Анастасия\",\"count\":39,\"first\":\"2026-01-11T19:23:02\",\"last\":\"2026-02-21T14:54:28\",\"firstLabel\":\"11 января 2026, 19:23\",\"lastLabel\":\"21 февраля 2026, 14:54\",\"lastText\":\"Короче я почитала и еще спросила у врача, это детеныш там так играет или с пуповиной или же он может так делать при испуге или же от резкого движения и из за вод дает вибрацию ☺️\",\"lastIsMedia\":false,\"photos\":2,\"isBot\":false,\"history\":[{\"label\":\"11 января 2026, 19:23\",\"date\":\"2026-01-11\",\"weekday\":\"воскресенье\",\"text\":\"Девочки , привет 👋 не знаю как у вас тут заведено , меня зовут Настя , у меня идет 25 неделя ) приятно со всеми познакомиться)\",\"isMedia\":false},{\"label\":\"11 января 2026, 19:32\",\"date\":\"2026-01-11\",\"weekday\":\"воскресенье\",\"text\":\"Девочки , кто сдавал тест на глюкозу , с первым ребенком я не проходила , как-то пронесло , а тут назначили , что-то побаиваюсь , расскажите как и что у кого происходило .\",\"isMedia\":false},{\"label\":\"11 января 2026, 19:34\",\"date\":\"2026-01-11\",\"weekday\":\"воскресенье\",\"text\":\"Одно напрягает что сидеть там 3 часа 🤦‍♀️\",\"isMedia\":false},{\"label\":\"11 января 2026, 19:35\",\"date\":\"2026-01-11\",\"weekday\":\"воскресенье\",\"text\":\"Так это из пальца , не из Вены?\",\"isMedia\":false},{\"label\":\"11 января 2026, 19:36\",\"date\":\"2026-01-11\",\"weekday\":\"воскресенье\",\"text\":\"Ох уточню, я всегда думала что это почему-то из вены 🤣\",\"isMedia\":false},{\"label\":\"11 января 2026, 19:38\",\"date\":\"2026-01-11\",\"weekday\":\"воскресенье\",\"text\":\"У меня не написано в направлении к сожалению\",\"isMedia\":false},{\"label\":\"11 января 2026, 19:39\",\"date\":\"2026-01-11\",\"weekday\":\"воскресенье\",\"text\":\"Сказали глюкозу не покупать , дают в ЖК , только воду с собой взять\",\"isMedia\":false},{\"label\":\"11 января 2026, 19:39\",\"date\":\"2026-01-11\",\"weekday\":\"воскресенье\",\"text\":\"Ну и лимон\",\"isMedia\":false},{\"label\":\"12 января 2026, 13:12\",\"date\":\"2026-01-12\",\"weekday\":\"понедельник\",\"text\":\"Ох по прочитанному мне наверное надо брать с собой мужа на гтт , что-то стремно вдруг плохо станет, меня и так по утрам то голова кружится , то в жар кидает 😭\",\"isMedia\":false},{\"label\":\"12 января 2026, 13:12\",\"date\":\"2026-01-12\",\"weekday\":\"понедельник\",\"text\":\"Как я поняла покидать больницу нельзя когда выпил глюкозу? Даже на улицу выходить?\",\"isMedia\":false},{\"label\":\"12 января 2026, 13:15\",\"date\":\"2026-01-12\",\"weekday\":\"понедельник\",\"text\":\"Во вот это отлично, узнаю может тоже можно будет\",\"isMedia\":false},{\"label\":\"12 января 2026, 13:16\",\"date\":\"2026-01-12\",\"weekday\":\"понедельник\",\"text\":\"Ок, спасибо узнаю\",\"isMedia\":false},{\"label\":\"12 января 2026, 13:17\",\"date\":\"2026-01-12\",\"weekday\":\"понедельник\",\"text\":\"Тоже верно, где-то читала что и в правду активность может дать ложный ответ, ладно что уж как будет так будет , буду сидеть\",\"isMedia\":false},{\"label\":\"15 января 2026, 17:03\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"Выплатят, даже если вы собираете пакет документов позже, с какого месяца положено, с такого и выплатят .\",\"isMedia\":false},{\"label\":\"15 января 2026, 17:04\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"Девочки, тянет низ живота иногда , вот не пойму что так рано могут уже тренировочные схватки начаться? Или это все мышцы растягиваются ?\",\"isMedia\":false},{\"label\":\"15 января 2026, 17:08\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"Да я вот тоже уборку затеяла , елку собирала, и вот после низ живота начал тянуть , но не сильно и я задумалась может это уже тренировочные начались 🤷‍♀️\",\"isMedia\":false},{\"label\":\"15 января 2026, 17:10\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"Ну вообще после оформления документов , в течении 10 дней , мне так говорили .\",\"isMedia\":false},{\"label\":\"15 января 2026, 18:15\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"Я работаю в детском саду, группа ясли ) если есть вопросы спрашивайте😁\",\"isMedia\":false},{\"label\":\"15 января 2026, 18:19\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"Сейчас почти во всех садах недобор детей, ну если конечно не новые сад который недавно открылся , там за частую всегда ну не сказать что б очередь , но мест мало. По моим наблюдателем лучше всего отдавать ребенка в ясли не раньше 2 лет а то можно и позже, адоптация проходит конечно у всех по разному , но если вы не со…\",\"isMedia\":false},{\"label\":\"15 января 2026, 18:57\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"Ох приводят и в 1,6 😫\",\"isMedia\":false},{\"label\":\"15 января 2026, 18:58\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"Да , есть и такие , но за частую это дети манипуляторы , когда родители уходят, они за них за целый день и не вспоминают 😁\",\"isMedia\":false},{\"label\":\"15 января 2026, 19:01\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"Ну такие тоже у нас есть, я вроде добрая , но если плохо себя ведут я провожу с ними беседу, они вроде маленькие но все равно все понимают ) я люблю своих детей иногда с ними тяжело конечно , но зато они когда тебя обнимают тепло так сразу на душе ☺️\",\"isMedia\":false},{\"label\":\"15 января 2026, 19:03\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"Это замечательно значит человек работает на своем месте\",\"isMedia\":false},{\"label\":\"15 января 2026, 22:14\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"Крем для депиляции , только я мужской беру, 3,5 минут и все готово под чистую 😁\",\"isMedia\":false},{\"label\":\"15 января 2026, 22:58\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"фото\",\"isMedia\":true},{\"label\":\"15 января 2026, 22:59\",\"date\":\"2026-01-15\",\"weekday\":\"четверг\",\"text\":\"На вб или озон он есть\",\"isMedia\":false},{\"label\":\"16 января 2026, 12:02\",\"date\":\"2026-01-16\",\"weekday\":\"пятница\",\"text\":\"Прошло, оно схватит и отпустит,может за день быть раза 3,4, не скажу что прям сильная боль, но живот не каменеет\",\"isMedia\":false},{\"label\":\"16 января 2026, 12:10\",\"date\":\"2026-01-16\",\"weekday\":\"пятница\",\"text\":\"На следующий неделе пойду в ЖК разузнаю у врача , я думаю все же это тренировочные\",\"isMedia\":false},{\"label\":\"21 января 2026, 17:50\",\"date\":\"2026-01-21\",\"weekday\":\"среда\",\"text\":\"Таааак по прочтенным сообщениям , делаю выводы что нужно искать подругу в этом чате 😁 ато получается все мои подруги во первых далеко , а во вторых рожать еще раз явно не будут 🤣кто из Витебска ))) срочно ищу подругу 😁😁\",\"isMedia\":false},{\"label\":\"21 января 2026, 17:52\",\"date\":\"2026-01-21\",\"weekday\":\"среда\",\"text\":\"Вот это вам повезло))) я готова не из своего же дома) главное хоть бы из одного города))) ато мы переехали 2 года назад , а вот подруг так здесь и не нашла\",\"isMedia\":false},{\"label\":\"21 января 2026, 18:50\",\"date\":\"2026-01-21\",\"weekday\":\"среда\",\"text\":\"Во отлично , давайте дружить☺️\",\"isMedia\":false},{\"label\":\"12 февраля 2026, 16:26\",\"date\":\"2026-02-12\",\"weekday\":\"четверг\",\"text\":\"Девочки, назначил врач пить вот такое железо . Начала пить его в понедельник, появились странные симптомы, боль в низк живота , недомогание, тошнота и извините жидкий стул черного цвета. Сначала думала что это все вместе не связано , но ночью опять болел живот , полезла смотреть отзывы на этот препарат и блин оказывае…\",\"isMedia\":false},{\"label\":\"12 февраля 2026, 16:26\",\"date\":\"2026-02-12\",\"weekday\":\"четверг\",\"text\":\"фото\",\"isMedia\":true},{\"label\":\"12 февраля 2026, 16:39\",\"date\":\"2026-02-12\",\"weekday\":\"четверг\",\"text\":\"Да в е как написано и врач сказала , но блин мне так плохо от него , что аж страшно\",\"isMedia\":false},{\"label\":\"12 февраля 2026, 16:39\",\"date\":\"2026-02-12\",\"weekday\":\"четверг\",\"text\":\"1т 2 р в день утром и вечером\",\"isMedia\":false},{\"label\":\"12 февраля 2026, 16:40\",\"date\":\"2026-02-12\",\"weekday\":\"четверг\",\"text\":\"Я снизила сегодня 1 пила , но все равно плохо от него\",\"isMedia\":false},{\"label\":\"12 февраля 2026, 16:43\",\"date\":\"2026-02-12\",\"weekday\":\"четверг\",\"text\":\"Ладно я пока не буду пить вообще нечего, лучше спрошу у врача , что она скажет\",\"isMedia\":false},{\"label\":\"21 февраля 2026, 10:39\",\"date\":\"2026-02-21\",\"weekday\":\"суббота\",\"text\":\"Девочки, всем привет, у меня такой вопрос, недель с 27 чувствую иногда в животе как будто вибрацию , не икание это я различаю, а как будто пружинку отпустили и она завибрировала не знаю как еще объяснить 😁. Вот что этот человек там может такого делать что получаются такие ощущения? Причем это бывает как ночью так и д…\",\"isMedia\":false},{\"label\":\"21 февраля 2026, 14:54\",\"date\":\"2026-02-21\",\"weekday\":\"суббота\",\"text\":\"Короче я почитала и еще спросила у врача, это детеныш там так играет или с пуповиной или же он может так делать при испуге или же от резкого движения и из за вод дает вибрацию ☺️\",\"isMedia\":false}],\"rank\":62},{\"name\":\"Дарья Дмитриевна\",\"id\":\"2082270528\",\"key\":\"id:2082270528\",\"count\":36,\"first\":\"2026-01-02T09:26:14\",\"last\":\"2026-12-11T22:02:15\",\"firstLabel\":\"2 января 2026, 09:26\",\"lastLabel\":\"11 декабря 2026, 22:02\",\"lastText\":\"спасибо.\",\"lastIsMedia\":false,\"photos\":3,\"isBot\":false,\"history\":[{\"label\":\"2 января 2026, 09:26\",\"date\":\"2026-01-02\",\"weekday\":\"пятница\",\"text\":\"С новый годом!\",\"isMedia\":false},{\"label\":\"11 февраля 2026, 23:48\",\"date\":\"2026-02-11\",\"weekday\":\"среда\",\"text\":\"Здравствуйте. Ногти можно делать, но важно что бы во первых вы себе этими ногтями не навредили (к примеру когда будите сжимать кровать или руку партнёра к примеру) не царапнули малыша или малышку (особенно не опытные мамочки которые будут трестись первые ращы=)) и важно не скрывать цвет ноктевой пластины ( что бы врач…\",\"isMedia\":false},{\"label\":\"12 февраля 2026, 13:56\",\"date\":\"2026-02-12\",\"weekday\":\"четверг\",\"text\":\"В 1 роддоме на 5 этаже кушать приносили в палату. Палаты 2 местные после родовые с туалетом и душем. Лялечек на анализы и узи увазила нянечка, ОАЭ, осмотр были в палате Бесплатная палата.\",\"isMedia\":false},{\"label\":\"12 февраля 2026, 13:58\",\"date\":\"2026-02-12\",\"weekday\":\"четверг\",\"text\":\"Я брала мне очень понравились =) пачки хватило и ещё остались. Лежала 4 дня\",\"isMedia\":false},{\"label\":\"12 февраля 2026, 14:02\",\"date\":\"2026-02-12\",\"weekday\":\"четверг\",\"text\":\"Из опыта много не покупайте. Во первых очень быстро вырастают, во вторых к сожалению бывают реакции.\",\"isMedia\":false},{\"label\":\"13 февраля 2026, 10:53\",\"date\":\"2026-02-13\",\"weekday\":\"пятница\",\"text\":\"Здравствуйте. Сейчас хорошая цена, а ещё и акция хорошая =)\",\"isMedia\":false},{\"label\":\"13 февраля 2026, 23:48\",\"date\":\"2026-02-13\",\"weekday\":\"пятница\",\"text\":\"Здравствуйте. В зависити какой родиться. У меня родился 3750. Ушла пачка таких одна почка 100 штук хагис и ещё 2 пачки 20 штук хагис. Потом перешли на 2 ещё примерное месяц. А в 3 месяца уже перешли на 3 размер. Но у нас прибавке были более 1 кг в месяц.\",\"isMedia\":false},{\"label\":\"13 февраля 2026, 23:53\",\"date\":\"2026-02-13\",\"weekday\":\"пятница\",\"text\":\"Здравствуйте. Я купили для кормления разные мне все не понравились. А вот топики спортивные типа барцовак удобны очень и во время беременности и после. Так что вы не одна =)\",\"isMedia\":false},{\"label\":\"14 февраля 2026, 08:44\",\"date\":\"2026-02-14\",\"weekday\":\"суббота\",\"text\":\"Топ спортивный SHAIR https://www.wildberries.by/catalog/72599837/detail.aspx\",\"isMedia\":false},{\"label\":\"14 февраля 2026, 08:45\",\"date\":\"2026-02-14\",\"weekday\":\"суббота\",\"text\":\"Мне больше нравятся такие так как брительки не спадают.\",\"isMedia\":false},{\"label\":\"14 февраля 2026, 17:47\",\"date\":\"2026-02-14\",\"weekday\":\"суббота\",\"text\":\"Я по одной в верх поднимала если на улице, а дома вверх две =)\",\"isMedia\":false},{\"label\":\"17 февраля 2026, 15:32\",\"date\":\"2026-02-17\",\"weekday\":\"вторник\",\"text\":\"Здравствуйте. Поделюсь своим опытом надеюсь будет полезно =) Я к примеру только после выписки пару дней дома кнопку пелинала. Так что мне 2 тонких и 2 тёплых хватило. Знаю мамочек которые пелинают до 2 лет. Там конечно больше нужно. В кроватку под простынь стелили однаразовые пелёнки и мне супер. Из моего обыта классн…\",\"isMedia\":false},{\"label\":\"19 февраля 2026, 19:24\",\"date\":\"2026-02-19\",\"weekday\":\"четверг\",\"text\":\"Здравствуйте. Можна делать если переживаете. В том числе если ребёнок как то не обычно себя ведёт и показать любому врачу.\",\"isMedia\":false},{\"label\":\"22 февраля 2026, 15:54\",\"date\":\"2026-02-22\",\"weekday\":\"воскресенье\",\"text\":\"Здравствуйте. Расходники в мешочек на дно коляски + бодик и пелёнку однаразовую. В ключи, деньги и документы если нужно то в сумку на пояс.\",\"isMedia\":false},{\"label\":\"26 февраля 2026, 12:22\",\"date\":\"2026-02-26\",\"weekday\":\"четверг\",\"text\":\"Подгузники детские на липучке FANCY RABBIT for home - размер 1 XS (0-5 кг), 20 шт https://ozon.by/t/28qGlZl\",\"isMedia\":false},{\"label\":\"26 февраля 2026, 12:23\",\"date\":\"2026-02-26\",\"weekday\":\"четверг\",\"text\":\"Здравствуйте. Хорошо цена на расходники =)\",\"isMedia\":false},{\"label\":\"13 мая 2026, 21:29\",\"date\":\"2026-05-13\",\"weekday\":\"среда\",\"text\":\"здравствуйте. случайно увидела ваше сообщение. если есть вопросы пишите, пожалуйста. кто знает тот отвечает, если нет то можно аоделиться мнением. в том числе я всегда готова поговорить. есои есть вопросы и не нашли ответ пишите, пожалуйста, мне постараемся найти ответ вместе. может другим мамочкам напишу. простите не…\",\"isMedia\":false},{\"label\":\"13 мая 2026, 21:30\",\"date\":\"2026-05-13\",\"weekday\":\"среда\",\"text\":\"Это касается всех мамочек.\",\"isMedia\":false},{\"label\":\"24 июня 2026, 17:48\",\"date\":\"2026-06-24\",\"weekday\":\"среда\",\"text\":\"здравствуйте. да можем переименовать =)\",\"isMedia\":false},{\"label\":\"25 июня 2026, 09:32\",\"date\":\"2026-06-25\",\"weekday\":\"четверг\",\"text\":\"какие есть идеи по названию чата? пока у меня в голове. весенние детки 2026\",\"isMedia\":false},{\"label\":\"13 октября 2026, 15:09\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"мамочки, всё здравствуйте. Алеся это один из сотрудников мамэксперт. когда я только узнала об этом проекте именно она меня добавляла. потом ещё до 2025 года если я не путаю она распределяла девочек по чатам и была администраторам. позже проект приостановил свою деятельность и я по личной инициативе решила продолжить м…\",\"isMedia\":false},{\"label\":\"13 октября 2026, 15:12\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 15:12\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 15:12\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 15:14\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"хотя провнрила нет не Алеся добавляла, но у Алеся я забирала в офисе выйграш от Беллакта =)\",\"isMedia\":false},{\"label\":\"13 октября 2026, 15:19\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"Дорогие мамы!❤️ Вот и завершился месяц \\\"горячей линии\\\" с Беллакт. Мы очень благодарим эксперта Елизавету Генриковну за ее профессионализм, за быстрые и развернутые ответы и рекомендации. Спасибо большое, Лиза ,что были с нами на связи и помогли девушкам разобраться получше в теме прикорма. Спасибо за меню! Мамы! Вам с…\",\"isMedia\":false},{\"label\":\"13 октября 2026, 15:21\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"вот пересылаю сообщения, что бы видили отправителя =) как бы не поддельные доказательства =)\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 21:29\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"здравствуйте. простите что вмешиваюсь. такое бывает. у меня то же несколько раз было по 2 полоски потом переделывала и не беременна и на узи ходила так как полоска, кушать не могла, запахи обострились и т.д. по итогу не беременна. ещё одна история у мамы цикл был до 6 месяца беременности она и не знала что беременна п…\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 21:33\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"у меня так несколько раз было... по итогу больше года прошло ляли нет\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 21:35\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"простите это тест через 3 дня после любви?\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 21:36\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"вот это вероятнее\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 21:38\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"согласна. дня 2-3 только проходят по трубам... да же когда подсадка не так всё быстро...\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 21:40\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"фото\",\"isMedia\":true},{\"label\":\"10 декабря 2026, 21:47\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"а вы на гв?\",\"isMedia\":false},{\"label\":\"11 декабря 2026, 21:59\",\"date\":\"2026-12-11\",\"weekday\":\"пятница\",\"text\":\"здравствуйте. как результат хгч у леди?\",\"isMedia\":false},{\"label\":\"11 декабря 2026, 22:02\",\"date\":\"2026-12-11\",\"weekday\":\"пятница\",\"text\":\"спасибо.\",\"isMedia\":false}],\"rank\":63},{\"name\":\"екатерина\",\"id\":\"1393977231\",\"key\":\"id:1393977231\",\"count\":29,\"first\":\"2026-03-23T22:28:21\",\"last\":\"2026-10-30T16:56:58\",\"firstLabel\":\"23 марта 2026, 22:28\",\"lastLabel\":\"30 октября 2026, 16:56\",\"lastText\":\"Спасибо\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"23 марта 2026, 22:28\",\"date\":\"2026-03-23\",\"weekday\":\"понедельник\",\"text\":\"Добрый вечер всем) Подскажите, сколько комплектов детской одежды нужно в роддом?\",\"isMedia\":false},{\"label\":\"23 марта 2026, 22:30\",\"date\":\"2026-03-23\",\"weekday\":\"понедельник\",\"text\":\"Спасибо)\",\"isMedia\":false},{\"label\":\"23 марта 2026, 22:34\",\"date\":\"2026-03-23\",\"weekday\":\"понедельник\",\"text\":\"Про памперсы спасибо ,еще докуплю )\",\"isMedia\":false},{\"label\":\"5 апреля 2026, 18:29\",\"date\":\"2026-04-05\",\"weekday\":\"воскресенье\",\"text\":\"Какая красота 😻\",\"isMedia\":false},{\"label\":\"1 мая 2026, 11:48\",\"date\":\"2026-05-01\",\"weekday\":\"пятница\",\"text\":\"Девочки всем привет, родила ) девочка 50 см 3400 Назвали Алина\",\"isMedia\":false},{\"label\":\"1 мая 2026, 11:51\",\"date\":\"2026-05-01\",\"weekday\":\"пятница\",\"text\":\"Назвали Алина\",\"isMedia\":false},{\"label\":\"19 августа 2026, 00:15\",\"date\":\"2026-08-19\",\"weekday\":\"среда\",\"text\":\"Я рожала в пятом в мае\",\"isMedia\":false},{\"label\":\"19 августа 2026, 00:22\",\"date\":\"2026-08-19\",\"weekday\":\"среда\",\"text\":\"Роды прошли хорошо если можно так сказать, все зависит от смены как-то попала с предвестниками родов в род палату , смотрел мужчина , было больно и как-то грубо, на роды попала к женщине была вежлива и очень аккуратна , делали массаж шейки, отпускали в туалет , помогали вставать садиться на фитбол но постоянно в палат…\",\"isMedia\":false},{\"label\":\"19 августа 2026, 00:22\",\"date\":\"2026-08-19\",\"weekday\":\"среда\",\"text\":\"У кого-то роды могут оттянуть если рожениц много( узнала от знакомой)\",\"isMedia\":false},{\"label\":\"19 августа 2026, 00:26\",\"date\":\"2026-08-19\",\"weekday\":\"среда\",\"text\":\"Очень много зависит от смены кто принимает, после родовые палаты , рассчитаны на двух человек, персонал кто смотрит за детками хамоватые иной раз не давали оставить малыша чтобы забрать передачку или еще что нибудь, для взрослых медсестры и врачи очень лояльны\",\"isMedia\":false},{\"label\":\"19 августа 2026, 00:29\",\"date\":\"2026-08-19\",\"weekday\":\"среда\",\"text\":\"Я бы второй раз туда не пошла\",\"isMedia\":false},{\"label\":\"19 августа 2026, 00:31\",\"date\":\"2026-08-19\",\"weekday\":\"среда\",\"text\":\"Мне повезло что роды были стремительные и все прошло без разрывов\",\"isMedia\":false},{\"label\":\"19 августа 2026, 00:33\",\"date\":\"2026-08-19\",\"weekday\":\"среда\",\"text\":\"Боже мой\",\"isMedia\":false},{\"label\":\"19 августа 2026, 00:36\",\"date\":\"2026-08-19\",\"weekday\":\"среда\",\"text\":\"А я приехала туда срочно ,ктг было плохое и малышка не шевелилась да и сама была очень отекшая так просила вызвать , а они нормальное у вас ктг по нему она шевелится а я ее не чувствую\",\"isMedia\":false},{\"label\":\"19 августа 2026, 00:37\",\"date\":\"2026-08-19\",\"weekday\":\"среда\",\"text\":\"В итоге на консилиуме выпросила ( если можно так сказать) и в день пдр начали вызывать\",\"isMedia\":false},{\"label\":\"21 августа 2026, 15:39\",\"date\":\"2026-08-21\",\"weekday\":\"пятница\",\"text\":\"Используем трусики Joonies Premium Soft , очень нравятся, не протекают\",\"isMedia\":false},{\"label\":\"15 сентября 2026, 11:50\",\"date\":\"2026-09-15\",\"weekday\":\"вторник\",\"text\":\"У меня младшая любит белакт премиум и нестажен , нутрилак не нравится ( рыбьим жиром пахнет)\",\"isMedia\":false},{\"label\":\"16 сентября 2026, 12:07\",\"date\":\"2026-09-16\",\"weekday\":\"среда\",\"text\":\"У нас пищевой интерес появился в 3,5 , при виде еды она начинала выпрашивать ( если можно так назвать) тянуть руки , пускать обильно слюни и пищала , педиатр нам разрешила вводить прикорм в 4 месяца,сейчас 4,5 и очень любит кашу овсяную и кабачок)\",\"isMedia\":false},{\"label\":\"16 сентября 2026, 12:46\",\"date\":\"2026-09-16\",\"weekday\":\"среда\",\"text\":\"Ну на упаковке с пяти\",\"isMedia\":false},{\"label\":\"16 сентября 2026, 12:51\",\"date\":\"2026-09-16\",\"weekday\":\"среда\",\"text\":\"Это да, но состав у нутрилака не плохой\",\"isMedia\":false},{\"label\":\"27 сентября 2026, 16:50\",\"date\":\"2026-09-27\",\"weekday\":\"воскресенье\",\"text\":\"Милые девушки, подскажите во что вы своих малышей на улице одевали )\",\"isMedia\":false},{\"label\":\"27 сентября 2026, 16:52\",\"date\":\"2026-09-27\",\"weekday\":\"воскресенье\",\"text\":\"Спасибо большое)🫶\",\"isMedia\":false},{\"label\":\"3 октября 2026, 19:37\",\"date\":\"2026-10-03\",\"weekday\":\"суббота\",\"text\":\"Добрый вечер девушки, расскажите пожалуйста впечатления про 6 роддом и у кого врача рожали ( спасибо)\",\"isMedia\":false},{\"label\":\"3 октября 2026, 19:57\",\"date\":\"2026-10-03\",\"weekday\":\"суббота\",\"text\":\"Спасибо\",\"isMedia\":false},{\"label\":\"3 октября 2026, 20:33\",\"date\":\"2026-10-03\",\"weekday\":\"суббота\",\"text\":\"Спасибо что поделились своими впечатлениями ❤️\",\"isMedia\":false},{\"label\":\"28 октября 2026, 12:23\",\"date\":\"2026-10-28\",\"weekday\":\"среда\",\"text\":\"Девочки подскажите, кто был на улице во что одевали малышей\",\"isMedia\":false},{\"label\":\"28 октября 2026, 12:47\",\"date\":\"2026-10-28\",\"weekday\":\"среда\",\"text\":\"Спасибо большое\",\"isMedia\":false},{\"label\":\"30 октября 2026, 16:55\",\"date\":\"2026-10-30\",\"weekday\":\"пятница\",\"text\":\"Девочки подскажите, как вы малышей на улице одевали\",\"isMedia\":false},{\"label\":\"30 октября 2026, 16:56\",\"date\":\"2026-10-30\",\"weekday\":\"пятница\",\"text\":\"Спасибо\",\"isMedia\":false}],\"rank\":64},{\"name\":\"Лина\",\"id\":\"35791776822\",\"key\":\"id:35791776822\",\"count\":26,\"first\":\"2025-12-27T17:26:19\",\"last\":\"2026-02-08T14:57:58\",\"firstLabel\":\"27 декабря 2025, 17:26\",\"lastLabel\":\"8 февраля 2026, 14:57\",\"lastText\":\"Поэтому я думаю , пару бодиков или чего-то другого 50 размера взять ничего страшного)\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"27 декабря 2025, 17:26\",\"date\":\"2025-12-27\",\"weekday\":\"суббота\",\"text\":\"Какая красота 🔥😍\",\"isMedia\":false},{\"label\":\"27 декабря 2025, 17:28\",\"date\":\"2025-12-27\",\"weekday\":\"суббота\",\"text\":\"Я решила немного подождать с фотосессией ))) хоть и живот уже приличный 😂\",\"isMedia\":false},{\"label\":\"27 декабря 2025, 17:30\",\"date\":\"2025-12-27\",\"weekday\":\"суббота\",\"text\":\"Вот тоже думаю , где то на январь -февраль записаться\",\"isMedia\":false},{\"label\":\"27 декабря 2025, 21:29\",\"date\":\"2025-12-27\",\"weekday\":\"суббота\",\"text\":\"Со снегом проблемка ооочень большая 😃\",\"isMedia\":false},{\"label\":\"28 декабря 2025, 14:03\",\"date\":\"2025-12-28\",\"weekday\":\"воскресенье\",\"text\":\"Да , недавно была на явке , сделала мини подарочки , приняли без всяких проблем )))\",\"isMedia\":false},{\"label\":\"28 декабря 2025, 14:05\",\"date\":\"2025-12-28\",\"weekday\":\"воскресенье\",\"text\":\"Ничего сверхъестественного, банально всё, врачу чай большую упаковку разных вкусов и коробку конфет , а медсестре коробку конфет и открыточки в дополнение\",\"isMedia\":false},{\"label\":\"28 декабря 2025, 15:16\",\"date\":\"2025-12-28\",\"weekday\":\"воскресенье\",\"text\":\"Как нежно😍\",\"isMedia\":false},{\"label\":\"30 декабря 2025, 07:17\",\"date\":\"2025-12-30\",\"weekday\":\"вторник\",\"text\":\"Скорейшего выздоровления и восстановления !\",\"isMedia\":false},{\"label\":\"5 января 2026, 14:42\",\"date\":\"2026-01-05\",\"weekday\":\"понедельник\",\"text\":\"Да , во время всей беременности надо пить и во время гв\",\"isMedia\":false},{\"label\":\"5 января 2026, 17:58\",\"date\":\"2026-01-05\",\"weekday\":\"понедельник\",\"text\":\"Меня на ты )))\",\"isMedia\":false},{\"label\":\"8 января 2026, 16:06\",\"date\":\"2026-01-08\",\"weekday\":\"четверг\",\"text\":\"У меня сын родился 53 см , даже 56 был большой(((\",\"isMedia\":false},{\"label\":\"8 января 2026, 16:08\",\"date\":\"2026-01-08\",\"weekday\":\"четверг\",\"text\":\"Это точно, ещё ж и шьют так ,в одном магазине берешь в притык , а в другом и тонет ребенок\",\"isMedia\":false},{\"label\":\"17 января 2026, 13:26\",\"date\":\"2026-01-17\",\"weekday\":\"суббота\",\"text\":\"Сильная сухость во рту , жажда ужасная 🥵 в туалет очень часто хожу, ну про вес не скажу , вроде как нормально , а врачи говорят много, аппетит сумасшедший\",\"isMedia\":false},{\"label\":\"17 января 2026, 13:27\",\"date\":\"2026-01-17\",\"weekday\":\"суббота\",\"text\":\"Не сажали на диету пока что\",\"isMedia\":false},{\"label\":\"17 января 2026, 13:28\",\"date\":\"2026-01-17\",\"weekday\":\"суббота\",\"text\":\"Хожу только сдаю анализы на глюкозу и записалась к эндокринологу , а там уже будут решать , что со мной делать\",\"isMedia\":false},{\"label\":\"17 января 2026, 13:28\",\"date\":\"2026-01-17\",\"weekday\":\"суббота\",\"text\":\"Не знаю , как я выдержу на диете 😁\",\"isMedia\":false},{\"label\":\"17 января 2026, 13:32\",\"date\":\"2026-01-17\",\"weekday\":\"суббота\",\"text\":\"Я вот на днях сдавала опять анализ на глюкозу , но не знаю результатов , предпоследний раз был на тощак 6,0 , я с 6 часов вечера сидела голодная 🙁\",\"isMedia\":false},{\"label\":\"17 января 2026, 13:36\",\"date\":\"2026-01-17\",\"weekday\":\"суббота\",\"text\":\"На следующей неделе пойду к эндокринологу и думаю тот меня быстро посадит\",\"isMedia\":false},{\"label\":\"18 января 2026, 21:34\",\"date\":\"2026-01-18\",\"weekday\":\"воскресенье\",\"text\":\"Я даже и не заметила! Фотки замечательные 🔥\",\"isMedia\":false},{\"label\":\"20 января 2026, 10:05\",\"date\":\"2026-01-20\",\"weekday\":\"вторник\",\"text\":\"Мы такой в аренду брали , очень классная штука , нам понравилось , но покупать уже не стали , решили просто продлять аренду\",\"isMedia\":false},{\"label\":\"23 января 2026, 19:29\",\"date\":\"2026-01-23\",\"weekday\":\"пятница\",\"text\":\"Мы лежали 5 дней , но 50 шт не хватило 😂😁\",\"isMedia\":false},{\"label\":\"23 января 2026, 20:04\",\"date\":\"2026-01-23\",\"weekday\":\"пятница\",\"text\":\"Наверно +- с 25 , обычно бессонница вот начинается на последних неделях , а я уже давно ею страдаю , посреди ночи проснусь и хоть убей не могу заснуть больше\",\"isMedia\":false},{\"label\":\"28 января 2026, 18:17\",\"date\":\"2026-01-28\",\"weekday\":\"среда\",\"text\":\"Только родным и очень близким друзьям рассказали , а в соц сети я такое не выкладываю , ни в первую беременность , ни в эту )))\",\"isMedia\":false},{\"label\":\"8 февраля 2026, 14:54\",\"date\":\"2026-02-08\",\"weekday\":\"воскресенье\",\"text\":\"Я в прошлый раз брала 56 , ребенок родился 53 см и 3290кг , но тонул в 56 , поэтому в этот раз на всякий случай возьму и 50 ( лишним не будет )\",\"isMedia\":false},{\"label\":\"8 февраля 2026, 14:56\",\"date\":\"2026-02-08\",\"weekday\":\"воскресенье\",\"text\":\"А ещё и в разных магазинах покупаешь и получается, что один 56 размер почти в притык , а с другого магазина ещё расти и расти до него 😂\",\"isMedia\":false},{\"label\":\"8 февраля 2026, 14:57\",\"date\":\"2026-02-08\",\"weekday\":\"воскресенье\",\"text\":\"Поэтому я думаю , пару бодиков или чего-то другого 50 размера взять ничего страшного)\",\"isMedia\":false}],\"rank\":65},{\"name\":\"Виктория Ткачева\",\"id\":\"836223176\",\"key\":\"id:836223176\",\"count\":25,\"first\":\"2026-06-14T22:27:33\",\"last\":\"2026-06-19T07:49:00\",\"firstLabel\":\"14 июня 2026, 22:27\",\"lastLabel\":\"19 июня 2026, 07:49\",\"lastText\":\"Мой ночью переворачивается уже второй раз и не на бок ,а лицом в кроватьа назад не может пока с живота вернуться,рановато как бы в 2,5 месяца.А так да со спины на бок и с бока на спину и сам голову ворочает уже во сне и…\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"14 июня 2026, 22:27\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Спасибо за приглашение❤️\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:42\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Сыночка назвали Марком,Маркушей,родился 26.03.2026 в 19:35)Живем за Минском(может кто знает за Малиновкой есть Озерцо,а за ним Городище,вот там),но на машине это минут 10 до Минска-Малиновки)\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:44\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Должна была,но я платно рожала,поэтому в РНПЦ МАТЬ И ДИТЯ\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:47\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Как я и ожидала)персонал отзывчивый приятный,по крайней мере со мной был) я читала много литературы и готовилась ,поэтому была готова) как раз читала нашего доктора Ченчака,Американских авторов)\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:47\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Прикольно)\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:48\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Сейчас по реже (раз 5 в день),а в вначале да,до 10 раз мог сходить,ну он у меня родился маловесный ,зато сейчас больше килограмма набирал за месяц ,в первый 1,4кг,а во второй 1,1\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:49\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Это хорошо,пускай растут карапузы в удовольствие)\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:51\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"На гв это нормальная история,я просто решила уточнить,может другое мнение у доктора было бы)у нас желтушка грудного молока,но вроде потиху проходит и вот в субботу записались пойдем билирубин сдадим еще,посмотрим что там\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:52\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Да,жкт хорошо работает,но нас мучали сильные колики все равно\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:53\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Нам ничего не писали,это не является противопоказанием,это естественная реакция организма,видимо от педиатра зависит\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:54\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Да,у меня еще вопросы были,но уже не стала тревожить)\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:54\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Мы все прививки по календарю ставили и даже маловесность нам все равно бцж поставили только бцж-м,там дозировка в два раза меньше,точнее нагрузка\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:55\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Только личико и то он просто как смугляш,а не желтый\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:58\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Это еще от гв зависит,какой состав молока и как ферментативная система малыша с ним справляется\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:58\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Нам в рнпц после рождения сразу группу крови определили малышу\",\"isMedia\":false},{\"label\":\"14 июня 2026, 22:59\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Да ,там много,но нас под лампу не ложили ,ничего такого\",\"isMedia\":false},{\"label\":\"14 июня 2026, 23:00\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Вроде всем\",\"isMedia\":false},{\"label\":\"14 июня 2026, 23:02\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Ну вообще странно,должны делать,особенно за такие деньги,как стоят платные в 6😂\",\"isMedia\":false},{\"label\":\"14 июня 2026, 23:02\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"В рнпц стоило что то около 300 р\",\"isMedia\":false},{\"label\":\"14 июня 2026, 23:03\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"И я одна в палате была одиночной\",\"isMedia\":false},{\"label\":\"14 июня 2026, 23:03\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Ну если будут какие то плановые анализы можно сразу просто за раз сдать,лучше знать группу и резус ребенка\",\"isMedia\":false},{\"label\":\"14 июня 2026, 23:05\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Это я знаю,ну вот у нас планово билирубин н,например,а он из вены\",\"isMedia\":false},{\"label\":\"14 июня 2026, 23:07\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Я тоже 5 дней лежала ,в рнпц после естественных 5 дней,после кс-7 ,если все норм\",\"isMedia\":false},{\"label\":\"14 июня 2026, 23:08\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Да,а у них так,но там полный пакет,и узи сердца и головы и брюшной полости в е на месте делают ,и невролог и неонатолог и педиатр в е сами в палату приходят и офтальмолог\",\"isMedia\":false},{\"label\":\"19 июня 2026, 07:49\",\"date\":\"2026-06-19\",\"weekday\":\"пятница\",\"text\":\"Мой ночью переворачивается уже второй раз и не на бок ,а лицом в кроватьа назад не может пока с живота вернуться,рановато как бы в 2,5 месяца.А так да со спины на бок и с бока на спину и сам голову ворочает уже во сне или когда под стойкой Монтесори лежит Уже надо за ними еще внимательнее следить\",\"isMedia\":false}],\"rank\":66},{\"name\":\"Алеся Горбатенко\",\"id\":\"36374217668\",\"key\":\"id:36374217668\",\"count\":24,\"first\":\"2026-10-13T14:28:58\",\"last\":\"2026-10-13T16:45:15\",\"firstLabel\":\"13 октября 2026, 14:28\",\"lastLabel\":\"13 октября 2026, 16:45\",\"lastText\":\"конечно покину, мне не актуально спасибо, что попытались обойти острые углы👍\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"13 октября 2026, 14:28\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"Мамочки, мы долго шли к этому дню 🤍 Помните ночи, когда малыш наконец уснул, а вы листаете форумы и пытаетесь понять, нормально ли то, что происходит? Десять вкладок, двадцать мнений, и ни одного спокойного ответа. Мы сами через это прошли. Поэтому собрали всё, что знаем о маме и ребёнке, в одно место, которое всегда…\",\"isMedia\":false},{\"label\":\"13 октября 2026, 14:28\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 14:28\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 14:28\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 14:28\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 14:28\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 14:28\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 14:28\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 14:28\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 14:28\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"без текста\",\"isMedia\":true},{\"label\":\"13 октября 2026, 14:50\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"Ульяна, девочки, не переживайте, кто давно с нами-знают меня лично! Я давно работаю в МамЭксперт❤️Это приложение-наш флагман и большая помощь родителям! МамЭкспер снова в строю, мы вернулись с новыми идеями, партнерами, экспертами, и, конечно же, теплыми встречами❤️\",\"isMedia\":false},{\"label\":\"13 октября 2026, 14:51\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"Девочки, я сотрудник МамЭксперт и я рада познакомиться со всеми вами, дорогие мамы! ❤️\",\"isMedia\":false},{\"label\":\"13 октября 2026, 14:56\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"Давайте немножко поясню: пока проект был на паузе, чаты создавала и добавляла девочек Дарья. Но, все же ,проект остается под руководством сотрудников и создателя этого проекта. Админов вы назначали сами среди своих)\",\"isMedia\":false},{\"label\":\"13 октября 2026, 15:05\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"https://www.instagram.com/p/DeZ5RA3kYPy/?img_index=1 девочки, эту же информацию мы публикуем и в инстаграме нашем и в шапке профиля так же есть ссылка на приложение❤️\",\"isMedia\":false},{\"label\":\"13 октября 2026, 15:13\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"@pleonast_3007 Дарья, большое спасибо за пояснения! Бдительность мам - это хорошо!\",\"isMedia\":false},{\"label\":\"13 октября 2026, 15:21\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"Дарья все шлет вам подтверждения) спасибо❤️❤️❤️\",\"isMedia\":false},{\"label\":\"13 октября 2026, 15:30\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"голосовое сообщение\",\"isMedia\":true},{\"label\":\"13 октября 2026, 15:36\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"Конечно это ваше пространство, где вы будете продолжать общаться, поддерживать друг друга и делиться опытом. Мы будем сообщать Вам сюда информацию, касающуюся проекта, мероприятий МЭ и т.д, только самое важнгое и нужнгое для вас❤️\",\"isMedia\":false},{\"label\":\"13 октября 2026, 16:04\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"голосовое сообщение\",\"isMedia\":true},{\"label\":\"13 октября 2026, 16:08\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"голосовое сообщение\",\"isMedia\":true},{\"label\":\"13 октября 2026, 16:13\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"опрос\",\"isMedia\":true},{\"label\":\"13 октября 2026, 16:36\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"все верно\",\"isMedia\":false},{\"label\":\"13 октября 2026, 16:40\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"все, девочки, удалила ссылку на новый чат, общайтесь, вас никто не потревожит больше! Только отношение хотелось бы видеть более уважительное, вроде все нормально объяснили, рассказали\",\"isMedia\":false},{\"label\":\"13 октября 2026, 16:45\",\"date\":\"2026-10-13\",\"weekday\":\"вторник\",\"text\":\"конечно покину, мне не актуально спасибо, что попытались обойти острые углы👍\",\"isMedia\":false}],\"rank\":67},{\"name\":\"Mary_lk\",\"id\":\"697428402\",\"key\":\"id:697428402\",\"count\":23,\"first\":\"2026-03-17T10:51:11\",\"last\":\"2026-06-21T00:38:57\",\"firstLabel\":\"17 марта 2026, 10:51\",\"lastLabel\":\"21 июня 2026, 00:38\",\"lastText\":\"Мы были на пляже, я первый раз наконец-то этим летом поплавала вдоволь. Муж с малышкой в теньке отдыхали на берегу под деревьями, вокруг видела несколько семей с колясками с малышами приблизительно как мы))\",\"lastIsMedia\":false,\"photos\":1,\"isBot\":false,\"history\":[{\"label\":\"17 марта 2026, 10:51\",\"date\":\"2026-03-17\",\"weekday\":\"вторник\",\"text\":\"Привет всем, у меня повышена была натощак при сдаче на глюкозу, теперь сижу на диете, выдали глюкометр. Измерять до конца беременности, сейчас у меня 33,5. Сначала переживала, потом привыкла, веду дневник, записываю Сахар натощак и через чар после еды, выровняла сахар, поэтому инсулин не назначат, но из-за ГСД назначи…\",\"isMedia\":false},{\"label\":\"17 марта 2026, 10:54\",\"date\":\"2026-03-17\",\"weekday\":\"вторник\",\"text\":\"Да, через час высокий был, через два норм, и теперь я беременный диабетик\",\"isMedia\":false},{\"label\":\"17 марта 2026, 10:59\",\"date\":\"2026-03-17\",\"weekday\":\"вторник\",\"text\":\"У меня мой врач посмотрел анализы и сказал, поздравляю 😂 Отправил в диабетический центр, там прошла консультацию с диетологом, подарили глюкометр, и да, нравится контролировать что все все ок, теперь понимаю от чего может повыситься и как правильно есть))))плюсов много нашла))\",\"isMedia\":false},{\"label\":\"18 марта 2026, 15:10\",\"date\":\"2026-03-18\",\"weekday\":\"среда\",\"text\":\"Держись, поначалу сложно, через неделю уже интуитивно будешь правильно питаться, это только ГСД и после родов все нормализуется. Только аж 6 раз колоть палец в день зачем? Ну раз так врач говорит, главное записывай все в дневничке и будешь контролировать\",\"isMedia\":false},{\"label\":\"18 марта 2026, 15:11\",\"date\":\"2026-03-18\",\"weekday\":\"среда\",\"text\":\"И обязательно перед сном хоть пару ложек творога или греческого йогурта сьедать, на тощак не будет скачка сахара\",\"isMedia\":false},{\"label\":\"18 марта 2026, 15:12\",\"date\":\"2026-03-18\",\"weekday\":\"среда\",\"text\":\"Вот вот, тоже не думала что меня этот Сахар коснется, даже плакала вначале🥹, потом успокоилась, так как есть плюсы) диета сбалансированая\",\"isMedia\":false},{\"label\":\"18 марта 2026, 15:13\",\"date\":\"2026-03-18\",\"weekday\":\"среда\",\"text\":\"Хм, я натощак, и дальше через час после приема пищи, 4 раза\",\"isMedia\":false},{\"label\":\"18 марта 2026, 15:23\",\"date\":\"2026-03-18\",\"weekday\":\"среда\",\"text\":\"У меня ещё ужасный насморк всю беременность, врач сказал что это ринит беременных, рожу - пройдет, но это ж мучение такое, безсонные ночи, помогают только спреи, которыми нельзя злоупотреблять🤧\",\"isMedia\":false},{\"label\":\"22 апреля 2026, 23:42\",\"date\":\"2026-04-22\",\"weekday\":\"среда\",\"text\":\"@yuliya_rusaya Поздравляю 🥳🎂🎉💐\",\"isMedia\":false},{\"label\":\"24 апреля 2026, 23:06\",\"date\":\"2026-04-24\",\"weekday\":\"пятница\",\"text\":\"Я ещё, 39,1 у меня 😄\",\"isMedia\":false},{\"label\":\"1 мая 2026, 18:34\",\"date\":\"2026-05-01\",\"weekday\":\"пятница\",\"text\":\"Всем привет, сегодня родила доченьку Викторию, вес 3170, рост 56 см, чуть позднее напишу о родах 😄🥰\",\"isMedia\":false},{\"label\":\"1 мая 2026, 18:40\",\"date\":\"2026-05-01\",\"weekday\":\"пятница\",\"text\":\"Сама была в шоке, чего такая длинная😁😁\",\"isMedia\":false},{\"label\":\"20 мая 2026, 15:40\",\"date\":\"2026-05-20\",\"weekday\":\"среда\",\"text\":\"Привет девочки, дочке три недели от рождения, мы на смешанном питании ГВ +смесь, два дня не какает, сегодня пошел третий день, не плачет, живот не твердый, газики отходят, делаем велосипедик, ношу столбиком, держа под животиком, вобщем все что советуют для вспомагания - нам не помогает, завтра прием у педиатра, но мне…\",\"isMedia\":false},{\"label\":\"24 мая 2026, 00:04\",\"date\":\"2026-05-24\",\"weekday\":\"воскресенье\",\"text\":\"Можно мне тоже добавить?)\",\"isMedia\":false},{\"label\":\"1 июня 2026, 20:28\",\"date\":\"2026-06-01\",\"weekday\":\"понедельник\",\"text\":\"Мы на смешанном питании, так вышло, моим не наедается, насиловать себя не стала и начала докармливать, муж помогает, готовит смесь и кормит. Сначала кормлю своим, потом по ребенку смотрю, если не наелась, а у меня уже дискомфорт - будто пустые, тогда делаем смесь. Да и на прогулку беру смесь в переносном подогревателе…\",\"isMedia\":false},{\"label\":\"1 июня 2026, 20:31\",\"date\":\"2026-06-01\",\"weekday\":\"понедельник\",\"text\":\"Ошибки исправила😂там был кринж\",\"isMedia\":false},{\"label\":\"7 июня 2026, 08:35\",\"date\":\"2026-06-07\",\"weekday\":\"воскресенье\",\"text\":\"Привет, у нас такое было один раз, ребенок три дня не какал, на 4 день на приеме у врача выдала кучу\",\"isMedia\":false},{\"label\":\"7 июня 2026, 08:37\",\"date\":\"2026-06-07\",\"weekday\":\"воскресенье\",\"text\":\"Тоже переживали сильно, все перепробовали что только можно и когда у врача стоим жалуемся что нам делать - она нормально потужилась, и врач посмотрел на нас как на слишком тревожных родителей)\",\"isMedia\":false},{\"label\":\"7 июня 2026, 22:38\",\"date\":\"2026-06-07\",\"weekday\":\"воскресенье\",\"text\":\"Всем привет, кто делал прививку от БЦЖ, как выглядит сейчас место и как чувствуют себя ваши малыши? У моей спустя 5 недель на месте укола образовался как прыщик и начал увеличиваться, читаю что это норм или звонить завтра к педиатру?\",\"isMedia\":false},{\"label\":\"17 июня 2026, 02:09\",\"date\":\"2026-06-17\",\"weekday\":\"среда\",\"text\":\"Девочки, всем привет! 🌺Меня зовут Марина, мне 41 год. Я из Киева, сейчас живу в Польше. ПДР у меня был на 30 апреля, но дочка решила родиться 1 мая, поэтому я всё-таки оказалась в вашем апрельском чате 😊 Сначала немного стеснялась писать, потому что вы в основном из Минска и можете встречаться вживую, а я далеко. Но…\",\"isMedia\":false},{\"label\":\"17 июня 2026, 10:50\",\"date\":\"2026-06-17\",\"weekday\":\"среда\",\"text\":\"У меня тоже трое детей, одни девчата😄\",\"isMedia\":false},{\"label\":\"21 июня 2026, 00:36\",\"date\":\"2026-06-21\",\"weekday\":\"воскресенье\",\"text\":\"У нас такой, тоже много функций, но мы только стерилизуем\",\"isMedia\":false},{\"label\":\"21 июня 2026, 00:38\",\"date\":\"2026-06-21\",\"weekday\":\"воскресенье\",\"text\":\"Мы были на пляже, я первый раз наконец-то этим летом поплавала вдоволь. Муж с малышкой в теньке отдыхали на берегу под деревьями, вокруг видела несколько семей с колясками с малышами приблизительно как мы))\",\"isMedia\":false}],\"rank\":68},{\"name\":\"Anastasiya\",\"id\":null,\"key\":\"name:Anastasiya\",\"count\":18,\"first\":\"2026-05-15T15:46:25\",\"last\":\"2026-07-25T16:46:01\",\"firstLabel\":\"15 мая 2026, 15:46\",\"lastLabel\":\"25 июля 2026, 16:46\",\"lastText\":\"Спасибо большое )\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"15 мая 2026, 15:46\",\"date\":\"2026-05-15\",\"weekday\":\"пятница\",\"text\":\"Я тоже в Лебяжем , буду рада компании на прогулках)\",\"isMedia\":false},{\"label\":\"14 июня 2026, 21:04\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Да, я с вами😍 вроде и писала здесь, но отключила видно уведомления и чат улетел😏 Рада была сегодня пообщаться вживую и всегда за оффлайн встречи)\",\"isMedia\":false},{\"label\":\"15 июня 2026, 13:06\",\"date\":\"2026-06-15\",\"weekday\":\"понедельник\",\"text\":\"Мне сказали , что можно в любой момент по письменному заявлению изменить номер желаемого сада, главное что уже стали на общую очередь\",\"isMedia\":false},{\"label\":\"15 июня 2026, 16:02\",\"date\":\"2026-06-15\",\"weekday\":\"понедельник\",\"text\":\"У нас вообще я думала интерн, такое ощущение, что она ребёнка даже на руки взять боится. Малышка на приеме немного скандал устроила, так они там с медсестрой глазами так хлопали, как будто впервые орущего ребёнка увидели😳\",\"isMedia\":false},{\"label\":\"16 июня 2026, 16:47\",\"date\":\"2026-06-16\",\"weekday\":\"вторник\",\"text\":\"Кайф, фото очень передают вашу атмосферу🔥😍\",\"isMedia\":false},{\"label\":\"16 июня 2026, 17:02\",\"date\":\"2026-06-16\",\"weekday\":\"вторник\",\"text\":\"Я ходила в сауна через 3 недели после родов, все отлично\",\"isMedia\":false},{\"label\":\"17 июня 2026, 00:10\",\"date\":\"2026-06-17\",\"weekday\":\"среда\",\"text\":\"Привет всем) Я Настя, мне 33. Мама троих , 2 сыночка Андрей и Олег ( 11 и 9 лет) и малышка Алина 1 месяц. 3 года назад мне очень захотелось что-то поменять в жизни и переехать в Минск. Переехала с Могилёва сначала с детьми, спустя годик и муж подтянулся. Сейчас активно обустраиваемся , знакомимся, и привыкаем к новому…\",\"isMedia\":false},{\"label\":\"17 июня 2026, 15:32\",\"date\":\"2026-06-17\",\"weekday\":\"среда\",\"text\":\"И у меня сегодня такая же жесть😳 утром нужно было ехать пособие оформлять, еле 60мл молока получилось оставить, за ночь всё опустошила малышка\",\"isMedia\":false},{\"label\":\"8 июля 2026, 13:25\",\"date\":\"2026-07-08\",\"weekday\":\"среда\",\"text\":\"Я час уже звоню и никак😏\",\"isMedia\":false},{\"label\":\"8 июля 2026, 13:36\",\"date\":\"2026-07-08\",\"weekday\":\"среда\",\"text\":\"С 301 раза дозвонилась на линию) вакцина есть ещё\",\"isMedia\":false},{\"label\":\"8 июля 2026, 21:41\",\"date\":\"2026-07-08\",\"weekday\":\"среда\",\"text\":\"Нам невролог сказала, что это фиолетовый плач и до 4ех месяцев все пройдет\",\"isMedia\":false},{\"label\":\"8 июля 2026, 21:42\",\"date\":\"2026-07-08\",\"weekday\":\"среда\",\"text\":\"У нас такая же история вечером🤦‍♀️\",\"isMedia\":false},{\"label\":\"8 июля 2026, 21:45\",\"date\":\"2026-07-08\",\"weekday\":\"среда\",\"text\":\"В ванну запускаю, а потом кормлю и спать, но приходиться вместе с ней тогда ложиться. Сегодня сбились с графика, теперь муж носит на руках, а она орет как и твоя🤦‍♀️\",\"isMedia\":false},{\"label\":\"25 июля 2026, 16:21\",\"date\":\"2026-07-25\",\"weekday\":\"суббота\",\"text\":\"Девочки, всем привет. Думаю все уже видели, что горят склады вб. У нас уже сгорела часть изделий, но так же есть ещё товары и на других складах. У кого есть старшие детки, может кому-то нужна верхняя одежда, цены сейчас поставили кратно ниже себестоимости, что бы максимально продать и была возможность сохранить наше п…\",\"isMedia\":false},{\"label\":\"25 июля 2026, 16:23\",\"date\":\"2026-07-25\",\"weekday\":\"суббота\",\"text\":\"Если есть возможность репостить в другие группы, буду очень благодарна🙏 Потому что шансов на то, что не ликвидируют остальные склады очень мало\",\"isMedia\":false},{\"label\":\"25 июля 2026, 16:24\",\"date\":\"2026-07-25\",\"weekday\":\"суббота\",\"text\":\"У нас пока на 15к, и я искренне ждала что это пару складов и все, никуда не писала, никого не просила ни о чем, а сейчас понимаю что зря и надеяться не на что, к сожалению\",\"isMedia\":false},{\"label\":\"25 июля 2026, 16:45\",\"date\":\"2026-07-25\",\"weekday\":\"суббота\",\"text\":\"Первая для мальчика, вторая для девочек она более удлинненная. Чтобы попу больше прикрывала\",\"isMedia\":false},{\"label\":\"25 июля 2026, 16:46\",\"date\":\"2026-07-25\",\"weekday\":\"суббота\",\"text\":\"Спасибо большое )\",\"isMedia\":false}],\"rank\":69},{\"name\":\"Lily Roi\",\"id\":null,\"key\":\"name:Lily Roi\",\"count\":18,\"first\":\"2026-02-16T14:16:31\",\"last\":\"2026-12-14T01:18:04\",\"firstLabel\":\"16 февраля 2026, 14:16\",\"lastLabel\":\"14 декабря 2026, 01:18\",\"lastText\":\"Привет! Не знаю, может уже скидывал кто в чат. Бот пишет, когда в Минске к врачу освобождается запись (кто-то отменил приём). Бесплатно, ничего не просит. https://t.me/free_okoshki_bot\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"16 февраля 2026, 14:16\",\"date\":\"2026-02-16\",\"weekday\":\"понедельник\",\"text\":\"Всем привет! Может кто-то обращался к терапевту в частный медцентр по поводу орви и подобного во время беременности? К кому можно записаться в Минске? Желательно в мц, где и больничный имеют право открыть\",\"isMedia\":false},{\"label\":\"30 марта 2026, 00:11\",\"date\":\"2026-03-30\",\"weekday\":\"понедельник\",\"text\":\"Девушки, кто записывался в 6 роддоме VIP отделении, вы звонили по номеру (17) 377 09 37 или 8 029 394 67 94? Завтра буду пытаться записаться, что-то стала переживать по поводу номера\",\"isMedia\":false},{\"label\":\"30 марта 2026, 02:32\",\"date\":\"2026-03-30\",\"weekday\":\"понедельник\",\"text\":\"Спасибо ❤️\",\"isMedia\":false},{\"label\":\"28 апреля 2026, 08:48\",\"date\":\"2026-04-28\",\"weekday\":\"вторник\",\"text\":\"Привет! Может кто-то продает конакион?\",\"isMedia\":false},{\"label\":\"28 апреля 2026, 16:54\",\"date\":\"2026-04-28\",\"weekday\":\"вторник\",\"text\":\"А ноги вообще не чувствуются? Или хоть чуть-чуть сохраняется чувствительность?\",\"isMedia\":false},{\"label\":\"28 апреля 2026, 17:15\",\"date\":\"2026-04-28\",\"weekday\":\"вторник\",\"text\":\"Девочки, поделитесь, пожалуйста, отзывам использования ванночек для малышей. Что лучше взять, а что точно не стоит?\",\"isMedia\":false},{\"label\":\"29 апреля 2026, 15:34\",\"date\":\"2026-04-29\",\"weekday\":\"среда\",\"text\":\"Спасибо за отзыв! 🙏\",\"isMedia\":false},{\"label\":\"11 мая 2026, 17:07\",\"date\":\"2026-05-11\",\"weekday\":\"понедельник\",\"text\":\"Девчонки, привет! Кто пользовался прокладками послеродовыми или урологическими. Посоветуйте, пожалуйста, что вам понравилось или что не стоит брать. ☺️\",\"isMedia\":false},{\"label\":\"11 мая 2026, 21:38\",\"date\":\"2026-05-11\",\"weekday\":\"понедельник\",\"text\":\"Подклады в 6 в свободном доступе? Они одноразовые или их стерилизуют? 🙂\",\"isMedia\":false},{\"label\":\"18 мая 2026, 14:30\",\"date\":\"2026-05-18\",\"weekday\":\"понедельник\",\"text\":\"Девчонки, привет! Может кто-то использовал гель Дианатал во время родов? Был эффект?\",\"isMedia\":false},{\"label\":\"10 июня 2026, 22:35\",\"date\":\"2026-06-10\",\"weekday\":\"среда\",\"text\":\"Девчонки, привет! У кого у деток глазки слезятся/гноятся/дакриоцистит, посоветуйте офтальмолога в Минске, кто вам понравился? Тобрекс не помогает.\",\"isMedia\":false},{\"label\":\"10 июня 2026, 22:55\",\"date\":\"2026-06-10\",\"weekday\":\"среда\",\"text\":\"Спасибо! Вас удалось справится с проблемой?\",\"isMedia\":false},{\"label\":\"13 июня 2026, 21:42\",\"date\":\"2026-06-13\",\"weekday\":\"суббота\",\"text\":\"Девчонки, привет! Может у кого-то из зарегистрированных не получается пойти на Ченчака? И может уступить свое место? Или думаю, брать штурмом - просто прийти, может пропустят ☺️\",\"isMedia\":false},{\"label\":\"14 июня 2026, 12:23\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Иду!!\",\"isMedia\":false},{\"label\":\"14 июня 2026, 12:23\",\"date\":\"2026-06-14\",\"weekday\":\"воскресенье\",\"text\":\"Забираю\",\"isMedia\":false},{\"label\":\"9 ноября 2026, 10:20\",\"date\":\"2026-11-09\",\"weekday\":\"понедельник\",\"text\":\"Привет! У нас такой, но мне не нравится наклейка. Там в наборе 2 вида - более слабая и более сильная. Слабая отклеивается, я переживаю, что ребенок засунит в рот эту шайбу. А сильную потом не отодрать, может дней 5 висеть, потом раздражение на коже и краснота остается на несколько дней. Плюс в измерениях есть погрешно…\",\"isMedia\":false},{\"label\":\"9 ноября 2026, 11:12\",\"date\":\"2026-11-09\",\"weekday\":\"понедельник\",\"text\":\"Не за что)\",\"isMedia\":false},{\"label\":\"14 декабря 2026, 01:18\",\"date\":\"2026-12-14\",\"weekday\":\"понедельник\",\"text\":\"Привет! Не знаю, может уже скидывал кто в чат. Бот пишет, когда в Минске к врачу освобождается запись (кто-то отменил приём). Бесплатно, ничего не просит. https://t.me/free_okoshki_bot\",\"isMedia\":false}],\"rank\":70},{\"name\":\"Удалённый аккаунт\",\"id\":null,\"key\":\"name:Удалённый аккаунт\",\"count\":14,\"first\":\"2026-01-22T20:08:56\",\"last\":\"2026-04-22T14:30:28\",\"firstLabel\":\"22 января 2026, 20:08\",\"lastLabel\":\"22 апреля 2026, 14:30\",\"lastText\":\"Девочки привет. Кто рожал в Минске в 6 роддоме? Какую смесь дают новорожденным?\",\"lastIsMedia\":false,\"photos\":2,\"isBot\":false,\"history\":[{\"label\":\"22 января 2026, 20:08\",\"date\":\"2026-01-22\",\"weekday\":\"четверг\",\"text\":\"Девочки а подскажите, если я больше не хочу гв, как мне сразу избавится от молока. В этот раз хочу сразу на смесь. И чтоб нигде ничего не текло 🫣\",\"isMedia\":false},{\"label\":\"22 января 2026, 20:11\",\"date\":\"2026-01-22\",\"weekday\":\"четверг\",\"text\":\"Но их вроде сразу после родов нельзя же\",\"isMedia\":false},{\"label\":\"22 января 2026, 20:12\",\"date\":\"2026-01-22\",\"weekday\":\"четверг\",\"text\":\"Они по рецепту насколько я знаю\",\"isMedia\":false},{\"label\":\"23 января 2026, 00:47\",\"date\":\"2026-01-23\",\"weekday\":\"пятница\",\"text\":\"Я с первым так же хотела, очень переживала чтоб хватало, чтоб приходило, но как столкнулась с постоянным сцеживанием, нехваткой времени и дома 24/7 только цедится и все, то уже не хочу. Тем более с двоими малышами кормление будет трудно для меня. Поэтому лучше решила так\",\"isMedia\":false},{\"label\":\"23 января 2026, 16:41\",\"date\":\"2026-01-23\",\"weekday\":\"пятница\",\"text\":\"Девочки, видела вышел новый закон молодым мамам кто рожает с февраля 26 года доп. Деньги.но написано только про Минск. А кто знает, вот я с малышами прописана в Аг. Ратомка. Это уже я не подхожу или все же Минск?\",\"isMedia\":false},{\"label\":\"23 января 2026, 17:05\",\"date\":\"2026-01-23\",\"weekday\":\"пятница\",\"text\":\"Одно окно думаю\",\"isMedia\":false},{\"label\":\"23 января 2026, 17:05\",\"date\":\"2026-01-23\",\"weekday\":\"пятница\",\"text\":\"С пакетом документов\",\"isMedia\":false},{\"label\":\"14 февраля 2026, 00:29\",\"date\":\"2026-02-14\",\"weekday\":\"суббота\",\"text\":\"Очень даже удобно) Кормила первого пол года. И пользовалась такими. И спала в нем, меняла только подкладки эти для груди а то промокало\",\"isMedia\":false},{\"label\":\"14 февраля 2026, 00:31\",\"date\":\"2026-02-14\",\"weekday\":\"суббота\",\"text\":\"Такое заказывала и очень довольна была во время кормлений и ночью во время сна очень удобные топы\",\"isMedia\":false},{\"label\":\"18 февраля 2026, 16:42\",\"date\":\"2026-02-18\",\"weekday\":\"среда\",\"text\":\"Девочки. Всем привет. Такой вопрос. Кто подававался на социально адресную помощь. Которая выплата раз в год именно. Кому то одабривали и сколько выплаты. есть ли смысл собирать документы 😶‍🌫️\",\"isMedia\":false},{\"label\":\"21 февраля 2026, 14:07\",\"date\":\"2026-02-21\",\"weekday\":\"суббота\",\"text\":\"Всем привет девочки. А где можно Ознакомится с списком льготных лекарств до 3х лет\",\"isMedia\":false},{\"label\":\"26 марта 2026, 22:59\",\"date\":\"2026-03-26\",\"weekday\":\"четверг\",\"text\":\"Всем привет. Подскажите пожалуйста, вербное воскресенье у католиков оформление верб отличается? Говорят, что католики не украшают вербы цветами, а просто красной ниткой перевязывают или это миф?\",\"isMedia\":false},{\"label\":\"31 марта 2026, 00:12\",\"date\":\"2026-03-31\",\"weekday\":\"вторник\",\"text\":\"Девочки всем привет . Кто хочет 💅 восстанавливаю свою деятельность. Цены не высокие; делаю аккуратно. Обращайтесь ) с выездом на дом Минск\",\"isMedia\":false},{\"label\":\"22 апреля 2026, 14:30\",\"date\":\"2026-04-22\",\"weekday\":\"среда\",\"text\":\"Девочки привет. Кто рожал в Минске в 6 роддоме? Какую смесь дают новорожденным?\",\"isMedia\":false}],\"rank\":71},{\"name\":\"Antonina Kuleshova\",\"id\":\"688893707\",\"key\":\"id:688893707\",\"count\":12,\"first\":\"2026-03-17T22:06:36\",\"last\":\"2026-06-17T14:04:04\",\"firstLabel\":\"17 марта 2026, 22:06\",\"lastLabel\":\"17 июня 2026, 14:04\",\"lastText\":\"У всех по-разному. Мне сказали, что будет приходить 25 числа (зп у нас 3)\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"17 марта 2026, 22:06\",\"date\":\"2026-03-17\",\"weekday\":\"вторник\",\"text\":\"Девочки, добрый вечер! Есть ли здесь те, кто будет рожать в 1 роддоме платно, кто был на консультации и заключил уже договор? Просто столкнулась с такой ситуацией: (я на 36 неделе) звонила, чтобы записать на консультацию и заключения договора, а мне ответили, что ничего не могут предложить, только если в апреле 🤷‍♀️…\",\"isMedia\":false},{\"label\":\"17 марта 2026, 22:11\",\"date\":\"2026-03-17\",\"weekday\":\"вторник\",\"text\":\"Спасибо) Ну я вот уже подумала, что попробую ещё раз завтра набрать 😁 мало ли, наткнусь на другого специалиста\",\"isMedia\":false},{\"label\":\"17 марта 2026, 22:17\",\"date\":\"2026-03-17\",\"weekday\":\"вторник\",\"text\":\"Мне Малафеева посоветовали, хотелось бы к нему. Но как я поняла уже - хотя бы просто попасть на консультацию))\",\"isMedia\":false},{\"label\":\"17 марта 2026, 22:21\",\"date\":\"2026-03-17\",\"weekday\":\"вторник\",\"text\":\"Ох, не думала, что так сложно будет 😅 Спасибо вам 🫶🏻\",\"isMedia\":false},{\"label\":\"17 марта 2026, 22:22\",\"date\":\"2026-03-17\",\"weekday\":\"вторник\",\"text\":\"Ну и момент, что все специалисты рекомендуют звонить и встречаться на 36-37 неделе, а по факту уже мест нет))\",\"isMedia\":false},{\"label\":\"17 марта 2026, 22:26\",\"date\":\"2026-03-17\",\"weekday\":\"вторник\",\"text\":\"видимо, тут уже как повезет 🤷🏼‍♀️\",\"isMedia\":false},{\"label\":\"17 марта 2026, 22:26\",\"date\":\"2026-03-17\",\"weekday\":\"вторник\",\"text\":\"Это лучше у него лично спрашивать))\",\"isMedia\":false},{\"label\":\"5 мая 2026, 13:03\",\"date\":\"2026-05-05\",\"weekday\":\"вторник\",\"text\":\"Добрый день! Родила 18.04, назвали Леонид) 2870 , 48 см Конечно, планирую находиться в чате)) не всегда успеваю читать все, но очень много нужной информации нахожу) Спасибо, что делитесь опытом 🙏🏻\",\"isMedia\":false},{\"label\":\"17 июня 2026, 12:49\",\"date\":\"2026-06-17\",\"weekday\":\"среда\",\"text\":\"Девушки, привет) Меня зовут Тоня, мне 29 лет, моему сыну Леониду завтра 2 месяца и он у нас первенец. Я не сильно активничаю в чате, мне не чем поделиться, в плане опыта, а если что-то спросить - вы тему эту уже раскрыли 🙂 Мне остается только прочитать и проанализировать. В общем о себе. Являюсь профессиональным спор…\",\"isMedia\":false},{\"label\":\"17 июня 2026, 12:54\",\"date\":\"2026-06-17\",\"weekday\":\"среда\",\"text\":\"Тут совет один: довериться себе, своему организму и главное не бояться физической нагрузки. Наш организм ко всему адаптируется, а после скажет большое спасибо)\",\"isMedia\":false},{\"label\":\"17 июня 2026, 14:02\",\"date\":\"2026-06-17\",\"weekday\":\"среда\",\"text\":\"Если по боксу, то в зале Бронкс, на проспекте Пушкина. А если прийти в форму, подкачаться, восстановиться (любые цели) в тренажерном зале на Востоке Нац. библиотеке)\",\"isMedia\":false},{\"label\":\"17 июня 2026, 14:04\",\"date\":\"2026-06-17\",\"weekday\":\"среда\",\"text\":\"У всех по-разному. Мне сказали, что будет приходить 25 числа (зп у нас 3)\",\"isMedia\":false}],\"rank\":72},{\"name\":\"Natalie Zharskaya\",\"id\":\"493375430\",\"key\":\"id:493375430\",\"count\":8,\"first\":\"2026-04-10T09:09:00\",\"last\":\"2026-04-21T17:11:19\",\"firstLabel\":\"10 апреля 2026, 09:09\",\"lastLabel\":\"21 апреля 2026, 17:11\",\"lastText\":\"Поздравляю! 🌸 Какая замечательная история родов, очень воодушевляет!\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"10 апреля 2026, 09:09\",\"date\":\"2026-04-10\",\"weekday\":\"пятница\",\"text\":\"Девчонки, всем привет! Меня зовут Наташа, живу в Минске, мне 30. У меня уже есть две доченьки: Вера 4,5 года и Надежда 1,8 года, месяц назад узнали, что третья у нас будет тоже девочка)) Хотела узнать пол малыша когда рожу, но не выдержала. Срок уже 39 недель, и чем ближе к родам, тем страшнее.. хоть уже и опытная вро…\",\"isMedia\":false},{\"label\":\"10 апреля 2026, 09:09\",\"date\":\"2026-04-10\",\"weekday\":\"пятница\",\"text\":\"Стеснялась писать в чат, но сообщение Кати было знаком)\",\"isMedia\":false},{\"label\":\"10 апреля 2026, 09:19\",\"date\":\"2026-04-10\",\"weekday\":\"пятница\",\"text\":\"У нас как будто уже и нет выбора)) но мы еще думаем) Пока что между Любавой и Мирой (созвучно будет с фамилией мужа и отчеством)\",\"isMedia\":false},{\"label\":\"16 апреля 2026, 11:05\",\"date\":\"2026-04-16\",\"weekday\":\"четверг\",\"text\":\"Поздравляю! 🥳\",\"isMedia\":false},{\"label\":\"18 апреля 2026, 08:16\",\"date\":\"2026-04-18\",\"weekday\":\"суббота\",\"text\":\"Поздравляю с рождением малышки!!!🌸\",\"isMedia\":false},{\"label\":\"18 апреля 2026, 19:07\",\"date\":\"2026-04-18\",\"weekday\":\"суббота\",\"text\":\"Поздравляю 🥳 Крепкого Вам здоровья и быстрого восстановления!\",\"isMedia\":false},{\"label\":\"20 апреля 2026, 21:20\",\"date\":\"2026-04-20\",\"weekday\":\"понедельник\",\"text\":\"Супер! Поздравляю 🥳 Видимо какой-то из народных методов все таки помог :)\",\"isMedia\":false},{\"label\":\"21 апреля 2026, 17:11\",\"date\":\"2026-04-21\",\"weekday\":\"вторник\",\"text\":\"Поздравляю! 🌸 Какая замечательная история родов, очень воодушевляет!\",\"isMedia\":false}],\"rank\":73},{\"name\":\"Наталья\",\"id\":\"449012512\",\"key\":\"id:449012512\",\"count\":7,\"first\":\"2026-02-15T12:51:19\",\"last\":\"2026-05-06T11:29:57\",\"firstLabel\":\"15 февраля 2026, 12:51\",\"lastLabel\":\"6 мая 2026, 11:29\",\"lastText\":\"Я еще в ожидании🐥\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"15 февраля 2026, 12:51\",\"date\":\"2026-02-15\",\"weekday\":\"воскресенье\",\"text\":\"всем привет! а кто-нибудь находил график мойки 6 роддома минска или в целом роддомов минска? хочу убедиться, что на май не закроется 6 роддом на мойку\",\"isMedia\":false},{\"label\":\"15 февраля 2026, 13:06\",\"date\":\"2026-02-15\",\"weekday\":\"воскресенье\",\"text\":\"огонь, спасибо!\",\"isMedia\":false},{\"label\":\"21 февраля 2026, 14:21\",\"date\":\"2026-02-21\",\"weekday\":\"суббота\",\"text\":\"привет! я в таких случаях иду обсудить с чатом gpt, он там еще задает уточняющие вопросы и можно получше определить, что это может быть, я так симфизит сперва с ним обсудила, потом подтвердила у врача и получила лечение уже от нее)\",\"isMedia\":false},{\"label\":\"26 февраля 2026, 12:43\",\"date\":\"2026-02-26\",\"weekday\":\"четверг\",\"text\":\"я узнавала, выбрать врача на роды можно только в 1 и 6 роддомах\",\"isMedia\":false},{\"label\":\"4 марта 2026, 22:55\",\"date\":\"2026-03-04\",\"weekday\":\"среда\",\"text\":\"Я веду для близких друзей https://www.instagram.com/danilevich.natasha?igsh=YTRjOTZjc2VrZWs0 (после добавления в БД открывается доступ в хайлайтсу про беременность)\",\"isMedia\":false},{\"label\":\"4 марта 2026, 22:56\",\"date\":\"2026-03-04\",\"weekday\":\"среда\",\"text\":\"Пока еще держусь за основную рабочую идентичность, на фрилансе надо поддерживать основную линию 😁 Но чувствую, что могу потом уйти полностью в лайфстайл и материнство\",\"isMedia\":false},{\"label\":\"6 мая 2026, 11:29\",\"date\":\"2026-05-06\",\"weekday\":\"среда\",\"text\":\"Я еще в ожидании🐥\",\"isMedia\":false}],\"rank\":74},{\"name\":\"Алина🌸\",\"id\":\"1279716760\",\"key\":\"id:1279716760\",\"count\":5,\"first\":\"2026-12-13T23:23:14\",\"last\":\"2026-12-13T23:39:57\",\"firstLabel\":\"13 декабря 2026, 23:23\",\"lastLabel\":\"13 декабря 2026, 23:39\",\"lastText\":\"Близко)\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"13 декабря 2026, 23:23\",\"date\":\"2026-12-13\",\"weekday\":\"воскресенье\",\"text\":\"Все добрый вечер, приятно присоединиться к вам Меня зовут Алина, мамой стала в первые 08.05.2026 Прекрасного и вредного сына Зовут Макар\",\"isMedia\":false},{\"label\":\"13 декабря 2026, 23:35\",\"date\":\"2026-12-13\",\"weekday\":\"воскресенье\",\"text\":\"Малиновка\",\"isMedia\":false},{\"label\":\"13 декабря 2026, 23:39\",\"date\":\"2026-12-13\",\"weekday\":\"воскресенье\",\"text\":\"Некрашевича)\",\"isMedia\":false},{\"label\":\"13 декабря 2026, 23:39\",\"date\":\"2026-12-13\",\"weekday\":\"воскресенье\",\"text\":\"Отлично\",\"isMedia\":false},{\"label\":\"13 декабря 2026, 23:39\",\"date\":\"2026-12-13\",\"weekday\":\"воскресенье\",\"text\":\"Близко)\",\"isMedia\":false}],\"rank\":75},{\"name\":\"лисичка\",\"id\":\"1349009851\",\"key\":\"id:1349009851\",\"count\":4,\"first\":\"2025-12-27T12:13:25\",\"last\":\"2026-02-04T20:22:09\",\"firstLabel\":\"27 декабря 2025, 12:13\",\"lastLabel\":\"4 февраля 2026, 20:22\",\"lastText\":\"10 дней только фсзн может ответ давать на ваш среднедневной заработок, без ответа Фонда компания вам не перечислит\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"27 декабря 2025, 12:13\",\"date\":\"2025-12-27\",\"weekday\":\"суббота\",\"text\":\"Всем привет! Меня зовут Ирина, мне 41 год, первая беременность, срок 27,4, живу в районе Новинки -Северный берег. 👋\",\"isMedia\":false},{\"label\":\"4 февраля 2026, 19:14\",\"date\":\"2026-02-04\",\"weekday\":\"среда\",\"text\":\"Нет такого закона)Выплата больничного производится в ближайший день заработной платы.\",\"isMedia\":false},{\"label\":\"4 февраля 2026, 20:20\",\"date\":\"2026-02-04\",\"weekday\":\"среда\",\"text\":\"Вы совершенно не правы)\",\"isMedia\":false},{\"label\":\"4 февраля 2026, 20:22\",\"date\":\"2026-02-04\",\"weekday\":\"среда\",\"text\":\"10 дней только фсзн может ответ давать на ваш среднедневной заработок, без ответа Фонда компания вам не перечислит\",\"isMedia\":false}],\"rank\":76},{\"name\":\"юлия М\",\"id\":null,\"key\":\"name:юлия М\",\"count\":4,\"first\":\"2026-06-16T10:54:04\",\"last\":\"2026-06-18T17:41:03\",\"firstLabel\":\"16 июня 2026, 10:54\",\"lastLabel\":\"18 июня 2026, 17:41\",\"lastText\":\"Девушки, а какие коврики брали для малышариков?\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"16 июня 2026, 10:54\",\"date\":\"2026-06-16\",\"weekday\":\"вторник\",\"text\":\"Девушки , добрый день ! Меня зовут Юля , у меня старший сын Влад 7лет и вторая дочка Варвара , апрельская малышка , мы из Минска , буду Рада знакомству и общению!\",\"isMedia\":false},{\"label\":\"18 июня 2026, 17:24\",\"date\":\"2026-06-18\",\"weekday\":\"четверг\",\"text\":\"Мы делали в прошлый вторник инфанрикс и превенар, реакции никакой не было , без темпы и ноги вроде не были болезненными\",\"isMedia\":false},{\"label\":\"18 июня 2026, 17:26\",\"date\":\"2026-06-18\",\"weekday\":\"четверг\",\"text\":\"Лучше 20, там больше штаммов , но по графику сейчас ставят бесплатно 13, 20 платно . Я затупила , заранее в поликлинике не заказала , хотела 20 сделать , с педиатром посоветовалась , решили в год 20 доставить\",\"isMedia\":false},{\"label\":\"18 июня 2026, 17:41\",\"date\":\"2026-06-18\",\"weekday\":\"четверг\",\"text\":\"Девушки, а какие коврики брали для малышариков?\",\"isMedia\":false}],\"rank\":77},{\"name\":\"Наталья ..\",\"id\":null,\"key\":\"name:Наталья ..\",\"count\":3,\"first\":\"2026-05-05T13:36:54\",\"last\":\"2026-05-05T13:39:27\",\"firstLabel\":\"5 мая 2026, 13:36\",\"lastLabel\":\"5 мая 2026, 13:39\",\"lastText\":\"С перепадами такими резкими температуры очень сложно(((\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"5 мая 2026, 13:36\",\"date\":\"2026-05-05\",\"weekday\":\"вторник\",\"text\":\"Не боитесь, что продувает люльку? Или вы только впереди открыли сетку?\",\"isMedia\":false},{\"label\":\"5 мая 2026, 13:39\",\"date\":\"2026-05-05\",\"weekday\":\"вторник\",\"text\":\"Я просто как-то на проветривание окно рядом оставила, хоть и за плотной шторой, но мне показалось, что малышка подкашливать стала(((\",\"isMedia\":false},{\"label\":\"5 мая 2026, 13:39\",\"date\":\"2026-05-05\",\"weekday\":\"вторник\",\"text\":\"С перепадами такими резкими температуры очень сложно(((\",\"isMedia\":false}],\"rank\":78},{\"name\":\"𝑪𝒊𝒏𝒏𝒂𝒎𝒐𝒏𝓴𝒂\",\"id\":null,\"key\":\"name:𝑪𝒊𝒏𝒏𝒂𝒎𝒐𝒏𝓴𝒂\",\"count\":3,\"first\":\"2026-12-04T16:34:14\",\"last\":\"2026-12-10T12:12:01\",\"firstLabel\":\"4 декабря 2026, 16:34\",\"lastLabel\":\"10 декабря 2026, 12:12\",\"lastText\":\"Вводили ее Уле в прикорм, аллергии не было?)\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"4 декабря 2026, 16:34\",\"date\":\"2026-12-04\",\"weekday\":\"пятница\",\"text\":\"Красотки, подскажите пожалуйста кто какой смесью кормит?) Мы на ГВ, я наслушалась от подружек, что на смеси детки всю ночь спят и не просыпаются, вот планирую днем ГВ, а на ночь смесь дать (может хоть посплю как человек)🙈🙈\",\"isMedia\":false},{\"label\":\"4 декабря 2026, 17:07\",\"date\":\"2026-12-04\",\"weekday\":\"пятница\",\"text\":\"Чисто один раз на ночь давали смесь, а потом до утра ГВ?)\",\"isMedia\":false},{\"label\":\"10 декабря 2026, 12:12\",\"date\":\"2026-12-10\",\"weekday\":\"четверг\",\"text\":\"Вводили ее Уле в прикорм, аллергии не было?)\",\"isMedia\":false}],\"rank\":79},{\"name\":\"Марина\",\"id\":\"35542476682\",\"key\":\"id:35542476682\",\"count\":2,\"first\":\"2026-04-01T11:53:27\",\"last\":\"2026-04-01T12:07:52\",\"firstLabel\":\"1 апреля 2026, 11:53\",\"lastLabel\":\"1 апреля 2026, 12:07\",\"lastText\":\"Ребёнок был здоров?\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"1 апреля 2026, 11:53\",\"date\":\"2026-04-01\",\"weekday\":\"среда\",\"text\":\"Добрый день! Может кто-то сталкивался с таким. Срок почти 40 недель, на узи выявили небольшое многоводие, раньше не было ничего такого. Все анализы в норме. Гестационного диабета нет. Назначают антибиотик для профилактики (в случае наличия скрытых инфекций) и предлагают стимулировать роды. Если у кого-то было так, под…\",\"isMedia\":false},{\"label\":\"1 апреля 2026, 12:07\",\"date\":\"2026-04-01\",\"weekday\":\"среда\",\"text\":\"Ребёнок был здоров?\",\"isMedia\":false}],\"rank\":80},{\"name\":\"Yana\",\"id\":null,\"key\":\"name:Yana\",\"count\":2,\"first\":\"2026-08-08T20:42:44\",\"last\":\"2026-08-08T21:11:12\",\"firstLabel\":\"8 августа 2026, 20:42\",\"lastLabel\":\"8 августа 2026, 21:11\",\"lastText\":\"Да, живем в Сухарево)\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"8 августа 2026, 20:42\",\"date\":\"2026-08-08\",\"weekday\":\"суббота\",\"text\":\"Всем привет! Я недавно добавилась) Мне зовут Яна, сын Макар 12.04)\",\"isMedia\":false},{\"label\":\"8 августа 2026, 21:11\",\"date\":\"2026-08-08\",\"weekday\":\"суббота\",\"text\":\"Да, живем в Сухарево)\",\"isMedia\":false}],\"rank\":81},{\"name\":\"Диана Весна\",\"id\":\"747947970\",\"key\":\"id:747947970\",\"count\":1,\"first\":\"2026-09-16T03:31:13\",\"last\":\"2026-09-16T03:31:13\",\"firstLabel\":\"16 сентября 2026, 03:31\",\"lastLabel\":\"16 сентября 2026, 03:31\",\"lastText\":\"Девочки привет Кто начал прикорм уже? Пупсику почти 5 месяцев Обычно только утром пробуем что-то новое и все Дальше смесь весь день Можно ли уже увеличивать прикорм, в обед давать подъесть ? И еще, купаете малышей на жи…\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"16 сентября 2026, 03:31\",\"date\":\"2026-09-16\",\"weekday\":\"среда\",\"text\":\"Девочки привет Кто начал прикорм уже? Пупсику почти 5 месяцев Обычно только утром пробуем что-то новое и все Дальше смесь весь день Можно ли уже увеличивать прикорм, в обед давать подъесть ? И еще, купаете малышей на животе? Что ни покупала, на животе лежит, потом голову опускает конечно вода попадает немного в нос И…\",\"isMedia\":false}],\"rank\":82},{\"name\":\"Светлана Орловская\",\"id\":\"363169173\",\"key\":\"id:363169173\",\"count\":1,\"first\":\"2026-05-05T12:35:13\",\"last\":\"2026-05-05T12:35:13\",\"firstLabel\":\"5 мая 2026, 12:35\",\"lastLabel\":\"5 мая 2026, 12:35\",\"lastText\":\"Здравствуйте) чат просто затерялся среди множества других )) Мы родили 01.04))) сегодня вот был первый прием в поликлинике)))\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"5 мая 2026, 12:35\",\"date\":\"2026-05-05\",\"weekday\":\"вторник\",\"text\":\"Здравствуйте) чат просто затерялся среди множества других )) Мы родили 01.04))) сегодня вот был первый прием в поликлинике)))\",\"isMedia\":false}],\"rank\":83},{\"name\":\"Фея Мамлайф\",\"id\":\"38240177262\",\"key\":\"id:38240177262\",\"count\":1,\"first\":\"2026-04-15T22:03:09\",\"last\":\"2026-04-15T22:03:09\",\"firstLabel\":\"15 апреля 2026, 22:03\",\"lastLabel\":\"15 апреля 2026, 22:03\",\"lastText\":\"Ох, эти роддома! Или как Юля таз лечила и чуть не родила от нервов! День в чате \\\"Детки апрель 2026 РБ\\\" начался с поздравлений! Catherine Kovel, Надежда Литвинова и другие радостно приветствовали Nadya с рождением малыша…\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"15 апреля 2026, 22:03\",\"date\":\"2026-04-15\",\"weekday\":\"среда\",\"text\":\"Ох, эти роддома! Или как Юля таз лечила и чуть не родила от нервов! День в чате \\\"Детки апрель 2026 РБ\\\" начался с поздравлений! Catherine Kovel, Надежда Литвинова и другие радостно приветствовали Nadya с рождением малыша. Nadya призналась, что как ложат малыша на грудь, реально наступает амнезия. Catherine Kovel даже н…\",\"isMedia\":false}],\"rank\":84},{\"name\":\"Diana Amelina\",\"id\":null,\"key\":\"name:Diana Amelina\",\"count\":1,\"first\":\"2026-02-12T00:16:11\",\"last\":\"2026-02-12T00:16:11\",\"firstLabel\":\"12 февраля 2026, 00:16\",\"lastLabel\":\"12 февраля 2026, 00:16\",\"lastText\":\"Всем привет 🤝. Девочки, кто в каком роддоме рожать будет ?) Возможно эт уже обсуждали. Я новенькая просто )\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"history\":[{\"label\":\"12 февраля 2026, 00:16\",\"date\":\"2026-02-12\",\"weekday\":\"четверг\",\"text\":\"Всем привет 🤝. Девочки, кто в каком роддоме рожать будет ?) Возможно эт уже обсуждали. Я новенькая просто )\",\"isMedia\":false}],\"rank\":85}],\"joins\":[{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"hanna\"],\"date\":\"2025-12-18\",\"dateLabel\":\"18 декабря 2025\",\"time\":\"18:53\",\"text\":\"Дарья Дмитриевна пригласил(а) hanna\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Мария Арт\"],\"date\":\"2025-12-18\",\"dateLabel\":\"18 декабря 2025\",\"time\":\"19:04\",\"text\":\"Дарья Дмитриевна пригласил(а) Мария Арт\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Виктория Маляр\"],\"date\":\"2025-12-19\",\"dateLabel\":\"19 декабря 2025\",\"time\":\"15:20\",\"text\":\"Виктория Маляр вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Наталья ..\"],\"date\":\"2025-12-19\",\"dateLabel\":\"19 декабря 2025\",\"time\":\"20:50\",\"text\":\"Наталья .. вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Nastya\"],\"date\":\"2025-12-19\",\"dateLabel\":\"19 декабря 2025\",\"time\":\"23:45\",\"text\":\"Nastya вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Ю.С\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"09:32\",\"text\":\"Ю.С вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Catherine Kovel\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"09:32\",\"text\":\"Catherine Kovel вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Настя\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"10:06\",\"text\":\"Настя вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"@pronkostyle Анна Никончик\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"10:19\",\"text\":\"@pronkostyle Анна Никончик вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Юльчик\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"11:14\",\"text\":\"Юльчик вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Мария\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"12:41\",\"text\":\"Мария вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"карина\",\"who\":[\"Лера\"],\"date\":\"2025-12-21\",\"dateLabel\":\"21 декабря 2025\",\"time\":\"12:37\",\"text\":\"карина пригласил(а) Лера\"},{\"type\":\"invite\",\"inviter\":\"карина\",\"who\":[\"Лина\"],\"date\":\"2025-12-26\",\"dateLabel\":\"26 декабря 2025\",\"time\":\"11:53\",\"text\":\"карина пригласил(а) Лина\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"лисичка\"],\"date\":\"2025-12-26\",\"dateLabel\":\"26 декабря 2025\",\"time\":\"15:58\",\"text\":\"лисичка вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"карина\",\"who\":[\"Анастасия\"],\"date\":\"2026-01-11\",\"dateLabel\":\"11 января 2026\",\"time\":\"19:21\",\"text\":\"карина пригласил(а) Анастасия\"},{\"type\":\"invite\",\"inviter\":\"карина\",\"who\":[\"Вера\"],\"date\":\"2026-01-12\",\"dateLabel\":\"12 января 2026\",\"time\":\"13:12\",\"text\":\"карина пригласил(а) Вера\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Надежда Pchorka\"],\"date\":\"2026-01-23\",\"dateLabel\":\"23 января 2026\",\"time\":\"19:55\",\"text\":\"Надежда Pchorka вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"карина\",\"who\":[\"Юлия\"],\"date\":\"2026-02-09\",\"dateLabel\":\"9 февраля 2026\",\"time\":\"18:45\",\"text\":\"карина пригласил(а) Юлия\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Ульяна\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"14:37\",\"text\":\"Кайтс 🌱 пригласил(а) Ульяна\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Maryia\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"20:03\",\"text\":\"Кайтс 🌱 пригласил(а) Maryia\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Горнак\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"20:30\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Горнак\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Юлия\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"20:55\",\"text\":\"Кайтс 🌱 пригласил(а) Юлия\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Iriska\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"20:55\",\"text\":\"Кайтс 🌱 пригласил(а) Iriska\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Наталья\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"22:18\",\"text\":\"Кайтс 🌱 пригласил(а) Наталья\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Бекиш\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"22:18\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Бекиш\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Diana Amelina\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"22:30\",\"text\":\"Кайтс 🌱 пригласил(а) Diana Amelina\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Nasta\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"23:04\",\"text\":\"Кайтс 🌱 пригласил(а) Nasta\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Lily Roi\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"23:25\",\"text\":\"Кайтс 🌱 пригласил(а) Lily Roi\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Надежда Литвинова\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"10:15\",\"text\":\"Кайтс 🌱 пригласил(а) Надежда Литвинова\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Кристина\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"10:33\",\"text\":\"Кайтс 🌱 пригласил(а) Кристина\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Светлана Орловская\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"11:56\",\"text\":\"Кайтс 🌱 пригласил(а) Светлана Орловская\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Vasilisa Petrova\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"11:56\",\"text\":\"Кайтс 🌱 пригласил(а) Vasilisa Petrova\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"екатерина\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"13:22\",\"text\":\"екатерина вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Шалабодова\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"21:54\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Шалабодова\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"💃🏻\"],\"date\":\"2026-02-13\",\"dateLabel\":\"13 февраля 2026\",\"time\":\"12:01\",\"text\":\"💃🏻 вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Natalie Zharskaya\"],\"date\":\"2026-02-17\",\"dateLabel\":\"17 февраля 2026\",\"time\":\"14:33\",\"text\":\"Дарья Дмитриевна пригласил(а) Natalie Zharskaya\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Варвара\"],\"date\":\"2026-02-19\",\"dateLabel\":\"19 февраля 2026\",\"time\":\"11:50\",\"text\":\"Дарья Дмитриевна пригласил(а) Варвара\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Elena\"],\"date\":\"2026-02-23\",\"dateLabel\":\"23 февраля 2026\",\"time\":\"19:25\",\"text\":\"Дарья Дмитриевна пригласил(а) Elena\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Mary_lk\"],\"date\":\"2026-02-26\",\"dateLabel\":\"26 февраля 2026\",\"time\":\"23:22\",\"text\":\"Кайтс 🌱 пригласил(а) Mary_lk\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Nadya\"],\"date\":\"2026-02-26\",\"dateLabel\":\"26 февраля 2026\",\"time\":\"23:22\",\"text\":\"Кайтс 🌱 пригласил(а) Nadya\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Antonina Kuleshova\"],\"date\":\"2026-02-28\",\"dateLabel\":\"28 февраля 2026\",\"time\":\"23:25\",\"text\":\"Дарья Дмитриевна пригласил(а) Antonina Kuleshova\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Роловец\"],\"date\":\"2026-03-02\",\"dateLabel\":\"2 марта 2026\",\"time\":\"18:50\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Роловец\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Мария Никитина\"],\"date\":\"2026-03-18\",\"dateLabel\":\"18 марта 2026\",\"time\":\"11:57\",\"text\":\"Дарья Дмитриевна пригласил(а) Мария Никитина\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Ангелина Третьяк\"],\"date\":\"2026-03-19\",\"dateLabel\":\"19 марта 2026\",\"time\":\"10:25\",\"text\":\"Дарья Дмитриевна пригласил(а) Ангелина Третьяк\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Марина\"],\"date\":\"2026-03-24\",\"dateLabel\":\"24 марта 2026\",\"time\":\"17:01\",\"text\":\"Дарья Дмитриевна пригласил(а) Марина\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Dasha\"],\"date\":\"2026-04-05\",\"dateLabel\":\"5 апреля 2026\",\"time\":\"11:18\",\"text\":\"Dasha вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Jane\"],\"date\":\"2026-04-05\",\"dateLabel\":\"5 апреля 2026\",\"time\":\"11:56\",\"text\":\"Кайтс 🌱 пригласил(а) Jane\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Kitti\"],\"date\":\"2026-04-05\",\"dateLabel\":\"5 апреля 2026\",\"time\":\"16:00\",\"text\":\"Кайтс 🌱 пригласил(а) Kitti\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Anastasiya\"],\"date\":\"2026-04-05\",\"dateLabel\":\"5 апреля 2026\",\"time\":\"20:13\",\"text\":\"Кайтс 🌱 пригласил(а) Anastasiya\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Katerina Dashkovskaya\"],\"date\":\"2026-04-07\",\"dateLabel\":\"7 апреля 2026\",\"time\":\"16:35\",\"text\":\"Кайтс 🌱 пригласил(а) Katerina Dashkovskaya\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Kate Vashkovets\"],\"date\":\"2026-04-08\",\"dateLabel\":\"8 апреля 2026\",\"time\":\"21:09\",\"text\":\"Кайтс 🌱 пригласил(а) Kate Vashkovets\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"HANNA 🧬 ❤️ After a storm comes a calm 🧿\"],\"date\":\"2026-04-11\",\"dateLabel\":\"11 апреля 2026\",\"time\":\"17:41\",\"text\":\"Кайтс 🌱 пригласил(а) HANNA 🧬 ❤️ After a storm comes a calm 🧿\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Фея Мамлайф\"],\"date\":\"2026-04-14\",\"dateLabel\":\"14 апреля 2026\",\"time\":\"22:38\",\"text\":\"Кайтс 🌱 пригласил(а) Фея Мамлайф\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Anna Kalinina\"],\"date\":\"2026-04-23\",\"dateLabel\":\"23 апреля 2026\",\"time\":\"12:18\",\"text\":\"Дарья Дмитриевна пригласил(а) Anna Kalinina\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Каролина Стельмах\"],\"date\":\"2026-05-11\",\"dateLabel\":\"11 мая 2026\",\"time\":\"17:07\",\"text\":\"Дарья Дмитриевна пригласил(а) Каролина Стельмах\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Esman Karina\"],\"date\":\"2026-05-13\",\"dateLabel\":\"13 мая 2026\",\"time\":\"21:22\",\"text\":\"Дарья Дмитриевна пригласил(а) Esman Karina\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Ангел\"],\"date\":\"2026-06-05\",\"dateLabel\":\"5 июня 2026\",\"time\":\"12:02\",\"text\":\"Ангел вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Оксана Чернявская\"],\"date\":\"2026-06-12\",\"dateLabel\":\"12 июня 2026\",\"time\":\"13:34\",\"text\":\"Кайтс 🌱 пригласил(а) Оксана Чернявская\"},{\"type\":\"invite\",\"inviter\":\"Кристина\",\"who\":[\"Ma Chérie\"],\"date\":\"2026-06-14\",\"dateLabel\":\"14 июня 2026\",\"time\":\"17:27\",\"text\":\"Кристина пригласил(а) Ma Chérie\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Виктория Ткачева\"],\"date\":\"2026-06-14\",\"dateLabel\":\"14 июня 2026\",\"time\":\"22:05\",\"text\":\"Кайтс 🌱 пригласил(а) Виктория Ткачева\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Anna Elizarova\"],\"date\":\"2026-06-15\",\"dateLabel\":\"15 июня 2026\",\"time\":\"13:37\",\"text\":\"Кайтс 🌱 пригласил(а) Anna Elizarova\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"юлия М\"],\"date\":\"2026-06-16\",\"dateLabel\":\"16 июня 2026\",\"time\":\"10:51\",\"text\":\"юлия М вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Alena\",\"who\":[\"SaluteSpeech Bot\"],\"date\":\"2026-06-25\",\"dateLabel\":\"25 июня 2026\",\"time\":\"08:31\",\"text\":\"Alena пригласил(а) SaluteSpeech Bot\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Настасья\"],\"date\":\"2026-07-02\",\"dateLabel\":\"2 июля 2026\",\"time\":\"01:21\",\"text\":\"Настасья вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Настя\",\"who\":[\"Яночка 🩵🩵🩵\"],\"date\":\"2026-07-02\",\"dateLabel\":\"2 июля 2026\",\"time\":\"15:15\",\"text\":\"Настя пригласил(а) Яночка 🩵🩵🩵\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Poli\"],\"date\":\"2026-07-08\",\"dateLabel\":\"8 июля 2026\",\"time\":\"18:18\",\"text\":\"Дарья Дмитриевна пригласил(а) Poli\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Алёна\"],\"date\":\"2026-07-11\",\"dateLabel\":\"11 июля 2026\",\"time\":\"18:32\",\"text\":\"Алёна вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Диана Весна\"],\"date\":\"2026-07-21\",\"dateLabel\":\"21 июля 2026\",\"time\":\"11:17\",\"text\":\"Диана Весна вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Екатерина🪷\"],\"date\":\"2026-07-21\",\"dateLabel\":\"21 июля 2026\",\"time\":\"13:44\",\"text\":\"Екатерина🪷 вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Александра\"],\"date\":\"2026-07-21\",\"dateLabel\":\"21 июля 2026\",\"time\":\"19:58\",\"text\":\"Александра вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"𝑪𝒊𝒏𝒏𝒂𝒎𝒐𝒏𝓴𝒂\"],\"date\":\"2026-07-22\",\"dateLabel\":\"22 июля 2026\",\"time\":\"14:57\",\"text\":\"𝑪𝒊𝒏𝒏𝒂𝒎𝒐𝒏𝓴𝒂 вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"DARYA\"],\"date\":\"2026-07-31\",\"dateLabel\":\"31 июля 2026\",\"time\":\"15:36\",\"text\":\"DARYA вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Darya Sukhotskaya\"],\"date\":\"2026-08-04\",\"dateLabel\":\"4 августа 2026\",\"time\":\"07:07\",\"text\":\"Darya Sukhotskaya вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Yana\"],\"date\":\"2026-08-06\",\"dateLabel\":\"6 августа 2026\",\"time\":\"23:27\",\"text\":\"Yana вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Nadia\"],\"date\":\"2026-08-18\",\"dateLabel\":\"18 августа 2026\",\"time\":\"22:03\",\"text\":\"Nadia вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Настя\"],\"date\":\"2026-08-21\",\"dateLabel\":\"21 августа 2026\",\"time\":\"10:17\",\"text\":\"Настя вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Ульяна\",\"who\":[\"Katerina Rezvinskaya\"],\"date\":\"2026-08-24\",\"dateLabel\":\"24 августа 2026\",\"time\":\"20:28\",\"text\":\"Ульяна пригласил(а) Katerina Rezvinskaya\"},{\"type\":\"invite\",\"inviter\":\"Ульяна\",\"who\":[\"Валерия\"],\"date\":\"2026-09-23\",\"dateLabel\":\"23 сентября 2026\",\"time\":\"19:03\",\"text\":\"Ульяна пригласил(а) Валерия\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Алеся Горбатенко\"],\"date\":\"2026-10-06\",\"dateLabel\":\"6 октября 2026\",\"time\":\"20:47\",\"text\":\"Дарья Дмитриевна пригласил(а) Алеся Горбатенко\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Ксения\"],\"date\":\"2026-10-13\",\"dateLabel\":\"13 октября 2026\",\"time\":\"13:53\",\"text\":\"Ксения вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия\"],\"date\":\"2026-10-20\",\"dateLabel\":\"20 октября 2026\",\"time\":\"19:46\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Алина🌸\"],\"date\":\"2026-12-13\",\"dateLabel\":\"13 декабря 2026\",\"time\":\"23:05\",\"text\":\"Алина🌸 вступил(а) в группу по ссылке-приглашению\"}],\"appear\":[{\"name\":\"Svetlana\",\"sk\":\"2025-12-15T11:43:55\",\"label\":\"15 декабря 2025, 11:43\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":208,\"rank\":42},{\"name\":\"Кайтс 🌱\",\"sk\":\"2025-12-15T11:47:01\",\"label\":\"15 декабря 2025, 11:47\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":6484,\"rank\":2},{\"name\":\"Ekaterina Stasko\",\"sk\":\"2025-12-15T11:47:29\",\"label\":\"15 декабря 2025, 11:47\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":2357,\"rank\":15},{\"name\":\"Alena\",\"sk\":\"2025-12-15T11:47:57\",\"label\":\"15 декабря 2025, 11:47\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":262,\"rank\":37},{\"name\":\"карина\",\"sk\":\"2025-12-15T11:58:18\",\"label\":\"15 декабря 2025, 11:58\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":1309,\"rank\":17},{\"name\":\"Дарья Дубова\",\"sk\":\"2025-12-15T12:14:50\",\"label\":\"15 декабря 2025, 12:14\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":2500,\"rank\":12},{\"name\":\"Alena\",\"sk\":\"2025-12-15T13:19:55\",\"label\":\"15 декабря 2025, 13:19\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":104,\"rank\":52},{\"name\":\"hanna\",\"sk\":\"2025-12-18 18:53\",\"label\":\"18 декабря 2025, 18:53\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":4140,\"rank\":7},{\"name\":\"Мария Арт\",\"sk\":\"2025-12-18 19:04\",\"label\":\"18 декабря 2025, 19:04\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":849,\"rank\":25},{\"name\":\"Iryna\",\"sk\":\"2025-12-18T18:31:26\",\"label\":\"18 декабря 2025, 18:31\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":186,\"rank\":45},{\"name\":\"Maria\",\"sk\":\"2025-12-18T19:47:19\",\"label\":\"18 декабря 2025, 19:47\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":365,\"rank\":31},{\"name\":\"Виктория Маляр\",\"sk\":\"2025-12-19 15:20\",\"label\":\"19 декабря 2025, 15:20\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":62,\"rank\":59},{\"name\":\"Наталья ..\",\"sk\":\"2025-12-19 20:50\",\"label\":\"19 декабря 2025, 20:50\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":3,\"rank\":78},{\"name\":\"Nastya\",\"sk\":\"2025-12-19 23:45\",\"label\":\"19 декабря 2025, 23:45\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":63,\"rank\":58},{\"name\":\"Анэт\",\"sk\":\"2025-12-19T06:47:07\",\"label\":\"19 декабря 2025, 06:47\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":288,\"rank\":35},{\"name\":\"Hrytsanok Irina\",\"sk\":\"2025-12-19T15:21:31\",\"label\":\"19 декабря 2025, 15:21\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":131,\"rank\":49},{\"name\":\"Catherine Kovel\",\"sk\":\"2025-12-20 09:32\",\"label\":\"20 декабря 2025, 09:32\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":8876,\"rank\":1},{\"name\":\"Ю.С\",\"sk\":\"2025-12-20 09:32\",\"label\":\"20 декабря 2025, 09:32\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":1045,\"rank\":21},{\"name\":\"Настя\",\"sk\":\"2025-12-20 10:06\",\"label\":\"20 декабря 2025, 10:06\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":5137,\"rank\":5},{\"name\":\"@pronkostyle Анна Никончик\",\"sk\":\"2025-12-20 10:19\",\"label\":\"20 декабря 2025, 10:19\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":470,\"rank\":30},{\"name\":\"Юльчик\",\"sk\":\"2025-12-20 11:14\",\"label\":\"20 декабря 2025, 11:14\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":4702,\"rank\":6},{\"name\":\"Мария\",\"sk\":\"2025-12-20 12:41\",\"label\":\"20 декабря 2025, 12:41\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":6227,\"rank\":4},{\"name\":\"Natallia\",\"sk\":\"2025-12-20T21:40:43\",\"label\":\"20 декабря 2025, 21:40\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":151,\"rank\":47},{\"name\":\"Лера\",\"sk\":\"2025-12-21 12:37\",\"label\":\"21 декабря 2025, 12:37\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"карина\",\"count\":973,\"rank\":24},{\"name\":\"Лина\",\"sk\":\"2025-12-26 11:53\",\"label\":\"26 декабря 2025, 11:53\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"карина\",\"count\":26,\"rank\":65},{\"name\":\"лисичка\",\"sk\":\"2025-12-26 15:58\",\"label\":\"26 декабря 2025, 15:58\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":4,\"rank\":76},{\"name\":\"Дарья Дмитриевна\",\"sk\":\"2026-01-02T09:26:14\",\"label\":\"2 января 2026, 09:26\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":36,\"rank\":63},{\"name\":\"Анастасия\",\"sk\":\"2026-01-11 19:21\",\"label\":\"11 января 2026, 19:21\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"карина\",\"count\":39,\"rank\":62},{\"name\":\"Вера\",\"sk\":\"2026-01-12 13:12\",\"label\":\"12 января 2026, 13:12\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"карина\",\"count\":93,\"rank\":54},{\"name\":\"Удалённый аккаунт\",\"sk\":\"2026-01-22T20:08:56\",\"label\":\"22 января 2026, 20:08\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":14,\"rank\":71},{\"name\":\"Юлия\",\"sk\":\"2026-02-09 18:45\",\"label\":\"9 февраля 2026, 18:45\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"карина\",\"count\":3809,\"rank\":8},{\"name\":\"Ульяна\",\"sk\":\"2026-02-11 14:37\",\"label\":\"11 февраля 2026, 14:37\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":2925,\"rank\":11},{\"name\":\"Maryia\",\"sk\":\"2026-02-11 20:03\",\"label\":\"11 февраля 2026, 20:03\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":706,\"rank\":26},{\"name\":\"Анастасия Горнак\",\"sk\":\"2026-02-11 20:30\",\"label\":\"11 февраля 2026, 20:30\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":556,\"rank\":29},{\"name\":\"Юлия\",\"sk\":\"2026-02-11 20:55\",\"label\":\"11 февраля 2026, 20:55\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":133,\"rank\":48},{\"name\":\"Наталья\",\"sk\":\"2026-02-11 22:18\",\"label\":\"11 февраля 2026, 22:18\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":7,\"rank\":74},{\"name\":\"Diana Amelina\",\"sk\":\"2026-02-11 22:30\",\"label\":\"11 февраля 2026, 22:30\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":1,\"rank\":85},{\"name\":\"Nasta\",\"sk\":\"2026-02-11 23:04\",\"label\":\"11 февраля 2026, 23:04\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":76,\"rank\":56},{\"name\":\"Lily Roi\",\"sk\":\"2026-02-11 23:25\",\"label\":\"11 февраля 2026, 23:25\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":18,\"rank\":70},{\"name\":\"Надежда Литвинова\",\"sk\":\"2026-02-12 10:15\",\"label\":\"12 февраля 2026, 10:15\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":87,\"rank\":55},{\"name\":\"Кристина\",\"sk\":\"2026-02-12 10:33\",\"label\":\"12 февраля 2026, 10:33\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":231,\"rank\":41},{\"name\":\"Vasilisa Petrova\",\"sk\":\"2026-02-12 11:56\",\"label\":\"12 февраля 2026, 11:56\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":2431,\"rank\":14},{\"name\":\"Светлана Орловская\",\"sk\":\"2026-02-12 11:56\",\"label\":\"12 февраля 2026, 11:56\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":1,\"rank\":83},{\"name\":\"екатерина\",\"sk\":\"2026-02-12 13:22\",\"label\":\"12 февраля 2026, 13:22\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":29,\"rank\":64},{\"name\":\"💃🏻\",\"sk\":\"2026-02-13 12:01\",\"label\":\"13 февраля 2026, 12:01\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":251,\"rank\":39},{\"name\":\"Natalie Zharskaya\",\"sk\":\"2026-02-17 14:33\",\"label\":\"17 февраля 2026, 14:33\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":8,\"rank\":73},{\"name\":\"Варвара\",\"sk\":\"2026-02-19 11:50\",\"label\":\"19 февраля 2026, 11:50\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":568,\"rank\":28},{\"name\":\"Elena\",\"sk\":\"2026-02-23 19:25\",\"label\":\"23 февраля 2026, 19:25\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":1246,\"rank\":19},{\"name\":\"Nadya\",\"sk\":\"2026-02-26 23:22\",\"label\":\"26 февраля 2026, 23:22\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":3532,\"rank\":9},{\"name\":\"Mary_lk\",\"sk\":\"2026-02-26 23:22\",\"label\":\"26 февраля 2026, 23:22\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":23,\"rank\":68},{\"name\":\"Antonina Kuleshova\",\"sk\":\"2026-02-28 23:25\",\"label\":\"28 февраля 2026, 23:25\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":12,\"rank\":72},{\"name\":\"Анастасия Роловец\",\"sk\":\"2026-03-02 18:50\",\"label\":\"2 марта 2026, 18:50\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":2262,\"rank\":16},{\"name\":\"Мария Никитина\",\"sk\":\"2026-03-18 11:57\",\"label\":\"18 марта 2026, 11:57\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":190,\"rank\":44},{\"name\":\"Марина\",\"sk\":\"2026-03-24 17:01\",\"label\":\"24 марта 2026, 17:01\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":2,\"rank\":80},{\"name\":\"Dasha\",\"sk\":\"2026-04-05 11:18\",\"label\":\"5 апреля 2026, 11:18\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":261,\"rank\":38},{\"name\":\"Jane\",\"sk\":\"2026-04-05 11:56\",\"label\":\"5 апреля 2026, 11:56\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":233,\"rank\":40},{\"name\":\"Anastasiya\",\"sk\":\"2026-04-05 20:13\",\"label\":\"5 апреля 2026, 20:13\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":18,\"rank\":69},{\"name\":\"Katerina Dashkovskaya\",\"sk\":\"2026-04-07 16:35\",\"label\":\"7 апреля 2026, 16:35\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":980,\"rank\":23},{\"name\":\"HANNA 🧬 ❤️ After a storm comes a calm 🧿\",\"sk\":\"2026-04-11 17:41\",\"label\":\"11 апреля 2026, 17:41\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":6230,\"rank\":3},{\"name\":\"Фея Мамлайф\",\"sk\":\"2026-04-14 22:38\",\"label\":\"14 апреля 2026, 22:38\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":1,\"rank\":84},{\"name\":\"Anna Kalinina\",\"sk\":\"2026-04-23 12:18\",\"label\":\"23 апреля 2026, 12:18\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":173,\"rank\":46},{\"name\":\"Анастасия Нежевец\",\"sk\":\"2026-04-25T07:10:32\",\"label\":\"25 апреля 2026, 07:10\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":127,\"rank\":50},{\"name\":\"Esman Karina\",\"sk\":\"2026-05-13 21:22\",\"label\":\"13 мая 2026, 21:22\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":3306,\"rank\":10},{\"name\":\"Оксана Чернявская\",\"sk\":\"2026-06-12 13:34\",\"label\":\"12 июня 2026, 13:34\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":102,\"rank\":53},{\"name\":\"Ma Chérie\",\"sk\":\"2026-06-14 17:27\",\"label\":\"14 июня 2026, 17:27\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кристина\",\"count\":107,\"rank\":51},{\"name\":\"Виктория Ткачева\",\"sk\":\"2026-06-14 22:05\",\"label\":\"14 июня 2026, 22:05\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":25,\"rank\":66},{\"name\":\"Anna Elizarova\",\"sk\":\"2026-06-15 13:37\",\"label\":\"15 июня 2026, 13:37\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":345,\"rank\":34},{\"name\":\"юлия М\",\"sk\":\"2026-06-16 10:51\",\"label\":\"16 июня 2026, 10:51\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":4,\"rank\":77},{\"name\":\"SaluteSpeech Bot\",\"sk\":\"2026-06-25 08:31\",\"label\":\"25 июня 2026, 08:31\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Alena\",\"count\":1019,\"rank\":22},{\"name\":\"Настасья\",\"sk\":\"2026-07-02 01:21\",\"label\":\"2 июля 2026, 01:21\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":1276,\"rank\":18},{\"name\":\"Яночка 🩵🩵🩵\",\"sk\":\"2026-07-02 15:15\",\"label\":\"2 июля 2026, 15:15\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Настя\",\"count\":67,\"rank\":57},{\"name\":\"Poli\",\"sk\":\"2026-07-08 18:18\",\"label\":\"8 июля 2026, 18:18\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":1081,\"rank\":20},{\"name\":\"Алёна\",\"sk\":\"2026-07-11 18:32\",\"label\":\"11 июля 2026, 18:32\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":2432,\"rank\":13},{\"name\":\"Диана Весна\",\"sk\":\"2026-07-21 11:17\",\"label\":\"21 июля 2026, 11:17\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":1,\"rank\":82},{\"name\":\"Екатерина🪷\",\"sk\":\"2026-07-21 13:44\",\"label\":\"21 июля 2026, 13:44\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":199,\"rank\":43},{\"name\":\"Александра\",\"sk\":\"2026-07-21 19:58\",\"label\":\"21 июля 2026, 19:58\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":39,\"rank\":61},{\"name\":\"𝑪𝒊𝒏𝒏𝒂𝒎𝒐𝒏𝓴𝒂\",\"sk\":\"2026-07-22 14:57\",\"label\":\"22 июля 2026, 14:57\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":3,\"rank\":79},{\"name\":\"Darya Sukhotskaya\",\"sk\":\"2026-08-04 07:07\",\"label\":\"4 августа 2026, 07:07\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":348,\"rank\":33},{\"name\":\"Yana\",\"sk\":\"2026-08-06 23:27\",\"label\":\"6 августа 2026, 23:27\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":2,\"rank\":81},{\"name\":\"Nadia\",\"sk\":\"2026-08-18 22:03\",\"label\":\"18 августа 2026, 22:03\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":357,\"rank\":32},{\"name\":\"Katerina Rezvinskaya\",\"sk\":\"2026-08-24 20:28\",\"label\":\"24 августа 2026, 20:28\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Ульяна\",\"count\":659,\"rank\":27},{\"name\":\"Валерия\",\"sk\":\"2026-09-23 19:03\",\"label\":\"23 сентября 2026, 19:03\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Ульяна\",\"count\":58,\"rank\":60},{\"name\":\"Алеся Горбатенко\",\"sk\":\"2026-10-06 20:47\",\"label\":\"6 октября 2026, 20:47\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":24,\"rank\":67},{\"name\":\"Ксения\",\"sk\":\"2026-10-13 13:53\",\"label\":\"13 октября 2026, 13:53\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":272,\"rank\":36},{\"name\":\"Алина🌸\",\"sk\":\"2026-12-13 23:05\",\"label\":\"13 декабря 2026, 23:05\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":5,\"rank\":75}],\"ghostJoins\":[{\"type\":\"link\",\"inviter\":null,\"who\":[\"Надежда Pchorka\"],\"date\":\"2026-01-23\",\"dateLabel\":\"23 января 2026\",\"time\":\"19:55\",\"text\":\"Надежда Pchorka вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Iriska\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"20:55\",\"text\":\"Кайтс 🌱 пригласил(а) Iriska\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Бекиш\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"22:18\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Бекиш\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Шалабодова\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"21:54\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Шалабодова\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Ангелина Третьяк\"],\"date\":\"2026-03-19\",\"dateLabel\":\"19 марта 2026\",\"time\":\"10:25\",\"text\":\"Дарья Дмитриевна пригласил(а) Ангелина Третьяк\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Kitti\"],\"date\":\"2026-04-05\",\"dateLabel\":\"5 апреля 2026\",\"time\":\"16:00\",\"text\":\"Кайтс 🌱 пригласил(а) Kitti\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Kate Vashkovets\"],\"date\":\"2026-04-08\",\"dateLabel\":\"8 апреля 2026\",\"time\":\"21:09\",\"text\":\"Кайтс 🌱 пригласил(а) Kate Vashkovets\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Каролина Стельмах\"],\"date\":\"2026-05-11\",\"dateLabel\":\"11 мая 2026\",\"time\":\"17:07\",\"text\":\"Дарья Дмитриевна пригласил(а) Каролина Стельмах\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Ангел\"],\"date\":\"2026-06-05\",\"dateLabel\":\"5 июня 2026\",\"time\":\"12:02\",\"text\":\"Ангел вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"DARYA\"],\"date\":\"2026-07-31\",\"dateLabel\":\"31 июля 2026\",\"time\":\"15:36\",\"text\":\"DARYA вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Настя\"],\"date\":\"2026-08-21\",\"dateLabel\":\"21 августа 2026\",\"time\":\"10:17\",\"text\":\"Настя вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия\"],\"date\":\"2026-10-20\",\"dateLabel\":\"20 октября 2026\",\"time\":\"19:46\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия\"}],\"formats\":[{\"key\":\"textOnly\",\"label\":\"Обычный текст\",\"note\":\"Сообщения без вложений\",\"count\":77624,\"pct\":90.3},{\"key\":\"photo\",\"label\":\"Фото\",\"note\":\"media_photo\",\"count\":5009,\"pct\":5.83},{\"key\":\"round\",\"label\":\"Видео-кружочки\",\"note\":\"media_video_message\",\"count\":1161,\"pct\":1.35},{\"key\":\"video\",\"label\":\"Видеофайлы\",\"note\":\"video_files\",\"count\":1030,\"pct\":1.2},{\"key\":\"voice\",\"label\":\"Голосовые\",\"note\":\"media_voice_message\",\"count\":681,\"pct\":0.79},{\"key\":\"sticker\",\"label\":\"Стикеры\",\"note\":\"media_sticker\",\"count\":183,\"pct\":0.21},{\"key\":\"file\",\"label\":\"Документы\",\"note\":\"media_file\",\"count\":173,\"pct\":0.2},{\"key\":\"gif\",\"label\":\"GIF / анимации\",\"note\":\"gifs\",\"count\":62,\"pct\":0.07},{\"key\":\"other\",\"label\":\"Прочее\",\"note\":\"без текста и распознанных медиа\",\"count\":14,\"pct\":0.02},{\"key\":\"poll\",\"label\":\"Опросы\",\"note\":\"media_poll\",\"count\":13,\"pct\":0.02},{\"key\":\"audio\",\"label\":\"Аудиофайлы\",\"note\":\"media_audio_file\",\"count\":6,\"pct\":0.01},{\"key\":\"geo\",\"label\":\"Геолокация\",\"note\":\"media_location\",\"count\":4,\"pct\":0},{\"key\":\"contact\",\"label\":\"Контакты\",\"note\":\"media_contact\",\"count\":2,\"pct\":0}],\"peaks\":{\"topDays\":[{\"date\":\"2026-07-27\",\"label\":\"27 июля 2026\",\"weekday\":\"понедельник\",\"dow\":1,\"count\":745},{\"date\":\"2026-12-10\",\"label\":\"10 декабря 2026\",\"weekday\":\"четверг\",\"dow\":4,\"count\":727},{\"date\":\"2026-07-01\",\"label\":\"1 июля 2026\",\"weekday\":\"среда\",\"dow\":3,\"count\":675},{\"date\":\"2026-06-22\",\"label\":\"22 июня 2026\",\"weekday\":\"понедельник\",\"dow\":1,\"count\":669},{\"date\":\"2026-07-21\",\"label\":\"21 июля 2026\",\"weekday\":\"вторник\",\"dow\":2,\"count\":668},{\"date\":\"2026-08-19\",\"label\":\"19 августа 2026\",\"weekday\":\"среда\",\"dow\":3,\"count\":663},{\"date\":\"2026-07-30\",\"label\":\"30 июля 2026\",\"weekday\":\"четверг\",\"dow\":4,\"count\":657},{\"date\":\"2026-07-29\",\"label\":\"29 июля 2026\",\"weekday\":\"среда\",\"dow\":3,\"count\":637},{\"date\":\"2026-09-04\",\"label\":\"4 сентября 2026\",\"weekday\":\"пятница\",\"dow\":5,\"count\":632},{\"date\":\"2026-07-16\",\"label\":\"16 июля 2026\",\"weekday\":\"четверг\",\"dow\":4,\"count\":626}],\"top3\":[{\"date\":\"2026-07-27\",\"label\":\"27 июля 2026\",\"weekday\":\"понедельник\",\"dow\":1,\"count\":745},{\"date\":\"2026-12-10\",\"label\":\"10 декабря 2026\",\"weekday\":\"четверг\",\"dow\":4,\"count\":727},{\"date\":\"2026-07-01\",\"label\":\"1 июля 2026\",\"weekday\":\"среда\",\"dow\":3,\"count\":675}],\"busiestDow\":{\"dow\":3,\"label\":\"среда\",\"short\":\"Ср\",\"count\":14149,\"pct\":16.46},\"dow\":[{\"dow\":3,\"label\":\"среда\",\"short\":\"Ср\",\"count\":14149,\"pct\":16.46},{\"dow\":2,\"label\":\"вторник\",\"short\":\"Вт\",\"count\":13914,\"pct\":16.19},{\"dow\":1,\"label\":\"понедельник\",\"short\":\"Пн\",\"count\":13068,\"pct\":15.2},{\"dow\":4,\"label\":\"четверг\",\"short\":\"Чт\",\"count\":13048,\"pct\":15.18},{\"dow\":5,\"label\":\"пятница\",\"short\":\"Пт\",\"count\":12182,\"pct\":14.17},{\"dow\":6,\"label\":\"суббота\",\"short\":\"Сб\",\"count\":10306,\"pct\":11.99},{\"dow\":0,\"label\":\"воскресенье\",\"short\":\"Вс\",\"count\":9295,\"pct\":10.81}],\"busiestHour\":{\"h\":12,\"label\":\"12:00\",\"count\":6999,\"pct\":8.14},\"hours\":[{\"h\":0,\"label\":\"00:00\",\"count\":1435,\"pct\":1.67},{\"h\":1,\"label\":\"01:00\",\"count\":593,\"pct\":0.69},{\"h\":2,\"label\":\"02:00\",\"count\":158,\"pct\":0.18},{\"h\":3,\"label\":\"03:00\",\"count\":94,\"pct\":0.11},{\"h\":4,\"label\":\"04:00\",\"count\":92,\"pct\":0.11},{\"h\":5,\"label\":\"05:00\",\"count\":172,\"pct\":0.2},{\"h\":6,\"label\":\"06:00\",\"count\":299,\"pct\":0.35},{\"h\":7,\"label\":\"07:00\",\"count\":895,\"pct\":1.04},{\"h\":8,\"label\":\"08:00\",\"count\":2006,\"pct\":2.33},{\"h\":9,\"label\":\"09:00\",\"count\":4442,\"pct\":5.17},{\"h\":10,\"label\":\"10:00\",\"count\":6429,\"pct\":7.48},{\"h\":11,\"label\":\"11:00\",\"count\":6846,\"pct\":7.96},{\"h\":12,\"label\":\"12:00\",\"count\":6999,\"pct\":8.14},{\"h\":13,\"label\":\"13:00\",\"count\":6484,\"pct\":7.54},{\"h\":14,\"label\":\"14:00\",\"count\":5729,\"pct\":6.66},{\"h\":15,\"label\":\"15:00\",\"count\":5493,\"pct\":6.39},{\"h\":16,\"label\":\"16:00\",\"count\":5326,\"pct\":6.2},{\"h\":17,\"label\":\"17:00\",\"count\":4590,\"pct\":5.34},{\"h\":18,\"label\":\"18:00\",\"count\":4119,\"pct\":4.79},{\"h\":19,\"label\":\"19:00\",\"count\":4160,\"pct\":4.84},{\"h\":20,\"label\":\"20:00\",\"count\":4623,\"pct\":5.38},{\"h\":21,\"label\":\"21:00\",\"count\":4933,\"pct\":5.74},{\"h\":22,\"label\":\"22:00\",\"count\":5591,\"pct\":6.5},{\"h\":23,\"label\":\"23:00\",\"count\":4454,\"pct\":5.18}],\"monthly\":[{\"ym\":\"2025-12\",\"label\":\"Декабрь 2025\",\"short\":\"Дек\",\"count\":1666},{\"ym\":\"2026-01\",\"label\":\"Январь 2026\",\"short\":\"Янв\",\"count\":2444},{\"ym\":\"2026-02\",\"label\":\"Февраль 2026\",\"short\":\"Фев\",\"count\":2486},{\"ym\":\"2026-03\",\"label\":\"Март 2026\",\"short\":\"Мар\",\"count\":4360},{\"ym\":\"2026-04\",\"label\":\"Апрель 2026\",\"short\":\"Апр\",\"count\":7092},{\"ym\":\"2026-05\",\"label\":\"Май 2026\",\"short\":\"Май\",\"count\":7245},{\"ym\":\"2026-06\",\"label\":\"Июнь 2026\",\"short\":\"Июн\",\"count\":8764},{\"ym\":\"2026-07\",\"label\":\"Июль 2026\",\"short\":\"Июл\",\"count\":12434},{\"ym\":\"2026-08\",\"label\":\"Август 2026\",\"short\":\"Авг\",\"count\":10091},{\"ym\":\"2026-09\",\"label\":\"Сентябрь 2026\",\"short\":\"Сен\",\"count\":8726},{\"ym\":\"2026-10\",\"label\":\"Октябрь 2026\",\"short\":\"Окт\",\"count\":8290},{\"ym\":\"2026-11\",\"label\":\"Ноябрь 2026\",\"short\":\"Ноя\",\"count\":6977},{\"ym\":\"2026-12\",\"label\":\"Декабрь 2026\",\"short\":\"Дек\",\"count\":5387}]}}");
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0wk3jy8f6flr2._.js.map