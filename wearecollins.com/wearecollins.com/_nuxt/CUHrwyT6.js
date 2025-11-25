import {
    _ as E
} from "./wB2eGUtg.js";
import {
    d as M,
    ak as T,
    B as j,
    E as D,
    c as n,
    o as t,
    e as r,
    b as w,
    a as s,
    n as C,
    m as i,
    q as S,
    a9 as W,
    F as c,
    r as L,
    t as B,
    x as z,
    f as G
} from "./9NVKJyUJ.js";
import {
    _ as H
} from "./BHdLZGwA.js";
import {
    w as J,
    I as K
} from "./CVF8vqgk.js";
const Q = {
        key: 0,
        class: "story"
    },
    U = ["theme"],
    X = {
        class: "storysheet__content"
    },
    Y = {
        key: 0,
        class: "storysheet__body"
    },
    Z = {
        class: "storysheet__credits"
    },
    $ = {
        class: "label"
    },
    ee = M({
        __name: "Story",
        props: {
            body: {
                type: Array,
                required: !0
            },
            credits: {
                type: Array,
                default: () => []
            },
            theme: {
                type: String,
                default: "alt"
            },
            maxPreviewLength: {
                type: Number,
                default: 180
            }
        },
        setup(e, {
            expose: P
        }) {
            var _, f, x, p;
            const l = e,
                m = J(l.body),
                d = m.length,
                q = d <= l.maxPreviewLength ? m : T((p = (x = (f = (_ = l.body) == null ? void 0 : _[0]) == null ? void 0 : f.children) == null ? void 0 : x[0]) == null ? void 0 : p.text),
                u = j(null);

            function h() {
                var a, o;
                (o = (a = u.value) == null ? void 0 : a.open) == null || o.call(a)
            }

            function N() {
                window.innerWidth < 768 && d > l.maxPreviewLength && h()
            }
            const y = D();

            function F() {
                y.replace({
                    query: {
                        story: !0
                    }
                })
            }

            function I() {
                y.replace({
                    query: {}
                })
            }
            return P({
                openSheet: h
            }), (a, o) => {
                var k;
                const O = E,
                    R = z,
                    V = H;
                return t(), n(c, null, [e.body ? (t(), n("section", Q, [s("div", {
                    class: "story-card",
                    theme: e.theme === "dark" ? "dark" : "alt",
                    onClick: N
                }, [C(O, {
                    text: i(q),
                    slice: e.maxPreviewLength,
                    breakpoint: 768,
                    theme: e.theme
                }, null, 8, ["text", "slice", "theme"]), i(d) > e.maxPreviewLength ? (t(), w(R, {
                    key: 0,
                    "aria-haspopup": "dialog",
                    "aria-expanded": (k = i(u)) == null ? void 0 : k.visible,
                    icon: "expand",
                    onClick: W(h, ["prevent"]),
                    theme: e.theme === "dark" ? "dark" : "light"
                }, {
                    default: S(() => o[0] || (o[0] = [s("span", null, "Read the full story", -1)])),
                    _: 1,
                    __: [0]
                }, 8, ["aria-expanded", "theme"])) : r("", !0)], 8, U)])) : r("", !0), e.body ? (t(), w(V, {
                    key: 1,
                    ref_key: "sheet",
                    ref: u,
                    class: "storysheet",
                    theme: e.theme,
                    onOpen: F,
                    onClose: I
                }, {
                    default: S(() => {
                        var g;
                        return [s("div", X, [e.body ? (t(), n("div", Y, [C(i(K), {
                            value: e.body
                        }, null, 8, ["value"])])) : r("", !0), (g = e.credits) != null && g.length ? (t(), n(c, {
                            key: 1
                        }, [o[1] || (o[1] = s("hr", null, null, -1)), s("dl", Z, [(t(!0), n(c, null, L(e.credits, ({
                            label: v,
                            name: A
                        }) => (t(), n("div", {
                            key: v
                        }, [s("dt", $, B(v), 1), s("dd", null, [(t(!0), n(c, null, L(A, b => (t(), n("span", {
                            key: b
                        }, B(b), 1))), 128))])]))), 128))])], 64)) : r("", !0)])]
                    }),
                    _: 1
                }, 8, ["theme"])) : r("", !0)], 64)
            }
        }
    }),
    ae = Object.assign(G(ee, [
        ["__scopeId", "data-v-e1538032"]
    ]), {
        __name: "CasestudyStory"
    });
export {
    ae as _
};