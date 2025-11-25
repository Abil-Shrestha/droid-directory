const ue = (n, d) => {
    let S = !0;
    const g = {
            x: 0,
            y: 0
        },
        c = {
            x: 0,
            y: 0
        },
        u = {
            x: 0,
            y: 0
        },
        M = new Proxy({
            x: 0,
            y: 0
        }, {
            set(e, t, r) {
                return e[t] === r || (e[t] = r, (e.x >= 10 || e.y >= 10) && X(!0)), !0
            }
        }),
        o = new Proxy({
            x: !1,
            y: !1
        }, {
            set(e, t, r) {
                return e[t] === r || (e[t] = r, e.x || e.y ? (n.setAttribute("has-overflow", "true"), n.addEventListener("pointerdown", B), n.addEventListener("wheel", G, {
                    passive: !1
                })) : (n.removeAttribute("has-overflow"), n.removeEventListener("pointerdown", B), n.removeEventListener("wheel", G))), !0
            }
        });
    let E = 300,
        h = null,
        m = !1,
        y = 300,
        f = 300,
        $ = 300,
        H = 300,
        I = 0,
        W = 0,
        C = [],
        k = null,
        P = null,
        O = !1;

    function ee() {
        k = (n == null ? void 0 : n.querySelectorAll("a[href]")) || null, k == null || k.forEach(r => {
            r.addEventListener("click", V)
        }), window.addEventListener("keydown", J), n.addEventListener("scroll", z), P = new ResizeObserver(ne), P.observe(n);
        const e = window.matchMedia("(hover: hover) and (pointer: fine)").matches,
            {
                scrollSnapType: t
            } = window.getComputedStyle(n);
        O = t !== "none", n.style.setProperty("--snap-type", t), e && (n.style["scroll-snap-type"] = "none"), n.setAttribute("has-repeat", d != null && d.repeat ? "true" : "false")
    }

    function te() {
        P == null || P.disconnect(), h && cancelAnimationFrame(h), window.removeEventListener("keydown", J), n.removeEventListener("scroll", z), k == null || k.forEach(e => {
            e.removeEventListener("click", V)
        })
    }

    function V(e) {
        M.x > 10 && e.preventDefault()
    }

    function ne() {
        if (!n) return;
        const e = "ontouchmove" in window;
        y = n.scrollWidth, f = n.clientWidth, $ = n.scrollHeight, H = n.clientHeight;
        const t = window.getComputedStyle(n);
        o.x = !e && y > f && ["auto", "scroll"].includes(t.getPropertyValue("overflow-x")), o.y = !e && $ > H && ["auto", "scroll"].includes(t.getPropertyValue("overflow-y")), W = parseInt(t.paddingRight) || 0, I = parseInt(t.paddingLeft) || 0, E = y - f - 4, C = O ? re(n) : [], d != null && d.repeat && D(null, null)
    }

    function re(e) {
        let t = [],
            r = 0;
        const x = i => {
            if (r++, r > 100) return;
            const p = window.getComputedStyle(i).scrollSnapAlign;
            if (p !== "none") {
                t.push({
                    align: p,
                    el: i
                });
                return
            }
            const a = i.children;
            if (a.length !== 0)
                for (let v of a) x(v)
        };
        x(e);
        const w = e.offsetLeft;
        let s = t.map(({
            el: i,
            align: p
        }) => {
            const {
                offsetLeft: a,
                clientWidth: v
            } = i, Y = a - w;
            switch (p) {
                case "start":
                    return Y;
                case "end":
                    return Y + v - f + W;
                case "center":
                    return Y + v * .5 - f / 2;
                default:
                    return null
            }
        });
        return s = s.filter(i => i !== null), s = s.reduce((i, p) => (i[i.length - 1] !== p && i.push(p), i), []), s
    }

    function z() {
        if (d != null && d.repeat) {
            D(null, null);
            return
        }
        if (n.scrollLeft < 0) {
            const e = n.scrollLeft * -1;
            R(e)
        } else if (n.scrollLeft > y - f) {
            const e = n.scrollLeft * -1 + y - f;
            R(e)
        }
    }
    const l = {
        x: 0,
        y: 0
    };

    function B(e) {
        n && (o.x && (l.x = n.scrollLeft, g.x = e.clientX, u.x = 0), o.y && (l.y = n.scrollTop, g.y = e.clientY, u.y = 0), M.x = 0, m = !0, window.addEventListener("pointermove", U), window.addEventListener("pointerup", j))
    }

    function U(e) {
        if (e.preventDefault(), o.x) {
            const t = g.x - e.clientX;
            c.x += t, u.x += t, g.x = e.clientX, M.x += Math.abs(t)
        }
        if (o.y) {
            const t = g.y - e.clientY;
            c.y += t, u.y += t, g.y = e.clientY, M.y += Math.abs(t)
        }
    }

    function j() {
        window.removeEventListener("pointermove", U), window.removeEventListener("pointerup", j), m = !1, !(M.x <= 10) && (o.x && (u.x *= 2), o.y && (u.y *= 2), le(), ce())
    }

    function G() {
        X(!1), !(m || !n) && (o.x && (l.x = n.scrollLeft), o.y && (l.y = n.scrollTop))
    }

    function J(e) {
        ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key) && X(!1)
    }

    function le() {
        let e = ie({
            axis: "x"
        });
        e = Z(e, 0, y - f);
        const t = (e - c.x) * (1 - L) * (1 / L);
        u.x = t
    }

    function D(e, t) {
        if (!n) return;
        const r = t ? ? n.scrollLeft,
            x = I - r,
            w = r - (y - f - W),
            s = Array.from(n.children);
        let i = 0;
        for (let a = s.length - 1; a >= s.length / 2; a--) {
            const v = i > x ? 0 : -(y - f);
            i += s[a].clientWidth, s[a].style.translate = `${v}px 0`
        }
        let p = 0;
        for (let a = 0; a < s.length / 2; a++) {
            const v = p > w ? 0 : y - f;
            p += s[a].clientWidth, s[a].style.translate = `${v}px 0`
        }
        m || (r > E ? n.scrollTo({
            left: 4,
            behavior: "instant"
        }) : r < 4 && n.scrollTo({
            left: E,
            behavior: "instant"
        }))
    }
    const L = .72,
        F = .12;
    let K = !1;

    function X(e) {
        n && (e && !K ? (q = performance.now(), o.x && (c.x = n.scrollLeft), o.y && (c.y = n.scrollTop), h || (h = requestAnimationFrame(N))) : e || (h && cancelAnimationFrame(h), h = null), K = e, S = !e, n.setAttribute("has-snap", S ? "true" : "false"))
    }
    let b = 0,
        q = 0;

    function N(e) {
        h = requestAnimationFrame(N), b = e - q, n && (o.x && (u.x *= L, m ? l.x = T(l.x, c.x, L, b) : (c.x += u.x, l.x = T(l.x, c.x, F, b))), o.y && (u.y *= L, m ? l.y = T(l.y, c.y, L, b) : (c.y += u.y, l.y = T(l.y, c.y, F, b))), d != null && d.repeat && (l.x > E && (l.x = c.x = 4), l.x < 4 && (l.x = c.x = E)), n.scrollTo({
            left: l.x,
            top: l.y,
            behavior: "instant"
        }), d != null && d.repeat ? D(null, l.x) : oe(_(l.x, 2)), q = e)
    }
    let A = 0;

    function oe(e) {
        if (!n) return;
        const t = y - f;
        (e < 0 || e > t) && (m ? e < 0 ? A = Q(e, 0, -500, 0, 100) : e > t && (A = Q(e, t, t + 500, 0, -100)) : A = T(A, 0, F, b), n.style.transform = `translateX(${_(A,3)}px)`, R(A))
    }

    function R(e) {
        const t = new CustomEvent("overscroll", {
            bubbles: !0,
            detail: {
                left: e
            }
        });
        n == null || n.dispatchEvent(t)
    }

    function se({
        axis: e = "x"
    }) {
        return c[e] + u[e] / (1 - L)
    }

    function ie({
        axis: e = "x"
    }) {
        const t = se({
            axis: e
        });
        let r = Z(t, 0, E);
        return C.length && (r = C.reduce((x, w) => Math.abs(w - t) < Math.abs(x - t) ? w : x)), r
    }

    function ce() {
        const e = t => {
            t.preventDefault(), t.stopPropagation(), window.removeEventListener("click", e, !0)
        };
        window.addEventListener("click", e, !0)
    }

    function ae(e, t, r) {
        return (1 - r) * e + r * t
    }

    function T(e, t, r, x) {
        return ae(e, t, 1 - Math.exp(Math.log(1 - r) * (x / 16.666666666666668)))
    }

    function Q(e, t, r, x, w, s = !1) {
        return s && (e = Math.min(r, Math.max(t, e))), (e - t) / (r - t) * (w - x) + x
    }

    function Z(e, t, r) {
        return e < t ? t : e > r ? r : e
    }

    function _(e, t = 0) {
        const r = Math.pow(10, t);
        return Math.round(e * r) / r
    }
    return {
        snap: S,
        hasOverflow: o,
        init: ee,
        destroy: te
    }
};
export {
    ue as Blossom
};