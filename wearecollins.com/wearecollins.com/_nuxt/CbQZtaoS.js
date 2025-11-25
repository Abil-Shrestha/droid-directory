import {
    f as z,
    Z as q,
    D as C,
    K as F,
    c as n,
    o as t,
    a as l,
    e as _,
    F as i,
    r as g,
    b as m,
    m as d,
    s as L,
    q as O,
    t as P,
    $ as R,
    I as T,
    a0 as V,
    J as j,
    _ as A,
    x as J
} from "./9NVKJyUJ.js";
import {
    m as I
} from "./B_dYEuWT.js";
const K = {
        class: "images"
    },
    M = {
        key: 0,
        class: "controls"
    },
    Z = {
        class: "shell"
    },
    y = {
        key: 0,
        class: "nav"
    },
    G = ["active", "onClick"],
    H = {
        class: "links"
    },
    S = 8,
    Q = {
        __name: "Stories",
        props: {
            stories: {
                type: Object,
                required: !0
            },
            inset: {
                type: Boolean,
                default: !1
            }
        },
        setup(a) {
            const p = a;
            let h = new Date;
            const x = q(),
                f = C(() => (x.value - h) / 1e3 / S % p.stories.length),
                c = C(() => Math.floor(f.value));

            function v(r) {
                const u = r * S * 1e3;
                h = new Date(x.value - u)
            }

            function k() {
                v(I(c.value - 1, p.stories.length))
            }

            function $() {
                v(I(c.value + 1, p.stories.length))
            }
            return F({
                arrowleft: k,
                arrowright: $
            }, {
                chainDelay: 500
            }), (r, u) => {
                const D = A,
                    B = R,
                    E = T,
                    N = J;
                return t(), n("div", {
                    class: j(["stories", {
                        inset: a.inset
                    }])
                }, [l("div", K, [(t(!0), n(i, null, g(a.stories, (e, s) => {
                    var o, b, w;
                    return t(), n(i, null, [e.coverImage ? (t(), m(D, {
                        key: `img${e==null?void 0:e._id}`,
                        class: "stories__bg-img",
                        active: s === d(c),
                        src: (o = e.coverImage) == null ? void 0 : o._id,
                        placeholder: (b = e.coverImage) == null ? void 0 : b.lqip,
                        alt: (w = e.coverImage) == null ? void 0 : w.alt,
                        loading: "lazy",
                        sizes: "400px sm:650px md:800px lg:1500px xl:2000px"
                    }, null, 8, ["active", "src", "placeholder", "alt"])) : _("", !0)], 64)
                }), 256))]), a.stories.length > 1 ? (t(), n("div", M, [l("button", {
                    "aria-label": "previous slide",
                    onClick: k
                }), l("button", {
                    "aria-label": "next slide",
                    onClick: $
                })])) : _("", !0), l("div", Z, [a.stories.length > 1 ? (t(), n("div", y, [(t(!0), n(i, null, g(a.stories, (e, s) => (t(), n("div", {
                    key: `progress${s}`,
                    class: "progress",
                    active: s === d(c),
                    style: L({
                        "--progress": `${d(f)-s}`
                    }),
                    onClick: o => v(s)
                }, u[0] || (u[0] = [l("div", {
                    class: "inner"
                }, null, -1)]), 12, G))), 128))])) : _("", !0), l("div", H, [(t(!0), n(i, null, g(a.stories, (e, s) => {
                    var o;
                    return t(), n(i, null, [(o = e == null ? void 0 : e.slug) != null && o.current ? (t(), m(N, {
                        key: `link${e==null?void 0:e._id}`,
                        to: {
                            name: e._type === "story" && e.contentType === "article" ? `${(r._.provides[V]||r.$route).matched[0].name}-story-slug` : "case-studies-slug",
                            params: {
                                slug: e.slug.current
                            }
                        },
                        class: "story-link",
                        active: s === d(c),
                        variant: "translucent"
                    }, {
                        default: O(() => [l("span", null, P(e.title), 1), e.contentType === "article" ? (t(), m(B, {
                            key: 0,
                            class: "icon"
                        })) : (t(), m(E, {
                            key: 1,
                            name: "chevron-right",
                            style: {
                                "margin-inline": "-0.25rem"
                            }
                        }))]),
                        _: 2
                    }, 1032, ["to", "active"])) : _("", !0)], 64)
                }), 256))])])], 2)
            }
        }
    },
    X = z(Q, [
        ["__scopeId", "data-v-08aef671"]
    ]);
export {
    X as _
};