import {
    f as S,
    B as m,
    ac as _,
    at as b,
    D as L,
    k as B,
    au as N,
    c,
    o as n,
    e as p,
    a as T,
    t as i,
    m as x,
    L as v
} from "./9NVKJyUJ.js";
import {
    s as g
} from "./CbTOucoo.js";
const w = ["noscroll", "theme"],
    C = {
        key: 0
    },
    D = {
        __name: "TextScrollFill",
        props: {
            text: {
                type: String,
                required: !0
            },
            slice: {
                type: Number,
                default: null
            },
            breakpoint: {
                type: Number,
                default: 0
            },
            theme: {
                type: String,
                default: "light"
            },
            dropcap: {
                type: Boolean,
                default: !1
            }
        },
        setup(e) {
            const a = e,
                h = a.slice ? a.text.slice(a.dropcap ? 1 : 0, a.slice || 180).trim() : a.text.slice(a.dropcap ? 1 : 0).trim(),
                r = m(null),
                s = m(null),
                t = {},
                y = _(),
                k = b(`(width >= ${a.breakpoint}px)`),
                u = L(() => y.value && k.value),
                f = B().value;
            return N(() => {
                var o, l;
                (o = t.firstLetter) == null || o.call(t), (l = t.excerpt) == null || l.call(t), u.value && (r.value && (t.firstLetter = g(v(r.value, {
                    backgroundColor: [f.value.key === "light" ? "var(--color-grey-80)" : "var(--color-grey-30)", f.value.foreground]
                }), {
                    target: r.value,
                    offset: ["start 0.82", "start 0.8"]
                })), s.value && (t.excerpt = g(v(s.value, {
                    backgroundSize: "200% 100%"
                }), {
                    target: s.value,
                    offset: ["start 0.8", "start 0.2"]
                })))
            }), (o, l) => {
                var d;
                return n(), c("div", {
                    class: "text-scroll-fill",
                    noscroll: !x(u),
                    theme: e.theme
                }, [e.text ? (n(), c("p", C, [e.dropcap ? (n(), c("span", {
                    key: 0,
                    ref_key: "firstLetter",
                    ref: r,
                    class: "dropcap"
                }, i((d = e.text) == null ? void 0 : d.slice(0, 1).trim()), 513)) : p("", !0), T("span", {
                    ref_key: "excerpt",
                    ref: s
                }, i(x(h)) + i(e.slice && e.text.length > e.slice ? "..." : ""), 513)])) : p("", !0)], 8, w)
            }
        }
    },
    V = S(D, [
        ["__scopeId", "data-v-d6393028"]
    ]);
export {
    V as _
};