import {
    f as M,
    B as c,
    D as p,
    aH as O,
    a5 as E,
    P as $,
    C,
    Y as T,
    H as V,
    c as b,
    o as _,
    e as L,
    m as r,
    s as z,
    J as q
} from "./9NVKJyUJ.js";
const D = ["orientation"],
    H = ["orientation", "playback-id", "muted", "controls", "autoplay"],
    j = ["sizes", "srcset", "src", "orientation", "loading"],
    F = {
        __name: "MuxVideoPlayer",
        props: {
            playbackId: {
                type: String,
                required: !0
            },
            width: {
                type: Number,
                default: null
            },
            height: {
                type: Number,
                default: null
            },
            fit: {
                default: "cover",
                type: String
            },
            aspectRatio: {
                default: "16:9",
                type: String
            },
            autoReady: {
                default: !0,
                type: Boolean
            },
            loadAfter: {
                default: 0,
                type: Number
            },
            playOnIntersect: {
                default: !1,
                type: Boolean
            },
            sizes: {
                type: String,
                default: "350px sm:500px md:960px lg:1244px"
            },
            controls: {
                default: !1,
                type: Boolean
            },
            autoplay: {
                default: !0,
                type: Boolean
            },
            muted: {
                default: !0,
                type: Boolean
            },
            posterLoading: {
                default: "lazy",
                type: String
            }
        },
        setup(i, {
            expose: R
        }) {
            const a = i,
                l = c(null),
                f = c(!1),
                v = c(!1),
                d = c(!1),
                g = c(!1),
                m = p(() => {
                    if (a.width && a.height) return {
                        width: a.width,
                        height: a.height
                    };
                    if (!a.aspectRatio) return {
                        width: a.width,
                        height: a.height
                    };
                    const [t, e] = a.aspectRatio.split(":");
                    return {
                        width: Number(t) || 16,
                        height: Number(e) || 9
                    }
                }),
                x = p(() => m.value.height > m.value.width ? "portrait" : "landscape"),
                y = p(() => m.value.width / m.value.height),
                k = O().getSizes(`https://image.mux.com/${a.playbackId}/thumbnail.webp`, {
                    sizes: a.sizes
                }),
                N = (t => {
                    const e = t.match(/(?:\(max-width:\s*(\d+)px\)\s*(\d+)px|(\d+)px)/g),
                        s = (e == null ? void 0 : e.map(o => {
                            const u = o.match(/(\d+)px/g).map(h => h.replace("px", ""));
                            return u.length === 1 ? [u[0], u[0]] : u
                        })) || [];
                    return [...s, ...s.map(([o, n]) => [o * 1.5, n * 1.5])]
                })(k.sizes),
                I = p(() => N.map(([t, e]) => `https://image.mux.com/${a.playbackId}/thumbnail.webp?time=0&width=${e}&height=${Math.round(e/y.value)} ${e}w`));
            R({
                play() {
                    var t, e;
                    v.value && ((e = (t = l.value) == null ? void 0 : t.play) == null || e.call(t))
                },
                pause() {
                    var t, e;
                    (e = (t = l.value) == null ? void 0 : t.pause) == null || e.call(t)
                },
                load() {
                    w()
                },
                fullscreen() {
                    const t = E(l, () => {
                        var e, s;
                        l.value && ((s = (e = l.value) == null ? void 0 : e.requestFullscreen) == null || s.call(e), t())
                    }, {
                        immediate: !0
                    })
                }
            });
            const S = c(null);
            $(S, ([{
                isIntersecting: t
            }]) => {
                var e, s;
                if (v.value = t, t) {
                    if (!a.playOnIntersect) return;
                    setTimeout(() => {
                        var o, n;
                        d.value = !0, (n = (o = l.value) == null ? void 0 : o.play) == null || n.call(o)
                    }, a.loadAfter)
                } else(s = (e = l.value) == null ? void 0 : e.pause) == null || s.call(e)
            }, {
                rootMargin: "100px",
                threshold: 0
            }), C(() => {
                a.loadAfter ? setTimeout(() => {
                    w()
                }, a.loadAfter) : a.autoReady && w()
            });

            function w() {
                T(() =>
                    import ("./B5XVSSfK.js"), [],
                    import.meta.url).then(() => {
                    g.value = !0, d.value = !0
                })
            }
            const A = p(() => l.value && g.value && d.value),
                B = () => {
                    f.value = !0
                },
                P = () => {
                    f.value = !1
                };
            return E(A, t => {
                var e, s, o, n;
                t && (l.value.addEventListener("playing", B), l.value.addEventListener("pause", P), v.value ? (a.playOnIntersect && (d.value = !0), (s = (e = l.value) == null ? void 0 : e.play) == null || s.call(e)) : (n = (o = l.value) == null ? void 0 : o.pause) == null || n.call(o))
            }), V(() => {
                var t, e, s, o, n, u, h;
                (t = l.value) == null || t.removeEventListener("play", B), (e = l.value) == null || e.removeEventListener("pause", P), (o = (s = l.value) == null ? void 0 : s.destroy) == null || o.call(s), (h = (u = (n = l.value) == null ? void 0 : n.mux) == null ? void 0 : u.destroy) == null || h.call(u)
            }), (t, e) => (_(), b("div", {
                ref_key: "root",
                ref: S,
                class: q(["wrapper", {
                    ready: r(f) || i.controls
                }]),
                orientation: r(x),
                style: z({
                    "aspect-ratio": r(y)
                })
            }, [r(d) && r(g) ? (_(), b("mux-player", {
                key: 0,
                ref_key: "player",
                ref: l,
                class: "mux-player",
                orientation: r(x),
                "playback-id": i.playbackId,
                loop: "",
                muted: i.muted,
                controls: i.controls,
                autoplay: i.autoplay,
                "stream-type": "on-demand",
                style: z({
                    "aspect-ratio": r(y)
                })
            }, null, 12, H)) : L("", !0), i.controls ? L("", !0) : (_(), b("img", {
                key: 1,
                sizes: r(k).sizes,
                srcset: r(I).join(", "),
                src: r(I).at(-1),
                class: "mux-player placeholder",
                orientation: r(x),
                loading: i.posterLoading,
                style: z({
                    "aspect-ratio": r(y)
                })
            }, null, 12, j))], 14, D))
        }
    },
    G = M(F, [
        ["__scopeId", "data-v-ddb68426"]
    ]);
export {
    G as _
};