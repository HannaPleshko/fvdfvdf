(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/components/InactiveSection.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>InactiveSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/InactiveSection.module.scss [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const nf = new Intl.NumberFormat("ru-RU");
function InactiveSection({ quiet, summary }) {
    _s();
    const [openKey, setOpenKey] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const sum = quiet.reduce((a, p)=>a + p.count, 0);
    const share = (sum / summary.messages * 100).toFixed(2);
    const single = quiet.filter((p)=>p.count === 1).length;
    const oneDigits = quiet.filter((p)=>p.count <= 5).length;
    const maxCount = quiet.length ? quiet[quiet.length - 1].count : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].intro,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].introMain,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].introLabel,
                                children: "Минимальная активность"
                            }, void 0, false, {
                                fileName: "[project]/components/InactiveSection.jsx",
                                lineNumber: 21,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].introBig + " num",
                                children: quiet.length
                            }, void 0, false, {
                                fileName: "[project]/components/InactiveSection.jsx",
                                lineNumber: 22,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].introNote,
                                children: [
                                    "самых тихих участников года. Вместе они написали",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "num",
                                        children: nf.format(sum)
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 25,
                                        columnNumber: 13
                                    }, this),
                                    " сообщений — это",
                                    " ",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "num",
                                        children: [
                                            share,
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 26,
                                        columnNumber: 13
                                    }, this),
                                    " всей переписки. Нажмите на имя, чтобы развернуть всю переписку человека с датами."
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/InactiveSection.jsx",
                                lineNumber: 23,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/InactiveSection.jsx",
                        lineNumber: 20,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].introStats,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "num",
                                        children: single
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 32,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "ровно одно сообщение за год"
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 33,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/InactiveSection.jsx",
                                lineNumber: 31,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "num",
                                        children: oneDigits
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 36,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "написали не больше пяти"
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 37,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/InactiveSection.jsx",
                                lineNumber: 35,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                        className: "num",
                                        children: maxCount
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 40,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        children: "максимум в этом списке"
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 41,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/InactiveSection.jsx",
                                lineNumber: 39,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/InactiveSection.jsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/InactiveSection.jsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].list,
                children: quiet.map((p, i)=>{
                    const open = openKey === p.key;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: open ? __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].item + " " + __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].itemOpen : __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].item,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].row,
                                onClick: ()=>setOpenKey(open ? null : p.key),
                                "aria-expanded": open,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].rank + " num",
                                        children: String(i + 1).padStart(2, "0")
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 57,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].body,
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].head,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].name,
                                                    children: p.name
                                                }, void 0, false, {
                                                    fileName: "[project]/components/InactiveSection.jsx",
                                                    lineNumber: 60,
                                                    columnNumber: 21
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].count + " num",
                                                    children: [
                                                        nf.format(p.count),
                                                        " сообщ."
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/components/InactiveSection.jsx",
                                                    lineNumber: 61,
                                                    columnNumber: 21
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/InactiveSection.jsx",
                                            lineNumber: 59,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 58,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: open ? __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].toggle + " " + __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].toggleOpen : __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].toggle,
                                        "aria-hidden": "true"
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 66,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/InactiveSection.jsx",
                                lineNumber: 51,
                                columnNumber: 15
                            }, this),
                            open && p.history && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].history,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].historyMeta + " num",
                                        children: [
                                            "вся переписка · ",
                                            nf.format(p.count),
                                            " сообщ. · первое — ",
                                            p.firstLabel
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 71,
                                        columnNumber: 19
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].msgs,
                                        children: p.history.map((m, j)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].msg,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].msgDate + " num",
                                                        children: m.label
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/InactiveSection.jsx",
                                                        lineNumber: 77,
                                                        columnNumber: 25
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].msgText,
                                                        children: m.isMedia ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$InactiveSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].media,
                                                            children: m.text
                                                        }, void 0, false, {
                                                            fileName: "[project]/components/InactiveSection.jsx",
                                                            lineNumber: 80,
                                                            columnNumber: 29
                                                        }, this) : m.text
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/InactiveSection.jsx",
                                                        lineNumber: 78,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, j, true, {
                                                fileName: "[project]/components/InactiveSection.jsx",
                                                lineNumber: 76,
                                                columnNumber: 23
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/InactiveSection.jsx",
                                        lineNumber: 74,
                                        columnNumber: 19
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/InactiveSection.jsx",
                                lineNumber: 70,
                                columnNumber: 17
                            }, this)
                        ]
                    }, p.key + p.name, true, {
                        fileName: "[project]/components/InactiveSection.jsx",
                        lineNumber: 50,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/components/InactiveSection.jsx",
                lineNumber: 46,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/InactiveSection.jsx",
        lineNumber: 18,
        columnNumber: 5
    }, this);
}
_s(InactiveSection, "Ldy7f/Jeko8eG7MbBvstlKoNg9w=");
_c = InactiveSection;
var _c;
__turbopack_context__.k.register(_c, "InactiveSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/components/RankingSection.jsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>RankingSection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/RankingSection.module.scss [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const nf = new Intl.NumberFormat("ru-RU");
const SORTS = [
    {
        key: "messages",
        label: "по сообщениям"
    },
    {
        key: "name",
        label: "по имени"
    },
    {
        key: "joined",
        label: "по появлению"
    }
];
const PER_PAGE = [
    {
        v: 10,
        l: "10"
    },
    {
        v: 25,
        l: "25"
    },
    {
        v: 50,
        l: "50"
    },
    {
        v: 100,
        l: "100"
    },
    {
        v: Infinity,
        l: "все"
    }
];
function RankingSection({ ranking }) {
    _s();
    const [query, setQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [sort, setSort] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("messages");
    const [dir, setDir] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("desc");
    const [perPage, setPerPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(25);
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(1);
    const max = ranking[0]?.count ?? 1;
    const filtered = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "RankingSection.useMemo[filtered]": ()=>{
            const q = query.trim().toLowerCase();
            const base = q ? ranking.filter({
                "RankingSection.useMemo[filtered]": (r)=>r.name.toLowerCase().includes(q)
            }["RankingSection.useMemo[filtered]"]) : ranking.slice();
            const cmp = {
                messages: {
                    "RankingSection.useMemo[filtered]": (a, b)=>a.count - b.count
                }["RankingSection.useMemo[filtered]"],
                name: {
                    "RankingSection.useMemo[filtered]": (a, b)=>a.name.localeCompare(b.name, "ru")
                }["RankingSection.useMemo[filtered]"],
                joined: {
                    "RankingSection.useMemo[filtered]": (a, b)=>a.first.localeCompare(b.first)
                }["RankingSection.useMemo[filtered]"]
            }[sort];
            base.sort(cmp);
            if (dir === "desc") base.reverse();
            return base;
        }
    }["RankingSection.useMemo[filtered]"], [
        ranking,
        query,
        sort,
        dir
    ]);
    const total = filtered.length;
    const pageSize = perPage === Infinity ? total || 1 : perPage;
    const pages = Math.max(1, Math.ceil(total / pageSize));
    const current = Math.min(page, pages);
    const start = (current - 1) * pageSize;
    const from = total === 0 ? 0 : start + 1;
    const to = Math.min(current * pageSize, total);
    const rows = filtered.slice(start, to);
    const shares = filtered.reduce((a, r)=>a + r.count, 0);
    const reset = ()=>setPage(1);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].wrap,
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].controls,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].search,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].groupLabel,
                                children: "Найти участника"
                            }, void 0, false, {
                                fileName: "[project]/components/RankingSection.jsx",
                                lineNumber: 62,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                type: "search",
                                value: query,
                                onChange: (e)=>{
                                    setQuery(e.target.value);
                                    reset();
                                },
                                placeholder: "имя…",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].input
                            }, void 0, false, {
                                fileName: "[project]/components/RankingSection.jsx",
                                lineNumber: 63,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RankingSection.jsx",
                        lineNumber: 61,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].filters,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].group,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].groupLabel,
                                        children: "сортировка"
                                    }, void 0, false, {
                                        fileName: "[project]/components/RankingSection.jsx",
                                        lineNumber: 77,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btnRow,
                                        role: "group",
                                        "aria-label": "Поле сортировки",
                                        children: SORTS.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>{
                                                    setSort(o.key);
                                                    reset();
                                                },
                                                className: sort === o.key ? `${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btn} ${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btnOn}` : __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btn,
                                                "aria-pressed": sort === o.key,
                                                children: o.label
                                            }, o.key, false, {
                                                fileName: "[project]/components/RankingSection.jsx",
                                                lineNumber: 80,
                                                columnNumber: 17
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/components/RankingSection.jsx",
                                        lineNumber: 78,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/RankingSection.jsx",
                                lineNumber: 76,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].group,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].groupLabel,
                                        children: "порядок"
                                    }, void 0, false, {
                                        fileName: "[project]/components/RankingSection.jsx",
                                        lineNumber: 97,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btnRow,
                                        role: "group",
                                        "aria-label": "Направление сортировки",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>{
                                                    setDir("asc");
                                                    reset();
                                                },
                                                className: dir === "asc" ? `${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btn} ${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btnOn}` : __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btn,
                                                "aria-pressed": dir === "asc",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].arrow,
                                                        children: "↑"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/RankingSection.jsx",
                                                        lineNumber: 108,
                                                        columnNumber: 17
                                                    }, this),
                                                    " по возрастанию"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/RankingSection.jsx",
                                                lineNumber: 99,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "button",
                                                onClick: ()=>{
                                                    setDir("desc");
                                                    reset();
                                                },
                                                className: dir === "desc" ? `${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btn} ${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btnOn}` : __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btn,
                                                "aria-pressed": dir === "desc",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].arrow,
                                                        children: "↓"
                                                    }, void 0, false, {
                                                        fileName: "[project]/components/RankingSection.jsx",
                                                        lineNumber: 119,
                                                        columnNumber: 17
                                                    }, this),
                                                    " по убыванию"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/components/RankingSection.jsx",
                                                lineNumber: 110,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/components/RankingSection.jsx",
                                        lineNumber: 98,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/components/RankingSection.jsx",
                                lineNumber: 96,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RankingSection.jsx",
                        lineNumber: 75,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/RankingSection.jsx",
                lineNumber: 60,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].counters,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: total === 0 ? "ничего не найдено" : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                "показано ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    className: "num",
                                    children: [
                                        from,
                                        "–",
                                        to
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/RankingSection.jsx",
                                    lineNumber: 132,
                                    columnNumber: 24
                                }, this),
                                " из",
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                    className: "num",
                                    children: total
                                }, void 0, false, {
                                    fileName: "[project]/components/RankingSection.jsx",
                                    lineNumber: 133,
                                    columnNumber: 15
                                }, this),
                                " участников"
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/RankingSection.jsx",
                            lineNumber: 131,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/components/RankingSection.jsx",
                        lineNumber: 127,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: [
                            "суммарный вклад отобранных —",
                            " ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                className: "num",
                                children: nf.format(shares)
                            }, void 0, false, {
                                fileName: "[project]/components/RankingSection.jsx",
                                lineNumber: 139,
                                columnNumber: 11
                            }, this),
                            " сообщений"
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RankingSection.jsx",
                        lineNumber: 137,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/components/RankingSection.jsx",
                lineNumber: 126,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ol", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].list,
                children: [
                    rows.map((r)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].row,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].rank + " num",
                                    children: String(r.rank).padStart(2, "0")
                                }, void 0, false, {
                                    fileName: "[project]/components/RankingSection.jsx",
                                    lineNumber: 146,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].who,
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].name,
                                            children: [
                                                r.name,
                                                r.isBot ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].tag,
                                                    children: "бот"
                                                }, void 0, false, {
                                                    fileName: "[project]/components/RankingSection.jsx",
                                                    lineNumber: 153,
                                                    columnNumber: 28
                                                }, this) : null
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/RankingSection.jsx",
                                            lineNumber: 151,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].meta,
                                            children: [
                                                "первые сообщения — ",
                                                r.firstLabel,
                                                r.photos ? ` · фото: ${nf.format(r.photos)}` : ""
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/components/RankingSection.jsx",
                                            lineNumber: 155,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/RankingSection.jsx",
                                    lineNumber: 150,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].track,
                                    "aria-hidden": "true",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].bar,
                                        style: {
                                            width: `${Math.max(r.count / max * 100, 1.5)}%`
                                        }
                                    }, void 0, false, {
                                        fileName: "[project]/components/RankingSection.jsx",
                                        lineNumber: 162,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/components/RankingSection.jsx",
                                    lineNumber: 161,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].count + " num",
                                    children: nf.format(r.count)
                                }, void 0, false, {
                                    fileName: "[project]/components/RankingSection.jsx",
                                    lineNumber: 168,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, r.key + r.name, true, {
                            fileName: "[project]/components/RankingSection.jsx",
                            lineNumber: 145,
                            columnNumber: 11
                        }, this)),
                    rows.length === 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].empty,
                        children: "Никого не найдено — попробуйте другое имя."
                    }, void 0, false, {
                        fileName: "[project]/components/RankingSection.jsx",
                        lineNumber: 172,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/components/RankingSection.jsx",
                lineNumber: 143,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pagination,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].group,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].groupLabel,
                                children: "на странице"
                            }, void 0, false, {
                                fileName: "[project]/components/RankingSection.jsx",
                                lineNumber: 178,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btnRow,
                                role: "group",
                                "aria-label": "Строк на странице",
                                children: PER_PAGE.map((o)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "button",
                                        onClick: ()=>{
                                            setPerPage(o.v);
                                            reset();
                                        },
                                        className: perPage === o.v ? `${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btn} ${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btnOn}` : __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].btn,
                                        "aria-pressed": perPage === o.v,
                                        children: o.l
                                    }, o.l, false, {
                                        fileName: "[project]/components/RankingSection.jsx",
                                        lineNumber: 181,
                                        columnNumber: 15
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/components/RankingSection.jsx",
                                lineNumber: 179,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RankingSection.jsx",
                        lineNumber: 177,
                        columnNumber: 9
                    }, this),
                    pages > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pager,
                        "aria-label": "Страницы рейтинга",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pageBtn,
                                disabled: current <= 1,
                                onClick: ()=>setPage(current - 1),
                                "aria-label": "Предыдущая страница",
                                children: "‹"
                            }, void 0, false, {
                                fileName: "[project]/components/RankingSection.jsx",
                                lineNumber: 199,
                                columnNumber: 13
                            }, this),
                            Array.from({
                                length: pages
                            }, (_, i)=>i + 1).map((n)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    type: "button",
                                    className: n === current ? `${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pageBtn} ${__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pageBtnOn}` : __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pageBtn,
                                    onClick: ()=>setPage(n),
                                    "aria-current": n === current ? "page" : undefined,
                                    children: n
                                }, n, false, {
                                    fileName: "[project]/components/RankingSection.jsx",
                                    lineNumber: 209,
                                    columnNumber: 15
                                }, this)),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$RankingSection$2e$module$2e$scss__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].pageBtn,
                                disabled: current >= pages,
                                onClick: ()=>setPage(current + 1),
                                "aria-label": "Следующая страница",
                                children: "›"
                            }, void 0, false, {
                                fileName: "[project]/components/RankingSection.jsx",
                                lineNumber: 219,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/components/RankingSection.jsx",
                        lineNumber: 198,
                        columnNumber: 11
                    }, this) : null
                ]
            }, void 0, true, {
                fileName: "[project]/components/RankingSection.jsx",
                lineNumber: 176,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/RankingSection.jsx",
        lineNumber: 59,
        columnNumber: 5
    }, this);
}
_s(RankingSection, "Av6AAqAn0s/KruDKtDR4A0GB+mM=");
_c = RankingSection;
var _c;
__turbopack_context__.k.register(_c, "RankingSection");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status && isValidElement(node._payload.value) ? node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
})]})(),"[project]/components/InactiveSection.module.scss [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "body": "InactiveSection-module-scss-module__Jds8KW__body",
  "count": "InactiveSection-module-scss-module__Jds8KW__count",
  "head": "InactiveSection-module-scss-module__Jds8KW__head",
  "history": "InactiveSection-module-scss-module__Jds8KW__history",
  "historyMeta": "InactiveSection-module-scss-module__Jds8KW__historyMeta",
  "intro": "InactiveSection-module-scss-module__Jds8KW__intro",
  "introBig": "InactiveSection-module-scss-module__Jds8KW__introBig",
  "introLabel": "InactiveSection-module-scss-module__Jds8KW__introLabel",
  "introNote": "InactiveSection-module-scss-module__Jds8KW__introNote",
  "introStats": "InactiveSection-module-scss-module__Jds8KW__introStats",
  "item": "InactiveSection-module-scss-module__Jds8KW__item",
  "itemOpen": "InactiveSection-module-scss-module__Jds8KW__itemOpen",
  "list": "InactiveSection-module-scss-module__Jds8KW__list",
  "media": "InactiveSection-module-scss-module__Jds8KW__media",
  "msg": "InactiveSection-module-scss-module__Jds8KW__msg",
  "msgDate": "InactiveSection-module-scss-module__Jds8KW__msgDate",
  "msgText": "InactiveSection-module-scss-module__Jds8KW__msgText",
  "msgs": "InactiveSection-module-scss-module__Jds8KW__msgs",
  "name": "InactiveSection-module-scss-module__Jds8KW__name",
  "rank": "InactiveSection-module-scss-module__Jds8KW__rank",
  "row": "InactiveSection-module-scss-module__Jds8KW__row",
  "toggle": "InactiveSection-module-scss-module__Jds8KW__toggle",
  "toggleOpen": "InactiveSection-module-scss-module__Jds8KW__toggleOpen",
  "wrap": "InactiveSection-module-scss-module__Jds8KW__wrap",
});
}),"[project]/components/RankingSection.module.scss [app-client] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "arrow": "RankingSection-module-scss-module__UXxd5a__arrow",
  "bar": "RankingSection-module-scss-module__UXxd5a__bar",
  "btn": "RankingSection-module-scss-module__UXxd5a__btn",
  "btnOn": "RankingSection-module-scss-module__UXxd5a__btnOn",
  "btnRow": "RankingSection-module-scss-module__UXxd5a__btnRow",
  "controls": "RankingSection-module-scss-module__UXxd5a__controls",
  "count": "RankingSection-module-scss-module__UXxd5a__count",
  "counters": "RankingSection-module-scss-module__UXxd5a__counters",
  "empty": "RankingSection-module-scss-module__UXxd5a__empty",
  "filters": "RankingSection-module-scss-module__UXxd5a__filters",
  "group": "RankingSection-module-scss-module__UXxd5a__group",
  "groupLabel": "RankingSection-module-scss-module__UXxd5a__groupLabel",
  "input": "RankingSection-module-scss-module__UXxd5a__input",
  "list": "RankingSection-module-scss-module__UXxd5a__list",
  "meta": "RankingSection-module-scss-module__UXxd5a__meta",
  "name": "RankingSection-module-scss-module__UXxd5a__name",
  "pageBtn": "RankingSection-module-scss-module__UXxd5a__pageBtn",
  "pageBtnOn": "RankingSection-module-scss-module__UXxd5a__pageBtnOn",
  "pager": "RankingSection-module-scss-module__UXxd5a__pager",
  "pagination": "RankingSection-module-scss-module__UXxd5a__pagination",
  "rank": "RankingSection-module-scss-module__UXxd5a__rank",
  "row": "RankingSection-module-scss-module__UXxd5a__row",
  "search": "RankingSection-module-scss-module__UXxd5a__search",
  "tag": "RankingSection-module-scss-module__UXxd5a__tag",
  "track": "RankingSection-module-scss-module__UXxd5a__track",
  "who": "RankingSection-module-scss-module__UXxd5a__who",
  "wrap": "RankingSection-module-scss-module__UXxd5a__wrap",
});
})]);

//# sourceMappingURL=_19o6qojrr1nz3._.js.map