import {
    _ as p
} from "./C_sNeOQV.js";
import {
    f as y,
    ab as _,
    D as h,
    B as v,
    c as n,
    o as t,
    a as o,
    b as d,
    e as l,
    m as r,
    n as x,
    q as I,
    t as b,
    R as k,
    _ as V
} from "./9NVKJyUJ.js";
const O = window.setInterval,
    B = ["disabled"],
    C = {
        class: "card__inner"
    },
    w = {
        key: 2,
        class: "comingsoon"
    },
    M = {
        __name: "CasestudiesCard",
        props: {
            data: {
                type: Object,
                required: !0
            },
            playOnIntersect: {
                type: Boolean,
                default: !1
            }
        },
        setup(a, {
            expose: i
        }) {
            _(e => ({
                "0a31b6fb": r(c)
            }));
            const m = a,
                c = h(() => {
                    var e;
                    return ((e = m.data) == null ? void 0 : e.aspectRatio) || 3 / 4
                }),
                s = v(null);
            return i({
                load() {
                    var e;
                    (e = s.value) == null || e.load()
                }
            }), (e, N) => {
                const u = p,
                    f = V,
                    g = k;
                return t(), n("div", {
                    class: "card",
                    disabled: a.data.comingsoon
                }, [o("div", C, [a.data.coverVideoMux ? (t(), d(u, {
                    key: 0,
                    ref_key: "player",
                    ref: s,
                    "playback-id": a.data.coverVideoMux.playbackId,
                    "aspect-ratio": a.data.coverVideoMux.aspect_ratio,
                    class: "card__cover card__cover--video",
                    width: 350,
                    height: 350 / r(c),
                    "auto-ready": !1,
                    "load-after": 450,
                    "play-on-intersect": a.playOnIntersect,
                    sizes: "300px sm:350px"
                }, null, 8, ["playback-id", "aspect-ratio", "height", "play-on-intersect"])) : a.data.coverImage ? (t(), d(f, {
                    key: 1,
                    class: "card__cover",
                    src: a.data.coverImage._id,
                    placeholder: a.data.coverImage.lqip,
                    alt: a.data.coverImage.alt,
                    loading: "lazy",
                    sizes: "300px sm:350px",
                    width: 350,
                    height: 350 / .8,
                    fit: "crop",
                    modifiers: {
                        crop: a.data.coverImage.crop || "center",
                        hotspot: a.data.coverImage.hotspot || null
                    }
                }, null, 8, ["src", "placeholder", "alt", "modifiers"])) : l("", !0), a.data.comingsoon ? (t(), n("p", w, "Coming soon")) : l("", !0), o("p", null, [x(g, {
                    draggable: "false",
                    class: "card",
                    prefetch: !a.data.comingsoon,
                    to: a.data.comingsoon ? null : `/case-studies/${a.data.slug.current}`
                }, {
                    default: I(() => [o("span", null, b(a.data.title), 1)]),
                    _: 1
                }, 8, ["prefetch", "to"])])])], 8, B)
            }
        }
    },
    R = y(M, [
        ["__scopeId", "data-v-5d1fc25d"]
    ]);
export {
    R as _, O as s
};