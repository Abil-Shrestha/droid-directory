import {
    av as I,
    a1 as M,
    aw as R,
    ax as m,
    ay as B,
    az as F,
    aA as P,
    aB as D,
    aC as N,
    aD as G,
    aE as S,
    aF as $,
    aG as j
} from "./9NVKJyUJ.js";

function K(e) {
    return I(e) && "offsetHeight" in e
}
const w = new WeakMap;
let a;
const b = (e, t, s) => (n, r) => r && r[0] ? r[0][e + "Size"] : R(n) && "getBBox" in n ? n.getBBox()[t] : n[s],
    U = b("inline", "width", "offsetWidth"),
    V = b("block", "height", "offsetHeight");

function q({
    target: e,
    borderBoxSize: t
}) {
    var s;
    (s = w.get(e)) == null || s.forEach(n => {
        n(e, {
            get width() {
                return U(e, t)
            },
            get height() {
                return V(e, t)
            }
        })
    })
}

function J(e) {
    e.forEach(q)
}

function Q() {
    typeof ResizeObserver > "u" || (a = new ResizeObserver(J))
}

function X(e, t) {
    a || Q();
    const s = M(e);
    return s.forEach(n => {
        let r = w.get(n);
        r || (r = new Set, w.set(n, r)), r.add(t), a == null || a.observe(n)
    }), () => {
        s.forEach(n => {
            const r = w.get(n);
            r == null || r.delete(t), r != null && r.size || a == null || a.unobserve(n)
        })
    }
}
const y = new Set;
let u;

function Y() {
    u = () => {
        const e = {
            get width() {
                return window.innerWidth
            },
            get height() {
                return window.innerHeight
            }
        };
        y.forEach(t => t(e))
    }, window.addEventListener("resize", u)
}

function Z(e) {
    return y.add(e), u || Y(), () => {
        y.delete(e), !y.size && typeof u == "function" && (window.removeEventListener("resize", u), u = void 0)
    }
}

function _(e, t) {
    return typeof e == "function" ? Z(e) : X(e, t)
}

function A(e, t) {
    let s;
    const n = () => {
        const {
            currentTime: r
        } = t, l = (r === null ? 0 : r.value) / 100;
        s !== l && e(l), s = l
    };
    return m.preUpdate(n, !0), () => B(n)
}
const ee = 50,
    L = () => ({
        current: 0,
        offset: [],
        progress: 0,
        scrollLength: 0,
        targetOffset: 0,
        targetLength: 0,
        containerLength: 0,
        velocity: 0
    }),
    te = () => ({
        time: 0,
        x: L(),
        y: L()
    }),
    ne = {
        x: {
            length: "Width",
            position: "Left"
        },
        y: {
            length: "Height",
            position: "Top"
        }
    };

function W(e, t, s, n) {
    const r = s[t],
        {
            length: i,
            position: l
        } = ne[t],
        o = r.current,
        f = s.time;
    r.current = e[`scroll${l}`], r.scrollLength = e[`scroll${i}`] - e[`client${i}`], r.offset.length = 0, r.offset[0] = 0, r.offset[1] = r.scrollLength, r.progress = F(0, r.scrollLength, r.current);
    const c = n - f;
    r.velocity = c > ee ? 0 : P(r.current - o, c)
}

function se(e, t, s) {
    W(e, "x", t, s), W(e, "y", t, s), t.time = s
}

function re(e, t) {
    const s = {
        x: 0,
        y: 0
    };
    let n = e;
    for (; n && n !== t;)
        if (K(n)) s.x += n.offsetLeft, s.y += n.offsetTop, n = n.offsetParent;
        else if (n.tagName === "svg") {
        const r = n.getBoundingClientRect();
        n = n.parentElement;
        const i = n.getBoundingClientRect();
        s.x += r.left - i.left, s.y += r.top - i.top
    } else if (n instanceof SVGGraphicsElement) {
        const {
            x: r,
            y: i
        } = n.getBBox();
        s.x += r, s.y += i;
        let l = null,
            o = n.parentNode;
        for (; !l;) o.tagName === "svg" && (l = o), o = n.parentNode;
        n = l
    } else break;
    return s
}
const x = {
    start: 0,
    center: .5,
    end: 1
};

function z(e, t, s = 0) {
    let n = 0;
    if (e in x && (e = x[e]), typeof e == "string") {
        const r = parseFloat(e);
        e.endsWith("px") ? n = r : e.endsWith("%") ? e = r / 100 : e.endsWith("vw") ? n = r / 100 * document.documentElement.clientWidth : e.endsWith("vh") ? n = r / 100 * document.documentElement.clientHeight : e = r
    }
    return typeof e == "number" && (n = t * e), s + n
}
const ie = [0, 0];

