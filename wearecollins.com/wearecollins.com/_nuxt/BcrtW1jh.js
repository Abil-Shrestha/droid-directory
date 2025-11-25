const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./B3jqNbBt.js", "./BfN_2arz.js", "./9NVKJyUJ.js", "./entry.DETpZ8_L.css", "./HeadGroup.C0CgrQEY.css", "./Dg_Evfwd.js", "./AppCarousel.BTtQUsJd.css", "./Impact.DCUpaxET.css", "./B1qmIonS.js", "./Press.jj-Ck7bP.css"]))) => i.map(i => d[i]);
import {
    f as P,
    B as M,
    E as se,
    c as u,
    o as t,
    a as c,
    b as m,
    e as _,
    q,
    F as A,
    r as O,
    s as xe,
    _ as X,
    m as o,
    n as w,
    $ as ke,
    G as H,
    d as be,
    R as oe,
    v as $e,
    t as N,
    a9 as te,
    x as Ce,
    ag as Ie,
    ah as Me,
    ai as we,
    C as le,
    L as Se,
    H as ze,
    k as Ae,
    z as Le,
    aj as Ve,
    W as Ee,
    D as qe,
    l as Te,
    N as Oe,
    Y as ie,
    p as Ne
} from "./9NVKJyUJ.js";
import {
    _ as Pe,
    c as ne
} from "./BomZ8L8S.js";
import {
    _ as W
} from "./C_sNeOQV.js";
import {
    _ as Y
} from "./Dg_Evfwd.js";
import {
    _ as re,
    u as Re
} from "./BHdLZGwA.js";
import {
    _ as Be
} from "./CUHrwyT6.js";
import {
    _ as ce
} from "./BfN_2arz.js";
import {
    I as Fe
} from "./CVF8vqgk.js";
import {
    a as F,
    c as Xe
} from "./B_dYEuWT.js";
import {
    s as De
} from "./CbTOucoo.js";
import "./CUmzfOrP.js";
import "./wB2eGUtg.js";
const Ge = {
        class: "gallery"
    },
    He = ["orientation", "onClick"],
    We = ["theme"],
    Ye = {
        class: "explore-gallery__grid"
    },
    Ke = {
        class: "explore-gallery__stack"
    },
    Ue = ["aria-expanded"],
    Je = ["aria-expanded"],
    Qe = {
        __name: "CasestudyGallery",
        props: {
            media: {
                type: Array,
                required: !0
            },
            theme: {
                type: String,
                default: "light"
            }
        },
        setup(l, {
            expose: b
        }) {
            const y = M(),
                C = M(null),
                e = M(null),
                x = M(null);

            function I(h) {
                var s, f;
                (s = e.value) == null || s.forEach(i => i.pause()), y.value.open({
                    scrollToTop: !1
                }), (f = x.value) == null || f.forEach(i => i.load()), H(() => {
                    H(() => {
                        requestAnimationFrame(() => {
                            var i;
                            if (!h) {
                                y.value.scrollTo({
                                    top: 0,
                                    behavior: "instant"
                                });
                                return
                            }(i = C.value) == null || i.children[h].scrollIntoView({
                                behavior: "instant",
                                block: "center",
                                inline: "center"
                            })
                        })
                    })
                })
            }
            const S = se();

            function v() {
                S.replace({
                    query: {
                        gallery: !0
                    }
                })
            }

            function $() {
                var h;
                (h = e.value) == null || h.forEach(s => s.play()), S.replace({
                    query: {}
                })
            }
            return b({
                openSheet: I
            }), (h, s) => {
                var n;
                const f = X,
                    i = W,
                    L = ke,
                    V = Y,
                    g = re;
                return t(), u(A, null, [c("section", Ge, [l.media ? (t(), m(V, {
                    key: 0,
                    class: "carousel",
                    theme: l.theme
                }, {
                    default: q(() => {
                        var r, k, d, p;
                        return [(t(!0), u(A, null, O((r = l.media) == null ? void 0 : r.slice(0, l.media.length < 7 ? 7 : 4), (a, T) => (t(), u("div", {
                            key: a._id,
                            class: "asset",
                            orientation: a.height > a.width ? "portrait" : "landscape",
                            style: xe({
                                "--aspect-ratio": a.width / a.height
                            }),
                            onClick: D => I(T)
                        }, [a._type === "sanity.imageAsset" ? (t(), m(f, {
                            key: 0,
                            class: "carousel__image",
                            src: a._id,
                            placeholder: a.lqip,
                            alt: a.altText,
                            loading: "lazy",
                            sizes: a.height > a.width ? "200px sm:300px md:400px lg:500px" : "400px sm:500px md:600px lg:800px",
                            width: a.height > a.width ? 400 : 600,
                            height: a.height > a.width ? 600 : 400,
                            fit: "crop",
                            modifiers: {
                                crop: a.crop || "center",
                                hotspot: a.hotspot || null
                            }
                        }, null, 8, ["src", "placeholder", "alt", "sizes", "width", "height", "modifiers"])) : a._type === "mux.videoAsset" ? (t(), m(i, {
                            key: a._id,
                            "playback-id": a.playbackId,
                            "aspect-ratio": a.aspect_ratio,
                            class: "gallerysheet__media",
                            "auto-ready": !0,
                            "load-after": 0,
                            "play-on-intersect": !0
                        }, null, 8, ["playback-id", "aspect-ratio"])) : _("", !0)], 12, He))), 128)), l.media.length >= 7 ? (t(), u("div", {
                            key: 0,
                            class: "explore-gallery",
                            theme: l.theme
                        }, [c("div", Ye, [c("div", Ke, [(t(!0), u(A, null, O((k = l.media) == null ? void 0 : k.slice(4, 7).reverse(), a => (t(), u("div", {
                            key: a._id,
                            class: "img"
                        }, [a._type === "sanity.imageAsset" ? (t(), m(f, {
                            key: 0,
                            src: a._id,
                            placeholder: a.lqip,
                            alt: a.altText,
                            loading: "lazy",
                            sizes: "200px",
                            width: "200",
                            height: "200",
                            fit: "crop",
                            modifiers: {
                                crop: a.crop || "center",
                                hotspot: a.hotspot || null
                            }
                        }, null, 8, ["src", "placeholder", "alt", "modifiers"])) : a._type === "mux.videoAsset" ? (t(), m(i, {
                            key: a._id,
                            "playback-id": a.playbackId,
                            "aspect-ratio": a.aspect_ratio,
                            "auto-ready": !1,
                            class: "gallerysheet__media"
                        }, null, 8, ["playback-id", "aspect-ratio"])) : _("", !0)]))), 128))]), c("button", {
                            class: "explore-btn-md",
                            "aria-haspopup": "dialog",
                            "aria-expanded": (d = o(y)) == null ? void 0 : d.visible,
                            onClick: I
                        }, [s[0] || (s[0] = c("span", null, "Explore the gallery", -1)), w(L)], 8, Ue)])], 8, We)) : _("", !0), c("button", {
                            class: "explore-btn-sm",
                            "aria-haspopup": "dialog",
                            "aria-expanded": (p = o(y)) == null ? void 0 : p.visible,
                            onClick: I
                        }, [s[1] || (s[1] = c("span", null, "Explore the gallery", -1)), w(L)], 8, Je)]
                    }),
                    _: 1
                }, 8, ["theme"])) : _("", !0)]), (n = l.media) != null && n.length ? (t(), m(g, {
                    key: 0,
                    ref_key: "sheet",
                    ref: y,
                    class: "gallerysheet",
                    theme: l.theme,
                    onOpen: v,
                    onClose: $
                }, {
                    default: q(() => [c("div", {
                        ref_key: "sheetContent",
                        ref: C,
                        class: "gallerysheet__content"
                    }, [(t(!0), u(A, null, O(l.media, (r, k) => (t(), u(A, null, [r._type === "sanity.imageAsset" ? (t(), m(f, {
                        key: `img-${r._id}`,
                        class: "gallerysheet__media",
                        orientation: r.height > r.width ? "portrait" : "landscape",
                        src: r._id,
                        placeholder: r.lqip,
                        alt: r.altText,
                        loading: "lazy",
                        sizes: r.height < r.width || k === 0 ? "400px sm:600px md:800px lg:1024px xl:1244px" : "400px sm:600px md:400px lg:500px xl:620px",
                        width: r.height > r.width ? 400 : 600,
                        height: r.height > r.width ? 600 : 400
                    }, null, 8, ["orientation", "src", "placeholder", "alt", "sizes", "width", "height"])) : r._type === "mux.videoAsset" ? (t(), m(i, {
                        ref_for: !0,
                        ref_key: "sheetPlayers",
                        ref: x,
                        key: `mux-${r._id}`,
                        "playback-id": r.playbackId,
                        "aspect-ratio": r.aspect_ratio,
                        class: "gallerysheet__media",
                        "auto-ready": !1,
                        "load-after": 500,
                        "play-on-intersect": !0,
                        controls: r.controls
                    }, null, 8, ["playback-id", "aspect-ratio", "controls"])) : _("", !0)], 64))), 256))], 512)]),
                    _: 1
                }, 8, ["theme"])) : _("", !0)], 64)
            }
        }
    },
    Ze = P(Qe, [
        ["__scopeId", "data-v-f9e09472"]
    ]),
    je = {
        class: "meta"
    },
    et = {
        key: 0
    },
    tt = {
        key: 1
    },
    at = {
        key: 2
    },
    st = be({
        __name: "Meta",
        props: {
            meta: {}
        },
        setup(l) {
            return (b, y) => {
                const C = oe,
                    e = Y;
                return t(), u("section", je, [b.meta ? (t(), m(e, {
                    key: 0,
                    "wrap-as": "dl",
                    class: "meta__carousel"
                }, {
                    default: q(() => {
                        var x, I, S, v, $, h;
                        return [(x = b.meta) != null && x.programs ? (t(), u("div", et, [y[0] || (y[0] = c("dt", {
                            class: "label"
                        }, "Program", -1)), c("dd", null, [c("ul", null, [(t(!0), u(A, null, O((I = b.meta) == null ? void 0 : I.programs, s => (t(), u("li", {
                            key: s.slug.current
                        }, [w(C, {
                            to: `/programs/${s.slug.current}`
                        }, {
                            default: q(() => [$e(N(s.title), 1)]),
                            _: 2
                        }, 1032, ["to"])]))), 128))])])])) : _("", !0), (S = b.meta) != null && S.industry ? (t(), u("div", tt, [y[1] || (y[1] = c("dt", {
                            class: "label"
                        }, "Industry", -1)), c("dd", null, N((v = b.meta) == null ? void 0 : v.industry), 1)])) : _("", !0), ($ = b.meta) != null && $.companySize ? (t(), u("div", at, [y[2] || (y[2] = c("dt", {
                            class: "label"
                        }, "Stage", -1)), c("dd", null, N((h = b.meta) == null ? void 0 : h.companySize), 1)])) : _("", !0)]
                    }),
                    _: 1
                })) : _("", !0)])
            }
        }
    }),
    ot = Object.assign(P(st, [
        ["__scopeId", "data-v-415cd42b"]
    ]), {
        __name: "CasestudyMeta"
    }),
    lt = {
        class: "wrapper"
    },
    it = ["theme"],
    nt = {
        class: "complications__body"
    },
    rt = {
        class: "complications__media"
    },
    ct = {
        class: "complications complications__body sheet"
    },
    dt = {
        class: "complication__text"
    },
    ut = {
        class: "complication__title"
    },
    pt = {
        key: 0,
        class: "complication__body"
    },
    _t = {
        __name: "CasestudyComplications",
        props: {
            complications: {
                type: Object,
                default: () => ({})
            },
            title: {
                type: String,
                default: "Complications"
            },
            subtitle: {
                type: String,
                default: ""
            },
            theme: {
                type: String,
                default: "light"
            },
            quality: {
                type: Number,
                default: 90
            }
        },
        setup(l, {
            expose: b
        }) {
            const y = M(null),
                C = M(null);

            function e() {
                var v, $;
                ($ = (v = y.value) == null ? void 0 : v.open) == null || $.call(v), H(() => {
                    var h;
                    (h = C.value) == null || h.forEach(s => s.load())
                })
            }
            const x = se();

            function I() {
                x.replace({
                    query: {
                        complications: !0
                    }
                })
            }

            function S() {
                x.replace({
                    query: {}
                })
            }
            return b({
                openSheet: e
            }), (v, $) => {
                var V, g;
                const h = ce,
                    s = X,
                    f = W,
                    i = Ce,
                    L = re;
                return t(), u(A, null, [c("div", lt, [(V = l.complications) != null && V.length ? (t(), u("section", {
                    key: 0,
                    ref: "root",
                    class: "complications",
                    theme: l.theme,
                    onClick: te(e, ["stop"])
                }, [c("div", nt, [w(h, {
                    title: l.title,
                    subtitle: l.subtitle
                }, null, 8, ["title", "subtitle"]), c("div", rt, [(t(!0), u(A, null, O(l.complications.slice(0, 3), n => {
                    var r, k, d, p;
                    return t(), u(A, null, [((k = (r = n.media) == null ? void 0 : r[0]) == null ? void 0 : k._type) === "sanity.imageAsset" ? (t(), m(s, {
                        key: `img-${n.media[0]._id}`,
                        class: "complications__image",
                        src: n.media[0]._id,
                        placeholder: n.media[0].lqip,
                        alt: n.media[0].altText,
                        loading: "lazy",
                        sizes: "200px sm:300px md:400px lg:500px"
                    }, null, 8, ["src", "placeholder", "alt"])) : ((p = (d = n.media) == null ? void 0 : d[0]) == null ? void 0 : p._type) === "mux.videoAsset" ? (t(), m(f, {
                        key: `vid-${n.media[0]._id}`,
                        "playback-id": n.media[0].playbackId,
                        "aspect-ratio": "3:2",
                        class: "complications__image",
                        "auto-ready": !1,
                        "load-after": 500,
                        "play-on-intersect": !0
                    }, null, 8, ["playback-id"])) : _("", !0)], 64)
                }), 256))]), w(i, {
                    class: "complications__expand-btn",
                    icon: "expand",
                    "aria-haspopup": "dialog",
                    "aria-expanded": (g = o(y)) == null ? void 0 : g.visible,
                    onClick: te(e, ["stop"])
                }, {
                    default: q(() => $[0] || ($[0] = [c("span", null, "Explore Augments", -1)])),
                    _: 1,
                    __: [0]
                }, 8, ["aria-expanded"])])], 8, it)) : _("", !0)]), w(L, {
                    ref_key: "sheet",
                    ref: y,
                    theme: l.theme,
                    onOpen: I,
                    onClose: S
                }, {
                    default: q(() => [c("div", ct, [w(h, {
                        title: l.title,
                        subtitle: l.subtitle
                    }, null, 8, ["title", "subtitle"]), (t(!0), u(A, null, O(l.complications, n => {
                        var r, k, d, p;
                        return t(), u("div", {
                            key: n._key,
                            class: "complication"
                        }, [c("div", dt, [c("p", ut, N(n.title), 1), n.description ? (t(), u("div", pt, [w(o(Fe), {
                            value: n.description
                        }, null, 8, ["value"])])) : _("", !0)]), ((k = (r = n.media) == null ? void 0 : r[0]) == null ? void 0 : k._type) === "sanity.imageAsset" ? (t(), m(s, {
                            key: `img-${n.media[0]._id}`,
                            class: "complication__image",
                            src: n.media[0]._id,
                            placeholder: n.media[0].lqip,
                            alt: n.media[0].altText,
                            quality: l.quality,
                            loading: "lazy",
                            sizes: "200px sm:300px md:400px lg:1000px"
                        }, null, 8, ["src", "placeholder", "alt", "quality"])) : ((p = (d = n.media) == null ? void 0 : d[0]) == null ? void 0 : p._type) === "mux.videoAsset" ? (t(), m(f, {
                            ref_for: !0,
                            ref_key: "sheetPlayers",
                            ref: C,
                            key: `vid-${n.media[0]._id}`,
                            "playback-id": n.media[0].playbackId,
                            "aspect-ratio": n.media[0].aspect_ratio,
                            class: "complication__image",
                            "auto-ready": !1,
                            "load-after": 500,
                            "play-on-intersect": !0
                        }, null, 8, ["playback-id", "aspect-ratio"])) : _("", !0)])
                    }), 128))])]),
                    _: 1
                }, 8, ["theme"])], 64)
            }
        }
    },
    mt = P(_t, [
        ["__scopeId", "data-v-c284f100"]
    ]),
    yt = {
        class: "card__inner"
    },
    ht = {
        class: "card__cover"
    },
    ft = {
        class: "card__body"
    },
    gt = {
        class: "card__title"
    },
    ae = 1,
    G = 25,
    vt = {
        __name: "FlipBook",
        props: {
            data: {
                type: Object,
                default: () => {}
            }
        },
        setup(l) {
            const b = Ie(),
                y = M(null),
                C = M(null),
                e = M(null),
                x = M(null),
                I = [],
                S = M(null);
            let v = 300;
            const {
                stop: $
            } = Me(y, h);

            function h() {
                v = S.value[0].clientWidth
            }
            return we(C, "overscroll", s => {
                if (s.detail.left > 0) {
                    const f = F(s.detail.left, 0, v, 0, 48),
                        i = F(s.detail.left, 0, v, 0, -25);
                    x.value[0].firstElementChild.style.transform = `translateX(${f}%) rotateY(${i}deg)`, x.value[1].firstElementChild.style.transform = `translateX(${f*.5}%)`
                } else {
                    const f = F(s.detail.left, 0, v, 0, 48),
                        i = F(s.detail.left, 0, v, 0, -25);
                    x.value.at(-1).firstElementChild.style.transform = `translateX(${f}%) rotateY(${i}deg)`, x.value.at(-2).firstElementChild.style.transform = `translateX(${f*.5}%)`
                }
            }), le(() => {
                const s = x.value.length;
                x.value.forEach((f, i) => {
                    const L = new Array(s).fill().flatMap((k, d) => {
                            const p = `${Xe((i-d)*G,G*-ae,G*ae)}%`,
                                a = d === i && i < s - 1 ? "-48%" : "48%";
                            return d === s - 1 ? [p] : [p, a]
                        }),
                        V = new Array(s).fill().flatMap((k, d) => {
                            const p = Math.abs(i - d) * -200,
                                a = Math.abs(i - (d + .5)) * -200;
                            return d === s - 1 ? [p] : [p, a]
                        }),
                        g = new Array(s).fill().flatMap((k, d) => {
                            const p = Math.sign(d - i) * 25,
                                a = d === i ? 20 : d - i === -1 ? -20 : 0;
                            return d === s - 1 ? [p] : [p, a]
                        }),
                        n = new Array(s).fill().flatMap((k, d) => {
                            const p = 1 - Math.abs(Math.sign(d - i));
                            return d === s - 1 ? [p] : [p, 0, 0, 0]
                        }),
                        r = new Array(s).fill().flatMap((k, d) => {
                            const p = Math.abs(d - i) < 2 ? 1 : 0;
                            return d === s - 1 ? [p] : [p, p]
                        });
                    I.push(De(Se(f, {
                        x: L,
                        z: V,
                        rotateY: g,
                        "--opacity": n,
                        "--visibility": r
                    }, {
                        duration: 10
                    }), {
                        container: C.value.el.el,
                        axis: "x"
                    }))
                })
            }), ze(() => {
                $(), I.forEach(s => s())
            }), (s, f) => {
                const i = oe,
                    L = Y,
                    V = X;
                return t(), u("div", {
                    ref_key: "root",
                    ref: y,
                    class: "flipbook"
                }, [w(L, {
                    ref_key: "scroller",
                    ref: C,
                    class: "carousel",
                    load: "always"
                }, {
                    default: q(() => [(t(!0), u(A, null, O(l.data, (g, n) => (t(), u("div", {
                        ref_for: !0,
                        ref_key: "slides",
                        ref: S,
                        key: `${o(b)}${n}b`,
                        class: "slide"
                    }, [w(i, {
                        draggable: "false",
                        to: `/case-studies/${g.slug.current}`
                    }, {
                        default: q(() => [c("p", null, N(g.title), 1)]),
                        _: 2
                    }, 1032, ["to"])]))), 128))]),
                    _: 1
                }, 512), c("div", {
                    ref_key: "stack",
                    ref: e,
                    class: "stack"
                }, [(t(!0), u(A, null, O(l.data, g => (t(), u("div", {
                    key: g._id,
                    ref_for: !0,
                    ref_key: "cards",
                    ref: x,
                    class: "card"
                }, [c("div", yt, [c("div", ht, [g.coverImage ? (t(), m(V, {
                    key: 0,
                    src: g.coverImage._id,
                    placeholder: g.coverImage.lqip,
                    alt: g.coverImage.alt,
                    loading: "lazy",
                    sizes: "300px sm:400",
                    width: 400,
                    height: 533,
                    fit: "crop",
                    modifiers: {
                        crop: g.coverImage.crop || "center",
                        hotspot: g.coverImage.hotspot || null
                    }
                }, null, 8, ["src", "placeholder", "alt", "modifiers"])) : _("", !0)]), c("div", ft, [c("p", gt, N(g.title), 1)])])]))), 128))], 512)], 512)
            }
        }
    },
    xt = P(vt, [
        ["__scopeId", "data-v-72798ecf"]
    ]),
    kt = {
        class: "root"
    },
    bt = {
        __name: "CasestudyRelated",
        props: {
            casestudies: {
                type: Array,
                required: !0
            },
            program: {
                type: String,
                required: !0
            }
        },
        setup(l) {
            return (b, y) => {
                const C = ce,
                    e = xt;
                return t(), u("section", kt, [w(C, {
                    title: "Case Studies",
                    subtitle: "See others we've helped with this program"
                }), w(e, {
                    data: l.casestudies
                }, null, 8, ["data"])])
            }
        }
    },
    $t = P(bt, [
        ["__scopeId", "data-v-4c24cb42"]
    ]),
    Ct = ne("components/Casestudy/Impact.vue", () => ie(() =>
        import ("./B3jqNbBt.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7]),
        import.meta.url).then(l => l.default || l)),
    It = ne("components/Casestudy/Press.vue", () => ie(() =>
        import ("./B1qmIonS.js"), __vite__mapDeps([8, 1, 2, 3, 4, 5, 6, 9]),
        import.meta.url).then(l => l.default || l)),
    Mt = {
        ref: "page",
        class: "page"
    },
    wt = {
        key: 0,
        class: "case-study"
    },
    St = {
        class: "case-study__head"
    },
    zt = {
        class: "hero__head"
    },
    At = {
        key: 1,
        class: "cover"
    },
    Lt = {
        class: "meta-story-grid"
    },
    Vt = {
        __name: "[slug]",
        setup(l) {
            var f, i, L, V, g, n, r, k, d, p, a, T, D, K;
            const b = Ae().value;
            b.value = "light";
            const {
                params: y,
                query: C
            } = Le(), {
                data: e,
                fetchCaseStudy: x
            } = Ve();
            x(y.slug);
            const I = Ee("visitedCaseStudies", () => new Set),
                S = qe(() => {
                    const z = e.value.relatedCaseStudies || [];
                    return z == null || z.sort(() => Math.random() - .5), [...z.filter(E => !I.value.has(E.slug.current)), ...z.filter(E => I.value.has(E.slug.current))]
                }),
                v = (i = (f = e.value) == null ? void 0 : f.coverVideoMux) == null ? void 0 : i.aspect_ratio.split(":"),
                $ = M(null),
                h = M(null),
                s = M(null);
            return le(() => {
                var E, R, B;
                const z = Object.keys(C);
                z.includes("story") && $.value ? (E = $.value) == null || E.openSheet() : z.includes("gallery") && h.value ? (R = h.value) == null || R.openSheet() : z.includes("complications") && s.value && ((B = s.value) == null || B.openSheet())
            }), Te({
                titleTemplate: "%s | COLLINS",
                title: (L = e.value) == null ? void 0 : L.title,
                description: (V = e.value) == null ? void 0 : V.caption,
                ogTitle: `${(g=e.value)==null?void 0:g.title} | COLLINS`,
                ogDescription: (n = e.value) == null ? void 0 : n.caption,
                ogImage: ((r = e.value) == null ? void 0 : r.coverImage) && Re((k = e.value) == null ? void 0 : k.coverImage).width(1200).url() || ((d = e.value) == null ? void 0 : d.coverVideoMux) && `https://image.mux.com/${(p=e.value)==null?void 0:p.coverVideoMux.playbackId}/thumbnail.png`,
                ogImageAlt: () => {
                    var z;
                    return (z = e.value) == null ? void 0 : z.title
                },
                ogVideo: ((a = e.value) == null ? void 0 : a.coverVideoMux) && `https://stream.mux.com/${(T=e.value)==null?void 0:T.coverVideoMux.playbackId}/medium.mp4`,
                ogVideoWidth: ((D = e.value) == null ? void 0 : D.coverVideoMux) && 1200,
                ogVideoHeight: ((K = e.value) == null ? void 0 : K.coverVideoMux) && 1200 / (v[1] / v[0])
            }), (z, E) => {
                var U, J;
                const R = Pe,
                    B = Ze,
                    de = X,
                    ue = W,
                    pe = ot,
                    _e = Be,
                    me = mt,
                    ye = Ct,
                    he = It,
                    fe = $t,
                    ge = Oe,
                    ve = Ne;
                return t(), u("div", Mt, [o(e) ? (t(), u("div", wt, [c("div", St, [c("div", zt, [E[0] || (E[0] = c("small", {
                    class: "text-title-sm"
                }, "Case Study", -1)), o(e).title ? (t(), m(R, {
                    key: 0,
                    title: o(e).title,
                    excerpt: o(e).excerpt,
                    class: "head"
                }, null, 8, ["title", "excerpt"])) : _("", !0)]), ((U = o(e).media) == null ? void 0 : U.length) > 1 ? (t(), m(B, {
                    key: 0,
                    ref_key: "gallery",
                    ref: h,
                    media: o(e).media,
                    theme: "alt"
                }, null, 8, ["media"])) : (J = o(e).media) != null && J.length ? (t(), u("div", At, [o(e).media[0]._type === "sanity.imageAsset" ? (t(), m(de, {
                    key: 0,
                    src: o(e).media[0]._id,
                    placeholder: o(e).media[0].lqip,
                    alt: o(e).media[0].altText,
                    loading: "lazy",
                    sizes: "400px sm:650px md:800px lg:1500px xl:2000px",
                    width: "3000",
                    height: "2000",
                    fit: "crop",
                    modifiers: {
                        crop: o(e).media[0].crop || "center",
                        hotspot: o(e).media[0].hotspot || null
                    }
                }, null, 8, ["src", "placeholder", "alt", "modifiers"])) : o(e).media[0]._type === "mux.videoAsset" ? (t(), m(ue, {
                    key: o(e).media[0]._id,
                    "playback-id": o(e).media[0].playbackId,
                    "aspect-ratio": o(e).media[0].aspect_ratio,
                    "auto-ready": !1,
                    "load-after": 300,
                    "play-on-intersect": !0
                }, null, 8, ["playback-id", "aspect-ratio"])) : _("", !0)])) : _("", !0)]), c("div", Lt, [o(e).meta ? (t(), m(pe, {
                    key: 0,
                    meta: o(e).meta,
                    class: "meta"
                }, null, 8, ["meta"])) : _("", !0), o(e).body ? (t(), m(_e, {
                    key: 1,
                    ref_key: "story",
                    ref: $,
                    body: o(e).body,
                    credits: o(e).credits,
                    theme: "alt"
                }, null, 8, ["body", "credits"])) : _("", !0)]), o(e).complications ? (t(), m(me, {
                    key: 0,
                    ref_key: "complications",
                    ref: s,
                    title: o(e).complicationsTitle,
                    subtitle: o(e).complicationsSubtitle,
                    complications: o(e).complications,
                    theme: "alt"
                }, null, 8, ["title", "subtitle", "complications"])) : _("", !0), o(e).impact ? (t(), m(ye, {
                    key: 1,
                    "hydrate-on-visible": "",
                    title: o(e).impactTitle,
                    subtitle: o(e).impactSubtitle,
                    metrics: o(e).impact
                }, null, 8, ["title", "subtitle", "metrics"])) : _("", !0), o(e).press ? (t(), m(he, {
                    key: 2,
                    "hydrate-on-visible": "",
                    title: o(e).pressTitle,
                    subtitle: o(e).pressSubtitle,
                    press: o(e).press
                }, null, 8, ["title", "subtitle", "press"])) : _("", !0), w(ge, null, {
                    default: q(() => {
                        var Q, Z, j, ee;
                        return [(Q = o(S)) != null && Q.length ? (t(), m(fe, {
                            key: 0,
                            casestudies: o(S).slice(0, 5),
                            program: (ee = (j = (Z = o(e).meta) == null ? void 0 : Z.programs) == null ? void 0 : j[0]) == null ? void 0 : ee.title
                        }, null, 8, ["casestudies", "program"])) : _("", !0)]
                    }),
                    _: 1
                })])) : _("", !0), w(ve, {
                    transition: {
                        name: "modal",
                        mode: "out-in",
                        appear: !0,
                        css: !1
                    }
                })], 512)
            }
        }
    },
    Ht = P(Vt, [
        ["__scopeId", "data-v-10ce63a8"]
    ]);
export {
    Ht as
    default
};