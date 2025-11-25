const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./7b8W5NCd.js", "./BfN_2arz.js", "./9NVKJyUJ.js", "./entry.DETpZ8_L.css", "./HeadGroup.C0CgrQEY.css", "./Features.k6TUG-q6.css", "./B3jqNbBt.js", "./Dg_Evfwd.js", "./AppCarousel.BTtQUsJd.css", "./Impact.DCUpaxET.css"]))) => i.map(i => d[i]);
import {
    f as K,
    c as i,
    o as s,
    a as n,
    b as g,
    e as u,
    k as ce,
    z as _e,
    w as W,
    D as v,
    W as me,
    B as pe,
    C as de,
    H as ge,
    l as fe,
    n as d,
    m as t,
    F as X,
    r as Y,
    X as he,
    Y as Q,
    t as J,
    q as ve,
    _ as ye,
    R as xe,
    p as ke
} from "./9NVKJyUJ.js";
import {
    _ as be,
    c as Z
} from "./BomZ8L8S.js";
import {
    _ as Se
} from "./CbQZtaoS.js";
import {
    _ as Le
} from "./wB2eGUtg.js";
import {
    _ as Pe
} from "./BfN_2arz.js";
import {
    i as Ce,
    _ as we
} from "./DOR6xOvz.js";
import {
    w as Ie
} from "./CVF8vqgk.js";
import "./B_dYEuWT.js";
import "./CbTOucoo.js";
const Te = {
        ref: "root",
        class: "hero"
    },
    Me = {
        class: "hero__head"
    },
    Ve = {
        __name: "ProgramHead",
        props: {
            title: {
                type: String,
                default: "Case Studies"
            },
            subtitle: {
                type: String,
                default: "Design is what we make possible."
            },
            caseStudies: {
                type: Array,
                required: !0
            },
            cta: {
                type: Object,
                default: () => ({})
            }
        },
        setup(l) {
            return (c, _) => {
                const m = be;
                return s(), i("header", Te, [n("div", Me, [_[0] || (_[0] = n("small", {
                    class: "text-title-sm"
                }, "Program", -1)), l.title ? (s(), g(m, {
                    key: 0,
                    title: l.title,
                    excerpt: l.subtitle
                }, null, 8, ["title", "excerpt"])) : u("", !0)])], 512)
            }
        }
    },
    $e = K(Ve, [
        ["__scopeId", "data-v-d688ddad"]
    ]),
    ze = Z("components/Program/Features.vue", () => Q(() =>
        import ("./7b8W5NCd.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5]),
        import.meta.url).then(l => l.default || l)),
    Fe = Z("components/Casestudy/Impact.vue", () => Q(() =>
        import ("./B3jqNbBt.js"), __vite__mapDeps([6, 1, 2, 3, 4, 7, 8, 9]),
        import.meta.url).then(l => l.default || l)),
    Ne = {
        class: "program-page"
    },
    Be = {
        class: "program-page__hero"
    },
    De = {
        key: 0,
        class: "meta-story-grid"
    },
    Ee = {
        class: "meta"
    },
    Re = {
        key: 0
    },
    Ae = {
        key: 1
    },
    He = {
        class: "logo-marks"
    },
    Oe = {
        class: "tooltip"
    },
    qe = {
        __name: "[slug]",
        async setup(l) {
            var S, L, P, C;
            let c, _;
            const m = ce();
            m.value.value = "light";
            const {
                slug: y
            } = _e().params, {
                data: e,
                fetchProgram: ee
            } = ([c, _] = W(() => he()), c = await c, _(), c);
            [c, _] = W(() => ee(y)), await c, _(), console.log(e.value);
            const x = v(() => {
                    var o, a;
                    return (a = [...((o = e.value) == null ? void 0 : o.caseStudies) || []].filter(({
                        coverImage: p
                    }) => !!p)) == null ? void 0 : a.slice(0, 4)
                }),
                k = v(() => {
                    var o, a;
                    return [...((o = e.value) == null ? void 0 : o.caseStudies) || [], ...((a = e.value) == null ? void 0 : a.logos) || []].filter(p => p && p.clientLogoMark)
                }),
                f = me("visitedPrograms", () => new Set);
            f.value.add(y);
            const te = v(() => {
                    const o = e.value.programs || [];
                    return [...o.filter(a => !f.value.has(a.slug.current)), ...o.filter(a => f.value.has(a.slug.current))]
                }),
                b = [],
                h = pe(null);
            return de(() => {
                b.push(Ce(h.value, () => (m.value.value = "alt", o => {
                    o.boundingClientRect.top >= 0 && (m.value.value = "light")
                }), {
                    margin: "0px 0px -100% 0px"
                })), requestAnimationFrame(() => {
                    h.value.getBoundingClientRect().top <= 0 ? m.value.value = "alt" : m.value.value = "light"
                })
            }), ge(() => {
                b.forEach(o => o())
            }), fe({
                titleTemplate: "%s | COLLINS",
                title: (S = e.value) == null ? void 0 : S.title,
                description: (L = e.value) == null ? void 0 : L.excerpt,
                ogTitle: `${(P=e.value)==null?void 0:P.title} | COLLINS`,
                ogDescription: (C = e.value) == null ? void 0 : C.excerpt
            }), (o, a) => {
                var I, T, M, V, $, z, F, N, B, D, E, R, A, H, O, q;
                const p = $e,
                    se = Se,
                    ae = Le,
                    oe = ye,
                    re = xe,
                    w = ze,
                    le = Fe,
                    ne = Pe,
                    ie = we,
                    ue = ke;
                return s(), i("div", Ne, [n("div", Be, [d(p, {
                    title: (I = t(e)) == null ? void 0 : I.title,
                    subtitle: (T = t(e)) == null ? void 0 : T.excerpt,
                    cta: (M = t(e)) == null ? void 0 : M.cta,
                    "case-studies": (V = t(e)) == null ? void 0 : V.caseStudies
                }, null, 8, ["title", "subtitle", "cta", "case-studies"]), ($ = t(x)) != null && $.length ? (s(), g(se, {
                    key: 0,
                    stories: t(x).slice(0, 4),
                    class: "stories"
                }, null, 8, ["stories"])) : u("", !0)]), (z = t(e)) != null && z.description ? (s(), i("div", De, [(F = t(e)) != null && F.description ? (s(), g(ae, {
                    key: 0,
                    class: "story",
                    text: t(Ie)((N = t(e)) == null ? void 0 : N.description)
                }, null, 8, ["text"])) : u("", !0), n("div", Ee, [(D = (B = t(e)) == null ? void 0 : B.usedFor) != null && D.length ? (s(), i("dl", Re, [a[0] || (a[0] = n("dt", null, "Used for achieving", -1)), (s(!0), i(X, null, Y((E = t(e)) == null ? void 0 : E.usedFor, r => (s(), i("dd", {
                    key: r._key
                }, J(r), 1))), 128))])) : u("", !0), (R = t(k)) != null && R.length ? (s(), i("dl", Ae, [a[1] || (a[1] = n("dt", null, "Used by companies like", -1)), n("div", He, [(s(!0), i(X, null, Y((A = t(k)) == null ? void 0 : A.slice(0, 3).reverse(), r => (s(), i("dd", {
                    key: r._id
                }, [d(re, {
                    to: `/case-studies/${r.slug.current}`
                }, {
                    default: ve(() => {
                        var U, j, G;
                        return [d(oe, {
                            src: (U = r.clientLogoMark) == null ? void 0 : U._id,
                            placeholder: (j = r.clientLogoMark) == null ? void 0 : j.lqip,
                            alt: (G = r.clientLogoMark) == null ? void 0 : G.altText,
                            loading: "lazy",
                            sizes: "40px",
                            width: "40",
                            height: "40"
                        }, null, 8, ["src", "placeholder", "alt"]), n("small", Oe, [n("span", null, J(r == null ? void 0 : r.title), 1)])]
                    }),
                    _: 2
                }, 1032, ["to"])]))), 128))])])) : u("", !0)])])) : u("", !0), (H = t(e)) != null && H.features ? (s(), g(w, {
                    key: 1,
                    ref: "features",
                    "hydrate-on-visible": "",
                    theme: "dark",
                    title: t(e).featuresTitle,
                    subtitle: t(e).featuresSubtitle,
                    features: t(e).features
                }, null, 8, ["title", "subtitle", "features"])) : u("", !0), (O = t(e)) != null && O.impact ? (s(), g(le, {
                    key: 2,
                    "hydrate-on-visible": "",
                    title: t(e).impactTitle,
                    subtitle: t(e).impactSubtitle,
                    metrics: t(e).impact
                }, null, 8, ["title", "subtitle", "metrics"])) : u("", !0), (q = t(e)) != null && q.challenges ? (s(), g(w, {
                    key: 3,
                    ref: "challenges",
                    "hydrate-on-visible": "",
                    theme: "alt",
                    title: t(e).challengesTitle,
                    subtitle: t(e).challengesSubtitle,
                    features: t(e).challenges
                }, null, 8, ["title", "subtitle", "features"])) : u("", !0), n("section", {
                    ref_key: "programs",
                    ref: h,
                    class: "explore-programs",
                    theme: "alt"
                }, [d(ne, {
                    title: "More Programs"
                }), d(ie, {
                    programs: t(te)
                }, null, 8, ["programs"])], 512), d(ue, {
                    transition: {
                        name: "modal",
                        mode: "out-in",
                        appear: !0,
                        css: !1
                    }
                })])
            }
        }
    },
    Ze = K(qe, [
        ["__scopeId", "data-v-90dddc94"]
    ]);
export {
    Ze as
    default
};