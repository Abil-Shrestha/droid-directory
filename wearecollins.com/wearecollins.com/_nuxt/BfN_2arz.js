import {
    f as l,
    D as c,
    c as n,
    o as a,
    b as i,
    e as r,
    q as u,
    v as d,
    t as s,
    J as h,
    S as m,
    m as p
} from "./9NVKJyUJ.js";
const y = {
        key: 1
    },
    f = {
        __name: "HeadGroup",
        props: {
            title: {
                type: String,
                default: null
            },
            subtitle: {
                type: String,
                default: null
            },
            variant: {
                type: String,
                default: "secondary",
                validator: t => ["primary", "secondary"].includes(t)
            },
            h: {
                type: String,
                default: "h2",
                validator: t => ["h1", "h2"].includes(t)
            }
        },
        setup(t) {
            const e = t,
                o = c(() => e.variant === "primary" ? e.h === "h2" ? "h2" : "h1" : e.h === "h1" ? "h1" : "h2");
            return (v, _) => (a(), n("hgroup", null, [t.title ? (a(), i(m(p(o)), {
                key: 0,
                class: h(t.variant)
            }, {
                default: u(() => [d(s(t.title), 1)]),
                _: 1
            }, 8, ["class"])) : r("", !0), t.subtitle ? (a(), n("p", y, s(t.subtitle), 1)) : r("", !0)]))
        }
    },
    x = l(f, [
        ["__scopeId", "data-v-07d7ee34"]
    ]);
export {
    x as _
};