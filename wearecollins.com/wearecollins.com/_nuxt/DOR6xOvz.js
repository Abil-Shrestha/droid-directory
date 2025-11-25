import {
    a1 as w,
    d as x,
    B as b,
    c as l,
    o as m,
    F as I,
    r as B,
    J as g,
    m as C,
    n as p,
    q as E,
    a as h,
    t as v,
    I as L,
    R as k,
    f as M
} from "./9NVKJyUJ.js";
const N = {
    some: 0,
    all: 1
};

function q(u, n, {
    root: o,
    margin: d,
    amount: t = "some"
} = {}) {
    const c = w(u),
        e = new WeakMap,
        r = i => {
            i.forEach(s => {
                const _ = e.get(s.target);
                if (s.isIntersecting !== !!_)
                    if (s.isIntersecting) {
                        const f = n(s.target, s);
                        typeof f == "function" ? e.set(s.target, f) : a.unobserve(s.target)
                    } else typeof _ == "function" && (_(s), e.delete(s.target))
            })
        },
        a = new IntersectionObserver(r, {
            root: o,
            rootMargin: d,
            threshold: typeof t == "number" ? t : N[t]
        });
    return c.forEach(i => a.observe(i)), () => a.disconnect()
}
const O = ["onMouseenter"],
    V = {
        class: "program__title"
    },
    $ = {
        class: "program__excerpt"
    },
    F = x({
        __name: "List",
        props: {
            programs: {},
            underlineLastChild: {
                type: Boolean
            }
        },
        setup(u) {
            const n = b(0);
            return (o, d) => {
                const t = L,
                    c = k;
                return m(), l("ul", {
                    class: g({
                        "underline-last-child": o.underlineLastChild
                    })
                }, [(m(!0), l(I, null, B(o.programs, (e, r) => (m(), l("li", {
                    key: e._id,
                    class: g(["program", {
                        hover: C(n) === r
                    }]),
                    onMouseenter: a => n.value = r
                }, [p(c, {
                    to: `/programs/${e==null?void 0:e.slug.current}`
                }, {
                    default: E(() => [h("span", V, v(e == null ? void 0 : e.title), 1), h("span", $, v(e == null ? void 0 : e.excerpt), 1), p(t, {
                        class: "program__arrow",
                        name: "arrow-forward"
                    })]),
                    _: 2
                }, 1032, ["to"])], 42, O))), 128))], 2)
            }
        }
    }),
    z = Object.assign(M(F, [
        ["__scopeId", "data-v-d5534b7e"]
    ]), {
        __name: "ProgramList"
    });
export {
    z as _, q as i
};