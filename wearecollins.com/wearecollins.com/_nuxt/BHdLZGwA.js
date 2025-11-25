import {
    h as ie,
    al as ue,
    f as ce,
    B as x,
    W as M,
    k as de,
    am as ve,
    D as pe,
    a5 as I,
    an as me,
    c as fe,
    o as he,
    a as L,
    n as ye,
    ao as we,
    m as ge,
    J as xe,
    L as r,
    ai as A
} from "./9NVKJyUJ.js";
import {
    _ as be
} from "./CUmzfOrP.js";
import {
    c as f,
    a as h
} from "./B_dYEuWT.js";

function Ae(E) {
    const C = ie();
    return ue(C.client).image(E)
}
let _ = null,
    b = null,
    X = !1;

function Se() {
    X || typeof document > "u" || (_ = document.createElement("label"), _.setAttribute("for", "haptic"), _.style.display = "none", b = document.createElement("input"), b.type = "checkbox", b.setAttribute("switch", ""), b.id = "haptic", b.style.display = "none", document.body.appendChild(_), document.body.appendChild(b), X = !0)
}

function _e() {
    return Se(), {
        trigger: () => {
            _ && _.click()
        }
    }
}
const Ee = ["theme"],
    ke = {
        class: "sheet__background"
    },
    Pe = ["scrolled"],
    S = .6,
    Te = {
        __name: "ModalSheet",
        props: {
            class: {
                type: String,
                    default: ""
            },
            theme: {
                type: String,
                default: "light"
            },
            level: {
                type: Number,
                default: 1
            }
        },
        emits: ["open", "close"],
        setup(E, {
            expose: C,
            emit: O
        }) {
            const s = E,
                n = x(null),
                Z = x(null),
                u = {},
                V = M("themeColor"),
                D = de(),
                ee = ve(),
                N = M("menuOpen", () => !1),
                o = ee.vueApp._container;
            let y;
            const k = [.5, .3, 0, 1];
            let c = 0,
                i = null;
            const d = M("highestModalLevel", () => 0),
                {
                    trigger: te
                } = _e(),
                Y = pe(() => s.level === d.value);

            function q() {
                return new Promise(e => {
                    var a, t;
                    (a = n.value) == null || a.style.setProperty("--view-transition-duration", null), (t = n.value) == null || t.style.setProperty("--view-transition-easing", null), d.value = s.level, requestAnimationFrame(() => {
                        s.level === 1 && (c = window.scrollY, y = y || o.querySelector(".app-header"), o.setAttribute("inert", !0), document.body.style.overscrollBehavior = document.documentElement.style.overscrollBehavior = "none", document.body.style.overflow = document.documentElement.style.overflow = "hidden"), document.body.addEventListener("click", W), window.addEventListener("keydown", z), e()
                    })
                })
            }
            async function R({
                scrollToTop: e = !0
            } = {}) {
                const a = document == null ? void 0 : document.querySelector(":root");
                if (i = i ? ? parseInt(getComputedStyle(document.documentElement).getPropertyValue("--safe-area-inset-top")), r(n.value, {
                        transform: "translate(0,0vh)"
                    }, {
                        duration: .45,
                        ease: [.5, .3, 0, 1]
                    }), s.level > 1) {
                    const t = n.value.parentNode.closest("dialog");
                    await r([
                        [t, {
                            transform: `translate(0,${10-Math.max(20,i)}px) scale(0.95)`,
                            filter: "saturate(0.4) brightness(0.4)"
                        }, {
                            duration: S,
                            ease: k
                        }]
                    ]);
                    return
                }
                r(o, {
                    filter: "saturate(0.4)"
                }, {
                    duration: .3,
                    ease: "easeInOut",
                    delay: S - .3
                }), r(N.value ? "#000000" : D.value.value.background, "#2F2E2E", {
                    duration: .25,
                    ease: "easeIn",
                    onUpdate: t => {
                        V.value = t, a.style.setProperty("--color-html", t)
                    }
                }), requestAnimationFrame(() => {
                    e && n.value.scrollTo({
                        top: 0
                    }), y.style.top = `${c}px`, o.style.transformOrigin = `center ${c}px`
                }), await r([
                    [o, {
                        clipPath: `xywh(0px ${c}px 100vw 100lvh round ${i||0}px)`
                    }, {
                        duration: 0
                    }],
                    [o, {
                        clipPath: `xywh(0px ${c}px 100vw 100lvh round 24px)`,
                        scale: .95,
                        y: Math.max(10, i - 5),
                        opacity: .4
                    }, {
                        duration: S,
                        ease: k
                    }]
                ])
            }
            async function F() {
                const e = document == null ? void 0 : document.querySelector(":root"),
                    a = new Promise(t => {
                        r(n.value, {
                            transform: "translate(0,100vh)"
                        }, {
                            duration: .45,
                            ease: [.5, .3, 0, 1]
                        }).then(t)
                    });
                if (s.level > 1) {
                    const t = n.value.parentNode.closest("dialog");
                    r([
                        [t, {
                            transform: "translate(0,0px) scale(1)",
                            filter: "none"
                        }, {
                            duration: S,
                            ease: k
                        }]
                    ]), await a;
                    return
                }
                r(o, {
                    filter: "saturate(1)"
                }, {
                    duration: .3,
                    ease: "easeInOut"
                }), r("#2F2E2E", N.value ? "#000000" : D.value.value.background, {
                    duration: .3,
                    ease: "easeInOut",
                    delay: S - .3,
                    onUpdate: t => {
                        V.value = t, e.style.setProperty("--color-html", t)
                    }
                }).then(() => {
                    o.style.filter = null
                }), r([
                    [o, {
                        clipPath: `xywh(0px ${c}px 100vw 100lvh round ${i||0}px)`,
                        scale: 1,
                        y: 0,
                        opacity: 1
                    }, {
                        duration: S,
                        ease: k
                    }],
                    [o, {
                        clipPath: `xywh(0px 0 100% 100% round ${i||0}px)`
                    }, {
                        duration: 0
                    }]
                ]).then(() => {
                    y = y || o.querySelector(".app-header"), y.style.top = "0px", o.style.transform = null, o.style.transformOrigin = null, o.style.clipPath = null
                }), await a
            }

            function U() {
                var e, a;
                (a = (e = n.value).close) == null || a.call(e), document.body.removeEventListener("click", W), s.level === 1 && (document.body.style.overscrollBehavior = document.documentElement.style.overscrollBehavior = "auto", document.body.style.overflow = document.documentElement.style.overflow = "", o.removeAttribute("inert")), d.value = s.level - 1
            }

            function z(e) {
                e.key === "Escape" && s.level === d.value && w()
            }

            function W(e) {
                e.target === n.value && s.level === d.value && w()
            }

            function ae() {
                s.level === d.value && w()
            }
            const v = x(!1);
            async function ne({
                scrollToTop: e = !0
            } = {}) {
                var a, t;
                v.value || (v.value = !0, te(), await q(), j("open"), (t = (a = n.value).showModal) == null || t.call(a), R({
                    scrollToTop: e
                }))
            }
            async function w() {
                v.value !== !1 && (v.value = !1, window.removeEventListener("keydown", z), await F(), U(), j("close"))
            }
            I(v, e => {
                var a;
                if (e) setTimeout(() => {
                    u.clearTouchStart = A(window, "touchstart", le), u.clearTouchMove = A(window, "touchmove", oe, {
                        passive: !1
                    })
                }, 500);
                else
                    for (const t in u)(a = u[t]) == null || a.call(u)
            });
            const p = {
                    timeStamp: 0,
                    value: 0,
                    scrollY: 0
                },
                l = {
                    timeStamp: 0,
                    value: 0,
                    prevValue: 0
                },
                P = x(0);
            let $ = !1,
                m = !1;

            function le(e) {
                var a;
                e.target.nodeName === "DIALOG" || !Y.value || (e.stopPropagation(), $ = e.target.closest(".handle-wrapper"), p.value = e.touches[0].clientY, p.scrollY = ($ ? 0 : (a = n.value) == null ? void 0 : a.scrollTop) || 0, p.timeStamp = e.timeStamp, m = $ || p.scrollY === 0, m && e.preventDefault(), u.clearTouchEnd = A(window, "touchend", re))
            }

            function oe(e) {
                if (!m || (e.stopPropagation(), !$ && n.value.scrollTop > 0 && l.value <= 0)) return;
                const a = l.value;
                l.value = e.touches[0].clientY - p.value - p.scrollY, l.timeStamp = e.timeStamp;
                const t = (l.value - a) * -1,
                    B = l.value - l.prevValue;
                if (P.value += Math.abs(B), l.prevValue = a, !(t > 0 && l.value <= 0)) {
                    if (e.preventDefault(), r(n.value, {
                            transform: `translate(0, ${l.value}px)`
                        }, {
                            duration: 0
                        }), s.level === 2) {
                        const g = n.value.parentNode.closest("dialog"),
                            T = f(h(l.value, 0, window.innerHeight, .95, 1), .95, 1),
                            H = f(h(l.value, 0, window.innerHeight, -10, 0), -10, 0),
                            Q = f(h(l.value, 0, window.innerHeight, .4, 1), .4, 1);
                        r(g, {
                            transform: `translate(0, ${H}px) scale(${T})`,
                            filter: `saturate(${Q}) brightness(${Q})`
                        }, {
                            duration: 0
                        })
                    } else if (s.level === d.value) {
                        const g = f(h(l.value, 0, window.innerHeight, 24, i || 0), 0, i || 24),
                            T = f(h(l.value, 0, window.innerHeight, .95, 1), .95, 1),
                            H = f(h(l.value, 0, window.innerHeight, Math.max(10, i - 5), 0), 0, Math.max(10, i - 5));
                        r([
                            [o, {
                                clipPath: `xywh(0px ${c}px 100vw 100lvh round ${g}px)`,
                                scale: T,
                                y: H
                            }, {
                                duration: 0
                            }]
                        ])
                    }
                }
            }

            function re(e) {
                var B, g;
                if (u.clearTouchEnd(), !m) {
                    m = !1, P.value = 0, l.value = 0, l.prevValue = 0;
                    return
                }
                if (P.value <= 10) {
                    m = !1, P.value = 0, l.value = 0, l.prevValue = 0;
                    return
                }
                const a = e.timeStamp - p.timeStamp,
                    t = l.value / a;
                if (t >= .5 || l.value >= 200) {
                    const T = f(h(t, 0, 1.5, 450, 200), 0, 450);
                    (B = n.value) == null || B.style.setProperty("--view-transition-duration", `${T}ms`), (g = n.value) == null || g.style.setProperty("--view-transition-easing", "cubic-bezier(0.25, 0.25, 0.75, 0.75)"), w()
                } else r(n.value, {
                    transform: "translate(0, 0)"
                }, {
                    duration: .25,
                    ease: k
                });
                m = !1, P.value = 0, l.value = 0, l.prevValue = 0
            }
            me((e, a, t) => {
                v.value ? (w(), t(!1)) : t()
            });
            const G = x(null),
                J = x(!1);
            let K = null;

            function se() {
                J.value = n.value.scrollTop > 10
            }
            I(G, e => {
                e ? K = A(n, "scroll", se, {
                    passive: !0
                }) : K()
            }), I(Y, e => {
                n.value && (e ? n.value.style.pointerEvents = "auto" : n.value.style.pointerEvents = "none")
            }, {
                immediate: !0
            }), C({
                onEnter: R,
                onBeforeEnter: q,
                onLeave: F,
                onAfterLeave: U,
                open: ne,
                close: w,
                visible: v,
                scrollTo: e => {
                    n.value.scrollTo(e)
                }
            });
            const j = O;
            return (e, a) => {
                const t = be;
                return he(), fe("dialog", {
                    ref_key: "sheetRef",
                    ref: n,
                    class: xe(["sheet", E.class]),
                    theme: E.theme
                }, [L("div", ke, [L("div", {
                    ref_key: "sheetRefInner",
                    ref: Z,
                    class: "sheet__inner"
                }, [L("div", {
                    ref_key: "handleWrapper",
                    ref: G,
                    class: "handle-wrapper",
                    scrolled: ge(J)
                }, a[0] || (a[0] = [L("div", {
                    class: "handle"
                }, null, -1)]), 8, Pe), ye(t, {
                    class: "closeBtn",
                    onClick: ae
                }), we(e.$slots, "default", {}, void 0, !0)], 512)])], 10, Ee)
            }
        }
    },
    Ce = ce(Te, [
        ["__scopeId", "data-v-734085e0"]
    ]);
export {
    Ce as _, Ae as u
};