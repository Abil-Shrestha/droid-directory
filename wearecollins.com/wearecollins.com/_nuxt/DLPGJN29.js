import {
    f as x,
    B as _,
    C as H,
    G as ee,
    H as te,
    c as m,
    o as i,
    a as c,
    n as r,
    I as M,
    t as b,
    F as L,
    r as P,
    m as s,
    J as q,
    K as ae,
    L as J,
    M as B,
    q as h,
    b as $,
    e as C,
    N as se,
    v as S,
    x as R,
    O as re,
    P as oe,
    s as le,
    k as ne,
    Q as ce,
    w as ie,
    l as ue,
    p as de
} from "./9NVKJyUJ.js";
import {
    m as K
} from "./B_dYEuWT.js";
import {
    s as _e,
    _ as pe
} from "./BXhFokTB.js";
import {
    _ as me
} from "./C_sNeOQV.js";
import {
    _ as fe
} from "./CUmzfOrP.js";
import {
    s as Q
} from "./CbTOucoo.js";
import {
    _ as N
} from "./BfN_2arz.js";
import {
    _ as ve,
    i as X
} from "./DOR6xOvz.js";
import {
    _ as we
} from "./Dg_Evfwd.js";
import {
    _ as ye
} from "./CbQZtaoS.js";
const he = {
        class: "laurels"
    },
    ge = {
        ref: "laurelLeft",
        class: "laurel-wrapper laurel-wrapper--left"
    },
    be = {
        class: "text"
    },
    xe = {
        class: "title"
    },
    ke = {
        class: "platform"
    },
    $e = ["active"],
    Ce = {
        class: "year"
    },
    Ie = ["active"],
    Le = {
        ref: "laurelRight",
        class: "laurel-wrapper laurel-wrapper--right"
    },
    Pe = {
        __name: "HomeLaurelSmall",
        props: {
            data: {
                type: Object,
                required: !0
            }
        },
        setup(t) {
            const d = t;
            let o = null;
            const a = _(0),
                e = _(0);
            return H(() => {
                o = _e(() => {
                    e.value = a.value, a.value = (a.value + 1) % d.data.awards.length, ee(() => {
                        e.value = -99
                    })
                }, 2e3)
            }), te(() => {
                clearInterval(o)
            }), (l, p) => {
                const n = M;
                return i(), m("div", he, [c("div", ge, [r(n, {
                    class: "laurel laurel--left",
                    name: "laurel"
                })], 512), c("div", be, [c("p", null, [c("span", xe, b(t.data.title), 1), c("span", ke, [(i(!0), m(L, null, P(t.data.awards, ({
                    title: u
                }, f) => (i(), m("span", {
                    key: u,
                    active: s(a) == f
                }, b(u), 9, $e))), 128))]), c("span", Ce, [(i(!0), m(L, null, P(t.data.awards, ({
                    year: u
                }, f) => (i(), m("span", {
                    key: u,
                    active: s(a) == f,
                    class: q({
                        "enter-from": s(a) == ("modulo" in l ? l.modulo : s(K))(f - 1, t.data.awards.length),
                        "leave-to": s(a) == ("modulo" in l ? l.modulo : s(K))(f + 1, t.data.awards.length)
                    })
                }, b(u), 11, Ie))), 128))])])]), c("div", Le, [r(n, {
                    class: "laurel laurel--right",
                    name: "laurel"
                })], 512)])
            }
        }
    },
    Se = x(Pe, [
        ["__scopeId", "data-v-68d1afb5"]
    ]),
    He = {
        class: "laurels"
    },
    Oe = {
        class: "laurels__title"
    },
    Me = {
        class: "grid"
    },
    qe = {
        __name: "HomeLaurelLarge",
        props: {
            data: {
                type: Object,
                required: !0
            }
        },
        setup(t) {
            return (d, o) => {
                const a = M;
                return i(), m("div", He, [c("p", Oe, b(t.data.title), 1), c("div", Me, [(i(!0), m(L, null, P(t.data.awards, (e, l) => (i(), m("div", {
                    class: "award",
                    key: l
                }, [r(a, {
                    class: "laurel laurel--left",
                    name: "laurel"
                }), c("p", null, b(e.title) + " " + b(e.year), 1), r(a, {
                    class: "laurel laurel--right",
                    name: "laurel"
                })]))), 128))])])
            }
        }
    },
    Be = x(qe, [
        ["__scopeId", "data-v-cbb076c6"]
    ]),
    Re = {
        class: "reel"
    },
    Ne = {
        __name: "HomeReel",
        props: {
            preview: {
                type: Object,
                required: !0
            },
            previewMobile: {
                type: Object,
                required: !1
            },
            reel: {
                type: Object,
                required: !0
            }
        },
        setup(t) {
            const d = _(null),
                o = _(null),
                a = _(null),
                e = _(null),
                l = _(null),
                p = [],
                n = _(!1);

            function u() {
                n.value = window.innerWidth < 768
            }
            n.value = window.innerWidth < 768, ae({
                escape: () => {
                    w()
                }
            });

            function f(v) {
                v.target.closest(".mux-player") || w()
            }

            function w() {
                d.value.close(), l.value.pause(), document.body.style.overflow = null
            }

            function k() {
                d.value.showModal(), l.value.load(), document.body.style.overflow = "hidden"
            }
            return H(() => {
                u(), window.addEventListener("resize", u);
                const v = document.querySelector(".index-page > .head"),
                    g = Q(J(o.value, {
                        clipPath: ["xywh(10% 0% 80% 85% round 1rem)", "xywh(0% 0% 100% 100% round 1rem)"],
                        y: [0, "10svh"]
                    }, {
                        ease: "easeOut"
                    }), {
                        target: v,
                        offset: ["start start", "end start"]
                    }),
                    y = Q(J(a.value, {
                        scale: [.9, 1]
                    }, {
                        ease: "easeOut"
                    }), {
                        target: v,
                        offset: ["start start", "end start"]
                    });
                p.push(g, y)
            }), B(() => {
                p.forEach(v => v()), window.removeEventListener("resize", u)
            }), (v, g) => {
                const y = me,
                    I = se,
                    O = fe;
                return i(), m("section", Re, [c("div", {
                    ref_key: "previewRef",
                    ref: o,
                    class: "preview-wrapper",
                    onClick: k
                }, [r(I, null, {
                    fallback: h(() => [r(y, {
                        ref_key: "previewPlayer",
                        ref: a,
                        class: "preview-player",
                        "playback-id": t.preview.playbackId,
                        "aspect-ratio": t.preview.aspect_ratio,
                        width: 1244,
                        "auto-ready": !0,
                        "play-on-intersect": !0,
                        "load-after": 0
                    }, null, 8, ["playback-id", "aspect-ratio"])]),
                    default: h(() => [s(n) && t.previewMobile ? (i(), $(y, {
                        key: 0,
                        ref: "previewPlayerMobile",
                        class: "preview-player",
                        "playback-id": t.previewMobile.playbackId,
                        "aspect-ratio": t.previewMobile.aspect_ratio,
                        width: 1244,
                        "auto-ready": !0,
                        "play-on-intersect": !0,
                        "load-after": 0
                    }, null, 8, ["playback-id", "aspect-ratio"])) : C("", !0), !s(n) || !t.previewMobile ? (i(), $(y, {
                        key: 1,
                        ref_key: "previewPlayer",
                        ref: a,
                        class: "preview-player",
                        "playback-id": t.preview.playbackId,
                        "aspect-ratio": t.preview.aspect_ratio,
                        width: 1244,
                        "auto-ready": !0,
                        "play-on-intersect": !0,
                        "load-after": 0
                    }, null, 8, ["playback-id", "aspect-ratio"])) : C("", !0)]),
                    _: 1
                })], 512), r(I, null, {
                    default: h(() => [c("dialog", {
                        ref_key: "reelRef",
                        ref: d,
                        theme: "dark",
                        onClick: f
                    }, [c("div", {
                        ref_key: "reelWrapper",
                        ref: e,
                        class: "reel-wrapper"
                    }, [r(y, {
                        ref_key: "reelPlayer",
                        ref: l,
                        "playback-id": t.reel.playbackId,
                        "aspect-ratio": t.reel.aspect_ratio,
                        width: 1244,
                        "auto-ready": !1,
                        "play-on-intersect": !0,
                        controls: !0,
                        muted: !1
                    }, null, 8, ["playback-id", "aspect-ratio"])], 512), r(O, {
                        class: "closebtn",
                        onClick: w
                    })], 512)]),
                    _: 1
                })])
            }
        }
    },
    Ee = x(Ne, [
        ["__scopeId", "data-v-73e4abd2"]
    ]),
    Ve = {
        class: "programs"
    },
    je = {
        class: "section-head"
    },
    Te = {
        class: "programs-list"
    },
    Ae = {
        __name: "HomePrograms",
        props: {
            data: {
                type: Object,
                required: !0
            },
            programs: {
                type: Array,
                default: () => []
            }
        },
        setup(t) {
            return (d, o) => {
                const a = N,
                    e = R,
                    l = ve,
                    p = M,
                    n = re;
                return i(), m("section", Ve, [c("div", je, [r(a, {
                    title: t.data.title,
                    subtitle: t.data.subtitle,
                    variant: "primary",
                    h: "h2"
                }, null, 8, ["title", "subtitle"]), r(e, {
                    to: "/programs",
                    variant: "solid"
                }, {
                    default: h(() => o[0] || (o[0] = [S("Explore Programs")])),
                    _: 1,
                    __: [0]
                })]), c("div", Te, [r(l, {
                    programs: t.programs,
                    "underline-last-child": !0
                }, null, 8, ["programs"]), r(n, {
                    class: "all-programs",
                    to: "/programs"
                }, {
                    default: h(() => [o[1] || (o[1] = c("span", null, "All Programs (12)", -1)), o[2] || (o[2] = S()), r(p, {
                        name: "arrow-forward"
                    })]),
                    _: 1,
                    __: [1, 2]
                })])])
            }
        }
    },
    ze = x(Ae, [
        ["__scopeId", "data-v-45ed85e9"]
    ]),
    De = {
        class: "section-head"
    },
    Fe = {
        __name: "HomeCaseStudies",
        props: {
            data: {
                type: Object,
                required: !0
            }
        },
        setup(t, {
            expose: d
        }) {
            const o = _(null);
            d({
                root: o
            });
            const a = _(null),
                e = _(!1),
                l = _(!1);
            let p = null;
            return oe(a, ([n]) => {
                clearTimeout(p), e.value = (n == null ? void 0 : n.isIntersecting) || n.boundingClientRect.bottom < 0 || !1, e.value && (l.value = !0, p = setTimeout(() => {
                    l.value = !1
                }, 800))
            }), (n, u) => {
                const f = N,
                    w = R,
                    k = pe,
                    v = we;
                return i(), m("section", {
                    ref_key: "root",
                    ref: o,
                    class: "case-studies"
                }, [c("div", De, [r(f, {
                    title: t.data.title,
                    subtitle: t.data.subtitle,
                    variant: "primary",
                    h: "h2"
                }, null, 8, ["title", "subtitle"]), r(w, {
                    to: "/case-studies",
                    variant: "solid"
                }, {
                    default: h(() => u[0] || (u[0] = [S("Explore")])),
                    _: 1,
                    __: [0]
                })]), r(v, {
                    ref_key: "shelf",
                    ref: a,
                    class: q(["shelf", {
                        "in-view": s(e)
                    }]),
                    entering: s(l)
                }, {
                    default: h(() => [(i(!0), m(L, null, P(t.data.caseStudies, (g, y) => (i(), $(k, {
                        key: g._id,
                        class: "case-study-card",
                        data: g,
                        style: le({
                            "--index": y
                        }),
                        "play-on-intersect": !0
                    }, null, 8, ["data", "style"]))), 128))]),
                    _: 1
                }, 8, ["class", "entering"])], 512)
            }
        }
    },
    Ge = x(Fe, [
        ["__scopeId", "data-v-315497bb"]
    ]),
    We = {
        class: "section-head"
    },
    Ue = {
        __name: "HomeArtsCulture",
        props: {
            data: {
                type: Object,
                required: !0
            }
        },
        setup(t) {
            const d = _(null),
                o = [],
                a = _(!1);
            return H(() => {
                o.push(X(d.value, () => (a.value = !0, () => {
                    a.value = !1
                }), {}))
            }), B(() => {
                o.forEach(e => e())
            }), (e, l) => {
                const p = ye,
                    n = N,
                    u = R;
                return i(), m("section", {
                    ref_key: "wrapper",
                    ref: d,
                    class: q(["arts-culture", {
                        "in-view": s(a)
                    }]),
                    theme: "dark"
                }, [r(p, {
                    stories: t.data.stories,
                    class: "stories",
                    inset: !0
                }, null, 8, ["stories"]), c("div", We, [r(n, {
                    title: t.data.title,
                    subtitle: t.data.subtitle,
                    variant: "primary",
                    h: "h2"
                }, null, 8, ["title", "subtitle"]), r(u, {
                    to: "/arts-culture",
                    variant: "solid"
                }, {
                    default: h(() => l[0] || (l[0] = [S("Explore")])),
                    _: 1,
                    __: [0]
                })])], 2)
            }
        }
    },
    Je = x(Ue, [
        ["__scopeId", "data-v-01680bf3"]
    ]),
    Ke = {
        class: "index-page"
    },
    Qe = {
        class: "head"
    },
    Xe = {
        class: "head__title"
    },
    Ye = {
        __name: "index",
        async setup(t) {
            var u, f;
            let d, o;
            const a = ne();
            a.value.value = "light";
            const {
                data: e,
                fetchIndexPage: l
            } = ce();
            [d, o] = ie(() => l()), await d, o();
            const p = _(null),
                n = [];
            return H(() => {
                const w = X(p.value.root, () => (a.tween("dark"), k => {
                    k.boundingClientRect.top >= 0 && a.tween("light")
                }), {
                    margin: "0px 0px -50% 0px"
                });
                n.push(w), requestAnimationFrame(() => {
                    a.value.value = p.value.root.getBoundingClientRect().top < window.innerHeight / 2 ? "dark" : "light"
                })
            }), B(() => {
                n.forEach(w => w())
            }), ue({
                titleTemplate: "COLLINS",
                title: "COLLINS",
                description: (u = e == null ? void 0 : e.value) == null ? void 0 : u.title,
                ogTitle: "COLLINS",
                ogDescription: (f = e == null ? void 0 : e.value) == null ? void 0 : f.title
            }), (w, k) => {
                var E, V, j, T, A, z, D, F, G, W, U;
                const v = Se,
                    g = Be,
                    y = Ee,
                    I = ze,
                    O = Ge,
                    Y = Je,
                    Z = de;
                return i(), m("div", Ke, [c("section", Qe, [c("h1", Xe, b((E = s(e)) == null ? void 0 : E.title), 1), (V = s(e)) != null && V.awards ? (i(), $(v, {
                    key: 0,
                    data: s(e).awards,
                    class: "laurels laurels--small"
                }, null, 8, ["data"])) : C("", !0), (j = s(e)) != null && j.awards ? (i(), $(g, {
                    key: 1,
                    data: s(e).awards,
                    class: "laurels laurels--large"
                }, null, 8, ["data"])) : C("", !0)]), r(y, {
                    preview: (T = s(e)) == null ? void 0 : T.reelPreview,
                    "preview-mobile": (A = s(e)) == null ? void 0 : A.reelPreviewMobile,
                    reel: (z = s(e)) == null ? void 0 : z.reel
                }, null, 8, ["preview", "preview-mobile", "reel"]), r(I, {
                    data: (D = s(e)) == null ? void 0 : D.programs,
                    programs: (F = s(e)) == null ? void 0 : F.featuredPrograms
                }, null, 8, ["data", "programs"]), r(O, {
                    ref_key: "caseStudies",
                    ref: p,
                    data: (G = s(e)) == null ? void 0 : G.caseStudies
                }, null, 8, ["data"]), (W = s(e)) != null && W.artsCulture ? (i(), $(Y, {
                    key: 0,
                    data: (U = s(e)) == null ? void 0 : U.artsCulture
                }, null, 8, ["data"])) : C("", !0), r(Z)])
            }
        }
    },
    it = x(Ye, [
        ["__scopeId", "data-v-c88060ef"]
    ]);
export {
    it as
    default
};