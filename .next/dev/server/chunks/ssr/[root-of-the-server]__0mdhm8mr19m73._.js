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
const nf = new Intl.NumberFormat("ru-RU");
function Page() {
    const { summary, ranking, formats, peaks, meta } = __TURBOPACK__imported__module__$5b$project$5d2f$data$2f$chat$2e$json$2e5b$json$5d2e$cjs__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"];
    const top = ranking[0];
    const topShare = (top.count / summary.messages * 100).toFixed(1);
    const core = ranking.filter((r)=>r.count >= 4000);
    const coreShare = (core.reduce((a, r)=>a + r.count, 0) / summary.messages * 100).toFixed(0);
    const text = formats.find((f)=>f.key === "textOnly");
    const quiet = ranking.filter((p)=>!p.isBot && !/Удал[её]нный аккаунт/i.test(p.name)).sort((a, b)=>a.count - b.count || a.last.localeCompare(b.last)).filter((p)=>p.count <= 20);
    const quietSingle = quiet.filter((p)=>p.count === 1).length;
    const quietSum = quiet.reduce((a, p)=>a + p.count, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Nav$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {}, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Hero$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                summary: summary,
                meta: meta
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 37,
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
                            lineNumber: 46,
                            columnNumber: 13
                        }, this),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$SummaryGrid$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            summary: summary
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 54,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 40,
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
                            lineNumber: 63,
                            columnNumber: 13
                        }, this),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            ranking: ranking
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 71,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                        id: "quiet",
                        index: "03",
                        eyebrow: "Наименее активные",
                        title: "Кто почти не оставил следа",
                        lead: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                quietSingle,
                                " участников написали за весь год ровно одно сообщение и исчезли, ещё ",
                                quiet.length,
                                " не вышли за пределы двадцати. Вместе это",
                                " ",
                                nf.format(quietSum),
                                " сообщений — капля в океане из",
                                " ",
                                nf.format(summary.messages),
                                ". Ниже — их последнее слово в чате."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 80,
                            columnNumber: 13
                        }, this),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            quiet: quiet,
                            summary: summary
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 88,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 74,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                        id: "formats",
                        index: "04",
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
                            lineNumber: 97,
                            columnNumber: 13
                        }, this),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$FormatsSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            formats: formats,
                            summary: summary
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 106,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 91,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Section$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Section"], {
                        id: "peaks",
                        index: "05",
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
                            lineNumber: 115,
                            columnNumber: 13
                        }, this),
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$PeaksSection$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            peaks: peaks
                        }, void 0, false, {
                            fileName: "[project]/app/page.js",
                            lineNumber: 123,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/app/page.js",
                        lineNumber: 109,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/page.js",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$Footer$2e$jsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                meta: meta,
                summary: summary
            }, void 0, false, {
                fileName: "[project]/app/page.js",
                lineNumber: 127,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/page.js",
        lineNumber: 34,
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
                                                    width: `${Math.max(f.count / max * 100, 0.8)}%`,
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
}),"[project]/components/InactiveSection.jsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>InactiveSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/InactiveSection.module.scss [app-rsc] (css module)");
;
;
const nf = new Intl.NumberFormat("ru-RU");
const THRESHOLD = 20;
function InactiveSection({ quiet, summary }) {
    const sum = quiet.reduce((a, p)=>a + p.count, 0);
    const share = (sum / summary.messages * 100).toFixed(2);
    const single = quiet.filter((p)=>p.count === 1).length;
    const underTen = quiet.filter((p)=>p.count <= 10).length;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].grid,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].list,
                children: quiet.map((p)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].row,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].rank + " num",
                                children: [
                                    "№",
                                    p.rank
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/InactiveSection.jsx",
                                lineNumber: 17,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].body,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].head,
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].name,
                                                children: p.name
                                            }, void 0, false, {
                                                fileName: "[project]/components/InactiveSection.jsx",
                                                lineNumber: 20,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].count + " num",
                                                children: [
                                                    nf.format(p.count),
                                                    " сообщ."
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/InactiveSection.jsx",
                                                lineNumber: 21,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 19,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].quote,
                                        children: p.lastIsMedia ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].media,
                                            children: p.lastText
                                        }, void 0, false, {
                                            fileName: "[project]/components/InactiveSection.jsx",
                                            lineNumber: 27,
                                            columnNumber: 19
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                                            children: [
                                                "«",
                                                p.lastText,
                                                "»"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/InactiveSection.jsx",
                                            lineNumber: 29,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 25,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].meta,
                                        children: [
                                            "последнее сообщение — ",
                                            p.lastLabel
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 32,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/InactiveSection.jsx",
                                lineNumber: 18,
                                columnNumber: 13
                            }, this)
                        ]
                    }, p.key + p.name, true, {
                        fileName: "[project]/components/InactiveSection.jsx",
                        lineNumber: 16,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/components/InactiveSection.jsx",
                lineNumber: 14,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("aside", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].side,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].card,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].cardTitle,
                            children: "Минимальная активность"
                        }, void 0, false, {
                            fileName: "[project]/components/InactiveSection.jsx",
                            lineNumber: 40,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].cardBig + " num",
                            children: quiet.length
                        }, void 0, false, {
                            fileName: "[project]/components/InactiveSection.jsx",
                            lineNumber: 41,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].cardNote,
                            children: [
                                "участников написали ",
                                THRESHOLD,
                                " сообщений или меньше за весь год. Вместе — всего ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    className: "num",
                                    children: nf.format(sum)
                                }, void 0, false, {
                                    fileName: "[project]/components/InactiveSection.jsx",
                                    lineNumber: 44,
                                    columnNumber: 28
                                }, this),
                                " сообщений, это",
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    className: "num",
                                    children: [
                                        share,
                                        "%"
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/InactiveSection.jsx",
                                    lineNumber: 45,
                                    columnNumber: 13
                                }, this),
                                " всей переписки."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/InactiveSection.jsx",
                            lineNumber: 42,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].cardRows,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: [
                                        "ровно одно сообщение",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            className: "num",
                                            children: single
                                        }, void 0, false, {
                                            fileName: "[project]/components/InactiveSection.jsx",
                                            lineNumber: 50,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/InactiveSection.jsx",
                                    lineNumber: 48,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                    children: [
                                        "не больше десяти",
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                            className: "num",
                                            children: underTen
                                        }, void 0, false, {
                                            fileName: "[project]/components/InactiveSection.jsx",
                                            lineNumber: 54,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/InactiveSection.jsx",
                                    lineNumber: 52,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/InactiveSection.jsx",
                            lineNumber: 47,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/InactiveSection.jsx",
                    lineNumber: 39,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/components/InactiveSection.jsx",
                lineNumber: 38,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/InactiveSection.jsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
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
        "formats",
        "04",
        "Форматы"
    ],
    [
        "peaks",
        "05",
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
                            lineNumber: 16,
                            columnNumber: 17
                        }, this),
                        " весна 2026 РБ"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/Nav.jsx",
                    lineNumber: 15,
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
                                        lineNumber: 22,
                                        columnNumber: 17
                                    }, this),
                                    label
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/Nav.jsx",
                                lineNumber: 21,
                                columnNumber: 15
                            }, this)
                        }, id, false, {
                            fileName: "[project]/components/Nav.jsx",
                            lineNumber: 20,
                            columnNumber: 13
                        }, this))
                }, void 0, false, {
                    fileName: "[project]/components/Nav.jsx",
                    lineNumber: 18,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/Nav.jsx",
            lineNumber: 14,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/Nav.jsx",
        lineNumber: 13,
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
}),"[project]/components/InactiveSection.module.scss [app-rsc] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "body": "InactiveSection-module-scss-module__Jds8KW__body",
  "card": "InactiveSection-module-scss-module__Jds8KW__card",
  "cardBig": "InactiveSection-module-scss-module__Jds8KW__cardBig",
  "cardNote": "InactiveSection-module-scss-module__Jds8KW__cardNote",
  "cardRows": "InactiveSection-module-scss-module__Jds8KW__cardRows",
  "cardTitle": "InactiveSection-module-scss-module__Jds8KW__cardTitle",
  "count": "InactiveSection-module-scss-module__Jds8KW__count",
  "grid": "InactiveSection-module-scss-module__Jds8KW__grid",
  "head": "InactiveSection-module-scss-module__Jds8KW__head",
  "list": "InactiveSection-module-scss-module__Jds8KW__list",
  "media": "InactiveSection-module-scss-module__Jds8KW__media",
  "meta": "InactiveSection-module-scss-module__Jds8KW__meta",
  "name": "InactiveSection-module-scss-module__Jds8KW__name",
  "quote": "InactiveSection-module-scss-module__Jds8KW__quote",
  "rank": "InactiveSection-module-scss-module__Jds8KW__rank",
  "row": "InactiveSection-module-scss-module__Jds8KW__row",
  "side": "InactiveSection-module-scss-module__Jds8KW__side",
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