function le(e, t, s, n) {
    let r = Array.isArray(e) ? e : ie,
        i = 0,
        l = 0;
    return typeof e == "number" ? r = [e, e] : typeof e == "string" && (e = e.trim(), e.includes(" ") ? r = e.split(" ") : r = [e, x[e] ? e : "0"]), i = z(r[0], s, n), l = z(r[1], t), i - l
}
const oe = {
        All: [
            [0, 0],
            [1, 1]
        ]
    },
    ce = {
        x: 0,
        y: 0
    };

function fe(e) {
    return "getBBox" in e && e.tagName !== "svg" ? e.getBBox() : {
        width: e.clientWidth,
        height: e.clientHeight
    }
}

function ae(e, t, s) {
    const {
        offset: n = oe.All
    } = s, {
        target: r = e,
        axis: i = "y"
    } = s, l = i === "y" ? "height" : "width", o = r !== e ? re(r, e) : ce, f = r === e ? {
        width: e.scrollWidth,
        height: e.scrollHeight
    } : fe(r), c = {
        width: e.clientWidth,
        height: e.clientHeight
    };
    t[i].offset.length = 0;
    let h = !t[i].interpolate;
    const g = n.length;
    for (let d = 0; d < g; d++) {
        const E = le(n[d], c[l], f[l], o[i]);
        !h && E !== t[i].interpolatorOffsets[d] && (h = !0), t[i].offset[d] = E
    }
    h && (t[i].interpolate = D(t[i].offset, N(n), {
        clamp: !1
    }), t[i].interpolatorOffsets = [...t[i].offset]), t[i].progress = G(0, 1, t[i].interpolate(t[i].current))
}

function ue(e, t = e, s) {
    if (s.x.targetOffset = 0, s.y.targetOffset = 0, t !== e) {
        let n = t;
        for (; n && n !== e;) s.x.targetOffset += n.offsetLeft, s.y.targetOffset += n.offsetTop, n = n.offsetParent
    }
    s.x.targetLength = t === e ? t.scrollWidth : t.clientWidth, s.y.targetLength = t === e ? t.scrollHeight : t.clientHeight, s.x.containerLength = e.clientWidth, s.y.containerLength = e.clientHeight
}

function he(e, t, s, n = {}) {
    return {
        measure: r => {
            ue(e, n.target, s), se(e, s, r), (n.offset || n.target) && ae(e, s, n)
        },
        notify: () => t(s)
    }
}
const p = new WeakMap,
    H = new WeakMap,
    v = new WeakMap,
    O = e => e === document.scrollingElement ? window : e;

function k(e, {
    container: t = document.scrollingElement,
    ...s
} = {}) {
    if (!t) return S;
    let n = v.get(t);
    n || (n = new Set, v.set(t, n));
    const r = te(),
        i = he(t, e, r, s);
    if (n.add(i), !p.has(t)) {
        const o = () => {
                for (const g of n) g.measure($.timestamp);
                m.preUpdate(f)
            },
            f = () => {
                for (const g of n) g.notify()
            },
            c = () => m.read(o);
        p.set(t, c);
        const h = O(t);
        window.addEventListener("resize", c, {
            passive: !0
        }), t !== document.documentElement && H.set(t, _(t, c)), h.addEventListener("scroll", c, {
            passive: !0
        }), c()
    }
    const l = p.get(t);
    return m.read(l, !1, !0), () => {
        var c;
        B(l);
        const o = v.get(t);
        if (!o || (o.delete(i), o.size)) return;
        const f = p.get(t);
        p.delete(t), f && (O(t).removeEventListener("scroll", f), (c = H.get(t)) == null || c(), window.removeEventListener("resize", f))
    }
}
const T = new Map;

function ge(e) {
    const t = {
            value: 0
        },
        s = k(n => {
            t.value = n[e.axis].progress * 100
        }, e);
    return {
        currentTime: t,
        cancel: s
    }
}

function C({
    source: e,
    container: t,
    ...s
}) {
    const {
        axis: n
    } = s;
    e && (t = e);
    const r = T.get(t) ? ? new Map;
    T.set(t, r);
    const i = s.target ? ? "self",
        l = r.get(i) ? ? {},
        o = n + (s.offset ? ? []).join(",");
    return l[o] || (l[o] = !s.target && j() ? new ScrollTimeline({
        source: t,
        axis: n
    }) : ge({
        container: t,
        ...s
    })), l[o]
}

function de(e, t) {
    const s = C(t);
    return e.attachTimeline({
        timeline: t.target ? void 0 : s,
        observe: n => (n.pause(), A(r => {
            n.time = n.duration * r
        }, s))
    })
}

function pe(e) {
    return e.length === 2
}

function me(e, t) {
    return pe(e) ? k(s => {
        e(s[t.axis].progress, s)
    }, t) : A(e, C(t))
}

function ye(e, {
    axis: t = "y",
    container: s = document.scrollingElement,
    ...n
} = {}) {
    if (!s) return S;
    const r = {
        axis: t,
        container: s,
        ...n
    };
    return typeof e == "function" ? me(e, r) : de(e, r)
}
export {
    ye as s
};