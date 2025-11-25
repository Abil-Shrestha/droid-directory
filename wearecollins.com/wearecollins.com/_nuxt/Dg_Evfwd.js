import {
    f as l,
    ak as r,
    aK as n,
    b as c,
    o as p,
    q as _,
    ao as d
} from "./9NVKJyUJ.js";
const u = {
        __name: "AppCarousel",
        props: {
            wrapAs: {
                type: String,
                default: "div"
            },
            load: {
                type: String,
                default: "conditional"
            }
        },
        setup(o, {
            expose: a
        }) {
            const e = r(null);
            return a({
                el: e
            }), (s, f) => {
                const t = n("BlossomCarousel");
                return p(), c(t, {
                    ref_key: "scroller",
                    ref: e,
                    as: o.wrapAs,
                    load: o.load,
                    class: "carousel-root"
                }, {
                    default: _(() => [d(s.$slots, "default", {}, void 0, !0)]),
                    _: 3
                }, 8, ["as", "load"])
            }
        }
    },
    m = l(u, [
        ["__scopeId", "data-v-32b8a118"]
    ]);
export {
    m as _
};