module.exports = JSON.parse("{\"meta\":{\"chatTitle\":\"Детки 🌿 весна 2026 РБ\",\"source\":\"HTML-экспорт Telegram\",\"filesCount\":18,\"generatedAt\":\"2026-12-14T14:36:23.410Z\"},\"summary\":{\"messages\":85962,\"services\":122,\"dateSeps\":361,\"participants\":85,\"bots\":[\"SaluteSpeech Bot\"],\"deleted\":[\"Удалённый аккаунт\"],\"headerMembers\":73,\"firstEventLabel\":\"15 декабря 2025\",\"firstMessageLabel\":\"15 декабря 2025, 11:43:55\",\"lastMessageLabel\":\"14 декабря 2026, 16:58:18\",\"lastMessageAuthor\":\"Esman Karina\",\"spanDays\":365,\"activeDays\":361,\"idleDays\":4,\"avgPerDay\":235.51,\"avgPerActiveDay\":238.12,\"msgsWithText\":80402,\"msgsWithVideo\":2191,\"photoFilesTotal\":5009},\"ranking\":[{\"name\":\"Catherine Kovel\",\"id\":\"812855600\",\"key\":\"id:812855600\",\"count\":8876,\"first\":\"2025-12-20T09:32:32\",\"last\":\"2026-12-14T10:51:08\",\"firstLabel\":\"20 декабря 2025, 09:32\",\"lastLabel\":\"14 декабря 2026, 10:51\",\"lastText\":\"Творог, пюре манго, банан)\",\"lastIsMedia\":false,\"photos\":576,\"isBot\":false,\"rank\":1},{\"name\":\"Кайтс 🌱\",\"id\":\"914101125\",\"key\":\"id:914101125\",\"count\":6484,\"first\":\"2025-12-15T11:47:01\",\"last\":\"2026-12-14T15:45:09\",\"firstLabel\":\"15 декабря 2025, 11:47\",\"lastLabel\":\"14 декабря 2026, 15:45\",\"lastText\":\"Ого не знала это, спасибо!)\",\"lastIsMedia\":false,\"photos\":506,\"isBot\":false,\"rank\":2},{\"name\":\"HANNA 🧬 ❤️ After a storm comes a calm 🧿\",\"id\":\"1384811522\",\"key\":\"id:1384811522\",\"count\":6230,\"first\":\"2026-04-11T19:46:34\",\"last\":\"2026-12-14T16:36:16\",\"firstLabel\":\"11 апреля 2026, 19:46\",\"lastLabel\":\"14 декабря 2026, 16:36\",\"lastText\":\"Нет\",\"lastIsMedia\":false,\"photos\":318,\"isBot\":false,\"rank\":3},{\"name\":\"Мария\",\"id\":\"35424347284\",\"key\":\"id:35424347284\",\"count\":6227,\"first\":\"2025-12-20T13:33:49\",\"last\":\"2026-12-14T01:05:15\",\"firstLabel\":\"20 декабря 2025, 13:33\",\"lastLabel\":\"14 декабря 2026, 01:05\",\"lastText\":\"Так я как представила, что ей так же больно\",\"lastIsMedia\":false,\"photos\":415,\"isBot\":false,\"rank\":4},{\"name\":\"Настя\",\"id\":\"485166479\",\"key\":\"id:485166479\",\"count\":5137,\"first\":\"2025-12-20T10:07:44\",\"last\":\"2026-12-14T16:45:14\",\"firstLabel\":\"20 декабря 2025, 10:07\",\"lastLabel\":\"14 декабря 2026, 16:45\",\"lastText\":\"Ахахах\",\"lastIsMedia\":false,\"photos\":274,\"isBot\":false,\"rank\":5},{\"name\":\"Юльчик\",\"id\":\"966412453\",\"key\":\"id:966412453\",\"count\":4702,\"first\":\"2025-12-20T11:45:02\",\"last\":\"2026-12-14T11:58:13\",\"firstLabel\":\"20 декабря 2025, 11:45\",\"lastLabel\":\"14 декабря 2026, 11:58\",\"lastText\":\"были, купили на размер больше и проблема ушла\",\"lastIsMedia\":false,\"photos\":353,\"isBot\":false,\"rank\":6},{\"name\":\"hanna\",\"id\":\"36677796684\",\"key\":\"id:36677796684\",\"count\":4140,\"first\":\"2025-12-18T18:59:34\",\"last\":\"2026-12-14T16:35:01\",\"firstLabel\":\"18 декабря 2025, 18:59\",\"lastLabel\":\"14 декабря 2026, 16:35\",\"lastText\":\"Он наверное видел как мы открываем и запомнил\",\"lastIsMedia\":false,\"photos\":153,\"isBot\":false,\"rank\":7},{\"name\":\"Юлия\",\"id\":\"743784333\",\"key\":\"id:743784333\",\"count\":3809,\"first\":\"2026-02-12T10:15:24\",\"last\":\"2026-12-14T15:55:25\",\"firstLabel\":\"12 февраля 2026, 10:15\",\"lastLabel\":\"14 декабря 2026, 15:55\",\"lastText\":\"Так а что?) государство не обдуришь 😁\",\"lastIsMedia\":false,\"photos\":79,\"isBot\":false,\"rank\":8},{\"name\":\"Nadya\",\"id\":\"813312360\",\"key\":\"id:813312360\",\"count\":3532,\"first\":\"2026-02-26T23:22:11\",\"last\":\"2026-12-14T09:16:34\",\"firstLabel\":\"26 февраля 2026, 23:22\",\"lastLabel\":\"14 декабря 2026, 09:16\",\"lastText\":\"ИИ постарался\",\"lastIsMedia\":false,\"photos\":70,\"isBot\":false,\"rank\":9},{\"name\":\"Esman Karina\",\"id\":\"626032739\",\"key\":\"id:626032739\",\"count\":3306,\"first\":\"2026-05-13T22:30:16\",\"last\":\"2026-12-14T16:58:18\",\"firstLabel\":\"13 мая 2026, 22:30\",\"lastLabel\":\"14 декабря 2026, 16:58\",\"lastText\":\"А у меня начала болеть адски грудь левая, если учесть ещё температуру 😩 По этому у меня правая в ноль, а левая иногда до краев\",\"lastIsMedia\":false,\"photos\":185,\"isBot\":false,\"rank\":10},{\"name\":\"Ульяна\",\"id\":\"739510709\",\"key\":\"id:739510709\",\"count\":2925,\"first\":\"2026-02-11T14:39:15\",\"last\":\"2026-12-14T16:45:00\",\"firstLabel\":\"11 февраля 2026, 14:39\",\"lastLabel\":\"14 декабря 2026, 16:45\",\"lastText\":\"и фурацилином я тоже не протираю только иногда\",\"lastIsMedia\":false,\"photos\":178,\"isBot\":false,\"rank\":11},{\"name\":\"Дарья Дубова\",\"id\":\"484369116\",\"key\":\"id:484369116\",\"count\":2500,\"first\":\"2025-12-15T12:14:50\",\"last\":\"2026-12-10T14:24:28\",\"firstLabel\":\"15 декабря 2025, 12:14\",\"lastLabel\":\"10 декабря 2026, 14:24\",\"lastText\":\"Ну прелесть 😍😍😍\",\"lastIsMedia\":false,\"photos\":121,\"isBot\":false,\"rank\":12},{\"name\":\"Алёна\",\"id\":null,\"key\":\"name:Алёна\",\"count\":2432,\"first\":\"2026-07-11T20:17:03\",\"last\":\"2026-12-14T16:36:56\",\"firstLabel\":\"11 июля 2026, 20:17\",\"lastLabel\":\"14 декабря 2026, 16:36\",\"lastText\":\"Мы их сильно недооцениваем 🤣\",\"lastIsMedia\":false,\"photos\":265,\"isBot\":false,\"rank\":13},{\"name\":\"Vasilisa Petrova\",\"id\":null,\"key\":\"name:Vasilisa Petrova\",\"count\":2431,\"first\":\"2026-02-12T12:58:26\",\"last\":\"2026-12-12T22:46:09\",\"firstLabel\":\"12 февраля 2026, 12:58\",\"lastLabel\":\"12 декабря 2026, 22:46\",\"lastText\":\"Вот это прикол Я в секонде нашла\",\"lastIsMedia\":false,\"photos\":162,\"isBot\":false,\"rank\":14},{\"name\":\"Ekaterina Stasko\",\"id\":null,\"key\":\"name:Ekaterina Stasko\",\"count\":2357,\"first\":\"2025-12-15T11:47:29\",\"last\":\"2026-12-14T16:46:35\",\"firstLabel\":\"15 декабря 2025, 11:47\",\"lastLabel\":\"14 декабря 2026, 16:46\",\"lastText\":\"Я видела один педиатр говорила что в январе обычно пик гриппа после елок и всяких утренников😭 Поправляйтесь (\",\"lastIsMedia\":false,\"photos\":57,\"isBot\":false,\"rank\":15},{\"name\":\"Анастасия Роловец\",\"id\":\"771296589\",\"key\":\"id:771296589\",\"count\":2262,\"first\":\"2026-03-04T09:40:28\",\"last\":\"2026-11-17T11:27:18\",\"firstLabel\":\"4 марта 2026, 09:40\",\"lastLabel\":\"17 ноября 2026, 11:27\",\"lastText\":\"До 2 лет памперс на ночь получается?\",\"lastIsMedia\":false,\"photos\":215,\"isBot\":false,\"rank\":16},{\"name\":\"карина\",\"id\":null,\"key\":\"name:карина\",\"count\":1309,\"first\":\"2025-12-15T11:58:18\",\"last\":\"2026-12-11T11:58:43\",\"firstLabel\":\"15 декабря 2025, 11:58\",\"lastLabel\":\"11 декабря 2026, 11:58\",\"lastText\":\"Мы так месяц сидели а потом отпустила руки и села норм\",\"lastIsMedia\":false,\"photos\":30,\"isBot\":false,\"rank\":17},{\"name\":\"Настасья\",\"id\":\"36943822768\",\"key\":\"id:36943822768\",\"count\":1276,\"first\":\"2026-07-02T01:29:28\",\"last\":\"2026-12-11T21:51:23\",\"firstLabel\":\"2 июля 2026, 01:29\",\"lastLabel\":\"11 декабря 2026, 21:51\",\"lastText\":\"Про больницу и стационар с детками старше 5 лет\",\"lastIsMedia\":false,\"photos\":61,\"isBot\":false,\"rank\":18},{\"name\":\"Elena\",\"id\":\"462140219\",\"key\":\"id:462140219\",\"count\":1246,\"first\":\"2026-02-27T01:01:20\",\"last\":\"2026-12-14T13:39:37\",\"firstLabel\":\"27 февраля 2026, 01:01\",\"lastLabel\":\"14 декабря 2026, 13:39\",\"lastText\":\"Я Лена, и меня всегда умудрялись называть Аленой 😂\",\"lastIsMedia\":false,\"photos\":69,\"isBot\":false,\"rank\":19},{\"name\":\"Poli\",\"id\":null,\"key\":\"name:Poli\",\"count\":1081,\"first\":\"2026-07-11T11:55:17\",\"last\":\"2026-12-13T23:41:46\",\"firstLabel\":\"11 июля 2026, 11:55\",\"lastLabel\":\"13 декабря 2026, 23:41\",\"lastText\":\"Я не знаю, как прикорм приготовить, а ты с двумя справляешься 🤪\",\"lastIsMedia\":false,\"photos\":46,\"isBot\":false,\"rank\":20},{\"name\":\"Ю.С\",\"id\":null,\"key\":\"name:Ю.С\",\"count\":1045,\"first\":\"2025-12-20T09:34:06\",\"last\":\"2026-11-18T06:38:39\",\"firstLabel\":\"20 декабря 2025, 09:34\",\"lastLabel\":\"18 ноября 2026, 06:38\",\"lastText\":\"Всем привет , девочки нужен совет , что можно подарить на др мальчику на 3 годика ?\",\"lastIsMedia\":false,\"photos\":60,\"isBot\":false,\"rank\":21},{\"name\":\"SaluteSpeech Bot\",\"id\":\"35309150157\",\"key\":\"id:35309150157\",\"count\":1019,\"first\":\"2026-06-25T08:32:05\",\"last\":\"2026-12-14T16:01:01\",\"firstLabel\":\"25 июня 2026, 08:32\",\"lastLabel\":\"14 декабря 2026, 16:01\",\"lastText\":\"Егор варит борщ, ага, морковку добавляем. Дальше что? Угу, свёклу берём. Помидор и чеснок. Осталось груша, чеснок, чеснок, чеснок. Давай, я тебя подержу. Вот он. Опа, молодец, молодец, все.\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":true,\"rank\":22},{\"name\":\"Katerina Dashkovskaya\",\"id\":\"774916410\",\"key\":\"id:774916410\",\"count\":980,\"first\":\"2026-04-09T17:12:48\",\"last\":\"2026-12-14T13:40:55\",\"firstLabel\":\"9 апреля 2026, 17:12\",\"lastLabel\":\"14 декабря 2026, 13:40\",\"lastText\":\"Почему-то ассоциация с фамилией, я Дашковская и новым людям запоминаюсь Дашей\",\"lastIsMedia\":false,\"photos\":50,\"isBot\":false,\"rank\":23},{\"name\":\"Лера\",\"id\":\"747968441\",\"key\":\"id:747968441\",\"count\":973,\"first\":\"2025-12-21T19:21:11\",\"last\":\"2026-12-01T21:49:50\",\"firstLabel\":\"21 декабря 2025, 19:21\",\"lastLabel\":\"1 декабря 2026, 21:49\",\"lastText\":\"Тут больше в плане первых шагов Полезнее тренировать в свободном движении , чем держась за опору\",\"lastIsMedia\":false,\"photos\":77,\"isBot\":false,\"rank\":24},{\"name\":\"Мария Арт\",\"id\":\"420333692\",\"key\":\"id:420333692\",\"count\":849,\"first\":\"2025-12-18T22:34:13\",\"last\":\"2026-12-13T21:46:21\",\"firstLabel\":\"18 декабря 2025, 22:34\",\"lastLabel\":\"13 декабря 2026, 21:46\",\"lastText\":\"Мы иногда так выходим, на моё зимнее пальто ей норм Пол часа максимум. Она за это время третий сон спит.\",\"lastIsMedia\":false,\"photos\":82,\"isBot\":false,\"rank\":25},{\"name\":\"Maryia\",\"id\":\"287226118\",\"key\":\"id:287226118\",\"count\":706,\"first\":\"2026-02-11T21:40:14\",\"last\":\"2026-12-14T13:20:24\",\"firstLabel\":\"11 февраля 2026, 21:40\",\"lastLabel\":\"14 декабря 2026, 13:20\",\"lastText\":\"Ну как, 62 ему Так и моим родителям примерно так же, но мышление, кардинально отличается Прикол конечно про Лизу🙈🙈😂 извини\",\"lastIsMedia\":false,\"photos\":75,\"isBot\":false,\"rank\":26},{\"name\":\"Katerina Rezvinskaya\",\"id\":\"526532153\",\"key\":\"id:526532153\",\"count\":659,\"first\":\"2026-08-24T20:29:41\",\"last\":\"2026-12-12T17:00:05\",\"firstLabel\":\"24 августа 2026, 20:29\",\"lastLabel\":\"12 декабря 2026, 17:00\",\"lastText\":\"А можно ссылку или артикул или просто картинку с сайта?)\",\"lastIsMedia\":false,\"photos\":29,\"isBot\":false,\"rank\":27},{\"name\":\"Варвара\",\"id\":\"795645181\",\"key\":\"id:795645181\",\"count\":568,\"first\":\"2026-02-23T11:02:16\",\"last\":\"2026-12-14T16:42:17\",\"firstLabel\":\"23 февраля 2026, 11:02\",\"lastLabel\":\"14 декабря 2026, 16:42\",\"lastText\":\"Девочки, мой малыш заболел Приходила педиатр, сказала, что ну очень много вызовов Берегите себя и малышей!!!\",\"lastIsMedia\":false,\"photos\":46,\"isBot\":false,\"rank\":28},{\"name\":\"Анастасия Горнак\",\"id\":\"739508848\",\"key\":\"id:739508848\",\"count\":556,\"first\":\"2026-02-11T20:30:09\",\"last\":\"2026-12-13T10:51:13\",\"firstLabel\":\"11 февраля 2026, 20:30\",\"lastLabel\":\"13 декабря 2026, 10:51\",\"lastText\":\"Даже муж не всегда поздравляет, пока я не скажу 😂\",\"lastIsMedia\":false,\"photos\":35,\"isBot\":false,\"rank\":29},{\"name\":\"@pronkostyle Анна Никончик\",\"id\":\"465344380\",\"key\":\"id:465344380\",\"count\":470,\"first\":\"2025-12-20T10:22:04\",\"last\":\"2026-07-08T16:56:01\",\"firstLabel\":\"20 декабря 2025, 10:22\",\"lastLabel\":\"8 июля 2026, 16:56\",\"lastText\":\"Я выше скинула инфо по этой новой вакцине\",\"lastIsMedia\":false,\"photos\":36,\"isBot\":false,\"rank\":30},{\"name\":\"Maria\",\"id\":\"36492991\",\"key\":\"id:36492991\",\"count\":365,\"first\":\"2025-12-18T19:47:19\",\"last\":\"2026-12-03T14:36:34\",\"firstLabel\":\"18 декабря 2025, 19:47\",\"lastLabel\":\"3 декабря 2026, 14:36\",\"lastText\":\"Любовь к книгам больше от деток зависит: кто-то к книгам тянется, кто-то танцует беспрерывно, как на ножки стал)) Аудиосказки начали включать, как только увидели интерес к сказкам, которые я ему читала. Мне кажется года…\",\"lastIsMedia\":false,\"photos\":21,\"isBot\":false,\"rank\":31},{\"name\":\"Nadia\",\"id\":\"405483929\",\"key\":\"id:405483929\",\"count\":357,\"first\":\"2026-08-18T22:05:45\",\"last\":\"2026-12-13T10:10:56\",\"firstLabel\":\"18 августа 2026, 22:05\",\"lastLabel\":\"13 декабря 2026, 10:10\",\"lastText\":\"Ну) просто это, действительно, не просто А рилсов сколько ходит. Так что цените таких бабушек. По большей части никто желанием не горит)\",\"lastIsMedia\":false,\"photos\":11,\"isBot\":false,\"rank\":32},{\"name\":\"Darya Sukhotskaya\",\"id\":null,\"key\":\"name:Darya Sukhotskaya\",\"count\":348,\"first\":\"2026-08-05T17:28:05\",\"last\":\"2026-12-14T15:24:05\",\"firstLabel\":\"5 августа 2026, 17:28\",\"lastLabel\":\"14 декабря 2026, 15:24\",\"lastText\":\"Мы взяли моющий от хаер и пока очень довольны , уже месяц пользуемся и нет никаких нареканий\",\"lastIsMedia\":false,\"photos\":4,\"isBot\":false,\"rank\":33},{\"name\":\"Anna Elizarova\",\"id\":\"941629745\",\"key\":\"id:941629745\",\"count\":345,\"first\":\"2026-06-18T19:06:15\",\"last\":\"2026-12-14T16:44:26\",\"firstLabel\":\"18 июня 2026, 19:06\",\"lastLabel\":\"14 декабря 2026, 16:44\",\"lastText\":\"Выздоравливайте❤️‍🩹 Даже у нас в чате очень много кто сейчас болеет, а по городу так вообще..\",\"lastIsMedia\":false,\"photos\":61,\"isBot\":false,\"rank\":34},{\"name\":\"Анэт\",\"id\":\"1628122603\",\"key\":\"id:1628122603\",\"count\":288,\"first\":\"2025-12-19T06:47:07\",\"last\":\"2026-12-14T12:24:13\",\"firstLabel\":\"19 декабря 2025, 06:47\",\"lastLabel\":\"14 декабря 2026, 12:24\",\"lastText\":\"Это от резинки или мал памперс\",\"lastIsMedia\":false,\"photos\":8,\"isBot\":false,\"rank\":35},{\"name\":\"Ксения\",\"id\":\"451484283\",\"key\":\"id:451484283\",\"count\":272,\"first\":\"2026-10-13T14:46:12\",\"last\":\"2026-12-14T13:47:30\",\"firstLabel\":\"13 октября 2026, 14:46\",\"lastLabel\":\"14 декабря 2026, 13:47\",\"lastText\":\"Бабушка называет Ксеша, меня жутко бесит, как попугая какого-то\",\"lastIsMedia\":false,\"photos\":34,\"isBot\":false,\"rank\":36},{\"name\":\"Alena\",\"id\":\"1848733028\",\"key\":\"id:1848733028\",\"count\":262,\"first\":\"2025-12-15T11:47:57\",\"last\":\"2026-10-27T13:40:30\",\"firstLabel\":\"15 декабря 2025, 11:47\",\"lastLabel\":\"27 октября 2026, 13:40\",\"lastText\":\"В основном развивашки для ребенка. Качели подвесные. Коврики напольные привозила, цена офигенная и качество огонь. Девочки еще попросили заказать вещи для малых. Для дома что-то\",\"lastIsMedia\":false,\"photos\":4,\"isBot\":false,\"rank\":37},{\"name\":\"Dasha\",\"id\":null,\"key\":\"name:Dasha\",\"count\":261,\"first\":\"2026-04-09T14:10:07\",\"last\":\"2026-12-10T00:19:37\",\"firstLabel\":\"9 апреля 2026, 14:10\",\"lastLabel\":\"10 декабря 2026, 00:19\",\"lastText\":\"А сколько общее вб выходит?\",\"lastIsMedia\":false,\"photos\":14,\"isBot\":false,\"rank\":38},{\"name\":\"💃🏻\",\"id\":\"939606986\",\"key\":\"id:939606986\",\"count\":251,\"first\":\"2026-02-20T08:27:16\",\"last\":\"2026-08-15T07:55:17\",\"firstLabel\":\"20 февраля 2026, 08:27\",\"lastLabel\":\"15 августа 2026, 07:55\",\"lastText\":\"Выздоравливайте поскорее ❤️‍🩹\",\"lastIsMedia\":false,\"photos\":9,\"isBot\":false,\"rank\":39},{\"name\":\"Jane\",\"id\":\"650595102\",\"key\":\"id:650595102\",\"count\":233,\"first\":\"2026-04-06T08:37:35\",\"last\":\"2026-12-14T09:18:58\",\"firstLabel\":\"6 апреля 2026, 08:37\",\"lastLabel\":\"14 декабря 2026, 09:18\",\"lastText\":\"Вообще не зашел ребенку Орет с ним и постоянно снимает 🤪\",\"lastIsMedia\":false,\"photos\":5,\"isBot\":false,\"rank\":40},{\"name\":\"Кристина\",\"id\":\"1258935081\",\"key\":\"id:1258935081\",\"count\":231,\"first\":\"2025-12-18T15:50:15\",\"last\":\"2026-12-14T16:31:09\",\"firstLabel\":\"18 декабря 2025, 15:50\",\"lastLabel\":\"14 декабря 2026, 16:31\",\"lastText\":\"Ждемс , да )\",\"lastIsMedia\":false,\"photos\":21,\"isBot\":false,\"rank\":41},{\"name\":\"Svetlana\",\"id\":null,\"key\":\"name:Svetlana\",\"count\":208,\"first\":\"2025-12-15T11:43:55\",\"last\":\"2026-08-30T22:17:20\",\"firstLabel\":\"15 декабря 2025, 11:43\",\"lastLabel\":\"30 августа 2026, 22:17\",\"lastText\":\"Отличный стульчик. И ели в нем и поделки делали, пластилины, краски . Потом помыл целиком и все ок. Моя лет до 2 в нем сидела. Столик снимается, можно к общему столу приставлять. И из него не так просто вылезть самостоя…\",\"lastIsMedia\":false,\"photos\":12,\"isBot\":false,\"rank\":42},{\"name\":\"Екатерина🪷\",\"id\":null,\"key\":\"name:Екатерина🪷\",\"count\":199,\"first\":\"2026-07-31T10:36:28\",\"last\":\"2026-12-12T18:20:20\",\"firstLabel\":\"31 июля 2026, 10:36\",\"lastLabel\":\"12 декабря 2026, 18:20\",\"lastText\":\"Да Можешь все лекарства проверять https://e-lactation.ru\",\"lastIsMedia\":false,\"photos\":12,\"isBot\":false,\"rank\":43},{\"name\":\"Мария Никитина\",\"id\":\"1344082467\",\"key\":\"id:1344082467\",\"count\":190,\"first\":\"2026-03-24T13:55:46\",\"last\":\"2026-12-13T14:04:18\",\"firstLabel\":\"24 марта 2026, 13:55\",\"lastLabel\":\"13 декабря 2026, 14:04\",\"lastText\":\"вот я тоже не из тех кто может просить, ну не могу я сказать придите помогите🤷‍♀️ Но благо свекровь всегда предлагает (они близко живут), давай приду приготовлю что-нибудь или с Алёнкой посижу ты дела поделаешь, если е…\",\"lastIsMedia\":false,\"photos\":7,\"isBot\":false,\"rank\":44},{\"name\":\"Iryna\",\"id\":\"36066659296\",\"key\":\"id:36066659296\",\"count\":186,\"first\":\"2025-12-18T18:31:26\",\"last\":\"2026-10-14T10:19:42\",\"firstLabel\":\"18 декабря 2025, 18:31\",\"lastLabel\":\"14 октября 2026, 10:19\",\"lastText\":\"Каждый день пусть будет наполнен счастьем и задорным смехом Ваших крошек 🫶\",\"lastIsMedia\":false,\"photos\":11,\"isBot\":false,\"rank\":45},{\"name\":\"Anna Kalinina\",\"id\":\"1474800924\",\"key\":\"id:1474800924\",\"count\":173,\"first\":\"2026-04-26T19:05:32\",\"last\":\"2026-12-14T16:45:27\",\"firstLabel\":\"26 апреля 2026, 19:05\",\"lastLabel\":\"14 декабря 2026, 16:45\",\"lastText\":\"Стаселько в экомедсервисе - читала в тредсе , что кому-то помогла и как раз на следующий день было окошко\",\"lastIsMedia\":false,\"photos\":5,\"isBot\":false,\"rank\":46},{\"name\":\"Natallia\",\"id\":null,\"key\":\"name:Natallia\",\"count\":151,\"first\":\"2025-12-20T21:40:43\",\"last\":\"2026-12-14T13:23:47\",\"firstLabel\":\"20 декабря 2025, 21:40\",\"lastLabel\":\"14 декабря 2026, 13:23\",\"lastText\":\"Можно позвонить в общество защиты прав потребителей, они подскажут как правильно поступить в ситуации. Я обращалась как-то, меня сориентировали что делать. Была ситуация с WB, не оформляли возврат, хотя это был заводско…\",\"lastIsMedia\":false,\"photos\":7,\"isBot\":false,\"rank\":47},{\"name\":\"Юлия\",\"id\":\"1293980871\",\"key\":\"id:1293980871\",\"count\":133,\"first\":\"2026-02-27T15:47:33\",\"last\":\"2026-12-14T15:29:57\",\"firstLabel\":\"27 февраля 2026, 15:47\",\"lastLabel\":\"14 декабря 2026, 15:29\",\"lastText\":\"Добавь и нас Саша 16.04)\",\"lastIsMedia\":false,\"photos\":8,\"isBot\":false,\"rank\":48},{\"name\":\"Hrytsanok Irina\",\"id\":\"1012196083\",\"key\":\"id:1012196083\",\"count\":131,\"first\":\"2025-12-19T15:21:31\",\"last\":\"2026-10-11T10:13:32\",\"firstLabel\":\"19 декабря 2025, 15:21\",\"lastLabel\":\"11 октября 2026, 10:13\",\"lastText\":\"фото\",\"lastIsMedia\":true,\"photos\":21,\"isBot\":false,\"rank\":49},{\"name\":\"Анастасия Нежевец\",\"id\":\"833873686\",\"key\":\"id:833873686\",\"count\":127,\"first\":\"2026-04-25T07:10:32\",\"last\":\"2026-12-14T14:26:22\",\"firstLabel\":\"25 апреля 2026, 07:10\",\"lastLabel\":\"14 декабря 2026, 14:26\",\"lastText\":\"Я в шоке просто. Я 5 лет отдавала всю зп на врачей, чтобы забеременеть, а тут еще на тебе, -30%\",\"lastIsMedia\":false,\"photos\":18,\"isBot\":false,\"rank\":50},{\"name\":\"Ma Chérie\",\"id\":null,\"key\":\"name:Ma Chérie\",\"count\":107,\"first\":\"2026-06-14T23:08:44\",\"last\":\"2026-12-14T13:50:36\",\"firstLabel\":\"14 июня 2026, 23:08\",\"lastLabel\":\"14 декабря 2026, 13:50\",\"lastText\":\"А вот так пол жизни называют , на работе особенно все , но я привыкла ) и мне как-то нет разницы ) Наверное Оксана слишком официально ) но там мамина мама, мама хотела назвать Ксюшей, бабушка была против, так как это ру…\",\"lastIsMedia\":false,\"photos\":16,\"isBot\":false,\"rank\":51},{\"name\":\"Alena\",\"id\":\"222158899\",\"key\":\"id:222158899\",\"count\":104,\"first\":\"2025-12-15T13:19:55\",\"last\":\"2026-12-14T15:38:13\",\"firstLabel\":\"15 декабря 2025, 13:19\",\"lastLabel\":\"14 декабря 2026, 15:38\",\"lastText\":\"Это хорошо. Потестишь дома и будешь знать наверняка. Главное помни, что гарантия на товар продлевается на то время, которое товар находился в ремонте. Так что несколько доп дней у тебя в запасе будет если что Но будем н…\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":52},{\"name\":\"Оксана Чернявская\",\"id\":\"704830536\",\"key\":\"id:704830536\",\"count\":102,\"first\":\"2026-06-15T07:49:45\",\"last\":\"2026-12-02T13:35:03\",\"firstLabel\":\"15 июня 2026, 07:49\",\"lastLabel\":\"2 декабря 2026, 13:35\",\"lastText\":\"фото\",\"lastIsMedia\":true,\"photos\":13,\"isBot\":false,\"rank\":53},{\"name\":\"Вера\",\"id\":\"37012190652\",\"key\":\"id:37012190652\",\"count\":93,\"first\":\"2026-03-22T22:51:03\",\"last\":\"2026-12-14T09:24:14\",\"firstLabel\":\"22 марта 2026, 22:51\",\"lastLabel\":\"14 декабря 2026, 09:24\",\"lastText\":\"Добавь меня тоже 😅Егор 12.04\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":54},{\"name\":\"Надежда Литвинова\",\"id\":\"446633098\",\"key\":\"id:446633098\",\"count\":87,\"first\":\"2026-02-24T10:40:17\",\"last\":\"2026-10-14T11:57:30\",\"firstLabel\":\"24 февраля 2026, 10:40\",\"lastLabel\":\"14 октября 2026, 11:57\",\"lastText\":\"фото\",\"lastIsMedia\":true,\"photos\":5,\"isBot\":false,\"rank\":55},{\"name\":\"Nasta\",\"id\":\"108288237\",\"key\":\"id:108288237\",\"count\":76,\"first\":\"2026-02-12T18:12:24\",\"last\":\"2026-11-11T20:36:01\",\"firstLabel\":\"12 февраля 2026, 18:12\",\"lastLabel\":\"11 ноября 2026, 20:36\",\"lastText\":\"По поводу скорой, смотри, насколько беспокойный малыш. Если плохо себя чувствует и сильно капризный, лучше съездить, побыть под контролем врачей, а потом написать отказ, как температура стабилизируется и пойдете на попр…\",\"lastIsMedia\":false,\"photos\":6,\"isBot\":false,\"rank\":56},{\"name\":\"Яночка 🩵🩵🩵\",\"id\":null,\"key\":\"name:Яночка 🩵🩵🩵\",\"count\":67,\"first\":\"2026-07-02T15:51:57\",\"last\":\"2026-12-13T11:17:33\",\"firstLabel\":\"2 июля 2026, 15:51\",\"lastLabel\":\"13 декабря 2026, 11:17\",\"lastText\":\"Спасибо 🙏 ты тоже держись 💪\",\"lastIsMedia\":false,\"photos\":17,\"isBot\":false,\"rank\":57},{\"name\":\"Nastya\",\"id\":null,\"key\":\"name:Nastya\",\"count\":63,\"first\":\"2025-12-20T09:49:51\",\"last\":\"2026-11-29T01:50:21\",\"firstLabel\":\"20 декабря 2025, 09:49\",\"lastLabel\":\"29 ноября 2026, 01:50\",\"lastText\":\"А как это сделать?\",\"lastIsMedia\":false,\"photos\":2,\"isBot\":false,\"rank\":58},{\"name\":\"Виктория Маляр\",\"id\":\"841456739\",\"key\":\"id:841456739\",\"count\":62,\"first\":\"2025-12-19T15:24:19\",\"last\":\"2026-05-03T20:59:24\",\"firstLabel\":\"19 декабря 2025, 15:24\",\"lastLabel\":\"3 мая 2026, 20:59\",\"lastText\":\"Если что пишите в личку👌\",\"lastIsMedia\":false,\"photos\":8,\"isBot\":false,\"rank\":59},{\"name\":\"Валерия\",\"id\":\"870629601\",\"key\":\"id:870629601\",\"count\":58,\"first\":\"2026-09-25T13:10:35\",\"last\":\"2026-12-07T13:39:13\",\"firstLabel\":\"25 сентября 2026, 13:10\",\"lastLabel\":\"7 декабря 2026, 13:39\",\"lastText\":\"Блин, я думала только мои все салом хотят накормить…\",\"lastIsMedia\":false,\"photos\":17,\"isBot\":false,\"rank\":60},{\"name\":\"Александра\",\"id\":\"775116567\",\"key\":\"id:775116567\",\"count\":39,\"first\":\"2026-08-21T09:41:36\",\"last\":\"2026-12-14T11:31:55\",\"firstLabel\":\"21 августа 2026, 09:41\",\"lastLabel\":\"14 декабря 2026, 11:31\",\"lastText\":\"Спасибо)) С мужем только на нем и сошлись, а окончательно выбрали только, когда ехали в роддом\",\"lastIsMedia\":false,\"photos\":1,\"isBot\":false,\"rank\":61},{\"name\":\"Анастасия\",\"id\":null,\"key\":\"name:Анастасия\",\"count\":39,\"first\":\"2026-01-11T19:23:02\",\"last\":\"2026-02-21T14:54:28\",\"firstLabel\":\"11 января 2026, 19:23\",\"lastLabel\":\"21 февраля 2026, 14:54\",\"lastText\":\"Короче я почитала и еще спросила у врача, это детеныш там так играет или с пуповиной или же он может так делать при испуге или же от резкого движения и из за вод дает вибрацию ☺️\",\"lastIsMedia\":false,\"photos\":2,\"isBot\":false,\"rank\":62},{\"name\":\"Дарья Дмитриевна\",\"id\":\"2082270528\",\"key\":\"id:2082270528\",\"count\":36,\"first\":\"2026-01-02T09:26:14\",\"last\":\"2026-12-11T22:02:15\",\"firstLabel\":\"2 января 2026, 09:26\",\"lastLabel\":\"11 декабря 2026, 22:02\",\"lastText\":\"спасибо.\",\"lastIsMedia\":false,\"photos\":3,\"isBot\":false,\"rank\":63},{\"name\":\"екатерина\",\"id\":\"1393977231\",\"key\":\"id:1393977231\",\"count\":29,\"first\":\"2026-03-23T22:28:21\",\"last\":\"2026-10-30T16:56:58\",\"firstLabel\":\"23 марта 2026, 22:28\",\"lastLabel\":\"30 октября 2026, 16:56\",\"lastText\":\"Спасибо\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":64},{\"name\":\"Лина\",\"id\":\"35791776822\",\"key\":\"id:35791776822\",\"count\":26,\"first\":\"2025-12-27T17:26:19\",\"last\":\"2026-02-08T14:57:58\",\"firstLabel\":\"27 декабря 2025, 17:26\",\"lastLabel\":\"8 февраля 2026, 14:57\",\"lastText\":\"Поэтому я думаю , пару бодиков или чего-то другого 50 размера взять ничего страшного)\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":65},{\"name\":\"Виктория Ткачева\",\"id\":\"836223176\",\"key\":\"id:836223176\",\"count\":25,\"first\":\"2026-06-14T22:27:33\",\"last\":\"2026-06-19T07:49:00\",\"firstLabel\":\"14 июня 2026, 22:27\",\"lastLabel\":\"19 июня 2026, 07:49\",\"lastText\":\"Мой ночью переворачивается уже второй раз и не на бок ,а лицом в кроватьа назад не может пока с живота вернуться,рановато как бы в 2,5 месяца.А так да со спины на бок и с бока на спину и сам голову ворочает уже во сне и…\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":66},{\"name\":\"Алеся Горбатенко\",\"id\":\"36374217668\",\"key\":\"id:36374217668\",\"count\":24,\"first\":\"2026-10-13T14:28:58\",\"last\":\"2026-10-13T16:45:15\",\"firstLabel\":\"13 октября 2026, 14:28\",\"lastLabel\":\"13 октября 2026, 16:45\",\"lastText\":\"конечно покину, мне не актуально спасибо, что попытались обойти острые углы👍\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":67},{\"name\":\"Mary_lk\",\"id\":\"697428402\",\"key\":\"id:697428402\",\"count\":23,\"first\":\"2026-03-17T10:51:11\",\"last\":\"2026-06-21T00:38:57\",\"firstLabel\":\"17 марта 2026, 10:51\",\"lastLabel\":\"21 июня 2026, 00:38\",\"lastText\":\"Мы были на пляже, я первый раз наконец-то этим летом поплавала вдоволь. Муж с малышкой в теньке отдыхали на берегу под деревьями, вокруг видела несколько семей с колясками с малышами приблизительно как мы))\",\"lastIsMedia\":false,\"photos\":1,\"isBot\":false,\"rank\":68},{\"name\":\"Anastasiya\",\"id\":null,\"key\":\"name:Anastasiya\",\"count\":18,\"first\":\"2026-05-15T15:46:25\",\"last\":\"2026-07-25T16:46:01\",\"firstLabel\":\"15 мая 2026, 15:46\",\"lastLabel\":\"25 июля 2026, 16:46\",\"lastText\":\"Спасибо большое )\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":69},{\"name\":\"Lily Roi\",\"id\":null,\"key\":\"name:Lily Roi\",\"count\":18,\"first\":\"2026-02-16T14:16:31\",\"last\":\"2026-12-14T01:18:04\",\"firstLabel\":\"16 февраля 2026, 14:16\",\"lastLabel\":\"14 декабря 2026, 01:18\",\"lastText\":\"Привет! Не знаю, может уже скидывал кто в чат. Бот пишет, когда в Минске к врачу освобождается запись (кто-то отменил приём). Бесплатно, ничего не просит. https://t.me/free_okoshki_bot\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":70},{\"name\":\"Удалённый аккаунт\",\"id\":null,\"key\":\"name:Удалённый аккаунт\",\"count\":14,\"first\":\"2026-01-22T20:08:56\",\"last\":\"2026-04-22T14:30:28\",\"firstLabel\":\"22 января 2026, 20:08\",\"lastLabel\":\"22 апреля 2026, 14:30\",\"lastText\":\"Девочки привет. Кто рожал в Минске в 6 роддоме? Какую смесь дают новорожденным?\",\"lastIsMedia\":false,\"photos\":2,\"isBot\":false,\"rank\":71},{\"name\":\"Antonina Kuleshova\",\"id\":\"688893707\",\"key\":\"id:688893707\",\"count\":12,\"first\":\"2026-03-17T22:06:36\",\"last\":\"2026-06-17T14:04:04\",\"firstLabel\":\"17 марта 2026, 22:06\",\"lastLabel\":\"17 июня 2026, 14:04\",\"lastText\":\"У всех по-разному. Мне сказали, что будет приходить 25 числа (зп у нас 3)\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":72},{\"name\":\"Natalie Zharskaya\",\"id\":\"493375430\",\"key\":\"id:493375430\",\"count\":8,\"first\":\"2026-04-10T09:09:00\",\"last\":\"2026-04-21T17:11:19\",\"firstLabel\":\"10 апреля 2026, 09:09\",\"lastLabel\":\"21 апреля 2026, 17:11\",\"lastText\":\"Поздравляю! 🌸 Какая замечательная история родов, очень воодушевляет!\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":73},{\"name\":\"Наталья\",\"id\":\"449012512\",\"key\":\"id:449012512\",\"count\":7,\"first\":\"2026-02-15T12:51:19\",\"last\":\"2026-05-06T11:29:57\",\"firstLabel\":\"15 февраля 2026, 12:51\",\"lastLabel\":\"6 мая 2026, 11:29\",\"lastText\":\"Я еще в ожидании🐥\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":74},{\"name\":\"Алина🌸\",\"id\":\"1279716760\",\"key\":\"id:1279716760\",\"count\":5,\"first\":\"2026-12-13T23:23:14\",\"last\":\"2026-12-13T23:39:57\",\"firstLabel\":\"13 декабря 2026, 23:23\",\"lastLabel\":\"13 декабря 2026, 23:39\",\"lastText\":\"Близко)\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":75},{\"name\":\"лисичка\",\"id\":\"1349009851\",\"key\":\"id:1349009851\",\"count\":4,\"first\":\"2025-12-27T12:13:25\",\"last\":\"2026-02-04T20:22:09\",\"firstLabel\":\"27 декабря 2025, 12:13\",\"lastLabel\":\"4 февраля 2026, 20:22\",\"lastText\":\"10 дней только фсзн может ответ давать на ваш среднедневной заработок, без ответа Фонда компания вам не перечислит\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":76},{\"name\":\"юлия М\",\"id\":null,\"key\":\"name:юлия М\",\"count\":4,\"first\":\"2026-06-16T10:54:04\",\"last\":\"2026-06-18T17:41:03\",\"firstLabel\":\"16 июня 2026, 10:54\",\"lastLabel\":\"18 июня 2026, 17:41\",\"lastText\":\"Девушки, а какие коврики брали для малышариков?\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":77},{\"name\":\"Наталья ..\",\"id\":null,\"key\":\"name:Наталья ..\",\"count\":3,\"first\":\"2026-05-05T13:36:54\",\"last\":\"2026-05-05T13:39:27\",\"firstLabel\":\"5 мая 2026, 13:36\",\"lastLabel\":\"5 мая 2026, 13:39\",\"lastText\":\"С перепадами такими резкими температуры очень сложно(((\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":78},{\"name\":\"𝑪𝒊𝒏𝒏𝒂𝒎𝒐𝒏𝓴𝒂\",\"id\":null,\"key\":\"name:𝑪𝒊𝒏𝒏𝒂𝒎𝒐𝒏𝓴𝒂\",\"count\":3,\"first\":\"2026-12-04T16:34:14\",\"last\":\"2026-12-10T12:12:01\",\"firstLabel\":\"4 декабря 2026, 16:34\",\"lastLabel\":\"10 декабря 2026, 12:12\",\"lastText\":\"Вводили ее Уле в прикорм, аллергии не было?)\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":79},{\"name\":\"Марина\",\"id\":\"35542476682\",\"key\":\"id:35542476682\",\"count\":2,\"first\":\"2026-04-01T11:53:27\",\"last\":\"2026-04-01T12:07:52\",\"firstLabel\":\"1 апреля 2026, 11:53\",\"lastLabel\":\"1 апреля 2026, 12:07\",\"lastText\":\"Ребёнок был здоров?\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":80},{\"name\":\"Yana\",\"id\":null,\"key\":\"name:Yana\",\"count\":2,\"first\":\"2026-08-08T20:42:44\",\"last\":\"2026-08-08T21:11:12\",\"firstLabel\":\"8 августа 2026, 20:42\",\"lastLabel\":\"8 августа 2026, 21:11\",\"lastText\":\"Да, живем в Сухарево)\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":81},{\"name\":\"Диана Весна\",\"id\":\"747947970\",\"key\":\"id:747947970\",\"count\":1,\"first\":\"2026-09-16T03:31:13\",\"last\":\"2026-09-16T03:31:13\",\"firstLabel\":\"16 сентября 2026, 03:31\",\"lastLabel\":\"16 сентября 2026, 03:31\",\"lastText\":\"Девочки привет Кто начал прикорм уже? Пупсику почти 5 месяцев Обычно только утром пробуем что-то новое и все Дальше смесь весь день Можно ли уже увеличивать прикорм, в обед давать подъесть ? И еще, купаете малышей на жи…\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":82},{\"name\":\"Светлана Орловская\",\"id\":\"363169173\",\"key\":\"id:363169173\",\"count\":1,\"first\":\"2026-05-05T12:35:13\",\"last\":\"2026-05-05T12:35:13\",\"firstLabel\":\"5 мая 2026, 12:35\",\"lastLabel\":\"5 мая 2026, 12:35\",\"lastText\":\"Здравствуйте) чат просто затерялся среди множества других )) Мы родили 01.04))) сегодня вот был первый прием в поликлинике)))\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":83},{\"name\":\"Фея Мамлайф\",\"id\":\"38240177262\",\"key\":\"id:38240177262\",\"count\":1,\"first\":\"2026-04-15T22:03:09\",\"last\":\"2026-04-15T22:03:09\",\"firstLabel\":\"15 апреля 2026, 22:03\",\"lastLabel\":\"15 апреля 2026, 22:03\",\"lastText\":\"Ох, эти роддома! Или как Юля таз лечила и чуть не родила от нервов! День в чате \\\"Детки апрель 2026 РБ\\\" начался с поздравлений! Catherine Kovel, Надежда Литвинова и другие радостно приветствовали Nadya с рождением малыша…\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":84},{\"name\":\"Diana Amelina\",\"id\":null,\"key\":\"name:Diana Amelina\",\"count\":1,\"first\":\"2026-02-12T00:16:11\",\"last\":\"2026-02-12T00:16:11\",\"firstLabel\":\"12 февраля 2026, 00:16\",\"lastLabel\":\"12 февраля 2026, 00:16\",\"lastText\":\"Всем привет 🤝. Девочки, кто в каком роддоме рожать будет ?) Возможно эт уже обсуждали. Я новенькая просто )\",\"lastIsMedia\":false,\"photos\":0,\"isBot\":false,\"rank\":85}],\"joins\":[{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"hanna\"],\"date\":\"2025-12-18\",\"dateLabel\":\"18 декабря 2025\",\"time\":\"18:53\",\"text\":\"Дарья Дмитриевна пригласил(а) hanna\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Мария Арт\"],\"date\":\"2025-12-18\",\"dateLabel\":\"18 декабря 2025\",\"time\":\"19:04\",\"text\":\"Дарья Дмитриевна пригласил(а) Мария Арт\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Виктория Маляр\"],\"date\":\"2025-12-19\",\"dateLabel\":\"19 декабря 2025\",\"time\":\"15:20\",\"text\":\"Виктория Маляр вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Наталья ..\"],\"date\":\"2025-12-19\",\"dateLabel\":\"19 декабря 2025\",\"time\":\"20:50\",\"text\":\"Наталья .. вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Nastya\"],\"date\":\"2025-12-19\",\"dateLabel\":\"19 декабря 2025\",\"time\":\"23:45\",\"text\":\"Nastya вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Ю.С\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"09:32\",\"text\":\"Ю.С вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Catherine Kovel\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"09:32\",\"text\":\"Catherine Kovel вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Настя\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"10:06\",\"text\":\"Настя вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"@pronkostyle Анна Никончик\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"10:19\",\"text\":\"@pronkostyle Анна Никончик вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Юльчик\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"11:14\",\"text\":\"Юльчик вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Мария\"],\"date\":\"2025-12-20\",\"dateLabel\":\"20 декабря 2025\",\"time\":\"12:41\",\"text\":\"Мария вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"карина\",\"who\":[\"Лера\"],\"date\":\"2025-12-21\",\"dateLabel\":\"21 декабря 2025\",\"time\":\"12:37\",\"text\":\"карина пригласил(а) Лера\"},{\"type\":\"invite\",\"inviter\":\"карина\",\"who\":[\"Лина\"],\"date\":\"2025-12-26\",\"dateLabel\":\"26 декабря 2025\",\"time\":\"11:53\",\"text\":\"карина пригласил(а) Лина\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"лисичка\"],\"date\":\"2025-12-26\",\"dateLabel\":\"26 декабря 2025\",\"time\":\"15:58\",\"text\":\"лисичка вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"карина\",\"who\":[\"Анастасия\"],\"date\":\"2026-01-11\",\"dateLabel\":\"11 января 2026\",\"time\":\"19:21\",\"text\":\"карина пригласил(а) Анастасия\"},{\"type\":\"invite\",\"inviter\":\"карина\",\"who\":[\"Вера\"],\"date\":\"2026-01-12\",\"dateLabel\":\"12 января 2026\",\"time\":\"13:12\",\"text\":\"карина пригласил(а) Вера\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Надежда Pchorka\"],\"date\":\"2026-01-23\",\"dateLabel\":\"23 января 2026\",\"time\":\"19:55\",\"text\":\"Надежда Pchorka вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"карина\",\"who\":[\"Юлия\"],\"date\":\"2026-02-09\",\"dateLabel\":\"9 февраля 2026\",\"time\":\"18:45\",\"text\":\"карина пригласил(а) Юлия\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Ульяна\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"14:37\",\"text\":\"Кайтс 🌱 пригласил(а) Ульяна\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Maryia\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"20:03\",\"text\":\"Кайтс 🌱 пригласил(а) Maryia\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Горнак\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"20:30\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Горнак\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Юлия\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"20:55\",\"text\":\"Кайтс 🌱 пригласил(а) Юлия\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Iriska\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"20:55\",\"text\":\"Кайтс 🌱 пригласил(а) Iriska\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Наталья\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"22:18\",\"text\":\"Кайтс 🌱 пригласил(а) Наталья\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Бекиш\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"22:18\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Бекиш\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Diana Amelina\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"22:30\",\"text\":\"Кайтс 🌱 пригласил(а) Diana Amelina\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Nasta\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"23:04\",\"text\":\"Кайтс 🌱 пригласил(а) Nasta\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Lily Roi\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"23:25\",\"text\":\"Кайтс 🌱 пригласил(а) Lily Roi\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Надежда Литвинова\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"10:15\",\"text\":\"Кайтс 🌱 пригласил(а) Надежда Литвинова\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Кристина\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"10:33\",\"text\":\"Кайтс 🌱 пригласил(а) Кристина\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Светлана Орловская\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"11:56\",\"text\":\"Кайтс 🌱 пригласил(а) Светлана Орловская\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Vasilisa Petrova\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"11:56\",\"text\":\"Кайтс 🌱 пригласил(а) Vasilisa Petrova\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"екатерина\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"13:22\",\"text\":\"екатерина вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Шалабодова\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"21:54\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Шалабодова\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"💃🏻\"],\"date\":\"2026-02-13\",\"dateLabel\":\"13 февраля 2026\",\"time\":\"12:01\",\"text\":\"💃🏻 вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Natalie Zharskaya\"],\"date\":\"2026-02-17\",\"dateLabel\":\"17 февраля 2026\",\"time\":\"14:33\",\"text\":\"Дарья Дмитриевна пригласил(а) Natalie Zharskaya\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Варвара\"],\"date\":\"2026-02-19\",\"dateLabel\":\"19 февраля 2026\",\"time\":\"11:50\",\"text\":\"Дарья Дмитриевна пригласил(а) Варвара\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Elena\"],\"date\":\"2026-02-23\",\"dateLabel\":\"23 февраля 2026\",\"time\":\"19:25\",\"text\":\"Дарья Дмитриевна пригласил(а) Elena\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Mary_lk\"],\"date\":\"2026-02-26\",\"dateLabel\":\"26 февраля 2026\",\"time\":\"23:22\",\"text\":\"Кайтс 🌱 пригласил(а) Mary_lk\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Nadya\"],\"date\":\"2026-02-26\",\"dateLabel\":\"26 февраля 2026\",\"time\":\"23:22\",\"text\":\"Кайтс 🌱 пригласил(а) Nadya\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Antonina Kuleshova\"],\"date\":\"2026-02-28\",\"dateLabel\":\"28 февраля 2026\",\"time\":\"23:25\",\"text\":\"Дарья Дмитриевна пригласил(а) Antonina Kuleshova\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Роловец\"],\"date\":\"2026-03-02\",\"dateLabel\":\"2 марта 2026\",\"time\":\"18:50\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Роловец\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Мария Никитина\"],\"date\":\"2026-03-18\",\"dateLabel\":\"18 марта 2026\",\"time\":\"11:57\",\"text\":\"Дарья Дмитриевна пригласил(а) Мария Никитина\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Ангелина Третьяк\"],\"date\":\"2026-03-19\",\"dateLabel\":\"19 марта 2026\",\"time\":\"10:25\",\"text\":\"Дарья Дмитриевна пригласил(а) Ангелина Третьяк\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Марина\"],\"date\":\"2026-03-24\",\"dateLabel\":\"24 марта 2026\",\"time\":\"17:01\",\"text\":\"Дарья Дмитриевна пригласил(а) Марина\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Dasha\"],\"date\":\"2026-04-05\",\"dateLabel\":\"5 апреля 2026\",\"time\":\"11:18\",\"text\":\"Dasha вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Jane\"],\"date\":\"2026-04-05\",\"dateLabel\":\"5 апреля 2026\",\"time\":\"11:56\",\"text\":\"Кайтс 🌱 пригласил(а) Jane\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Kitti\"],\"date\":\"2026-04-05\",\"dateLabel\":\"5 апреля 2026\",\"time\":\"16:00\",\"text\":\"Кайтс 🌱 пригласил(а) Kitti\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Anastasiya\"],\"date\":\"2026-04-05\",\"dateLabel\":\"5 апреля 2026\",\"time\":\"20:13\",\"text\":\"Кайтс 🌱 пригласил(а) Anastasiya\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Katerina Dashkovskaya\"],\"date\":\"2026-04-07\",\"dateLabel\":\"7 апреля 2026\",\"time\":\"16:35\",\"text\":\"Кайтс 🌱 пригласил(а) Katerina Dashkovskaya\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Kate Vashkovets\"],\"date\":\"2026-04-08\",\"dateLabel\":\"8 апреля 2026\",\"time\":\"21:09\",\"text\":\"Кайтс 🌱 пригласил(а) Kate Vashkovets\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"HANNA 🧬 ❤️ After a storm comes a calm 🧿\"],\"date\":\"2026-04-11\",\"dateLabel\":\"11 апреля 2026\",\"time\":\"17:41\",\"text\":\"Кайтс 🌱 пригласил(а) HANNA 🧬 ❤️ After a storm comes a calm 🧿\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Фея Мамлайф\"],\"date\":\"2026-04-14\",\"dateLabel\":\"14 апреля 2026\",\"time\":\"22:38\",\"text\":\"Кайтс 🌱 пригласил(а) Фея Мамлайф\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Anna Kalinina\"],\"date\":\"2026-04-23\",\"dateLabel\":\"23 апреля 2026\",\"time\":\"12:18\",\"text\":\"Дарья Дмитриевна пригласил(а) Anna Kalinina\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Каролина Стельмах\"],\"date\":\"2026-05-11\",\"dateLabel\":\"11 мая 2026\",\"time\":\"17:07\",\"text\":\"Дарья Дмитриевна пригласил(а) Каролина Стельмах\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Esman Karina\"],\"date\":\"2026-05-13\",\"dateLabel\":\"13 мая 2026\",\"time\":\"21:22\",\"text\":\"Дарья Дмитриевна пригласил(а) Esman Karina\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Ангел\"],\"date\":\"2026-06-05\",\"dateLabel\":\"5 июня 2026\",\"time\":\"12:02\",\"text\":\"Ангел вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Оксана Чернявская\"],\"date\":\"2026-06-12\",\"dateLabel\":\"12 июня 2026\",\"time\":\"13:34\",\"text\":\"Кайтс 🌱 пригласил(а) Оксана Чернявская\"},{\"type\":\"invite\",\"inviter\":\"Кристина\",\"who\":[\"Ma Chérie\"],\"date\":\"2026-06-14\",\"dateLabel\":\"14 июня 2026\",\"time\":\"17:27\",\"text\":\"Кристина пригласил(а) Ma Chérie\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Виктория Ткачева\"],\"date\":\"2026-06-14\",\"dateLabel\":\"14 июня 2026\",\"time\":\"22:05\",\"text\":\"Кайтс 🌱 пригласил(а) Виктория Ткачева\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Anna Elizarova\"],\"date\":\"2026-06-15\",\"dateLabel\":\"15 июня 2026\",\"time\":\"13:37\",\"text\":\"Кайтс 🌱 пригласил(а) Anna Elizarova\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"юлия М\"],\"date\":\"2026-06-16\",\"dateLabel\":\"16 июня 2026\",\"time\":\"10:51\",\"text\":\"юлия М вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Alena\",\"who\":[\"SaluteSpeech Bot\"],\"date\":\"2026-06-25\",\"dateLabel\":\"25 июня 2026\",\"time\":\"08:31\",\"text\":\"Alena пригласил(а) SaluteSpeech Bot\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Настасья\"],\"date\":\"2026-07-02\",\"dateLabel\":\"2 июля 2026\",\"time\":\"01:21\",\"text\":\"Настасья вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Настя\",\"who\":[\"Яночка 🩵🩵🩵\"],\"date\":\"2026-07-02\",\"dateLabel\":\"2 июля 2026\",\"time\":\"15:15\",\"text\":\"Настя пригласил(а) Яночка 🩵🩵🩵\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Poli\"],\"date\":\"2026-07-08\",\"dateLabel\":\"8 июля 2026\",\"time\":\"18:18\",\"text\":\"Дарья Дмитриевна пригласил(а) Poli\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Алёна\"],\"date\":\"2026-07-11\",\"dateLabel\":\"11 июля 2026\",\"time\":\"18:32\",\"text\":\"Алёна вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Диана Весна\"],\"date\":\"2026-07-21\",\"dateLabel\":\"21 июля 2026\",\"time\":\"11:17\",\"text\":\"Диана Весна вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Екатерина🪷\"],\"date\":\"2026-07-21\",\"dateLabel\":\"21 июля 2026\",\"time\":\"13:44\",\"text\":\"Екатерина🪷 вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Александра\"],\"date\":\"2026-07-21\",\"dateLabel\":\"21 июля 2026\",\"time\":\"19:58\",\"text\":\"Александра вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"𝑪𝒊𝒏𝒏𝒂𝒎𝒐𝒏𝓴𝒂\"],\"date\":\"2026-07-22\",\"dateLabel\":\"22 июля 2026\",\"time\":\"14:57\",\"text\":\"𝑪𝒊𝒏𝒏𝒂𝒎𝒐𝒏𝓴𝒂 вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"DARYA\"],\"date\":\"2026-07-31\",\"dateLabel\":\"31 июля 2026\",\"time\":\"15:36\",\"text\":\"DARYA вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Darya Sukhotskaya\"],\"date\":\"2026-08-04\",\"dateLabel\":\"4 августа 2026\",\"time\":\"07:07\",\"text\":\"Darya Sukhotskaya вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Yana\"],\"date\":\"2026-08-06\",\"dateLabel\":\"6 августа 2026\",\"time\":\"23:27\",\"text\":\"Yana вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Nadia\"],\"date\":\"2026-08-18\",\"dateLabel\":\"18 августа 2026\",\"time\":\"22:03\",\"text\":\"Nadia вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Настя\"],\"date\":\"2026-08-21\",\"dateLabel\":\"21 августа 2026\",\"time\":\"10:17\",\"text\":\"Настя вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Ульяна\",\"who\":[\"Katerina Rezvinskaya\"],\"date\":\"2026-08-24\",\"dateLabel\":\"24 августа 2026\",\"time\":\"20:28\",\"text\":\"Ульяна пригласил(а) Katerina Rezvinskaya\"},{\"type\":\"invite\",\"inviter\":\"Ульяна\",\"who\":[\"Валерия\"],\"date\":\"2026-09-23\",\"dateLabel\":\"23 сентября 2026\",\"time\":\"19:03\",\"text\":\"Ульяна пригласил(а) Валерия\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Алеся Горбатенко\"],\"date\":\"2026-10-06\",\"dateLabel\":\"6 октября 2026\",\"time\":\"20:47\",\"text\":\"Дарья Дмитриевна пригласил(а) Алеся Горбатенко\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Ксения\"],\"date\":\"2026-10-13\",\"dateLabel\":\"13 октября 2026\",\"time\":\"13:53\",\"text\":\"Ксения вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия\"],\"date\":\"2026-10-20\",\"dateLabel\":\"20 октября 2026\",\"time\":\"19:46\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Алина🌸\"],\"date\":\"2026-12-13\",\"dateLabel\":\"13 декабря 2026\",\"time\":\"23:05\",\"text\":\"Алина🌸 вступил(а) в группу по ссылке-приглашению\"}],\"appear\":[{\"name\":\"Svetlana\",\"sk\":\"2025-12-15T11:43:55\",\"label\":\"15 декабря 2025, 11:43\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":208,\"rank\":42},{\"name\":\"Кайтс 🌱\",\"sk\":\"2025-12-15T11:47:01\",\"label\":\"15 декабря 2025, 11:47\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":6484,\"rank\":2},{\"name\":\"Ekaterina Stasko\",\"sk\":\"2025-12-15T11:47:29\",\"label\":\"15 декабря 2025, 11:47\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":2357,\"rank\":15},{\"name\":\"Alena\",\"sk\":\"2025-12-15T11:47:57\",\"label\":\"15 декабря 2025, 11:47\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":262,\"rank\":37},{\"name\":\"карина\",\"sk\":\"2025-12-15T11:58:18\",\"label\":\"15 декабря 2025, 11:58\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":1309,\"rank\":17},{\"name\":\"Дарья Дубова\",\"sk\":\"2025-12-15T12:14:50\",\"label\":\"15 декабря 2025, 12:14\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":2500,\"rank\":12},{\"name\":\"Alena\",\"sk\":\"2025-12-15T13:19:55\",\"label\":\"15 декабря 2025, 13:19\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":104,\"rank\":52},{\"name\":\"hanna\",\"sk\":\"2025-12-18 18:53\",\"label\":\"18 декабря 2025, 18:53\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":4140,\"rank\":7},{\"name\":\"Мария Арт\",\"sk\":\"2025-12-18 19:04\",\"label\":\"18 декабря 2025, 19:04\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":849,\"rank\":25},{\"name\":\"Iryna\",\"sk\":\"2025-12-18T18:31:26\",\"label\":\"18 декабря 2025, 18:31\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":186,\"rank\":45},{\"name\":\"Maria\",\"sk\":\"2025-12-18T19:47:19\",\"label\":\"18 декабря 2025, 19:47\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":365,\"rank\":31},{\"name\":\"Виктория Маляр\",\"sk\":\"2025-12-19 15:20\",\"label\":\"19 декабря 2025, 15:20\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":62,\"rank\":59},{\"name\":\"Наталья ..\",\"sk\":\"2025-12-19 20:50\",\"label\":\"19 декабря 2025, 20:50\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":3,\"rank\":78},{\"name\":\"Nastya\",\"sk\":\"2025-12-19 23:45\",\"label\":\"19 декабря 2025, 23:45\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":63,\"rank\":58},{\"name\":\"Анэт\",\"sk\":\"2025-12-19T06:47:07\",\"label\":\"19 декабря 2025, 06:47\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":288,\"rank\":35},{\"name\":\"Hrytsanok Irina\",\"sk\":\"2025-12-19T15:21:31\",\"label\":\"19 декабря 2025, 15:21\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":131,\"rank\":49},{\"name\":\"Catherine Kovel\",\"sk\":\"2025-12-20 09:32\",\"label\":\"20 декабря 2025, 09:32\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":8876,\"rank\":1},{\"name\":\"Ю.С\",\"sk\":\"2025-12-20 09:32\",\"label\":\"20 декабря 2025, 09:32\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":1045,\"rank\":21},{\"name\":\"Настя\",\"sk\":\"2025-12-20 10:06\",\"label\":\"20 декабря 2025, 10:06\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":5137,\"rank\":5},{\"name\":\"@pronkostyle Анна Никончик\",\"sk\":\"2025-12-20 10:19\",\"label\":\"20 декабря 2025, 10:19\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":470,\"rank\":30},{\"name\":\"Юльчик\",\"sk\":\"2025-12-20 11:14\",\"label\":\"20 декабря 2025, 11:14\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":4702,\"rank\":6},{\"name\":\"Мария\",\"sk\":\"2025-12-20 12:41\",\"label\":\"20 декабря 2025, 12:41\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":6227,\"rank\":4},{\"name\":\"Natallia\",\"sk\":\"2025-12-20T21:40:43\",\"label\":\"20 декабря 2025, 21:40\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":151,\"rank\":47},{\"name\":\"Лера\",\"sk\":\"2025-12-21 12:37\",\"label\":\"21 декабря 2025, 12:37\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"карина\",\"count\":973,\"rank\":24},{\"name\":\"Лина\",\"sk\":\"2025-12-26 11:53\",\"label\":\"26 декабря 2025, 11:53\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"карина\",\"count\":26,\"rank\":65},{\"name\":\"лисичка\",\"sk\":\"2025-12-26 15:58\",\"label\":\"26 декабря 2025, 15:58\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":4,\"rank\":76},{\"name\":\"Дарья Дмитриевна\",\"sk\":\"2026-01-02T09:26:14\",\"label\":\"2 января 2026, 09:26\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":36,\"rank\":63},{\"name\":\"Анастасия\",\"sk\":\"2026-01-11 19:21\",\"label\":\"11 января 2026, 19:21\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"карина\",\"count\":39,\"rank\":62},{\"name\":\"Вера\",\"sk\":\"2026-01-12 13:12\",\"label\":\"12 января 2026, 13:12\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"карина\",\"count\":93,\"rank\":54},{\"name\":\"Удалённый аккаунт\",\"sk\":\"2026-01-22T20:08:56\",\"label\":\"22 января 2026, 20:08\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":14,\"rank\":71},{\"name\":\"Юлия\",\"sk\":\"2026-02-09 18:45\",\"label\":\"9 февраля 2026, 18:45\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"карина\",\"count\":3809,\"rank\":8},{\"name\":\"Ульяна\",\"sk\":\"2026-02-11 14:37\",\"label\":\"11 февраля 2026, 14:37\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":2925,\"rank\":11},{\"name\":\"Maryia\",\"sk\":\"2026-02-11 20:03\",\"label\":\"11 февраля 2026, 20:03\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":706,\"rank\":26},{\"name\":\"Анастасия Горнак\",\"sk\":\"2026-02-11 20:30\",\"label\":\"11 февраля 2026, 20:30\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":556,\"rank\":29},{\"name\":\"Юлия\",\"sk\":\"2026-02-11 20:55\",\"label\":\"11 февраля 2026, 20:55\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":133,\"rank\":48},{\"name\":\"Наталья\",\"sk\":\"2026-02-11 22:18\",\"label\":\"11 февраля 2026, 22:18\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":7,\"rank\":74},{\"name\":\"Diana Amelina\",\"sk\":\"2026-02-11 22:30\",\"label\":\"11 февраля 2026, 22:30\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":1,\"rank\":85},{\"name\":\"Nasta\",\"sk\":\"2026-02-11 23:04\",\"label\":\"11 февраля 2026, 23:04\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":76,\"rank\":56},{\"name\":\"Lily Roi\",\"sk\":\"2026-02-11 23:25\",\"label\":\"11 февраля 2026, 23:25\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":18,\"rank\":70},{\"name\":\"Надежда Литвинова\",\"sk\":\"2026-02-12 10:15\",\"label\":\"12 февраля 2026, 10:15\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":87,\"rank\":55},{\"name\":\"Кристина\",\"sk\":\"2026-02-12 10:33\",\"label\":\"12 февраля 2026, 10:33\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":231,\"rank\":41},{\"name\":\"Vasilisa Petrova\",\"sk\":\"2026-02-12 11:56\",\"label\":\"12 февраля 2026, 11:56\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":2431,\"rank\":14},{\"name\":\"Светлана Орловская\",\"sk\":\"2026-02-12 11:56\",\"label\":\"12 февраля 2026, 11:56\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":1,\"rank\":83},{\"name\":\"екатерина\",\"sk\":\"2026-02-12 13:22\",\"label\":\"12 февраля 2026, 13:22\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":29,\"rank\":64},{\"name\":\"💃🏻\",\"sk\":\"2026-02-13 12:01\",\"label\":\"13 февраля 2026, 12:01\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":251,\"rank\":39},{\"name\":\"Natalie Zharskaya\",\"sk\":\"2026-02-17 14:33\",\"label\":\"17 февраля 2026, 14:33\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":8,\"rank\":73},{\"name\":\"Варвара\",\"sk\":\"2026-02-19 11:50\",\"label\":\"19 февраля 2026, 11:50\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":568,\"rank\":28},{\"name\":\"Elena\",\"sk\":\"2026-02-23 19:25\",\"label\":\"23 февраля 2026, 19:25\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":1246,\"rank\":19},{\"name\":\"Nadya\",\"sk\":\"2026-02-26 23:22\",\"label\":\"26 февраля 2026, 23:22\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":3532,\"rank\":9},{\"name\":\"Mary_lk\",\"sk\":\"2026-02-26 23:22\",\"label\":\"26 февраля 2026, 23:22\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":23,\"rank\":68},{\"name\":\"Antonina Kuleshova\",\"sk\":\"2026-02-28 23:25\",\"label\":\"28 февраля 2026, 23:25\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":12,\"rank\":72},{\"name\":\"Анастасия Роловец\",\"sk\":\"2026-03-02 18:50\",\"label\":\"2 марта 2026, 18:50\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":2262,\"rank\":16},{\"name\":\"Мария Никитина\",\"sk\":\"2026-03-18 11:57\",\"label\":\"18 марта 2026, 11:57\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":190,\"rank\":44},{\"name\":\"Марина\",\"sk\":\"2026-03-24 17:01\",\"label\":\"24 марта 2026, 17:01\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":2,\"rank\":80},{\"name\":\"Dasha\",\"sk\":\"2026-04-05 11:18\",\"label\":\"5 апреля 2026, 11:18\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":261,\"rank\":38},{\"name\":\"Jane\",\"sk\":\"2026-04-05 11:56\",\"label\":\"5 апреля 2026, 11:56\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":233,\"rank\":40},{\"name\":\"Anastasiya\",\"sk\":\"2026-04-05 20:13\",\"label\":\"5 апреля 2026, 20:13\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":18,\"rank\":69},{\"name\":\"Katerina Dashkovskaya\",\"sk\":\"2026-04-07 16:35\",\"label\":\"7 апреля 2026, 16:35\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":980,\"rank\":23},{\"name\":\"HANNA 🧬 ❤️ After a storm comes a calm 🧿\",\"sk\":\"2026-04-11 17:41\",\"label\":\"11 апреля 2026, 17:41\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":6230,\"rank\":3},{\"name\":\"Фея Мамлайф\",\"sk\":\"2026-04-14 22:38\",\"label\":\"14 апреля 2026, 22:38\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":1,\"rank\":84},{\"name\":\"Anna Kalinina\",\"sk\":\"2026-04-23 12:18\",\"label\":\"23 апреля 2026, 12:18\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":173,\"rank\":46},{\"name\":\"Анастасия Нежевец\",\"sk\":\"2026-04-25T07:10:32\",\"label\":\"25 апреля 2026, 07:10\",\"src\":\"first-message\",\"how\":null,\"inviter\":null,\"count\":127,\"rank\":50},{\"name\":\"Esman Karina\",\"sk\":\"2026-05-13 21:22\",\"label\":\"13 мая 2026, 21:22\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":3306,\"rank\":10},{\"name\":\"Оксана Чернявская\",\"sk\":\"2026-06-12 13:34\",\"label\":\"12 июня 2026, 13:34\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":102,\"rank\":53},{\"name\":\"Ma Chérie\",\"sk\":\"2026-06-14 17:27\",\"label\":\"14 июня 2026, 17:27\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кристина\",\"count\":107,\"rank\":51},{\"name\":\"Виктория Ткачева\",\"sk\":\"2026-06-14 22:05\",\"label\":\"14 июня 2026, 22:05\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":25,\"rank\":66},{\"name\":\"Anna Elizarova\",\"sk\":\"2026-06-15 13:37\",\"label\":\"15 июня 2026, 13:37\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"count\":345,\"rank\":34},{\"name\":\"юлия М\",\"sk\":\"2026-06-16 10:51\",\"label\":\"16 июня 2026, 10:51\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":4,\"rank\":77},{\"name\":\"SaluteSpeech Bot\",\"sk\":\"2026-06-25 08:31\",\"label\":\"25 июня 2026, 08:31\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Alena\",\"count\":1019,\"rank\":22},{\"name\":\"Настасья\",\"sk\":\"2026-07-02 01:21\",\"label\":\"2 июля 2026, 01:21\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":1276,\"rank\":18},{\"name\":\"Яночка 🩵🩵🩵\",\"sk\":\"2026-07-02 15:15\",\"label\":\"2 июля 2026, 15:15\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Настя\",\"count\":67,\"rank\":57},{\"name\":\"Poli\",\"sk\":\"2026-07-08 18:18\",\"label\":\"8 июля 2026, 18:18\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":1081,\"rank\":20},{\"name\":\"Алёна\",\"sk\":\"2026-07-11 18:32\",\"label\":\"11 июля 2026, 18:32\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":2432,\"rank\":13},{\"name\":\"Диана Весна\",\"sk\":\"2026-07-21 11:17\",\"label\":\"21 июля 2026, 11:17\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":1,\"rank\":82},{\"name\":\"Екатерина🪷\",\"sk\":\"2026-07-21 13:44\",\"label\":\"21 июля 2026, 13:44\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":199,\"rank\":43},{\"name\":\"Александра\",\"sk\":\"2026-07-21 19:58\",\"label\":\"21 июля 2026, 19:58\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":39,\"rank\":61},{\"name\":\"𝑪𝒊𝒏𝒏𝒂𝒎𝒐𝒏𝓴𝒂\",\"sk\":\"2026-07-22 14:57\",\"label\":\"22 июля 2026, 14:57\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":3,\"rank\":79},{\"name\":\"Darya Sukhotskaya\",\"sk\":\"2026-08-04 07:07\",\"label\":\"4 августа 2026, 07:07\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":348,\"rank\":33},{\"name\":\"Yana\",\"sk\":\"2026-08-06 23:27\",\"label\":\"6 августа 2026, 23:27\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":2,\"rank\":81},{\"name\":\"Nadia\",\"sk\":\"2026-08-18 22:03\",\"label\":\"18 августа 2026, 22:03\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":357,\"rank\":32},{\"name\":\"Katerina Rezvinskaya\",\"sk\":\"2026-08-24 20:28\",\"label\":\"24 августа 2026, 20:28\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Ульяна\",\"count\":659,\"rank\":27},{\"name\":\"Валерия\",\"sk\":\"2026-09-23 19:03\",\"label\":\"23 сентября 2026, 19:03\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Ульяна\",\"count\":58,\"rank\":60},{\"name\":\"Алеся Горбатенко\",\"sk\":\"2026-10-06 20:47\",\"label\":\"6 октября 2026, 20:47\",\"src\":\"system\",\"how\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"count\":24,\"rank\":67},{\"name\":\"Ксения\",\"sk\":\"2026-10-13 13:53\",\"label\":\"13 октября 2026, 13:53\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":272,\"rank\":36},{\"name\":\"Алина🌸\",\"sk\":\"2026-12-13 23:05\",\"label\":\"13 декабря 2026, 23:05\",\"src\":\"system\",\"how\":\"link\",\"inviter\":null,\"count\":5,\"rank\":75}],\"ghostJoins\":[{\"type\":\"link\",\"inviter\":null,\"who\":[\"Надежда Pchorka\"],\"date\":\"2026-01-23\",\"dateLabel\":\"23 января 2026\",\"time\":\"19:55\",\"text\":\"Надежда Pchorka вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Iriska\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"20:55\",\"text\":\"Кайтс 🌱 пригласил(а) Iriska\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Бекиш\"],\"date\":\"2026-02-11\",\"dateLabel\":\"11 февраля 2026\",\"time\":\"22:18\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Бекиш\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия Шалабодова\"],\"date\":\"2026-02-12\",\"dateLabel\":\"12 февраля 2026\",\"time\":\"21:54\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия Шалабодова\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Ангелина Третьяк\"],\"date\":\"2026-03-19\",\"dateLabel\":\"19 марта 2026\",\"time\":\"10:25\",\"text\":\"Дарья Дмитриевна пригласил(а) Ангелина Третьяк\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Kitti\"],\"date\":\"2026-04-05\",\"dateLabel\":\"5 апреля 2026\",\"time\":\"16:00\",\"text\":\"Кайтс 🌱 пригласил(а) Kitti\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Kate Vashkovets\"],\"date\":\"2026-04-08\",\"dateLabel\":\"8 апреля 2026\",\"time\":\"21:09\",\"text\":\"Кайтс 🌱 пригласил(а) Kate Vashkovets\"},{\"type\":\"invite\",\"inviter\":\"Дарья Дмитриевна\",\"who\":[\"Каролина Стельмах\"],\"date\":\"2026-05-11\",\"dateLabel\":\"11 мая 2026\",\"time\":\"17:07\",\"text\":\"Дарья Дмитриевна пригласил(а) Каролина Стельмах\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Ангел\"],\"date\":\"2026-06-05\",\"dateLabel\":\"5 июня 2026\",\"time\":\"12:02\",\"text\":\"Ангел вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"DARYA\"],\"date\":\"2026-07-31\",\"dateLabel\":\"31 июля 2026\",\"time\":\"15:36\",\"text\":\"DARYA вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"link\",\"inviter\":null,\"who\":[\"Настя\"],\"date\":\"2026-08-21\",\"dateLabel\":\"21 августа 2026\",\"time\":\"10:17\",\"text\":\"Настя вступил(а) в группу по ссылке-приглашению\"},{\"type\":\"invite\",\"inviter\":\"Кайтс 🌱\",\"who\":[\"Анастасия\"],\"date\":\"2026-10-20\",\"dateLabel\":\"20 октября 2026\",\"time\":\"19:46\",\"text\":\"Кайтс 🌱 пригласил(а) Анастасия\"}],\"formats\":[{\"key\":\"textOnly\",\"label\":\"Обычный текст\",\"note\":\"Сообщения без вложений\",\"count\":77624,\"pct\":90.3},{\"key\":\"photo\",\"label\":\"Фото\",\"note\":\"media_photo\",\"count\":5009,\"pct\":5.83},{\"key\":\"round\",\"label\":\"Видео-кружочки\",\"note\":\"media_video_message\",\"count\":1161,\"pct\":1.35},{\"key\":\"video\",\"label\":\"Видеофайлы\",\"note\":\"video_files\",\"count\":1030,\"pct\":1.2},{\"key\":\"voice\",\"label\":\"Голосовые\",\"note\":\"media_voice_message\",\"count\":681,\"pct\":0.79},{\"key\":\"sticker\",\"label\":\"Стикеры\",\"note\":\"media_sticker\",\"count\":183,\"pct\":0.21},{\"key\":\"file\",\"label\":\"Документы\",\"note\":\"media_file\",\"count\":173,\"pct\":0.2},{\"key\":\"gif\",\"label\":\"GIF / анимации\",\"note\":\"gifs\",\"count\":62,\"pct\":0.07},{\"key\":\"other\",\"label\":\"Прочее\",\"note\":\"без текста и распознанных медиа\",\"count\":14,\"pct\":0.02},{\"key\":\"poll\",\"label\":\"Опросы\",\"note\":\"media_poll\",\"count\":13,\"pct\":0.02},{\"key\":\"audio\",\"label\":\"Аудиофайлы\",\"note\":\"media_audio_file\",\"count\":6,\"pct\":0.01},{\"key\":\"geo\",\"label\":\"Геолокация\",\"note\":\"media_location\",\"count\":4,\"pct\":0},{\"key\":\"contact\",\"label\":\"Контакты\",\"note\":\"media_contact\",\"count\":2,\"pct\":0}],\"peaks\":{\"topDays\":[{\"date\":\"2026-07-27\",\"label\":\"27 июля 2026\",\"weekday\":\"понедельник\",\"dow\":1,\"count\":745},{\"date\":\"2026-12-10\",\"label\":\"10 декабря 2026\",\"weekday\":\"четверг\",\"dow\":4,\"count\":727},{\"date\":\"2026-07-01\",\"label\":\"1 июля 2026\",\"weekday\":\"среда\",\"dow\":3,\"count\":675},{\"date\":\"2026-06-22\",\"label\":\"22 июня 2026\",\"weekday\":\"понедельник\",\"dow\":1,\"count\":669},{\"date\":\"2026-07-21\",\"label\":\"21 июля 2026\",\"weekday\":\"вторник\",\"dow\":2,\"count\":668},{\"date\":\"2026-08-19\",\"label\":\"19 августа 2026\",\"weekday\":\"среда\",\"dow\":3,\"count\":663},{\"date\":\"2026-07-30\",\"label\":\"30 июля 2026\",\"weekday\":\"четверг\",\"dow\":4,\"count\":657},{\"date\":\"2026-07-29\",\"label\":\"29 июля 2026\",\"weekday\":\"среда\",\"dow\":3,\"count\":637},{\"date\":\"2026-09-04\",\"label\":\"4 сентября 2026\",\"weekday\":\"пятница\",\"dow\":5,\"count\":632},{\"date\":\"2026-07-16\",\"label\":\"16 июля 2026\",\"weekday\":\"четверг\",\"dow\":4,\"count\":626}],\"top3\":[{\"date\":\"2026-07-27\",\"label\":\"27 июля 2026\",\"weekday\":\"понедельник\",\"dow\":1,\"count\":745},{\"date\":\"2026-12-10\",\"label\":\"10 декабря 2026\",\"weekday\":\"четверг\",\"dow\":4,\"count\":727},{\"date\":\"2026-07-01\",\"label\":\"1 июля 2026\",\"weekday\":\"среда\",\"dow\":3,\"count\":675}],\"busiestDow\":{\"dow\":3,\"label\":\"среда\",\"short\":\"Ср\",\"count\":14149,\"pct\":16.46},\"dow\":[{\"dow\":3,\"label\":\"среда\",\"short\":\"Ср\",\"count\":14149,\"pct\":16.46},{\"dow\":2,\"label\":\"вторник\",\"short\":\"Вт\",\"count\":13914,\"pct\":16.19},{\"dow\":1,\"label\":\"понедельник\",\"short\":\"Пн\",\"count\":13068,\"pct\":15.2},{\"dow\":4,\"label\":\"четверг\",\"short\":\"Чт\",\"count\":13048,\"pct\":15.18},{\"dow\":5,\"label\":\"пятница\",\"short\":\"Пт\",\"count\":12182,\"pct\":14.17},{\"dow\":6,\"label\":\"суббота\",\"short\":\"Сб\",\"count\":10306,\"pct\":11.99},{\"dow\":0,\"label\":\"воскресенье\",\"short\":\"Вс\",\"count\":9295,\"pct\":10.81}],\"busiestHour\":{\"h\":12,\"label\":\"12:00\",\"count\":6999,\"pct\":8.14},\"hours\":[{\"h\":0,\"label\":\"00:00\",\"count\":1435,\"pct\":1.67},{\"h\":1,\"label\":\"01:00\",\"count\":593,\"pct\":0.69},{\"h\":2,\"label\":\"02:00\",\"count\":158,\"pct\":0.18},{\"h\":3,\"label\":\"03:00\",\"count\":94,\"pct\":0.11},{\"h\":4,\"label\":\"04:00\",\"count\":92,\"pct\":0.11},{\"h\":5,\"label\":\"05:00\",\"count\":172,\"pct\":0.2},{\"h\":6,\"label\":\"06:00\",\"count\":299,\"pct\":0.35},{\"h\":7,\"label\":\"07:00\",\"count\":895,\"pct\":1.04},{\"h\":8,\"label\":\"08:00\",\"count\":2006,\"pct\":2.33},{\"h\":9,\"label\":\"09:00\",\"count\":4442,\"pct\":5.17},{\"h\":10,\"label\":\"10:00\",\"count\":6429,\"pct\":7.48},{\"h\":11,\"label\":\"11:00\",\"count\":6846,\"pct\":7.96},{\"h\":12,\"label\":\"12:00\",\"count\":6999,\"pct\":8.14},{\"h\":13,\"label\":\"13:00\",\"count\":6484,\"pct\":7.54},{\"h\":14,\"label\":\"14:00\",\"count\":5729,\"pct\":6.66},{\"h\":15,\"label\":\"15:00\",\"count\":5493,\"pct\":6.39},{\"h\":16,\"label\":\"16:00\",\"count\":5326,\"pct\":6.2},{\"h\":17,\"label\":\"17:00\",\"count\":4590,\"pct\":5.34},{\"h\":18,\"label\":\"18:00\",\"count\":4119,\"pct\":4.79},{\"h\":19,\"label\":\"19:00\",\"count\":4160,\"pct\":4.84},{\"h\":20,\"label\":\"20:00\",\"count\":4623,\"pct\":5.38},{\"h\":21,\"label\":\"21:00\",\"count\":4933,\"pct\":5.74},{\"h\":22,\"label\":\"22:00\",\"count\":5591,\"pct\":6.5},{\"h\":23,\"label\":\"23:00\",\"count\":4454,\"pct\":5.18}],\"monthly\":[{\"ym\":\"2025-12\",\"label\":\"Декабрь 2025\",\"short\":\"Дек\",\"count\":1666},{\"ym\":\"2026-01\",\"label\":\"Январь 2026\",\"short\":\"Янв\",\"count\":2444},{\"ym\":\"2026-02\",\"label\":\"Февраль 2026\",\"short\":\"Фев\",\"count\":2486},{\"ym\":\"2026-03\",\"label\":\"Март 2026\",\"short\":\"Мар\",\"count\":4360},{\"ym\":\"2026-04\",\"label\":\"Апрель 2026\",\"short\":\"Апр\",\"count\":7092},{\"ym\":\"2026-05\",\"label\":\"Май 2026\",\"short\":\"Май\",\"count\":7245},{\"ym\":\"2026-06\",\"label\":\"Июнь 2026\",\"short\":\"Июн\",\"count\":8764},{\"ym\":\"2026-07\",\"label\":\"Июль 2026\",\"short\":\"Июл\",\"count\":12434},{\"ym\":\"2026-08\",\"label\":\"Август 2026\",\"short\":\"Авг\",\"count\":10091},{\"ym\":\"2026-09\",\"label\":\"Сентябрь 2026\",\"short\":\"Сен\",\"count\":8726},{\"ym\":\"2026-10\",\"label\":\"Октябрь 2026\",\"short\":\"Окт\",\"count\":8290},{\"ym\":\"2026-11\",\"label\":\"Ноябрь 2026\",\"short\":\"Ноя\",\"count\":6977},{\"ym\":\"2026-12\",\"label\":\"Декабрь 2026\",\"short\":\"Дек\",\"count\":5387}]}}");
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0mdhm8mr19m73._.js.map