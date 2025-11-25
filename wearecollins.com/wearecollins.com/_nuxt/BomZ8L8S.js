import {
    d,
    c as a,
    o as s,
    e as r,
    t as o,
    J as h,
    f,
    ap as i,
    aq as _,
    ar as x,
    as as b
} from "./9NVKJyUJ.js";
const g = {
        key: 0,
        class: "title text-xl"
    },
    C = {
        key: 1,
        class: "excerpt text-title-sm"
    },
    V = d({
        __name: "Head",
        props: {
            title: {
                type: String,
                required: !0
            },
            excerpt: {
                type: String,
                default: null
            },
            variant: {
                type: String,
                default: "default"
            }
        },
        setup(e) {
            return (n, c) => (s(), a("hgroup", {
                class: h(["head", `head--${e.variant}`])
            }, [e.title ? (s(), a("h1", g, o(e.title), 1)) : r("", !0), e.excerpt ? (s(), a("p", C, o(e.excerpt), 1)) : r("", !0)], 2))
        }
    }),
    k = Object.assign(f(V, [
        ["__scopeId", "data-v-3021405d"]
    ]), {
        __name: "CasestudyHead"
    });

function O(e, n) {
    return (c, l) => d({
        inheritAttrs: !1,
        props: e,
        emits: ["hydrated"],
        setup(u, t) {
            const m = i({
                    loader: l
                }),
                p = i({
                    hydrate: n(u),
                    loader: () => Promise.resolve(m)
                }),
                y = () => {
                    t.emit("hydrated")
                };
            return () => _(p, x(t.attrs, {
                onVnodeMounted: y
            }), t.slots)
        }
    })
}
const S = O({
    hydrateOnVisible: {
        type: [Object, Boolean],
        required: !1
    }
}, e => b(e.hydrateOnVisible === !0 ? void 0 : e.hydrateOnVisible));
export {
    k as _, S as c
};