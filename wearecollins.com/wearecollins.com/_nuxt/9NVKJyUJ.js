const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["./mJjozu4w.js", "./BfN_2arz.js", "./HeadGroup.C0CgrQEY.css", "./CUHrwyT6.js", "./wB2eGUtg.js", "./CbTOucoo.js", "./TextScrollFill.DrU2TZlb.css", "./BHdLZGwA.js", "./CUmzfOrP.js", "./Close.WzuihJl2.css", "./B_dYEuWT.js", "./ModalSheet.BmTbMhBx.css", "./CVF8vqgk.js", "./Story.B1vOwf26.css", "./team.u5TRjuC-.css", "./BEOGFMfD.js", "./C_sNeOQV.js", "./MuxVideoPlayer.BWPnpVfU.css", "./Dg_Evfwd.js", "./AppCarousel.BTtQUsJd.css", "./_slug_.DQUWnvqX.css", "./DLPGJN29.js", "./BXhFokTB.js", "./Card.YCE8vYe6.css", "./DOR6xOvz.js", "./List.BqUHVWU4.css", "./CbQZtaoS.js", "./Stories.DpjkpO6U.css", "./index.CnufnfUK.css", "./CMT46qt7.js", "./arts-culture.CdnKC79m.css", "./CNpnTZx_.js", "./index.aENhDolA.css", "./BcB-JBJ2.js", "./BomZ8L8S.js", "./lazy-hydrated-component.D3JqKBvN.css", "./_slug_.__b6Dkl7.css", "./DJJNF2Bp.js", "./index.DtixrCZu.css", "./BcrtW1jh.js", "./_slug_.BMCVvZm5.css"]))) => i.map(i => d[i]);
var lv = Object.defineProperty;
var Su = e => {
    throw TypeError(e)
};
var uv = (e, t, n) => t in e ? lv(e, t, {
    enumerable: !0,
    configurable: !0,
    writable: !0,
    value: n
}) : e[t] = n;
var J = (e, t, n) => uv(e, typeof t != "symbol" ? t + "" : t, n),
    Tu = (e, t, n) => t.has(e) || Su("Cannot " + n);
var x = (e, t, n) => (Tu(e, t, "read from private field"), n ? n.call(e) : t.get(e)),
    ue = (e, t, n) => t.has(e) ? Su("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n),
    fe = (e, t, n, r) => (Tu(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n);
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload")) return;
    for (const s of document.querySelectorAll('link[rel="modulepreload"]')) r(s);
    new MutationObserver(s => {
        for (const i of s)
            if (i.type === "childList")
                for (const o of i.addedNodes) o.tagName === "LINK" && o.rel === "modulepreload" && r(o)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function n(s) {
        const i = {};
        return s.integrity && (i.integrity = s.integrity), s.referrerPolicy && (i.referrerPolicy = s.referrerPolicy), s.crossOrigin === "use-credentials" ? i.credentials = "include" : s.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin", i
    }

    function r(s) {
        if (s.ep) return;
        s.ep = !0;
        const i = n(s);
        fetch(s.href, i)
    }
})();
/**
 * @vue/shared v3.5.17
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/
/*! #__NO_SIDE_EFFECTS__ */
function Qc(e) {
    const t = Object.create(null);
    for (const n of e.split(",")) t[n] = 1;
    return n => n in t
}
const ve = {},
    Yr = [],
    Nt = () => {},
    fv = () => !1,
    Oi = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97),
    Zc = e => e.startsWith("onUpdate:"),
    Ye = Object.assign,
    el = (e, t) => {
        const n = e.indexOf(t);
        n > -1 && e.splice(n, 1)
    },
    dv = Object.prototype.hasOwnProperty,
    we = (e, t) => dv.call(e, t),
    ee = Array.isArray,
    Jr = e => ws(e) === "[object Map]",
    ih = e => ws(e) === "[object Set]",
    Eu = e => ws(e) === "[object Date]",
    hv = e => ws(e) === "[object RegExp]",
    se = e => typeof e == "function",
    Ve = e => typeof e == "string",
    Ht = e => typeof e == "symbol",
    Ee = e => e !== null && typeof e == "object",
    tl = e => (Ee(e) || se(e)) && se(e.then) && se(e.catch),
    oh = Object.prototype.toString,
    ws = e => oh.call(e),
    pv = e => ws(e).slice(8, -1),
    nl = e => ws(e) === "[object Object]",
    rl = e => Ve(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e,
    Xr = Qc(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),
    Xo = e => {
        const t = Object.create(null);
        return n => t[n] || (t[n] = e(n))
    },
    mv = /-(\w)/g,
    At = Xo(e => e.replace(mv, (t, n) => n ? n.toUpperCase() : "")),
    gv = /\B([A-Z])/g,
    or = Xo(e => e.replace(gv, "-$1").toLowerCase()),
    Qo = Xo(e => e.charAt(0).toUpperCase() + e.slice(1)),
    ba = Xo(e => e ? `on${Qo(e)}` : ""),
    bt = (e, t) => !Object.is(e, t),
    Qr = (e, ...t) => {
        for (let n = 0; n < e.length; n++) e[n](...t)
    },
    Qa = (e, t, n, r = !1) => {
        Object.defineProperty(e, t, {
            configurable: !0,
            enumerable: !1,
            writable: r,
            value: n
        })
    },
    Za = e => {
        const t = parseFloat(e);
        return isNaN(t) ? e : t
    },
    ah = e => {
        const t = Ve(e) ? Number(e) : NaN;
        return isNaN(t) ? e : t
    };
let xu;
const Zo = () => xu || (xu = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});

function ea(e) {
    if (ee(e)) {
        const t = {};
        for (let n = 0; n < e.length; n++) {
            const r = e[n],
                s = Ve(r) ? bv(r) : ea(r);
            if (s)
                for (const i in s) t[i] = s[i]
        }
        return t
    } else if (Ve(e) || Ee(e)) return e
}
const yv = /;(?![^(]*\))/g,
    vv = /:([^]+)/,
    _v = /\/\*[^]*?\*\//g;

function bv(e) {
    const t = {};
    return e.replace(_v, "").split(yv).forEach(n => {
        if (n) {
            const r = n.split(vv);
            r.length > 1 && (t[r[0].trim()] = r[1].trim())
        }
    }), t
}

function Cn(e) {
    let t = "";
    if (Ve(e)) t = e;
    else if (ee(e))
        for (let n = 0; n < e.length; n++) {
            const r = Cn(e[n]);
            r && (t += r + " ")
        } else if (Ee(e))
            for (const n in e) e[n] && (t += n + " ");
    return t.trim()
}

function wv(e) {
    if (!e) return null;
    let {
        class: t,
        style: n
    } = e;
    return t && !Ve(t) && (e.class = Cn(t)), n && (e.style = ea(n)), e
}
const Sv = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",
    Tv = Qc(Sv);

function ch(e) {
    return !!e || e === ""
}

function Ev(e, t) {
    if (e.length !== t.length) return !1;
    let n = !0;
    for (let r = 0; n && r < e.length; r++) n = yo(e[r], t[r]);
    return n
}

function yo(e, t) {
    if (e === t) return !0;
    let n = Eu(e),
        r = Eu(t);
    if (n || r) return n && r ? e.getTime() === t.getTime() : !1;
    if (n = Ht(e), r = Ht(t), n || r) return e === t;
    if (n = ee(e), r = ee(t), n || r) return n && r ? Ev(e, t) : !1;
    if (n = Ee(e), r = Ee(t), n || r) {
        if (!n || !r) return !1;
        const s = Object.keys(e).length,
            i = Object.keys(t).length;
        if (s !== i) return !1;
        for (const o in e) {
            const a = e.hasOwnProperty(o),
                c = t.hasOwnProperty(o);
            if (a && !c || !a && c || !yo(e[o], t[o])) return !1
        }
    }
    return String(e) === String(t)
}
const lh = e => !!(e && e.__v_isRef === !0),
    Je = e => Ve(e) ? e : e == null ? "" : ee(e) || Ee(e) && (e.toString === oh || !se(e.toString)) ? lh(e) ? Je(e.value) : JSON.stringify(e, uh, 2) : String(e),
    uh = (e, t) => lh(t) ? uh(e, t.value) : Jr(t) ? {
        [`Map(${t.size})`]: [...t.entries()].reduce((n, [r, s], i) => (n[wa(r, i) + " =>"] = s, n), {})
    } : ih(t) ? {
        [`Set(${t.size})`]: [...t.values()].map(n => wa(n))
    } : Ht(t) ? wa(t) : Ee(t) && !ee(t) && !nl(t) ? String(t) : t,
    wa = (e, t = "") => {
        var n;
        return Ht(e) ? `Symbol(${(n=e.description)!=null?n:t})` : e
    };
/**
 * @vue/reactivity v3.5.17
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/
let st;
class fh {
    constructor(t = !1) {
        this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this.parent = st, !t && st && (this.index = (st.scopes || (st.scopes = [])).push(this) - 1)
    }
    get active() {
        return this._active
    }
    pause() {
        if (this._active) {
            this._isPaused = !0;
            let t, n;
            if (this.scopes)
                for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].pause();
            for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].pause()
        }
    }
    resume() {
        if (this._active && this._isPaused) {
            this._isPaused = !1;
            let t, n;
            if (this.scopes)
                for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].resume();
            for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].resume()
        }
    }
    run(t) {
        if (this._active) {
            const n = st;
            try {
                return st = this, t()
            } finally {
                st = n
            }
        }
    }
    on() {
        ++this._on === 1 && (this.prevScope = st, st = this)
    }
    off() {
        this._on > 0 && --this._on === 0 && (st = this.prevScope, this.prevScope = void 0)
    }
    stop(t) {
        if (this._active) {
            this._active = !1;
            let n, r;
            for (n = 0, r = this.effects.length; n < r; n++) this.effects[n].stop();
            for (this.effects.length = 0, n = 0, r = this.cleanups.length; n < r; n++) this.cleanups[n]();
            if (this.cleanups.length = 0, this.scopes) {
                for (n = 0, r = this.scopes.length; n < r; n++) this.scopes[n].stop(!0);
                this.scopes.length = 0
            }
            if (!this.detached && this.parent && !t) {
                const s = this.parent.scopes.pop();
                s && s !== this && (this.parent.scopes[this.index] = s, s.index = this.index)
            }
            this.parent = void 0
        }
    }
}

function xv(e) {
    return new fh(e)
}

function Ii() {
    return st
}

function sl(e, t = !1) {
    st && st.cleanups.push(e)
}
let Pe;
const Sa = new WeakSet;
class dh {
    constructor(t) {
        this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, st && st.active && st.effects.push(this)
    }
    pause() {
        this.flags |= 64
    }
    resume() {
        this.flags & 64 && (this.flags &= -65, Sa.has(this) && (Sa.delete(this), this.trigger()))
    }
    notify() {
        this.flags & 2 && !(this.flags & 32) || this.flags & 8 || ph(this)
    }
    run() {
        if (!(this.flags & 1)) return this.fn();
        this.flags |= 2, Cu(this), mh(this);
        const t = Pe,
            n = Bt;
        Pe = this, Bt = !0;
        try {
            return this.fn()
        } finally {
            gh(this), Pe = t, Bt = n, this.flags &= -3
        }
    }
    stop() {
        if (this.flags & 1) {
            for (let t = this.deps; t; t = t.nextDep) al(t);
            this.deps = this.depsTail = void 0, Cu(this), this.onStop && this.onStop(), this.flags &= -2
        }
    }
    trigger() {
        this.flags & 64 ? Sa.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty()
    }
    runIfDirty() {
        ec(this) && this.run()
    }
    get dirty() {
        return ec(this)
    }
}
let hh = 0,
    Bs, Hs;

function ph(e, t = !1) {
    if (e.flags |= 8, t) {
        e.next = Hs, Hs = e;
        return
    }
    e.next = Bs, Bs = e
}

function il() {
    hh++
}

function ol() {
    if (--hh > 0) return;
    if (Hs) {
        let t = Hs;
        for (Hs = void 0; t;) {
            const n = t.next;
            t.next = void 0, t.flags &= -9, t = n
        }
    }
    let e;
    for (; Bs;) {
        let t = Bs;
        for (Bs = void 0; t;) {
            const n = t.next;
            if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
                t.trigger()
            } catch (r) {
                e || (e = r)
            }
            t = n
        }
    }
    if (e) throw e
}

function mh(e) {
    for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t
}

function gh(e) {
    let t, n = e.depsTail,
        r = n;
    for (; r;) {
        const s = r.prevDep;
        r.version === -1 ? (r === n && (n = s), al(r), Cv(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = s
    }
    e.deps = t, e.depsTail = n
}

function ec(e) {
    for (let t = e.deps; t; t = t.nextDep)
        if (t.dep.version !== t.version || t.dep.computed && (yh(t.dep.computed) || t.dep.version !== t.version)) return !0;
    return !!e._dirty
}

function yh(e) {
    if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ti) || (e.globalVersion = ti, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !ec(e)))) return;
    e.flags |= 2;
    const t = e.dep,
        n = Pe,
        r = Bt;
    Pe = e, Bt = !0;
    try {
        mh(e);
        const s = e.fn(e._value);
        (t.version === 0 || bt(s, e._value)) && (e.flags |= 128, e._value = s, t.version++)
    } catch (s) {
        throw t.version++, s
    } finally {
        Pe = n, Bt = r, gh(e), e.flags &= -3
    }
}

function al(e, t = !1) {
    const {
        dep: n,
        prevSub: r,
        nextSub: s
    } = e;
    if (r && (r.nextSub = s, e.prevSub = void 0), s && (s.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
        n.computed.flags &= -5;
        for (let i = n.computed.deps; i; i = i.nextDep) al(i, !0)
    }!t && !--n.sc && n.map && n.map.delete(n.key)
}

function Cv(e) {
    const {
        prevDep: t,
        nextDep: n
    } = e;
    t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0)
}
let Bt = !0;
const vh = [];

function An() {
    vh.push(Bt), Bt = !1
}

function Rn() {
    const e = vh.pop();
    Bt = e === void 0 ? !0 : e
}

function Cu(e) {
    const {
        cleanup: t
    } = e;
    if (e.cleanup = void 0, t) {
        const n = Pe;
        Pe = void 0;
        try {
            t()
        } finally {
            Pe = n
        }
    }
}
let ti = 0;
class Av {
    constructor(t, n) {
        this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0
    }
}
class ta {
    constructor(t) {
        this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0
    }
    track(t) {
        if (!Pe || !Bt || Pe === this.computed) return;
        let n = this.activeLink;
        if (n === void 0 || n.sub !== Pe) n = this.activeLink = new Av(Pe, this), Pe.deps ? (n.prevDep = Pe.depsTail, Pe.depsTail.nextDep = n, Pe.depsTail = n) : Pe.deps = Pe.depsTail = n, _h(n);
        else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
            const r = n.nextDep;
            r.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = r), n.prevDep = Pe.depsTail, n.nextDep = void 0, Pe.depsTail.nextDep = n, Pe.depsTail = n, Pe.deps === n && (Pe.deps = r)
        }
        return n
    }
    trigger(t) {
        this.version++, ti++, this.notify(t)
    }
    notify(t) {
        il();
        try {
            for (let n = this.subs; n; n = n.prevSub) n.sub.notify() && n.sub.dep.notify()
        } finally {
            ol()
        }
    }
}

function _h(e) {
    if (e.dep.sc++, e.sub.flags & 4) {
        const t = e.dep.computed;
        if (t && !e.dep.subs) {
            t.flags |= 20;
            for (let r = t.deps; r; r = r.nextDep) _h(r)
        }
        const n = e.dep.subs;
        n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e
    }
}
const vo = new WeakMap,
    xr = Symbol(""),
    tc = Symbol(""),
    ni = Symbol("");

function it(e, t, n) {
    if (Bt && Pe) {
        let r = vo.get(e);
        r || vo.set(e, r = new Map);
        let s = r.get(n);
        s || (r.set(n, s = new ta), s.map = r, s.key = n), s.track()
    }
}

function wn(e, t, n, r, s, i) {
    const o = vo.get(e);
    if (!o) {
        ti++;
        return
    }
    const a = c => {
        c && c.trigger()
    };
    if (il(), t === "clear") o.forEach(a);
    else {
        const c = ee(e),
            l = c && rl(n);
        if (c && n === "length") {
            const u = Number(r);
            o.forEach((f, d) => {
                (d === "length" || d === ni || !Ht(d) && d >= u) && a(f)
            })
        } else switch ((n !== void 0 || o.has(void 0)) && a(o.get(n)), l && a(o.get(ni)), t) {
            case "add":
                c ? l && a(o.get("length")) : (a(o.get(xr)), Jr(e) && a(o.get(tc)));
                break;
            case "delete":
                c || (a(o.get(xr)), Jr(e) && a(o.get(tc)));
                break;
            case "set":
                Jr(e) && a(o.get(xr));
                break
        }
    }
    ol()
}

function Rv(e, t) {
    const n = vo.get(e);
    return n && n.get(t)
}

function Hr(e) {
    const t = ge(e);
    return t === e ? t : (it(t, "iterate", ni), $t(e) ? t : t.map(et))
}

function na(e) {
    return it(e = ge(e), "iterate", ni), e
}
const Ov = {
    __proto__: null,
    [Symbol.iterator]() {
        return Ta(this, Symbol.iterator, et)
    },
    concat(...e) {
        return Hr(this).concat(...e.map(t => ee(t) ? Hr(t) : t))
    },
    entries() {
        return Ta(this, "entries", e => (e[1] = et(e[1]), e))
    },
    every(e, t) {
        return fn(this, "every", e, t, void 0, arguments)
    },
    filter(e, t) {
        return fn(this, "filter", e, t, n => n.map(et), arguments)
    },
    find(e, t) {
        return fn(this, "find", e, t, et, arguments)
    },
    findIndex(e, t) {
        return fn(this, "findIndex", e, t, void 0, arguments)
    },
    findLast(e, t) {
        return fn(this, "findLast", e, t, et, arguments)
    },
    findLastIndex(e, t) {
        return fn(this, "findLastIndex", e, t, void 0, arguments)
    },
    forEach(e, t) {
        return fn(this, "forEach", e, t, void 0, arguments)
    },
    includes(...e) {
        return Ea(this, "includes", e)
    },
    indexOf(...e) {
        return Ea(this, "indexOf", e)
    },
    join(e) {
        return Hr(this).join(e)
    },
    lastIndexOf(...e) {
        return Ea(this, "lastIndexOf", e)
    },
    map(e, t) {
        return fn(this, "map", e, t, void 0, arguments)
    },
    pop() {
        return ks(this, "pop")
    },
    push(...e) {
        return ks(this, "push", e)
    },
    reduce(e, ...t) {
        return Au(this, "reduce", e, t)
    },
    reduceRight(e, ...t) {
        return Au(this, "reduceRight", e, t)
    },
    shift() {
        return ks(this, "shift")
    },
    some(e, t) {
        return fn(this, "some", e, t, void 0, arguments)
    },
    splice(...e) {
        return ks(this, "splice", e)
    },
    toReversed() {
        return Hr(this).toReversed()
    },
    toSorted(e) {
        return Hr(this).toSorted(e)
    },
    toSpliced(...e) {
        return Hr(this).toSpliced(...e)
    },
    unshift(...e) {
        return ks(this, "unshift", e)
    },
    values() {
        return Ta(this, "values", et)
    }
};

function Ta(e, t, n) {
    const r = na(e),
        s = r[t]();
    return r !== e && !$t(e) && (s._next = s.next, s.next = () => {
        const i = s._next();
        return i.value && (i.value = n(i.value)), i
    }), s
}
const Iv = Array.prototype;

function fn(e, t, n, r, s, i) {
    const o = na(e),
        a = o !== e && !$t(e),
        c = o[t];
    if (c !== Iv[t]) {
        const f = c.apply(e, i);
        return a ? et(f) : f
    }
    let l = n;
    o !== e && (a ? l = function(f, d) {
        return n.call(this, et(f), d, e)
    } : n.length > 2 && (l = function(f, d) {
        return n.call(this, f, d, e)
    }));
    const u = c.call(o, l, r);
    return a && s ? s(u) : u
}

function Au(e, t, n, r) {
    const s = na(e);
    let i = n;
    return s !== e && ($t(e) ? n.length > 3 && (i = function(o, a, c) {
        return n.call(this, o, a, c, e)
    }) : i = function(o, a, c) {
        return n.call(this, o, et(a), c, e)
    }), s[t](i, ...r)
}

function Ea(e, t, n) {
    const r = ge(e);
    it(r, "iterate", ni);
    const s = r[t](...n);
    return (s === -1 || s === !1) && fl(n[0]) ? (n[0] = ge(n[0]), r[t](...n)) : s
}

function ks(e, t, n = []) {
    An(), il();
    const r = ge(e)[t].apply(e, n);
    return ol(), Rn(), r
}
const Pv = Qc("__proto__,__v_isRef,__isVue"),
    bh = new Set(Object.getOwnPropertyNames(Symbol).filter(e => e !== "arguments" && e !== "caller").map(e => Symbol[e]).filter(Ht));

function Mv(e) {
    Ht(e) || (e = String(e));
    const t = ge(this);
    return it(t, "has", e), t.hasOwnProperty(e)
}
class wh {
    constructor(t = !1, n = !1) {
        this._isReadonly = t, this._isShallow = n
    }
    get(t, n, r) {
        if (n === "__v_skip") return t.__v_skip;
        const s = this._isReadonly,
            i = this._isShallow;
        if (n === "__v_isReactive") return !s;
        if (n === "__v_isReadonly") return s;
        if (n === "__v_isShallow") return i;
        if (n === "__v_raw") return r === (s ? i ? Hv : xh : i ? Eh : Th).get(t) || Object.getPrototypeOf(t) === Object.getPrototypeOf(r) ? t : void 0;
        const o = ee(t);
        if (!s) {
            let c;
            if (o && (c = Ov[n])) return c;
            if (n === "hasOwnProperty") return Mv
        }
        const a = Reflect.get(t, n, Be(t) ? t : r);
        return (Ht(n) ? bh.has(n) : Pv(n)) || (s || it(t, "get", n), i) ? a : Be(a) ? o && rl(n) ? a : a.value : Ee(a) ? s ? ll(a) : zt(a) : a
    }
}
class Sh extends wh {
    constructor(t = !1) {
        super(!1, t)
    }
    set(t, n, r, s) {
        let i = t[n];
        if (!this._isShallow) {
            const c = On(i);
            if (!$t(r) && !On(r) && (i = ge(i), r = ge(r)), !ee(t) && Be(i) && !Be(r)) return c ? !1 : (i.value = r, !0)
        }
        const o = ee(t) && rl(n) ? Number(n) < t.length : we(t, n),
            a = Reflect.set(t, n, r, Be(t) ? t : s);
        return t === ge(s) && (o ? bt(r, i) && wn(t, "set", n, r) : wn(t, "add", n, r)), a
    }
    deleteProperty(t, n) {
        const r = we(t, n);
        t[n];
        const s = Reflect.deleteProperty(t, n);
        return s && r && wn(t, "delete", n, void 0), s
    }
    has(t, n) {
        const r = Reflect.has(t, n);
        return (!Ht(n) || !bh.has(n)) && it(t, "has", n), r
    }
    ownKeys(t) {
        return it(t, "iterate", ee(t) ? "length" : xr), Reflect.ownKeys(t)
    }
}
class kv extends wh {
    constructor(t = !1) {
        super(!0, t)
    }
    set(t, n) {
        return !0
    }
    deleteProperty(t, n) {
        return !0
    }
}
const $v = new Sh,
    Dv = new kv,
    jv = new Sh(!0);
const nc = e => e,
    zi = e => Reflect.getPrototypeOf(e);

function Vv(e, t, n) {
    return function(...r) {
        const s = this.__v_raw,
            i = ge(s),
            o = Jr(i),
            a = e === "entries" || e === Symbol.iterator && o,
            c = e === "keys" && o,
            l = s[e](...r),
            u = n ? nc : t ? _o : et;
        return !t && it(i, "iterate", c ? tc : xr), {
            next() {
                const {
                    value: f,
                    done: d
                } = l.next();
                return d ? {
                    value: f,
                    done: d
                } : {
                    value: a ? [u(f[0]), u(f[1])] : u(f),
                    done: d
                }
            },
            [Symbol.iterator]() {
                return this
            }
        }
    }
}

function Gi(e) {
    return function(...t) {
        return e === "delete" ? !1 : e === "clear" ? void 0 : this
    }
}

function Lv(e, t) {
    const n = {
        get(s) {
            const i = this.__v_raw,
                o = ge(i),
                a = ge(s);
            e || (bt(s, a) && it(o, "get", s), it(o, "get", a));
            const {
                has: c
            } = zi(o), l = t ? nc : e ? _o : et;
            if (c.call(o, s)) return l(i.get(s));
            if (c.call(o, a)) return l(i.get(a));
            i !== o && i.get(s)
        },
        get size() {
            const s = this.__v_raw;
            return !e && it(ge(s), "iterate", xr), Reflect.get(s, "size", s)
        },
        has(s) {
            const i = this.__v_raw,
                o = ge(i),
                a = ge(s);
            return e || (bt(s, a) && it(o, "has", s), it(o, "has", a)), s === a ? i.has(s) : i.has(s) || i.has(a)
        },
        forEach(s, i) {
            const o = this,
                a = o.__v_raw,
                c = ge(a),
                l = t ? nc : e ? _o : et;
            return !e && it(c, "iterate", xr), a.forEach((u, f) => s.call(i, l(u), l(f), o))
        }
    };
    return Ye(n, e ? {
        add: Gi("add"),
        set: Gi("set"),
        delete: Gi("delete"),
        clear: Gi("clear")
    } : {
        add(s) {
            !t && !$t(s) && !On(s) && (s = ge(s));
            const i = ge(this);
            return zi(i).has.call(i, s) || (i.add(s), wn(i, "add", s, s)), this
        },
        set(s, i) {
            !t && !$t(i) && !On(i) && (i = ge(i));
            const o = ge(this),
                {
                    has: a,
                    get: c
                } = zi(o);
            let l = a.call(o, s);
            l || (s = ge(s), l = a.call(o, s));
            const u = c.call(o, s);
            return o.set(s, i), l ? bt(i, u) && wn(o, "set", s, i) : wn(o, "add", s, i), this
        },
        delete(s) {
            const i = ge(this),
                {
                    has: o,
                    get: a
                } = zi(i);
            let c = o.call(i, s);
            c || (s = ge(s), c = o.call(i, s)), a && a.call(i, s);
            const l = i.delete(s);
            return c && wn(i, "delete", s, void 0), l
        },
        clear() {
            const s = ge(this),
                i = s.size !== 0,
                o = s.clear();
            return i && wn(s, "clear", void 0, void 0), o
        }
    }), ["keys", "values", "entries", Symbol.iterator].forEach(s => {
        n[s] = Vv(s, e, t)
    }), n
}

function cl(e, t) {
    const n = Lv(e, t);
    return (r, s, i) => s === "__v_isReactive" ? !e : s === "__v_isReadonly" ? e : s === "__v_raw" ? r : Reflect.get(we(n, s) && s in r ? n : r, s, i)
}
const Fv = {
        get: cl(!1, !1)
    },
    Nv = {
        get: cl(!1, !0)
    },
    Bv = {
        get: cl(!0, !1)
    };
const Th = new WeakMap,
    Eh = new WeakMap,
    xh = new WeakMap,
    Hv = new WeakMap;

function Uv(e) {
    switch (e) {
        case "Object":
        case "Array":
            return 1;
        case "Map":
        case "Set":
        case "WeakMap":
        case "WeakSet":
            return 2;
        default:
            return 0
    }
}

function qv(e) {
    return e.__v_skip || !Object.isExtensible(e) ? 0 : Uv(pv(e))
}

function zt(e) {
    return On(e) ? e : ul(e, !1, $v, Fv, Th)
}

function Tn(e) {
    return ul(e, !1, jv, Nv, Eh)
}

function ll(e) {
    return ul(e, !0, Dv, Bv, xh)
}

function ul(e, t, n, r, s) {
    if (!Ee(e) || e.__v_raw && !(t && e.__v_isReactive)) return e;
    const i = qv(e);
    if (i === 0) return e;
    const o = s.get(e);
    if (o) return o;
    const a = new Proxy(e, i === 2 ? r : n);
    return s.set(e, a), a
}

function Cr(e) {
    return On(e) ? Cr(e.__v_raw) : !!(e && e.__v_isReactive)
}

function On(e) {
    return !!(e && e.__v_isReadonly)
}

function $t(e) {
    return !!(e && e.__v_isShallow)
}

function fl(e) {
    return e ? !!e.__v_raw : !1
}

function ge(e) {
    const t = e && e.__v_raw;
    return t ? ge(t) : e
}

function Wv(e) {
    return !we(e, "__v_skip") && Object.isExtensible(e) && Qa(e, "__v_skip", !0), e
}
const et = e => Ee(e) ? zt(e) : e,
    _o = e => Ee(e) ? ll(e) : e;

function Be(e) {
    return e ? e.__v_isRef === !0 : !1
}

function de(e) {
    return Ch(e, !1)
}

function Ut(e) {
    return Ch(e, !0)
}

function Ch(e, t) {
    return Be(e) ? e : new Kv(e, t)
}
class Kv {
    constructor(t, n) {
        this.dep = new ta, this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : ge(t), this._value = n ? t : et(t), this.__v_isShallow = n
    }
    get value() {
        return this.dep.track(), this._value
    }
    set value(t) {
        const n = this._rawValue,
            r = this.__v_isShallow || $t(t) || On(t);
        t = r ? t : ge(t), bt(t, n) && (this._rawValue = t, this._value = r ? t : et(t), this.dep.trigger())
    }
}

function K(e) {
    return Be(e) ? e.value : e
}

function Re(e) {
    return se(e) ? e() : K(e)
}
const zv = {
    get: (e, t, n) => t === "__v_raw" ? e : K(Reflect.get(e, t, n)),
    set: (e, t, n, r) => {
        const s = e[t];
        return Be(s) && !Be(n) ? (s.value = n, !0) : Reflect.set(e, t, n, r)
    }
};

function Ah(e) {
    return Cr(e) ? e : new Proxy(e, zv)
}
class Gv {
    constructor(t) {
        this.__v_isRef = !0, this._value = void 0;
        const n = this.dep = new ta,
            {
                get: r,
                set: s
            } = t(n.track.bind(n), n.trigger.bind(n));
        this._get = r, this._set = s
    }
    get value() {
        return this._value = this._get()
    }
    set value(t) {
        this._set(t)
    }
}

function Yv(e) {
    return new Gv(e)
}
class Jv {
    constructor(t, n, r) {
        this._object = t, this._key = n, this._defaultValue = r, this.__v_isRef = !0, this._value = void 0
    }
    get value() {
        const t = this._object[this._key];
        return this._value = t === void 0 ? this._defaultValue : t
    }
    set value(t) {
        this._object[this._key] = t
    }
    get dep() {
        return Rv(ge(this._object), this._key)
    }
}
class Xv {
    constructor(t) {
        this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0
    }
    get value() {
        return this._value = this._getter()
    }
}

function dl(e, t, n) {
    return Be(e) ? e : se(e) ? new Xv(e) : Ee(e) && arguments.length > 1 ? Qv(e, t, n) : de(e)
}

function Qv(e, t, n) {
    const r = e[t];
    return Be(r) ? r : new Jv(e, t, n)
}
class Zv {
    constructor(t, n, r) {
        this.fn = t, this.setter = n, this._value = void 0, this.dep = new ta(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ti - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = r
    }
    notify() {
        if (this.flags |= 16, !(this.flags & 8) && Pe !== this) return ph(this, !0), !0
    }
    get value() {
        const t = this.dep.track();
        return yh(this), t && (t.version = this.dep.version), this._value
    }
    set value(t) {
        this.setter && this.setter(t)
    }
}

function e0(e, t, n = !1) {
    let r, s;
    return se(e) ? r = e : (r = e.get, s = e.set), new Zv(r, s, n)
}
const Yi = {},
    bo = new WeakMap;
let mr;

function t0(e, t = !1, n = mr) {
    if (n) {
        let r = bo.get(n);
        r || bo.set(n, r = []), r.push(e)
    }
}

function n0(e, t, n = ve) {
    const {
        immediate: r,
        deep: s,
        once: i,
        scheduler: o,
        augmentJob: a,
        call: c
    } = n, l = v => s ? v : $t(v) || s === !1 || s === 0 ? Sn(v, 1) : Sn(v);
    let u, f, d, h, m = !1,
        p = !1;
    if (Be(e) ? (f = () => e.value, m = $t(e)) : Cr(e) ? (f = () => l(e), m = !0) : ee(e) ? (p = !0, m = e.some(v => Cr(v) || $t(v)), f = () => e.map(v => {
            if (Be(v)) return v.value;
            if (Cr(v)) return l(v);
            if (se(v)) return c ? c(v, 2) : v()
        })) : se(e) ? t ? f = c ? () => c(e, 2) : e : f = () => {
            if (d) {
                An();
                try {
                    d()
                } finally {
                    Rn()
                }
            }
            const v = mr;
            mr = u;
            try {
                return c ? c(e, 3, [h]) : e(h)
            } finally {
                mr = v
            }
        } : f = Nt, t && s) {
        const v = f,
            b = s === !0 ? 1 / 0 : s;
        f = () => Sn(v(), b)
    }
    const _ = Ii(),
        y = () => {
            u.stop(), _ && _.active && el(_.effects, u)
        };
    if (i && t) {
        const v = t;
        t = (...b) => {
            v(...b), y()
        }
    }
    let w = p ? new Array(e.length).fill(Yi) : Yi;
    const g = v => {
        if (!(!(u.flags & 1) || !u.dirty && !v))
            if (t) {
                const b = u.run();
                if (s || m || (p ? b.some((C, P) => bt(C, w[P])) : bt(b, w))) {
                    d && d();
                    const C = mr;
                    mr = u;
                    try {
                        const P = [b, w === Yi ? void 0 : p && w[0] === Yi ? [] : w, h];
                        w = b, c ? c(t, 3, P) : t(...P)
                    } finally {
                        mr = C
                    }
                }
            } else u.run()
    };
    return a && a(g), u = new dh(f), u.scheduler = o ? () => o(g, !1) : g, h = v => t0(v, !1, u), d = u.onStop = () => {
        const v = bo.get(u);
        if (v) {
            if (c) c(v, 4);
            else
                for (const b of v) b();
            bo.delete(u)
        }
    }, t ? r ? g(!0) : w = u.run() : o ? o(g.bind(null, !0), !0) : u.run(), y.pause = u.pause.bind(u), y.resume = u.resume.bind(u), y.stop = y, y
}

function Sn(e, t = 1 / 0, n) {
    if (t <= 0 || !Ee(e) || e.__v_skip || (n = n || new Set, n.has(e))) return e;
    if (n.add(e), t--, Be(e)) Sn(e.value, t, n);
    else if (ee(e))
        for (let r = 0; r < e.length; r++) Sn(e[r], t, n);
    else if (ih(e) || Jr(e)) e.forEach(r => {
        Sn(r, t, n)
    });
    else if (nl(e)) {
        for (const r in e) Sn(e[r], t, n);
        for (const r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Sn(e[r], t, n)
    }
    return e
}
/**
 * @vue/runtime-core v3.5.17
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/
function Pi(e, t, n, r) {
    try {
        return r ? e(...r) : e()
    } catch (s) {
        Ss(s, t, n)
    }
}

function qt(e, t, n, r) {
    if (se(e)) {
        const s = Pi(e, t, n, r);
        return s && tl(s) && s.catch(i => {
            Ss(i, t, n)
        }), s
    }
    if (ee(e)) {
        const s = [];
        for (let i = 0; i < e.length; i++) s.push(qt(e[i], t, n, r));
        return s
    }
}

function Ss(e, t, n, r = !0) {
    const s = t ? t.vnode : null,
        {
            errorHandler: i,
            throwUnhandledErrorInProduction: o
        } = t && t.appContext.config || ve;
    if (t) {
        let a = t.parent;
        const c = t.proxy,
            l = `https://vuejs.org/error-reference/#runtime-${n}`;
        for (; a;) {
            const u = a.ec;
            if (u) {
                for (let f = 0; f < u.length; f++)
                    if (u[f](e, c, l) === !1) return
            }
            a = a.parent
        }
        if (i) {
            An(), Pi(i, null, 10, [e, c, l]), Rn();
            return
        }
    }
    r0(e, n, s, r, o)
}

function r0(e, t, n, r = !0, s = !1) {
    if (s) throw e;
    console.error(e)
}
const ft = [];
let Qt = -1;
const Zr = [];
let Bn = null,
    qr = 0;
const Rh = Promise.resolve();
let wo = null;

function In(e) {
    const t = wo || Rh;
    return e ? t.then(this ? e.bind(this) : e) : t
}

function s0(e) {
    let t = Qt + 1,
        n = ft.length;
    for (; t < n;) {
        const r = t + n >>> 1,
            s = ft[r],
            i = ri(s);
        i < e || i === e && s.flags & 2 ? t = r + 1 : n = r
    }
    return t
}

function hl(e) {
    if (!(e.flags & 1)) {
        const t = ri(e),
            n = ft[ft.length - 1];
        !n || !(e.flags & 2) && t >= ri(n) ? ft.push(e) : ft.splice(s0(t), 0, e), e.flags |= 1, Oh()
    }
}

function Oh() {
    wo || (wo = Rh.then(Ih))
}

function So(e) {
    ee(e) ? Zr.push(...e) : Bn && e.id === -1 ? Bn.splice(qr + 1, 0, e) : e.flags & 1 || (Zr.push(e), e.flags |= 1), Oh()
}

function Ru(e, t, n = Qt + 1) {
    for (; n < ft.length; n++) {
        const r = ft[n];
        if (r && r.flags & 2) {
            if (e && r.id !== e.uid) continue;
            ft.splice(n, 1), n--, r.flags & 4 && (r.flags &= -2), r(), r.flags & 4 || (r.flags &= -2)
        }
    }
}

function To(e) {
    if (Zr.length) {
        const t = [...new Set(Zr)].sort((n, r) => ri(n) - ri(r));
        if (Zr.length = 0, Bn) {
            Bn.push(...t);
            return
        }
        for (Bn = t, qr = 0; qr < Bn.length; qr++) {
            const n = Bn[qr];
            n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2
        }
        Bn = null, qr = 0
    }
}
const ri = e => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;

function Ih(e) {
    try {
        for (Qt = 0; Qt < ft.length; Qt++) {
            const t = ft[Qt];
            t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), Pi(t, t.i, t.i ? 15 : 14), t.flags & 4 || (t.flags &= -2))
        }
    } finally {
        for (; Qt < ft.length; Qt++) {
            const t = ft[Qt];
            t && (t.flags &= -2)
        }
        Qt = -1, ft.length = 0, To(), wo = null, (ft.length || Zr.length) && Ih()
    }
}
let Ge = null,
    Ph = null;

function Eo(e) {
    const t = Ge;
    return Ge = e, Ph = e && e.type.__scopeId || null, t
}

function Fe(e, t = Ge, n) {
    if (!t || e._n) return e;
    const r = (...s) => {
        r._d && Nu(-1);
        const i = Eo(t);
        let o;
        try {
            o = e(...s)
        } finally {
            Eo(i), r._d && Nu(1)
        }
        return o
    };
    return r._n = !0, r._c = !0, r._d = !0, r
}

function i0(e, t) {
    if (Ge === null) return e;
    const n = aa(Ge),
        r = e.dirs || (e.dirs = []);
    for (let s = 0; s < t.length; s++) {
        let [i, o, a, c = ve] = t[s];
        i && (se(i) && (i = {
            mounted: i,
            updated: i
        }), i.deep && Sn(o), r.push({
            dir: i,
            instance: n,
            value: o,
            oldValue: void 0,
            arg: a,
            modifiers: c
        }))
    }
    return e
}

function Zt(e, t, n, r) {
    const s = e.dirs,
        i = t && t.dirs;
    for (let o = 0; o < s.length; o++) {
        const a = s[o];
        i && (a.oldValue = i[o].value);
        let c = a.dir[r];
        c && (An(), qt(c, n, 8, [e.el, a, e, t]), Rn())
    }
}
const o0 = Symbol("_vte"),
    Mh = e => e.__isTeleport,
    Hn = Symbol("_leaveCb"),
    Ji = Symbol("_enterCb");

function a0() {
    const e = {
        isMounted: !1,
        isLeaving: !1,
        isUnmounting: !1,
        leavingVNodes: new Map
    };
    return Rt(() => {
        e.isMounted = !0
    }), ar(() => {
        e.isUnmounting = !0
    }), e
}
const Ot = [Function, Array],
    kh = {
        mode: String,
        appear: Boolean,
        persisted: Boolean,
        onBeforeEnter: Ot,
        onEnter: Ot,
        onAfterEnter: Ot,
        onEnterCancelled: Ot,
        onBeforeLeave: Ot,
        onLeave: Ot,
        onAfterLeave: Ot,
        onLeaveCancelled: Ot,
        onBeforeAppear: Ot,
        onAppear: Ot,
        onAfterAppear: Ot,
        onAppearCancelled: Ot
    },
    $h = e => {
        const t = e.subTree;
        return t.component ? $h(t.component) : t
    },
    c0 = {
        name: "BaseTransition",
        props: kh,
        setup(e, {
            slots: t
        }) {
            const n = St(),
                r = a0();
            return () => {
                const s = t.default && Vh(t.default(), !0);
                if (!s || !s.length) return;
                const i = Dh(s),
                    o = ge(e),
                    {
                        mode: a
                    } = o;
                if (r.isLeaving) return xa(i);
                const c = Ou(i);
                if (!c) return xa(i);
                let l = rc(c, o, r, n, f => l = f);
                c.type !== We && us(c, l);
                let u = n.subTree && Ou(n.subTree);
                if (u && u.type !== We && !Ft(c, u) && $h(n).type !== We) {
                    let f = rc(u, o, r, n);
                    if (us(u, f), a === "out-in" && c.type !== We) return r.isLeaving = !0, f.afterLeave = () => {
                        r.isLeaving = !1, n.job.flags & 8 || n.update(), delete f.afterLeave, u = void 0
                    }, xa(i);
                    a === "in-out" && c.type !== We ? f.delayLeave = (d, h, m) => {
                        const p = jh(r, u);
                        p[String(u.key)] = u, d[Hn] = () => {
                            h(), d[Hn] = void 0, delete l.delayedLeave, u = void 0
                        }, l.delayedLeave = () => {
                            m(), delete l.delayedLeave, u = void 0
                        }
                    } : u = void 0
                } else u && (u = void 0);
                return i
            }
        }
    };

function Dh(e) {
    let t = e[0];
    if (e.length > 1) {
        for (const n of e)
            if (n.type !== We) {
                t = n;
                break
            }
    }
    return t
}
const l0 = c0;

function jh(e, t) {
    const {
        leavingVNodes: n
    } = e;
    let r = n.get(t.type);
    return r || (r = Object.create(null), n.set(t.type, r)), r
}

function rc(e, t, n, r, s) {
    const {
        appear: i,
        mode: o,
        persisted: a = !1,
        onBeforeEnter: c,
        onEnter: l,
        onAfterEnter: u,
        onEnterCancelled: f,
        onBeforeLeave: d,
        onLeave: h,
        onAfterLeave: m,
        onLeaveCancelled: p,
        onBeforeAppear: _,
        onAppear: y,
        onAfterAppear: w,
        onAppearCancelled: g
    } = t, v = String(e.key), b = jh(n, e), C = (M, V) => {
        M && qt(M, r, 9, V)
    }, P = (M, V) => {
        const A = V[1];
        C(M, V), ee(M) ? M.every(E => E.length <= 1) && A() : M.length <= 1 && A()
    }, j = {
        mode: o,
        persisted: a,
        beforeEnter(M) {
            let V = c;
            if (!n.isMounted)
                if (i) V = _ || c;
                else return;
            M[Hn] && M[Hn](!0);
            const A = b[v];
            A && Ft(e, A) && A.el[Hn] && A.el[Hn](), C(V, [M])
        },
        enter(M) {
            let V = l,
                A = u,
                E = f;
            if (!n.isMounted)
                if (i) V = y || l, A = w || u, E = g || f;
                else return;
            let R = !1;
            const O = M[Ji] = X => {
                R || (R = !0, X ? C(E, [M]) : C(A, [M]), j.delayedLeave && j.delayedLeave(), M[Ji] = void 0)
            };
            V ? P(V, [M, O]) : O()
        },
        leave(M, V) {
            const A = String(e.key);
            if (M[Ji] && M[Ji](!0), n.isUnmounting) return V();
            C(d, [M]);
            let E = !1;
            const R = M[Hn] = O => {
                E || (E = !0, V(), O ? C(p, [M]) : C(m, [M]), M[Hn] = void 0, b[A] === e && delete b[A])
            };
            b[A] = e, h ? P(h, [M, R]) : R()
        },
        clone(M) {
            const V = rc(M, t, n, r, s);
            return s && s(V), V
        }
    };
    return j
}

function xa(e) {
    if (Mi(e)) return e = sn(e), e.children = null, e
}

function Ou(e) {
    if (!Mi(e)) return Mh(e.type) && e.children ? Dh(e.children) : e;
    if (e.component) return e.component.subTree;
    const {
        shapeFlag: t,
        children: n
    } = e;
    if (n) {
        if (t & 16) return n[0];
        if (t & 32 && se(n.default)) return n.default()
    }
}

function us(e, t) {
    e.shapeFlag & 6 && e.component ? (e.transition = t, us(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t
}

function Vh(e, t = !1, n) {
    let r = [],
        s = 0;
    for (let i = 0; i < e.length; i++) {
        let o = e[i];
        const a = n == null ? o.key : String(n) + String(o.key != null ? o.key : i);
        o.type === Me ? (o.patchFlag & 128 && s++, r = r.concat(Vh(o.children, t, a))) : (t || o.type !== We) && r.push(a != null ? sn(o, {
            key: a
        }) : o)
    }
    if (s > 1)
        for (let i = 0; i < r.length; i++) r[i].patchFlag = -2;
    return r
} /*! #__NO_SIDE_EFFECTS__ */
function Dt(e, t) {
    return se(e) ? Ye({
        name: e.name
    }, t, {
        setup: e
    }) : e
}

function yM() {
    const e = St();
    return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : ""
}

function pl(e) {
    e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0]
}

function es(e, t, n, r, s = !1) {
    if (ee(e)) {
        e.forEach((m, p) => es(m, t && (ee(t) ? t[p] : t), n, r, s));
        return
    }
    if (Zn(r) && !s) {
        r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && es(e, t, n, r.component.subTree);
        return
    }
    const i = r.shapeFlag & 4 ? aa(r.component) : r.el,
        o = s ? null : i,
        {
            i: a,
            r: c
        } = e,
        l = t && t.r,
        u = a.refs === ve ? a.refs = {} : a.refs,
        f = a.setupState,
        d = ge(f),
        h = f === ve ? () => !1 : m => we(d, m);
    if (l != null && l !== c && (Ve(l) ? (u[l] = null, h(l) && (f[l] = null)) : Be(l) && (l.value = null)), se(c)) Pi(c, a, 12, [o, u]);
    else {
        const m = Ve(c),
            p = Be(c);
        if (m || p) {
            const _ = () => {
                if (e.f) {
                    const y = m ? h(c) ? f[c] : u[c] : c.value;
                    s ? ee(y) && el(y, i) : ee(y) ? y.includes(i) || y.push(i) : m ? (u[c] = [i], h(c) && (f[c] = u[c])) : (c.value = [i], e.k && (u[e.k] = c.value))
                } else m ? (u[c] = o, h(c) && (f[c] = o)) : p && (c.value = o, e.k && (u[e.k] = o))
            };
            o ? (_.id = -1, Ze(_, n)) : _()
        }
    }
}
let Iu = !1;
const Ur = () => {
        Iu || (console.error("Hydration completed but contains mismatches."), Iu = !0)
    },
    u0 = e => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject",
    f0 = e => e.namespaceURI.includes("MathML"),
    Xi = e => {
        if (e.nodeType === 1) {
            if (u0(e)) return "svg";
            if (f0(e)) return "mathml"
        }
    },
    zr = e => e.nodeType === 8;

function d0(e) {
    const {
        mt: t,
        p: n,
        o: {
            patchProp: r,
            createText: s,
            nextSibling: i,
            parentNode: o,
            remove: a,
            insert: c,
            createComment: l
        }
    } = e, u = (g, v) => {
        if (!v.hasChildNodes()) {
            n(null, g, v), To(), v._vnode = g;
            return
        }
        f(v.firstChild, g, null, null, null), To(), v._vnode = g
    }, f = (g, v, b, C, P, j = !1) => {
        j = j || !!v.dynamicChildren;
        const M = zr(g) && g.data === "[",
            V = () => p(g, v, b, C, P, M),
            {
                type: A,
                ref: E,
                shapeFlag: R,
                patchFlag: O
            } = v;
        let X = g.nodeType;
        v.el = g, O === -2 && (j = !1, v.dynamicChildren = null);
        let $ = null;
        switch (A) {
            case Or:
                X !== 3 ? v.children === "" ? (c(v.el = s(""), o(g), g), $ = g) : $ = V() : (g.data !== v.children && (Ur(), g.data = v.children), $ = i(g));
                break;
            case We:
                w(g) ? ($ = i(g), y(v.el = g.content.firstChild, g, b)) : X !== 8 || M ? $ = V() : $ = i(g);
                break;
            case qs:
                if (M && (g = i(g), X = g.nodeType), X === 1 || X === 3) {
                    $ = g;
                    const U = !v.children.length;
                    for (let B = 0; B < v.staticCount; B++) U && (v.children += $.nodeType === 1 ? $.outerHTML : $.data), B === v.staticCount - 1 && (v.anchor = $), $ = i($);
                    return M ? i($) : $
                } else V();
                break;
            case Me:
                M ? $ = m(g, v, b, C, P, j) : $ = V();
                break;
            default:
                if (R & 1)(X !== 1 || v.type.toLowerCase() !== g.tagName.toLowerCase()) && !w(g) ? $ = V() : $ = d(g, v, b, C, P, j);
                else if (R & 6) {
                    v.slotScopeIds = P;
                    const U = o(g);
                    if (M ? $ = _(g) : zr(g) && g.data === "teleport start" ? $ = _(g, g.data, "teleport end") : $ = i(g), t(v, U, null, b, C, Xi(U), j), Zn(v) && !v.type.__asyncResolved) {
                        let B;
                        M ? (B = ae(Me), B.anchor = $ ? $.previousSibling : U.lastChild) : B = g.nodeType === 3 ? ot("") : ae("div"), B.el = g, v.component.subTree = B
                    }
                } else R & 64 ? X !== 8 ? $ = V() : $ = v.type.hydrate(g, v, b, C, P, j, e, h) : R & 128 && ($ = v.type.hydrate(g, v, b, C, Xi(o(g)), P, j, e, f))
        }
        return E != null && es(E, null, C, v), $
    }, d = (g, v, b, C, P, j) => {
        j = j || !!v.dynamicChildren;
        const {
            type: M,
            props: V,
            patchFlag: A,
            shapeFlag: E,
            dirs: R,
            transition: O
        } = v, X = M === "input" || M === "option";
        if (X || A !== -1) {
            R && Zt(v, null, b, "created");
            let $ = !1;
            if (w(g)) {
                $ = op(null, O) && b && b.vnode.props && b.vnode.props.appear;
                const B = g.content.firstChild;
                if ($) {
                    const he = B.getAttribute("class");
                    he && (B.$cls = he), O.beforeEnter(B)
                }
                y(B, g, b), v.el = g = B
            }
            if (E & 16 && !(V && (V.innerHTML || V.textContent))) {
                let B = h(g.firstChild, v, g, b, C, P, j);
                for (; B;) {
                    Qi(g, 1) || Ur();
                    const he = B;
                    B = B.nextSibling, a(he)
                }
            } else if (E & 8) {
                let B = v.children;
                B[0] === `
` && (g.tagName === "PRE" || g.tagName === "TEXTAREA") && (B = B.slice(1)), g.textContent !== B && (Qi(g, 0) || Ur(), g.textContent = v.children)
            }
            if (V) {
                if (X || !j || A & 48) {
                    const B = g.tagName.includes("-");
                    for (const he in V)(X && (he.endsWith("value") || he === "indeterminate") || Oi(he) && !Xr(he) || he[0] === "." || B) && r(g, he, null, V[he], void 0, b)
                } else if (V.onClick) r(g, "onClick", null, V.onClick, void 0, b);
                else if (A & 4 && Cr(V.style))
                    for (const B in V.style) V.style[B]
            }
            let U;
            (U = V && V.onVnodeBeforeMount) && _t(U, b, v), R && Zt(v, null, b, "beforeMount"), ((U = V && V.onVnodeMounted) || R || $) && pp(() => {
                U && _t(U, b, v), $ && O.enter(g), R && Zt(v, null, b, "mounted")
            }, C)
        }
        return g.nextSibling
    }, h = (g, v, b, C, P, j, M) => {
        M = M || !!v.dynamicChildren;
        const V = v.children,
            A = V.length;
        for (let E = 0; E < A; E++) {
            const R = M ? V[E] : V[E] = Ct(V[E]),
                O = R.type === Or;
            g ? (O && !M && E + 1 < A && Ct(V[E + 1]).type === Or && (c(s(g.data.slice(R.children.length)), b, i(g)), g.data = R.children), g = f(g, R, C, P, j, M)) : O && !R.children ? c(R.el = s(""), b) : (Qi(b, 1) || Ur(), n(null, R, b, null, C, P, Xi(b), j))
        }
        return g
    }, m = (g, v, b, C, P, j) => {
        const {
            slotScopeIds: M
        } = v;
        M && (P = P ? P.concat(M) : M);
        const V = o(g),
            A = h(i(g), v, V, b, C, P, j);
        return A && zr(A) && A.data === "]" ? i(v.anchor = A) : (Ur(), c(v.anchor = l("]"), V, A), A)
    }, p = (g, v, b, C, P, j) => {
        if (Qi(g.parentElement, 1) || Ur(), v.el = null, j) {
            const A = _(g);
            for (;;) {
                const E = i(g);
                if (E && E !== A) a(E);
                else break
            }
        }
        const M = i(g),
            V = o(g);
        return a(g), n(null, v, V, M, b, C, Xi(V), P), b && (b.vnode.el = v.el, oa(b, v.el)), M
    }, _ = (g, v = "[", b = "]") => {
        let C = 0;
        for (; g;)
            if (g = i(g), g && zr(g) && (g.data === v && C++, g.data === b)) {
                if (C === 0) return i(g);
                C--
            }
        return g
    }, y = (g, v, b) => {
        const C = v.parentNode;
        C && C.replaceChild(g, v);
        let P = b;
        for (; P;) P.vnode.el === v && (P.vnode.el = P.subTree.el = g), P = P.parent
    }, w = g => g.nodeType === 1 && g.tagName === "TEMPLATE";
    return [u, f]
}
const Pu = "data-allow-mismatch",
    h0 = {
        0: "text",
        1: "children",
        2: "class",
        3: "style",
        4: "attribute"
    };

function Qi(e, t) {
    if (t === 0 || t === 1)
        for (; e && !e.hasAttribute(Pu);) e = e.parentElement;
    const n = e && e.getAttribute(Pu);
    if (n == null) return !1;
    if (n === "") return !0; {
        const r = n.split(",");
        return t === 0 && r.includes("children") ? !0 : r.includes(h0[t])
    }
}
Zo().requestIdleCallback;
Zo().cancelIdleCallback;

function p0(e) {
    const {
        top: t,
        left: n,
        bottom: r,
        right: s
    } = e.getBoundingClientRect(), {
        innerHeight: i,
        innerWidth: o
    } = window;
    return (t > 0 && t < i || r > 0 && r < i) && (n > 0 && n < o || s > 0 && s < o)
}
const vM = e => (t, n) => {
    const r = new IntersectionObserver(s => {
        for (const i of s)
            if (i.isIntersecting) {
                r.disconnect(), t();
                break
            }
    }, e);
    return n(s => {
        if (s instanceof Element) {
            if (p0(s)) return t(), r.disconnect(), !1;
            r.observe(s)
        }
    }), () => r.disconnect()
};

function m0(e, t) {
    if (zr(e) && e.data === "[") {
        let n = 1,
            r = e.nextSibling;
        for (; r;) {
            if (r.nodeType === 1) {
                if (t(r) === !1) break
            } else if (zr(r))
                if (r.data === "]") {
                    if (--n === 0) break
                } else r.data === "[" && n++;
            r = r.nextSibling
        }
    } else t(e)
}
const Zn = e => !!e.type.__asyncLoader; /*! #__NO_SIDE_EFFECTS__ */
function g0(e) {
    se(e) && (e = {
        loader: e
    });
    const {
        loader: t,
        loadingComponent: n,
        errorComponent: r,
        delay: s = 200,
        hydrate: i,
        timeout: o,
        suspensible: a = !0,
        onError: c
    } = e;
    let l = null,
        u, f = 0;
    const d = () => (f++, l = null, h()),
        h = () => {
            let m;
            return l || (m = l = t().catch(p => {
                if (p = p instanceof Error ? p : new Error(String(p)), c) return new Promise((_, y) => {
                    c(p, () => _(d()), () => y(p), f + 1)
                });
                throw p
            }).then(p => m !== l && l ? l : (p && (p.__esModule || p[Symbol.toStringTag] === "Module") && (p = p.default), u = p, p)))
        };
    return Dt({
        name: "AsyncComponentWrapper",
        __asyncLoader: h,
        __asyncHydrate(m, p, _) {
            const y = i ? () => {
                const g = i(() => {
                    _()
                }, v => m0(m, v));
                g && (p.bum || (p.bum = [])).push(g), (p.u || (p.u = [])).push(() => !0)
            } : _;
            u ? y() : h().then(() => !p.isUnmounted && y())
        },
        get __asyncResolved() {
            return u
        },
        setup() {
            const m = ze;
            if (pl(m), u) return () => Ca(u, m);
            const p = g => {
                l = null, Ss(g, m, 13, !r)
            };
            if (a && m.suspense || hs) return h().then(g => () => Ca(g, m)).catch(g => (p(g), () => r ? ae(r, {
                error: g
            }) : null));
            const _ = de(!1),
                y = de(),
                w = de(!!s);
            return s && setTimeout(() => {
                w.value = !1
            }, s), o != null && setTimeout(() => {
                if (!_.value && !y.value) {
                    const g = new Error(`Async component timed out after ${o}ms.`);
                    p(g), y.value = g
                }
            }, o), h().then(() => {
                _.value = !0, m.parent && Mi(m.parent.vnode) && m.parent.update()
            }).catch(g => {
                p(g), y.value = g
            }), () => {
                if (_.value && u) return Ca(u, m);
                if (y.value && r) return ae(r, {
                    error: y.value
                });
                if (n && !w.value) return ae(n)
            }
        }
    })
}

function Ca(e, t) {
    const {
        ref: n,
        props: r,
        children: s,
        ce: i
    } = t.vnode, o = ae(e, r, s);
    return o.ref = n, o.ce = i, delete t.vnode.ce, o
}
const Mi = e => e.type.__isKeepAlive,
    y0 = {
        name: "KeepAlive",
        __isKeepAlive: !0,
        props: {
            include: [String, RegExp, Array],
            exclude: [String, RegExp, Array],
            max: [String, Number]
        },
        setup(e, {
            slots: t
        }) {
            const n = St(),
                r = n.ctx;
            if (!r.renderer) return () => {
                const w = t.default && t.default();
                return w && w.length === 1 ? w[0] : w
            };
            const s = new Map,
                i = new Set;
            let o = null;
            const a = n.suspense,
                {
                    renderer: {
                        p: c,
                        m: l,
                        um: u,
                        o: {
                            createElement: f
                        }
                    }
                } = r,
                d = f("div");
            r.activate = (w, g, v, b, C) => {
                const P = w.component;
                l(w, g, v, 0, a), c(P.vnode, w, g, v, P, a, b, w.slotScopeIds, C), Ze(() => {
                    P.isDeactivated = !1, P.a && Qr(P.a);
                    const j = w.props && w.props.onVnodeMounted;
                    j && _t(j, P.parent, w)
                }, a)
            }, r.deactivate = w => {
                const g = w.component;
                Ao(g.m), Ao(g.a), l(w, d, null, 1, a), Ze(() => {
                    g.da && Qr(g.da);
                    const v = w.props && w.props.onVnodeUnmounted;
                    v && _t(v, g.parent, w), g.isDeactivated = !0
                }, a)
            };

            function h(w) {
                Aa(w), u(w, n, a, !0)
            }

            function m(w) {
                s.forEach((g, v) => {
                    const b = dc(g.type);
                    b && !w(b) && p(v)
                })
            }

            function p(w) {
                const g = s.get(w);
                g && (!o || !Ft(g, o)) ? h(g) : o && Aa(o), s.delete(w), i.delete(w)
            }
            Xe(() => [e.include, e.exclude], ([w, g]) => {
                w && m(v => Vs(w, v)), g && m(v => !Vs(g, v))
            }, {
                flush: "post",
                deep: !0
            });
            let _ = null;
            const y = () => {
                _ != null && (Ro(n.subTree.type) ? Ze(() => {
                    s.set(_, Zi(n.subTree))
                }, n.subTree.suspense) : s.set(_, Zi(n.subTree)))
            };
            return Rt(y), Bh(y), ar(() => {
                s.forEach(w => {
                    const {
                        subTree: g,
                        suspense: v
                    } = n, b = Zi(g);
                    if (w.type === b.type && w.key === b.key) {
                        Aa(b);
                        const C = b.component.da;
                        C && Ze(C, v);
                        return
                    }
                    h(w)
                })
            }), () => {
                if (_ = null, !t.default) return o = null;
                const w = t.default(),
                    g = w[0];
                if (w.length > 1) return o = null, w;
                if (!Dr(g) || !(g.shapeFlag & 4) && !(g.shapeFlag & 128)) return o = null, g;
                let v = Zi(g);
                if (v.type === We) return o = null, v;
                const b = v.type,
                    C = dc(Zn(v) ? v.type.__asyncResolved || {} : b),
                    {
                        include: P,
                        exclude: j,
                        max: M
                    } = e;
                if (P && (!C || !Vs(P, C)) || j && C && Vs(j, C)) return v.shapeFlag &= -257, o = v, g;
                const V = v.key == null ? b : v.key,
                    A = s.get(V);
                return v.el && (v = sn(v), g.shapeFlag & 128 && (g.ssContent = v)), _ = V, A ? (v.el = A.el, v.component = A.component, v.transition && us(v, v.transition), v.shapeFlag |= 512, i.delete(V), i.add(V)) : (i.add(V), M && i.size > parseInt(M, 10) && p(i.values().next().value)), v.shapeFlag |= 256, o = v, Ro(g.type) ? g : v
            }
        }
    },
    v0 = y0;

function Vs(e, t) {
    return ee(e) ? e.some(n => Vs(n, t)) : Ve(e) ? e.split(",").includes(t) : hv(e) ? (e.lastIndex = 0, e.test(t)) : !1
}

function ml(e, t) {
    Lh(e, "a", t)
}

function gl(e, t) {
    Lh(e, "da", t)
}

function Lh(e, t, n = ze) {
    const r = e.__wdc || (e.__wdc = () => {
        let s = n;
        for (; s;) {
            if (s.isDeactivated) return;
            s = s.parent
        }
        return e()
    });
    if (ra(t, r, n), n) {
        let s = n.parent;
        for (; s && s.parent;) Mi(s.parent.vnode) && _0(r, t, n, s), s = s.parent
    }
}

function _0(e, t, n, r) {
    const s = ra(t, e, r, !0);
    ki(() => {
        el(r[t], s)
    }, n)
}

function Aa(e) {
    e.shapeFlag &= -257, e.shapeFlag &= -513
}

function Zi(e) {
    return e.shapeFlag & 128 ? e.ssContent : e
}

function ra(e, t, n = ze, r = !1) {
    if (n) {
        const s = n[e] || (n[e] = []),
            i = t.__weh || (t.__weh = (...o) => {
                An();
                const a = jr(n),
                    c = qt(t, n, e, o);
                return a(), Rn(), c
            });
        return r ? s.unshift(i) : s.push(i), i
    }
}
const Dn = e => (t, n = ze) => {
        (!hs || e === "sp") && ra(e, (...r) => t(...r), n)
    },
    Fh = Dn("bm"),
    Rt = Dn("m"),
    Nh = Dn("bu"),
    Bh = Dn("u"),
    ar = Dn("bum"),
    ki = Dn("um"),
    b0 = Dn("sp"),
    w0 = Dn("rtg"),
    S0 = Dn("rtc");

function Hh(e, t = ze) {
    ra("ec", e, t)
}
const Uh = "components";

function Mu(e, t) {
    return Kh(Uh, e, !0, t) || e
}
const qh = Symbol.for("v-ndc");

function Wh(e) {
    return Ve(e) ? Kh(Uh, e, !1) || e : e || qh
}

function Kh(e, t, n = !0, r = !1) {
    const s = Ge || ze;
    if (s) {
        const i = s.type; {
            const a = dc(i, !1);
            if (a && (a === t || a === At(t) || a === Qo(At(t)))) return i
        }
        const o = ku(s[e] || i[e], t) || ku(s.appContext[e], t);
        return !o && r ? i : o
    }
}

function ku(e, t) {
    return e && (e[t] || e[At(t)] || e[Qo(At(t))])
}

function vr(e, t, n, r) {
    let s;
    const i = n,
        o = ee(e);
    if (o || Ve(e)) {
        const a = o && Cr(e);
        let c = !1,
            l = !1;
        a && (c = !$t(e), l = On(e), e = na(e)), s = new Array(e.length);
        for (let u = 0, f = e.length; u < f; u++) s[u] = t(c ? l ? _o(et(e[u])) : et(e[u]) : e[u], u, void 0, i)
    } else if (typeof e == "number") {
        s = new Array(e);
        for (let a = 0; a < e; a++) s[a] = t(a + 1, a, void 0, i)
    } else if (Ee(e))
        if (e[Symbol.iterator]) s = Array.from(e, (a, c) => t(a, c, void 0, i));
        else {
            const a = Object.keys(e);
            s = new Array(a.length);
            for (let c = 0, l = a.length; c < l; c++) {
                const u = a[c];
                s[c] = t(e[u], u, c, i)
            }
        }
    else s = [];
    return s
}

function fs(e, t, n = {}, r, s) {
    if (Ge.ce || Ge.parent && Zn(Ge.parent) && Ge.parent.ce) return ne(), Ke(Me, null, [ae("slot", n, r)], 64);
    let i = e[t];
    i && i._c && (i._d = !1), ne();
    const o = i && zh(i(n)),
        a = n.key || o && o.key,
        c = Ke(Me, {
            key: (a && !Ht(a) ? a : `_${t}`) + (!o && r ? "_fb" : "")
        }, o || [], o && e._ === 1 ? 64 : -2);
    return !s && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), i && i._c && (i._d = !0), c
}

function zh(e) {
    return e.some(t => Dr(t) ? !(t.type === We || t.type === Me && !zh(t.children)) : !0) ? e : null
}
const sc = e => e ? vp(e) ? aa(e) : sc(e.parent) : null,
    Us = Ye(Object.create(null), {
        $: e => e,
        $el: e => e.vnode.el,
        $data: e => e.data,
        $props: e => e.props,
        $attrs: e => e.attrs,
        $slots: e => e.slots,
        $refs: e => e.refs,
        $parent: e => sc(e.parent),
        $root: e => sc(e.root),
        $host: e => e.ce,
        $emit: e => e.emit,
        $options: e => Yh(e),
        $forceUpdate: e => e.f || (e.f = () => {
            hl(e.update)
        }),
        $nextTick: e => e.n || (e.n = In.bind(e.proxy)),
        $watch: e => W0.bind(e)
    }),
    Ra = (e, t) => e !== ve && !e.__isScriptSetup && we(e, t),
    T0 = {
        get({
            _: e
        }, t) {
            if (t === "__v_skip") return !0;
            const {
                ctx: n,
                setupState: r,
                data: s,
                props: i,
                accessCache: o,
                type: a,
                appContext: c
            } = e;
            let l;
            if (t[0] !== "$") {
                const h = o[t];
                if (h !== void 0) switch (h) {
                    case 1:
                        return r[t];
                    case 2:
                        return s[t];
                    case 4:
                        return n[t];
                    case 3:
                        return i[t]
                } else {
                    if (Ra(r, t)) return o[t] = 1, r[t];
                    if (s !== ve && we(s, t)) return o[t] = 2, s[t];
                    if ((l = e.propsOptions[0]) && we(l, t)) return o[t] = 3, i[t];
                    if (n !== ve && we(n, t)) return o[t] = 4, n[t];
                    ic && (o[t] = 0)
                }
            }
            const u = Us[t];
            let f, d;
            if (u) return t === "$attrs" && it(e.attrs, "get", ""), u(e);
            if ((f = a.__cssModules) && (f = f[t])) return f;
            if (n !== ve && we(n, t)) return o[t] = 4, n[t];
            if (d = c.config.globalProperties, we(d, t)) return d[t]
        },
        set({
            _: e
        }, t, n) {
            const {
                data: r,
                setupState: s,
                ctx: i
            } = e;
            return Ra(s, t) ? (s[t] = n, !0) : r !== ve && we(r, t) ? (r[t] = n, !0) : we(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (i[t] = n, !0)
        },
        has({
            _: {
                data: e,
                setupState: t,
                accessCache: n,
                ctx: r,
                appContext: s,
                propsOptions: i
            }
        }, o) {
            let a;
            return !!n[o] || e !== ve && we(e, o) || Ra(t, o) || (a = i[0]) && we(a, o) || we(r, o) || we(Us, o) || we(s.config.globalProperties, o)
        },
        defineProperty(e, t, n) {
            return n.get != null ? e._.accessCache[t] = 0 : we(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n)
        }
    };

function E0() {
    return x0().attrs
}

function x0() {
    const e = St();
    return e.setupContext || (e.setupContext = bp(e))
}

function xo(e) {
    return ee(e) ? e.reduce((t, n) => (t[n] = null, t), {}) : e
}

function _M(e, t) {
    return !e || !t ? e || t : ee(e) && ee(t) ? e.concat(t) : Ye({}, xo(e), xo(t))
}

function Ts(e) {
    const t = St();
    let n = e();
    return uc(), tl(n) && (n = n.catch(r => {
        throw jr(t), r
    })), [n, () => jr(t)]
}
let ic = !0;

function C0(e) {
    const t = Yh(e),
        n = e.proxy,
        r = e.ctx;
    ic = !1, t.beforeCreate && $u(t.beforeCreate, e, "bc");
    const {
        data: s,
        computed: i,
        methods: o,
        watch: a,
        provide: c,
        inject: l,
        created: u,
        beforeMount: f,
        mounted: d,
        beforeUpdate: h,
        updated: m,
        activated: p,
        deactivated: _,
        beforeDestroy: y,
        beforeUnmount: w,
        destroyed: g,
        unmounted: v,
        render: b,
        renderTracked: C,
        renderTriggered: P,
        errorCaptured: j,
        serverPrefetch: M,
        expose: V,
        inheritAttrs: A,
        components: E,
        directives: R,
        filters: O
    } = t;
    if (l && A0(l, r, null), o)
        for (const U in o) {
            const B = o[U];
            se(B) && (r[U] = B.bind(n))
        }
    if (s) {
        const U = s.call(n, n);
        Ee(U) && (e.data = zt(U))
    }
    if (ic = !0, i)
        for (const U in i) {
            const B = i[U],
                he = se(B) ? B.bind(n, n) : se(B.get) ? B.get.bind(n, n) : Nt,
                ke = !se(B) && se(B.set) ? B.set.bind(n) : Nt,
                Te = le({
                    get: he,
                    set: ke
                });
            Object.defineProperty(r, U, {
                enumerable: !0,
                configurable: !0,
                get: () => Te.value,
                set: $e => Te.value = $e
            })
        }
    if (a)
        for (const U in a) Gh(a[U], r, n, U);
    if (c) {
        const U = se(c) ? c.call(n) : c;
        Reflect.ownKeys(U).forEach(B => {
            Rr(B, U[B])
        })
    }
    u && $u(u, e, "c");

    function $(U, B) {
        ee(B) ? B.forEach(he => U(he.bind(n))) : B && U(B.bind(n))
    }
    if ($(Fh, f), $(Rt, d), $(Nh, h), $(Bh, m), $(ml, p), $(gl, _), $(Hh, j), $(S0, C), $(w0, P), $(ar, w), $(ki, v), $(b0, M), ee(V))
        if (V.length) {
            const U = e.exposed || (e.exposed = {});
            V.forEach(B => {
                Object.defineProperty(U, B, {
                    get: () => n[B],
                    set: he => n[B] = he
                })
            })
        } else e.exposed || (e.exposed = {});
    b && e.render === Nt && (e.render = b), A != null && (e.inheritAttrs = A), E && (e.components = E), R && (e.directives = R), M && pl(e)
}

function A0(e, t, n = Nt) {
    ee(e) && (e = oc(e));
    for (const r in e) {
        const s = e[r];
        let i;
        Ee(s) ? "default" in s ? i = tt(s.from || r, s.default, !0) : i = tt(s.from || r) : i = tt(s), Be(i) ? Object.defineProperty(t, r, {
            enumerable: !0,
            configurable: !0,
            get: () => i.value,
            set: o => i.value = o
        }) : t[r] = i
    }
}

function $u(e, t, n) {
    qt(ee(e) ? e.map(r => r.bind(t.proxy)) : e.bind(t.proxy), t, n)
}

function Gh(e, t, n, r) {
    let s = r.includes(".") ? lp(n, r) : () => n[r];
    if (Ve(e)) {
        const i = t[e];
        se(i) && Xe(s, i)
    } else if (se(e)) Xe(s, e.bind(n));
    else if (Ee(e))
        if (ee(e)) e.forEach(i => Gh(i, t, n, r));
        else {
            const i = se(e.handler) ? e.handler.bind(n) : t[e.handler];
            se(i) && Xe(s, i, e)
        }
}

function Yh(e) {
    const t = e.type,
        {
            mixins: n,
            extends: r
        } = t,
        {
            mixins: s,
            optionsCache: i,
            config: {
                optionMergeStrategies: o
            }
        } = e.appContext,
        a = i.get(t);
    let c;
    return a ? c = a : !s.length && !n && !r ? c = t : (c = {}, s.length && s.forEach(l => Co(c, l, o, !0)), Co(c, t, o)), Ee(t) && i.set(t, c), c
}

function Co(e, t, n, r = !1) {
    const {
        mixins: s,
        extends: i
    } = t;
    i && Co(e, i, n, !0), s && s.forEach(o => Co(e, o, n, !0));
    for (const o in t)
        if (!(r && o === "expose")) {
            const a = R0[o] || n && n[o];
            e[o] = a ? a(e[o], t[o]) : t[o]
        }
    return e
}
const R0 = {
    data: Du,
    props: ju,
    emits: ju,
    methods: Ls,
    computed: Ls,
    beforeCreate: ut,
    created: ut,
    beforeMount: ut,
    mounted: ut,
    beforeUpdate: ut,
    updated: ut,
    beforeDestroy: ut,
    beforeUnmount: ut,
    destroyed: ut,
    unmounted: ut,
    activated: ut,
    deactivated: ut,
    errorCaptured: ut,
    serverPrefetch: ut,
    components: Ls,
    directives: Ls,
    watch: I0,
    provide: Du,
    inject: O0
};

function Du(e, t) {
    return t ? e ? function() {
        return Ye(se(e) ? e.call(this, this) : e, se(t) ? t.call(this, this) : t)
    } : t : e
}

function O0(e, t) {
    return Ls(oc(e), oc(t))
}

function oc(e) {
    if (ee(e)) {
        const t = {};
        for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
        return t
    }
    return e
}

function ut(e, t) {
    return e ? [...new Set([].concat(e, t))] : t
}

function Ls(e, t) {
    return e ? Ye(Object.create(null), e, t) : t
}

function ju(e, t) {
    return e ? ee(e) && ee(t) ? [...new Set([...e, ...t])] : Ye(Object.create(null), xo(e), xo(t ? ? {})) : t
}

function I0(e, t) {
    if (!e) return t;
    if (!t) return e;
    const n = Ye(Object.create(null), e);
    for (const r in t) n[r] = ut(e[r], t[r]);
    return n
}

function Jh() {
    return {
        app: null,
        config: {
            isNativeTag: fv,
            performance: !1,
            globalProperties: {},
            optionMergeStrategies: {},
            errorHandler: void 0,
            warnHandler: void 0,
            compilerOptions: {}
        },
        mixins: [],
        components: {},
        directives: {},
        provides: Object.create(null),
        optionsCache: new WeakMap,
        propsCache: new WeakMap,
        emitsCache: new WeakMap
    }
}
let P0 = 0;

function M0(e, t) {
    return function(r, s = null) {
        se(r) || (r = Ye({}, r)), s != null && !Ee(s) && (s = null);
        const i = Jh(),
            o = new WeakSet,
            a = [];
        let c = !1;
        const l = i.app = {
            _uid: P0++,
            _component: r,
            _props: s,
            _container: null,
            _context: i,
            _instance: null,
            version: d_,
            get config() {
                return i.config
            },
            set config(u) {},
            use(u, ...f) {
                return o.has(u) || (u && se(u.install) ? (o.add(u), u.install(l, ...f)) : se(u) && (o.add(u), u(l, ...f))), l
            },
            mixin(u) {
                return i.mixins.includes(u) || i.mixins.push(u), l
            },
            component(u, f) {
                return f ? (i.components[u] = f, l) : i.components[u]
            },
            directive(u, f) {
                return f ? (i.directives[u] = f, l) : i.directives[u]
            },
            mount(u, f, d) {
                if (!c) {
                    const h = l._ceVNode || ae(r, s);
                    return h.appContext = i, d === !0 ? d = "svg" : d === !1 && (d = void 0), f && t ? t(h, u) : e(h, u, d), c = !0, l._container = u, u.__vue_app__ = l, aa(h.component)
                }
            },
            onUnmount(u) {
                a.push(u)
            },
            unmount() {
                c && (qt(a, l._instance, 16), e(null, l._container), delete l._container.__vue_app__)
            },
            provide(u, f) {
                return i.provides[u] = f, l
            },
            runWithContext(u) {
                const f = Ar;
                Ar = l;
                try {
                    return u()
                } finally {
                    Ar = f
                }
            }
        };
        return l
    }
}
let Ar = null;

function Rr(e, t) {
    if (ze) {
        let n = ze.provides;
        const r = ze.parent && ze.parent.provides;
        r === n && (n = ze.provides = Object.create(r)), n[e] = t
    }
}

function tt(e, t, n = !1) {
    const r = ze || Ge;
    if (r || Ar) {
        let s = Ar ? Ar._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
        if (s && e in s) return s[e];
        if (arguments.length > 1) return n && se(t) ? t.call(r && r.proxy) : t
    }
}

function Es() {
    return !!(ze || Ge || Ar)
}
const Xh = {},
    Qh = () => Object.create(Xh),
    Zh = e => Object.getPrototypeOf(e) === Xh;

function k0(e, t, n, r = !1) {
    const s = {},
        i = Qh();
    e.propsDefaults = Object.create(null), ep(e, t, s, i);
    for (const o in e.propsOptions[0]) o in s || (s[o] = void 0);
    n ? e.props = r ? s : Tn(s) : e.type.props ? e.props = s : e.props = i, e.attrs = i
}

function $0(e, t, n, r) {
    const {
        props: s,
        attrs: i,
        vnode: {
            patchFlag: o
        }
    } = e, a = ge(s), [c] = e.propsOptions;
    let l = !1;
    if ((r || o > 0) && !(o & 16)) {
        if (o & 8) {
            const u = e.vnode.dynamicProps;
            for (let f = 0; f < u.length; f++) {
                let d = u[f];
                if (ia(e.emitsOptions, d)) continue;
                const h = t[d];
                if (c)
                    if (we(i, d)) h !== i[d] && (i[d] = h, l = !0);
                    else {
                        const m = At(d);
                        s[m] = ac(c, a, m, h, e, !1)
                    }
                else h !== i[d] && (i[d] = h, l = !0)
            }
        }
    } else {
        ep(e, t, s, i) && (l = !0);
        let u;
        for (const f in a)(!t || !we(t, f) && ((u = or(f)) === f || !we(t, u))) && (c ? n && (n[f] !== void 0 || n[u] !== void 0) && (s[f] = ac(c, a, f, void 0, e, !0)) : delete s[f]);
        if (i !== a)
            for (const f in i)(!t || !we(t, f)) && (delete i[f], l = !0)
    }
    l && wn(e.attrs, "set", "")
}

function ep(e, t, n, r) {
    const [s, i] = e.propsOptions;
    let o = !1,
        a;
    if (t)
        for (let c in t) {
            if (Xr(c)) continue;
            const l = t[c];
            let u;
            s && we(s, u = At(c)) ? !i || !i.includes(u) ? n[u] = l : (a || (a = {}))[u] = l : ia(e.emitsOptions, c) || (!(c in r) || l !== r[c]) && (r[c] = l, o = !0)
        }
    if (i) {
        const c = ge(n),
            l = a || ve;
        for (let u = 0; u < i.length; u++) {
            const f = i[u];
            n[f] = ac(s, c, f, l[f], e, !we(l, f))
        }
    }
    return o
}

function ac(e, t, n, r, s, i) {
    const o = e[n];
    if (o != null) {
        const a = we(o, "default");
        if (a && r === void 0) {
            const c = o.default;
            if (o.type !== Function && !o.skipFactory && se(c)) {
                const {
                    propsDefaults: l
                } = s;
                if (n in l) r = l[n];
                else {
                    const u = jr(s);
                    r = l[n] = c.call(null, t), u()
                }
            } else r = c;
            s.ce && s.ce._setProp(n, r)
        }
        o[0] && (i && !a ? r = !1 : o[1] && (r === "" || r === or(n)) && (r = !0))
    }
    return r
}
const D0 = new WeakMap;

function tp(e, t, n = !1) {
    const r = n ? D0 : t.propsCache,
        s = r.get(e);
    if (s) return s;
    const i = e.props,
        o = {},
        a = [];
    let c = !1;
    if (!se(e)) {
        const u = f => {
            c = !0;
            const [d, h] = tp(f, t, !0);
            Ye(o, d), h && a.push(...h)
        };
        !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u)
    }
    if (!i && !c) return Ee(e) && r.set(e, Yr), Yr;
    if (ee(i))
        for (let u = 0; u < i.length; u++) {
            const f = At(i[u]);
            Vu(f) && (o[f] = ve)
        } else if (i)
            for (const u in i) {
                const f = At(u);
                if (Vu(f)) {
                    const d = i[u],
                        h = o[f] = ee(d) || se(d) ? {
                            type: d
                        } : Ye({}, d),
                        m = h.type;
                    let p = !1,
                        _ = !0;
                    if (ee(m))
                        for (let y = 0; y < m.length; ++y) {
                            const w = m[y],
                                g = se(w) && w.name;
                            if (g === "Boolean") {
                                p = !0;
                                break
                            } else g === "String" && (_ = !1)
                        } else p = se(m) && m.name === "Boolean";
                    h[0] = p, h[1] = _, (p || we(h, "default")) && a.push(f)
                }
            }
    const l = [o, a];
    return Ee(e) && r.set(e, l), l
}

function Vu(e) {
    return e[0] !== "$" && !Xr(e)
}
const yl = e => e[0] === "_" || e === "$stable",
    vl = e => ee(e) ? e.map(Ct) : [Ct(e)],
    j0 = (e, t, n) => {
        if (t._n) return t;
        const r = Fe((...s) => vl(t(...s)), n);
        return r._c = !1, r
    },
    np = (e, t, n) => {
        const r = e._ctx;
        for (const s in e) {
            if (yl(s)) continue;
            const i = e[s];
            if (se(i)) t[s] = j0(s, i, r);
            else if (i != null) {
                const o = vl(i);
                t[s] = () => o
            }
        }
    },
    rp = (e, t) => {
        const n = vl(t);
        e.slots.default = () => n
    },
    sp = (e, t, n) => {
        for (const r in t)(n || !yl(r)) && (e[r] = t[r])
    },
    V0 = (e, t, n) => {
        const r = e.slots = Qh();
        if (e.vnode.shapeFlag & 32) {
            const s = t.__;
            s && Qa(r, "__", s, !0);
            const i = t._;
            i ? (sp(r, t, n), n && Qa(r, "_", i, !0)) : np(t, r)
        } else t && rp(e, t)
    },
    L0 = (e, t, n) => {
        const {
            vnode: r,
            slots: s
        } = e;
        let i = !0,
            o = ve;
        if (r.shapeFlag & 32) {
            const a = t._;
            a ? n && a === 1 ? i = !1 : sp(s, t, n) : (i = !t.$stable, np(t, s)), o = t
        } else t && (rp(e, t), o = {
            default: 1
        });
        if (i)
            for (const a in s) !yl(a) && o[a] == null && delete s[a]
    },
    Ze = pp;

function F0(e) {
    return ip(e)
}

function N0(e) {
    return ip(e, d0)
}

function ip(e, t) {
    const n = Zo();
    n.__VUE__ = !0;
    const {
        insert: r,
        remove: s,
        patchProp: i,
        createElement: o,
        createText: a,
        createComment: c,
        setText: l,
        setElementText: u,
        parentNode: f,
        nextSibling: d,
        setScopeId: h = Nt,
        insertStaticContent: m
    } = e, p = (S, T, I, L = null, D = null, F = null, G = void 0, W = null, q = !!T.dynamicChildren) => {
        if (S === T) return;
        S && !Ft(S, T) && (L = k(S), $e(S, D, F, !0), S = null), T.patchFlag === -2 && (q = !1, T.dynamicChildren = null);
        const {
            type: N,
            ref: te,
            shapeFlag: Y
        } = T;
        switch (N) {
            case Or:
                _(S, T, I, L);
                break;
            case We:
                y(S, T, I, L);
                break;
            case qs:
                S == null && w(T, I, L, G);
                break;
            case Me:
                E(S, T, I, L, D, F, G, W, q);
                break;
            default:
                Y & 1 ? b(S, T, I, L, D, F, G, W, q) : Y & 6 ? R(S, T, I, L, D, F, G, W, q) : (Y & 64 || Y & 128) && N.process(S, T, I, L, D, F, G, W, q, Q)
        }
        te != null && D ? es(te, S && S.ref, F, T || S, !T) : te == null && S && S.ref != null && es(S.ref, null, F, S, !0)
    }, _ = (S, T, I, L) => {
        if (S == null) r(T.el = a(T.children), I, L);
        else {
            const D = T.el = S.el;
            T.children !== S.children && l(D, T.children)
        }
    }, y = (S, T, I, L) => {
        S == null ? r(T.el = c(T.children || ""), I, L) : T.el = S.el
    }, w = (S, T, I, L) => {
        [S.el, S.anchor] = m(S.children, T, I, L, S.el, S.anchor)
    }, g = ({
        el: S,
        anchor: T
    }, I, L) => {
        let D;
        for (; S && S !== T;) D = d(S), r(S, I, L), S = D;
        r(T, I, L)
    }, v = ({
        el: S,
        anchor: T
    }) => {
        let I;
        for (; S && S !== T;) I = d(S), s(S), S = I;
        s(T)
    }, b = (S, T, I, L, D, F, G, W, q) => {
        T.type === "svg" ? G = "svg" : T.type === "math" && (G = "mathml"), S == null ? C(T, I, L, D, F, G, W, q) : M(S, T, D, F, G, W, q)
    }, C = (S, T, I, L, D, F, G, W) => {
        let q, N;
        const {
            props: te,
            shapeFlag: Y,
            transition: Z,
            dirs: oe
        } = S;
        if (q = S.el = o(S.type, F, te && te.is, te), Y & 8 ? u(q, S.children) : Y & 16 && j(S.children, q, null, L, D, Oa(S, F), G, W), oe && Zt(S, null, L, "created"), P(q, S, S.scopeId, G, L), te) {
            for (const Oe in te) Oe !== "value" && !Xr(Oe) && i(q, Oe, null, te[Oe], F, L);
            "value" in te && i(q, "value", null, te.value, F), (N = te.onVnodeBeforeMount) && _t(N, L, S)
        }
        oe && Zt(S, null, L, "beforeMount");
        const me = op(D, Z);
        me && Z.beforeEnter(q), r(q, T, I), ((N = te && te.onVnodeMounted) || me || oe) && Ze(() => {
            N && _t(N, L, S), me && Z.enter(q), oe && Zt(S, null, L, "mounted")
        }, D)
    }, P = (S, T, I, L, D) => {
        if (I && h(S, I), L)
            for (let F = 0; F < L.length; F++) h(S, L[F]);
        if (D) {
            let F = D.subTree;
            if (T === F || Ro(F.type) && (F.ssContent === T || F.ssFallback === T)) {
                const G = D.vnode;
                P(S, G, G.scopeId, G.slotScopeIds, D.parent)
            }
        }
    }, j = (S, T, I, L, D, F, G, W, q = 0) => {
        for (let N = q; N < S.length; N++) {
            const te = S[N] = W ? Un(S[N]) : Ct(S[N]);
            p(null, te, T, I, L, D, F, G, W)
        }
    }, M = (S, T, I, L, D, F, G) => {
        const W = T.el = S.el;
        let {
            patchFlag: q,
            dynamicChildren: N,
            dirs: te
        } = T;
        q |= S.patchFlag & 16;
        const Y = S.props || ve,
            Z = T.props || ve;
        let oe;
        if (I && lr(I, !1), (oe = Z.onVnodeBeforeUpdate) && _t(oe, I, T, S), te && Zt(T, S, I, "beforeUpdate"), I && lr(I, !0), (Y.innerHTML && Z.innerHTML == null || Y.textContent && Z.textContent == null) && u(W, ""), N ? V(S.dynamicChildren, N, W, I, L, Oa(T, D), F) : G || B(S, T, W, null, I, L, Oa(T, D), F, !1), q > 0) {
            if (q & 16) A(W, Y, Z, I, D);
            else if (q & 2 && Y.class !== Z.class && i(W, "class", null, Z.class, D), q & 4 && i(W, "style", Y.style, Z.style, D), q & 8) {
                const me = T.dynamicProps;
                for (let Oe = 0; Oe < me.length; Oe++) {
                    const Se = me[Oe],
                        pt = Y[Se],
                        rt = Z[Se];
                    (rt !== pt || Se === "value") && i(W, Se, pt, rt, D, I)
                }
            }
            q & 1 && S.children !== T.children && u(W, T.children)
        } else !G && N == null && A(W, Y, Z, I, D);
        ((oe = Z.onVnodeUpdated) || te) && Ze(() => {
            oe && _t(oe, I, T, S), te && Zt(T, S, I, "updated")
        }, L)
    }, V = (S, T, I, L, D, F, G) => {
        for (let W = 0; W < T.length; W++) {
            const q = S[W],
                N = T[W],
                te = q.el && (q.type === Me || !Ft(q, N) || q.shapeFlag & 198) ? f(q.el) : I;
            p(q, N, te, null, L, D, F, G, !0)
        }
    }, A = (S, T, I, L, D) => {
        if (T !== I) {
            if (T !== ve)
                for (const F in T) !Xr(F) && !(F in I) && i(S, F, T[F], null, D, L);
            for (const F in I) {
                if (Xr(F)) continue;
                const G = I[F],
                    W = T[F];
                G !== W && F !== "value" && i(S, F, W, G, D, L)
            }
            "value" in I && i(S, "value", T.value, I.value, D)
        }
    }, E = (S, T, I, L, D, F, G, W, q) => {
        const N = T.el = S ? S.el : a(""),
            te = T.anchor = S ? S.anchor : a("");
        let {
            patchFlag: Y,
            dynamicChildren: Z,
            slotScopeIds: oe
        } = T;
        oe && (W = W ? W.concat(oe) : oe), S == null ? (r(N, I, L), r(te, I, L), j(T.children || [], I, te, D, F, G, W, q)) : Y > 0 && Y & 64 && Z && S.dynamicChildren ? (V(S.dynamicChildren, Z, I, D, F, G, W), (T.key != null || D && T === D.subTree) && ap(S, T, !0)) : B(S, T, I, te, D, F, G, W, q)
    }, R = (S, T, I, L, D, F, G, W, q) => {
        T.slotScopeIds = W, S == null ? T.shapeFlag & 512 ? D.ctx.activate(T, I, L, G, q) : O(T, I, L, D, F, G, q) : X(S, T, q)
    }, O = (S, T, I, L, D, F, G) => {
        const W = S.component = a_(S, L, D);
        if (Mi(S) && (W.ctx.renderer = Q), c_(W, !1, G), W.asyncDep) {
            if (D && D.registerDep(W, $, G), !S.el) {
                const q = W.subTree = ae(We);
                y(null, q, T, I)
            }
        } else $(W, S, T, I, D, F, G)
    }, X = (S, T, I) => {
        const L = T.component = S.component;
        if (J0(S, T, I))
            if (L.asyncDep && !L.asyncResolved) {
                U(L, T, I);
                return
            } else L.next = T, L.update();
        else T.el = S.el, L.vnode = T
    }, $ = (S, T, I, L, D, F, G) => {
        const W = () => {
            if (S.isMounted) {
                let {
                    next: Y,
                    bu: Z,
                    u: oe,
                    parent: me,
                    vnode: Oe
                } = S; {
                    const Et = cp(S);
                    if (Et) {
                        Y && (Y.el = Oe.el, U(S, Y, G)), Et.asyncDep.then(() => {
                            S.isUnmounted || W()
                        });
                        return
                    }
                }
                let Se = Y,
                    pt;
                lr(S, !1), Y ? (Y.el = Oe.el, U(S, Y, G)) : Y = Oe, Z && Qr(Z), (pt = Y.props && Y.props.onVnodeBeforeUpdate) && _t(pt, me, Y, Oe), lr(S, !0);
                const rt = Ia(S),
                    Lt = S.subTree;
                S.subTree = rt, p(Lt, rt, f(Lt.el), k(Lt), S, D, F), Y.el = rt.el, Se === null && oa(S, rt.el), oe && Ze(oe, D), (pt = Y.props && Y.props.onVnodeUpdated) && Ze(() => _t(pt, me, Y, Oe), D)
            } else {
                let Y;
                const {
                    el: Z,
                    props: oe
                } = T, {
                    bm: me,
                    m: Oe,
                    parent: Se,
                    root: pt,
                    type: rt
                } = S, Lt = Zn(T);
                if (lr(S, !1), me && Qr(me), !Lt && (Y = oe && oe.onVnodeBeforeMount) && _t(Y, Se, T), lr(S, !0), Z && De) {
                    const Et = () => {
                        S.subTree = Ia(S), De(Z, S.subTree, S, D, null)
                    };
                    Lt && rt.__asyncHydrate ? rt.__asyncHydrate(Z, S, Et) : Et()
                } else {
                    pt.ce && pt.ce._def.shadowRoot !== !1 && pt.ce._injectChildStyle(rt);
                    const Et = S.subTree = Ia(S);
                    p(null, Et, I, L, S, D, F), T.el = Et.el
                }
                if (Oe && Ze(Oe, D), !Lt && (Y = oe && oe.onVnodeMounted)) {
                    const Et = T;
                    Ze(() => _t(Y, Se, Et), D)
                }(T.shapeFlag & 256 || Se && Zn(Se.vnode) && Se.vnode.shapeFlag & 256) && S.a && Ze(S.a, D), S.isMounted = !0, T = I = L = null
            }
        };
        S.scope.on();
        const q = S.effect = new dh(W);
        S.scope.off();
        const N = S.update = q.run.bind(q),
            te = S.job = q.runIfDirty.bind(q);
        te.i = S, te.id = S.uid, q.scheduler = () => hl(te), lr(S, !0), N()
    }, U = (S, T, I) => {
        T.component = S;
        const L = S.vnode.props;
        S.vnode = T, S.next = null, $0(S, T.props, L, I), L0(S, T.children, I), An(), Ru(S), Rn()
    }, B = (S, T, I, L, D, F, G, W, q = !1) => {
        const N = S && S.children,
            te = S ? S.shapeFlag : 0,
            Y = T.children,
            {
                patchFlag: Z,
                shapeFlag: oe
            } = T;
        if (Z > 0) {
            if (Z & 128) {
                ke(N, Y, I, L, D, F, G, W, q);
                return
            } else if (Z & 256) {
                he(N, Y, I, L, D, F, G, W, q);
                return
            }
        }
        oe & 8 ? (te & 16 && Ce(N, D, F), Y !== N && u(I, Y)) : te & 16 ? oe & 16 ? ke(N, Y, I, L, D, F, G, W, q) : Ce(N, D, F, !0) : (te & 8 && u(I, ""), oe & 16 && j(Y, I, L, D, F, G, W, q))
    }, he = (S, T, I, L, D, F, G, W, q) => {
        S = S || Yr, T = T || Yr;
        const N = S.length,
            te = T.length,
            Y = Math.min(N, te);
        let Z;
        for (Z = 0; Z < Y; Z++) {
            const oe = T[Z] = q ? Un(T[Z]) : Ct(T[Z]);
            p(S[Z], oe, I, null, D, F, G, W, q)
        }
        N > te ? Ce(S, D, F, !0, !1, Y) : j(T, I, L, D, F, G, W, q, Y)
    }, ke = (S, T, I, L, D, F, G, W, q) => {
        let N = 0;
        const te = T.length;
        let Y = S.length - 1,
            Z = te - 1;
        for (; N <= Y && N <= Z;) {
            const oe = S[N],
                me = T[N] = q ? Un(T[N]) : Ct(T[N]);
            if (Ft(oe, me)) p(oe, me, I, null, D, F, G, W, q);
            else break;
            N++
        }
        for (; N <= Y && N <= Z;) {
            const oe = S[Y],
                me = T[Z] = q ? Un(T[Z]) : Ct(T[Z]);
            if (Ft(oe, me)) p(oe, me, I, null, D, F, G, W, q);
            else break;
            Y--, Z--
        }
        if (N > Y) {
            if (N <= Z) {
                const oe = Z + 1,
                    me = oe < te ? T[oe].el : L;
                for (; N <= Z;) p(null, T[N] = q ? Un(T[N]) : Ct(T[N]), I, me, D, F, G, W, q), N++
            }
        } else if (N > Z)
            for (; N <= Y;) $e(S[N], D, F, !0), N++;
        else {
            const oe = N,
                me = N,
                Oe = new Map;
            for (N = me; N <= Z; N++) {
                const xt = T[N] = q ? Un(T[N]) : Ct(T[N]);
                xt.key != null && Oe.set(xt.key, N)
            }
            let Se, pt = 0;
            const rt = Z - me + 1;
            let Lt = !1,
                Et = 0;
            const Ms = new Array(rt);
            for (N = 0; N < rt; N++) Ms[N] = 0;
            for (N = oe; N <= Y; N++) {
                const xt = S[N];
                if (pt >= rt) {
                    $e(xt, D, F, !0);
                    continue
                }
                let Yt;
                if (xt.key != null) Yt = Oe.get(xt.key);
                else
                    for (Se = me; Se <= Z; Se++)
                        if (Ms[Se - me] === 0 && Ft(xt, T[Se])) {
                            Yt = Se;
                            break
                        }
                Yt === void 0 ? $e(xt, D, F, !0) : (Ms[Yt - me] = N + 1, Yt >= Et ? Et = Yt : Lt = !0, p(xt, T[Yt], I, null, D, F, G, W, q), pt++)
            }
            const bu = Lt ? B0(Ms) : Yr;
            for (Se = bu.length - 1, N = rt - 1; N >= 0; N--) {
                const xt = me + N,
                    Yt = T[xt],
                    wu = xt + 1 < te ? T[xt + 1].el : L;
                Ms[N] === 0 ? p(null, Yt, I, wu, D, F, G, W, q) : Lt && (Se < 0 || N !== bu[Se] ? Te(Yt, I, wu, 2) : Se--)
            }
        }
    }, Te = (S, T, I, L, D = null) => {
        const {
            el: F,
            type: G,
            transition: W,
            children: q,
            shapeFlag: N
        } = S;
        if (N & 6) {
            Te(S.component.subTree, T, I, L);
            return
        }
        if (N & 128) {
            S.suspense.move(T, I, L);
            return
        }
        if (N & 64) {
            G.move(S, T, I, Q);
            return
        }
        if (G === Me) {
            r(F, T, I);
            for (let Y = 0; Y < q.length; Y++) Te(q[Y], T, I, L);
            r(S.anchor, T, I);
            return
        }
        if (G === qs) {
            g(S, T, I);
            return
        }
        if (L !== 2 && N & 1 && W)
            if (L === 0) W.beforeEnter(F), r(F, T, I), Ze(() => W.enter(F), D);
            else {
                const {
                    leave: Y,
                    delayLeave: Z,
                    afterLeave: oe
                } = W, me = () => {
                    S.ctx.isUnmounted ? s(F) : r(F, T, I)
                }, Oe = () => {
                    Y(F, () => {
                        me(), oe && oe()
                    })
                };
                Z ? Z(F, me, Oe) : Oe()
            }
        else r(F, T, I)
    }, $e = (S, T, I, L = !1, D = !1) => {
        const {
            type: F,
            props: G,
            ref: W,
            children: q,
            dynamicChildren: N,
            shapeFlag: te,
            patchFlag: Y,
            dirs: Z,
            cacheIndex: oe
        } = S;
        if (Y === -2 && (D = !1), W != null && (An(), es(W, null, I, S, !0), Rn()), oe != null && (T.renderCache[oe] = void 0), te & 256) {
            T.ctx.deactivate(S);
            return
        }
        const me = te & 1 && Z,
            Oe = !Zn(S);
        let Se;
        if (Oe && (Se = G && G.onVnodeBeforeUnmount) && _t(Se, T, S), te & 6) nt(S.component, I, L);
        else {
            if (te & 128) {
                S.suspense.unmount(I, L);
                return
            }
            me && Zt(S, null, T, "beforeUnmount"), te & 64 ? S.type.remove(S, T, I, Q, L) : N && !N.hasOnce && (F !== Me || Y > 0 && Y & 64) ? Ce(N, T, I, !1, !0) : (F === Me && Y & 384 || !D && te & 16) && Ce(q, T, I), L && Qe(S)
        }(Oe && (Se = G && G.onVnodeUnmounted) || me) && Ze(() => {
            Se && _t(Se, T, S), me && Zt(S, null, T, "unmounted")
        }, I)
    }, Qe = S => {
        const {
            type: T,
            el: I,
            anchor: L,
            transition: D
        } = S;
        if (T === Me) {
            Ue(I, L);
            return
        }
        if (T === qs) {
            v(S);
            return
        }
        const F = () => {
            s(I), D && !D.persisted && D.afterLeave && D.afterLeave()
        };
        if (S.shapeFlag & 1 && D && !D.persisted) {
            const {
                leave: G,
                delayLeave: W
            } = D, q = () => G(I, F);
            W ? W(S.el, F, q) : q()
        } else F()
    }, Ue = (S, T) => {
        let I;
        for (; S !== T;) I = d(S), s(S), S = I;
        s(T)
    }, nt = (S, T, I) => {
        const {
            bum: L,
            scope: D,
            job: F,
            subTree: G,
            um: W,
            m: q,
            a: N,
            parent: te,
            slots: {
                __: Y
            }
        } = S;
        Ao(q), Ao(N), L && Qr(L), te && ee(Y) && Y.forEach(Z => {
            te.renderCache[Z] = void 0
        }), D.stop(), F && (F.flags |= 8, $e(G, S, T, I)), W && Ze(W, T), Ze(() => {
            S.isUnmounted = !0
        }, T), T && T.pendingBranch && !T.isUnmounted && S.asyncDep && !S.asyncResolved && S.suspenseId === T.pendingId && (T.deps--, T.deps === 0 && T.resolve())
    }, Ce = (S, T, I, L = !1, D = !1, F = 0) => {
        for (let G = F; G < S.length; G++) $e(S[G], T, I, L, D)
    }, k = S => {
        if (S.shapeFlag & 6) return k(S.component.subTree);
        if (S.shapeFlag & 128) return S.suspense.next();
        const T = d(S.anchor || S.el),
            I = T && T[o0];
        return I ? d(I) : T
    };
    let z = !1;
    const H = (S, T, I) => {
            S == null ? T._vnode && $e(T._vnode, null, null, !0) : p(T._vnode || null, S, T, null, null, null, I), T._vnode = S, z || (z = !0, Ru(), To(), z = !1)
        },
        Q = {
            p,
            um: $e,
            m: Te,
            r: Qe,
            mt: O,
            mc: j,
            pc: B,
            pbc: V,
            n: k,
            o: e
        };
    let _e, De;
    return t && ([_e, De] = t(Q)), {
        render: H,
        hydrate: _e,
        createApp: M0(H, _e)
    }
}

function Oa({
    type: e,
    props: t
}, n) {
    return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n
}

function lr({
    effect: e,
    job: t
}, n) {
    n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5)
}

function op(e, t) {
    return (!e || e && !e.pendingBranch) && t && !t.persisted
}

function ap(e, t, n = !1) {
    const r = e.children,
        s = t.children;
    if (ee(r) && ee(s))
        for (let i = 0; i < r.length; i++) {
            const o = r[i];
            let a = s[i];
            a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = s[i] = Un(s[i]), a.el = o.el), !n && a.patchFlag !== -2 && ap(o, a)), a.type === Or && (a.el = o.el), a.type === We && !a.el && (a.el = o.el)
        }
}

function B0(e) {
    const t = e.slice(),
        n = [0];
    let r, s, i, o, a;
    const c = e.length;
    for (r = 0; r < c; r++) {
        const l = e[r];
        if (l !== 0) {
            if (s = n[n.length - 1], e[s] < l) {
                t[r] = s, n.push(r);
                continue
            }
            for (i = 0, o = n.length - 1; i < o;) a = i + o >> 1, e[n[a]] < l ? i = a + 1 : o = a;
            l < e[n[i]] && (i > 0 && (t[r] = n[i - 1]), n[i] = r)
        }
    }
    for (i = n.length, o = n[i - 1]; i-- > 0;) n[i] = o, o = t[o];
    return n
}

function cp(e) {
    const t = e.subTree.component;
    if (t) return t.asyncDep && !t.asyncResolved ? t : cp(t)
}

function Ao(e) {
    if (e)
        for (let t = 0; t < e.length; t++) e[t].flags |= 8
}
const H0 = Symbol.for("v-scx"),
    U0 = () => tt(H0);

function $i(e, t) {
    return sa(e, null, t)
}

function q0(e, t) {
    return sa(e, null, {
        flush: "sync"
    })
}

function Xe(e, t, n) {
    return sa(e, t, n)
}

function sa(e, t, n = ve) {
    const {
        immediate: r,
        deep: s,
        flush: i,
        once: o
    } = n, a = Ye({}, n), c = t && r || !t && i !== "post";
    let l;
    if (hs) {
        if (i === "sync") {
            const h = U0();
            l = h.__watcherHandles || (h.__watcherHandles = [])
        } else if (!c) {
            const h = () => {};
            return h.stop = Nt, h.resume = Nt, h.pause = Nt, h
        }
    }
    const u = ze;
    a.call = (h, m, p) => qt(h, u, m, p);
    let f = !1;
    i === "post" ? a.scheduler = h => {
        Ze(h, u && u.suspense)
    } : i !== "sync" && (f = !0, a.scheduler = (h, m) => {
        m ? h() : hl(h)
    }), a.augmentJob = h => {
        t && (h.flags |= 4), f && (h.flags |= 2, u && (h.id = u.uid, h.i = u))
    };
    const d = n0(e, t, a);
    return hs && (l ? l.push(d) : c && d()), d
}

function W0(e, t, n) {
    const r = this.proxy,
        s = Ve(e) ? e.includes(".") ? lp(r, e) : () => r[e] : e.bind(r, r);
    let i;
    se(t) ? i = t : (i = t.handler, n = t);
    const o = jr(this),
        a = sa(s, i.bind(r), n);
    return o(), a
}

function lp(e, t) {
    const n = t.split(".");
    return () => {
        let r = e;
        for (let s = 0; s < n.length && r; s++) r = r[n[s]];
        return r
    }
}

function bM(e, t, n = ve) {
    const r = St(),
        s = At(t),
        i = or(t),
        o = up(e, s),
        a = Yv((c, l) => {
            let u, f = ve,
                d;
            return q0(() => {
                const h = e[s];
                bt(u, h) && (u = h, l())
            }), {
                get() {
                    return c(), n.get ? n.get(u) : u
                },
                set(h) {
                    const m = n.set ? n.set(h) : h;
                    if (!bt(m, u) && !(f !== ve && bt(h, f))) return;
                    const p = r.vnode.props;
                    p && (t in p || s in p || i in p) && (`onUpdate:${t}` in p || `onUpdate:${s}` in p || `onUpdate:${i}` in p) || (u = h, l()), r.emit(`update:${t}`, m), bt(h, m) && bt(h, f) && !bt(m, d) && l(), f = h, d = m
                }
            }
        });
    return a[Symbol.iterator] = () => {
        let c = 0;
        return {
            next() {
                return c < 2 ? {
                    value: c++ ? o || ve : a,
                    done: !1
                } : {
                    done: !0
                }
            }
        }
    }, a
}
const up = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${At(t)}Modifiers`] || e[`${or(t)}Modifiers`];

function K0(e, t, ...n) {
    if (e.isUnmounted) return;
    const r = e.vnode.props || ve;
    let s = n;
    const i = t.startsWith("update:"),
        o = i && up(r, t.slice(7));
    o && (o.trim && (s = n.map(u => Ve(u) ? u.trim() : u)), o.number && (s = n.map(Za)));
    let a, c = r[a = ba(t)] || r[a = ba(At(t))];
    !c && i && (c = r[a = ba(or(t))]), c && qt(c, e, 6, s);
    const l = r[a + "Once"];
    if (l) {
        if (!e.emitted) e.emitted = {};
        else if (e.emitted[a]) return;
        e.emitted[a] = !0, qt(l, e, 6, s)
    }
}

function fp(e, t, n = !1) {
    const r = t.emitsCache,
        s = r.get(e);
    if (s !== void 0) return s;
    const i = e.emits;
    let o = {},
        a = !1;
    if (!se(e)) {
        const c = l => {
            const u = fp(l, t, !0);
            u && (a = !0, Ye(o, u))
        };
        !n && t.mixins.length && t.mixins.forEach(c), e.extends && c(e.extends), e.mixins && e.mixins.forEach(c)
    }
    return !i && !a ? (Ee(e) && r.set(e, null), null) : (ee(i) ? i.forEach(c => o[c] = null) : Ye(o, i), Ee(e) && r.set(e, o), o)
}

function ia(e, t) {
    return !e || !Oi(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), we(e, t[0].toLowerCase() + t.slice(1)) || we(e, or(t)) || we(e, t))
}

function Ia(e) {
    const {
        type: t,
        vnode: n,
        proxy: r,
        withProxy: s,
        propsOptions: [i],
        slots: o,
        attrs: a,
        emit: c,
        render: l,
        renderCache: u,
        props: f,
        data: d,
        setupState: h,
        ctx: m,
        inheritAttrs: p
    } = e, _ = Eo(e);
    let y, w;
    try {
        if (n.shapeFlag & 4) {
            const v = s || r,
                b = v;
            y = Ct(l.call(b, v, u, f, h, d, m)), w = a
        } else {
            const v = t;
            y = Ct(v.length > 1 ? v(f, {
                attrs: a,
                slots: o,
                emit: c
            }) : v(f, null)), w = t.props ? a : G0(a)
        }
    } catch (v) {
        Ws.length = 0, Ss(v, e, 1), y = ae(We)
    }
    let g = y;
    if (w && p !== !1) {
        const v = Object.keys(w),
            {
                shapeFlag: b
            } = g;
        v.length && b & 7 && (i && v.some(Zc) && (w = Y0(w, i)), g = sn(g, w, !1, !0))
    }
    return n.dirs && (g = sn(g, null, !1, !0), g.dirs = g.dirs ? g.dirs.concat(n.dirs) : n.dirs), n.transition && us(g, n.transition), y = g, Eo(_), y
}

function z0(e, t = !0) {
    let n;
    for (let r = 0; r < e.length; r++) {
        const s = e[r];
        if (Dr(s)) {
            if (s.type !== We || s.children === "v-if") {
                if (n) return;
                n = s
            }
        } else return
    }
    return n
}
const G0 = e => {
        let t;
        for (const n in e)(n === "class" || n === "style" || Oi(n)) && ((t || (t = {}))[n] = e[n]);
        return t
    },
    Y0 = (e, t) => {
        const n = {};
        for (const r in e)(!Zc(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
        return n
    };

function J0(e, t, n) {
    const {
        props: r,
        children: s,
        component: i
    } = e, {
        props: o,
        children: a,
        patchFlag: c
    } = t, l = i.emitsOptions;
    if (t.dirs || t.transition) return !0;
    if (n && c >= 0) {
        if (c & 1024) return !0;
        if (c & 16) return r ? Lu(r, o, l) : !!o;
        if (c & 8) {
            const u = t.dynamicProps;
            for (let f = 0; f < u.length; f++) {
                const d = u[f];
                if (o[d] !== r[d] && !ia(l, d)) return !0
            }
        }
    } else return (s || a) && (!a || !a.$stable) ? !0 : r === o ? !1 : r ? o ? Lu(r, o, l) : !0 : !!o;
    return !1
}

function Lu(e, t, n) {
    const r = Object.keys(t);
    if (r.length !== Object.keys(e).length) return !0;
    for (let s = 0; s < r.length; s++) {
        const i = r[s];
        if (t[i] !== e[i] && !ia(n, i)) return !0
    }
    return !1
}

function oa({
    vnode: e,
    parent: t
}, n) {
    for (; t;) {
        const r = t.subTree;
        if (r.suspense && r.suspense.activeBranch === e && (r.el = e.el), r === e)(e = t.vnode).el = n, t = t.parent;
        else break
    }
}
const Ro = e => e.__isSuspense;
let cc = 0;
const X0 = {
        name: "Suspense",
        __isSuspense: !0,
        process(e, t, n, r, s, i, o, a, c, l) {
            if (e == null) Q0(t, n, r, s, i, o, a, c, l);
            else {
                if (i && i.deps > 0 && !e.suspense.isInFallback) {
                    t.suspense = e.suspense, t.suspense.vnode = t, t.el = e.el;
                    return
                }
                Z0(e, t, n, r, s, o, a, c, l)
            }
        },
        hydrate: e_,
        normalize: t_
    },
    dp = X0;

function si(e, t) {
    const n = e.props && e.props[t];
    se(n) && n()
}

function Q0(e, t, n, r, s, i, o, a, c) {
    const {
        p: l,
        o: {
            createElement: u
        }
    } = c, f = u("div"), d = e.suspense = hp(e, s, r, t, f, n, i, o, a, c);
    l(null, d.pendingBranch = e.ssContent, f, null, r, d, i, o), d.deps > 0 ? (si(e, "onPending"), si(e, "onFallback"), l(null, e.ssFallback, t, n, r, null, i, o), ts(d, e.ssFallback)) : d.resolve(!1, !0)
}

function Z0(e, t, n, r, s, i, o, a, {
    p: c,
    um: l,
    o: {
        createElement: u
    }
}) {
    const f = t.suspense = e.suspense;
    f.vnode = t, t.el = e.el;
    const d = t.ssContent,
        h = t.ssFallback,
        {
            activeBranch: m,
            pendingBranch: p,
            isInFallback: _,
            isHydrating: y
        } = f;
    if (p) f.pendingBranch = d, Ft(d, p) ? (c(p, d, f.hiddenContainer, null, s, f, i, o, a), f.deps <= 0 ? f.resolve() : _ && (y || (c(m, h, n, r, s, null, i, o, a), ts(f, h)))) : (f.pendingId = cc++, y ? (f.isHydrating = !1, f.activeBranch = p) : l(p, s, f), f.deps = 0, f.effects.length = 0, f.hiddenContainer = u("div"), _ ? (c(null, d, f.hiddenContainer, null, s, f, i, o, a), f.deps <= 0 ? f.resolve() : (c(m, h, n, r, s, null, i, o, a), ts(f, h))) : m && Ft(d, m) ? (c(m, d, n, r, s, f, i, o, a), f.resolve(!0)) : (c(null, d, f.hiddenContainer, null, s, f, i, o, a), f.deps <= 0 && f.resolve()));
    else if (m && Ft(d, m)) c(m, d, n, r, s, f, i, o, a), ts(f, d);
    else if (si(t, "onPending"), f.pendingBranch = d, d.shapeFlag & 512 ? f.pendingId = d.component.suspenseId : f.pendingId = cc++, c(null, d, f.hiddenContainer, null, s, f, i, o, a), f.deps <= 0) f.resolve();
    else {
        const {
            timeout: w,
            pendingId: g
        } = f;
        w > 0 ? setTimeout(() => {
            f.pendingId === g && f.fallback(h)
        }, w) : w === 0 && f.fallback(h)
    }
}

function hp(e, t, n, r, s, i, o, a, c, l, u = !1) {
    const {
        p: f,
        m: d,
        um: h,
        n: m,
        o: {
            parentNode: p,
            remove: _
        }
    } = l;
    let y;
    const w = n_(e);
    w && t && t.pendingBranch && (y = t.pendingId, t.deps++);
    const g = e.props ? ah(e.props.timeout) : void 0,
        v = i,
        b = {
            vnode: e,
            parent: t,
            parentComponent: n,
            namespace: o,
            container: r,
            hiddenContainer: s,
            deps: 0,
            pendingId: cc++,
            timeout: typeof g == "number" ? g : -1,
            activeBranch: null,
            pendingBranch: null,
            isInFallback: !u,
            isHydrating: u,
            isUnmounted: !1,
            effects: [],
            resolve(C = !1, P = !1) {
                const {
                    vnode: j,
                    activeBranch: M,
                    pendingBranch: V,
                    pendingId: A,
                    effects: E,
                    parentComponent: R,
                    container: O
                } = b;
                let X = !1;
                b.isHydrating ? b.isHydrating = !1 : C || (X = M && V.transition && V.transition.mode === "out-in", X && (M.transition.afterLeave = () => {
                    A === b.pendingId && (d(V, O, i === v ? m(M) : i, 0), So(E))
                }), M && (p(M.el) === O && (i = m(M)), h(M, R, b, !0)), X || d(V, O, i, 0)), ts(b, V), b.pendingBranch = null, b.isInFallback = !1;
                let $ = b.parent,
                    U = !1;
                for (; $;) {
                    if ($.pendingBranch) {
                        $.effects.push(...E), U = !0;
                        break
                    }
                    $ = $.parent
                }!U && !X && So(E), b.effects = [], w && t && t.pendingBranch && y === t.pendingId && (t.deps--, t.deps === 0 && !P && t.resolve()), si(j, "onResolve")
            },
            fallback(C) {
                if (!b.pendingBranch) return;
                const {
                    vnode: P,
                    activeBranch: j,
                    parentComponent: M,
                    container: V,
                    namespace: A
                } = b;
                si(P, "onFallback");
                const E = m(j),
                    R = () => {
                        b.isInFallback && (f(null, C, V, E, M, null, A, a, c), ts(b, C))
                    },
                    O = C.transition && C.transition.mode === "out-in";
                O && (j.transition.afterLeave = R), b.isInFallback = !0, h(j, M, null, !0), O || R()
            },
            move(C, P, j) {
                b.activeBranch && d(b.activeBranch, C, P, j), b.container = C
            },
            next() {
                return b.activeBranch && m(b.activeBranch)
            },
            registerDep(C, P, j) {
                const M = !!b.pendingBranch;
                M && b.deps++;
                const V = C.vnode.el;
                C.asyncDep.catch(A => {
                    Ss(A, C, 0)
                }).then(A => {
                    if (C.isUnmounted || b.isUnmounted || b.pendingId !== C.suspenseId) return;
                    C.asyncResolved = !0;
                    const {
                        vnode: E
                    } = C;
                    fc(C, A), V && (E.el = V);
                    const R = !V && C.subTree.el;
                    P(C, E, p(V || C.subTree.el), V ? null : m(C.subTree), b, o, j), R && _(R), oa(C, E.el), M && --b.deps === 0 && b.resolve()
                })
            },
            unmount(C, P) {
                b.isUnmounted = !0, b.activeBranch && h(b.activeBranch, n, C, P), b.pendingBranch && h(b.pendingBranch, n, C, P)
            }
        };
    return b
}

function e_(e, t, n, r, s, i, o, a, c) {
    const l = t.suspense = hp(t, r, n, e.parentNode, document.createElement("div"), null, s, i, o, a, !0),
        u = c(e, l.pendingBranch = t.ssContent, n, l, i, o);
    return l.deps === 0 && l.resolve(!1, !0), u
}

function t_(e) {
    const {
        shapeFlag: t,
        children: n
    } = e, r = t & 32;
    e.ssContent = Fu(r ? n.default : n), e.ssFallback = r ? Fu(n.fallback) : ae(We)
}

function Fu(e) {
    let t;
    if (se(e)) {
        const n = ds && e._c;
        n && (e._d = !1, ne()), e = e(), n && (e._d = !0, t = wt, mp())
    }
    return ee(e) && (e = z0(e)), e = Ct(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter(n => n !== e)), e
}

function pp(e, t) {
    t && t.pendingBranch ? ee(e) ? t.effects.push(...e) : t.effects.push(e) : So(e)
}

function ts(e, t) {
    e.activeBranch = t;
    const {
        vnode: n,
        parentComponent: r
    } = e;
    let s = t.el;
    for (; !s && t.component;) t = t.component.subTree, s = t.el;
    n.el = s, r && r.subTree === n && (r.vnode.el = s, oa(r, s))
}

function n_(e) {
    const t = e.props && e.props.suspensible;
    return t != null && t !== !1
}
const Me = Symbol.for("v-fgt"),
    Or = Symbol.for("v-txt"),
    We = Symbol.for("v-cmt"),
    qs = Symbol.for("v-stc"),
    Ws = [];
let wt = null;

function ne(e = !1) {
    Ws.push(wt = e ? null : [])
}

function mp() {
    Ws.pop(), wt = Ws[Ws.length - 1] || null
}
let ds = 1;

function Nu(e, t = !1) {
    ds += e, e < 0 && wt && t && (wt.hasOnce = !0)
}

function gp(e) {
    return e.dynamicChildren = ds > 0 ? wt || Yr : null, mp(), ds > 0 && wt && wt.push(e), e
}

function ye(e, t, n, r, s, i) {
    return gp(re(e, t, n, r, s, i, !0))
}

function Ke(e, t, n, r, s) {
    return gp(ae(e, t, n, r, s, !0))
}

function Dr(e) {
    return e ? e.__v_isVNode === !0 : !1
}

function Ft(e, t) {
    return e.type === t.type && e.key === t.key
}
const yp = ({
        key: e
    }) => e ? ? null,
    lo = ({
        ref: e,
        ref_key: t,
        ref_for: n
    }) => (typeof e == "number" && (e = "" + e), e != null ? Ve(e) || Be(e) || se(e) ? {
        i: Ge,
        r: e,
        k: t,
        f: !!n
    } : e : null);

function re(e, t = null, n = null, r = 0, s = null, i = e === Me ? 0 : 1, o = !1, a = !1) {
    const c = {
        __v_isVNode: !0,
        __v_skip: !0,
        type: e,
        props: t,
        key: t && yp(t),
        ref: t && lo(t),
        scopeId: Ph,
        slotScopeIds: null,
        children: n,
        component: null,
        suspense: null,
        ssContent: null,
        ssFallback: null,
        dirs: null,
        transition: null,
        el: null,
        anchor: null,
        target: null,
        targetStart: null,
        targetAnchor: null,
        staticCount: 0,
        shapeFlag: i,
        patchFlag: r,
        dynamicProps: s,
        dynamicChildren: null,
        appContext: null,
        ctx: Ge
    };
    return a ? (_l(c, n), i & 128 && e.normalize(c)) : n && (c.shapeFlag |= Ve(n) ? 8 : 16), ds > 0 && !o && wt && (c.patchFlag > 0 || i & 6) && c.patchFlag !== 32 && wt.push(c), c
}
const ae = r_;

function r_(e, t = null, n = null, r = 0, s = null, i = !1) {
    if ((!e || e === qh) && (e = We), Dr(e)) {
        const a = sn(e, t, !0);
        return n && _l(a, n), ds > 0 && !i && wt && (a.shapeFlag & 6 ? wt[wt.indexOf(e)] = a : wt.push(a)), a.patchFlag = -2, a
    }
    if (f_(e) && (e = e.__vccOpts), t) {
        t = s_(t);
        let {
            class: a,
            style: c
        } = t;
        a && !Ve(a) && (t.class = Cn(a)), Ee(c) && (fl(c) && !ee(c) && (c = Ye({}, c)), t.style = ea(c))
    }
    const o = Ve(e) ? 1 : Ro(e) ? 128 : Mh(e) ? 64 : Ee(e) ? 4 : se(e) ? 2 : 0;
    return re(e, t, n, r, s, o, i, !0)
}

function s_(e) {
    return e ? fl(e) || Zh(e) ? Ye({}, e) : e : null
}

function sn(e, t, n = !1, r = !1) {
    const {
        props: s,
        ref: i,
        patchFlag: o,
        children: a,
        transition: c
    } = e, l = t ? Oo(s || {}, t) : s, u = {
        __v_isVNode: !0,
        __v_skip: !0,
        type: e.type,
        props: l,
        key: l && yp(l),
        ref: t && t.ref ? n && i ? ee(i) ? i.concat(lo(t)) : [i, lo(t)] : lo(t) : i,
        scopeId: e.scopeId,
        slotScopeIds: e.slotScopeIds,
        children: a,
        target: e.target,
        targetStart: e.targetStart,
        targetAnchor: e.targetAnchor,
        staticCount: e.staticCount,
        shapeFlag: e.shapeFlag,
        patchFlag: t && e.type !== Me ? o === -1 ? 16 : o | 16 : o,
        dynamicProps: e.dynamicProps,
        dynamicChildren: e.dynamicChildren,
        appContext: e.appContext,
        dirs: e.dirs,
        transition: c,
        component: e.component,
        suspense: e.suspense,
        ssContent: e.ssContent && sn(e.ssContent),
        ssFallback: e.ssFallback && sn(e.ssFallback),
        el: e.el,
        anchor: e.anchor,
        ctx: e.ctx,
        ce: e.ce
    };
    return c && r && us(u, c.clone(u)), u
}

function ot(e = " ", t = 0) {
    return ae(Or, null, e, t)
}

function rr(e = "", t = !1) {
    return t ? (ne(), Ke(We, null, e)) : ae(We, null, e)
}

function Ct(e) {
    return e == null || typeof e == "boolean" ? ae(We) : ee(e) ? ae(Me, null, e.slice()) : Dr(e) ? Un(e) : ae(Or, null, String(e))
}

function Un(e) {
    return e.el === null && e.patchFlag !== -1 || e.memo ? e : sn(e)
}

function _l(e, t) {
    let n = 0;
    const {
        shapeFlag: r
    } = e;
    if (t == null) t = null;
    else if (ee(t)) n = 16;
    else if (typeof t == "object")
        if (r & 65) {
            const s = t.default;
            s && (s._c && (s._d = !1), _l(e, s()), s._c && (s._d = !0));
            return
        } else {
            n = 32;
            const s = t._;
            !s && !Zh(t) ? t._ctx = Ge : s === 3 && Ge && (Ge.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024))
        }
    else se(t) ? (t = {
        default: t,
        _ctx: Ge
    }, n = 32) : (t = String(t), r & 64 ? (n = 16, t = [ot(t)]) : n = 8);
    e.children = t, e.shapeFlag |= n
}

function Oo(...e) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
        const r = e[n];
        for (const s in r)
            if (s === "class") t.class !== r.class && (t.class = Cn([t.class, r.class]));
            else if (s === "style") t.style = ea([t.style, r.style]);
        else if (Oi(s)) {
            const i = t[s],
                o = r[s];
            o && i !== o && !(ee(i) && i.includes(o)) && (t[s] = i ? [].concat(i, o) : o)
        } else s !== "" && (t[s] = r[s])
    }
    return t
}

function _t(e, t, n, r = null) {
    qt(e, t, 7, [n, r])
}
const i_ = Jh();
let o_ = 0;

function a_(e, t, n) {
    const r = e.type,
        s = (t ? t.appContext : e.appContext) || i_,
        i = {
            uid: o_++,
            vnode: e,
            type: r,
            parent: t,
            appContext: s,
            root: null,
            next: null,
            subTree: null,
            effect: null,
            update: null,
            job: null,
            scope: new fh(!0),
            render: null,
            proxy: null,
            exposed: null,
            exposeProxy: null,
            withProxy: null,
            provides: t ? t.provides : Object.create(s.provides),
            ids: t ? t.ids : ["", 0, 0],
            accessCache: null,
            renderCache: [],
            components: null,
            directives: null,
            propsOptions: tp(r, s),
            emitsOptions: fp(r, s),
            emit: null,
            emitted: null,
            propsDefaults: ve,
            inheritAttrs: r.inheritAttrs,
            ctx: ve,
            data: ve,
            props: ve,
            attrs: ve,
            slots: ve,
            refs: ve,
            setupState: ve,
            setupContext: null,
            suspense: n,
            suspenseId: n ? n.pendingId : 0,
            asyncDep: null,
            asyncResolved: !1,
            isMounted: !1,
            isUnmounted: !1,
            isDeactivated: !1,
            bc: null,
            c: null,
            bm: null,
            m: null,
            bu: null,
            u: null,
            um: null,
            bum: null,
            da: null,
            a: null,
            rtg: null,
            rtc: null,
            ec: null,
            sp: null
        };
    return i.ctx = {
        _: i
    }, i.root = t ? t.root : i, i.emit = K0.bind(null, i), e.ce && e.ce(i), i
}
let ze = null;
const St = () => ze || Ge;
let Io, lc; {
    const e = Zo(),
        t = (n, r) => {
            let s;
            return (s = e[n]) || (s = e[n] = []), s.push(r), i => {
                s.length > 1 ? s.forEach(o => o(i)) : s[0](i)
            }
        };
    Io = t("__VUE_INSTANCE_SETTERS__", n => ze = n), lc = t("__VUE_SSR_SETTERS__", n => hs = n)
}
const jr = e => {
        const t = ze;
        return Io(e), e.scope.on(), () => {
            e.scope.off(), Io(t)
        }
    },
    uc = () => {
        ze && ze.scope.off(), Io(null)
    };

function vp(e) {
    return e.vnode.shapeFlag & 4
}
let hs = !1;

function c_(e, t = !1, n = !1) {
    t && lc(t);
    const {
        props: r,
        children: s
    } = e.vnode, i = vp(e);
    k0(e, r, i, t), V0(e, s, n || t);
    const o = i ? l_(e, t) : void 0;
    return t && lc(!1), o
}

function l_(e, t) {
    const n = e.type;
    e.accessCache = Object.create(null), e.proxy = new Proxy(e.ctx, T0);
    const {
        setup: r
    } = n;
    if (r) {
        An();
        const s = e.setupContext = r.length > 1 ? bp(e) : null,
            i = jr(e),
            o = Pi(r, e, 0, [e.props, s]),
            a = tl(o);
        if (Rn(), i(), (a || e.sp) && !Zn(e) && pl(e), a) {
            if (o.then(uc, uc), t) return o.then(c => {
                fc(e, c)
            }).catch(c => {
                Ss(c, e, 0)
            });
            e.asyncDep = o
        } else fc(e, o)
    } else _p(e)
}

function fc(e, t, n) {
    se(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : Ee(t) && (e.setupState = Ah(t)), _p(e)
}

function _p(e, t, n) {
    const r = e.type;
    e.render || (e.render = r.render || Nt); {
        const s = jr(e);
        An();
        try {
            C0(e)
        } finally {
            Rn(), s()
        }
    }
}
const u_ = {
    get(e, t) {
        return it(e, "get", ""), e[t]
    }
};

function bp(e) {
    const t = n => {
        e.exposed = n || {}
    };
    return {
        attrs: new Proxy(e.attrs, u_),
        slots: e.slots,
        emit: e.emit,
        expose: t
    }
}

function aa(e) {
    return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Ah(Wv(e.exposed)), {
        get(t, n) {
            if (n in t) return t[n];
            if (n in Us) return Us[n](e)
        },
        has(t, n) {
            return n in t || n in Us
        }
    })) : e.proxy
}

function dc(e, t = !0) {
    return se(e) ? e.displayName || e.name : e.name || t && e.__name
}

function f_(e) {
    return se(e) && "__vccOpts" in e
}
const le = (e, t) => e0(e, t, hs);

function dt(e, t, n) {
    const r = arguments.length;
    return r === 2 ? Ee(t) && !ee(t) ? Dr(t) ? ae(e, null, [t]) : ae(e, t) : ae(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && Dr(n) && (n = [n]), ae(e, t, n))
}
const d_ = "3.5.17";
/**
 * @vue/runtime-dom v3.5.17
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/
let hc;
const Bu = typeof window < "u" && window.trustedTypes;
if (Bu) try {
    hc = Bu.createPolicy("vue", {
        createHTML: e => e
    })
} catch {}
const wp = hc ? e => hc.createHTML(e) : e => e,
    h_ = "http://www.w3.org/2000/svg",
    p_ = "http://www.w3.org/1998/Math/MathML",
    pn = typeof document < "u" ? document : null,
    Hu = pn && pn.createElement("template"),
    m_ = {
        insert: (e, t, n) => {
            t.insertBefore(e, n || null)
        },
        remove: e => {
            const t = e.parentNode;
            t && t.removeChild(e)
        },
        createElement: (e, t, n, r) => {
            const s = t === "svg" ? pn.createElementNS(h_, e) : t === "mathml" ? pn.createElementNS(p_, e) : n ? pn.createElement(e, {
                is: n
            }) : pn.createElement(e);
            return e === "select" && r && r.multiple != null && s.setAttribute("multiple", r.multiple), s
        },
        createText: e => pn.createTextNode(e),
        createComment: e => pn.createComment(e),
        setText: (e, t) => {
            e.nodeValue = t
        },
        setElementText: (e, t) => {
            e.textContent = t
        },
        parentNode: e => e.parentNode,
        nextSibling: e => e.nextSibling,
        querySelector: e => pn.querySelector(e),
        setScopeId(e, t) {
            e.setAttribute(t, "")
        },
        insertStaticContent(e, t, n, r, s, i) {
            const o = n ? n.previousSibling : t.lastChild;
            if (s && (s === i || s.nextSibling))
                for (; t.insertBefore(s.cloneNode(!0), n), !(s === i || !(s = s.nextSibling)););
            else {
                Hu.innerHTML = wp(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
                const a = Hu.content;
                if (r === "svg" || r === "mathml") {
                    const c = a.firstChild;
                    for (; c.firstChild;) a.appendChild(c.firstChild);
                    a.removeChild(c)
                }
                t.insertBefore(a, n)
            }
            return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild]
        }
    },
    Ln = "transition",
    $s = "animation",
    ii = Symbol("_vtc"),
    Sp = {
        name: String,
        type: String,
        css: {
            type: Boolean,
            default: !0
        },
        duration: [String, Number, Object],
        enterFromClass: String,
        enterActiveClass: String,
        enterToClass: String,
        appearFromClass: String,
        appearActiveClass: String,
        appearToClass: String,
        leaveFromClass: String,
        leaveActiveClass: String,
        leaveToClass: String
    },
    g_ = Ye({}, kh, Sp),
    y_ = e => (e.displayName = "Transition", e.props = g_, e),
    Tp = y_((e, {
        slots: t
    }) => dt(l0, v_(e), t)),
    ur = (e, t = []) => {
        ee(e) ? e.forEach(n => n(...t)) : e && e(...t)
    },
    Uu = e => e ? ee(e) ? e.some(t => t.length > 1) : e.length > 1 : !1;

function v_(e) {
    const t = {};
    for (const E in e) E in Sp || (t[E] = e[E]);
    if (e.css === !1) return t;
    const {
        name: n = "v",
        type: r,
        duration: s,
        enterFromClass: i = `${n}-enter-from`,
        enterActiveClass: o = `${n}-enter-active`,
        enterToClass: a = `${n}-enter-to`,
        appearFromClass: c = i,
        appearActiveClass: l = o,
        appearToClass: u = a,
        leaveFromClass: f = `${n}-leave-from`,
        leaveActiveClass: d = `${n}-leave-active`,
        leaveToClass: h = `${n}-leave-to`
    } = e, m = __(s), p = m && m[0], _ = m && m[1], {
        onBeforeEnter: y,
        onEnter: w,
        onEnterCancelled: g,
        onLeave: v,
        onLeaveCancelled: b,
        onBeforeAppear: C = y,
        onAppear: P = w,
        onAppearCancelled: j = g
    } = t, M = (E, R, O, X) => {
        E._enterCancelled = X, fr(E, R ? u : a), fr(E, R ? l : o), O && O()
    }, V = (E, R) => {
        E._isLeaving = !1, fr(E, f), fr(E, h), fr(E, d), R && R()
    }, A = E => (R, O) => {
        const X = E ? P : w,
            $ = () => M(R, E, O);
        ur(X, [R, $]), qu(() => {
            fr(R, E ? c : i), dn(R, E ? u : a), Uu(X) || Wu(R, r, p, $)
        })
    };
    return Ye(t, {
        onBeforeEnter(E) {
            ur(y, [E]), dn(E, i), dn(E, o)
        },
        onBeforeAppear(E) {
            ur(C, [E]), dn(E, c), dn(E, l)
        },
        onEnter: A(!1),
        onAppear: A(!0),
        onLeave(E, R) {
            E._isLeaving = !0;
            const O = () => V(E, R);
            dn(E, f), E._enterCancelled ? (dn(E, d), Gu()) : (Gu(), dn(E, d)), qu(() => {
                E._isLeaving && (fr(E, f), dn(E, h), Uu(v) || Wu(E, r, _, O))
            }), ur(v, [E, O])
        },
        onEnterCancelled(E) {
            M(E, !1, void 0, !0), ur(g, [E])
        },
        onAppearCancelled(E) {
            M(E, !0, void 0, !0), ur(j, [E])
        },
        onLeaveCancelled(E) {
            V(E), ur(b, [E])
        }
    })
}

function __(e) {
    if (e == null) return null;
    if (Ee(e)) return [Pa(e.enter), Pa(e.leave)]; {
        const t = Pa(e);
        return [t, t]
    }
}

function Pa(e) {
    return ah(e)
}

function dn(e, t) {
    t.split(/\s+/).forEach(n => n && e.classList.add(n)), (e[ii] || (e[ii] = new Set)).add(t)
}

function fr(e, t) {
    t.split(/\s+/).forEach(r => r && e.classList.remove(r));
    const n = e[ii];
    n && (n.delete(t), n.size || (e[ii] = void 0))
}

function qu(e) {
    requestAnimationFrame(() => {
        requestAnimationFrame(e)
    })
}
let b_ = 0;

function Wu(e, t, n, r) {
    const s = e._endId = ++b_,
        i = () => {
            s === e._endId && r()
        };
    if (n != null) return setTimeout(i, n);
    const {
        type: o,
        timeout: a,
        propCount: c
    } = w_(e, t);
    if (!o) return r();
    const l = o + "end";
    let u = 0;
    const f = () => {
            e.removeEventListener(l, d), i()
        },
        d = h => {
            h.target === e && ++u >= c && f()
        };
    setTimeout(() => {
        u < c && f()
    }, a + 1), e.addEventListener(l, d)
}

function w_(e, t) {
    const n = window.getComputedStyle(e),
        r = m => (n[m] || "").split(", "),
        s = r(`${Ln}Delay`),
        i = r(`${Ln}Duration`),
        o = Ku(s, i),
        a = r(`${$s}Delay`),
        c = r(`${$s}Duration`),
        l = Ku(a, c);
    let u = null,
        f = 0,
        d = 0;
    t === Ln ? o > 0 && (u = Ln, f = o, d = i.length) : t === $s ? l > 0 && (u = $s, f = l, d = c.length) : (f = Math.max(o, l), u = f > 0 ? o > l ? Ln : $s : null, d = u ? u === Ln ? i.length : c.length : 0);
    const h = u === Ln && /\b(transform|all)(,|$)/.test(r(`${Ln}Property`).toString());
    return {
        type: u,
        timeout: f,
        propCount: d,
        hasTransform: h
    }
}

function Ku(e, t) {
    for (; e.length < t.length;) e = e.concat(e);
    return Math.max(...t.map((n, r) => zu(n) + zu(e[r])))
}

function zu(e) {
    return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3
}

function Gu() {
    return document.body.offsetHeight
}

function S_(e, t, n) {
    const r = e[ii];
    r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t
}
const Yu = Symbol("_vod"),
    T_ = Symbol("_vsh"),
    Ep = Symbol("");

function wM(e) {
    const t = St();
    if (!t) return;
    const n = t.ut = (s = e(t.proxy)) => {
            Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach(i => Po(i, s))
        },
        r = () => {
            const s = e(t.proxy);
            t.ce ? Po(t.ce, s) : pc(t.subTree, s), n(s)
        };
    Nh(() => {
        So(r)
    }), Rt(() => {
        Xe(r, Nt, {
            flush: "post"
        });
        const s = new MutationObserver(r);
        s.observe(t.subTree.el.parentNode, {
            childList: !0
        }), ki(() => s.disconnect())
    })
}

function pc(e, t) {
    if (e.shapeFlag & 128) {
        const n = e.suspense;
        e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
            pc(n.activeBranch, t)
        })
    }
    for (; e.component;) e = e.component.subTree;
    if (e.shapeFlag & 1 && e.el) Po(e.el, t);
    else if (e.type === Me) e.children.forEach(n => pc(n, t));
    else if (e.type === qs) {
        let {
            el: n,
            anchor: r
        } = e;
        for (; n && (Po(n, t), n !== r);) n = n.nextSibling
    }
}

function Po(e, t) {
    if (e.nodeType === 1) {
        const n = e.style;
        let r = "";
        for (const s in t) n.setProperty(`--${s}`, t[s]), r += `--${s}: ${t[s]};`;
        n[Ep] = r
    }
}
const E_ = /(^|;)\s*display\s*:/;

function x_(e, t, n) {
    const r = e.style,
        s = Ve(n);
    let i = !1;
    if (n && !s) {
        if (t)
            if (Ve(t))
                for (const o of t.split(";")) {
                    const a = o.slice(0, o.indexOf(":")).trim();
                    n[a] == null && uo(r, a, "")
                } else
                    for (const o in t) n[o] == null && uo(r, o, "");
        for (const o in n) o === "display" && (i = !0), uo(r, o, n[o])
    } else if (s) {
        if (t !== n) {
            const o = r[Ep];
            o && (n += ";" + o), r.cssText = n, i = E_.test(n)
        }
    } else t && e.removeAttribute("style");
    Yu in e && (e[Yu] = i ? r.display : "", e[T_] && (r.display = "none"))
}
const Ju = /\s*!important$/;

function uo(e, t, n) {
    if (ee(n)) n.forEach(r => uo(e, t, r));
    else if (n == null && (n = ""), t.startsWith("--")) e.setProperty(t, n);
    else {
        const r = C_(e, t);
        Ju.test(n) ? e.setProperty(or(r), n.replace(Ju, ""), "important") : e[r] = n
    }
}
const Xu = ["Webkit", "Moz", "ms"],
    Ma = {};

function C_(e, t) {
    const n = Ma[t];
    if (n) return n;
    let r = At(t);
    if (r !== "filter" && r in e) return Ma[t] = r;
    r = Qo(r);
    for (let s = 0; s < Xu.length; s++) {
        const i = Xu[s] + r;
        if (i in e) return Ma[t] = i
    }
    return t
}
const Qu = "http://www.w3.org/1999/xlink";

function Zu(e, t, n, r, s, i = Tv(t)) {
    r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Qu, t.slice(6, t.length)) : e.setAttributeNS(Qu, t, n) : n == null || i && !ch(n) ? e.removeAttribute(t) : e.setAttribute(t, i ? "" : Ht(n) ? String(n) : n)
}

function ef(e, t, n, r, s) {
    if (t === "innerHTML" || t === "textContent") {
        n != null && (e[t] = t === "innerHTML" ? wp(n) : n);
        return
    }
    const i = e.tagName;
    if (t === "value" && i !== "PROGRESS" && !i.includes("-")) {
        const a = i === "OPTION" ? e.getAttribute("value") || "" : e.value,
            c = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
        (a !== c || !("_value" in e)) && (e.value = c), n == null && e.removeAttribute(t), e._value = n;
        return
    }
    let o = !1;
    if (n === "" || n == null) {
        const a = typeof e[t];
        a === "boolean" ? n = ch(n) : n == null && a === "string" ? (n = "", o = !0) : a === "number" && (n = 0, o = !0)
    }
    try {
        e[t] = n
    } catch {}
    o && e.removeAttribute(s || t)
}

function yr(e, t, n, r) {
    e.addEventListener(t, n, r)
}

function A_(e, t, n, r) {
    e.removeEventListener(t, n, r)
}
const tf = Symbol("_vei");

function R_(e, t, n, r, s = null) {
    const i = e[tf] || (e[tf] = {}),
        o = i[t];
    if (r && o) o.value = r;
    else {
        const [a, c] = O_(t);
        if (r) {
            const l = i[t] = M_(r, s);
            yr(e, a, l, c)
        } else o && (A_(e, a, o, c), i[t] = void 0)
    }
}
const nf = /(?:Once|Passive|Capture)$/;

function O_(e) {
    let t;
    if (nf.test(e)) {
        t = {};
        let r;
        for (; r = e.match(nf);) e = e.slice(0, e.length - r[0].length), t[r[0].toLowerCase()] = !0
    }
    return [e[2] === ":" ? e.slice(3) : or(e.slice(2)), t]
}
let ka = 0;
const I_ = Promise.resolve(),
    P_ = () => ka || (I_.then(() => ka = 0), ka = Date.now());

function M_(e, t) {
    const n = r => {
        if (!r._vts) r._vts = Date.now();
        else if (r._vts <= n.attached) return;
        qt(k_(r, n.value), t, 5, [r])
    };
    return n.value = e, n.attached = P_(), n
}

function k_(e, t) {
    if (ee(t)) {
        const n = e.stopImmediatePropagation;
        return e.stopImmediatePropagation = () => {
            n.call(e), e._stopped = !0
        }, t.map(r => s => !s._stopped && r && r(s))
    } else return t
}
const rf = e => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123,
    $_ = (e, t, n, r, s, i) => {
        const o = s === "svg";
        t === "class" ? S_(e, r, o) : t === "style" ? x_(e, n, r) : Oi(t) ? Zc(t) || R_(e, t, n, r, i) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : D_(e, t, r, o)) ? (ef(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Zu(e, t, r, o, i, t !== "value")) : e._isVueCE && (/[A-Z]/.test(t) || !Ve(r)) ? ef(e, At(t), r, i, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Zu(e, t, r, o))
    };

function D_(e, t, n, r) {
    if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && rf(t) && se(n));
    if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
    if (t === "width" || t === "height") {
        const s = e.tagName;
        if (s === "IMG" || s === "VIDEO" || s === "CANVAS" || s === "SOURCE") return !1
    }
    return rf(t) && Ve(n) ? !1 : t in e
}
const Mo = e => {
    const t = e.props["onUpdate:modelValue"] || !1;
    return ee(t) ? n => Qr(t, n) : t
};

function j_(e) {
    e.target.composing = !0
}

function sf(e) {
    const t = e.target;
    t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")))
}
const ns = Symbol("_assign"),
    V_ = {
        created(e, {
            modifiers: {
                lazy: t,
                trim: n,
                number: r
            }
        }, s) {
            e[ns] = Mo(s);
            const i = r || s.props && s.props.type === "number";
            yr(e, t ? "change" : "input", o => {
                if (o.target.composing) return;
                let a = e.value;
                n && (a = a.trim()), i && (a = Za(a)), e[ns](a)
            }), n && yr(e, "change", () => {
                e.value = e.value.trim()
            }), t || (yr(e, "compositionstart", j_), yr(e, "compositionend", sf), yr(e, "change", sf))
        },
        mounted(e, {
            value: t
        }) {
            e.value = t ? ? ""
        },
        beforeUpdate(e, {
            value: t,
            oldValue: n,
            modifiers: {
                lazy: r,
                trim: s,
                number: i
            }
        }, o) {
            if (e[ns] = Mo(o), e.composing) return;
            const a = (i || e.type === "number") && !/^0\d/.test(e.value) ? Za(e.value) : e.value,
                c = t ? ? "";
            a !== c && (document.activeElement === e && e.type !== "range" && (r && t === n || s && e.value.trim() === c) || (e.value = c))
        }
    },
    SM = {
        created(e, {
            value: t
        }, n) {
            e.checked = yo(t, n.props.value), e[ns] = Mo(n), yr(e, "change", () => {
                e[ns](L_(e))
            })
        },
        beforeUpdate(e, {
            value: t,
            oldValue: n
        }, r) {
            e[ns] = Mo(r), t !== n && (e.checked = yo(t, r.props.value))
        }
    };

function L_(e) {
    return "_value" in e ? e._value : e.value
}
const F_ = ["ctrl", "shift", "alt", "meta"],
    N_ = {
        stop: e => e.stopPropagation(),
        prevent: e => e.preventDefault(),
        self: e => e.target !== e.currentTarget,
        ctrl: e => !e.ctrlKey,
        shift: e => !e.shiftKey,
        alt: e => !e.altKey,
        meta: e => !e.metaKey,
        left: e => "button" in e && e.button !== 0,
        middle: e => "button" in e && e.button !== 1,
        right: e => "button" in e && e.button !== 2,
        exact: (e, t) => F_.some(n => e[`${n}Key`] && !t.includes(n))
    },
    oi = (e, t) => {
        const n = e._withMods || (e._withMods = {}),
            r = t.join(".");
        return n[r] || (n[r] = (s, ...i) => {
            for (let o = 0; o < t.length; o++) {
                const a = N_[t[o]];
                if (a && a(s, t)) return
            }
            return e(s, ...i)
        })
    },
    xp = Ye({
        patchProp: $_
    }, m_);
let Ks, of = !1;

function B_() {
    return Ks || (Ks = F0(xp))
}

function H_() {
    return Ks = of ? Ks : N0(xp), of = !0, Ks
}
const U_ = (...e) => {
        const t = B_().createApp(...e),
            {
                mount: n
            } = t;
        return t.mount = r => {
            const s = Ap(r);
            if (!s) return;
            const i = t._component;
            !se(i) && !i.render && !i.template && (i.template = s.innerHTML), s.nodeType === 1 && (s.textContent = "");
            const o = n(s, !1, Cp(s));
            return s instanceof Element && (s.removeAttribute("v-cloak"), s.setAttribute("data-v-app", "")), o
        }, t
    },
    q_ = (...e) => {
        const t = H_().createApp(...e),
            {
                mount: n
            } = t;
        return t.mount = r => {
            const s = Ap(r);
            if (s) return n(s, !0, Cp(s))
        }, t
    };

function Cp(e) {
    if (e instanceof SVGElement) return "svg";
    if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml"
}

function Ap(e) {
    return Ve(e) ? document.querySelector(e) : e
}
const W_ = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/,
    K_ = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/,
    z_ = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;

function G_(e, t) {
    if (e === "__proto__" || e === "constructor" && t && typeof t == "object" && "prototype" in t) {
        Y_(e);
        return
    }
    return t
}

function Y_(e) {
    console.warn(`[destr] Dropping "${e}" key to prevent prototype pollution.`)
}

function ko(e, t = {}) {
    if (typeof e != "string") return e;
    if (e[0] === '"' && e[e.length - 1] === '"' && e.indexOf("\\") === -1) return e.slice(1, -1);
    const n = e.trim();
    if (n.length <= 9) switch (n.toLowerCase()) {
        case "true":
            return !0;
        case "false":
            return !1;
        case "undefined":
            return;
        case "null":
            return null;
        case "nan":
            return Number.NaN;
        case "infinity":
            return Number.POSITIVE_INFINITY;
        case "-infinity":
            return Number.NEGATIVE_INFINITY
    }
    if (!z_.test(e)) {
        if (t.strict) throw new SyntaxError("[destr] Invalid JSON");
        return e
    }
    try {
        if (W_.test(e) || K_.test(e)) {
            if (t.strict) throw new Error("[destr] Possible prototype pollution");
            return JSON.parse(e, G_)
        }
        return JSON.parse(e)
    } catch (r) {
        if (t.strict) throw r;
        return e
    }
}
const J_ = /#/g,
    X_ = /&/g,
    Q_ = /\//g,
    Z_ = /=/g,
    bl = /\+/g,
    eb = /%5e/gi,
    tb = /%60/gi,
    nb = /%7c/gi,
    rb = /%20/gi;

function sb(e) {
    return encodeURI("" + e).replace(nb, "|")
}

function mc(e) {
    return sb(typeof e == "string" ? e : JSON.stringify(e)).replace(bl, "%2B").replace(rb, "+").replace(J_, "%23").replace(X_, "%26").replace(tb, "`").replace(eb, "^").replace(Q_, "%2F")
}

function $a(e) {
    return mc(e).replace(Z_, "%3D")
}

function $o(e = "") {
    try {
        return decodeURIComponent("" + e)
    } catch {
        return "" + e
    }
}

function ib(e) {
    return $o(e.replace(bl, " "))
}

function ob(e) {
    return $o(e.replace(bl, " "))
}

function wl(e = "") {
    const t = Object.create(null);
    e[0] === "?" && (e = e.slice(1));
    for (const n of e.split("&")) {
        const r = n.match(/([^=]+)=?(.*)/) || [];
        if (r.length < 2) continue;
        const s = ib(r[1]);
        if (s === "__proto__" || s === "constructor") continue;
        const i = ob(r[2] || "");
        t[s] === void 0 ? t[s] = i : Array.isArray(t[s]) ? t[s].push(i) : t[s] = [t[s], i]
    }
    return t
}

function ab(e, t) {
    return (typeof t == "number" || typeof t == "boolean") && (t = String(t)), t ? Array.isArray(t) ? t.map(n => `${$a(e)}=${mc(n)}`).join("&") : `${$a(e)}=${mc(t)}` : $a(e)
}

function cb(e) {
    return Object.keys(e).filter(t => e[t] !== void 0).map(t => ab(t, e[t])).filter(Boolean).join("&")
}
const lb = /^[\s\w\0+.-]{2,}:([/\\]{1,2})/,
    Rp = /^[\s\w\0+.-]{2,}:([/\\]{2})?/,
    ub = /^([/\\]\s*){2,}[^/\\]/,
    fb = /^[\s\0]*(blob|data|javascript|vbscript):$/i,
    db = /\/$|\/\?|\/#/,
    hb = /^\.?\//;

function Wt(e, t = {}) {
    return typeof t == "boolean" && (t = {
        acceptRelative: t
    }), t.strict ? lb.test(e) : Rp.test(e) || (t.acceptRelative ? ub.test(e) : !1)
}

function pb(e) {
    return !!e && fb.test(e)
}

function gc(e = "", t) {
    return t ? db.test(e) : e.endsWith("/")
}

function ai(e = "", t) {
    if (!t) return (gc(e) ? e.slice(0, -1) : e) || "/";
    if (!gc(e, !0)) return e || "/";
    let n = e,
        r = "";
    const s = e.indexOf("#");
    s !== -1 && (n = e.slice(0, s), r = e.slice(s));
    const [i, ...o] = n.split("?");
    return ((i.endsWith("/") ? i.slice(0, -1) : i) || "/") + (o.length > 0 ? `?${o.join("?")}` : "") + r
}

function Op(e = "", t) {
    if (!t) return e.endsWith("/") ? e : e + "/";
    if (gc(e, !0)) return e || "/";
    let n = e,
        r = "";
    const s = e.indexOf("#");
    if (s !== -1 && (n = e.slice(0, s), r = e.slice(s), !n)) return r;
    const [i, ...o] = n.split("?");
    return i + "/" + (o.length > 0 ? `?${o.join("?")}` : "") + r
}

function mb(e = "") {
    return e.startsWith("/")
}

function gb(e = "") {
    return mb(e) ? e : "/" + e
}

function yb(e, t) {
    if (Pp(t) || Wt(e)) return e;
    const n = ai(t);
    return e.startsWith(n) ? e : Di(n, e)
}

function af(e, t) {
    if (Pp(t)) return e;
    const n = ai(t);
    if (!e.startsWith(n)) return e;
    const r = e.slice(n.length);
    return r[0] === "/" ? r : "/" + r
}

function Ip(e, t) {
    const n = Sl(e),
        r = { ...wl(n.search),
            ...t
        };
    return n.search = cb(r), Sb(n)
}

function Pp(e) {
    return !e || e === "/"
}

function vb(e) {
    return e && e !== "/"
}

function Di(e, ...t) {
    let n = e || "";
    for (const r of t.filter(s => vb(s)))
        if (n) {
            const s = r.replace(hb, "");
            n = Op(n) + s
        } else n = r;
    return n
}

function Mp(...e) {
    var o, a, c, l;
    const t = /\/(?!\/)/,
        n = e.filter(Boolean),
        r = [];
    let s = 0;
    for (const u of n)
        if (!(!u || u === "/")) {
            for (const [f, d] of u.split(t).entries())
                if (!(!d || d === ".")) {
                    if (d === "..") {
                        if (r.length === 1 && Wt(r[0])) continue;
                        r.pop(), s--;
                        continue
                    }
                    if (f === 1 && ((o = r[r.length - 1]) != null && o.endsWith(":/"))) {
                        r[r.length - 1] += "/" + d;
                        continue
                    }
                    r.push(d), s++
                }
        }
    let i = r.join("/");
    return s >= 0 ? (a = n[0]) != null && a.startsWith("/") && !i.startsWith("/") ? i = "/" + i : (c = n[0]) != null && c.startsWith("./") && !i.startsWith("./") && (i = "./" + i) : i = "../".repeat(-1 * s) + i, (l = n[n.length - 1]) != null && l.endsWith("/") && !i.endsWith("/") && (i += "/"), i
}

function _b(e) {
    return bb(e, "https://")
}

function bb(e, t) {
    let n = e.match(Rp);
    return n || (n = e.match(/^\/{2,}/)), n ? t + e.slice(n[0].length) : t + e
}

function wb(e, t) {
    return $o(ai(e)) === $o(ai(t))
}
const kp = Symbol.for("ufo:protocolRelative");

function Sl(e = "", t) {
    const n = e.match(/^[\s\0]*(blob:|data:|javascript:|vbscript:)(.*)/i);
    if (n) {
        const [, f, d = ""] = n;
        return {
            protocol: f.toLowerCase(),
            pathname: d,
            href: f + d,
            auth: "",
            host: "",
            search: "",
            hash: ""
        }
    }
    if (!Wt(e, {
            acceptRelative: !0
        })) return cf(e);
    const [, r = "", s, i = ""] = e.replace(/\\/g, "/").match(/^[\s\0]*([\w+.-]{2,}:)?\/\/([^/@]+@)?(.*)/) || [];
    let [, o = "", a = ""] = i.match(/([^#/?]*)(.*)?/) || [];
    r === "file:" && (a = a.replace(/\/(?=[A-Za-z]:)/, ""));
    const {
        pathname: c,
        search: l,
        hash: u
    } = cf(a);
    return {
        protocol: r.toLowerCase(),
        auth: s ? s.slice(0, Math.max(0, s.length - 1)) : "",
        host: o,
        pathname: c,
        search: l,
        hash: u,
        [kp]: !r
    }
}

function cf(e = "") {
    const [t = "", n = "", r = ""] = (e.match(/([^#?]*)(\?[^#]*)?(#.*)?/) || []).splice(1);
    return {
        pathname: t,
        search: n,
        hash: r
    }
}

function Sb(e) {
    const t = e.pathname || "",
        n = e.search ? (e.search.startsWith("?") ? "" : "?") + e.search : "",
        r = e.hash || "",
        s = e.auth ? e.auth + "@" : "",
        i = e.host || "";
    return (e.protocol || e[kp] ? (e.protocol || "") + "//" : "") + s + i + t + n + r
}
class Tb extends Error {
    constructor(t, n) {
        super(t, n), this.name = "FetchError", n != null && n.cause && !this.cause && (this.cause = n.cause)
    }
}

function Eb(e) {
    var c, l, u, f, d;
    const t = ((c = e.error) == null ? void 0 : c.message) || ((l = e.error) == null ? void 0 : l.toString()) || "",
        n = ((u = e.request) == null ? void 0 : u.method) || ((f = e.options) == null ? void 0 : f.method) || "GET",
        r = ((d = e.request) == null ? void 0 : d.url) || String(e.request) || "/",
        s = `[${n}] ${JSON.stringify(r)}`,
        i = e.response ? `${e.response.status} ${e.response.statusText}` : "<no response>",
        o = `${s}: ${i}${t?` ${t}`:""}`,
        a = new Tb(o, e.error ? {
            cause: e.error
        } : void 0);
    for (const h of ["request", "options", "response"]) Object.defineProperty(a, h, {
        get() {
            return e[h]
        }
    });
    for (const [h, m] of [
            ["data", "_data"],
            ["status", "status"],
            ["statusCode", "status"],
            ["statusText", "statusText"],
            ["statusMessage", "statusText"]
        ]) Object.defineProperty(a, h, {
        get() {
            return e.response && e.response[m]
        }
    });
    return a
}
const xb = new Set(Object.freeze(["PATCH", "POST", "PUT", "DELETE"]));

function lf(e = "GET") {
    return xb.has(e.toUpperCase())
}

function Cb(e) {
    if (e === void 0) return !1;
    const t = typeof e;
    return t === "string" || t === "number" || t === "boolean" || t === null ? !0 : t !== "object" ? !1 : Array.isArray(e) ? !0 : e.buffer ? !1 : e.constructor && e.constructor.name === "Object" || typeof e.toJSON == "function"
}
const Ab = new Set(["image/svg", "application/xml", "application/xhtml", "application/html"]),
    Rb = /^application\/(?:[\w!#$%&*.^`~-]*\+)?json(;.+)?$/i;

function Ob(e = "") {
    if (!e) return "json";
    const t = e.split(";").shift() || "";
    return Rb.test(t) ? "json" : Ab.has(t) || t.startsWith("text/") ? "text" : "blob"
}

function Ib(e, t, n, r) {
    const s = Pb((t == null ? void 0 : t.headers) ? ? (e == null ? void 0 : e.headers), n == null ? void 0 : n.headers, r);
    let i;
    return (n != null && n.query || n != null && n.params || t != null && t.params || t != null && t.query) && (i = { ...n == null ? void 0 : n.params,
        ...n == null ? void 0 : n.query,
        ...t == null ? void 0 : t.params,
        ...t == null ? void 0 : t.query
    }), { ...n,
        ...t,
        query: i,
        params: i,
        headers: s
    }
}

function Pb(e, t, n) {
    if (!t) return new n(e);
    const r = new n(t);
    if (e)
        for (const [s, i] of Symbol.iterator in e || Array.isArray(e) ? e : new n(e)) r.set(s, i);
    return r
}
async function eo(e, t) {
    if (t)
        if (Array.isArray(t))
            for (const n of t) await n(e);
        else await t(e)
}
const Mb = new Set([408, 409, 425, 429, 500, 502, 503, 504]),
    kb = new Set([101, 204, 205, 304]);

function $p(e = {}) {
    const {
        fetch: t = globalThis.fetch,
        Headers: n = globalThis.Headers,
        AbortController: r = globalThis.AbortController
    } = e;
    async function s(a) {
        const c = a.error && a.error.name === "AbortError" && !a.options.timeout || !1;
        if (a.options.retry !== !1 && !c) {
            let u;
            typeof a.options.retry == "number" ? u = a.options.retry : u = lf(a.options.method) ? 0 : 1;
            const f = a.response && a.response.status || 500;
            if (u > 0 && (Array.isArray(a.options.retryStatusCodes) ? a.options.retryStatusCodes.includes(f) : Mb.has(f))) {
                const d = typeof a.options.retryDelay == "function" ? a.options.retryDelay(a) : a.options.retryDelay || 0;
                return d > 0 && await new Promise(h => setTimeout(h, d)), i(a.request, { ...a.options,
                    retry: u - 1
                })
            }
        }
        const l = Eb(a);
        throw Error.captureStackTrace && Error.captureStackTrace(l, i), l
    }
    const i = async function(c, l = {}) {
            const u = {
                request: c,
                options: Ib(c, l, e.defaults, n),
                response: void 0,
                error: void 0
            };
            u.options.method && (u.options.method = u.options.method.toUpperCase()), u.options.onRequest && await eo(u, u.options.onRequest), typeof u.request == "string" && (u.options.baseURL && (u.request = yb(u.request, u.options.baseURL)), u.options.query && (u.request = Ip(u.request, u.options.query), delete u.options.query), "query" in u.options && delete u.options.query, "params" in u.options && delete u.options.params), u.options.body && lf(u.options.method) && (Cb(u.options.body) ? (u.options.body = typeof u.options.body == "string" ? u.options.body : JSON.stringify(u.options.body), u.options.headers = new n(u.options.headers || {}), u.options.headers.has("content-type") || u.options.headers.set("content-type", "application/json"), u.options.headers.has("accept") || u.options.headers.set("accept", "application/json")) : ("pipeTo" in u.options.body && typeof u.options.body.pipeTo == "function" || typeof u.options.body.pipe == "function") && ("duplex" in u.options || (u.options.duplex = "half")));
            let f;
            if (!u.options.signal && u.options.timeout) {
                const h = new r;
                f = setTimeout(() => {
                    const m = new Error("[TimeoutError]: The operation was aborted due to timeout");
                    m.name = "TimeoutError", m.code = 23, h.abort(m)
                }, u.options.timeout), u.options.signal = h.signal
            }
            try {
                u.response = await t(u.request, u.options)
            } catch (h) {
                return u.error = h, u.options.onRequestError && await eo(u, u.options.onRequestError), await s(u)
            } finally {
                f && clearTimeout(f)
            }
            if ((u.response.body || u.response._bodyInit) && !kb.has(u.response.status) && u.options.method !== "HEAD") {
                const h = (u.options.parseResponse ? "json" : u.options.responseType) || Ob(u.response.headers.get("content-type") || "");
                switch (h) {
                    case "json":
                        {
                            const m = await u.response.text(),
                                p = u.options.parseResponse || ko;u.response._data = p(m);
                            break
                        }
                    case "stream":
                        {
                            u.response._data = u.response.body || u.response._bodyInit;
                            break
                        }
                    default:
                        u.response._data = await u.response[h]()
                }
            }
            return u.options.onResponse && await eo(u, u.options.onResponse), !u.options.ignoreResponseError && u.response.status >= 400 && u.response.status < 600 ? (u.options.onResponseError && await eo(u, u.options.onResponseError), await s(u)) : u.response
        },
        o = async function(c, l) {
            return (await i(c, l))._data
        };
    return o.raw = i, o.native = (...a) => t(...a), o.create = (a = {}, c = {}) => $p({ ...e,
        ...c,
        defaults: { ...e.defaults,
            ...c.defaults,
            ...a
        }
    }), o
}
const Do = function() {
        if (typeof globalThis < "u") return globalThis;
        if (typeof self < "u") return self;
        if (typeof window < "u") return window;
        if (typeof global < "u") return global;
        throw new Error("unable to locate global object")
    }(),
    $b = Do.fetch ? (...e) => Do.fetch(...e) : () => Promise.reject(new Error("[ofetch] global.fetch is not supported!")),
    Db = Do.Headers,
    jb = Do.AbortController,
    Vb = $p({
        fetch: $b,
        Headers: Db,
        AbortController: jb
    }),
    Lb = Vb,
    Fb = () => {
        var e;
        return ((e = window == null ? void 0 : window.__NUXT__) == null ? void 0 : e.config) || {}
    },
    Tl = () => Fb().app,
    Nb = () => Tl().baseURL,
    Bb = () => Tl().buildAssetsDir,
    El = (...e) => Mp(Dp(), Bb(), ...e),
    Dp = (...e) => {
        const t = Tl(),
            n = t.cdnURL || t.baseURL;
        return e.length ? Mp(n, ...e) : n
    };
globalThis.__buildAssetsURL = El, globalThis.__publicAssetsURL = Dp;
globalThis.$fetch || (globalThis.$fetch = Lb.create({
    baseURL: Nb()
}));
"global" in globalThis || (globalThis.global = globalThis);

function yc(e, t = {}, n) {
    for (const r in e) {
        const s = e[r],
            i = n ? `${n}:${r}` : r;
        typeof s == "object" && s !== null ? yc(s, t, i) : typeof s == "function" && (t[i] = s)
    }
    return t
}
const Hb = {
        run: e => e()
    },
    Ub = () => Hb,
    jp = typeof console.createTask < "u" ? console.createTask : Ub;

function qb(e, t) {
    const n = t.shift(),
        r = jp(n);
    return e.reduce((s, i) => s.then(() => r.run(() => i(...t))), Promise.resolve())
}

function Wb(e, t) {
    const n = t.shift(),
        r = jp(n);
    return Promise.all(e.map(s => r.run(() => s(...t))))
}

function Da(e, t) {
    for (const n of [...e]) n(t)
}
class Kb {
    constructor() {
        this._hooks = {}, this._before = void 0, this._after = void 0, this._deprecatedMessages = void 0, this._deprecatedHooks = {}, this.hook = this.hook.bind(this), this.callHook = this.callHook.bind(this), this.callHookWith = this.callHookWith.bind(this)
    }
    hook(t, n, r = {}) {
        if (!t || typeof n != "function") return () => {};
        const s = t;
        let i;
        for (; this._deprecatedHooks[t];) i = this._deprecatedHooks[t], t = i.to;
        if (i && !r.allowDeprecated) {
            let o = i.message;
            o || (o = `${s} hook has been deprecated` + (i.to ? `, please use ${i.to}` : "")), this._deprecatedMessages || (this._deprecatedMessages = new Set), this._deprecatedMessages.has(o) || (console.warn(o), this._deprecatedMessages.add(o))
        }
        if (!n.name) try {
            Object.defineProperty(n, "name", {
                get: () => "_" + t.replace(/\W+/g, "_") + "_hook_cb",
                configurable: !0
            })
        } catch {}
        return this._hooks[t] = this._hooks[t] || [], this._hooks[t].push(n), () => {
            n && (this.removeHook(t, n), n = void 0)
        }
    }
    hookOnce(t, n) {
        let r, s = (...i) => (typeof r == "function" && r(), r = void 0, s = void 0, n(...i));
        return r = this.hook(t, s), r
    }
    removeHook(t, n) {
        if (this._hooks[t]) {
            const r = this._hooks[t].indexOf(n);
            r !== -1 && this._hooks[t].splice(r, 1), this._hooks[t].length === 0 && delete this._hooks[t]
        }
    }
    deprecateHook(t, n) {
        this._deprecatedHooks[t] = typeof n == "string" ? {
            to: n
        } : n;
        const r = this._hooks[t] || [];
        delete this._hooks[t];
        for (const s of r) this.hook(t, s)
    }
    deprecateHooks(t) {
        Object.assign(this._deprecatedHooks, t);
        for (const n in t) this.deprecateHook(n, t[n])
    }
    addHooks(t) {
        const n = yc(t),
            r = Object.keys(n).map(s => this.hook(s, n[s]));
        return () => {
            for (const s of r.splice(0, r.length)) s()
        }
    }
    removeHooks(t) {
        const n = yc(t);
        for (const r in n) this.removeHook(r, n[r])
    }
    removeAllHooks() {
        for (const t in this._hooks) delete this._hooks[t]
    }
    callHook(t, ...n) {
        return n.unshift(t), this.callHookWith(qb, t, ...n)
    }
    callHookParallel(t, ...n) {
        return n.unshift(t), this.callHookWith(Wb, t, ...n)
    }
    callHookWith(t, n, ...r) {
        const s = this._before || this._after ? {
            name: n,
            args: r,
            context: {}
        } : void 0;
        this._before && Da(this._before, s);
        const i = t(n in this._hooks ? [...this._hooks[n]] : [], r);
        return i instanceof Promise ? i.finally(() => {
            this._after && s && Da(this._after, s)
        }) : (this._after && s && Da(this._after, s), i)
    }
    beforeEach(t) {
        return this._before = this._before || [], this._before.push(t), () => {
            if (this._before !== void 0) {
                const n = this._before.indexOf(t);
                n !== -1 && this._before.splice(n, 1)
            }
        }
    }
    afterEach(t) {
        return this._after = this._after || [], this._after.push(t), () => {
            if (this._after !== void 0) {
                const n = this._after.indexOf(t);
                n !== -1 && this._after.splice(n, 1)
            }
        }
    }
}

function Vp() {
    return new Kb
}

function zb(e = {}) {
    let t, n = !1;
    const r = o => {
        if (t && t !== o) throw new Error("Context conflict")
    };
    let s;
    if (e.asyncContext) {
        const o = e.AsyncLocalStorage || globalThis.AsyncLocalStorage;
        o ? s = new o : console.warn("[unctx] `AsyncLocalStorage` is not provided.")
    }
    const i = () => {
        if (s) {
            const o = s.getStore();
            if (o !== void 0) return o
        }
        return t
    };
    return {
        use: () => {
            const o = i();
            if (o === void 0) throw new Error("Context is not available");
            return o
        },
        tryUse: () => i(),
        set: (o, a) => {
            a || r(o), t = o, n = !0
        },
        unset: () => {
            t = void 0, n = !1
        },
        call: (o, a) => {
            r(o), t = o;
            try {
                return s ? s.run(o, a) : a()
            } finally {
                n || (t = void 0)
            }
        },
        async callAsync(o, a) {
            t = o;
            const c = () => {
                    t = o
                },
                l = () => t === o ? c : void 0;
            vc.add(l);
            try {
                const u = s ? s.run(o, a) : a();
                return n || (t = void 0), await u
            } finally {
                vc.delete(l)
            }
        }
    }
}

function Gb(e = {}) {
    const t = {};
    return {
        get(n, r = {}) {
            return t[n] || (t[n] = zb({ ...e,
                ...r
            })), t[n]
        }
    }
}
const jo = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof global < "u" ? global : typeof window < "u" ? window : {},
    uf = "__unctx__",
    Yb = jo[uf] || (jo[uf] = Gb()),
    Jb = (e, t = {}) => Yb.get(e, t),
    ff = "__unctx_async_handlers__",
    vc = jo[ff] || (jo[ff] = new Set);

function Ir(e) {
    const t = [];
    for (const s of vc) {
        const i = s();
        i && t.push(i)
    }
    const n = () => {
        for (const s of t) s()
    };
    let r = e();
    return r && typeof r == "object" && "catch" in r && (r = r.catch(s => {
        throw n(), s
    })), [r, n]
}
const _c = !1,
    Xb = !0,
    Qb = !1,
    df = {
        id: "__nuxt-loader"
    },
    Zb = {
        componentName: "NuxtLink",
        prefetch: !0,
        prefetchOn: {
            visibility: !0
        }
    },
    en = {
        deep: !1
    },
    ew = void 0,
    tw = {},
    nw = "#__nuxt",
    Lp = "nuxt-app",
    hf = 36e5,
    rw = "vite:preloadError";

function Fp(e = Lp) {
    return Jb(e, {
        asyncContext: !1
    })
}
const sw = "__nuxt_plugin";

function iw(e) {
    var s;
    let t = 0;
    const n = {
        _id: e.id || Lp || "nuxt-app",
        _scope: xv(),
        provide: void 0,
        globalName: "nuxt",
        versions: {
            get nuxt() {
                return "3.17.7"
            },
            get vue() {
                return n.vueApp.version
            }
        },
        payload: Tn({ ...((s = e.ssrContext) == null ? void 0 : s.payload) || {},
            data: Tn({}),
            state: zt({}),
            once: new Set,
            _errors: Tn({})
        }),
        static: {
            data: {}
        },
        runWithContext(i) {
            return n._scope.active && !Ii() ? n._scope.run(() => pf(n, i)) : pf(n, i)
        },
        isHydrating: !0,
        deferHydration() {
            if (!n.isHydrating) return () => {};
            t++;
            let i = !1;
            return () => {
                if (!i && (i = !0, t--, t === 0)) return n.isHydrating = !1, n.callHook("app:suspense:resolve")
            }
        },
        _asyncDataPromises: {},
        _asyncData: Tn({}),
        _payloadRevivers: {},
        ...e
    }; {
        const i = window.__NUXT__;
        if (i)
            for (const o in i) switch (o) {
                case "data":
                case "state":
                case "_errors":
                    Object.assign(n.payload[o], i[o]);
                    break;
                default:
                    n.payload[o] = i[o]
            }
    }
    n.hooks = Vp(), n.hook = n.hooks.hook, n.callHook = n.hooks.callHook, n.provide = (i, o) => {
        const a = "$" + i;
        to(n, a, o), to(n.vueApp.config.globalProperties, a, o)
    }, to(n.vueApp, "$nuxt", n), to(n.vueApp.config.globalProperties, "$nuxt", n); {
        window.addEventListener(rw, o => {
            n.callHook("app:chunkError", {
                error: o.payload
            }), o.payload.message.includes("Unable to preload CSS") && o.preventDefault()
        }), window.useNuxtApp || (window.useNuxtApp = xe);
        const i = n.hook("app:error", (...o) => {
            console.error("[nuxt] error caught during app initialization", ...o)
        });
        n.hook("app:mounted", i)
    }
    const r = n.payload.config;
    return n.provide("config", r), n
}

function ow(e, t) {
    t.hooks && e.hooks.addHooks(t.hooks)
}
async function aw(e, t) {
    if (typeof t == "function") {
        const {
            provide: n
        } = await e.runWithContext(() => t(e)) || {};
        if (n && typeof n == "object")
            for (const r in n) e.provide(r, n[r])
    }
}
async function cw(e, t) {
    const n = new Set,
        r = [],
        s = [],
        i = [];
    let o = 0;
    async function a(c) {
        var u;
        const l = ((u = c.dependsOn) == null ? void 0 : u.filter(f => t.some(d => d._name === f) && !n.has(f))) ? ? [];
        if (l.length > 0) r.push([new Set(l), c]);
        else {
            const f = aw(e, c).then(async () => {
                c._name && (n.add(c._name), await Promise.all(r.map(async ([d, h]) => {
                    d.has(c._name) && (d.delete(c._name), d.size === 0 && (o++, await a(h)))
                })))
            });
            c.parallel ? s.push(f.catch(d => i.push(d))) : await f
        }
    }
    for (const c of t) ow(e, c);
    for (const c of t) await a(c);
    if (await Promise.all(s), o)
        for (let c = 0; c < o; c++) await Promise.all(s);
    if (i.length) throw i[0]
}

function Tt(e) {
    if (typeof e == "function") return e;
    const t = e._name || e.name;
    return delete e.name, Object.assign(e.setup || (() => {}), e, {
        [sw]: !0,
        _name: t
    })
}

function pf(e, t, n) {
    const r = () => t();
    return Fp(e._id).set(e), e.vueApp.runWithContext(r)
}

function lw(e) {
    var n;
    let t;
    return Es() && (t = (n = St()) == null ? void 0 : n.appContext.app.$nuxt), t || (t = Fp(e).tryUse()), t || null
}

function xe(e) {
    const t = lw(e);
    if (!t) throw new Error("[nuxt] instance unavailable");
    return t
}

function xs(e) {
    return xe().$config
}

function to(e, t, n) {
    Object.defineProperty(e, t, {
        get: () => n
    })
}

function uw(e, t) {
    return {
        ctx: {
            table: e
        },
        matchAll: n => Bp(n, e)
    }
}

function Np(e) {
    const t = {};
    for (const n in e) t[n] = n === "dynamic" ? new Map(Object.entries(e[n]).map(([r, s]) => [r, Np(s)])) : new Map(Object.entries(e[n]));
    return t
}

function fw(e) {
    return uw(Np(e))
}

function Bp(e, t, n) {
    e.endsWith("/") && (e = e.slice(0, -1) || "/");
    const r = [];
    for (const [i, o] of mf(t.wildcard))(e === i || e.startsWith(i + "/")) && r.push(o);
    for (const [i, o] of mf(t.dynamic))
        if (e.startsWith(i + "/")) {
            const a = "/" + e.slice(i.length).split("/").splice(2).join("/");
            r.push(...Bp(a, o))
        }
    const s = t.static.get(e);
    return s && r.push(s), r.filter(Boolean)
}

function mf(e) {
    return [...e.entries()].sort((t, n) => t[0].length - n[0].length)
}

function ja(e) {
    if (e === null || typeof e != "object") return !1;
    const t = Object.getPrototypeOf(e);
    return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0
}

function bc(e, t, n = ".", r) {
    if (!ja(t)) return bc(e, {}, n, r);
    const s = Object.assign({}, t);
    for (const i in e) {
        if (i === "__proto__" || i === "constructor") continue;
        const o = e[i];
        o != null && (r && r(s, i, o, n) || (Array.isArray(o) && Array.isArray(s[i]) ? s[i] = [...o, ...s[i]] : ja(o) && ja(s[i]) ? s[i] = bc(o, s[i], (n ? `${n}.` : "") + i.toString(), r) : s[i] = o))
    }
    return s
}

function dw(e) {
    return (...t) => t.reduce((n, r) => bc(n, r, "", e), {})
}
const ji = dw();

function hw(e, t) {
    try {
        return t in e
    } catch {
        return !1
    }
}
class wc extends Error {
    constructor(n, r = {}) {
        super(n, r);
        J(this, "statusCode", 500);
        J(this, "fatal", !1);
        J(this, "unhandled", !1);
        J(this, "statusMessage");
        J(this, "data");
        J(this, "cause");
        r.cause && !this.cause && (this.cause = r.cause)
    }
    toJSON() {
        const n = {
            message: this.message,
            statusCode: Sc(this.statusCode, 500)
        };
        return this.statusMessage && (n.statusMessage = Hp(this.statusMessage)), this.data !== void 0 && (n.data = this.data), n
    }
}
J(wc, "__h3_error__", !0);

function pw(e) {
    if (typeof e == "string") return new wc(e);
    if (mw(e)) return e;
    const t = new wc(e.message ? ? e.statusMessage ? ? "", {
        cause: e.cause || e
    });
    if (hw(e, "stack")) try {
        Object.defineProperty(t, "stack", {
            get() {
                return e.stack
            }
        })
    } catch {
        try {
            t.stack = e.stack
        } catch {}
    }
    if (e.data && (t.data = e.data), e.statusCode ? t.statusCode = Sc(e.statusCode, t.statusCode) : e.status && (t.statusCode = Sc(e.status, t.statusCode)), e.statusMessage ? t.statusMessage = e.statusMessage : e.statusText && (t.statusMessage = e.statusText), t.statusMessage) {
        const n = t.statusMessage;
        Hp(t.statusMessage) !== n && console.warn("[h3] Please prefer using `message` for longer error messages instead of `statusMessage`. In the future, `statusMessage` will be sanitized by default.")
    }
    return e.fatal !== void 0 && (t.fatal = e.fatal), e.unhandled !== void 0 && (t.unhandled = e.unhandled), t
}

function mw(e) {
    var t;
    return ((t = e == null ? void 0 : e.constructor) == null ? void 0 : t.__h3_error__) === !0
}
const gw = /[^\u0009\u0020-\u007E]/g;

function Hp(e = "") {
    return e.replace(gw, "")
}

function Sc(e, t = 200) {
    return !e || (typeof e == "string" && (e = Number.parseInt(e, 10)), e < 100 || e > 999) ? t : e
}
const yw = Symbol("layout-meta"),
    Vi = Symbol("route"),
    at = () => {
        var e;
        return (e = xe()) == null ? void 0 : e.$router
    },
    xl = () => Es() ? tt(Vi, xe()._route) : xe()._route;
const vw = () => {
        try {
            if (xe()._processingMiddleware) return !0
        } catch {
            return !1
        }
        return !1
    },
    Cl = (e, t) => {
        e || (e = "/");
        const n = typeof e == "string" ? e : "path" in e ? Tc(e) : at().resolve(e).href;
        if (t != null && t.open) {
            const {
                target: c = "_blank",
                windowFeatures: l = {}
            } = t.open, u = Object.entries(l).filter(([f, d]) => d !== void 0).map(([f, d]) => `${f.toLowerCase()}=${d}`).join(", ");
            return open(n, c, u), Promise.resolve()
        }
        const r = Wt(n, {
                acceptRelative: !0
            }),
            s = (t == null ? void 0 : t.external) || r;
        if (s) {
            if (!(t != null && t.external)) throw new Error("Navigating to an external URL is not allowed by default. Use `navigateTo(url, { external: true })`.");
            const {
                protocol: c
            } = new URL(n, window.location.href);
            if (c && pb(c)) throw new Error(`Cannot navigate to a URL with '${c}' protocol.`)
        }
        const i = vw();
        if (!s && i) {
            if (t != null && t.replace) {
                if (typeof e == "string") {
                    const {
                        pathname: c,
                        search: l,
                        hash: u
                    } = Sl(e);
                    return {
                        path: c,
                        ...l && {
                            query: wl(l)
                        },
                        ...u && {
                            hash: u
                        },
                        replace: !0
                    }
                }
                return { ...e,
                    replace: !0
                }
            }
            return e
        }
        const o = at(),
            a = xe();
        return s ? (a._scope.stop(), t != null && t.replace ? location.replace(n) : location.href = n, i ? a.isHydrating ? new Promise(() => {}) : !1 : Promise.resolve()) : t != null && t.replace ? o.replace(e) : o.push(e)
    };

function Tc(e) {
    return Ip(e.path || "", e.query || {}) + (e.hash || "")
}
const Up = "__nuxt_error",
    ca = () => dl(xe().payload, "error"),
    gr = e => {
        const t = er(e);
        try {
            const n = xe(),
                r = ca();
            n.hooks.callHook("app:error", t), r.value || (r.value = t)
        } catch {
            throw t
        }
        return t
    },
    qp = async (e = {}) => {
        const t = xe(),
            n = ca();
        t.callHook("app:error:cleared", e), e.redirect && await at().replace(e.redirect), n.value = ew
    },
    Wp = e => !!e && typeof e == "object" && Up in e,
    er = e => {
        const t = pw(e);
        return Object.defineProperty(t, Up, {
            value: !0,
            configurable: !1,
            writable: !1
        }), t
    };

function gf(e) {
    const t = bw(e),
        n = new ArrayBuffer(t.length),
        r = new DataView(n);
    for (let s = 0; s < n.byteLength; s++) r.setUint8(s, t.charCodeAt(s));
    return n
}
const _w = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

function bw(e) {
    e.length % 4 === 0 && (e = e.replace(/==?$/, ""));
    let t = "",
        n = 0,
        r = 0;
    for (let s = 0; s < e.length; s++) n <<= 6, n |= _w.indexOf(e[s]), r += 6, r === 24 && (t += String.fromCharCode((n & 16711680) >> 16), t += String.fromCharCode((n & 65280) >> 8), t += String.fromCharCode(n & 255), n = r = 0);
    return r === 12 ? (n >>= 4, t += String.fromCharCode(n)) : r === 18 && (n >>= 2, t += String.fromCharCode((n & 65280) >> 8), t += String.fromCharCode(n & 255)), t
}
const ww = -1,
    Sw = -2,
    Tw = -3,
    Ew = -4,
    xw = -5,
    Cw = -6;

function Aw(e, t) {
    return Rw(JSON.parse(e), t)
}

function Rw(e, t) {
    if (typeof e == "number") return s(e, !0);
    if (!Array.isArray(e) || e.length === 0) throw new Error("Invalid input");
    const n = e,
        r = Array(n.length);

    function s(i, o = !1) {
        if (i === ww) return;
        if (i === Tw) return NaN;
        if (i === Ew) return 1 / 0;
        if (i === xw) return -1 / 0;
        if (i === Cw) return -0;
        if (o) throw new Error("Invalid input");
        if (i in r) return r[i];
        const a = n[i];
        if (!a || typeof a != "object") r[i] = a;
        else if (Array.isArray(a))
            if (typeof a[0] == "string") {
                const c = a[0],
                    l = t == null ? void 0 : t[c];
                if (l) return r[i] = l(s(a[1]));
                switch (c) {
                    case "Date":
                        r[i] = new Date(a[1]);
                        break;
                    case "Set":
                        const u = new Set;
                        r[i] = u;
                        for (let h = 1; h < a.length; h += 1) u.add(s(a[h]));
                        break;
                    case "Map":
                        const f = new Map;
                        r[i] = f;
                        for (let h = 1; h < a.length; h += 2) f.set(s(a[h]), s(a[h + 1]));
                        break;
                    case "RegExp":
                        r[i] = new RegExp(a[1], a[2]);
                        break;
                    case "Object":
                        r[i] = Object(a[1]);
                        break;
                    case "BigInt":
                        r[i] = BigInt(a[1]);
                        break;
                    case "null":
                        const d = Object.create(null);
                        r[i] = d;
                        for (let h = 1; h < a.length; h += 2) d[a[h]] = s(a[h + 1]);
                        break;
                    case "Int8Array":
                    case "Uint8Array":
                    case "Uint8ClampedArray":
                    case "Int16Array":
                    case "Uint16Array":
                    case "Int32Array":
                    case "Uint32Array":
                    case "Float32Array":
                    case "Float64Array":
                    case "BigInt64Array":
                    case "BigUint64Array":
                        {
                            const h = globalThis[c],
                                m = a[1],
                                p = gf(m),
                                _ = new h(p);r[i] = _;
                            break
                        }
                    case "ArrayBuffer":
                        {
                            const h = a[1],
                                m = gf(h);r[i] = m;
                            break
                        }
                    default:
                        throw new Error(`Unknown type ${c}`)
                }
            } else {
                const c = new Array(a.length);
                r[i] = c;
                for (let l = 0; l < a.length; l += 1) {
                    const u = a[l];
                    u !== Sw && (c[l] = s(u))
                }
            }
        else {
            const c = {};
            r[i] = c;
            for (const l in a) {
                const u = a[l];
                c[l] = s(u)
            }
        }
        return r[i]
    }
    return s(0)
}
const Ow = new Set(["link", "style", "script", "noscript"]),
    Iw = new Set(["title", "titleTemplate", "script", "style", "noscript"]),
    yf = new Set(["base", "meta", "link", "style", "script", "noscript"]),
    Pw = new Set(["title", "base", "htmlAttrs", "bodyAttrs", "meta", "link", "style", "script", "noscript"]),
    Mw = new Set(["base", "title", "titleTemplate", "bodyAttrs", "htmlAttrs", "templateParams"]),
    kw = new Set(["key", "tagPosition", "tagPriority", "tagDuplicateStrategy", "innerHTML", "textContent", "processTemplateParams"]),
    $w = new Set(["templateParams", "htmlAttrs", "bodyAttrs"]),
    Al = new Set(["theme-color", "google-site-verification", "og", "article", "book", "profile", "twitter", "author"]),
    ci = {
        META: new Set(["twitter"]),
        OG: new Set(["og", "book", "article", "profile", "fb"]),
        MEDIA: new Set(["ogImage", "ogVideo", "ogAudio", "twitterImage"]),
        HTTP_EQUIV: new Set(["contentType", "defaultStyle", "xUaCompatible"])
    },
    Dw = {
        articleExpirationTime: "article:expiration_time",
        articleModifiedTime: "article:modified_time",
        articlePublishedTime: "article:published_time",
        bookReleaseDate: "book:release_date",
        fbAppId: "fb:app_id",
        ogAudioSecureUrl: "og:audio:secure_url",
        ogAudioUrl: "og:audio",
        ogImageSecureUrl: "og:image:secure_url",
        ogImageUrl: "og:image",
        ogSiteName: "og:site_name",
        ogVideoSecureUrl: "og:video:secure_url",
        ogVideoUrl: "og:video",
        profileFirstName: "profile:first_name",
        profileLastName: "profile:last_name",
        profileUsername: "profile:username",
        msapplicationConfig: "msapplication-Config",
        msapplicationTileColor: "msapplication-TileColor",
        msapplicationTileImage: "msapplication-TileImage"
    },
    Kp = {
        appleItunesApp: {
            unpack: {
                entrySeparator: ", ",
                resolve: ({
                    key: e,
                    value: t
                }) => `${En(e)}=${t}`
            }
        },
        refresh: {
            metaKey: "http-equiv",
            unpack: {
                entrySeparator: ";",
                resolve: ({
                    key: e,
                    value: t
                }) => e === "seconds" ? `${t}` : void 0
            }
        },
        robots: {
            unpack: {
                entrySeparator: ", ",
                resolve: ({
                    key: e,
                    value: t
                }) => typeof t == "boolean" ? En(e) : `${En(e)}:${t}`
            }
        },
        contentSecurityPolicy: {
            metaKey: "http-equiv",
            unpack: {
                entrySeparator: "; ",
                resolve: ({
                    key: e,
                    value: t
                }) => `${En(e)} ${t}`
            }
        },
        charset: {}
    };

function En(e) {
    const t = e.replace(/([A-Z])/g, "-$1").toLowerCase(),
        n = t.indexOf("-");
    return n === -1 ? t : ci.META.has(t.slice(0, n)) || ci.OG.has(t.slice(0, n)) ? e.replace(/([A-Z])/g, ":$1").toLowerCase() : t
}

function zp(e) {
    return Object.fromEntries(Object.entries(e).filter(([t, n]) => String(n) !== "false" && t))
}

function Ec(e) {
    return Array.isArray(e) ? e.map(Ec) : !e || typeof e != "object" ? e : Object.fromEntries(Object.entries(e).map(([t, n]) => [En(t), Ec(n)]))
}

function Gp(e, t = {}) {
    const {
        entrySeparator: n = "",
        keyValueSeparator: r = "",
        wrapValue: s,
        resolve: i
    } = t;
    return Object.entries(e).map(([o, a]) => {
        if (i) {
            const l = i({
                key: o,
                value: a
            });
            if (l !== void 0) return l
        }
        const c = typeof a == "object" ? Gp(a, t) : typeof a == "number" ? a.toString() : typeof a == "string" && s ? `${s}${a.replace(new RegExp(s,"g"),`\\${s}`)}${s}` : a;
        return `${o}${r}${c}`
    }).join(n)
}

function vf(e, t) {
    const n = zp(t),
        r = En(e),
        s = Yp(r);
    if (!Al.has(r)) return [{
        [s]: r,
        ...n
    }];
    const i = Object.fromEntries(Object.entries(n).map(([o, a]) => [`${e}${o==="url"?"":`${o[0].toUpperCase()}${o.slice(1)}`}`, a]));
    return Vo(i || {}).sort((o, a) => {
        var c, l;
        return (((c = o[s]) == null ? void 0 : c.length) || 0) - (((l = a[s]) == null ? void 0 : l.length) || 0)
    })
}

function Yp(e) {
    var r;
    if (((r = Kp[e]) == null ? void 0 : r.metaKey) === "http-equiv" || ci.HTTP_EQUIV.has(e)) return "http-equiv";
    const t = En(e),
        n = t.indexOf(":");
    return n === -1 ? "name" : ci.OG.has(t.slice(0, n)) ? "property" : "name"
}

function jw(e) {
    return Dw[e] || En(e)
}

function Vw(e, t) {
    var n;
    return t === "refresh" ? `${e.seconds};url=${e.url}` : Gp(Ec(e), {
        keyValueSeparator: "=",
        entrySeparator: ", ",
        resolve: ({
            value: r,
            key: s
        }) => r === null ? "" : typeof r == "boolean" ? s : void 0,
        ...(n = Kp[t]) == null ? void 0 : n.unpack
    })
}

function Vo(e) {
    const t = [],
        n = {};
    for (const [s, i] of Object.entries(e)) {
        if (Array.isArray(i)) {
            if (s === "themeColor") {
                i.forEach(o => {
                    typeof o == "object" && o !== null && t.push({
                        name: "theme-color",
                        ...o
                    })
                });
                continue
            }
            for (const o of i)
                if (typeof o == "object" && o !== null) {
                    const a = [],
                        c = [];
                    for (const [l, u] of Object.entries(o)) {
                        const f = `${s}${l==="url"?"":`:${l}`}`,
                            d = Vo({
                                [f]: u
                            });
                        (l === "url" ? a : c).push(...d)
                    }
                    t.push(...a, ...c)
                } else t.push(...typeof o == "string" ? Vo({
                    [s]: o
                }) : vf(s, o));
            continue
        }
        if (typeof i == "object" && i)
            if (ci.MEDIA.has(s)) {
                const o = s.startsWith("twitter") ? "twitter" : "og",
                    a = s.replace(/^(og|twitter)/, "").toLowerCase(),
                    c = o === "twitter" ? "name" : "property";
                i.url && t.push({
                    [c]: `${o}:${a}`,
                    content: i.url
                }), i.secureUrl && t.push({
                    [c]: `${o}:${a}:secure_url`,
                    content: i.secureUrl
                });
                for (const [l, u] of Object.entries(i)) l !== "url" && l !== "secureUrl" && t.push({
                    [c]: `${o}:${a}:${l}`,
                    content: u
                })
            } else Al.has(En(s)) ? t.push(...vf(s, i)) : n[s] = zp(i);
        else n[s] = i
    }
    const r = Object.entries(n).map(([s, i]) => {
        if (s === "charset") return {
            charset: i === null ? "_null" : i
        };
        const o = Yp(s),
            a = jw(s),
            c = i === null ? "_null" : typeof i == "object" ? Vw(i, s) : typeof i == "number" ? i.toString() : i;
        return o === "http-equiv" ? {
            "http-equiv": a,
            content: c
        } : {
            [o]: a,
            content: c
        }
    });
    return [...t, ...r].map(s => "content" in s && s.content === "_null" ? { ...s,
        content: null
    } : s)
}
const Lw = {
        key: "flatMeta",
        hooks: {
            "entries:normalize": e => {
                const t = [];
                e.tags = e.tags.map(n => n.tag !== "_flatMeta" ? n : (t.push(Vo(n.props).map(r => ({ ...n,
                    tag: "meta",
                    props: r
                }))), !1)).filter(Boolean).concat(...t)
            }
        }
    },
    Fw = ["name", "property", "http-equiv"],
    Nw = new Set(["viewport", "description", "keywords", "robots"]);

function Jp(e) {
    const t = e.split(":");
    return t.length ? Al.has(t[1]) : !1
}

function xc(e) {
    const {
        props: t,
        tag: n
    } = e;
    if (Mw.has(n)) return n;
    if (n === "link" && t.rel === "canonical") return "canonical";
    if (t.charset) return "charset";
    if (e.tag === "meta") {
        for (const r of Fw)
            if (t[r] !== void 0) {
                const s = t[r],
                    i = s.includes(":"),
                    o = Nw.has(s),
                    c = !(i || o) && e.key ? `:key:${e.key}` : "";
                return `${n}:${s}${c}`
            }
    }
    if (e.key) return `${n}:key:${e.key}`;
    if (t.id) return `${n}:id:${t.id}`;
    if (Iw.has(n)) {
        const r = e.textContent || e.innerHTML;
        if (r) return `${n}:content:${r}`
    }
}

function _f(e) {
    const t = e._h || e._d;
    if (t) return t;
    const n = e.textContent || e.innerHTML;
    return n || `${e.tag}:${Object.entries(e.props).map(([r,s])=>`${r}:${String(s)}`).join(",")}`
}

function Lo(e, t, n) {
    typeof e === "function" && (!n || n !== "titleTemplate" && !(n[0] === "o" && n[1] === "n")) && (e = e());
    let s;
    if (t && (s = t(n, e)), Array.isArray(s)) return s.map(i => Lo(i, t));
    if ((s == null ? void 0 : s.constructor) === Object) {
        const i = {};
        for (const o of Object.keys(s)) i[o] = Lo(s[o], t, o);
        return i
    }
    return s
}

function Bw(e, t) {
    const n = e === "style" ? new Map : new Set;

    function r(s) {
        const i = s.trim();
        if (i)
            if (e === "style") {
                const [o, ...a] = i.split(":").map(c => c.trim());
                o && a.length && n.set(o, a.join(":"))
            } else i.split(" ").filter(Boolean).forEach(o => n.add(o))
    }
    return typeof t == "string" ? e === "style" ? t.split(";").forEach(r) : r(t) : Array.isArray(t) ? t.forEach(s => r(s)) : t && typeof t == "object" && Object.entries(t).forEach(([s, i]) => {
        i && i !== "false" && (e === "style" ? n.set(s.trim(), i) : r(s))
    }), n
}

function Xp(e, t) {
    return e.props = e.props || {}, t && Object.entries(t).forEach(([n, r]) => {
        if (r === null) {
            e.props[n] = null;
            return
        }
        if (n === "class" || n === "style") {
            e.props[n] = Bw(n, r);
            return
        }
        if (kw.has(n)) {
            if (["textContent", "innerHTML"].includes(n) && typeof r == "object") {
                let o = t.type;
                if (t.type || (o = "application/json"), !(o != null && o.endsWith("json")) && o !== "speculationrules") return;
                t.type = o, e.props.type = o, e[n] = JSON.stringify(r)
            } else e[n] = r;
            return
        }
        const s = String(r),
            i = n.startsWith("data-");
        s === "true" || s === "" ? e.props[n] = i ? s : !0 : !r && i && s === "false" ? e.props[n] = "false" : r !== void 0 && (e.props[n] = r)
    }), e
}

function Hw(e, t) {
    const n = typeof t == "object" && typeof t != "function" ? t : {
            [e === "script" || e === "noscript" || e === "style" ? "innerHTML" : "textContent"]: t
        },
        r = Xp({
            tag: e,
            props: {}
        }, n);
    return r.key && Ow.has(r.tag) && (r.props["data-hid"] = r._h = r.key), r.tag === "script" && typeof r.innerHTML == "object" && (r.innerHTML = JSON.stringify(r.innerHTML), r.props.type = r.props.type || "application/json"), Array.isArray(r.props.content) ? r.props.content.map(s => ({ ...r,
        props: { ...r.props,
            content: s
        }
    })) : r
}

function Uw(e, t) {
    if (!e) return [];
    typeof e == "function" && (e = e());
    const n = (s, i) => {
        for (let o = 0; o < t.length; o++) i = t[o](s, i);
        return i
    };
    e = n(void 0, e);
    const r = [];
    return e = Lo(e, n), Object.entries(e || {}).forEach(([s, i]) => {
        if (i !== void 0)
            for (const o of Array.isArray(i) ? i : [i]) r.push(Hw(s, o))
    }), r.flat()
}
const bf = (e, t) => e._w === t._w ? e._p - t._p : e._w - t._w,
    wf = {
        base: -10,
        title: 10
    },
    qw = {
        critical: -8,
        high: -1,
        low: 2
    },
    Sf = {
        meta: {
            "content-security-policy": -30,
            charset: -20,
            viewport: -15
        },
        link: {
            preconnect: 20,
            stylesheet: 60,
            preload: 70,
            modulepreload: 70,
            prefetch: 90,
            "dns-prefetch": 90,
            prerender: 90
        },
        script: {
            async: 30,
            defer: 80,
            sync: 50
        },
        style: {
            imported: 40,
            sync: 60
        }
    },
    Ww = /@import/,
    Ds = e => e === "" || e === !0;

function Kw(e, t) {
    var i;
    if (typeof t.tagPriority == "number") return t.tagPriority;
    let n = 100;
    const r = qw[t.tagPriority] || 0,
        s = e.resolvedOptions.disableCapoSorting ? {
            link: {},
            script: {},
            style: {}
        } : Sf;
    if (t.tag in wf) n = wf[t.tag];
    else if (t.tag === "meta") {
        const o = t.props["http-equiv"] === "content-security-policy" ? "content-security-policy" : t.props.charset ? "charset" : t.props.name === "viewport" ? "viewport" : null;
        o && (n = Sf.meta[o])
    } else t.tag === "link" && t.props.rel ? n = s.link[t.props.rel] : t.tag === "script" ? Ds(t.props.async) ? n = s.script.async : t.props.src && !Ds(t.props.defer) && !Ds(t.props.async) && t.props.type !== "module" && !((i = t.props.type) != null && i.endsWith("json")) ? n = s.script.sync : Ds(t.props.defer) && t.props.src && !Ds(t.props.async) && (n = s.script.defer) : t.tag === "style" && (n = t.innerHTML && Ww.test(t.innerHTML) ? s.style.imported : s.style.sync);
    return (n || 100) + r
}

function Tf(e, t) {
    const n = typeof t == "function" ? t(e) : t,
        r = n.key || String(e.plugins.size + 1);
    e.plugins.get(r) || (e.plugins.set(r, n), e.hooks.addHooks(n.hooks || {}))
}

function zw(e = {}) {
    var a;
    const t = Vp();
    t.addHooks(e.hooks || {});
    const n = !e.document,
        r = new Map,
        s = new Map,
        i = new Set,
        o = {
            _entryCount: 1,
            plugins: s,
            dirty: !1,
            resolvedOptions: e,
            hooks: t,
            ssr: n,
            entries: r,
            headEntries() {
                return [...r.values()]
            },
            use: c => Tf(o, c),
            push(c, l) {
                const u = { ...l || {}
                };
                delete u.head;
                const f = u._index ? ? o._entryCount++,
                    d = {
                        _i: f,
                        input: c,
                        options: u
                    },
                    h = {
                        _poll(m = !1) {
                            o.dirty = !0, !m && i.add(f), t.callHook("entries:updated", o)
                        },
                        dispose() {
                            r.delete(f) && o.invalidate()
                        },
                        patch(m) {
                            (!u.mode || u.mode === "server" && n || u.mode === "client" && !n) && (d.input = m, r.set(f, d), h._poll())
                        }
                    };
                return h.patch(c), h
            },
            async resolveTags() {
                var h;
                const c = {
                    tagMap: new Map,
                    tags: [],
                    entries: [...o.entries.values()]
                };
                for (await t.callHook("entries:resolve", c); i.size;) {
                    const m = i.values().next().value;
                    i.delete(m);
                    const p = r.get(m);
                    if (p) {
                        const _ = {
                            tags: Uw(p.input, e.propResolvers || []).map(y => Object.assign(y, p.options)),
                            entry: p
                        };
                        await t.callHook("entries:normalize", _), p._tags = _.tags.map((y, w) => (y._w = Kw(o, y), y._p = (p._i << 10) + w, y._d = xc(y), y))
                    }
                }
                let l = !1;
                c.entries.flatMap(m => (m._tags || []).map(p => ({ ...p,
                    props: { ...p.props
                    }
                }))).sort(bf).reduce((m, p) => {
                    const _ = String(p._d || p._p);
                    if (!m.has(_)) return m.set(_, p);
                    const y = m.get(_);
                    if (((p == null ? void 0 : p.tagDuplicateStrategy) || ($w.has(p.tag) ? "merge" : null) || (p.key && p.key === y.key ? "merge" : null)) === "merge") {
                        const g = { ...y.props
                        };
                        Object.entries(p.props).forEach(([v, b]) => g[v] = v === "style" ? new Map([...y.props.style || new Map, ...b]) : v === "class" ? new Set([...y.props.class || new Set, ...b]) : b), m.set(_, { ...p,
                            props: g
                        })
                    } else p._p >> 10 === y._p >> 10 && p.tag === "meta" && Jp(_) ? (m.set(_, Object.assign([...Array.isArray(y) ? y : [y], p], p)), l = !0) : (p._w === y._w ? p._p > y._p : (p == null ? void 0 : p._w) < (y == null ? void 0 : y._w)) && m.set(_, p);
                    return m
                }, c.tagMap);
                const u = c.tagMap.get("title"),
                    f = c.tagMap.get("titleTemplate");
                if (o._title = u == null ? void 0 : u.textContent, f) {
                    const m = f == null ? void 0 : f.textContent;
                    if (o._titleTemplate = m, m) {
                        let p = typeof m == "function" ? m(u == null ? void 0 : u.textContent) : m;
                        typeof p == "string" && !o.plugins.has("template-params") && (p = p.replace("%s", (u == null ? void 0 : u.textContent) || "")), u ? p === null ? c.tagMap.delete("title") : c.tagMap.set("title", { ...u,
                            textContent: p
                        }) : (f.tag = "title", f.textContent = p)
                    }
                }
                c.tags = Array.from(c.tagMap.values()), l && (c.tags = c.tags.flat().sort(bf)), await t.callHook("tags:beforeResolve", c), await t.callHook("tags:resolve", c), await t.callHook("tags:afterResolve", c);
                const d = [];
                for (const m of c.tags) {
                    const {
                        innerHTML: p,
                        tag: _,
                        props: y
                    } = m;
                    if (Pw.has(_) && !(Object.keys(y).length === 0 && !m.innerHTML && !m.textContent) && !(_ === "meta" && !y.content && !y["http-equiv"] && !y.charset)) {
                        if (_ === "script" && p) {
                            if ((h = y.type) != null && h.endsWith("json")) {
                                const w = typeof p == "string" ? p : JSON.stringify(p);
                                m.innerHTML = w.replace(/</g, "\\u003C")
                            } else typeof p == "string" && (m.innerHTML = p.replace(new RegExp(`</${_}`, "g"), `<\\/${_}`));
                            m._d = xc(m)
                        }
                        d.push(m)
                    }
                }
                return d
            },
            invalidate() {
                for (const c of r.values()) i.add(c._i);
                o.dirty = !0, t.callHook("entries:updated", o)
            }
        };
    return ((e == null ? void 0 : e.plugins) || []).forEach(c => Tf(o, c)), o.hooks.callHook("init", o), (a = e.init) == null || a.forEach(c => c && o.push(c)), o
}
const Gw = (e, t) => Be(t) ? Re(t) : t,
    Rl = "usehead";

function Yw(e) {
    return {
        install(n) {
            n.config.globalProperties.$unhead = e, n.config.globalProperties.$head = e, n.provide(Rl, e)
        }
    }.install
}

function Qp() {
    if (Es()) {
        const e = tt(Rl);
        if (!e) throw new Error("useHead() was called without provide context, ensure you call it through the setup() function.");
        return e
    }
    throw new Error("useHead() was called without provide context, ensure you call it through the setup() function.")
}

function Zp(e, t = {}) {
    const n = t.head || Qp();
    return n.ssr ? n.push(e || {}, t) : Jw(n, e, t)
}

function Jw(e, t, n = {}) {
    const r = de(!1);
    let s;
    return $i(() => {
        const o = r.value ? {} : Lo(t, Gw);
        s ? s.patch(o) : s = e.push(o, n)
    }), St() && (ar(() => {
        s.dispose()
    }), gl(() => {
        r.value = !0
    }), ml(() => {
        r.value = !1
    })), s
}

function Xw(e = {}, t = {}) {
    (t.head || Qp()).use(Lw);
    const {
        title: r,
        titleTemplate: s,
        ...i
    } = e;
    return Zp({
        title: r,
        titleTemplate: s,
        _flatMeta: i
    }, t)
}

function em(e) {
    var n;
    const t = e || xe();
    return ((n = t.ssrContext) == null ? void 0 : n.head) || t.runWithContext(() => {
        if (Es()) {
            const r = tt(Rl);
            if (!r) throw new Error("[nuxt] [unhead] Missing Unhead instance.");
            return r
        }
    })
}

function Qw(e, t = {}) {
    const n = em(t.nuxt);
    return Zp(e, {
        head: n,
        ...t
    })
}

function TM(e, t = {}) {
    const n = em(t.nuxt);
    return Xw(e, {
        head: n,
        ...t
    })
}
const Zw = "modulepreload",
    e1 = function(e, t) {
        return new URL(e, t).href
    },
    Ef = {},
    ce = function(t, n, r) {
        let s = Promise.resolve();
        if (n && n.length > 0) {
            let o = function(u) {
                return Promise.all(u.map(f => Promise.resolve(f).then(d => ({
                    status: "fulfilled",
                    value: d
                }), d => ({
                    status: "rejected",
                    reason: d
                }))))
            };
            const a = document.getElementsByTagName("link"),
                c = document.querySelector("meta[property=csp-nonce]"),
                l = (c == null ? void 0 : c.nonce) || (c == null ? void 0 : c.getAttribute("nonce"));
            s = o(n.map(u => {
                if (u = e1(u, r), u in Ef) return;
                Ef[u] = !0;
                const f = u.endsWith(".css"),
                    d = f ? '[rel="stylesheet"]' : "";
                if (!!r)
                    for (let p = a.length - 1; p >= 0; p--) {
                        const _ = a[p];
                        if (_.href === u && (!f || _.rel === "stylesheet")) return
                    } else if (document.querySelector(`link[href="${u}"]${d}`)) return;
                const m = document.createElement("link");
                if (m.rel = f ? "stylesheet" : Zw, f || (m.as = "script"), m.crossOrigin = "", m.href = u, l && m.setAttribute("nonce", l), document.head.appendChild(m), f) return new Promise((p, _) => {
                    m.addEventListener("load", p), m.addEventListener("error", () => _(new Error(`Unable to preload CSS for ${u}`)))
                })
            }))
        }

        function i(o) {
            const a = new Event("vite:preloadError", {
                cancelable: !0
            });
            if (a.payload = o, window.dispatchEvent(a), !a.defaultPrevented) throw o
        }
        return s.then(o => {
            for (const a of o || []) a.status === "rejected" && i(a.reason);
            return t().catch(i)
        })
    };
let fo, ho;

function t1() {
    return fo = $fetch(El(`builds/meta/${xs().app.buildId}.json`), {
        responseType: "json"
    }), fo.then(e => {
        ho = fw(e.matcher)
    }).catch(e => {
        console.error("[nuxt] Error fetching app manifest.", e)
    }), fo
}

function tm() {
    return fo || t1()
}
async function nm(e) {
    const t = typeof e == "string" ? e : e.path;
    if (await tm(), !ho) return console.error("[nuxt] Error creating app manifest matcher.", ho), {};
    try {
        return ji({}, ...ho.matchAll(t).reverse())
    } catch (n) {
        return console.error("[nuxt] Error matching route rules.", n), {}
    }
}
async function n1(e) {
    return null
}
let dr = null;
async function r1() {
    var r;
    if (dr) return dr;
    const e = document.getElementById("__NUXT_DATA__");
    if (!e) return {};
    const t = await s1(e.textContent || ""),
        n = e.dataset.src ? await n1(e.dataset.src) : void 0;
    return dr = { ...t,
        ...n,
        ...window.__NUXT__
    }, (r = dr.config) != null && r.public && (dr.config.public = zt(dr.config.public)), dr
}
async function s1(e) {
    return await Aw(e, xe()._payloadRevivers)
}

function i1(e, t) {
    xe()._payloadRevivers[e] = t
}
const o1 = [
        ["NuxtError", e => er(e)],
        ["EmptyShallowRef", e => Ut(e === "_" ? void 0 : e === "0n" ? BigInt(0) : ko(e))],
        ["EmptyRef", e => de(e === "_" ? void 0 : e === "0n" ? BigInt(0) : ko(e))],
        ["ShallowRef", e => Ut(e)],
        ["ShallowReactive", e => Tn(e)],
        ["Ref", e => de(e)],
        ["Reactive", e => zt(e)]
    ],
    a1 = Tt({
        name: "nuxt:revive-payload:client",
        order: -30,
        async setup(e) {
            let t, n;
            for (const [r, s] of o1) i1(r, s);
            Object.assign(e.payload, ([t, n] = Ir(() => e.runWithContext(r1)), t = await t, n(), t)), window.__NUXT__ = e.payload
        }
    });
async function Ol(e, t = {}) {
    const n = t.document || e.resolvedOptions.document;
    if (!n || !e.dirty) return;
    const r = {
        shouldRender: !0,
        tags: []
    };
    if (await e.hooks.callHook("dom:beforeRender", r), !!r.shouldRender) return e._domUpdatePromise || (e._domUpdatePromise = new Promise(async s => {
        var h;
        const i = new Map,
            o = new Promise(m => {
                e.resolveTags().then(p => {
                    m(p.map(_ => {
                        const y = i.get(_._d) || 0,
                            w = {
                                tag: _,
                                id: (y ? `${_._d}:${y}` : _._d) || _f(_),
                                shouldRender: !0
                            };
                        return _._d && Jp(_._d) && i.set(_._d, y + 1), w
                    }))
                })
            });
        let a = e._dom;
        if (!a) {
            a = {
                title: n.title,
                elMap: new Map().set("htmlAttrs", n.documentElement).set("bodyAttrs", n.body)
            };
            for (const m of ["body", "head"]) {
                const p = (h = n[m]) == null ? void 0 : h.children;
                for (const _ of p) {
                    const y = _.tagName.toLowerCase();
                    if (!yf.has(y)) continue;
                    const w = Xp({
                        tag: y,
                        props: {}
                    }, {
                        innerHTML: _.innerHTML,
                        ..._.getAttributeNames().reduce((g, v) => (g[v] = _.getAttribute(v), g), {}) || {}
                    });
                    if (w.key = _.getAttribute("data-hid") || void 0, w._d = xc(w) || _f(w), a.elMap.has(w._d)) {
                        let g = 1,
                            v = w._d;
                        for (; a.elMap.has(v);) v = `${w._d}:${g++}`;
                        a.elMap.set(v, _)
                    } else a.elMap.set(w._d, _)
                }
            }
        }
        a.pendingSideEffects = { ...a.sideEffects
        }, a.sideEffects = {};

        function c(m, p, _) {
            const y = `${m}:${p}`;
            a.sideEffects[y] = _, delete a.pendingSideEffects[y]
        }

        function l({
            id: m,
            $el: p,
            tag: _
        }) {
            const y = _.tag.endsWith("Attrs");
            a.elMap.set(m, p), y || (_.textContent && _.textContent !== p.textContent && (p.textContent = _.textContent), _.innerHTML && _.innerHTML !== p.innerHTML && (p.innerHTML = _.innerHTML), c(m, "el", () => {
                p == null || p.remove(), a.elMap.delete(m)
            }));
            for (const w in _.props) {
                if (!Object.prototype.hasOwnProperty.call(_.props, w)) continue;
                const g = _.props[w];
                if (w.startsWith("on") && typeof g == "function") {
                    const b = p == null ? void 0 : p.dataset;
                    if (b && b[`${w}fired`]) {
                        const C = w.slice(0, -5);
                        g.call(p, new Event(C.substring(2)))
                    }
                    p.getAttribute(`data-${w}`) !== "" && ((_.tag === "bodyAttrs" ? n.defaultView : p).addEventListener(w.substring(2), g.bind(p)), p.setAttribute(`data-${w}`, ""));
                    continue
                }
                const v = `attr:${w}`;
                if (w === "class") {
                    if (!g) continue;
                    for (const b of g) y && c(m, `${v}:${b}`, () => p.classList.remove(b)), !p.classList.contains(b) && p.classList.add(b)
                } else if (w === "style") {
                    if (!g) continue;
                    for (const [b, C] of g) c(m, `${v}:${b}`, () => {
                        p.style.removeProperty(b)
                    }), p.style.setProperty(b, C)
                } else g !== !1 && g !== null && (p.getAttribute(w) !== g && p.setAttribute(w, g === !0 ? "" : String(g)), y && c(m, v, () => p.removeAttribute(w)))
            }
        }
        const u = [],
            f = {
                bodyClose: void 0,
                bodyOpen: void 0,
                head: void 0
            },
            d = await o;
        for (const m of d) {
            const {
                tag: p,
                shouldRender: _,
                id: y
            } = m;
            if (_) {
                if (p.tag === "title") {
                    n.title = p.textContent, c("title", "", () => n.title = a.title);
                    continue
                }
                m.$el = m.$el || a.elMap.get(y), m.$el ? l(m) : yf.has(p.tag) && u.push(m)
            }
        }
        for (const m of u) {
            const p = m.tag.tagPosition || "head";
            m.$el = n.createElement(m.tag.tag), l(m), f[p] = f[p] || n.createDocumentFragment(), f[p].appendChild(m.$el)
        }
        for (const m of d) await e.hooks.callHook("dom:renderTag", m, n, c);
        f.head && n.head.appendChild(f.head), f.bodyOpen && n.body.insertBefore(f.bodyOpen, n.body.firstChild), f.bodyClose && n.body.appendChild(f.bodyClose);
        for (const m in a.pendingSideEffects) a.pendingSideEffects[m]();
        e._dom = a, await e.hooks.callHook("dom:rendered", {
            renders: d
        }), s()
    }).finally(() => {
        e._domUpdatePromise = void 0, e.dirty = !1
    })), e._domUpdatePromise
}

function c1(e = {}) {
    var r, s, i;
    const t = ((r = e.domOptions) == null ? void 0 : r.render) || Ol;
    e.document = e.document || (typeof window < "u" ? document : void 0);
    const n = ((i = (s = e.document) == null ? void 0 : s.head.querySelector('script[id="unhead:payload"]')) == null ? void 0 : i.innerHTML) || !1;
    return zw({ ...e,
        plugins: [...e.plugins || [], {
            key: "client",
            hooks: {
                "entries:updated": t
            }
        }],
        init: [n ? JSON.parse(n) : !1, ...e.init || []]
    })
}

function l1(e, t) {
    let n = 0;
    return () => {
        const r = ++n;
        t(() => {
            n === r && e()
        })
    }
}

function u1(e = {}) {
    const t = c1({
        domOptions: {
            render: l1(() => Ol(t), n => setTimeout(n, 0))
        },
        ...e
    });
    return t.install = Yw(t), t
}
const f1 = {
        disableDefaults: !0
    },
    d1 = Tt({
        name: "nuxt:head",
        enforce: "pre",
        setup(e) {
            const t = u1(f1);
            e.vueApp.use(t); {
                let n = !0;
                const r = async () => {
                    n = !1, await Ol(t)
                };
                t.hooks.hook("dom:beforeRender", s => {
                    s.shouldRender = !n
                }), e.hooks.hook("page:start", () => {
                    n = !0
                }), e.hooks.hook("page:finish", () => {
                    e.isHydrating || r()
                }), e.hooks.hook("app:error", r), e.hooks.hook("app:suspense:resolve", r)
            }
        }
    });
/*!
 * vue-router v4.5.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */
const Wr = typeof document < "u";

function rm(e) {
    return typeof e == "object" || "displayName" in e || "props" in e || "__vccOpts" in e
}

function h1(e) {
    return e.__esModule || e[Symbol.toStringTag] === "Module" || e.default && rm(e.default)
}
const be = Object.assign;

function Va(e, t) {
    const n = {};
    for (const r in t) {
        const s = t[r];
        n[r] = Kt(s) ? s.map(e) : e(s)
    }
    return n
}
const zs = () => {},
    Kt = Array.isArray,
    sm = /#/g,
    p1 = /&/g,
    m1 = /\//g,
    g1 = /=/g,
    y1 = /\?/g,
    im = /\+/g,
    v1 = /%5B/g,
    _1 = /%5D/g,
    om = /%5E/g,
    b1 = /%60/g,
    am = /%7B/g,
    w1 = /%7C/g,
    cm = /%7D/g,
    S1 = /%20/g;

function Il(e) {
    return encodeURI("" + e).replace(w1, "|").replace(v1, "[").replace(_1, "]")
}

function T1(e) {
    return Il(e).replace(am, "{").replace(cm, "}").replace(om, "^")
}

function Cc(e) {
    return Il(e).replace(im, "%2B").replace(S1, "+").replace(sm, "%23").replace(p1, "%26").replace(b1, "`").replace(am, "{").replace(cm, "}").replace(om, "^")
}

function E1(e) {
    return Cc(e).replace(g1, "%3D")
}

function x1(e) {
    return Il(e).replace(sm, "%23").replace(y1, "%3F")
}

function C1(e) {
    return e == null ? "" : x1(e).replace(m1, "%2F")
}

function li(e) {
    try {
        return decodeURIComponent("" + e)
    } catch {}
    return "" + e
}
const A1 = /\/$/,
    R1 = e => e.replace(A1, "");

function La(e, t, n = "/") {
    let r, s = {},
        i = "",
        o = "";
    const a = t.indexOf("#");
    let c = t.indexOf("?");
    return a < c && a >= 0 && (c = -1), c > -1 && (r = t.slice(0, c), i = t.slice(c + 1, a > -1 ? a : t.length), s = e(i)), a > -1 && (r = r || t.slice(0, a), o = t.slice(a, t.length)), r = M1(r ? ? t, n), {
        fullPath: r + (i && "?") + i + o,
        path: r,
        query: s,
        hash: li(o)
    }
}

function O1(e, t) {
    const n = t.query ? e(t.query) : "";
    return t.path + (n && "?") + n + (t.hash || "")
}

function xf(e, t) {
    return !t || !e.toLowerCase().startsWith(t.toLowerCase()) ? e : e.slice(t.length) || "/"
}

function I1(e, t, n) {
    const r = t.matched.length - 1,
        s = n.matched.length - 1;
    return r > -1 && r === s && ps(t.matched[r], n.matched[s]) && lm(t.params, n.params) && e(t.query) === e(n.query) && t.hash === n.hash
}

function ps(e, t) {
    return (e.aliasOf || e) === (t.aliasOf || t)
}

function lm(e, t) {
    if (Object.keys(e).length !== Object.keys(t).length) return !1;
    for (const n in e)
        if (!P1(e[n], t[n])) return !1;
    return !0
}

function P1(e, t) {
    return Kt(e) ? Cf(e, t) : Kt(t) ? Cf(t, e) : e === t
}

function Cf(e, t) {
    return Kt(t) ? e.length === t.length && e.every((n, r) => n === t[r]) : e.length === 1 && e[0] === t
}

function M1(e, t) {
    if (e.startsWith("/")) return e;
    if (!e) return t;
    const n = t.split("/"),
        r = e.split("/"),
        s = r[r.length - 1];
    (s === ".." || s === ".") && r.push("");
    let i = n.length - 1,
        o, a;
    for (o = 0; o < r.length; o++)
        if (a = r[o], a !== ".")
            if (a === "..") i > 1 && i--;
            else break;
    return n.slice(0, i).join("/") + "/" + r.slice(o).join("/")
}
const Mt = {
    path: "/",
    name: void 0,
    params: {},
    query: {},
    hash: "",
    fullPath: "/",
    matched: [],
    meta: {},
    redirectedFrom: void 0
};
var ui;
(function(e) {
    e.pop = "pop", e.push = "push"
})(ui || (ui = {}));
var Gs;
(function(e) {
    e.back = "back", e.forward = "forward", e.unknown = ""
})(Gs || (Gs = {}));

function k1(e) {
    if (!e)
        if (Wr) {
            const t = document.querySelector("base");
            e = t && t.getAttribute("href") || "/", e = e.replace(/^\w+:\/\/[^\/]+/, "")
        } else e = "/";
    return e[0] !== "/" && e[0] !== "#" && (e = "/" + e), R1(e)
}
const $1 = /^[^#]+#/;

function D1(e, t) {
    return e.replace($1, "#") + t
}

function j1(e, t) {
    const n = document.documentElement.getBoundingClientRect(),
        r = e.getBoundingClientRect();
    return {
        behavior: t.behavior,
        left: r.left - n.left - (t.left || 0),
        top: r.top - n.top - (t.top || 0)
    }
}
const la = () => ({
    left: window.scrollX,
    top: window.scrollY
});

function V1(e) {
    let t;
    if ("el" in e) {
        const n = e.el,
            r = typeof n == "string" && n.startsWith("#"),
            s = typeof n == "string" ? r ? document.getElementById(n.slice(1)) : document.querySelector(n) : n;
        if (!s) return;
        t = j1(s, e)
    } else t = e;
    "scrollBehavior" in document.documentElement.style ? window.scrollTo(t) : window.scrollTo(t.left != null ? t.left : window.scrollX, t.top != null ? t.top : window.scrollY)
}

function Af(e, t) {
    return (history.state ? history.state.position - t : -1) + e
}
const Ac = new Map;

function L1(e, t) {
    Ac.set(e, t)
}

function F1(e) {
    const t = Ac.get(e);
    return Ac.delete(e), t
}
let N1 = () => location.protocol + "//" + location.host;

function um(e, t) {
    const {
        pathname: n,
        search: r,
        hash: s
    } = t, i = e.indexOf("#");
    if (i > -1) {
        let a = s.includes(e.slice(i)) ? e.slice(i).length : 1,
            c = s.slice(a);
        return c[0] !== "/" && (c = "/" + c), xf(c, "")
    }
    return xf(n, e) + r + s
}

function B1(e, t, n, r) {
    let s = [],
        i = [],
        o = null;
    const a = ({
        state: d
    }) => {
        const h = um(e, location),
            m = n.value,
            p = t.value;
        let _ = 0;
        if (d) {
            if (n.value = h, t.value = d, o && o === m) {
                o = null;
                return
            }
            _ = p ? d.position - p.position : 0
        } else r(h);
        s.forEach(y => {
            y(n.value, m, {
                delta: _,
                type: ui.pop,
                direction: _ ? _ > 0 ? Gs.forward : Gs.back : Gs.unknown
            })
        })
    };

    function c() {
        o = n.value
    }

    function l(d) {
        s.push(d);
        const h = () => {
            const m = s.indexOf(d);
            m > -1 && s.splice(m, 1)
        };
        return i.push(h), h
    }

    function u() {
        const {
            history: d
        } = window;
        d.state && d.replaceState(be({}, d.state, {
            scroll: la()
        }), "")
    }

    function f() {
        for (const d of i) d();
        i = [], window.removeEventListener("popstate", a), window.removeEventListener("beforeunload", u)
    }
    return window.addEventListener("popstate", a), window.addEventListener("beforeunload", u, {
        passive: !0
    }), {
        pauseListeners: c,
        listen: l,
        destroy: f
    }
}

function Rf(e, t, n, r = !1, s = !1) {
    return {
        back: e,
        current: t,
        forward: n,
        replaced: r,
        position: window.history.length,
        scroll: s ? la() : null
    }
}

function H1(e) {
    const {
        history: t,
        location: n
    } = window, r = {
        value: um(e, n)
    }, s = {
        value: t.state
    };
    s.value || i(r.value, {
        back: null,
        current: r.value,
        forward: null,
        position: t.length - 1,
        replaced: !0,
        scroll: null
    }, !0);

    function i(c, l, u) {
        const f = e.indexOf("#"),
            d = f > -1 ? (n.host && document.querySelector("base") ? e : e.slice(f)) + c : N1() + e + c;
        try {
            t[u ? "replaceState" : "pushState"](l, "", d), s.value = l
        } catch (h) {
            console.error(h), n[u ? "replace" : "assign"](d)
        }
    }

    function o(c, l) {
        const u = be({}, t.state, Rf(s.value.back, c, s.value.forward, !0), l, {
            position: s.value.position
        });
        i(c, u, !0), r.value = c
    }

    function a(c, l) {
        const u = be({}, s.value, t.state, {
            forward: c,
            scroll: la()
        });
        i(u.current, u, !0);
        const f = be({}, Rf(r.value, c, null), {
            position: u.position + 1
        }, l);
        i(c, f, !1), r.value = c
    }
    return {
        location: r,
        state: s,
        push: a,
        replace: o
    }
}

function fm(e) {
    e = k1(e);
    const t = H1(e),
        n = B1(e, t.state, t.location, t.replace);

    function r(i, o = !0) {
        o || n.pauseListeners(), history.go(i)
    }
    const s = be({
        location: "",
        base: e,
        go: r,
        createHref: D1.bind(null, e)
    }, t, n);
    return Object.defineProperty(s, "location", {
        enumerable: !0,
        get: () => t.location.value
    }), Object.defineProperty(s, "state", {
        enumerable: !0,
        get: () => t.state.value
    }), s
}

function U1(e) {
    return e = location.host ? e || location.pathname + location.search : "", e.includes("#") || (e += "#"), fm(e)
}

function q1(e) {
    return typeof e == "string" || e && typeof e == "object"
}

function dm(e) {
    return typeof e == "string" || typeof e == "symbol"
}
const hm = Symbol("");
var Of;
(function(e) {
    e[e.aborted = 4] = "aborted", e[e.cancelled = 8] = "cancelled", e[e.duplicated = 16] = "duplicated"
})(Of || (Of = {}));

function ms(e, t) {
    return be(new Error, {
        type: e,
        [hm]: !0
    }, t)
}

function hn(e, t) {
    return e instanceof Error && hm in e && (t == null || !!(e.type & t))
}
const If = "[^/]+?",
    W1 = {
        sensitive: !1,
        strict: !1,
        start: !0,
        end: !0
    },
    K1 = /[.+*?^${}()[\]/\\]/g;

function z1(e, t) {
    const n = be({}, W1, t),
        r = [];
    let s = n.start ? "^" : "";
    const i = [];
    for (const l of e) {
        const u = l.length ? [] : [90];
        n.strict && !l.length && (s += "/");
        for (let f = 0; f < l.length; f++) {
            const d = l[f];
            let h = 40 + (n.sensitive ? .25 : 0);
            if (d.type === 0) f || (s += "/"), s += d.value.replace(K1, "\\$&"), h += 40;
            else if (d.type === 1) {
                const {
                    value: m,
                    repeatable: p,
                    optional: _,
                    regexp: y
                } = d;
                i.push({
                    name: m,
                    repeatable: p,
                    optional: _
                });
                const w = y || If;
                if (w !== If) {
                    h += 10;
                    try {
                        new RegExp(`(${w})`)
                    } catch (v) {
                        throw new Error(`Invalid custom RegExp for param "${m}" (${w}): ` + v.message)
                    }
                }
                let g = p ? `((?:${w})(?:/(?:${w}))*)` : `(${w})`;
                f || (g = _ && l.length < 2 ? `(?:/${g})` : "/" + g), _ && (g += "?"), s += g, h += 20, _ && (h += -8), p && (h += -20), w === ".*" && (h += -50)
            }
            u.push(h)
        }
        r.push(u)
    }
    if (n.strict && n.end) {
        const l = r.length - 1;
        r[l][r[l].length - 1] += .7000000000000001
    }
    n.strict || (s += "/?"), n.end ? s += "$" : n.strict && !s.endsWith("/") && (s += "(?:/|$)");
    const o = new RegExp(s, n.sensitive ? "" : "i");

    function a(l) {
        const u = l.match(o),
            f = {};
        if (!u) return null;
        for (let d = 1; d < u.length; d++) {
            const h = u[d] || "",
                m = i[d - 1];
            f[m.name] = h && m.repeatable ? h.split("/") : h
        }
        return f
    }

    function c(l) {
        let u = "",
            f = !1;
        for (const d of e) {
            (!f || !u.endsWith("/")) && (u += "/"), f = !1;
            for (const h of d)
                if (h.type === 0) u += h.value;
                else if (h.type === 1) {
                const {
                    value: m,
                    repeatable: p,
                    optional: _
                } = h, y = m in l ? l[m] : "";
                if (Kt(y) && !p) throw new Error(`Provided param "${m}" is an array but it is not repeatable (* or + modifiers)`);
                const w = Kt(y) ? y.join("/") : y;
                if (!w)
                    if (_) d.length < 2 && (u.endsWith("/") ? u = u.slice(0, -1) : f = !0);
                    else throw new Error(`Missing required param "${m}"`);
                u += w
            }
        }
        return u || "/"
    }
    return {
        re: o,
        score: r,
        keys: i,
        parse: a,
        stringify: c
    }
}

function G1(e, t) {
    let n = 0;
    for (; n < e.length && n < t.length;) {
        const r = t[n] - e[n];
        if (r) return r;
        n++
    }
    return e.length < t.length ? e.length === 1 && e[0] === 80 ? -1 : 1 : e.length > t.length ? t.length === 1 && t[0] === 80 ? 1 : -1 : 0
}

function pm(e, t) {
    let n = 0;
    const r = e.score,
        s = t.score;
    for (; n < r.length && n < s.length;) {
        const i = G1(r[n], s[n]);
        if (i) return i;
        n++
    }
    if (Math.abs(s.length - r.length) === 1) {
        if (Pf(r)) return 1;
        if (Pf(s)) return -1
    }
    return s.length - r.length
}

function Pf(e) {
    const t = e[e.length - 1];
    return e.length > 0 && t[t.length - 1] < 0
}
const Y1 = {
        type: 0,
        value: ""
    },
    J1 = /[a-zA-Z0-9_]/;

function X1(e) {
    if (!e) return [
        []
    ];
    if (e === "/") return [
        [Y1]
    ];
    if (!e.startsWith("/")) throw new Error(`Invalid path "${e}"`);

    function t(h) {
        throw new Error(`ERR (${n})/"${l}": ${h}`)
    }
    let n = 0,
        r = n;
    const s = [];
    let i;

    function o() {
        i && s.push(i), i = []
    }
    let a = 0,
        c, l = "",
        u = "";

    function f() {
        l && (n === 0 ? i.push({
            type: 0,
            value: l
        }) : n === 1 || n === 2 || n === 3 ? (i.length > 1 && (c === "*" || c === "+") && t(`A repeatable param (${l}) must be alone in its segment. eg: '/:ids+.`), i.push({
            type: 1,
            value: l,
            regexp: u,
            repeatable: c === "*" || c === "+",
            optional: c === "*" || c === "?"
        })) : t("Invalid state to consume buffer"), l = "")
    }

    function d() {
        l += c
    }
    for (; a < e.length;) {
        if (c = e[a++], c === "\\" && n !== 2) {
            r = n, n = 4;
            continue
        }
        switch (n) {
            case 0:
                c === "/" ? (l && f(), o()) : c === ":" ? (f(), n = 1) : d();
                break;
            case 4:
                d(), n = r;
                break;
            case 1:
                c === "(" ? n = 2 : J1.test(c) ? d() : (f(), n = 0, c !== "*" && c !== "?" && c !== "+" && a--);
                break;
            case 2:
                c === ")" ? u[u.length - 1] == "\\" ? u = u.slice(0, -1) + c : n = 3 : u += c;
                break;
            case 3:
                f(), n = 0, c !== "*" && c !== "?" && c !== "+" && a--, u = "";
                break;
            default:
                t("Unknown state");
                break
        }
    }
    return n === 2 && t(`Unfinished custom RegExp for param "${l}"`), f(), o(), s
}

function Q1(e, t, n) {
    const r = z1(X1(e.path), n),
        s = be(r, {
            record: e,
            parent: t,
            children: [],
            alias: []
        });
    return t && !s.record.aliasOf == !t.record.aliasOf && t.children.push(s), s
}

function Z1(e, t) {
    const n = [],
        r = new Map;
    t = Df({
        strict: !1,
        end: !0,
        sensitive: !1
    }, t);

    function s(f) {
        return r.get(f)
    }

    function i(f, d, h) {
        const m = !h,
            p = kf(f);
        p.aliasOf = h && h.record;
        const _ = Df(t, f),
            y = [p];
        if ("alias" in f) {
            const v = typeof f.alias == "string" ? [f.alias] : f.alias;
            for (const b of v) y.push(kf(be({}, p, {
                components: h ? h.record.components : p.components,
                path: b,
                aliasOf: h ? h.record : p
            })))
        }
        let w, g;
        for (const v of y) {
            const {
                path: b
            } = v;
            if (d && b[0] !== "/") {
                const C = d.record.path,
                    P = C[C.length - 1] === "/" ? "" : "/";
                v.path = d.record.path + (b && P + b)
            }
            if (w = Q1(v, d, _), h ? h.alias.push(w) : (g = g || w, g !== w && g.alias.push(w), m && f.name && !$f(w) && o(f.name)), mm(w) && c(w), p.children) {
                const C = p.children;
                for (let P = 0; P < C.length; P++) i(C[P], w, h && h.children[P])
            }
            h = h || w
        }
        return g ? () => {
            o(g)
        } : zs
    }

    function o(f) {
        if (dm(f)) {
            const d = r.get(f);
            d && (r.delete(f), n.splice(n.indexOf(d), 1), d.children.forEach(o), d.alias.forEach(o))
        } else {
            const d = n.indexOf(f);
            d > -1 && (n.splice(d, 1), f.record.name && r.delete(f.record.name), f.children.forEach(o), f.alias.forEach(o))
        }
    }

    function a() {
        return n
    }

    function c(f) {
        const d = nS(f, n);
        n.splice(d, 0, f), f.record.name && !$f(f) && r.set(f.record.name, f)
    }

    function l(f, d) {
        let h, m = {},
            p, _;
        if ("name" in f && f.name) {
            if (h = r.get(f.name), !h) throw ms(1, {
                location: f
            });
            _ = h.record.name, m = be(Mf(d.params, h.keys.filter(g => !g.optional).concat(h.parent ? h.parent.keys.filter(g => g.optional) : []).map(g => g.name)), f.params && Mf(f.params, h.keys.map(g => g.name))), p = h.stringify(m)
        } else if (f.path != null) p = f.path, h = n.find(g => g.re.test(p)), h && (m = h.parse(p), _ = h.record.name);
        else {
            if (h = d.name ? r.get(d.name) : n.find(g => g.re.test(d.path)), !h) throw ms(1, {
                location: f,
                currentLocation: d
            });
            _ = h.record.name, m = be({}, d.params, f.params), p = h.stringify(m)
        }
        const y = [];
        let w = h;
        for (; w;) y.unshift(w.record), w = w.parent;
        return {
            name: _,
            path: p,
            params: m,
            matched: y,
            meta: tS(y)
        }
    }
    e.forEach(f => i(f));

    function u() {
        n.length = 0, r.clear()
    }
    return {
        addRoute: i,
        resolve: l,
        removeRoute: o,
        clearRoutes: u,
        getRoutes: a,
        getRecordMatcher: s
    }
}

function Mf(e, t) {
    const n = {};
    for (const r of t) r in e && (n[r] = e[r]);
    return n
}

function kf(e) {
    const t = {
        path: e.path,
        redirect: e.redirect,
        name: e.name,
        meta: e.meta || {},
        aliasOf: e.aliasOf,
        beforeEnter: e.beforeEnter,
        props: eS(e),
        children: e.children || [],
        instances: {},
        leaveGuards: new Set,
        updateGuards: new Set,
        enterCallbacks: {},
        components: "components" in e ? e.components || null : e.component && {
            default: e.component
        }
    };
    return Object.defineProperty(t, "mods", {
        value: {}
    }), t
}

function eS(e) {
    const t = {},
        n = e.props || !1;
    if ("component" in e) t.default = n;
    else
        for (const r in e.components) t[r] = typeof n == "object" ? n[r] : n;
    return t
}

function $f(e) {
    for (; e;) {
        if (e.record.aliasOf) return !0;
        e = e.parent
    }
    return !1
}

function tS(e) {
    return e.reduce((t, n) => be(t, n.meta), {})
}

function Df(e, t) {
    const n = {};
    for (const r in e) n[r] = r in t ? t[r] : e[r];
    return n
}

function nS(e, t) {
    let n = 0,
        r = t.length;
    for (; n !== r;) {
        const i = n + r >> 1;
        pm(e, t[i]) < 0 ? r = i : n = i + 1
    }
    const s = rS(e);
    return s && (r = t.lastIndexOf(s, r - 1)), r
}

function rS(e) {
    let t = e;
    for (; t = t.parent;)
        if (mm(t) && pm(e, t) === 0) return t
}

function mm({
    record: e
}) {
    return !!(e.name || e.components && Object.keys(e.components).length || e.redirect)
}

function sS(e) {
    const t = {};
    if (e === "" || e === "?") return t;
    const r = (e[0] === "?" ? e.slice(1) : e).split("&");
    for (let s = 0; s < r.length; ++s) {
        const i = r[s].replace(im, " "),
            o = i.indexOf("="),
            a = li(o < 0 ? i : i.slice(0, o)),
            c = o < 0 ? null : li(i.slice(o + 1));
        if (a in t) {
            let l = t[a];
            Kt(l) || (l = t[a] = [l]), l.push(c)
        } else t[a] = c
    }
    return t
}

function jf(e) {
    let t = "";
    for (let n in e) {
        const r = e[n];
        if (n = E1(n), r == null) {
            r !== void 0 && (t += (t.length ? "&" : "") + n);
            continue
        }(Kt(r) ? r.map(i => i && Cc(i)) : [r && Cc(r)]).forEach(i => {
            i !== void 0 && (t += (t.length ? "&" : "") + n, i != null && (t += "=" + i))
        })
    }
    return t
}

function iS(e) {
    const t = {};
    for (const n in e) {
        const r = e[n];
        r !== void 0 && (t[n] = Kt(r) ? r.map(s => s == null ? null : "" + s) : r == null ? r : "" + r)
    }
    return t
}
const gm = Symbol(""),
    Vf = Symbol(""),
    Pl = Symbol(""),
    ym = Symbol(""),
    Rc = Symbol("");

function js() {
    let e = [];

    function t(r) {
        return e.push(r), () => {
            const s = e.indexOf(r);
            s > -1 && e.splice(s, 1)
        }
    }

    function n() {
        e = []
    }
    return {
        add: t,
        list: () => e.slice(),
        reset: n
    }
}

function oS(e, t, n) {
    const r = () => {
        e[t].delete(n)
    };
    ki(r), gl(r), ml(() => {
        e[t].add(n)
    }), e[t].add(n)
}

function EM(e) {
    const t = tt(gm, {}).value;
    t && oS(t, "leaveGuards", e)
}

function qn(e, t, n, r, s, i = o => o()) {
    const o = r && (r.enterCallbacks[s] = r.enterCallbacks[s] || []);
    return () => new Promise((a, c) => {
        const l = d => {
                d === !1 ? c(ms(4, {
                    from: n,
                    to: t
                })) : d instanceof Error ? c(d) : q1(d) ? c(ms(2, {
                    from: t,
                    to: d
                })) : (o && r.enterCallbacks[s] === o && typeof d == "function" && o.push(d), a())
            },
            u = i(() => e.call(r && r.instances[s], t, n, l));
        let f = Promise.resolve(u);
        e.length < 3 && (f = f.then(l)), f.catch(d => c(d))
    })
}

function Fa(e, t, n, r, s = i => i()) {
    const i = [];
    for (const o of e)
        for (const a in o.components) {
            let c = o.components[a];
            if (!(t !== "beforeRouteEnter" && !o.instances[a]))
                if (rm(c)) {
                    const u = (c.__vccOpts || c)[t];
                    u && i.push(qn(u, n, r, o, a, s))
                } else {
                    let l = c();
                    i.push(() => l.then(u => {
                        if (!u) throw new Error(`Couldn't resolve component "${a}" at "${o.path}"`);
                        const f = h1(u) ? u.default : u;
                        o.mods[a] = u, o.components[a] = f;
                        const h = (f.__vccOpts || f)[t];
                        return h && qn(h, n, r, o, a, s)()
                    }))
                }
        }
    return i
}

function Lf(e) {
    const t = tt(Pl),
        n = tt(ym),
        r = le(() => {
            const c = K(e.to);
            return t.resolve(c)
        }),
        s = le(() => {
            const {
                matched: c
            } = r.value, {
                length: l
            } = c, u = c[l - 1], f = n.matched;
            if (!u || !f.length) return -1;
            const d = f.findIndex(ps.bind(null, u));
            if (d > -1) return d;
            const h = Ff(c[l - 2]);
            return l > 1 && Ff(u) === h && f[f.length - 1].path !== h ? f.findIndex(ps.bind(null, c[l - 2])) : d
        }),
        i = le(() => s.value > -1 && fS(n.params, r.value.params)),
        o = le(() => s.value > -1 && s.value === n.matched.length - 1 && lm(n.params, r.value.params));

    function a(c = {}) {
        if (uS(c)) {
            const l = t[K(e.replace) ? "replace" : "push"](K(e.to)).catch(zs);
            return e.viewTransition && typeof document < "u" && "startViewTransition" in document && document.startViewTransition(() => l), l
        }
        return Promise.resolve()
    }
    return {
        route: r,
        href: le(() => r.value.href),
        isActive: i,
        isExactActive: o,
        navigate: a
    }
}

function aS(e) {
    return e.length === 1 ? e[0] : e
}
const cS = Dt({
        name: "RouterLink",
        compatConfig: {
            MODE: 3
        },
        props: {
            to: {
                type: [String, Object],
                required: !0
            },
            replace: Boolean,
            activeClass: String,
            exactActiveClass: String,
            custom: Boolean,
            ariaCurrentValue: {
                type: String,
                default: "page"
            },
            viewTransition: Boolean
        },
        useLink: Lf,
        setup(e, {
            slots: t
        }) {
            const n = zt(Lf(e)),
                {
                    options: r
                } = tt(Pl),
                s = le(() => ({
                    [Nf(e.activeClass, r.linkActiveClass, "router-link-active")]: n.isActive,
                    [Nf(e.exactActiveClass, r.linkExactActiveClass, "router-link-exact-active")]: n.isExactActive
                }));
            return () => {
                const i = t.default && aS(t.default(n));
                return e.custom ? i : dt("a", {
                    "aria-current": n.isExactActive ? e.ariaCurrentValue : null,
                    href: n.href,
                    onClick: n.navigate,
                    class: s.value
                }, i)
            }
        }
    }),
    lS = cS;

function uS(e) {
    if (!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) && !e.defaultPrevented && !(e.button !== void 0 && e.button !== 0)) {
        if (e.currentTarget && e.currentTarget.getAttribute) {
            const t = e.currentTarget.getAttribute("target");
            if (/\b_blank\b/i.test(t)) return
        }
        return e.preventDefault && e.preventDefault(), !0
    }
}

function fS(e, t) {
    for (const n in t) {
        const r = t[n],
            s = e[n];
        if (typeof r == "string") {
            if (r !== s) return !1
        } else if (!Kt(s) || s.length !== r.length || r.some((i, o) => i !== s[o])) return !1
    }
    return !0
}

function Ff(e) {
    return e ? e.aliasOf ? e.aliasOf.path : e.path : ""
}
const Nf = (e, t, n) => e ? ? t ? ? n,
    dS = Dt({
        name: "RouterView",
        inheritAttrs: !1,
        props: {
            name: {
                type: String,
                default: "default"
            },
            route: Object
        },
        compatConfig: {
            MODE: 3
        },
        setup(e, {
            attrs: t,
            slots: n
        }) {
            const r = tt(Rc),
                s = le(() => e.route || r.value),
                i = tt(Vf, 0),
                o = le(() => {
                    let l = K(i);
                    const {
                        matched: u
                    } = s.value;
                    let f;
                    for (;
                        (f = u[l]) && !f.components;) l++;
                    return l
                }),
                a = le(() => s.value.matched[o.value]);
            Rr(Vf, le(() => o.value + 1)), Rr(gm, a), Rr(Rc, s);
            const c = de();
            return Xe(() => [c.value, a.value, e.name], ([l, u, f], [d, h, m]) => {
                u && (u.instances[f] = l, h && h !== u && l && l === d && (u.leaveGuards.size || (u.leaveGuards = h.leaveGuards), u.updateGuards.size || (u.updateGuards = h.updateGuards))), l && u && (!h || !ps(u, h) || !d) && (u.enterCallbacks[f] || []).forEach(p => p(l))
            }, {
                flush: "post"
            }), () => {
                const l = s.value,
                    u = e.name,
                    f = a.value,
                    d = f && f.components[u];
                if (!d) return Bf(n.default, {
                    Component: d,
                    route: l
                });
                const h = f.props[u],
                    m = h ? h === !0 ? l.params : typeof h == "function" ? h(l) : h : null,
                    _ = dt(d, be({}, m, t, {
                        onVnodeUnmounted: y => {
                            y.component.isUnmounted && (f.instances[u] = null)
                        },
                        ref: c
                    }));
                return Bf(n.default, {
                    Component: _,
                    route: l
                }) || _
            }
        }
    });

function Bf(e, t) {
    if (!e) return null;
    const n = e(t);
    return n.length === 1 ? n[0] : n
}
const vm = dS;

function hS(e) {
    const t = Z1(e.routes, e),
        n = e.parseQuery || sS,
        r = e.stringifyQuery || jf,
        s = e.history,
        i = js(),
        o = js(),
        a = js(),
        c = Ut(Mt);
    let l = Mt;
    Wr && e.scrollBehavior && "scrollRestoration" in history && (history.scrollRestoration = "manual");
    const u = Va.bind(null, k => "" + k),
        f = Va.bind(null, C1),
        d = Va.bind(null, li);

    function h(k, z) {
        let H, Q;
        return dm(k) ? (H = t.getRecordMatcher(k), Q = z) : Q = k, t.addRoute(Q, H)
    }

    function m(k) {
        const z = t.getRecordMatcher(k);
        z && t.removeRoute(z)
    }

    function p() {
        return t.getRoutes().map(k => k.record)
    }

    function _(k) {
        return !!t.getRecordMatcher(k)
    }

    function y(k, z) {
        if (z = be({}, z || c.value), typeof k == "string") {
            const T = La(n, k, z.path),
                I = t.resolve({
                    path: T.path
                }, z),
                L = s.createHref(T.fullPath);
            return be(T, I, {
                params: d(I.params),
                hash: li(T.hash),
                redirectedFrom: void 0,
                href: L
            })
        }
        let H;
        if (k.path != null) H = be({}, k, {
            path: La(n, k.path, z.path).path
        });
        else {
            const T = be({}, k.params);
            for (const I in T) T[I] == null && delete T[I];
            H = be({}, k, {
                params: f(T)
            }), z.params = f(z.params)
        }
        const Q = t.resolve(H, z),
            _e = k.hash || "";
        Q.params = u(d(Q.params));
        const De = O1(r, be({}, k, {
                hash: T1(_e),
                path: Q.path
            })),
            S = s.createHref(De);
        return be({
            fullPath: De,
            hash: _e,
            query: r === jf ? iS(k.query) : k.query || {}
        }, Q, {
            redirectedFrom: void 0,
            href: S
        })
    }

    function w(k) {
        return typeof k == "string" ? La(n, k, c.value.path) : be({}, k)
    }

    function g(k, z) {
        if (l !== k) return ms(8, {
            from: z,
            to: k
        })
    }

    function v(k) {
        return P(k)
    }

    function b(k) {
        return v(be(w(k), {
            replace: !0
        }))
    }

    function C(k) {
        const z = k.matched[k.matched.length - 1];
        if (z && z.redirect) {
            const {
                redirect: H
            } = z;
            let Q = typeof H == "function" ? H(k) : H;
            return typeof Q == "string" && (Q = Q.includes("?") || Q.includes("#") ? Q = w(Q) : {
                path: Q
            }, Q.params = {}), be({
                query: k.query,
                hash: k.hash,
                params: Q.path != null ? {} : k.params
            }, Q)
        }
    }

    function P(k, z) {
        const H = l = y(k),
            Q = c.value,
            _e = k.state,
            De = k.force,
            S = k.replace === !0,
            T = C(H);
        if (T) return P(be(w(T), {
            state: typeof T == "object" ? be({}, _e, T.state) : _e,
            force: De,
            replace: S
        }), z || H);
        const I = H;
        I.redirectedFrom = z;
        let L;
        return !De && I1(r, Q, H) && (L = ms(16, {
            to: I,
            from: Q
        }), Te(Q, Q, !0, !1)), (L ? Promise.resolve(L) : V(I, Q)).catch(D => hn(D) ? hn(D, 2) ? D : ke(D) : B(D, I, Q)).then(D => {
            if (D) {
                if (hn(D, 2)) return P(be({
                    replace: S
                }, w(D.to), {
                    state: typeof D.to == "object" ? be({}, _e, D.to.state) : _e,
                    force: De
                }), z || I)
            } else D = E(I, Q, !0, S, _e);
            return A(I, Q, D), D
        })
    }

    function j(k, z) {
        const H = g(k, z);
        return H ? Promise.reject(H) : Promise.resolve()
    }

    function M(k) {
        const z = Ue.values().next().value;
        return z && typeof z.runWithContext == "function" ? z.runWithContext(k) : k()
    }

    function V(k, z) {
        let H;
        const [Q, _e, De] = pS(k, z);
        H = Fa(Q.reverse(), "beforeRouteLeave", k, z);
        for (const T of Q) T.leaveGuards.forEach(I => {
            H.push(qn(I, k, z))
        });
        const S = j.bind(null, k, z);
        return H.push(S), Ce(H).then(() => {
            H = [];
            for (const T of i.list()) H.push(qn(T, k, z));
            return H.push(S), Ce(H)
        }).then(() => {
            H = Fa(_e, "beforeRouteUpdate", k, z);
            for (const T of _e) T.updateGuards.forEach(I => {
                H.push(qn(I, k, z))
            });
            return H.push(S), Ce(H)
        }).then(() => {
            H = [];
            for (const T of De)
                if (T.beforeEnter)
                    if (Kt(T.beforeEnter))
                        for (const I of T.beforeEnter) H.push(qn(I, k, z));
                    else H.push(qn(T.beforeEnter, k, z));
            return H.push(S), Ce(H)
        }).then(() => (k.matched.forEach(T => T.enterCallbacks = {}), H = Fa(De, "beforeRouteEnter", k, z, M), H.push(S), Ce(H))).then(() => {
            H = [];
            for (const T of o.list()) H.push(qn(T, k, z));
            return H.push(S), Ce(H)
        }).catch(T => hn(T, 8) ? T : Promise.reject(T))
    }

    function A(k, z, H) {
        a.list().forEach(Q => M(() => Q(k, z, H)))
    }

    function E(k, z, H, Q, _e) {
        const De = g(k, z);
        if (De) return De;
        const S = z === Mt,
            T = Wr ? history.state : {};
        H && (Q || S ? s.replace(k.fullPath, be({
            scroll: S && T && T.scroll
        }, _e)) : s.push(k.fullPath, _e)), c.value = k, Te(k, z, H, S), ke()
    }
    let R;

    function O() {
        R || (R = s.listen((k, z, H) => {
            if (!nt.listening) return;
            const Q = y(k),
                _e = C(Q);
            if (_e) {
                P(be(_e, {
                    replace: !0,
                    force: !0
                }), Q).catch(zs);
                return
            }
            l = Q;
            const De = c.value;
            Wr && L1(Af(De.fullPath, H.delta), la()), V(Q, De).catch(S => hn(S, 12) ? S : hn(S, 2) ? (P(be(w(S.to), {
                force: !0
            }), Q).then(T => {
                hn(T, 20) && !H.delta && H.type === ui.pop && s.go(-1, !1)
            }).catch(zs), Promise.reject()) : (H.delta && s.go(-H.delta, !1), B(S, Q, De))).then(S => {
                S = S || E(Q, De, !1), S && (H.delta && !hn(S, 8) ? s.go(-H.delta, !1) : H.type === ui.pop && hn(S, 20) && s.go(-1, !1)), A(Q, De, S)
            }).catch(zs)
        }))
    }
    let X = js(),
        $ = js(),
        U;

    function B(k, z, H) {
        ke(k);
        const Q = $.list();
        return Q.length ? Q.forEach(_e => _e(k, z, H)) : console.error(k), Promise.reject(k)
    }

    function he() {
        return U && c.value !== Mt ? Promise.resolve() : new Promise((k, z) => {
            X.add([k, z])
        })
    }

    function ke(k) {
        return U || (U = !k, O(), X.list().forEach(([z, H]) => k ? H(k) : z()), X.reset()), k
    }

    function Te(k, z, H, Q) {
        const {
            scrollBehavior: _e
        } = e;
        if (!Wr || !_e) return Promise.resolve();
        const De = !H && F1(Af(k.fullPath, 0)) || (Q || !H) && history.state && history.state.scroll || null;
        return In().then(() => _e(k, z, De)).then(S => S && V1(S)).catch(S => B(S, k, z))
    }
    const $e = k => s.go(k);
    let Qe;
    const Ue = new Set,
        nt = {
            currentRoute: c,
            listening: !0,
            addRoute: h,
            removeRoute: m,
            clearRoutes: t.clearRoutes,
            hasRoute: _,
            getRoutes: p,
            resolve: y,
            options: e,
            push: v,
            replace: b,
            go: $e,
            back: () => $e(-1),
            forward: () => $e(1),
            beforeEach: i.add,
            beforeResolve: o.add,
            afterEach: a.add,
            onError: $.add,
            isReady: he,
            install(k) {
                const z = this;
                k.component("RouterLink", lS), k.component("RouterView", vm), k.config.globalProperties.$router = z, Object.defineProperty(k.config.globalProperties, "$route", {
                    enumerable: !0,
                    get: () => K(c)
                }), Wr && !Qe && c.value === Mt && (Qe = !0, v(s.location).catch(_e => {}));
                const H = {};
                for (const _e in Mt) Object.defineProperty(H, _e, {
                    get: () => c.value[_e],
                    enumerable: !0
                });
                k.provide(Pl, z), k.provide(ym, Tn(H)), k.provide(Rc, c);
                const Q = k.unmount;
                Ue.add(k), k.unmount = function() {
                    Ue.delete(k), Ue.size < 1 && (l = Mt, R && R(), R = null, c.value = Mt, Qe = !1, U = !1), Q()
                }
            }
        };

    function Ce(k) {
        return k.reduce((z, H) => z.then(() => M(H)), Promise.resolve())
    }
    return nt
}

function pS(e, t) {
    const n = [],
        r = [],
        s = [],
        i = Math.max(t.matched.length, e.matched.length);
    for (let o = 0; o < i; o++) {
        const a = t.matched[o];
        a && (e.matched.find(l => ps(l, a)) ? r.push(a) : n.push(a));
        const c = e.matched[o];
        c && (t.matched.find(l => ps(l, c)) || s.push(c))
    }
    return [n, r, s]
}
const mS = /(:\w+)\([^)]+\)/g,
    gS = /(:\w+)[?+*]/g,
    yS = /:\w+/g,
    vS = (e, t) => t.path.replace(mS, "$1").replace(gS, "$1").replace(yS, n => {
        var r;
        return ((r = e.params[n.slice(1)]) == null ? void 0 : r.toString()) || ""
    }),
    Oc = (e, t) => {
        const n = e.route.matched.find(s => {
                var i;
                return ((i = s.components) == null ? void 0 : i.default) === e.Component.type
            }),
            r = t ? ? (n == null ? void 0 : n.meta.key) ? ? (n && vS(e.route, n));
        return typeof r == "function" ? r(e.route) : r
    },
    _S = (e, t) => ({
        default: () => e ? dt(v0, e === !0 ? {} : e, t) : t
    });

function Ml(e) {
    return Array.isArray(e) ? e : [e]
}
const Fn = {
        viewTransition: !1,
        scrollToTop: !0
    },
    bS = {
        pageTransition: {
            name: "page",
            mode: "out-in"
        }
    },
    wS = {
        pageTransition: {
            name: "page",
            mode: "out-in"
        }
    },
    SS = {
        pageTransition: {
            name: "page",
            mode: "out-in"
        }
    },
    TS = {
        pageTransition: {
            name: "page",
            mode: "out-in"
        }
    },
    ES = {
        pageTransition: {
            name: "page",
            mode: "out-in"
        }
    },
    xS = {
        pageTransition: {
            name: "page",
            mode: "out-in"
        }
    },
    on = String.raw || ((e, ...t) => {
        const n = e.length - 1;
        return e.slice(0, n).reduce((r, s, i) => r + s + t[i], "") + e[n]
    }),
    Hf = Object.freeze({
        ignoreUnknown: !1,
        respectType: !1,
        respectFunctionNames: !1,
        respectFunctionProperties: !1,
        unorderedObjects: !0,
        unorderedArrays: !1,
        unorderedSets: !1,
        excludeKeys: void 0,
        excludeValues: void 0,
        replacer: void 0
    });

function CS(e, t) {
    t ? t = { ...Hf,
        ...t
    } : t = Hf;
    const n = _m(t);
    return n.dispatch(e), n.toString()
}
const AS = Object.freeze(["prototype", "__proto__", "constructor"]);

function _m(e) {
    let t = "",
        n = new Map;
    const r = s => {
        t += s
    };
    return {
        toString() {
            return t
        },
        getContext() {
            return n
        },
        dispatch(s) {
            return e.replacer && (s = e.replacer(s)), this[s === null ? "null" : typeof s](s)
        },
        object(s) {
            if (s && typeof s.toJSON == "function") return this.object(s.toJSON());
            const i = Object.prototype.toString.call(s);
            let o = "";
            const a = i.length;
            a < 10 ? o = "unknown:[" + i + "]" : o = i.slice(8, a - 1), o = o.toLowerCase();
            let c = null;
            if ((c = n.get(s)) === void 0) n.set(s, n.size);
            else return this.dispatch("[CIRCULAR:" + c + "]");
            if (typeof Buffer < "u" && Buffer.isBuffer && Buffer.isBuffer(s)) return r("buffer:"), r(s.toString("utf8"));
            if (o !== "object" && o !== "function" && o !== "asyncfunction") this[o] ? this[o](s) : e.ignoreUnknown || this.unkown(s, o);
            else {
                let l = Object.keys(s);
                e.unorderedObjects && (l = l.sort());
                let u = [];
                e.respectType !== !1 && !Uf(s) && (u = AS), e.excludeKeys && (l = l.filter(d => !e.excludeKeys(d)), u = u.filter(d => !e.excludeKeys(d))), r("object:" + (l.length + u.length) + ":");
                const f = d => {
                    this.dispatch(d), r(":"), e.excludeValues || this.dispatch(s[d]), r(",")
                };
                for (const d of l) f(d);
                for (const d of u) f(d)
            }
        },
        array(s, i) {
            if (i = i === void 0 ? e.unorderedArrays !== !1 : i, r("array:" + s.length + ":"), !i || s.length <= 1) {
                for (const c of s) this.dispatch(c);
                return
            }
            const o = new Map,
                a = s.map(c => {
                    const l = _m(e);
                    l.dispatch(c);
                    for (const [u, f] of l.getContext()) o.set(u, f);
                    return l.toString()
                });
            return n = o, a.sort(), this.array(a, !1)
        },
        date(s) {
            return r("date:" + s.toJSON())
        },
        symbol(s) {
            return r("symbol:" + s.toString())
        },
        unkown(s, i) {
            if (r(i), !!s && (r(":"), s && typeof s.entries == "function")) return this.array(Array.from(s.entries()), !0)
        },
        error(s) {
            return r("error:" + s.toString())
        },
        boolean(s) {
            return r("bool:" + s)
        },
        string(s) {
            r("string:" + s.length + ":"), r(s)
        },
        function(s) {
            r("fn:"), Uf(s) ? this.dispatch("[native]") : this.dispatch(s.toString()), e.respectFunctionNames !== !1 && this.dispatch("function-name:" + String(s.name)), e.respectFunctionProperties && this.object(s)
        },
        number(s) {
            return r("number:" + s)
        },
        xml(s) {
            return r("xml:" + s.toString())
        },
        null() {
            return r("Null")
        },
        undefined() {
            return r("Undefined")
        },
        regexp(s) {
            return r("regex:" + s.toString())
        },
        uint8array(s) {
            return r("uint8array:"), this.dispatch(Array.prototype.slice.call(s))
        },
        uint8clampedarray(s) {
            return r("uint8clampedarray:"), this.dispatch(Array.prototype.slice.call(s))
        },
        int8array(s) {
            return r("int8array:"), this.dispatch(Array.prototype.slice.call(s))
        },
        uint16array(s) {
            return r("uint16array:"), this.dispatch(Array.prototype.slice.call(s))
        },
        int16array(s) {
            return r("int16array:"), this.dispatch(Array.prototype.slice.call(s))
        },
        uint32array(s) {
            return r("uint32array:"), this.dispatch(Array.prototype.slice.call(s))
        },
        int32array(s) {
            return r("int32array:"), this.dispatch(Array.prototype.slice.call(s))
        },
        float32array(s) {
            return r("float32array:"), this.dispatch(Array.prototype.slice.call(s))
        },
        float64array(s) {
            return r("float64array:"), this.dispatch(Array.prototype.slice.call(s))
        },
        arraybuffer(s) {
            return r("arraybuffer:"), this.dispatch(new Uint8Array(s))
        },
        url(s) {
            return r("url:" + s.toString())
        },
        map(s) {
            r("map:");
            const i = [...s];
            return this.array(i, e.unorderedSets !== !1)
        },
        set(s) {
            r("set:");
            const i = [...s];
            return this.array(i, e.unorderedSets !== !1)
        },
        file(s) {
            return r("file:"), this.dispatch([s.name, s.size, s.type, s.lastModfied])
        },
        blob() {
            if (e.ignoreUnknown) return r("[blob]");
            throw new Error(`Hashing Blob objects is currently not supported
Use "options.replacer" or "options.ignoreUnknown"
`)
        },
        domwindow() {
            return r("domwindow")
        },
        bigint(s) {
            return r("bigint:" + s.toString())
        },
        process() {
            return r("process")
        },
        timer() {
            return r("timer")
        },
        pipe() {
            return r("pipe")
        },
        tcp() {
            return r("tcp")
        },
        udp() {
            return r("udp")
        },
        tty() {
            return r("tty")
        },
        statwatcher() {
            return r("statwatcher")
        },
        securecontext() {
            return r("securecontext")
        },
        connection() {
            return r("connection")
        },
        zlib() {
            return r("zlib")
        },
        context() {
            return r("context")
        },
        nodescript() {
            return r("nodescript")
        },
        httpparser() {
            return r("httpparser")
        },
        dataview() {
            return r("dataview")
        },
        signal() {
            return r("signal")
        },
        fsevent() {
            return r("fsevent")
        },
        tlswrap() {
            return r("tlswrap")
        }
    }
}
const bm = "[native code] }",
    RS = bm.length;

function Uf(e) {
    return typeof e != "function" ? !1 : Function.prototype.toString.call(e).slice(-RS) === bm
}
class tr {
    constructor(t, n) {
        J(this, "words");
        J(this, "sigBytes");
        t = this.words = t || [], this.sigBytes = n === void 0 ? t.length * 4 : n
    }
    toString(t) {
        return (t || OS).stringify(this)
    }
    concat(t) {
        if (this.clamp(), this.sigBytes % 4)
            for (let n = 0; n < t.sigBytes; n++) {
                const r = t.words[n >>> 2] >>> 24 - n % 4 * 8 & 255;
                this.words[this.sigBytes + n >>> 2] |= r << 24 - (this.sigBytes + n) % 4 * 8
            } else
                for (let n = 0; n < t.sigBytes; n += 4) this.words[this.sigBytes + n >>> 2] = t.words[n >>> 2];
        return this.sigBytes += t.sigBytes, this
    }
    clamp() {
        this.words[this.sigBytes >>> 2] &= 4294967295 << 32 - this.sigBytes % 4 * 8, this.words.length = Math.ceil(this.sigBytes / 4)
    }
    clone() {
        return new tr([...this.words])
    }
}
const OS = {
        stringify(e) {
            const t = [];
            for (let n = 0; n < e.sigBytes; n++) {
                const r = e.words[n >>> 2] >>> 24 - n % 4 * 8 & 255;
                t.push((r >>> 4).toString(16), (r & 15).toString(16))
            }
            return t.join("")
        }
    },
    IS = {
        stringify(e) {
            const t = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
                n = [];
            for (let r = 0; r < e.sigBytes; r += 3) {
                const s = e.words[r >>> 2] >>> 24 - r % 4 * 8 & 255,
                    i = e.words[r + 1 >>> 2] >>> 24 - (r + 1) % 4 * 8 & 255,
                    o = e.words[r + 2 >>> 2] >>> 24 - (r + 2) % 4 * 8 & 255,
                    a = s << 16 | i << 8 | o;
                for (let c = 0; c < 4 && r * 8 + c * 6 < e.sigBytes * 8; c++) n.push(t.charAt(a >>> 6 * (3 - c) & 63))
            }
            return n.join("")
        }
    },
    PS = {
        parse(e) {
            const t = e.length,
                n = [];
            for (let r = 0; r < t; r++) n[r >>> 2] |= (e.charCodeAt(r) & 255) << 24 - r % 4 * 8;
            return new tr(n, t)
        }
    },
    MS = {
        parse(e) {
            return PS.parse(unescape(encodeURIComponent(e)))
        }
    };
class kS {
    constructor() {
        J(this, "_data", new tr);
        J(this, "_nDataBytes", 0);
        J(this, "_minBufferSize", 0);
        J(this, "blockSize", 512 / 32)
    }
    reset() {
        this._data = new tr, this._nDataBytes = 0
    }
    _append(t) {
        typeof t == "string" && (t = MS.parse(t)), this._data.concat(t), this._nDataBytes += t.sigBytes
    }
    _doProcessBlock(t, n) {}
    _process(t) {
        let n, r = this._data.sigBytes / (this.blockSize * 4);
        t ? r = Math.ceil(r) : r = Math.max((r | 0) - this._minBufferSize, 0);
        const s = r * this.blockSize,
            i = Math.min(s * 4, this._data.sigBytes);
        if (s) {
            for (let o = 0; o < s; o += this.blockSize) this._doProcessBlock(this._data.words, o);
            n = this._data.words.splice(0, s), this._data.sigBytes -= i
        }
        return new tr(n, i)
    }
}
class $S extends kS {
    update(t) {
        return this._append(t), this._process(), this
    }
    finalize(t) {
        t && this._append(t)
    }
}
const qf = [1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225],
    DS = [1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998],
    hr = [];
class jS extends $S {
    constructor() {
        super(...arguments);
        J(this, "_hash", new tr([...qf]))
    }
    reset() {
        super.reset(), this._hash = new tr([...qf])
    }
    _doProcessBlock(n, r) {
        const s = this._hash.words;
        let i = s[0],
            o = s[1],
            a = s[2],
            c = s[3],
            l = s[4],
            u = s[5],
            f = s[6],
            d = s[7];
        for (let h = 0; h < 64; h++) {
            if (h < 16) hr[h] = n[r + h] | 0;
            else {
                const v = hr[h - 15],
                    b = (v << 25 | v >>> 7) ^ (v << 14 | v >>> 18) ^ v >>> 3,
                    C = hr[h - 2],
                    P = (C << 15 | C >>> 17) ^ (C << 13 | C >>> 19) ^ C >>> 10;
                hr[h] = b + hr[h - 7] + P + hr[h - 16]
            }
            const m = l & u ^ ~l & f,
                p = i & o ^ i & a ^ o & a,
                _ = (i << 30 | i >>> 2) ^ (i << 19 | i >>> 13) ^ (i << 10 | i >>> 22),
                y = (l << 26 | l >>> 6) ^ (l << 21 | l >>> 11) ^ (l << 7 | l >>> 25),
                w = d + y + m + DS[h] + hr[h],
                g = _ + p;
            d = f, f = u, u = l, l = c + w | 0, c = a, a = o, o = i, i = w + g | 0
        }
        s[0] = s[0] + i | 0, s[1] = s[1] + o | 0, s[2] = s[2] + a | 0, s[3] = s[3] + c | 0, s[4] = s[4] + l | 0, s[5] = s[5] + u | 0, s[6] = s[6] + f | 0, s[7] = s[7] + d | 0
    }
    finalize(n) {
        super.finalize(n);
        const r = this._nDataBytes * 8,
            s = this._data.sigBytes * 8;
        return this._data.words[s >>> 5] |= 128 << 24 - s % 32, this._data.words[(s + 64 >>> 9 << 4) + 14] = Math.floor(r / 4294967296), this._data.words[(s + 64 >>> 9 << 4) + 15] = r, this._data.sigBytes = this._data.words.length * 4, this._process(), this._hash
    }
}

function VS(e) {
    return new jS().finalize(e).toString(IS)
}

function LS(e, t = {}) {
    const n = typeof e == "string" ? e : CS(e, t);
    return VS(n).slice(0, 10)
}
const FS = {
    trailing: !0
};

function NS(e, t = 25, n = {}) {
    if (n = { ...FS,
            ...n
        }, !Number.isFinite(t)) throw new TypeError("Expected `wait` to be a finite number");
    let r, s, i = [],
        o, a;
    const c = (l, u) => (o = BS(e, l, u), o.finally(() => {
        if (o = null, n.trailing && a && !s) {
            const f = c(l, a);
            return a = null, f
        }
    }), o);
    return function(...l) {
        return o ? (n.trailing && (a = l), o) : new Promise(u => {
            const f = !s && n.leading;
            clearTimeout(s), s = setTimeout(() => {
                s = null;
                const d = n.leading ? r : c(this, l);
                for (const h of i) h(d);
                i = []
            }, t), f ? (r = c(this, l), u(r)) : i.push(u)
        })
    }
}
async function BS(e, t, n) {
    return await e.apply(t, n)
}

function HS(e) {
    return typeof e == "string" ? `'${e}'` : new US().serialize(e)
}
const US = function() {
        var t;
        class e {
            constructor() {
                ue(this, t, new Map)
            }
            compare(r, s) {
                const i = typeof r,
                    o = typeof s;
                return i === "string" && o === "string" ? r.localeCompare(s) : i === "number" && o === "number" ? r - s : String.prototype.localeCompare.call(this.serialize(r, !0), this.serialize(s, !0))
            }
            serialize(r, s) {
                if (r === null) return "null";
                switch (typeof r) {
                    case "string":
                        return s ? r : `'${r}'`;
                    case "bigint":
                        return `${r}n`;
                    case "object":
                        return this.$object(r);
                    case "function":
                        return this.$function(r)
                }
                return String(r)
            }
            serializeObject(r) {
                const s = Object.prototype.toString.call(r);
                if (s !== "[object Object]") return this.serializeBuiltInType(s.length < 10 ? `unknown:${s}` : s.slice(8, -1), r);
                const i = r.constructor,
                    o = i === Object || i === void 0 ? "" : i.name;
                if (o !== "" && globalThis[o] === i) return this.serializeBuiltInType(o, r);
                if (typeof r.toJSON == "function") {
                    const a = r.toJSON();
                    return o + (a !== null && typeof a == "object" ? this.$object(a) : `(${this.serialize(a)})`)
                }
                return this.serializeObjectEntries(o, Object.entries(r))
            }
            serializeBuiltInType(r, s) {
                const i = this["$" + r];
                if (i) return i.call(this, s);
                if (typeof(s == null ? void 0 : s.entries) == "function") return this.serializeObjectEntries(r, s.entries());
                throw new Error(`Cannot serialize ${r}`)
            }
            serializeObjectEntries(r, s) {
                const i = Array.from(s).sort((a, c) => this.compare(a[0], c[0]));
                let o = `${r}{`;
                for (let a = 0; a < i.length; a++) {
                    const [c, l] = i[a];
                    o += `${this.serialize(c,!0)}:${this.serialize(l)}`, a < i.length - 1 && (o += ",")
                }
                return o + "}"
            }
            $object(r) {
                let s = x(this, t).get(r);
                return s === void 0 && (x(this, t).set(r, `#${x(this,t).size}`), s = this.serializeObject(r), x(this, t).set(r, s)), s
            }
            $function(r) {
                const s = Function.prototype.toString.call(r);
                return s.slice(-15) === "[native code] }" ? `${r.name||""}()[native]` : `${r.name}(${r.length})${s.replace(/\s*\n\s*/g,"")}`
            }
            $Array(r) {
                let s = "[";
                for (let i = 0; i < r.length; i++) s += this.serialize(r[i]), i < r.length - 1 && (s += ",");
                return s + "]"
            }
            $Date(r) {
                try {
                    return `Date(${r.toISOString()})`
                } catch {
                    return "Date(null)"
                }
            }
            $ArrayBuffer(r) {
                return `ArrayBuffer[${new Uint8Array(r).join(",")}]`
            }
            $Set(r) {
                return `Set${this.$Array(Array.from(r).sort((s,i)=>this.compare(s,i)))}`
            }
            $Map(r) {
                return this.serializeObjectEntries("Map", r.entries())
            }
        }
        t = new WeakMap;
        for (const n of ["Error", "RegExp", "URL"]) e.prototype["$" + n] = function(r) {
            return `${n}(${r})`
        };
        for (const n of ["Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Uint16Array", "Int32Array", "Uint32Array", "Float32Array", "Float64Array"]) e.prototype["$" + n] = function(r) {
            return `${n}[${r.join(",")}]`
        };
        for (const n of ["BigInt64Array", "BigUint64Array"]) e.prototype["$" + n] = function(r) {
            return `${n}[${r.join("n,")}${r.length>0?"n":""}]`
        };
        return e
    }(),
    qS = [1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225],
    WS = [1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998],
    KS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",
    pr = [];
class zS {
    constructor() {
        J(this, "_data", new no);
        J(this, "_hash", new no([...qS]));
        J(this, "_nDataBytes", 0);
        J(this, "_minBufferSize", 0)
    }
    finalize(t) {
        t && this._append(t);
        const n = this._nDataBytes * 8,
            r = this._data.sigBytes * 8;
        return this._data.words[r >>> 5] |= 128 << 24 - r % 32, this._data.words[(r + 64 >>> 9 << 4) + 14] = Math.floor(n / 4294967296), this._data.words[(r + 64 >>> 9 << 4) + 15] = n, this._data.sigBytes = this._data.words.length * 4, this._process(), this._hash
    }
    _doProcessBlock(t, n) {
        const r = this._hash.words;
        let s = r[0],
            i = r[1],
            o = r[2],
            a = r[3],
            c = r[4],
            l = r[5],
            u = r[6],
            f = r[7];
        for (let d = 0; d < 64; d++) {
            if (d < 16) pr[d] = t[n + d] | 0;
            else {
                const g = pr[d - 15],
                    v = (g << 25 | g >>> 7) ^ (g << 14 | g >>> 18) ^ g >>> 3,
                    b = pr[d - 2],
                    C = (b << 15 | b >>> 17) ^ (b << 13 | b >>> 19) ^ b >>> 10;
                pr[d] = v + pr[d - 7] + C + pr[d - 16]
            }
            const h = c & l ^ ~c & u,
                m = s & i ^ s & o ^ i & o,
                p = (s << 30 | s >>> 2) ^ (s << 19 | s >>> 13) ^ (s << 10 | s >>> 22),
                _ = (c << 26 | c >>> 6) ^ (c << 21 | c >>> 11) ^ (c << 7 | c >>> 25),
                y = f + _ + h + WS[d] + pr[d],
                w = p + m;
            f = u, u = l, l = c, c = a + y | 0, a = o, o = i, i = s, s = y + w | 0
        }
        r[0] = r[0] + s | 0, r[1] = r[1] + i | 0, r[2] = r[2] + o | 0, r[3] = r[3] + a | 0, r[4] = r[4] + c | 0, r[5] = r[5] + l | 0, r[6] = r[6] + u | 0, r[7] = r[7] + f | 0
    }
    _append(t) {
        typeof t == "string" && (t = no.fromUtf8(t)), this._data.concat(t), this._nDataBytes += t.sigBytes
    }
    _process(t) {
        let n, r = this._data.sigBytes / 64;
        t ? r = Math.ceil(r) : r = Math.max((r | 0) - this._minBufferSize, 0);
        const s = r * 16,
            i = Math.min(s * 4, this._data.sigBytes);
        if (s) {
            for (let o = 0; o < s; o += 16) this._doProcessBlock(this._data.words, o);
            n = this._data.words.splice(0, s), this._data.sigBytes -= i
        }
        return new no(n, i)
    }
}
let no = class wm {
    constructor(t, n) {
        J(this, "words");
        J(this, "sigBytes");
        t = this.words = t || [], this.sigBytes = n === void 0 ? t.length * 4 : n
    }
    static fromUtf8(t) {
        const n = unescape(encodeURIComponent(t)),
            r = n.length,
            s = [];
        for (let i = 0; i < r; i++) s[i >>> 2] |= (n.charCodeAt(i) & 255) << 24 - i % 4 * 8;
        return new wm(s, r)
    }
    toBase64() {
        const t = [];
        for (let n = 0; n < this.sigBytes; n += 3) {
            const r = this.words[n >>> 2] >>> 24 - n % 4 * 8 & 255,
                s = this.words[n + 1 >>> 2] >>> 24 - (n + 1) % 4 * 8 & 255,
                i = this.words[n + 2 >>> 2] >>> 24 - (n + 2) % 4 * 8 & 255,
                o = r << 16 | s << 8 | i;
            for (let a = 0; a < 4 && n * 8 + a * 6 < this.sigBytes * 8; a++) t.push(KS.charAt(o >>> 6 * (3 - a) & 63))
        }
        return t.join("")
    }
    concat(t) {
        if (this.words[this.sigBytes >>> 2] &= 4294967295 << 32 - this.sigBytes % 4 * 8, this.words.length = Math.ceil(this.sigBytes / 4), this.sigBytes % 4)
            for (let n = 0; n < t.sigBytes; n++) {
                const r = t.words[n >>> 2] >>> 24 - n % 4 * 8 & 255;
                this.words[this.sigBytes + n >>> 2] |= r << 24 - (this.sigBytes + n) % 4 * 8
            } else
                for (let n = 0; n < t.sigBytes; n += 4) this.words[this.sigBytes + n >>> 2] = t.words[n >>> 2];
        this.sigBytes += t.sigBytes
    }
};

function GS(e) {
    return new zS().finalize(e).toBase64()
}

function Kr(e) {
    return GS(HS(e))
}
const YS = (e, t) => ({
        default: () => {
            var n;
            return e ? dt(Tp, e === !0 ? {} : e, t) : (n = t.default) == null ? void 0 : n.call(t)
        }
    }),
    JS = /(:\w+)\([^)]+\)/g,
    XS = /(:\w+)[?+*]/g,
    QS = /:\w+/g;

function Wf(e) {
    const t = (e == null ? void 0 : e.meta.key) ? ? e.path.replace(JS, "$1").replace(XS, "$1").replace(QS, n => {
        var r;
        return ((r = e.params[n.slice(1)]) == null ? void 0 : r.toString()) || ""
    });
    return typeof t == "function" ? t(e) : t
}

function Sm(e, t) {
    return e === t || t === Mt ? !1 : Wf(e) !== Wf(t) ? !0 : !e.matched.every((r, s) => {
        var i, o;
        return r.components && r.components.default === ((o = (i = t.matched[s]) == null ? void 0 : i.components) == null ? void 0 : o.default)
    })
}
const Tm = Symbol.for("nuxt:client-only"),
    xM = Dt({
        name: "ClientOnly",
        inheritAttrs: !1,
        props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"],
        setup(e, {
            slots: t,
            attrs: n
        }) {
            const r = Ut(!1);
            Rt(() => {
                r.value = !0
            });
            const s = St();
            return s && (s._nuxtClientOnly = !0), Rr(Tm, !0), () => {
                var c;
                if (r.value) {
                    const l = (c = t.default) == null ? void 0 : c.call(t);
                    return l && l.length === 1 ? [sn(l[0], n)] : l
                }
                const i = t.fallback || t.placeholder;
                if (i) return dt(i);
                const o = e.fallback || e.placeholder || "",
                    a = e.fallbackTag || e.placeholderTag || "span";
                return ye(a, n, o)
            }
        }
    }),
    Fo = globalThis.requestIdleCallback || (e => {
        const t = Date.now(),
            n = {
                didTimeout: !1,
                timeRemaining: () => Math.max(0, 50 - (Date.now() - t))
            };
        return setTimeout(() => {
            e(n)
        }, 1)
    }),
    ZS = globalThis.cancelIdleCallback || (e => {
        clearTimeout(e)
    }),
    kl = e => {
        const t = xe();
        t.isHydrating ? t.hooks.hookOnce("app:suspense:resolve", () => {
            Fo(() => e())
        }) : Fo(() => e())
    },
    eT = e => e === "defer" || e === !1;

function jt(...e) {
    var h;
    const t = typeof e[e.length - 1] == "string" ? e.pop() : void 0;
    tT(e[0], e[1]) && e.unshift(t);
    let [n, r, s = {}] = e;
    const i = le(() => Re(n));
    if (typeof i.value != "string") throw new TypeError("[nuxt] [useAsyncData] key must be a string.");
    if (typeof r != "function") throw new TypeError("[nuxt] [useAsyncData] handler must be a function.");
    const o = xe();
    s.server ? ? (s.server = !0), s.default ? ? (s.default = rT), s.getCachedData ? ? (s.getCachedData = xm), s.lazy ? ? (s.lazy = !1), s.immediate ? ? (s.immediate = !0), s.deep ? ? (s.deep = en.deep), s.dedupe ? ? (s.dedupe = "cancel"), s._functionName, o._asyncData[i.value];
    const a = {
        cause: "initial",
        dedupe: s.dedupe
    };
    (h = o._asyncData[i.value]) != null && h._init || (a.cachedData = s.getCachedData(i.value, o, {
        cause: "initial"
    }), o._asyncData[i.value] = Kf(o, i.value, r, s, a.cachedData));
    const c = o._asyncData[i.value];
    c._deps++;
    const l = () => o._asyncData[i.value].execute(a),
        u = s.server !== !1 && o.payload.serverRendered; {
        let m = function(g) {
            const v = o._asyncData[g];
            v != null && v._deps && (v._deps--, v._deps === 0 && (v == null || v._off()))
        };
        const p = St();
        if (p && u && s.immediate && !p.sp && (p.sp = []), p && !p._nuxtOnBeforeMountCbs) {
            p._nuxtOnBeforeMountCbs = [];
            const g = p._nuxtOnBeforeMountCbs;
            Fh(() => {
                g.forEach(v => {
                    v()
                }), g.splice(0, g.length)
            }), ki(() => g.splice(0, g.length))
        }
        const _ = p && (p._nuxtClientOnly || tt(Tm, !1));
        u && o.isHydrating && (c.error.value || c.data.value != null) ? c.status.value = c.error.value ? "error" : "success" : p && (!_ && o.payload.serverRendered && o.isHydrating || s.lazy) && s.immediate ? p._nuxtOnBeforeMountCbs.push(l) : s.immediate && l();
        const y = Ii(),
            w = Xe([i, ...s.watch || []], ([g], [v]) => {
                var b, C;
                if ((g || v) && g !== v) {
                    const P = ((b = o._asyncData[v]) == null ? void 0 : b.data.value) !== en.value,
                        j = o._asyncDataPromises[v] !== void 0;
                    v && m(v);
                    const M = {
                        cause: "initial",
                        dedupe: s.dedupe
                    };
                    (C = o._asyncData[g]) != null && C._init || (M.cachedData = s.getCachedData(g, o, {
                        cause: "initial"
                    }), o._asyncData[g] = Kf(o, g, r, s, M.cachedData)), o._asyncData[g]._deps++, (s.immediate || P || j) && o._asyncData[g].execute(M)
                } else c._execute({
                    cause: "watch",
                    dedupe: s.dedupe
                })
            }, {
                flush: "sync"
            });
        y && sl(() => {
            w(), m(i.value)
        })
    }
    const f = {
            data: ro(() => {
                var m;
                return (m = o._asyncData[i.value]) == null ? void 0 : m.data
            }),
            pending: ro(() => {
                var m;
                return (m = o._asyncData[i.value]) == null ? void 0 : m.pending
            }),
            status: ro(() => {
                var m;
                return (m = o._asyncData[i.value]) == null ? void 0 : m.status
            }),
            error: ro(() => {
                var m;
                return (m = o._asyncData[i.value]) == null ? void 0 : m.error
            }),
            refresh: (...m) => o._asyncData[i.value].execute(...m),
            execute: (...m) => o._asyncData[i.value].execute(...m),
            clear: () => Em(o, i.value)
        },
        d = Promise.resolve(o._asyncDataPromises[i.value]).then(() => f);
    return Object.assign(d, f), d
}

function ro(e) {
    return le({
        get() {
            var t;
            return (t = e()) == null ? void 0 : t.value
        },
        set(t) {
            const n = e();
            n && (n.value = t)
        }
    })
}

function tT(e, t) {
    return !(typeof e == "string" || typeof e == "object" && e !== null || typeof e == "function" && typeof t == "function")
}

function jn(e) {
    const t = xe();
    if (e in t.payload.data || (t.payload.data[e] = en.value), t._asyncData[e]) {
        const n = t._asyncData[e];
        n._deps++, Ii() && sl(() => {
            n._deps--, n._deps === 0 && (n == null || n._off())
        })
    }
    return {
        data: le({
            get() {
                var n;
                return ((n = t._asyncData[e]) == null ? void 0 : n.data.value) ? ? t.payload.data[e]
            },
            set(n) {
                t._asyncData[e] ? t._asyncData[e].data.value = n : t.payload.data[e] = n
            }
        })
    }
}

function Em(e, t) {
    t in e.payload.data && (e.payload.data[t] = void 0), t in e.payload._errors && (e.payload._errors[t] = en.errorValue), e._asyncData[t] && (e._asyncData[t].data.value = K(e._asyncData[t]._default()), e._asyncData[t].error.value = en.errorValue, e._asyncData[t].status.value = "idle"), t in e._asyncDataPromises && (e._asyncDataPromises[t] && (e._asyncDataPromises[t].cancelled = !0), e._asyncDataPromises[t] = void 0)
}

function nT(e, t) {
    const n = {};
    for (const r of t) n[r] = e[r];
    return n
}

function Kf(e, t, n, r, s) {
    var f;
    (f = e.payload._errors)[t] ? ? (f[t] = en.errorValue);
    const i = r.getCachedData !== xm,
        o = n,
        a = r.deep ? de : Ut,
        c = s != null,
        l = e.hook("app:data:refresh", async d => {
            (!d || d.includes(t)) && await u.execute({
                cause: "refresh:hook"
            })
        }),
        u = {
            data: a(c ? s : r.default()),
            pending: le(() => u.status.value === "pending"),
            error: dl(e.payload._errors, t),
            status: Ut("idle"),
            execute: (...d) => {
                const [h, m = void 0] = d, p = h && m === void 0 && typeof h == "object" ? h : {};
                if (e._asyncDataPromises[t]) {
                    if (eT(p.dedupe ? ? r.dedupe)) return e._asyncDataPromises[t];
                    e._asyncDataPromises[t].cancelled = !0
                } {
                    const y = "cachedData" in p ? p.cachedData : r.getCachedData(t, e, {
                        cause: p.cause ? ? "refresh:manual"
                    });
                    if (y != null) return e.payload.data[t] = u.data.value = y, u.error.value = en.errorValue, u.status.value = "success", Promise.resolve(y)
                }
                u.status.value = "pending";
                const _ = new Promise((y, w) => {
                    try {
                        y(o(e))
                    } catch (g) {
                        w(g)
                    }
                }).then(async y => {
                    if (_.cancelled) return e._asyncDataPromises[t];
                    let w = y;
                    r.transform && (w = await r.transform(y)), r.pick && (w = nT(w, r.pick)), e.payload.data[t] = w, u.data.value = w, u.error.value = en.errorValue, u.status.value = "success"
                }).catch(y => {
                    if (_.cancelled) return e._asyncDataPromises[t];
                    u.error.value = er(y), u.data.value = K(r.default()), u.status.value = "error"
                }).finally(() => {
                    _.cancelled || delete e._asyncDataPromises[t]
                });
                return e._asyncDataPromises[t] = _, e._asyncDataPromises[t]
            },
            _execute: NS((...d) => u.execute(...d), 0, {
                leading: !0
            }),
            _default: r.default,
            _deps: 0,
            _init: !0,
            _hash: void 0,
            _off: () => {
                var d;
                l(), (d = e._asyncData[t]) != null && d._init && (e._asyncData[t]._init = !1), i || In(() => {
                    var h;
                    (h = e._asyncData[t]) != null && h._init || (Em(e, t), u.execute = () => Promise.resolve(), u.data.value = en.value)
                })
            }
        };
    return u
}
const rT = () => en.value,
    xm = (e, t, n) => {
        if (t.isHydrating) return t.payload.data[e];
        if (n.cause !== "refresh:manual" && n.cause !== "refresh:hook") return t.static.data[e]
    },
    Cm = !(typeof navigator > "u") && navigator.product === "ReactNative",
    Am = {
        timeout: Cm ? 6e4 : 12e4
    },
    sT = function(e) {
        const t = { ...Am,
            ...typeof e == "string" ? {
                url: e
            } : e
        };
        if (t.timeout = Rm(t.timeout), t.query) {
            const {
                url: n,
                searchParams: r
            } = function(s) {
                const i = s.indexOf("?");
                if (i === -1) return {
                    url: s,
                    searchParams: new URLSearchParams
                };
                const o = s.slice(0, i),
                    a = s.slice(i + 1);
                if (!Cm) return {
                    url: o,
                    searchParams: new URLSearchParams(a)
                };
                if (typeof decodeURIComponent != "function") throw new Error("Broken `URLSearchParams` implementation, and `decodeURIComponent` is not defined");
                const c = new URLSearchParams;
                for (const l of a.split("&")) {
                    const [u, f] = l.split("=");
                    u && c.append(zf(u), zf(f || ""))
                }
                return {
                    url: o,
                    searchParams: c
                }
            }(t.url);
            for (const [s, i] of Object.entries(t.query)) {
                if (i !== void 0)
                    if (Array.isArray(i))
                        for (const a of i) r.append(s, a);
                    else r.append(s, i);
                const o = r.toString();
                o && (t.url = `${n}?${o}`)
            }
        }
        return t.method = t.body && !t.method ? "POST" : (t.method || "GET").toUpperCase(), t
    };

function zf(e) {
    return decodeURIComponent(e.replace(/\+/g, " "))
}

function Rm(e) {
    if (e === !1 || e === 0) return !1;
    if (e.connect || e.socket) return e;
    const t = Number(e);
    return isNaN(t) ? Rm(Am.timeout) : {
        connect: t,
        socket: t
    }
}
const iT = /^https?:\/\//i,
    oT = function(e) {
        if (!iT.test(e.url)) throw new Error(`"${e.url}" is not a valid URL`)
    };

function Om(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
const aT = ["request", "response", "progress", "error", "abort"],
    Gf = ["processOptions", "validateOptions", "interceptRequest", "finalizeOptions", "onRequest", "onResponse", "onError", "onReturn", "onHeaders"];

function Im(e, t) {
    const n = [],
        r = Gf.reduce((i, o) => (i[o] = i[o] || [], i), {
            processOptions: [sT],
            validateOptions: [oT]
        });

    function s(i) {
        const o = aT.reduce((h, m) => (h[m] = function() {
                const p = Object.create(null);
                let _ = 0;
                return {
                    publish: function(y) {
                        for (const w in p) p[w](y)
                    },
                    subscribe: function(y) {
                        const w = _++;
                        return p[w] = y,
                            function() {
                                delete p[w]
                            }
                    }
                }
            }(), h), {}),
            a = (h => function(m, p, ..._) {
                const y = m === "onError";
                let w = p;
                for (let g = 0; g < h[m].length && (w = (0, h[m][g])(w, ..._), !y || w); g++);
                return w
            })(r),
            c = a("processOptions", i);
        a("validateOptions", c);
        const l = {
            options: c,
            channels: o,
            applyMiddleware: a
        };
        let u;
        const f = o.request.subscribe(h => {
            u = t(h, (m, p) => ((_, y, w) => {
                let g = _,
                    v = y;
                if (!g) try {
                    v = a("onResponse", y, w)
                } catch (b) {
                    v = null, g = b
                }
                g = g && a("onError", g, w), g ? o.error.publish(g) : v && o.response.publish(v)
            })(m, p, h))
        });
        o.abort.subscribe(() => {
            f(), u && u.abort()
        });
        const d = a("onReturn", o, l);
        return d === o && o.request.publish(l), d
    }
    return s.use = function(i) {
        if (!i) throw new Error("Tried to add middleware that resolved to falsey value");
        if (typeof i == "function") throw new Error("Tried to add middleware that was a function. It probably expects you to pass options to it.");
        if (i.onReturn && r.onReturn.length > 0) throw new Error("Tried to add new middleware with `onReturn` handler, but another handler has already been registered for this event");
        return Gf.forEach(o => {
            i[o] && r[o].push(i[o])
        }), n.push(i), s
    }, s.clone = () => Im(n, t), e.forEach(s.use), s
}
var Yf, Jf, cT = Om(function() {
        if (Jf) return Yf;
        Jf = 1;
        var e = function(n) {
                return n.replace(/^\s+|\s+$/g, "")
            },
            t = function(n) {
                return Object.prototype.toString.call(n) === "[object Array]"
            };
        return Yf = function(n) {
            if (!n) return {};
            for (var r = Object.create(null), s = e(n).split(`
`), i = 0; i < s.length; i++) {
                var o = s[i],
                    a = o.indexOf(":"),
                    c = e(o.slice(0, a)).toLowerCase(),
                    l = e(o.slice(a + 1));
                typeof r[c] > "u" ? r[c] = l : t(r[c]) ? r[c].push(l) : r[c] = [r[c], l]
            }
            return r
        }
    }()),
    gi, yi, as, vi, mn, _i, bi, sh;
let Ic = (sh = class {
    constructor() {
        J(this, "onabort");
        J(this, "onerror");
        J(this, "onreadystatechange");
        J(this, "ontimeout");
        J(this, "readyState", 0);
        J(this, "response");
        J(this, "responseText", "");
        J(this, "responseType", "");
        J(this, "status");
        J(this, "statusText");
        J(this, "withCredentials");
        ue(this, gi);
        ue(this, yi);
        ue(this, as);
        ue(this, vi, {});
        ue(this, mn);
        ue(this, _i, {});
        ue(this, bi)
    }
    open(t, n, r) {
        var s;
        fe(this, gi, t), fe(this, yi, n), fe(this, as, ""), this.readyState = 1, (s = this.onreadystatechange) == null || s.call(this), fe(this, mn, void 0)
    }
    abort() {
        x(this, mn) && x(this, mn).abort()
    }
    getAllResponseHeaders() {
        return x(this, as)
    }
    setRequestHeader(t, n) {
        x(this, vi)[t] = n
    }
    setInit(t, n = !0) {
        fe(this, _i, t), fe(this, bi, n)
    }
    send(t) {
        const n = this.responseType !== "arraybuffer",
            r = { ...x(this, _i),
                method: x(this, gi),
                headers: x(this, vi),
                body: t
            };
        typeof AbortController == "function" && x(this, bi) && (fe(this, mn, new AbortController), typeof EventTarget < "u" && x(this, mn).signal instanceof EventTarget && (r.signal = x(this, mn).signal)), typeof document < "u" && (r.credentials = this.withCredentials ? "include" : "omit"), fetch(x(this, yi), r).then(s => {
            var i;
            return s.headers.forEach((o, a) => {
                fe(this, as, x(this, as) + `${a}: ${o}\r
`)
            }), this.status = s.status, this.statusText = s.statusText, this.readyState = 3, (i = this.onreadystatechange) == null || i.call(this), n ? s.text() : s.arrayBuffer()
        }).then(s => {
            var i;
            typeof s == "string" ? this.responseText = s : this.response = s, this.readyState = 4, (i = this.onreadystatechange) == null || i.call(this)
        }).catch(s => {
            var i, o;
            s.name !== "AbortError" ? (i = this.onerror) == null || i.call(this, s) : (o = this.onabort) == null || o.call(this)
        })
    }
}, gi = new WeakMap, yi = new WeakMap, as = new WeakMap, vi = new WeakMap, mn = new WeakMap, _i = new WeakMap, bi = new WeakMap, sh);
const Pc = typeof XMLHttpRequest == "function" ? "xhr" : "fetch",
    lT = Pc === "xhr" ? XMLHttpRequest : Ic,
    uT = (e, t) => {
        const n = e.options,
            r = e.applyMiddleware("finalizeOptions", n),
            s = {},
            i = e.applyMiddleware("interceptRequest", void 0, {
                adapter: Pc,
                context: e
            });
        if (i) {
            const p = setTimeout(t, 0, null, i);
            return {
                abort: () => clearTimeout(p)
            }
        }
        let o = new lT;
        o instanceof Ic && typeof r.fetch == "object" && o.setInit(r.fetch, r.useAbortSignal ? ? !0);
        const a = r.headers,
            c = r.timeout;
        let l = !1,
            u = !1,
            f = !1;
        if (o.onerror = p => {
                m(o instanceof Ic ? p instanceof Error ? p : new Error(`Request error while attempting to reach is ${r.url}`, {
                    cause: p
                }) : new Error(`Request error while attempting to reach is ${r.url}${p.lengthComputable?`(${p.loaded} of ${p.total} bytes transferred)`:""}`))
            }, o.ontimeout = p => {
                m(new Error(`Request timeout while attempting to reach ${r.url}${p.lengthComputable?`(${p.loaded} of ${p.total} bytes transferred)`:""}`))
            }, o.onabort = () => {
                h(!0), l = !0
            }, o.onreadystatechange = function() {
                c && (h(), s.socket = setTimeout(() => d("ESOCKETTIMEDOUT"), c.socket)), !l && o && o.readyState === 4 && o.status !== 0 && function() {
                    if (!(l || u || f)) {
                        if (o.status === 0) return void m(new Error("Unknown XHR error"));
                        h(), u = !0, t(null, {
                            body: o.response || (o.responseType === "" || o.responseType === "text" ? o.responseText : ""),
                            url: r.url,
                            method: r.method,
                            headers: cT(o.getAllResponseHeaders()),
                            statusCode: o.status,
                            statusMessage: o.statusText
                        })
                    }
                }()
            }, o.open(r.method, r.url, !0), o.withCredentials = !!r.withCredentials, a && o.setRequestHeader)
            for (const p in a) a.hasOwnProperty(p) && o.setRequestHeader(p, a[p]);
        return r.rawBody && (o.responseType = "arraybuffer"), e.applyMiddleware("onRequest", {
            options: r,
            adapter: Pc,
            request: o,
            context: e
        }), o.send(r.body || null), c && (s.connect = setTimeout(() => d("ETIMEDOUT"), c.connect)), {
            abort: function() {
                l = !0, o && o.abort()
            }
        };

        function d(p) {
            f = !0, o.abort();
            const _ = new Error(p === "ESOCKETTIMEDOUT" ? `Socket timed out on request to ${r.url}` : `Connection timed out on request to ${r.url}`);
            _.code = p, e.channels.error.publish(_)
        }

        function h(p) {
            (p || l || o && o.readyState >= 2 && s.connect) && clearTimeout(s.connect), s.socket && clearTimeout(s.socket)
        }

        function m(p) {
            if (u) return;
            h(!0), u = !0, o = null;
            const _ = p || new Error(`Network error while attempting to reach ${r.url}`);
            _.isNetworkError = !0, _.request = r, t(_)
        }
    },
    fT = (e = [], t = uT) => Im(e, t);
var dT = {},
    Xf, Qf, Zf, ed, td, Na = {
        exports: {}
    };
td || (td = 1, function(e, t) {
    t.formatArgs = function(r) {
        if (r[0] = (this.useColors ? "%c" : "") + this.namespace + (this.useColors ? " %c" : " ") + r[0] + (this.useColors ? "%c " : " ") + "+" + e.exports.humanize(this.diff), !this.useColors) return;
        const s = "color: " + this.color;
        r.splice(1, 0, s, "color: inherit");
        let i = 0,
            o = 0;
        r[0].replace(/%[a-zA-Z%]/g, a => {
            a !== "%%" && (i++, a === "%c" && (o = i))
        }), r.splice(o, 0, s)
    }, t.save = function(r) {
        try {
            r ? t.storage.setItem("debug", r) : t.storage.removeItem("debug")
        } catch {}
    }, t.load = function() {
        let r;
        try {
            r = t.storage.getItem("debug") || t.storage.getItem("DEBUG")
        } catch {}
        return !r && typeof process < "u" && "env" in process && (r = dT.DEBUG), r
    }, t.useColors = function() {
        if (typeof window < "u" && window.process && (window.process.type === "renderer" || window.process.__nwjs)) return !0;
        if (typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) return !1;
        let r;
        return typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator < "u" && navigator.userAgent && (r = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(r[1], 10) >= 31 || typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/)
    }, t.storage = function() {
        try {
            return localStorage
        } catch {}
    }(), t.destroy = (() => {
        let r = !1;
        return () => {
            r || (r = !0, console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`."))
        }
    })(), t.colors = ["#0000CC", "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", "#33CCFF", "#6600CC", "#6600FF", "#6633CC", "#6633FF", "#66CC00", "#66CC33", "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", "#CC0099", "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", "#CC6600", "#CC6633", "#CC9900", "#CC9933", "#CCCC00", "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", "#FF00CC", "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", "#FFCC00", "#FFCC33"], t.log = console.debug || console.log || (() => {}), e.exports = (ed ? Zf : (ed = 1, Zf = function(r) {
        function s(a) {
            let c, l, u, f = null;

            function d(...h) {
                if (!d.enabled) return;
                const m = d,
                    p = Number(new Date),
                    _ = p - (c || p);
                m.diff = _, m.prev = c, m.curr = p, c = p, h[0] = s.coerce(h[0]), typeof h[0] != "string" && h.unshift("%O");
                let y = 0;
                h[0] = h[0].replace(/%([a-zA-Z%])/g, (w, g) => {
                    if (w === "%%") return "%";
                    y++;
                    const v = s.formatters[g];
                    if (typeof v == "function") {
                        const b = h[y];
                        w = v.call(m, b), h.splice(y, 1), y--
                    }
                    return w
                }), s.formatArgs.call(m, h), (m.log || s.log).apply(m, h)
            }
            return d.namespace = a, d.useColors = s.useColors(), d.color = s.selectColor(a), d.extend = i, d.destroy = s.destroy, Object.defineProperty(d, "enabled", {
                enumerable: !0,
                configurable: !1,
                get: () => f !== null ? f : (l !== s.namespaces && (l = s.namespaces, u = s.enabled(a)), u),
                set: h => {
                    f = h
                }
            }), typeof s.init == "function" && s.init(d), d
        }

        function i(a, c) {
            const l = s(this.namespace + (typeof c > "u" ? ":" : c) + a);
            return l.log = this.log, l
        }

        function o(a, c) {
            let l = 0,
                u = 0,
                f = -1,
                d = 0;
            for (; l < a.length;)
                if (u < c.length && (c[u] === a[l] || c[u] === "*")) c[u] === "*" ? (f = u, d = l, u++) : (l++, u++);
                else {
                    if (f === -1) return !1;
                    u = f + 1, d++, l = d
                }
            for (; u < c.length && c[u] === "*";) u++;
            return u === c.length
        }
        return s.debug = s, s.default = s, s.coerce = function(a) {
            return a instanceof Error ? a.stack || a.message : a
        }, s.disable = function() {
            const a = [...s.names, ...s.skips.map(c => "-" + c)].join(",");
            return s.enable(""), a
        }, s.enable = function(a) {
            s.save(a), s.namespaces = a, s.names = [], s.skips = [];
            const c = (typeof a == "string" ? a : "").trim().replace(/\s+/g, ",").split(",").filter(Boolean);
            for (const l of c) l[0] === "-" ? s.skips.push(l.slice(1)) : s.names.push(l)
        }, s.enabled = function(a) {
            for (const c of s.skips)
                if (o(a, c)) return !1;
            for (const c of s.names)
                if (o(a, c)) return !0;
            return !1
        }, s.humanize = function() {
            if (Qf) return Xf;
            Qf = 1;
            var a = 1e3,
                c = 60 * a,
                l = 60 * c,
                u = 24 * l,
                f = 7 * u;

            function d(h, m, p, _) {
                var y = m >= 1.5 * p;
                return Math.round(h / p) + " " + _ + (y ? "s" : "")
            }
            return Xf = function(h, m) {
                m = m || {};
                var p, _, y = typeof h;
                if (y === "string" && h.length > 0) return function(w) {
                    if (!((w = String(w)).length > 100)) {
                        var g = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(w);
                        if (g) {
                            var v = parseFloat(g[1]);
                            switch ((g[2] || "ms").toLowerCase()) {
                                case "years":
                                case "year":
                                case "yrs":
                                case "yr":
                                case "y":
                                    return 315576e5 * v;
                                case "weeks":
                                case "week":
                                case "w":
                                    return v * f;
                                case "days":
                                case "day":
                                case "d":
                                    return v * u;
                                case "hours":
                                case "hour":
                                case "hrs":
                                case "hr":
                                case "h":
                                    return v * l;
                                case "minutes":
                                case "minute":
                                case "mins":
                                case "min":
                                case "m":
                                    return v * c;
                                case "seconds":
                                case "second":
                                case "secs":
                                case "sec":
                                case "s":
                                    return v * a;
                                case "milliseconds":
                                case "millisecond":
                                case "msecs":
                                case "msec":
                                case "ms":
                                    return v;
                                default:
                                    return
                            }
                        }
                    }
                }(h);
                if (y === "number" && isFinite(h)) return m.long ? (p = h, (_ = Math.abs(p)) >= u ? d(p, _, u, "day") : _ >= l ? d(p, _, l, "hour") : _ >= c ? d(p, _, c, "minute") : _ >= a ? d(p, _, a, "second") : p + " ms") : function(w) {
                    var g = Math.abs(w);
                    return g >= u ? Math.round(w / u) + "d" : g >= l ? Math.round(w / l) + "h" : g >= c ? Math.round(w / c) + "m" : g >= a ? Math.round(w / a) + "s" : w + "ms"
                }(h);
                throw new Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(h))
            }
        }(), s.destroy = function() {
            console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.")
        }, Object.keys(r).forEach(a => {
            s[a] = r[a]
        }), s.names = [], s.skips = [], s.formatters = {}, s.selectColor = function(a) {
            let c = 0;
            for (let l = 0; l < a.length; l++) c = (c << 5) - c + a.charCodeAt(l), c |= 0;
            return s.colors[Math.abs(c) % s.colors.length]
        }, s.enable(s.load()), s
    }))(t);
    const {
        formatters: n
    } = e.exports;
    n.j = function(r) {
        try {
            return JSON.stringify(r)
        } catch (s) {
            return "[UnexpectedJSONParseError]: " + s.message
        }
    }
}(Na, Na.exports)), Na.exports;
const hT = typeof Buffer > "u" ? () => !1 : e => Buffer.isBuffer(e);

function nd(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}

function pT(e) {
    if (nd(e) === !1) return !1;
    const t = e.constructor;
    if (t === void 0) return !0;
    const n = t.prototype;
    return !(nd(n) === !1 || n.hasOwnProperty("isPrototypeOf") === !1)
}
const mT = ["boolean", "string", "number"];

function gT() {
    return {
        processOptions: e => {
            const t = e.body;
            return !t || typeof t.pipe == "function" || hT(t) || mT.indexOf(typeof t) === -1 && !Array.isArray(t) && !pT(t) ? e : Object.assign({}, e, {
                body: JSON.stringify(e.body),
                headers: Object.assign({}, e.headers, {
                    "Content-Type": "application/json"
                })
            })
        }
    }
}

function yT(e) {
    return {
        onResponse: n => {
            const r = n.headers["content-type"] || "",
                s = e && e.force || r.indexOf("application/json") !== -1;
            return n.body && r && s ? Object.assign({}, n, {
                body: t(n.body)
            }) : n
        },
        processOptions: n => Object.assign({}, n, {
            headers: Object.assign({
                Accept: "application/json"
            }, n.headers)
        })
    };

    function t(n) {
        try {
            return JSON.parse(n)
        } catch (r) {
            throw r.message = `Failed to parsed response body as JSON: ${r.message}`, r
        }
    }
}
let Fs = {};
typeof globalThis < "u" ? Fs = globalThis : typeof window < "u" ? Fs = window : typeof global < "u" ? Fs = global : typeof self < "u" && (Fs = self);
var vT = Fs;

function _T(e = {}) {
    const t = e.implementation || vT.Observable;
    if (!t) throw new Error("`Observable` is not available in global scope, and no implementation was passed");
    return {
        onReturn: (n, r) => new t(s => (n.error.subscribe(i => s.error(i)), n.progress.subscribe(i => s.next(Object.assign({
            type: "progress"
        }, i))), n.response.subscribe(i => {
            s.next(Object.assign({
                type: "response"
            }, i)), s.complete()
        }), n.request.publish(r), () => n.abort.publish()))
    }
}

function bT() {
    return {
        onRequest: e => {
            if (e.adapter !== "xhr") return;
            const t = e.request,
                n = e.context;

            function r(s) {
                return i => {
                    const o = i.lengthComputable ? i.loaded / i.total * 100 : -1;
                    n.channels.progress.publish({
                        stage: s,
                        percent: o,
                        total: i.total,
                        loaded: i.loaded,
                        lengthComputable: i.lengthComputable
                    })
                }
            }
            "upload" in t && "onprogress" in t.upload && (t.upload.onprogress = r("upload")), "onprogress" in t && (t.onprogress = r("download"))
        }
    }
}
var Pm = (e, t, n) => (n.method === "GET" || n.method === "HEAD") && (e.isNetworkError || !1);

function wT(e) {
    return 100 * Math.pow(2, e) + 100 * Math.random()
}
const $l = (e = {}) => (t => {
    const n = t.maxRetries || 5,
        r = t.retryDelay || wT,
        s = t.shouldRetry;
    return {
        onError: (i, o) => {
            const a = o.options,
                c = a.maxRetries || n,
                l = a.retryDelay || r,
                u = a.shouldRetry || s,
                f = a.attemptNumber || 0;
            if ((d = a.body) !== null && typeof d == "object" && typeof d.pipe == "function" || !u(i, f, a) || f >= c) return i;
            var d;
            const h = Object.assign({}, o, {
                options: Object.assign({}, a, {
                    attemptNumber: f + 1
                })
            });
            return setTimeout(() => o.channels.request.publish(h), l(f)), null
        }
    }
})({
    shouldRetry: Pm,
    ...e
});
$l.shouldRetry = Pm;
var Mc = function(e, t) {
    return Mc = Object.setPrototypeOf || {
        __proto__: []
    }
    instanceof Array && function(n, r) {
        n.__proto__ = r
    } || function(n, r) {
        for (var s in r) Object.prototype.hasOwnProperty.call(r, s) && (n[s] = r[s])
    }, Mc(e, t)
};

function Vn(e, t) {
    if (typeof t != "function" && t !== null) throw new TypeError("Class extends value " + String(t) + " is not a constructor or null");
    Mc(e, t);

    function n() {
        this.constructor = e
    }
    e.prototype = t === null ? Object.create(t) : (n.prototype = t.prototype, new n)
}

function ST(e, t, n, r) {
    function s(i) {
        return i instanceof n ? i : new n(function(o) {
            o(i)
        })
    }
    return new(n || (n = Promise))(function(i, o) {
        function a(u) {
            try {
                l(r.next(u))
            } catch (f) {
                o(f)
            }
        }

        function c(u) {
            try {
                l(r.throw(u))
            } catch (f) {
                o(f)
            }
        }

        function l(u) {
            u.done ? i(u.value) : s(u.value).then(a, c)
        }
        l((r = r.apply(e, t || [])).next())
    })
}

function Mm(e, t) {
    var n = {
            label: 0,
            sent: function() {
                if (i[0] & 1) throw i[1];
                return i[1]
            },
            trys: [],
            ops: []
        },
        r, s, i, o = Object.create((typeof Iterator == "function" ? Iterator : Object).prototype);
    return o.next = a(0), o.throw = a(1), o.return = a(2), typeof Symbol == "function" && (o[Symbol.iterator] = function() {
        return this
    }), o;

    function a(l) {
        return function(u) {
            return c([l, u])
        }
    }

    function c(l) {
        if (r) throw new TypeError("Generator is already executing.");
        for (; o && (o = 0, l[0] && (n = 0)), n;) try {
            if (r = 1, s && (i = l[0] & 2 ? s.return : l[0] ? s.throw || ((i = s.return) && i.call(s), 0) : s.next) && !(i = i.call(s, l[1])).done) return i;
            switch (s = 0, i && (l = [l[0] & 2, i.value]), l[0]) {
                case 0:
                case 1:
                    i = l;
                    break;
                case 4:
                    return n.label++, {
                        value: l[1],
                        done: !1
                    };
                case 5:
                    n.label++, s = l[1], l = [0];
                    continue;
                case 7:
                    l = n.ops.pop(), n.trys.pop();
                    continue;
                default:
                    if (i = n.trys, !(i = i.length > 0 && i[i.length - 1]) && (l[0] === 6 || l[0] === 2)) {
                        n = 0;
                        continue
                    }
                    if (l[0] === 3 && (!i || l[1] > i[0] && l[1] < i[3])) {
                        n.label = l[1];
                        break
                    }
                    if (l[0] === 6 && n.label < i[1]) {
                        n.label = i[1], i = l;
                        break
                    }
                    if (i && n.label < i[2]) {
                        n.label = i[2], n.ops.push(l);
                        break
                    }
                    i[2] && n.ops.pop(), n.trys.pop();
                    continue
            }
            l = t.call(e, n)
        } catch (u) {
            l = [6, u], s = 0
        } finally {
            r = i = 0
        }
        if (l[0] & 5) throw l[1];
        return {
            value: l[0] ? l[1] : void 0,
            done: !0
        }
    }
}

function gs(e) {
    var t = typeof Symbol == "function" && Symbol.iterator,
        n = t && e[t],
        r = 0;
    if (n) return n.call(e);
    if (e && typeof e.length == "number") return {
        next: function() {
            return e && r >= e.length && (e = void 0), {
                value: e && e[r++],
                done: !e
            }
        }
    };
    throw new TypeError(t ? "Object is not iterable." : "Symbol.iterator is not defined.")
}

function Pn(e, t) {
    var n = typeof Symbol == "function" && e[Symbol.iterator];
    if (!n) return e;
    var r = n.call(e),
        s, i = [],
        o;
    try {
        for (;
            (t === void 0 || t-- > 0) && !(s = r.next()).done;) i.push(s.value)
    } catch (a) {
        o = {
            error: a
        }
    } finally {
        try {
            s && !s.done && (n = r.return) && n.call(r)
        } finally {
            if (o) throw o.error
        }
    }
    return i
}

function Mn(e, t, n) {
    if (n || arguments.length === 2)
        for (var r = 0, s = t.length, i; r < s; r++)(i || !(r in t)) && (i || (i = Array.prototype.slice.call(t, 0, r)), i[r] = t[r]);
    return e.concat(i || Array.prototype.slice.call(t))
}

function rs(e) {
    return this instanceof rs ? (this.v = e, this) : new rs(e)
}

function TT(e, t, n) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var r = n.apply(e, t || []),
        s, i = [];
    return s = Object.create((typeof AsyncIterator == "function" ? AsyncIterator : Object).prototype), a("next"), a("throw"), a("return", o), s[Symbol.asyncIterator] = function() {
        return this
    }, s;

    function o(h) {
        return function(m) {
            return Promise.resolve(m).then(h, f)
        }
    }

    function a(h, m) {
        r[h] && (s[h] = function(p) {
            return new Promise(function(_, y) {
                i.push([h, p, _, y]) > 1 || c(h, p)
            })
        }, m && (s[h] = m(s[h])))
    }

    function c(h, m) {
        try {
            l(r[h](m))
        } catch (p) {
            d(i[0][3], p)
        }
    }

    function l(h) {
        h.value instanceof rs ? Promise.resolve(h.value.v).then(u, f) : d(i[0][2], h)
    }

    function u(h) {
        c("next", h)
    }

    function f(h) {
        c("throw", h)
    }

    function d(h, m) {
        h(m), i.shift(), i.length && c(i[0][0], i[0][1])
    }
}

function ET(e) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var t = e[Symbol.asyncIterator],
        n;
    return t ? t.call(e) : (e = typeof gs == "function" ? gs(e) : e[Symbol.iterator](), n = {}, r("next"), r("throw"), r("return"), n[Symbol.asyncIterator] = function() {
        return this
    }, n);

    function r(i) {
        n[i] = e[i] && function(o) {
            return new Promise(function(a, c) {
                o = e[i](o), s(a, c, o.done, o.value)
            })
        }
    }

    function s(i, o, a, c) {
        Promise.resolve(c).then(function(l) {
            i({
                value: l,
                done: a
            })
        }, o)
    }
}

function je(e) {
    return typeof e == "function"
}

function Dl(e) {
    var t = function(r) {
            Error.call(r), r.stack = new Error().stack
        },
        n = e(t);
    return n.prototype = Object.create(Error.prototype), n.prototype.constructor = n, n
}
var Ba = Dl(function(e) {
    return function(n) {
        e(this), this.message = n ? n.length + ` errors occurred during unsubscription:
` + n.map(function(r, s) {
            return s + 1 + ") " + r.toString()
        }).join(`
  `) : "", this.name = "UnsubscriptionError", this.errors = n
    }
});

function No(e, t) {
    if (e) {
        var n = e.indexOf(t);
        0 <= n && e.splice(n, 1)
    }
}
var Li = function() {
        function e(t) {
            this.initialTeardown = t, this.closed = !1, this._parentage = null, this._finalizers = null
        }
        return e.prototype.unsubscribe = function() {
            var t, n, r, s, i;
            if (!this.closed) {
                this.closed = !0;
                var o = this._parentage;
                if (o)
                    if (this._parentage = null, Array.isArray(o)) try {
                        for (var a = gs(o), c = a.next(); !c.done; c = a.next()) {
                            var l = c.value;
                            l.remove(this)
                        }
                    } catch (p) {
                        t = {
                            error: p
                        }
                    } finally {
                        try {
                            c && !c.done && (n = a.return) && n.call(a)
                        } finally {
                            if (t) throw t.error
                        }
                    } else o.remove(this);
                var u = this.initialTeardown;
                if (je(u)) try {
                    u()
                } catch (p) {
                    i = p instanceof Ba ? p.errors : [p]
                }
                var f = this._finalizers;
                if (f) {
                    this._finalizers = null;
                    try {
                        for (var d = gs(f), h = d.next(); !h.done; h = d.next()) {
                            var m = h.value;
                            try {
                                rd(m)
                            } catch (p) {
                                i = i ? ? [], p instanceof Ba ? i = Mn(Mn([], Pn(i)), Pn(p.errors)) : i.push(p)
                            }
                        }
                    } catch (p) {
                        r = {
                            error: p
                        }
                    } finally {
                        try {
                            h && !h.done && (s = d.return) && s.call(d)
                        } finally {
                            if (r) throw r.error
                        }
                    }
                }
                if (i) throw new Ba(i)
            }
        }, e.prototype.add = function(t) {
            var n;
            if (t && t !== this)
                if (this.closed) rd(t);
                else {
                    if (t instanceof e) {
                        if (t.closed || t._hasParent(this)) return;
                        t._addParent(this)
                    }(this._finalizers = (n = this._finalizers) !== null && n !== void 0 ? n : []).push(t)
                }
        }, e.prototype._hasParent = function(t) {
            var n = this._parentage;
            return n === t || Array.isArray(n) && n.includes(t)
        }, e.prototype._addParent = function(t) {
            var n = this._parentage;
            this._parentage = Array.isArray(n) ? (n.push(t), n) : n ? [n, t] : t
        }, e.prototype._removeParent = function(t) {
            var n = this._parentage;
            n === t ? this._parentage = null : Array.isArray(n) && No(n, t)
        }, e.prototype.remove = function(t) {
            var n = this._finalizers;
            n && No(n, t), t instanceof e && t._removeParent(this)
        }, e.EMPTY = function() {
            var t = new e;
            return t.closed = !0, t
        }(), e
    }(),
    km = Li.EMPTY;

function $m(e) {
    return e instanceof Li || e && "closed" in e && je(e.remove) && je(e.add) && je(e.unsubscribe)
}

function rd(e) {
    je(e) ? e() : e.unsubscribe()
}
var xT = {
        Promise: void 0
    },
    CT = {
        setTimeout: function(e, t) {
            for (var n = [], r = 2; r < arguments.length; r++) n[r - 2] = arguments[r];
            return setTimeout.apply(void 0, Mn([e, t], Pn(n)))
        },
        clearTimeout: function(e) {
            return clearTimeout(e)
        },
        delegate: void 0
    };

function Dm(e) {
    CT.setTimeout(function() {
        throw e
    })
}

function sd() {}

function po(e) {
    e()
}
var jl = function(e) {
        Vn(t, e);

        function t(n) {
            var r = e.call(this) || this;
            return r.isStopped = !1, n ? (r.destination = n, $m(n) && n.add(r)) : r.destination = OT, r
        }
        return t.create = function(n, r, s) {
            return new ys(n, r, s)
        }, t.prototype.next = function(n) {
            this.isStopped || this._next(n)
        }, t.prototype.error = function(n) {
            this.isStopped || (this.isStopped = !0, this._error(n))
        }, t.prototype.complete = function() {
            this.isStopped || (this.isStopped = !0, this._complete())
        }, t.prototype.unsubscribe = function() {
            this.closed || (this.isStopped = !0, e.prototype.unsubscribe.call(this), this.destination = null)
        }, t.prototype._next = function(n) {
            this.destination.next(n)
        }, t.prototype._error = function(n) {
            try {
                this.destination.error(n)
            } finally {
                this.unsubscribe()
            }
        }, t.prototype._complete = function() {
            try {
                this.destination.complete()
            } finally {
                this.unsubscribe()
            }
        }, t
    }(Li),
    AT = function() {
        function e(t) {
            this.partialObserver = t
        }
        return e.prototype.next = function(t) {
            var n = this.partialObserver;
            if (n.next) try {
                n.next(t)
            } catch (r) {
                so(r)
            }
        }, e.prototype.error = function(t) {
            var n = this.partialObserver;
            if (n.error) try {
                n.error(t)
            } catch (r) {
                so(r)
            } else so(t)
        }, e.prototype.complete = function() {
            var t = this.partialObserver;
            if (t.complete) try {
                t.complete()
            } catch (n) {
                so(n)
            }
        }, e
    }(),
    ys = function(e) {
        Vn(t, e);

        function t(n, r, s) {
            var i = e.call(this) || this,
                o;
            return je(n) || !n ? o = {
                next: n ? ? void 0,
                error: r ? ? void 0,
                complete: s ? ? void 0
            } : o = n, i.destination = new AT(o), i
        }
        return t
    }(jl);

function so(e) {
    Dm(e)
}

function RT(e) {
    throw e
}
var OT = {
        closed: !0,
        next: sd,
        error: RT,
        complete: sd
    },
    Vl = function() {
        return typeof Symbol == "function" && Symbol.observable || "@@observable"
    }();

function ua(e) {
    return e
}

function IT() {
    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    return jm(e)
}

function jm(e) {
    return e.length === 0 ? ua : e.length === 1 ? e[0] : function(n) {
        return e.reduce(function(r, s) {
            return s(r)
        }, n)
    }
}
var He = function() {
    function e(t) {
        t && (this._subscribe = t)
    }
    return e.prototype.lift = function(t) {
        var n = new e;
        return n.source = this, n.operator = t, n
    }, e.prototype.subscribe = function(t, n, r) {
        var s = this,
            i = MT(t) ? t : new ys(t, n, r);
        return po(function() {
            var o = s,
                a = o.operator,
                c = o.source;
            i.add(a ? a.call(i, c) : c ? s._subscribe(i) : s._trySubscribe(i))
        }), i
    }, e.prototype._trySubscribe = function(t) {
        try {
            return this._subscribe(t)
        } catch (n) {
            t.error(n)
        }
    }, e.prototype.forEach = function(t, n) {
        var r = this;
        return n = id(n), new n(function(s, i) {
            var o = new ys({
                next: function(a) {
                    try {
                        t(a)
                    } catch (c) {
                        i(c), o.unsubscribe()
                    }
                },
                error: i,
                complete: s
            });
            r.subscribe(o)
        })
    }, e.prototype._subscribe = function(t) {
        var n;
        return (n = this.source) === null || n === void 0 ? void 0 : n.subscribe(t)
    }, e.prototype[Vl] = function() {
        return this
    }, e.prototype.pipe = function() {
        for (var t = [], n = 0; n < arguments.length; n++) t[n] = arguments[n];
        return jm(t)(this)
    }, e.prototype.toPromise = function(t) {
        var n = this;
        return t = id(t), new t(function(r, s) {
            var i;
            n.subscribe(function(o) {
                return i = o
            }, function(o) {
                return s(o)
            }, function() {
                return r(i)
            })
        })
    }, e.create = function(t) {
        return new e(t)
    }, e
}();

function id(e) {
    var t;
    return (t = e ? ? xT.Promise) !== null && t !== void 0 ? t : Promise
}

function PT(e) {
    return e && je(e.next) && je(e.error) && je(e.complete)
}

function MT(e) {
    return e && e instanceof jl || PT(e) && $m(e)
}

function kT(e) {
    return je(e == null ? void 0 : e.lift)
}

function an(e) {
    return function(t) {
        if (kT(t)) return t.lift(function(n) {
            try {
                return e(n, this)
            } catch (r) {
                this.error(r)
            }
        });
        throw new TypeError("Unable to lift unknown Observable type")
    }
}

function sr(e, t, n, r, s) {
    return new $T(e, t, n, r, s)
}
var $T = function(e) {
        Vn(t, e);

        function t(n, r, s, i, o, a) {
            var c = e.call(this, n) || this;
            return c.onFinalize = o, c.shouldUnsubscribe = a, c._next = r ? function(l) {
                try {
                    r(l)
                } catch (u) {
                    n.error(u)
                }
            } : e.prototype._next, c._error = i ? function(l) {
                try {
                    i(l)
                } catch (u) {
                    n.error(u)
                } finally {
                    this.unsubscribe()
                }
            } : e.prototype._error, c._complete = s ? function() {
                try {
                    s()
                } catch (l) {
                    n.error(l)
                } finally {
                    this.unsubscribe()
                }
            } : e.prototype._complete, c
        }
        return t.prototype.unsubscribe = function() {
            var n;
            if (!this.shouldUnsubscribe || this.shouldUnsubscribe()) {
                var r = this.closed;
                e.prototype.unsubscribe.call(this), !r && ((n = this.onFinalize) === null || n === void 0 || n.call(this))
            }
        }, t
    }(jl),
    DT = Dl(function(e) {
        return function() {
            e(this), this.name = "ObjectUnsubscribedError", this.message = "object unsubscribed"
        }
    }),
    Ll = function(e) {
        Vn(t, e);

        function t() {
            var n = e.call(this) || this;
            return n.closed = !1, n.currentObservers = null, n.observers = [], n.isStopped = !1, n.hasError = !1, n.thrownError = null, n
        }
        return t.prototype.lift = function(n) {
            var r = new od(this, this);
            return r.operator = n, r
        }, t.prototype._throwIfClosed = function() {
            if (this.closed) throw new DT
        }, t.prototype.next = function(n) {
            var r = this;
            po(function() {
                var s, i;
                if (r._throwIfClosed(), !r.isStopped) {
                    r.currentObservers || (r.currentObservers = Array.from(r.observers));
                    try {
                        for (var o = gs(r.currentObservers), a = o.next(); !a.done; a = o.next()) {
                            var c = a.value;
                            c.next(n)
                        }
                    } catch (l) {
                        s = {
                            error: l
                        }
                    } finally {
                        try {
                            a && !a.done && (i = o.return) && i.call(o)
                        } finally {
                            if (s) throw s.error
                        }
                    }
                }
            })
        }, t.prototype.error = function(n) {
            var r = this;
            po(function() {
                if (r._throwIfClosed(), !r.isStopped) {
                    r.hasError = r.isStopped = !0, r.thrownError = n;
                    for (var s = r.observers; s.length;) s.shift().error(n)
                }
            })
        }, t.prototype.complete = function() {
            var n = this;
            po(function() {
                if (n._throwIfClosed(), !n.isStopped) {
                    n.isStopped = !0;
                    for (var r = n.observers; r.length;) r.shift().complete()
                }
            })
        }, t.prototype.unsubscribe = function() {
            this.isStopped = this.closed = !0, this.observers = this.currentObservers = null
        }, Object.defineProperty(t.prototype, "observed", {
            get: function() {
                var n;
                return ((n = this.observers) === null || n === void 0 ? void 0 : n.length) > 0
            },
            enumerable: !1,
            configurable: !0
        }), t.prototype._trySubscribe = function(n) {
            return this._throwIfClosed(), e.prototype._trySubscribe.call(this, n)
        }, t.prototype._subscribe = function(n) {
            return this._throwIfClosed(), this._checkFinalizedStatuses(n), this._innerSubscribe(n)
        }, t.prototype._innerSubscribe = function(n) {
            var r = this,
                s = this,
                i = s.hasError,
                o = s.isStopped,
                a = s.observers;
            return i || o ? km : (this.currentObservers = null, a.push(n), new Li(function() {
                r.currentObservers = null, No(a, n)
            }))
        }, t.prototype._checkFinalizedStatuses = function(n) {
            var r = this,
                s = r.hasError,
                i = r.thrownError,
                o = r.isStopped;
            s ? n.error(i) : o && n.complete()
        }, t.prototype.asObservable = function() {
            var n = new He;
            return n.source = this, n
        }, t.create = function(n, r) {
            return new od(n, r)
        }, t
    }(He),
    od = function(e) {
        Vn(t, e);

        function t(n, r) {
            var s = e.call(this) || this;
            return s.destination = n, s.source = r, s
        }
        return t.prototype.next = function(n) {
            var r, s;
            (s = (r = this.destination) === null || r === void 0 ? void 0 : r.next) === null || s === void 0 || s.call(r, n)
        }, t.prototype.error = function(n) {
            var r, s;
            (s = (r = this.destination) === null || r === void 0 ? void 0 : r.error) === null || s === void 0 || s.call(r, n)
        }, t.prototype.complete = function() {
            var n, r;
            (r = (n = this.destination) === null || n === void 0 ? void 0 : n.complete) === null || r === void 0 || r.call(n)
        }, t.prototype._subscribe = function(n) {
            var r, s;
            return (s = (r = this.source) === null || r === void 0 ? void 0 : r.subscribe(n)) !== null && s !== void 0 ? s : km
        }, t
    }(Ll),
    Fl = {
        now: function() {
            return (Fl.delegate || Date).now()
        },
        delegate: void 0
    },
    jT = function(e) {
        Vn(t, e);

        function t(n, r, s) {
            n === void 0 && (n = 1 / 0), r === void 0 && (r = 1 / 0), s === void 0 && (s = Fl);
            var i = e.call(this) || this;
            return i._bufferSize = n, i._windowTime = r, i._timestampProvider = s, i._buffer = [], i._infiniteTimeWindow = !0, i._infiniteTimeWindow = r === 1 / 0, i._bufferSize = Math.max(1, n), i._windowTime = Math.max(1, r), i
        }
        return t.prototype.next = function(n) {
            var r = this,
                s = r.isStopped,
                i = r._buffer,
                o = r._infiniteTimeWindow,
                a = r._timestampProvider,
                c = r._windowTime;
            s || (i.push(n), !o && i.push(a.now() + c)), this._trimBuffer(), e.prototype.next.call(this, n)
        }, t.prototype._subscribe = function(n) {
            this._throwIfClosed(), this._trimBuffer();
            for (var r = this._innerSubscribe(n), s = this, i = s._infiniteTimeWindow, o = s._buffer, a = o.slice(), c = 0; c < a.length && !n.closed; c += i ? 1 : 2) n.next(a[c]);
            return this._checkFinalizedStatuses(n), r
        }, t.prototype._trimBuffer = function() {
            var n = this,
                r = n._bufferSize,
                s = n._timestampProvider,
                i = n._buffer,
                o = n._infiniteTimeWindow,
                a = (o ? 1 : 2) * r;
            if (r < 1 / 0 && a < i.length && i.splice(0, i.length - a), !o) {
                for (var c = s.now(), l = 0, u = 1; u < i.length && i[u] <= c; u += 2) l = u;
                l && i.splice(0, l + 1)
            }
        }, t
    }(Ll),
    VT = function(e) {
        Vn(t, e);

        function t(n, r) {
            return e.call(this) || this
        }
        return t.prototype.schedule = function(n, r) {
            return this
        }, t
    }(Li),
    ad = {
        setInterval: function(e, t) {
            for (var n = [], r = 2; r < arguments.length; r++) n[r - 2] = arguments[r];
            return setInterval.apply(void 0, Mn([e, t], Pn(n)))
        },
        clearInterval: function(e) {
            return clearInterval(e)
        },
        delegate: void 0
    },
    LT = function(e) {
        Vn(t, e);

        function t(n, r) {
            var s = e.call(this, n, r) || this;
            return s.scheduler = n, s.work = r, s.pending = !1, s
        }
        return t.prototype.schedule = function(n, r) {
            var s;
            if (r === void 0 && (r = 0), this.closed) return this;
            this.state = n;
            var i = this.id,
                o = this.scheduler;
            return i != null && (this.id = this.recycleAsyncId(o, i, r)), this.pending = !0, this.delay = r, this.id = (s = this.id) !== null && s !== void 0 ? s : this.requestAsyncId(o, this.id, r), this
        }, t.prototype.requestAsyncId = function(n, r, s) {
            return s === void 0 && (s = 0), ad.setInterval(n.flush.bind(n, this), s)
        }, t.prototype.recycleAsyncId = function(n, r, s) {
            if (s === void 0 && (s = 0), s != null && this.delay === s && this.pending === !1) return r;
            r != null && ad.clearInterval(r)
        }, t.prototype.execute = function(n, r) {
            if (this.closed) return new Error("executing a cancelled action");
            this.pending = !1;
            var s = this._execute(n, r);
            if (s) return s;
            this.pending === !1 && this.id != null && (this.id = this.recycleAsyncId(this.scheduler, this.id, null))
        }, t.prototype._execute = function(n, r) {
            var s = !1,
                i;
            try {
                this.work(n)
            } catch (o) {
                s = !0, i = o || new Error("Scheduled action threw falsy error")
            }
            if (s) return this.unsubscribe(), i
        }, t.prototype.unsubscribe = function() {
            if (!this.closed) {
                var n = this,
                    r = n.id,
                    s = n.scheduler,
                    i = s.actions;
                this.work = this.state = this.scheduler = null, this.pending = !1, No(i, this), r != null && (this.id = this.recycleAsyncId(s, r, null)), this.delay = null, e.prototype.unsubscribe.call(this)
            }
        }, t
    }(VT),
    cd = function() {
        function e(t, n) {
            n === void 0 && (n = e.now), this.schedulerActionCtor = t, this.now = n
        }
        return e.prototype.schedule = function(t, n, r) {
            return n === void 0 && (n = 0), new this.schedulerActionCtor(this, t).schedule(r, n)
        }, e.now = Fl.now, e
    }(),
    FT = function(e) {
        Vn(t, e);

        function t(n, r) {
            r === void 0 && (r = cd.now);
            var s = e.call(this, n, r) || this;
            return s.actions = [], s._active = !1, s
        }
        return t.prototype.flush = function(n) {
            var r = this.actions;
            if (this._active) {
                r.push(n);
                return
            }
            var s;
            this._active = !0;
            do
                if (s = n.execute(n.state, n.delay)) break; while (n = r.shift());
            if (this._active = !1, s) {
                for (; n = r.shift();) n.unsubscribe();
                throw s
            }
        }, t
    }(cd),
    NT = new FT(LT),
    BT = NT,
    Vm = new He(function(e) {
        return e.complete()
    });

function HT(e) {
    return e && je(e.schedule)
}

function Nl(e) {
    return e[e.length - 1]
}

function UT(e) {
    return je(Nl(e)) ? e.pop() : void 0
}

function Bl(e) {
    return HT(Nl(e)) ? e.pop() : void 0
}

function qT(e, t) {
    return typeof Nl(e) == "number" ? e.pop() : t
}
var Lm = function(e) {
    return e && typeof e.length == "number" && typeof e != "function"
};

function Fm(e) {
    return je(e == null ? void 0 : e.then)
}

function Nm(e) {
    return je(e[Vl])
}

function Bm(e) {
    return Symbol.asyncIterator && je(e == null ? void 0 : e[Symbol.asyncIterator])
}

function Hm(e) {
    return new TypeError("You provided " + (e !== null && typeof e == "object" ? "an invalid object" : "'" + e + "'") + " where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.")
}

function WT() {
    return typeof Symbol != "function" || !Symbol.iterator ? "@@iterator" : Symbol.iterator
}
var Um = WT();

function qm(e) {
    return je(e == null ? void 0 : e[Um])
}

function Wm(e) {
    return TT(this, arguments, function() {
        var n, r, s, i;
        return Mm(this, function(o) {
            switch (o.label) {
                case 0:
                    n = e.getReader(), o.label = 1;
                case 1:
                    o.trys.push([1, , 9, 10]), o.label = 2;
                case 2:
                    return [4, rs(n.read())];
                case 3:
                    return r = o.sent(), s = r.value, i = r.done, i ? [4, rs(void 0)] : [3, 5];
                case 4:
                    return [2, o.sent()];
                case 5:
                    return [4, rs(s)];
                case 6:
                    return [4, o.sent()];
                case 7:
                    return o.sent(), [3, 2];
                case 8:
                    return [3, 10];
                case 9:
                    return n.releaseLock(), [7];
                case 10:
                    return [2]
            }
        })
    })
}

function Km(e) {
    return je(e == null ? void 0 : e.getReader)
}

function cn(e) {
    if (e instanceof He) return e;
    if (e != null) {
        if (Nm(e)) return KT(e);
        if (Lm(e)) return zT(e);
        if (Fm(e)) return GT(e);
        if (Bm(e)) return zm(e);
        if (qm(e)) return YT(e);
        if (Km(e)) return JT(e)
    }
    throw Hm(e)
}

function KT(e) {
    return new He(function(t) {
        var n = e[Vl]();
        if (je(n.subscribe)) return n.subscribe(t);
        throw new TypeError("Provided object does not correctly implement Symbol.observable")
    })
}

function zT(e) {
    return new He(function(t) {
        for (var n = 0; n < e.length && !t.closed; n++) t.next(e[n]);
        t.complete()
    })
}

function GT(e) {
    return new He(function(t) {
        e.then(function(n) {
            t.closed || (t.next(n), t.complete())
        }, function(n) {
            return t.error(n)
        }).then(null, Dm)
    })
}

function YT(e) {
    return new He(function(t) {
        var n, r;
        try {
            for (var s = gs(e), i = s.next(); !i.done; i = s.next()) {
                var o = i.value;
                if (t.next(o), t.closed) return
            }
        } catch (a) {
            n = {
                error: a
            }
        } finally {
            try {
                i && !i.done && (r = s.return) && r.call(s)
            } finally {
                if (n) throw n.error
            }
        }
        t.complete()
    })
}

function zm(e) {
    return new He(function(t) {
        XT(e, t).catch(function(n) {
            return t.error(n)
        })
    })
}

function JT(e) {
    return zm(Wm(e))
}

function XT(e, t) {
    var n, r, s, i;
    return ST(this, void 0, void 0, function() {
        var o, a;
        return Mm(this, function(c) {
            switch (c.label) {
                case 0:
                    c.trys.push([0, 5, 6, 11]), n = ET(e), c.label = 1;
                case 1:
                    return [4, n.next()];
                case 2:
                    if (r = c.sent(), !!r.done) return [3, 4];
                    if (o = r.value, t.next(o), t.closed) return [2];
                    c.label = 3;
                case 3:
                    return [3, 1];
                case 4:
                    return [3, 11];
                case 5:
                    return a = c.sent(), s = {
                        error: a
                    }, [3, 11];
                case 6:
                    return c.trys.push([6, , 9, 10]), r && !r.done && (i = n.return) ? [4, i.call(n)] : [3, 8];
                case 7:
                    c.sent(), c.label = 8;
                case 8:
                    return [3, 10];
                case 9:
                    if (s) throw s.error;
                    return [7];
                case 10:
                    return [7];
                case 11:
                    return t.complete(), [2]
            }
        })
    })
}

function Pr(e, t, n, r, s) {
    r === void 0 && (r = 0), s === void 0 && (s = !1);
    var i = t.schedule(function() {
        n(), s ? e.add(this.schedule(null, r)) : this.unsubscribe()
    }, r);
    if (e.add(i), !s) return i
}

function Gm(e, t) {
    return t === void 0 && (t = 0), an(function(n, r) {
        n.subscribe(sr(r, function(s) {
            return Pr(r, e, function() {
                return r.next(s)
            }, t)
        }, function() {
            return Pr(r, e, function() {
                return r.complete()
            }, t)
        }, function(s) {
            return Pr(r, e, function() {
                return r.error(s)
            }, t)
        }))
    })
}

function Ym(e, t) {
    return t === void 0 && (t = 0), an(function(n, r) {
        r.add(e.schedule(function() {
            return n.subscribe(r)
        }, t))
    })
}

function QT(e, t) {
    return cn(e).pipe(Ym(t), Gm(t))
}

function ZT(e, t) {
    return cn(e).pipe(Ym(t), Gm(t))
}

function eE(e, t) {
    return new He(function(n) {
        var r = 0;
        return t.schedule(function() {
            r === e.length ? n.complete() : (n.next(e[r++]), n.closed || this.schedule())
        })
    })
}

function tE(e, t) {
    return new He(function(n) {
        var r;
        return Pr(n, t, function() {
                r = e[Um](), Pr(n, t, function() {
                    var s, i, o;
                    try {
                        s = r.next(), i = s.value, o = s.done
                    } catch (a) {
                        n.error(a);
                        return
                    }
                    o ? n.complete() : n.next(i)
                }, 0, !0)
            }),
            function() {
                return je(r == null ? void 0 : r.return) && r.return()
            }
    })
}

function Jm(e, t) {
    if (!e) throw new Error("Iterable cannot be null");
    return new He(function(n) {
        Pr(n, t, function() {
            var r = e[Symbol.asyncIterator]();
            Pr(n, t, function() {
                r.next().then(function(s) {
                    s.done ? n.complete() : n.next(s.value)
                })
            }, 0, !0)
        })
    })
}

function nE(e, t) {
    return Jm(Wm(e), t)
}

function rE(e, t) {
    if (e != null) {
        if (Nm(e)) return QT(e, t);
        if (Lm(e)) return eE(e, t);
        if (Fm(e)) return ZT(e, t);
        if (Bm(e)) return Jm(e, t);
        if (qm(e)) return tE(e, t);
        if (Km(e)) return nE(e, t)
    }
    throw Hm(e)
}

function Fi(e, t) {
    return t ? rE(e, t) : cn(e)
}

function fa() {
    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = Bl(e);
    return Fi(e, n)
}

function Xm(e, t) {
    var n = je(e) ? e : function() {
            return e
        },
        r = function(s) {
            return s.error(n())
        };
    return new He(r)
}

function sE(e) {
    return !!e && (e instanceof He || je(e.lift) && je(e.subscribe))
}
var Qm = Dl(function(e) {
    return function() {
        e(this), this.name = "EmptyError", this.message = "no elements in sequence"
    }
});

function pe(e, t) {
    return new Promise(function(n, r) {
        var s = !1,
            i;
        e.subscribe({
            next: function(o) {
                i = o, s = !0
            },
            error: r,
            complete: function() {
                s ? n(i) : r(new Qm)
            }
        })
    })
}

function ld(e, t) {
    return new Promise(function(n, r) {
        var s = new ys({
            next: function(i) {
                n(i), s.unsubscribe()
            },
            error: r,
            complete: function() {
                r(new Qm)
            }
        });
        e.subscribe(s)
    })
}

function iE(e) {
    return e instanceof Date && !isNaN(e)
}

function ct(e, t) {
    return an(function(n, r) {
        var s = 0;
        n.subscribe(sr(r, function(i) {
            r.next(e.call(t, i, s++))
        }))
    })
}
var oE = Array.isArray;

function aE(e, t) {
    return oE(t) ? e.apply(void 0, Mn([], Pn(t))) : e(t)
}

function cE(e) {
    return ct(function(t) {
        return aE(e, t)
    })
}

function lE(e, t, n) {
    return n === void 0 && (n = ua),
        function(r) {
            ud(t, function() {
                for (var s = e.length, i = new Array(s), o = s, a = s, c = function(u) {
                        ud(t, function() {
                            var f = Fi(e[u], t),
                                d = !1;
                            f.subscribe(sr(r, function(h) {
                                i[u] = h, d || (d = !0, a--), a || r.next(n(i.slice()))
                            }, function() {
                                --o || r.complete()
                            }))
                        }, r)
                    }, l = 0; l < s; l++) c(l)
            })
        }
}

function ud(e, t, n) {
    t()
}

function uE(e, t, n, r, s, i, o, a) {
    var c = [],
        l = 0,
        u = 0,
        f = !1,
        d = function() {
            f && !c.length && !l && t.complete()
        },
        h = function(p) {
            return l < r ? m(p) : c.push(p)
        },
        m = function(p) {
            l++;
            var _ = !1;
            cn(n(p, u++)).subscribe(sr(t, function(y) {
                t.next(y)
            }, function() {
                _ = !0
            }, void 0, function() {
                if (_) try {
                    l--;
                    for (var y = function() {
                            var w = c.shift();
                            o || m(w)
                        }; c.length && l < r;) y();
                    d()
                } catch (w) {
                    t.error(w)
                }
            }))
        };
    return e.subscribe(sr(t, h, function() {
            f = !0, d()
        })),
        function() {}
}

function Ni(e, t, n) {
    return n === void 0 && (n = 1 / 0), je(t) ? Ni(function(r, s) {
        return ct(function(i, o) {
            return t(r, i, s, o)
        })(cn(e(r, s)))
    }, n) : (typeof t == "number" && (n = t), an(function(r, s) {
        return uE(r, s, e, n)
    }))
}

function Zm(e) {
    return e === void 0 && (e = 1 / 0), Ni(ua, e)
}

function fE() {
    return Zm(1)
}

function eg() {
    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    return fE()(Fi(e, Bl(e)))
}

function tg(e) {
    return new He(function(t) {
        cn(e()).subscribe(t)
    })
}

function dE(e, t, n) {
    return n === void 0 && (n = BT), new He(function(r) {
        var s = iE(e) ? +e - n.now() : e;
        s < 0 && (s = 0);
        var i = 0;
        return n.schedule(function() {
            r.closed || (r.next(i++), r.complete())
        }, s)
    })
}

function hE() {
    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = Bl(e),
        r = qT(e, 1 / 0),
        s = e;
    return s.length ? s.length === 1 ? cn(s[0]) : Zm(r)(Fi(s, n)) : Vm
}
var pE = Array.isArray;

function mE(e) {
    return e.length === 1 && pE(e[0]) ? e[0] : e
}

function Cs(e, t) {
    return an(function(n, r) {
        var s = 0;
        n.subscribe(sr(r, function(i) {
            return e.call(t, i, s++) && r.next(i)
        }))
    })
}

function Hl(e) {
    return an(function(t, n) {
        var r = null,
            s = !1,
            i;
        r = t.subscribe(sr(n, void 0, void 0, function(o) {
            i = cn(e(o, Hl(e)(t))), r ? (r.unsubscribe(), r = null, i.subscribe(n)) : s = !0
        })), s && (r.unsubscribe(), r = null, i.subscribe(n))
    })
}

function ng() {
    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    var n = UT(e);
    return n ? IT(ng.apply(void 0, Mn([], Pn(e))), cE(n)) : an(function(r, s) {
        lE(Mn([r], Pn(mE(e))))(s)
    })
}

function gE() {
    for (var e = [], t = 0; t < arguments.length; t++) e[t] = arguments[t];
    return ng.apply(void 0, Mn([], Pn(e)))
}

function rg(e) {
    return an(function(t, n) {
        try {
            t.subscribe(n)
        } finally {
            n.add(e)
        }
    })
}

function sg(e) {
    e === void 0 && (e = {});
    var t = e.connector,
        n = t === void 0 ? function() {
            return new Ll
        } : t,
        r = e.resetOnError,
        s = r === void 0 ? !0 : r,
        i = e.resetOnComplete,
        o = i === void 0 ? !0 : i,
        a = e.resetOnRefCountZero,
        c = a === void 0 ? !0 : a;
    return function(l) {
        var u, f, d, h = 0,
            m = !1,
            p = !1,
            _ = function() {
                f == null || f.unsubscribe(), f = void 0
            },
            y = function() {
                _(), u = d = void 0, m = p = !1
            },
            w = function() {
                var g = u;
                y(), g == null || g.unsubscribe()
            };
        return an(function(g, v) {
            h++, !p && !m && _();
            var b = d = d ? ? n();
            v.add(function() {
                h--, h === 0 && !p && !m && (f = Ha(w, c))
            }), b.subscribe(v), !u && h > 0 && (u = new ys({
                next: function(C) {
                    return b.next(C)
                },
                error: function(C) {
                    p = !0, _(), f = Ha(y, s, C), b.error(C)
                },
                complete: function() {
                    m = !0, _(), f = Ha(y, o), b.complete()
                }
            }), cn(g).subscribe(u))
        })(l)
    }
}

function Ha(e, t) {
    for (var n = [], r = 2; r < arguments.length; r++) n[r - 2] = arguments[r];
    if (t === !0) {
        e();
        return
    }
    if (t !== !1) {
        var s = new ys({
            next: function() {
                s.unsubscribe(), e()
            }
        });
        return cn(t.apply(void 0, Mn([], Pn(n)))).subscribe(s)
    }
}

function yE(e, t, n) {
    var r, s = !1;
    return r = e, sg({
        connector: function() {
            return new jT(r, t, n)
        },
        resetOnError: !0,
        resetOnComplete: !1,
        resetOnRefCountZero: s
    })
}

function vE(e, t, n) {
    var r = je(e) || t || n ? {
        next: e,
        error: t,
        complete: n
    } : e;
    return r ? an(function(s, i) {
        var o;
        (o = r.subscribe) === null || o === void 0 || o.call(r);
        var a = !0;
        s.subscribe(sr(i, function(c) {
            var l;
            (l = r.next) === null || l === void 0 || l.call(r, c), i.next(c)
        }, function() {
            var c;
            a = !1, (c = r.complete) === null || c === void 0 || c.call(r), i.complete()
        }, function(c) {
            var l;
            a = !1, (l = r.error) === null || l === void 0 || l.call(r, c), i.error(c)
        }, function() {
            var c, l;
            a && ((c = r.unsubscribe) === null || c === void 0 || c.call(r)), (l = r.finalize) === null || l === void 0 || l.call(r)
        }))
    }) : ua
}

function ig(e) {
    return typeof e == "object" && e !== null && !Array.isArray(e)
}
var og = {
        0: 8203,
        1: 8204,
        2: 8205,
        3: 8290,
        4: 8291,
        5: 8288,
        6: 65279,
        7: 8289,
        8: 119155,
        9: 119156,
        a: 119157,
        b: 119158,
        c: 119159,
        d: 119160,
        e: 119161,
        f: 119162
    },
    Ul = {
        0: 8203,
        1: 8204,
        2: 8205,
        3: 65279
    },
    _E = new Array(4).fill(String.fromCodePoint(Ul[0])).join("");

function bE(e) {
    let t = JSON.stringify(e);
    return `${_E}${Array.from(t).map(n=>{let r=n.charCodeAt(0);if(r>255)throw new Error(`Only ASCII edit info can be encoded. Error attempting to encode ${t} on character ${n} (${r})`);return Array.from(r.toString(4).padStart(4,"0")).map(s=>String.fromCodePoint(Ul[s])).join("")}).join("")}`
}

function wE(e) {
    return !Number.isNaN(Number(e)) || /[a-z]/i.test(e) && !/\d+(?:[-:\/]\d+){2}(?:T\d+(?:[-:\/]\d+){1,2}(\.\d+)?Z?)?/.test(e) ? !1 : !!Date.parse(e)
}

function SE(e) {
    try {
        new URL(e, e.startsWith("/") ? "https://acme.com" : void 0)
    } catch {
        return !1
    }
    return !0
}

function AM(e, t, n = "auto") {
    return n === !0 || n === "auto" && (wE(e) || SE(e)) ? e : `${e}${bE(t)}`
}
Object.fromEntries(Object.entries(Ul).map(e => e.reverse()));
Object.fromEntries(Object.entries(og).map(e => e.reverse()));
var TE = `${Object.values(og).map(e=>`\\u{${e.toString(16)}}`).join("")}`,
    fd = new RegExp(`[${TE}]{4,}`, "gu");

function EE(e) {
    var t;
    return {
        cleaned: e.replace(fd, ""),
        encoded: ((t = e.match(fd)) == null ? void 0 : t[0]) || ""
    }
}

function xE(e) {
    return e && JSON.parse(EE(JSON.stringify(e)).cleaned)
}

function CE(e) {
    return xE(e)
}
const AE = "drafts",
    RE = "versions",
    vs = ".",
    Bo = `${AE}${vs}`,
    ag = `${RE}${vs}`;

function da(e) {
    return e.startsWith(Bo)
}

function ha(e) {
    return e.startsWith(ag)
}

function OE(e) {
    if (ha(e)) {
        const t = ma(e);
        return Bo + t
    }
    return da(e) ? e : Bo + e
}

function pa(e, t) {
    if (t === "drafts" || t === "published") throw new Error('Version can not be "published" or "drafts"');
    return `${ag}${t}${vs}${ma(e)}`
}

function cg(e) {
    if (!ha(e)) return;
    const [t, n, ...r] = e.split(vs);
    return n
}

function ma(e) {
    return ha(e) ? e.split(vs).slice(2).join(vs) : da(e) ? e.slice(Bo.length) : e
}
let IE = e => crypto.getRandomValues(new Uint8Array(e)),
    PE = (e, t, n) => {
        let r = (2 << Math.log(e.length - 1) / Math.LN2) - 1,
            s = -~(1.6 * r * t / e.length);
        return (i = t) => {
            let o = "";
            for (;;) {
                let a = n(s),
                    c = s | 0;
                for (; c--;)
                    if (o += e[a[c] & r] || "", o.length === i) return o
            }
        }
    },
    ME = (e, t = 21) => PE(e, t, IE);
const dd = /\r\n|[\n\r\u2028\u2029]/;

function kE(e, t, n) {
    const r = e.split(dd),
        s = {
            start: hd(t.start, r),
            end: t.end ? hd(t.end, r) : void 0
        },
        {
            start: i,
            end: o,
            markerLines: a
        } = $E(s, r),
        c = `${o}`.length;
    return e.split(dd, o).slice(i, o).map((l, u) => {
        const f = i + 1 + u,
            d = ` ${` ${f}`.slice(-c)} |`,
            h = a[f],
            m = !a[f + 1];
        if (!h) return ` ${d}${l.length>0?` ${l}`:""}`;
        let p = "";
        if (Array.isArray(h)) {
            const _ = l.slice(0, Math.max(h[0] - 1, 0)).replace(/[^\t]/g, " "),
                y = h[1] || 1;
            p = [`
 `, d.replace(/\d/g, " "), " ", _, "^".repeat(y)].join(""), m && n && (p += " " + n)
        }
        return [">", d, l.length > 0 ? ` ${l}` : "", p].join("")
    }).join(`
`)
}

function $E(e, t) {
    const n = { ...e.start
        },
        r = { ...n,
            ...e.end
        },
        s = 2,
        i = 3,
        o = n.line ? ? -1,
        a = n.column ? ? 0,
        c = r.line,
        l = r.column;
    let u = Math.max(o - (s + 1), 0),
        f = Math.min(t.length, c + i);
    o === -1 && (u = 0), c === -1 && (f = t.length);
    const d = c - o,
        h = {};
    if (d)
        for (let m = 0; m <= d; m++) {
            const p = m + o;
            if (!a) h[p] = !0;
            else if (m === 0) {
                const _ = t[p - 1].length;
                h[p] = [a, _ - a + 1]
            } else if (m === d) h[p] = [0, l];
            else {
                const _ = t[p - m].length;
                h[p] = [0, _]
            }
        } else a === l ? a ? h[o] = [a, 0] : h[o] = !0 : h[o] = [a, l - a];
    return {
        start: u,
        end: f,
        markerLines: h
    }
}

function hd(e, t) {
    var r;
    let n = 0;
    for (let s = 0; s < t.length; s++) {
        const i = t[s].length + 1;
        if (n + i > e) return {
            line: s + 1,
            column: e - n
        };
        n += i
    }
    return {
        line: t.length,
        column: ((r = t[t.length - 1]) == null ? void 0 : r.length) ? ? 0
    }
}
const Ua = 5;
class DE extends Error {
    constructor(n, r) {
        const s = lg(n, r);
        super(s.message);
        J(this, "response");
        J(this, "statusCode", 400);
        J(this, "responseBody");
        J(this, "details");
        Object.assign(this, s)
    }
}
class jE extends Error {
    constructor(n) {
        const r = lg(n);
        super(r.message);
        J(this, "response");
        J(this, "statusCode", 500);
        J(this, "responseBody");
        J(this, "details");
        Object.assign(this, r)
    }
}

function lg(e, t) {
    var i, o;
    const n = e.body,
        r = {
            response: e,
            statusCode: e.statusCode,
            responseBody: FE(n, e),
            message: "",
            details: void 0
        };
    if (!ig(n)) return r.message = qa(e, n), r;
    const s = n.error;
    if (typeof s == "string" && typeof n.message == "string") return r.message = `${s} - ${n.message}`, r;
    if (typeof s != "object" || s === null) return typeof s == "string" ? r.message = s : typeof n.message == "string" ? r.message = n.message : r.message = qa(e, n), r;
    if (VE(s) || LE(s)) {
        const a = s.items || [],
            c = a.slice(0, Ua).map(u => {
                var f;
                return (f = u.error) == null ? void 0 : f.description
            }).filter(Boolean);
        let l = c.length ? `:
- ${c.join(`
- `)}` : "";
        return a.length > Ua && (l += `
...and ${a.length-Ua} more`), r.message = `${s.description}${l}`, r.details = n.error, r
    }
    if (ug(s)) {
        const a = (o = (i = t == null ? void 0 : t.options) == null ? void 0 : i.query) == null ? void 0 : o.tag;
        return r.message = fg(s, a), r.details = n.error, r
    }
    return "description" in s && typeof s.description == "string" ? (r.message = s.description, r.details = s, r) : (r.message = qa(e, n), r)
}

function VE(e) {
    return "type" in e && e.type === "mutationError" && "description" in e && typeof e.description == "string"
}

function LE(e) {
    return "type" in e && e.type === "actionError" && "description" in e && typeof e.description == "string"
}

function ug(e) {
    return ig(e) && e.type === "queryParseError" && typeof e.query == "string" && typeof e.start == "number" && typeof e.end == "number"
}

function fg(e, t) {
    const {
        query: n,
        start: r,
        end: s,
        description: i
    } = e;
    if (!n || typeof r > "u") return `GROQ query parse error: ${i}`;
    const o = t ? `

Tag: ${t}` : "";
    return `GROQ query parse error:
${kE(n,{start:r,end:s},i)}${o}`
}

function qa(e, t) {
    const n = typeof t == "string" ? ` (${NE(t,100)})` : "",
        r = e.statusMessage ? ` ${e.statusMessage}` : "";
    return `${e.method}-request to ${e.url} resulted in HTTP ${e.statusCode}${r}${n}`
}

function FE(e, t) {
    return (t.headers["content-type"] || "").toLowerCase().indexOf("application/json") !== -1 ? JSON.stringify(e, null, 2) : e
}

function NE(e, t) {
    return e.length > t ? `${e.slice(0,t)}…` : e
}
class BE extends Error {
    constructor({
        projectId: n
    }) {
        super("CorsOriginError");
        J(this, "projectId");
        J(this, "addOriginUrl");
        this.name = "CorsOriginError", this.projectId = n;
        const r = new URL(`https://sanity.io/manage/project/${n}/api`);
        if (typeof location < "u") {
            const {
                origin: s
            } = location;
            r.searchParams.set("cors", "add"), r.searchParams.set("origin", s), this.addOriginUrl = r, this.message = `The current origin is not allowed to connect to the Live Content API. Add it here: ${r}`
        } else this.message = `The current origin is not allowed to connect to the Live Content API. Change your configuration here: ${r}`
    }
}
const HE = {
    onResponse: (e, t) => {
        if (e.statusCode >= 500) throw new jE(e);
        if (e.statusCode >= 400) throw new DE(e, t);
        return e
    }
};

function UE(e = {}) {
    const t = {},
        n = r => e.ignoreWarnings === void 0 ? !1 : (Array.isArray(e.ignoreWarnings) ? e.ignoreWarnings : [e.ignoreWarnings]).some(s => typeof s == "string" ? r.includes(s) : s instanceof RegExp ? s.test(r) : !1);
    return {
        onResponse: r => {
            const s = r.headers["x-sanity-warning"],
                i = Array.isArray(s) ? s : [s];
            for (const o of i) !o || t[o] || n(o) || (t[o] = !0, console.warn(o));
            return r
        }
    }
}

function pd(e, t = {}) {
    return fT([$l({
        shouldRetry: qE
    }), ...e, UE(t), gT(), yT(), bT(), HE, _T({
        implementation: He
    })])
}

function qE(e, t, n) {
    if (n.maxRetries === 0) return !1;
    const r = n.method === "GET" || n.method === "HEAD",
        s = (n.uri || n.url).startsWith("/data/query"),
        i = e.response && (e.response.statusCode === 429 || e.response.statusCode === 502 || e.response.statusCode === 503);
    return (r || s) && i ? !0 : $l.shouldRetry(e, t, n)
}
const WE = "https://www.sanity.io/help/";

function ql(e) {
    return WE + e
}
const md = ["image", "file"],
    gd = ["before", "after", "replace"],
    dg = e => {
        if (!/^(~[a-z0-9]{1}[-\w]{0,63}|[a-z0-9]{1}[-\w]{0,63})$/.test(e)) throw new Error("Datasets can only contain lowercase characters, numbers, underscores and dashes, and start with tilde, and be maximum 64 characters")
    },
    KE = e => {
        if (!/^[-a-z0-9]+$/i.test(e)) throw new Error("`projectId` can only contain only a-z, 0-9 and dashes")
    },
    zE = e => {
        if (md.indexOf(e) === -1) throw new Error(`Invalid asset type: ${e}. Must be one of ${md.join(", ")}`)
    },
    Ys = (e, t) => {
        if (t === null || typeof t != "object" || Array.isArray(t)) throw new Error(`${e}() takes an object of properties`)
    },
    hg = (e, t) => {
        if (typeof t != "string" || !/^[a-z0-9_][a-z0-9_.-]{0,127}$/i.test(t) || t.includes("..")) throw new Error(`${e}(): "${t}" is not a valid document ID`)
    },
    _s = (e, t) => {
        if (!t._id) throw new Error(`${e}() requires that the document contains an ID ("_id" property)`);
        hg(e, t._id)
    },
    GE = (e, t) => {
        if (typeof t != "string") throw new Error(`\`${e}()\`: \`${t}\` is not a valid document type`)
    },
    pg = (e, t) => {
        if (!t._type) throw new Error(`\`${e}()\` requires that the document contains a type (\`_type\` property)`);
        GE(e, t._type)
    },
    YE = (e, t) => {
        if (t._id && t._id !== e) throw new Error(`The provided document ID (\`${t._id}\`) does not match the generated version ID (\`${e}\`)`)
    },
    JE = (e, t, n) => {
        const r = "insert(at, selector, items)";
        if (gd.indexOf(e) === -1) {
            const s = gd.map(i => `"${i}"`).join(", ");
            throw new Error(`${r} takes an "at"-argument which is one of: ${s}`)
        }
        if (typeof t != "string") throw new Error(`${r} takes a "selector"-argument which must be a string`);
        if (!Array.isArray(n)) throw new Error(`${r} takes an "items"-argument which must be an array`)
    },
    Fr = e => {
        if (!e.dataset) throw new Error("`dataset` must be provided to perform queries");
        return e.dataset || ""
    },
    mg = e => {
        if (typeof e != "string" || !/^[a-z0-9._-]{1,75}$/i.test(e)) throw new Error("Tag can only contain alphanumeric characters, underscores, dashes and dots, and be between one and 75 characters long.");
        return e
    },
    gg = e => {
        if (!e["~experimental_resource"]) throw new Error("`resource` must be provided to perform resource queries");
        const {
            type: t,
            id: n
        } = e["~experimental_resource"];
        switch (t) {
            case "dataset":
                {
                    if (n.split(".").length !== 2) throw new Error('Dataset resource ID must be in the format "project.dataset"');
                    return
                }
            case "dashboard":
            case "media-library":
            case "canvas":
                return;
            default:
                throw new Error(`Unsupported resource type: ${t.toString()}`)
        }
    },
    tn = (e, t) => {
        if (t["~experimental_resource"]) throw new Error(`\`${e}\` does not support resource-based operations`)
    };

function XE(e) {
    let t = !1,
        n;
    return (...r) => (t || (n = e(...r), t = !0), n)
}
const Nr = e => XE((...t) => console.warn(e.join(" "), ...t)),
    QE = Nr(["Because you set `withCredentials` to true, we will override your `useCdn`", "setting to be false since (cookie-based) credentials are never set on the CDN"]),
    ZE = Nr(["Since you haven't set a value for `useCdn`, we will deliver content using our", "global, edge-cached API-CDN. If you wish to have content delivered faster, set", "`useCdn: false` to use the Live API. Note: You may incur higher costs using the live API."]),
    ex = Nr(["The Sanity client is configured with the `perspective` set to `drafts` or `previewDrafts`, which doesn't support the API-CDN.", "The Live API will be used instead. Set `useCdn: false` in your configuration to hide this warning."]),
    tx = Nr(["The `previewDrafts` perspective has been renamed to  `drafts` and will be removed in a future API version"]),
    nx = Nr(["You have configured Sanity client to use a token in the browser. This may cause unintentional security issues.", `See ${ql("js-client-browser-token")} for more information and how to hide this warning.`]),
    rx = Nr(["You have configured Sanity client to use a token, but also provided `withCredentials: true`.", "This is no longer supported - only token will be used - remove `withCredentials: true`."]),
    sx = Nr(["Using the Sanity client without specifying an API version is deprecated.", `See ${ql("js-client-api-version")}`]),
    ix = "apicdn.sanity.io",
    Js = {
        apiHost: "https://api.sanity.io",
        apiVersion: "1",
        useProjectHostname: !0,
        stega: {
            enabled: !1
        }
    },
    ox = ["localhost", "127.0.0.1", "0.0.0.0"],
    ax = e => ox.indexOf(e) !== -1;

function cx(e) {
    if (e === "1" || e === "X") return;
    const t = new Date(e);
    if (!(/^\d{4}-\d{2}-\d{2}$/.test(e) && t instanceof Date && t.getTime() > 0)) throw new Error("Invalid API version string, expected `1` or date in format `YYYY-MM-DD`")
}

function yg(e) {
    if (Array.isArray(e) && e.length > 1 && e.includes("raw")) throw new TypeError('Invalid API perspective value: "raw". The raw-perspective can not be combined with other perspectives')
}
const vg = (e, t) => {
    const n = { ...t,
        ...e,
        stega: { ...typeof t.stega == "boolean" ? {
                enabled: t.stega
            } : t.stega || Js.stega,
            ...typeof e.stega == "boolean" ? {
                enabled: e.stega
            } : e.stega || {}
        }
    };
    n.apiVersion || sx();
    const r = { ...Js,
            ...n
        },
        s = r.useProjectHostname && !r["~experimental_resource"];
    if (typeof Promise > "u") {
        const d = ql("js-client-promise-polyfill");
        throw new Error(`No native Promise-implementation found, polyfill needed - see ${d}`)
    }
    if (s && !r.projectId) throw new Error("Configuration must contain `projectId`");
    if (r["~experimental_resource"] && gg(r), typeof r.perspective < "u" && yg(r.perspective), "encodeSourceMap" in r) throw new Error("It looks like you're using options meant for '@sanity/preview-kit/client'. 'encodeSourceMap' is not supported in '@sanity/client'. Did you mean 'stega.enabled'?");
    if ("encodeSourceMapAtPath" in r) throw new Error("It looks like you're using options meant for '@sanity/preview-kit/client'. 'encodeSourceMapAtPath' is not supported in '@sanity/client'. Did you mean 'stega.filter'?");
    if (typeof r.stega.enabled != "boolean") throw new Error(`stega.enabled must be a boolean, received ${r.stega.enabled}`);
    if (r.stega.enabled && r.stega.studioUrl === void 0) throw new Error("stega.studioUrl must be defined when stega.enabled is true");
    if (r.stega.enabled && typeof r.stega.studioUrl != "string" && typeof r.stega.studioUrl != "function") throw new Error(`stega.studioUrl must be a string or a function, received ${r.stega.studioUrl}`);
    const i = typeof window < "u" && window.location && window.location.hostname,
        o = i && ax(window.location.hostname),
        a = !!r.token;
    r.withCredentials && a && (rx(), r.withCredentials = !1), i && o && a && r.ignoreBrowserTokenWarning !== !0 ? nx() : typeof r.useCdn > "u" && ZE(), s && KE(r.projectId), r.dataset && dg(r.dataset), "requestTagPrefix" in r && (r.requestTagPrefix = r.requestTagPrefix ? mg(r.requestTagPrefix).replace(/\.+$/, "") : void 0), r.apiVersion = `${r.apiVersion}`.replace(/^v/, ""), r.isDefaultApi = r.apiHost === Js.apiHost, r.useCdn === !0 && r.withCredentials && QE(), r.useCdn = r.useCdn !== !1 && !r.withCredentials, cx(r.apiVersion);
    const c = r.apiHost.split("://", 2),
        l = c[0],
        u = c[1],
        f = r.isDefaultApi ? ix : u;
    return s ? (r.url = `${l}://${r.projectId}.${u}/v${r.apiVersion}`, r.cdnUrl = `${l}://${r.projectId}.${f}/v${r.apiVersion}`) : (r.url = `${r.apiHost}/v${r.apiVersion}`, r.cdnUrl = r.url), r
};
class _g extends Error {
    constructor() {
        super(...arguments);
        J(this, "name", "ConnectionFailedError")
    }
}
class lx extends Error {
    constructor(n, r, s = {}) {
        super(n, s);
        J(this, "name", "DisconnectError");
        J(this, "reason");
        this.reason = r
    }
}
class ux extends Error {
    constructor(n, r) {
        super(n);
        J(this, "name", "ChannelError");
        J(this, "data");
        this.data = r
    }
}
class fx extends Error {
    constructor(n, r, s = {}) {
        super(n, s);
        J(this, "name", "MessageError");
        J(this, "data");
        this.data = r
    }
}
class yd extends Error {
    constructor() {
        super(...arguments);
        J(this, "name", "MessageParseError")
    }
}
const dx = ["channelError", "disconnect"];

function bg(e, t) {
    return tg(() => {
        const n = e();
        return sE(n) ? n : fa(n)
    }).pipe(Ni(n => hx(n, t)))
}

function hx(e, t) {
    return new He(n => {
        const r = t.includes("open"),
            s = t.includes("reconnect");

        function i(l) {
            if ("data" in l) {
                const [u, f] = vd(l);
                n.error(u ? new yd("Unable to parse EventSource error message", {
                    cause: f
                }) : new fx((f == null ? void 0 : f.data).message, f));
                return
            }
            e.readyState === e.CLOSED ? n.error(new _g("EventSource connection failed")) : s && n.next({
                type: "reconnect"
            })
        }

        function o() {
            n.next({
                type: "open"
            })
        }

        function a(l) {
            var d;
            const [u, f] = vd(l);
            if (u) {
                n.error(new yd("Unable to parse EventSource message", {
                    cause: u
                }));
                return
            }
            if (l.type === "channelError") {
                const h = new URL(e.url).searchParams.get("tag");
                n.error(new ux(px(f == null ? void 0 : f.data, h), f.data));
                return
            }
            if (l.type === "disconnect") {
                n.error(new lx(`Server disconnected client: ${((d=f.data)==null?void 0:d.reason)||"unknown error"}`));
                return
            }
            n.next({
                type: l.type,
                id: l.lastEventId,
                ...f.data ? {
                    data: f.data
                } : {}
            })
        }
        e.addEventListener("error", i), r && e.addEventListener("open", o);
        const c = [...new Set([...dx, ...t])].filter(l => l !== "error" && l !== "open" && l !== "reconnect");
        return c.forEach(l => e.addEventListener(l, a)), () => {
            e.removeEventListener("error", i), r && e.removeEventListener("open", o), c.forEach(l => e.removeEventListener(l, a)), e.close()
        }
    })
}

function vd(e) {
    try {
        const t = typeof e.data == "string" && JSON.parse(e.data);
        return [null, {
            type: e.type,
            id: e.lastEventId,
            ...mx(t) ? {} : {
                data: t
            }
        }]
    } catch (t) {
        return [t, null]
    }
}

function px(e, t) {
    const n = e.error;
    return n ? ug(n) ? fg(n, t) : n.description ? n.description : typeof n == "string" ? n : JSON.stringify(n, null, 2) : e.message || "Unknown listener error"
}

function mx(e) {
    for (const t in e) return !1;
    return !0
}

function wg(e) {
    if (typeof e == "string") return {
        id: e
    };
    if (Array.isArray(e)) return {
        query: "*[_id in $ids]",
        params: {
            ids: e
        }
    };
    if (typeof e == "object" && e !== null && "query" in e && typeof e.query == "string") return "params" in e && typeof e.params == "object" && e.params !== null ? {
        query: e.query,
        params: e.params
    } : {
        query: e.query
    };
    const t = ["* Document ID (<docId>)", "* Array of document IDs", "* Object containing `query`"].join(`
`);
    throw new Error(`Unknown selection - must be one of:

${t}`)
}
class Sg {
    constructor(t, n = {}) {
        J(this, "selection");
        J(this, "operations");
        this.selection = t, this.operations = n
    }
    set(t) {
        return this._assign("set", t)
    }
    setIfMissing(t) {
        return this._assign("setIfMissing", t)
    }
    diffMatchPatch(t) {
        return Ys("diffMatchPatch", t), this._assign("diffMatchPatch", t)
    }
    unset(t) {
        if (!Array.isArray(t)) throw new Error("unset(attrs) takes an array of attributes to unset, non-array given");
        return this.operations = Object.assign({}, this.operations, {
            unset: t
        }), this
    }
    inc(t) {
        return this._assign("inc", t)
    }
    dec(t) {
        return this._assign("dec", t)
    }
    insert(t, n, r) {
        return JE(t, n, r), this._assign("insert", {
            [t]: n,
            items: r
        })
    }
    append(t, n) {
        return this.insert("after", `${t}[-1]`, n)
    }
    prepend(t, n) {
        return this.insert("before", `${t}[0]`, n)
    }
    splice(t, n, r, s) {
        const i = typeof r > "u" || r === -1,
            o = n < 0 ? n - 1 : n,
            a = i ? -1 : Math.max(0, n + r),
            c = o < 0 && a >= 0 ? "" : a,
            l = `${t}[${o}:${c}]`;
        return this.insert("replace", l, s || [])
    }
    ifRevisionId(t) {
        return this.operations.ifRevisionID = t, this
    }
    serialize() {
        return { ...wg(this.selection),
            ...this.operations
        }
    }
    toJSON() {
        return this.serialize()
    }
    reset() {
        return this.operations = {}, this
    }
    _assign(t, n, r = !0) {
        return Ys(t, n), this.operations = Object.assign({}, this.operations, {
            [t]: Object.assign({}, r && this.operations[t] || {}, n)
        }), this
    }
    _set(t, n) {
        return this._assign(t, n, !1)
    }
}
var wr;
const gu = class gu extends Sg {
    constructor(n, r, s) {
        super(n, r);
        ue(this, wr);
        fe(this, wr, s)
    }
    clone() {
        return new gu(this.selection, { ...this.operations
        }, x(this, wr))
    }
    commit(n) {
        if (!x(this, wr)) throw new Error("No `client` passed to patch, either provide one or pass the patch to a clients `mutate()` method");
        const r = typeof this.selection == "string",
            s = Object.assign({
                returnFirst: r,
                returnDocuments: !0
            }, n);
        return x(this, wr).mutate({
            patch: this.serialize()
        }, s)
    }
};
wr = new WeakMap;
let Mr = gu;
var Sr;
const yu = class yu extends Sg {
    constructor(n, r, s) {
        super(n, r);
        ue(this, Sr);
        fe(this, Sr, s)
    }
    clone() {
        return new yu(this.selection, { ...this.operations
        }, x(this, Sr))
    }
    commit(n) {
        if (!x(this, Sr)) throw new Error("No `client` passed to patch, either provide one or pass the patch to a clients `mutate()` method");
        const r = typeof this.selection == "string",
            s = Object.assign({
                returnFirst: r,
                returnDocuments: !0
            }, n);
        return x(this, Sr).mutate({
            patch: this.serialize()
        }, s)
    }
};
Sr = new WeakMap;
let Qn = yu;
const Tg = {
    returnDocuments: !1
};
class Eg {
    constructor(t = [], n) {
        J(this, "operations");
        J(this, "trxId");
        this.operations = t, this.trxId = n
    }
    create(t) {
        return Ys("create", t), this._add({
            create: t
        })
    }
    createIfNotExists(t) {
        const n = "createIfNotExists";
        return Ys(n, t), _s(n, t), this._add({
            [n]: t
        })
    }
    createOrReplace(t) {
        const n = "createOrReplace";
        return Ys(n, t), _s(n, t), this._add({
            [n]: t
        })
    }
    delete(t) {
        return hg("delete", t), this._add({
            delete: {
                id: t
            }
        })
    }
    transactionId(t) {
        return t ? (this.trxId = t, this) : this.trxId
    }
    serialize() {
        return [...this.operations]
    }
    toJSON() {
        return this.serialize()
    }
    reset() {
        return this.operations = [], this
    }
    _add(t) {
        return this.operations.push(t), this
    }
}
var gn;
const vu = class vu extends Eg {
    constructor(n, r, s) {
        super(n, s);
        ue(this, gn);
        fe(this, gn, r)
    }
    clone() {
        return new vu([...this.operations], x(this, gn), this.trxId)
    }
    commit(n) {
        if (!x(this, gn)) throw new Error("No `client` passed to transaction, either provide one or pass the transaction to a clients `mutate()` method");
        return x(this, gn).mutate(this.serialize(), Object.assign({
            transactionId: this.trxId
        }, Tg, n || {}))
    }
    patch(n, r) {
        const s = typeof r == "function",
            i = typeof n != "string" && n instanceof Qn,
            o = typeof n == "object" && ("query" in n || "id" in n);
        if (i) return this._add({
            patch: n.serialize()
        });
        if (s) {
            const a = r(new Qn(n, {}, x(this, gn)));
            if (!(a instanceof Qn)) throw new Error("function passed to `patch()` must return the patch");
            return this._add({
                patch: a.serialize()
            })
        }
        if (o) {
            const a = new Qn(n, r || {}, x(this, gn));
            return this._add({
                patch: a.serialize()
            })
        }
        return this._add({
            patch: {
                id: n,
                ...r
            }
        })
    }
};
gn = new WeakMap;
let Ho = vu;
var Wn;
const _u = class _u extends Eg {
    constructor(n, r, s) {
        super(n, s);
        ue(this, Wn);
        fe(this, Wn, r)
    }
    clone() {
        return new _u([...this.operations], x(this, Wn), this.trxId)
    }
    commit(n) {
        if (!x(this, Wn)) throw new Error("No `client` passed to transaction, either provide one or pass the transaction to a clients `mutate()` method");
        return x(this, Wn).mutate(this.serialize(), Object.assign({
            transactionId: this.trxId
        }, Tg, n || {}))
    }
    patch(n, r) {
        const s = typeof r == "function";
        if (typeof n != "string" && n instanceof Mr) return this._add({
            patch: n.serialize()
        });
        if (s) {
            const i = r(new Mr(n, {}, x(this, Wn)));
            if (!(i instanceof Mr)) throw new Error("function passed to `patch()` must return the patch");
            return this._add({
                patch: i.serialize()
            })
        }
        return this._add({
            patch: {
                id: n,
                ...r
            }
        })
    }
};
Wn = new WeakMap;
let Uo = _u;
const gx = "X-Sanity-Project-ID";

function yx(e, t = {}) {
    const n = {};
    e.headers && Object.assign(n, e.headers);
    const r = t.token || e.token;
    r && (n.Authorization = `Bearer ${r}`), !t.useGlobalApi && !e.useProjectHostname && e.projectId && (n[gx] = e.projectId);
    const s = !!(typeof t.withCredentials > "u" ? e.withCredentials : t.withCredentials),
        i = typeof t.timeout > "u" ? e.timeout : t.timeout;
    return Object.assign({}, t, {
        headers: Object.assign({}, n, t.headers || {}),
        timeout: typeof i > "u" ? 300 * 1e3 : i,
        proxy: t.proxy || e.proxy,
        json: !0,
        withCredentials: s,
        fetch: typeof t.fetch == "object" && typeof e.fetch == "object" ? { ...e.fetch,
            ...t.fetch
        } : t.fetch || e.fetch
    })
}
const xg = ({
        query: e,
        params: t = {},
        options: n = {}
    }) => {
        const r = new URLSearchParams,
            {
                tag: s,
                includeMutations: i,
                returnQuery: o,
                ...a
            } = n;
        s && r.append("tag", s), r.append("query", e);
        for (const [c, l] of Object.entries(t)) l !== void 0 && r.append(`$${c}`, JSON.stringify(l));
        for (const [c, l] of Object.entries(a)) l && r.append(c, `${l}`);
        return o === !1 && r.append("returnQuery", "false"), i === !1 && r.append("includeMutations", "false"), `?${r}`
    },
    vx = (e, t) => e === !1 ? void 0 : typeof e > "u" ? t : e,
    _x = (e = {}) => ({
        dryRun: e.dryRun,
        returnIds: !0,
        returnDocuments: vx(e.returnDocuments, !0),
        visibility: e.visibility || "sync",
        autoGenerateArrayKeys: e.autoGenerateArrayKeys,
        skipCrossDatasetReferenceValidation: e.skipCrossDatasetReferenceValidation
    }),
    Wl = e => e.type === "response",
    bx = e => e.body,
    wx = (e, t) => e.reduce((n, r) => (n[t(r)] = r, n), Object.create(null)),
    Sx = 11264;

function Cg(e, t, n, r, s = {}, i = {}) {
    const o = "stega" in i ? { ...n || {},
            ...typeof i.stega == "boolean" ? {
                enabled: i.stega
            } : i.stega || {}
        } : n,
        a = o.enabled ? CE(s) : s,
        c = i.filterResponse === !1 ? m => m : m => m.result,
        {
            cache: l,
            next: u,
            ...f
        } = {
            useAbortSignal: typeof i.signal < "u",
            resultSourceMap: o.enabled ? "withKeyArraySelector" : i.resultSourceMap,
            ...i,
            returnQuery: i.filterResponse === !1 && i.returnQuery !== !1
        },
        d = typeof l < "u" || typeof u < "u" ? { ...f,
            fetch: {
                cache: l,
                next: u
            }
        } : f,
        h = Br(e, t, "query", {
            query: r,
            params: a
        }, d);
    return o.enabled ? h.pipe(gE(Fi(ce(() =>
        import ("./DpbXFXan.js"), [],
        import.meta.url).then(function(m) {
        return m.stegaEncodeSourceMap$1
    }).then(({
        stegaEncodeSourceMap: m
    }) => m))), ct(([m, p]) => {
        const _ = p(m.result, m.resultSourceMap, o);
        return c({ ...m,
            result: _
        })
    })) : h.pipe(ct(c))
}

function ga(e, t, n, r = {}) {
    const s = (() => {
            if (!r.releaseId) return n;
            const o = cg(n);
            if (!o) {
                if (da(n)) throw new Error(`The document ID (\`${n}\`) is a draft, but \`options.releaseId\` is set as \`${r.releaseId}\``);
                return pa(n, r.releaseId)
            }
            if (o !== r.releaseId) throw new Error(`The document ID (\`${n}\`) is already a version of \`${o}\` release, but this does not match the provided \`options.releaseId\` (\`${r.releaseId}\`)`);
            return n
        })(),
        i = {
            uri: Vt(e, "doc", s),
            json: !0,
            tag: r.tag,
            signal: r.signal
        };
    return Hi(e, t, i).pipe(Cs(Wl), ct(o => o.body.documents && o.body.documents[0]))
}

function Ag(e, t, n, r = {}) {
    const s = {
        uri: Vt(e, "doc", n.join(",")),
        json: !0,
        tag: r.tag,
        signal: r.signal
    };
    return Hi(e, t, s).pipe(Cs(Wl), ct(i => {
        const o = wx(i.body.documents || [], a => a._id);
        return n.map(a => o[a] || null)
    }))
}

function Rg(e, t, n, r = {}) {
    return Br(e, t, "query", {
        query: "*[sanity::partOfRelease($releaseId)]",
        params: {
            releaseId: n
        }
    }, r)
}

function Og(e, t, n, r) {
    return _s("createIfNotExists", n), ya(e, t, n, "createIfNotExists", r)
}

function Ig(e, t, n, r) {
    return _s("createOrReplace", n), ya(e, t, n, "createOrReplace", r)
}

function Pg(e, t, n, r, s) {
    return _s("createVersion", n), pg("createVersion", n), Ne(e, t, {
        actionType: "sanity.action.document.version.create",
        publishedId: r,
        document: n
    }, s)
}

function Mg(e, t, n, r) {
    return Br(e, t, "mutate", {
        mutations: [{
            delete: wg(n)
        }]
    }, r)
}

function kg(e, t, n, r = !1, s) {
    return Ne(e, t, {
        actionType: "sanity.action.document.version.discard",
        versionId: n,
        purge: r
    }, s)
}

function $g(e, t, n, r) {
    return _s("replaceVersion", n), pg("replaceVersion", n), Ne(e, t, {
        actionType: "sanity.action.document.version.replace",
        document: n
    }, r)
}

function Dg(e, t, n, r, s) {
    return Ne(e, t, {
        actionType: "sanity.action.document.version.unpublish",
        versionId: n,
        publishedId: r
    }, s)
}

function jg(e, t, n, r) {
    let s;
    n instanceof Qn || n instanceof Mr ? s = {
        patch: n.serialize()
    } : n instanceof Ho || n instanceof Uo ? s = n.serialize() : s = n;
    const i = Array.isArray(s) ? s : [s],
        o = r && r.transactionId || void 0;
    return Br(e, t, "mutate", {
        mutations: i,
        transactionId: o
    }, r)
}

function Ne(e, t, n, r) {
    const s = Array.isArray(n) ? n : [n],
        i = r && r.transactionId || void 0,
        o = r && r.skipCrossDatasetReferenceValidation || void 0,
        a = r && r.dryRun || void 0;
    return Br(e, t, "actions", {
        actions: s,
        transactionId: i,
        skipCrossDatasetReferenceValidation: o,
        dryRun: a
    }, r)
}

function Br(e, t, n, r, s = {}) {
    const i = n === "mutate",
        o = n === "actions",
        a = n === "query",
        c = i || o ? "" : xg(r),
        l = !i && !o && c.length < Sx,
        u = l ? c : "",
        f = s.returnFirst,
        {
            timeout: d,
            token: h,
            tag: m,
            headers: p,
            returnQuery: _,
            lastLiveEventId: y,
            cacheMode: w
        } = s,
        g = Vt(e, n, u),
        v = {
            method: l ? "GET" : "POST",
            uri: g,
            json: !0,
            body: l ? void 0 : r,
            query: i && _x(s),
            timeout: d,
            headers: p,
            token: h,
            tag: m,
            returnQuery: _,
            perspective: s.perspective,
            resultSourceMap: s.resultSourceMap,
            lastLiveEventId: Array.isArray(y) ? y[0] : y,
            cacheMode: w,
            canUseCdn: a,
            signal: s.signal,
            fetch: s.fetch,
            useAbortSignal: s.useAbortSignal,
            useCdn: s.useCdn
        };
    return Hi(e, t, v).pipe(Cs(Wl), ct(bx), ct(b => {
        if (!i) return b;
        const C = b.results || [];
        if (s.returnDocuments) return f ? C[0] && C[0].document : C.map(M => M.document);
        const P = f ? "documentId" : "documentIds",
            j = f ? C[0] && C[0].id : C.map(M => M.id);
        return {
            transactionId: b.transactionId,
            results: C,
            [P]: j
        }
    }))
}

function ya(e, t, n, r, s = {}) {
    const i = {
            [r]: n
        },
        o = Object.assign({
            returnFirst: !0,
            returnDocuments: !0
        }, s);
    return Br(e, t, "mutate", {
        mutations: [i]
    }, o)
}
const Bi = e => e.config().dataset !== void 0 && e.config().projectId !== void 0 || e.config()["~experimental_resource"] !== void 0,
    Vg = (e, t) => Bi(e) && t.startsWith(Vt(e, "query")),
    Tx = (e, t) => Bi(e) && t.startsWith(Vt(e, "mutate")),
    Ex = (e, t) => Bi(e) && t.startsWith(Vt(e, "doc", "")),
    xx = (e, t) => Bi(e) && t.startsWith(Vt(e, "listen")),
    Cx = (e, t) => Bi(e) && t.startsWith(Vt(e, "history", "")),
    Ax = (e, t) => t.startsWith("/data/") || Vg(e, t) || Tx(e, t) || Ex(e, t) || xx(e, t) || Cx(e, t);

function Hi(e, t, n) {
    const r = n.url || n.uri,
        s = e.config(),
        i = typeof n.canUseCdn > "u" ? ["GET", "HEAD"].indexOf(n.method || "GET") >= 0 && Ax(e, r) : n.canUseCdn;
    let o = (n.useCdn ? ? s.useCdn) && i;
    const a = n.tag && s.requestTagPrefix ? [s.requestTagPrefix, n.tag].join(".") : n.tag || s.requestTagPrefix;
    if (a && n.tag !== null && (n.query = {
            tag: mg(a),
            ...n.query
        }), ["GET", "HEAD", "POST"].indexOf(n.method || "GET") >= 0 && Vg(e, r)) {
        const u = n.resultSourceMap ? ? s.resultSourceMap;
        u !== void 0 && u !== !1 && (n.query = {
            resultSourceMap: u,
            ...n.query
        });
        const f = n.perspective || s.perspective;
        typeof f < "u" && (f === "previewDrafts" && tx(), yg(f), n.query = {
            perspective: Array.isArray(f) ? f.join(",") : f,
            ...n.query
        }, (Array.isArray(f) && f.length > 0 || f === "previewDrafts" || f === "drafts") && o && (o = !1, ex())), n.lastLiveEventId && (n.query = { ...n.query,
            lastLiveEventId: n.lastLiveEventId
        }), n.returnQuery === !1 && (n.query = {
            returnQuery: "false",
            ...n.query
        }), o && n.cacheMode == "noStale" && (n.query = {
            cacheMode: "noStale",
            ...n.query
        })
    }
    const c = yx(s, Object.assign({}, n, {
            url: Kl(e, r, o)
        })),
        l = new He(u => t(c, s.requester).subscribe(u));
    return n.signal ? l.pipe(Rx(n.signal)) : l
}

function lt(e, t, n) {
    return Hi(e, t, n).pipe(Cs(r => r.type === "response"), ct(r => r.body))
}

function Vt(e, t, n) {
    const r = e.config();
    if (r["~experimental_resource"]) {
        gg(r);
        const o = Px(r),
            a = n !== void 0 ? `${t}/${n}` : t;
        return `${o}/${a}`.replace(/\/($|\?)/, "$1")
    }
    const s = Fr(r),
        i = `/${t}/${s}`;
    return `/data${n!==void 0?`${i}/${n}`:i}`.replace(/\/($|\?)/, "$1")
}

function Kl(e, t, n = !1) {
    const {
        url: r,
        cdnUrl: s
    } = e.config();
    return `${n?s:r}/${t.replace(/^\//,"")}`
}

function Rx(e) {
    return t => new He(n => {
        const r = () => n.error(Ix(e));
        if (e && e.aborted) {
            r();
            return
        }
        const s = t.subscribe(n);
        return e.addEventListener("abort", r), () => {
            e.removeEventListener("abort", r), s.unsubscribe()
        }
    })
}
const Ox = !!globalThis.DOMException;

function Ix(e) {
    if (Ox) return new DOMException((e == null ? void 0 : e.reason) ? ? "The operation was aborted.", "AbortError");
    const t = new Error((e == null ? void 0 : e.reason) ? ? "The operation was aborted.");
    return t.name = "AbortError", t
}
const Px = e => {
    if (!e["~experimental_resource"]) throw new Error("`resource` must be provided to perform resource queries");
    const {
        type: t,
        id: n
    } = e["~experimental_resource"];
    switch (t) {
        case "dataset":
            {
                const r = n.split(".");
                if (r.length !== 2) throw new Error('Dataset ID must be in the format "project.dataset"');
                return `/projects/${r[0]}/datasets/${r[1]}`
            }
        case "canvas":
            return `/canvases/${n}`;
        case "media-library":
            return `/media-libraries/${n}`;
        case "dashboard":
            return `/dashboards/${n}`;
        default:
            throw new Error(`Unsupported resource type: ${t.toString()}`)
    }
};

function Lg(e, t, n) {
    const r = Fr(e.config());
    return lt(e, t, {
        method: "POST",
        uri: `/agent/action/generate/${r}`,
        body: n
    })
}

function Mx(e, t, n) {
    const r = Fr(e.config());
    return lt(e, t, {
        method: "POST",
        uri: `/agent/action/patch/${r}`,
        body: n
    })
}

function kx(e, t, n) {
    const r = Fr(e.config());
    return lt(e, t, {
        method: "POST",
        uri: `/agent/action/prompt/${r}`,
        body: n
    })
}

function Fg(e, t, n) {
    const r = Fr(e.config());
    return lt(e, t, {
        method: "POST",
        uri: `/agent/action/transform/${r}`,
        body: n
    })
}

function Ng(e, t, n) {
    const r = Fr(e.config());
    return lt(e, t, {
        method: "POST",
        uri: `/agent/action/translate/${r}`,
        body: n
    })
}
var Tr, Er;
class $x {
    constructor(t, n) {
        ue(this, Tr);
        ue(this, Er);
        fe(this, Tr, t), fe(this, Er, n)
    }
    generate(t) {
        return Lg(x(this, Tr), x(this, Er), t)
    }
    transform(t) {
        return Fg(x(this, Tr), x(this, Er), t)
    }
    translate(t) {
        return Ng(x(this, Tr), x(this, Er), t)
    }
}
Tr = new WeakMap, Er = new WeakMap;
var yn, vn;
class Dx {
    constructor(t, n) {
        ue(this, yn);
        ue(this, vn);
        fe(this, yn, t), fe(this, vn, n)
    }
    generate(t) {
        return pe(Lg(x(this, yn), x(this, vn), t))
    }
    transform(t) {
        return pe(Fg(x(this, yn), x(this, vn), t))
    }
    translate(t) {
        return pe(Ng(x(this, yn), x(this, vn), t))
    }
    prompt(t) {
        return pe(kx(x(this, yn), x(this, vn), t))
    }
    patch(t) {
        return pe(Mx(x(this, yn), x(this, vn), t))
    }
}
yn = new WeakMap, vn = new WeakMap;
var wi, Si;
class jx {
    constructor(t, n) {
        ue(this, wi);
        ue(this, Si);
        fe(this, wi, t), fe(this, Si, n)
    }
    upload(t, n, r) {
        return Bg(x(this, wi), x(this, Si), t, n, r)
    }
}
wi = new WeakMap, Si = new WeakMap;
var Ti, Ei;
class Vx {
    constructor(t, n) {
        ue(this, Ti);
        ue(this, Ei);
        fe(this, Ti, t), fe(this, Ei, n)
    }
    upload(t, n, r) {
        const s = Bg(x(this, Ti), x(this, Ei), t, n, r);
        return pe(s.pipe(Cs(i => i.type === "response"), ct(i => i.body.document)))
    }
}
Ti = new WeakMap, Ei = new WeakMap;

function Bg(e, t, n, r, s = {}) {
    zE(n);
    let i = s.extract || void 0;
    i && !i.length && (i = ["none"]);
    const o = e.config(),
        a = Fx(s, r),
        {
            tag: c,
            label: l,
            title: u,
            description: f,
            creditLine: d,
            filename: h,
            source: m
        } = a,
        p = {
            label: l,
            title: u,
            description: f,
            filename: h,
            meta: i,
            creditLine: d
        };
    return m && (p.sourceId = m.id, p.sourceName = m.name, p.sourceUrl = m.url), Hi(e, t, {
        tag: c,
        method: "POST",
        timeout: a.timeout || 0,
        uri: Lx(o, n),
        headers: a.contentType ? {
            "Content-Type": a.contentType
        } : {},
        query: p,
        body: r
    })
}

function Lx(e, t) {
    const n = t === "image" ? "images" : "files";
    if (e["~experimental_resource"]) {
        const {
            type: s,
            id: i
        } = e["~experimental_resource"];
        switch (s) {
            case "dataset":
                throw new Error("Assets are not supported for dataset resources, yet. Configure the client with `{projectId: <projectId>, dataset: <datasetId>}` instead.");
            case "canvas":
                return `/canvases/${i}/assets/${n}`;
            case "media-library":
                return `/media-libraries/${i}/upload`;
            case "dashboard":
                return `/dashboards/${i}/assets/${n}`;
            default:
                throw new Error(`Unsupported resource type: ${s.toString()}`)
        }
    }
    const r = Fr(e);
    return `assets/${n}/${r}`
}

function Fx(e, t) {
    return typeof File > "u" || !(t instanceof File) ? e : Object.assign({
        filename: e.preserveFilename === !1 ? void 0 : t.name,
        contentType: t.type
    }, e)
}
var Nx = (e, t) => Object.keys(t).concat(Object.keys(e)).reduce((n, r) => (n[r] = typeof e[r] > "u" ? t[r] : e[r], n), {});
const Bx = (e, t) => t.reduce((n, r) => (typeof e[r] > "u" || (n[r] = e[r]), n), {}),
    Hg = tg(() => ce(() =>
        import ("./MyeiHZ6F.js").then(e => e.b), [],
        import.meta.url)).pipe(ct(({
        default: e
    }) => e), yE(1));

function Ug() {
    return function(e) {
        return e.pipe(Hl((t, n) => t instanceof _g ? eg(fa({
            type: "reconnect"
        }), dE(1e3).pipe(Ni(() => n))) : Xm(() => t)))
    }
}
const Hx = 14800,
    Ux = ["includePreviousRevision", "includeResult", "includeMutations", "includeAllVersions", "visibility", "effectFormat", "tag"],
    qx = {
        includeResult: !0
    };

function qg(e, t, n = {}) {
    const {
        url: r,
        token: s,
        withCredentials: i,
        requestTagPrefix: o,
        headers: a
    } = this.config(), c = n.tag && o ? [o, n.tag].join(".") : n.tag, l = { ...Nx(n, qx),
        tag: c
    }, u = Bx(l, Ux), f = xg({
        query: e,
        params: t,
        options: {
            tag: c,
            ...u
        }
    }), d = `${r}${Vt(this,"listen",f)}`;
    if (d.length > Hx) return Xm(() => new Error("Query too large for listener"));
    const h = l.events ? l.events : ["mutation"],
        m = {};
    return i && (m.withCredentials = !0), (s || a) && (m.headers = {}, s && (m.headers.Authorization = `Bearer ${s}`), a && Object.assign(m.headers, a)), bg(() => (typeof EventSource > "u" || m.headers ? Hg : fa(EventSource)).pipe(ct(p => new p(d, m))), h).pipe(Ug(), Cs(p => h.includes(p.type)), ct(p => ({
        type: p.type,
        ..."data" in p ? p.data : {}
    })))
}

function Wx(e, t) {
    return Kx(typeof e == "function" ? {
        predicate: e,
        ...t
    } : e)
}

function Kx(e) {
    return t => {
        let n, r = !1;
        const {
            predicate: s,
            ...i
        } = e, o = t.pipe(vE(c => {
            e.predicate(c) && (r = !0, n = c)
        }), rg(() => {
            r = !1, n = void 0
        }), sg(i)), a = new He(c => {
            r && c.next(n), c.complete()
        });
        return hE(o, a)
    }
}
const _d = "2021-03-25";
var Kn;
class Wg {
    constructor(t) {
        ue(this, Kn);
        fe(this, Kn, t)
    }
    events({
        includeDrafts: t = !1,
        tag: n
    } = {}) {
        tn("live", x(this, Kn).config());
        const {
            projectId: r,
            apiVersion: s,
            token: i,
            withCredentials: o,
            requestTagPrefix: a,
            headers: c
        } = x(this, Kn).config(), l = s.replace(/^v/, "");
        if (l !== "X" && l < _d) throw new Error(`The live events API requires API version ${_d} or later. The current API version is ${l}. Please update your API version to use this feature.`);
        if (t && !i && !o) throw new Error("The live events API requires a token or withCredentials when 'includeDrafts: true'. Please update your client configuration. The token should have the lowest possible access role.");
        const u = Vt(x(this, Kn), "live/events"),
            f = new URL(x(this, Kn).getUrl(u, !1)),
            d = n && a ? [a, n].join(".") : n;
        d && f.searchParams.set("tag", d), t && f.searchParams.set("includeDrafts", "true");
        const h = {};
        t && o && (h.withCredentials = !0), (t && i || c) && (h.headers = {}, t && i && (h.headers.Authorization = `Bearer ${i}`), c && Object.assign(h.headers, c));
        const m = `${f.href}::${JSON.stringify(h)}`,
            p = Wa.get(m);
        if (p) return p;
        const _ = bg(() => (typeof EventSource > "u" || h.headers ? Hg : fa(EventSource)).pipe(ct(g => new g(f.href, h))), ["message", "restart", "welcome", "reconnect", "goaway"]).pipe(Ug(), ct(g => {
                if (g.type === "message") {
                    const {
                        data: v,
                        ...b
                    } = g;
                    return { ...b,
                        tags: v.tags
                    }
                }
                return g
            })),
            y = zx(f, {
                method: "OPTIONS",
                mode: "cors",
                credentials: h.withCredentials ? "include" : "omit",
                headers: h.headers
            }).pipe(Ni(() => Vm), Hl(() => {
                throw new BE({
                    projectId: r
                })
            })),
            w = eg(y, _).pipe(rg(() => Wa.delete(m)), Wx({
                predicate: g => g.type === "welcome"
            }));
        return Wa.set(m, w), w
    }
}
Kn = new WeakMap;

function zx(e, t) {
    return new He(n => {
        const r = new AbortController,
            s = r.signal;
        return fetch(e, { ...t,
            signal: r.signal
        }).then(i => {
            n.next(i), n.complete()
        }, i => {
            s.aborted || n.error(i)
        }), () => r.abort()
    })
}
const Wa = new Map;
var zn, Gn;
class Gx {
    constructor(t, n) {
        ue(this, zn);
        ue(this, Gn);
        fe(this, zn, t), fe(this, Gn, n)
    }
    create(t, n) {
        return ss(x(this, zn), x(this, Gn), "PUT", t, n)
    }
    edit(t, n) {
        return ss(x(this, zn), x(this, Gn), "PATCH", t, n)
    }
    delete(t) {
        return ss(x(this, zn), x(this, Gn), "DELETE", t)
    }
    list() {
        return lt(x(this, zn), x(this, Gn), {
            uri: "/datasets",
            tag: null
        })
    }
}
zn = new WeakMap, Gn = new WeakMap;
var Pt, Yn;
class Yx {
    constructor(t, n) {
        ue(this, Pt);
        ue(this, Yn);
        fe(this, Pt, t), fe(this, Yn, n)
    }
    create(t, n) {
        return tn("dataset", x(this, Pt).config()), pe(ss(x(this, Pt), x(this, Yn), "PUT", t, n))
    }
    edit(t, n) {
        return tn("dataset", x(this, Pt).config()), pe(ss(x(this, Pt), x(this, Yn), "PATCH", t, n))
    }
    delete(t) {
        return tn("dataset", x(this, Pt).config()), pe(ss(x(this, Pt), x(this, Yn), "DELETE", t))
    }
    list() {
        return tn("dataset", x(this, Pt).config()), pe(lt(x(this, Pt), x(this, Yn), {
            uri: "/datasets",
            tag: null
        }))
    }
}
Pt = new WeakMap, Yn = new WeakMap;

function ss(e, t, n, r, s) {
    return tn("dataset", e.config()), dg(r), lt(e, t, {
        method: n,
        uri: `/datasets/${r}`,
        body: s,
        tag: null
    })
}
var Jn, cs;
class Jx {
    constructor(t, n) {
        ue(this, Jn);
        ue(this, cs);
        fe(this, Jn, t), fe(this, cs, n)
    }
    list(t) {
        tn("projects", x(this, Jn).config());
        const n = (t == null ? void 0 : t.includeMembers) === !1 ? "/projects?includeMembers=false" : "/projects";
        return lt(x(this, Jn), x(this, cs), {
            uri: n
        })
    }
    getById(t) {
        return tn("projects", x(this, Jn).config()), lt(x(this, Jn), x(this, cs), {
            uri: `/projects/${t}`
        })
    }
}
Jn = new WeakMap, cs = new WeakMap;
var Xn, ls;
class Xx {
    constructor(t, n) {
        ue(this, Xn);
        ue(this, ls);
        fe(this, Xn, t), fe(this, ls, n)
    }
    list(t) {
        tn("projects", x(this, Xn).config());
        const n = (t == null ? void 0 : t.includeMembers) === !1 ? "/projects?includeMembers=false" : "/projects";
        return pe(lt(x(this, Xn), x(this, ls), {
            uri: n
        }))
    }
    getById(t) {
        return tn("projects", x(this, Xn).config()), pe(lt(x(this, Xn), x(this, ls), {
            uri: `/projects/${t}`
        }))
    }
}
Xn = new WeakMap, ls = new WeakMap;
const bd = ME("abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789", 8),
    qo = (e, t) => t ? pa(e, t) : OE(e);

function Wo(e, {
    releaseId: t,
    publishedId: n,
    document: r
}) {
    if (n && r._id) {
        const s = qo(n, t);
        return YE(s, r), s
    }
    if (r._id) {
        const s = da(r._id),
            i = ha(r._id);
        if (!s && !i) throw new Error(`\`${e}()\` requires a document with an \`_id\` that is a version or draft ID`);
        if (t) {
            if (s) throw new Error(`\`${e}()\` was called with a document ID (\`${r._id}\`) that is a draft ID, but a release ID (\`${t}\`) was also provided.`);
            const o = cg(r._id);
            if (o !== t) throw new Error(`\`${e}()\` was called with a document ID (\`${r._id}\`) that is a version ID, but the release ID (\`${t}\`) does not match the document's version ID (\`${o}\`).`)
        }
        return r._id
    }
    if (n) return qo(n, t);
    throw new Error(`\`${e}()\` requires either a publishedId or a document with an \`_id\``)
}
const Qx = (e, t) => {
        if (typeof e == "object" && e !== null && ("releaseId" in e || "metadata" in e)) {
            const {
                releaseId: n = bd(),
                metadata: r = {}
            } = e;
            return [n, r, t]
        }
        return [bd(), {}, e]
    },
    Kg = (e, t) => {
        const [n, r, s] = Qx(e, t), i = { ...r,
            releaseType: r.releaseType || "undecided"
        };
        return {
            action: {
                actionType: "sanity.action.release.create",
                releaseId: n,
                metadata: i
            },
            options: s
        }
    };
var mt, gt;
class Zx {
    constructor(t, n) {
        ue(this, mt);
        ue(this, gt);
        fe(this, mt, t), fe(this, gt, n)
    }
    get({
        releaseId: t
    }, n) {
        return ga(x(this, mt), x(this, gt), `_.releases.${t}`, n)
    }
    create(t, n) {
        const {
            action: r,
            options: s
        } = Kg(t, n), {
            releaseId: i,
            metadata: o
        } = r;
        return Ne(x(this, mt), x(this, gt), r, s).pipe(ct(a => ({ ...a,
            releaseId: i,
            metadata: o
        })))
    }
    edit({
        releaseId: t,
        patch: n
    }, r) {
        const s = {
            actionType: "sanity.action.release.edit",
            releaseId: t,
            patch: n
        };
        return Ne(x(this, mt), x(this, gt), s, r)
    }
    publish({
        releaseId: t
    }, n) {
        const r = {
            actionType: "sanity.action.release.publish",
            releaseId: t
        };
        return Ne(x(this, mt), x(this, gt), r, n)
    }
    archive({
        releaseId: t
    }, n) {
        const r = {
            actionType: "sanity.action.release.archive",
            releaseId: t
        };
        return Ne(x(this, mt), x(this, gt), r, n)
    }
    unarchive({
        releaseId: t
    }, n) {
        const r = {
            actionType: "sanity.action.release.unarchive",
            releaseId: t
        };
        return Ne(x(this, mt), x(this, gt), r, n)
    }
    schedule({
        releaseId: t,
        publishAt: n
    }, r) {
        const s = {
            actionType: "sanity.action.release.schedule",
            releaseId: t,
            publishAt: n
        };
        return Ne(x(this, mt), x(this, gt), s, r)
    }
    unschedule({
        releaseId: t
    }, n) {
        const r = {
            actionType: "sanity.action.release.unschedule",
            releaseId: t
        };
        return Ne(x(this, mt), x(this, gt), r, n)
    }
    delete({
        releaseId: t
    }, n) {
        const r = {
            actionType: "sanity.action.release.delete",
            releaseId: t
        };
        return Ne(x(this, mt), x(this, gt), r, n)
    }
    fetchDocuments({
        releaseId: t
    }, n) {
        return Rg(x(this, mt), x(this, gt), t, n)
    }
}
mt = new WeakMap, gt = new WeakMap;
var yt, vt;
class eC {
    constructor(t, n) {
        ue(this, yt);
        ue(this, vt);
        fe(this, yt, t), fe(this, vt, n)
    }
    get({
        releaseId: t
    }, n) {
        return pe(ga(x(this, yt), x(this, vt), `_.releases.${t}`, n))
    }
    async create(t, n) {
        const {
            action: r,
            options: s
        } = Kg(t, n), {
            releaseId: i,
            metadata: o
        } = r;
        return { ...await pe(Ne(x(this, yt), x(this, vt), r, s)),
            releaseId: i,
            metadata: o
        }
    }
    edit({
        releaseId: t,
        patch: n
    }, r) {
        const s = {
            actionType: "sanity.action.release.edit",
            releaseId: t,
            patch: n
        };
        return pe(Ne(x(this, yt), x(this, vt), s, r))
    }
    publish({
        releaseId: t
    }, n) {
        const r = {
            actionType: "sanity.action.release.publish",
            releaseId: t
        };
        return pe(Ne(x(this, yt), x(this, vt), r, n))
    }
    archive({
        releaseId: t
    }, n) {
        const r = {
            actionType: "sanity.action.release.archive",
            releaseId: t
        };
        return pe(Ne(x(this, yt), x(this, vt), r, n))
    }
    unarchive({
        releaseId: t
    }, n) {
        const r = {
            actionType: "sanity.action.release.unarchive",
            releaseId: t
        };
        return pe(Ne(x(this, yt), x(this, vt), r, n))
    }
    schedule({
        releaseId: t,
        publishAt: n
    }, r) {
        const s = {
            actionType: "sanity.action.release.schedule",
            releaseId: t,
            publishAt: n
        };
        return pe(Ne(x(this, yt), x(this, vt), s, r))
    }
    unschedule({
        releaseId: t
    }, n) {
        const r = {
            actionType: "sanity.action.release.unschedule",
            releaseId: t
        };
        return pe(Ne(x(this, yt), x(this, vt), r, n))
    }
    delete({
        releaseId: t
    }, n) {
        const r = {
            actionType: "sanity.action.release.delete",
            releaseId: t
        };
        return pe(Ne(x(this, yt), x(this, vt), r, n))
    }
    fetchDocuments({
        releaseId: t
    }, n) {
        return pe(Rg(x(this, yt), x(this, vt), t, n))
    }
}
yt = new WeakMap, vt = new WeakMap;
var xi, Ci;
class tC {
    constructor(t, n) {
        ue(this, xi);
        ue(this, Ci);
        fe(this, xi, t), fe(this, Ci, n)
    }
    getById(t) {
        return lt(x(this, xi), x(this, Ci), {
            uri: `/users/${t}`
        })
    }
}
xi = new WeakMap, Ci = new WeakMap;
var Ai, Ri;
class nC {
    constructor(t, n) {
        ue(this, Ai);
        ue(this, Ri);
        fe(this, Ai, t), fe(this, Ri, n)
    }
    getById(t) {
        return pe(lt(x(this, Ai), x(this, Ri), {
            uri: `/users/${t}`
        }))
    }
}
Ai = new WeakMap, Ri = new WeakMap;
var _n, Ie;
const Yo = class Yo {
    constructor(t, n = Js) {
        J(this, "assets");
        J(this, "datasets");
        J(this, "live");
        J(this, "projects");
        J(this, "users");
        J(this, "agent");
        J(this, "releases");
        ue(this, _n);
        ue(this, Ie);
        J(this, "listen", qg);
        this.config(n), fe(this, Ie, t), this.assets = new jx(this, x(this, Ie)), this.datasets = new Gx(this, x(this, Ie)), this.live = new Wg(this), this.projects = new Jx(this, x(this, Ie)), this.users = new tC(this, x(this, Ie)), this.agent = {
            action: new $x(this, x(this, Ie))
        }, this.releases = new Zx(this, x(this, Ie))
    }
    clone() {
        return new Yo(x(this, Ie), this.config())
    }
    config(t) {
        if (t === void 0) return { ...x(this, _n)
        };
        if (x(this, _n) && x(this, _n).allowReconfigure === !1) throw new Error("Existing client instance cannot be reconfigured - use `withConfig(newConfig)` to return a new client");
        return fe(this, _n, vg(t, x(this, _n) || {})), this
    }
    withConfig(t) {
        const n = this.config();
        return new Yo(x(this, Ie), { ...n,
            ...t,
            stega: { ...n.stega || {},
                ...typeof(t == null ? void 0 : t.stega) == "boolean" ? {
                    enabled: t.stega
                } : (t == null ? void 0 : t.stega) || {}
            }
        })
    }
    fetch(t, n, r) {
        return Cg(this, x(this, Ie), x(this, _n).stega, t, n, r)
    }
    getDocument(t, n) {
        return ga(this, x(this, Ie), t, n)
    }
    getDocuments(t, n) {
        return Ag(this, x(this, Ie), t, n)
    }
    create(t, n) {
        return ya(this, x(this, Ie), t, "create", n)
    }
    createIfNotExists(t, n) {
        return Og(this, x(this, Ie), t, n)
    }
    createOrReplace(t, n) {
        return Ig(this, x(this, Ie), t, n)
    }
    createVersion({
        document: t,
        publishedId: n,
        releaseId: r
    }, s) {
        const i = Wo("createVersion", {
                document: t,
                publishedId: n,
                releaseId: r
            }),
            o = { ...t,
                _id: i
            },
            a = n || ma(t._id);
        return Pg(this, x(this, Ie), o, a, s)
    }
    delete(t, n) {
        return Mg(this, x(this, Ie), t, n)
    }
    discardVersion({
        releaseId: t,
        publishedId: n
    }, r, s) {
        const i = qo(n, t);
        return kg(this, x(this, Ie), i, r, s)
    }
    replaceVersion({
        document: t,
        publishedId: n,
        releaseId: r
    }, s) {
        const i = Wo("replaceVersion", {
                document: t,
                publishedId: n,
                releaseId: r
            }),
            o = { ...t,
                _id: i
            };
        return $g(this, x(this, Ie), o, s)
    }
    unpublishVersion({
        releaseId: t,
        publishedId: n
    }, r) {
        const s = pa(n, t);
        return Dg(this, x(this, Ie), s, n, r)
    }
    mutate(t, n) {
        return jg(this, x(this, Ie), t, n)
    }
    patch(t, n) {
        return new Mr(t, n, this)
    }
    transaction(t) {
        return new Uo(t, this)
    }
    action(t, n) {
        return Ne(this, x(this, Ie), t, n)
    }
    request(t) {
        return lt(this, x(this, Ie), t)
    }
    getUrl(t, n) {
        return Kl(this, t, n)
    }
    getDataUrl(t, n) {
        return Vt(this, t, n)
    }
};
_n = new WeakMap, Ie = new WeakMap;
let kc = Yo;
var bn, Ae;
const Jo = class Jo {
    constructor(t, n = Js) {
        J(this, "assets");
        J(this, "datasets");
        J(this, "live");
        J(this, "projects");
        J(this, "users");
        J(this, "agent");
        J(this, "releases");
        J(this, "observable");
        ue(this, bn);
        ue(this, Ae);
        J(this, "listen", qg);
        this.config(n), fe(this, Ae, t), this.assets = new Vx(this, x(this, Ae)), this.datasets = new Yx(this, x(this, Ae)), this.live = new Wg(this), this.projects = new Xx(this, x(this, Ae)), this.users = new nC(this, x(this, Ae)), this.agent = {
            action: new Dx(this, x(this, Ae))
        }, this.releases = new eC(this, x(this, Ae)), this.observable = new kc(t, n)
    }
    clone() {
        return new Jo(x(this, Ae), this.config())
    }
    config(t) {
        if (t === void 0) return { ...x(this, bn)
        };
        if (x(this, bn) && x(this, bn).allowReconfigure === !1) throw new Error("Existing client instance cannot be reconfigured - use `withConfig(newConfig)` to return a new client");
        return this.observable && this.observable.config(t), fe(this, bn, vg(t, x(this, bn) || {})), this
    }
    withConfig(t) {
        const n = this.config();
        return new Jo(x(this, Ae), { ...n,
            ...t,
            stega: { ...n.stega || {},
                ...typeof(t == null ? void 0 : t.stega) == "boolean" ? {
                    enabled: t.stega
                } : (t == null ? void 0 : t.stega) || {}
            }
        })
    }
    fetch(t, n, r) {
        return pe(Cg(this, x(this, Ae), x(this, bn).stega, t, n, r))
    }
    getDocument(t, n) {
        return pe(ga(this, x(this, Ae), t, n))
    }
    getDocuments(t, n) {
        return pe(Ag(this, x(this, Ae), t, n))
    }
    create(t, n) {
        return pe(ya(this, x(this, Ae), t, "create", n))
    }
    createIfNotExists(t, n) {
        return pe(Og(this, x(this, Ae), t, n))
    }
    createOrReplace(t, n) {
        return pe(Ig(this, x(this, Ae), t, n))
    }
    createVersion({
        document: t,
        publishedId: n,
        releaseId: r
    }, s) {
        const i = Wo("createVersion", {
                document: t,
                publishedId: n,
                releaseId: r
            }),
            o = { ...t,
                _id: i
            },
            a = n || ma(t._id);
        return ld(Pg(this, x(this, Ae), o, a, s))
    }
    delete(t, n) {
        return pe(Mg(this, x(this, Ae), t, n))
    }
    discardVersion({
        releaseId: t,
        publishedId: n
    }, r, s) {
        const i = qo(n, t);
        return pe(kg(this, x(this, Ae), i, r, s))
    }
    replaceVersion({
        document: t,
        publishedId: n,
        releaseId: r
    }, s) {
        const i = Wo("replaceVersion", {
                document: t,
                publishedId: n,
                releaseId: r
            }),
            o = { ...t,
                _id: i
            };
        return ld($g(this, x(this, Ae), o, s))
    }
    unpublishVersion({
        releaseId: t,
        publishedId: n
    }, r) {
        const s = pa(n, t);
        return pe(Dg(this, x(this, Ae), s, n, r))
    }
    mutate(t, n) {
        return pe(jg(this, x(this, Ae), t, n))
    }
    patch(t, n) {
        return new Qn(t, n, this)
    }
    transaction(t) {
        return new Ho(t, this)
    }
    action(t, n) {
        return pe(Ne(this, x(this, Ae), t, n))
    }
    request(t) {
        return pe(lt(this, x(this, Ae), t))
    }
    dataRequest(t, n, r) {
        return pe(Br(this, x(this, Ae), t, n, r))
    }
    getUrl(t, n) {
        return Kl(this, t, n)
    }
    getDataUrl(t, n) {
        return Vt(this, t, n)
    }
};
bn = new WeakMap, Ae = new WeakMap;
let $c = Jo;

function rC(e, t) {
    return {
        requester: pd(e),
        createClient: n => {
            const r = pd(e, {
                ignoreWarnings: n.ignoreWarnings
            });
            return new t((s, i) => (i || r)({
                maxRedirects: 0,
                maxRetries: n.maxRetries,
                retryDelay: n.retryDelay,
                ...s
            }), n)
        }
    }
}
var sC = [];
const iC = rC(sC, $c),
    wd = iC.createClient,
    Sd = e => {
        const t = { ...e
        };
        let n = wd(t);
        return {
            client: n,
            config: t,
            fetch: (...r) => n.fetch(...r),
            setToken(r) {
                t.token = r, n = wd(t)
            }
        }
    },
    Gt = (e = "default") => {
        var i;
        const t = xe();
        if ((i = t._sanity) != null && i[e]) return t._sanity[e];
        t._sanity = t._sanity || {};
        const n = xs(),
            {
                additionalClients: r = {},
                ...s
            } = n.public.sanity;
        return !s.disableSmartCdn && t.$preview ? s.useCdn = !1 : !s.useCdn && !s.token && (s.useCdn = !0), e === "default" ? (t._sanity.default = Sd(s), t._sanity.default) : (t._sanity[e] = Sd(ji(r[e], s)), t._sanity[e])
    },
    oC = (e, t, n = {}) => {
        const {
            client: r,
            ...s
        } = n, i = Gt(r), o = t ? zt(t) : void 0;
        return o && (s.watch = s.watch || [], s.watch.push(o)), jt("sanity-" + LS(e + (o ? JSON.stringify(o) : "")), () => i.fetch(e, o || {}), s)
    },
    aC = {
        pageTransition: {
            name: "page"
        },
        validate: async ({
            params: e
        }) => {
            let t, n;
            const r = on `*[ _type == "case-study" && slug.current == $slug][0]{
      comingsoon
    }`,
                {
                    data: s
                } = ([t, n] = Ir(() => oC(r, e)), t = await t, n(), t);
            return !s.value.comingsoon
        }
    },
    Ka = [{
        name: "team",
        path: "/team",
        meta: bS || {},
        component: () => ce(() =>
            import ("./mJjozu4w.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]),
            import.meta.url),
        children: [{
            name: "team-story-slug",
            path: "/story/:slug()",
            meta: { ...Fn || {},
                parent: "team",
                scrollToTop: !1,
                transition: {
                    name: "modal",
                    mode: "out-in"
                }
            },
            component: () => ce(() =>
                import ("./BEOGFMfD.js"), __vite__mapDeps([15, 16, 17, 7, 8, 9, 10, 11, 12, 18, 19, 20]),
                import.meta.url)
        }]
    }, {
        name: "index",
        path: "/",
        meta: wS || {},
        component: () => ce(() =>
            import ("./DLPGJN29.js"), __vite__mapDeps([21, 10, 22, 16, 17, 23, 8, 9, 5, 1, 2, 24, 25, 18, 19, 26, 27, 28]),
            import.meta.url),
        children: [{
            name: "index-story-slug",
            path: "/story/:slug()",
            meta: { ...Fn || {},
                parent: "index",
                scrollToTop: !1,
                transition: {
                    name: "modal",
                    mode: "out-in"
                }
            },
            component: () => ce(() =>
                import ("./BEOGFMfD.js"), __vite__mapDeps([15, 16, 17, 7, 8, 9, 10, 11, 12, 18, 19, 20]),
                import.meta.url)
        }]
    }, {
        name: "arts-culture",
        path: "/arts-culture",
        meta: SS || {},
        component: () => ce(() =>
            import ("./CMT46qt7.js"), __vite__mapDeps([29, 1, 2, 26, 10, 27, 3, 4, 5, 6, 7, 8, 9, 11, 12, 13, 18, 19, 30]),
            import.meta.url),
        children: [{
            name: "arts-culture-story-slug",
            path: "/story/:slug()",
            meta: { ...Fn || {},
                parent: "arts-culture",
                scrollToTop: !1,
                transition: {
                    name: "modal",
                    mode: "out-in"
                }
            },
            component: () => ce(() =>
                import ("./BEOGFMfD.js"), __vite__mapDeps([15, 16, 17, 7, 8, 9, 10, 11, 12, 18, 19, 20]),
                import.meta.url)
        }]
    }, {
        name: "story-slug",
        path: "/story/:slug()",
        meta: Fn || {},
        component: () => ce(() =>
            import ("./BEOGFMfD.js"), __vite__mapDeps([15, 16, 17, 7, 8, 9, 10, 11, 12, 18, 19, 20]),
            import.meta.url)
    }, {
        name: "programs",
        path: "/programs",
        meta: TS || {},
        component: () => ce(() =>
            import ("./CNpnTZx_.js"), __vite__mapDeps([31, 1, 2, 24, 25, 12, 5, 32]),
            import.meta.url),
        children: [{
            name: "programs-story-slug",
            path: "/story/:slug()",
            meta: { ...Fn || {},
                parent: "programs",
                scrollToTop: !1,
                transition: {
                    name: "modal",
                    mode: "out-in"
                }
            },
            component: () => ce(() =>
                import ("./BEOGFMfD.js"), __vite__mapDeps([15, 16, 17, 7, 8, 9, 10, 11, 12, 18, 19, 20]),
                import.meta.url)
        }]
    }, {
        name: "programs-slug",
        path: "/programs/:slug()",
        meta: ES || {},
        component: () => ce(() =>
            import ("./BcB-JBJ2.js"), __vite__mapDeps([33, 34, 35, 26, 10, 27, 4, 5, 6, 1, 2, 24, 25, 12, 36]),
            import.meta.url),
        children: [{
            name: "programs-slug-story-slug",
            path: "/story/:slug()",
            meta: { ...Fn || {},
                parent: "programs-slug",
                scrollToTop: !1,
                transition: {
                    name: "modal",
                    mode: "out-in"
                }
            },
            component: () => ce(() =>
                import ("./BEOGFMfD.js"), __vite__mapDeps([15, 16, 17, 7, 8, 9, 10, 11, 12, 18, 19, 20]),
                import.meta.url)
        }]
    }, {
        name: "case-studies",
        path: "/case-studies",
        meta: xS || {},
        component: () => ce(() =>
            import ("./DJJNF2Bp.js"), __vite__mapDeps([37, 22, 16, 17, 23, 1, 2, 38]),
            import.meta.url),
        children: [{
            name: "case-studies-story-slug",
            path: "/story/:slug()",
            meta: { ...Fn || {},
                parent: "case-studies",
                scrollToTop: !1,
                transition: {
                    name: "modal",
                    mode: "out-in"
                }
            },
            component: () => ce(() =>
                import ("./BEOGFMfD.js"), __vite__mapDeps([15, 16, 17, 7, 8, 9, 10, 11, 12, 18, 19, 20]),
                import.meta.url)
        }]
    }, {
        name: "case-studies-slug",
        path: "/case-studies/:slug()",
        meta: aC || {},
        component: () => ce(() =>
            import ("./BcrtW1jh.js"), __vite__mapDeps([39, 34, 35, 16, 17, 18, 19, 7, 8, 9, 10, 11, 3, 4, 5, 6, 12, 13, 1, 2, 40]),
            import.meta.url),
        children: [{
            name: "case-studies-slug-story-slug",
            path: "/story/:slug()",
            meta: { ...Fn || {},
                parent: "case-studies-slug",
                scrollToTop: !1,
                transition: {
                    name: "modal",
                    mode: "out-in"
                }
            },
            component: () => ce(() =>
                import ("./BEOGFMfD.js"), __vite__mapDeps([15, 16, 17, 7, 8, 9, 10, 11, 12, 18, 19, 20]),
                import.meta.url)
        }]
    }],
    zg = {
        scrollBehavior(e, t, n) {
            var a;
            const r = xe(),
                s = ((a = at().options) == null ? void 0 : a.scrollBehaviorType) ? ? "auto";
            if (e.path === t.path) return t.hash && !e.hash ? {
                left: 0,
                top: 0
            } : e.hash ? {
                el: e.hash,
                top: Gg(e.hash),
                behavior: s
            } : !1;
            if ((typeof e.meta.scrollToTop == "function" ? e.meta.scrollToTop(e, t) : e.meta.scrollToTop) === !1) return !1;
            const o = r._runningTransition ? "page:transition:finish" : "page:loading:end";
            return new Promise(c => {
                if (t === Mt) {
                    c(Td(e, t, n, s));
                    return
                }
                r.hooks.hookOnce(o, () => {
                    requestAnimationFrame(() => c(Td(e, t, n, s)))
                })
            })
        }
    };

function Gg(e) {
    try {
        const t = document.querySelector(e);
        if (t) return (Number.parseFloat(getComputedStyle(t).scrollMarginTop) || 0) + (Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0)
    } catch {}
    return 0
}

function Td(e, t, n, r) {
    if (n) return n;
    const s = Sm(e, t);
    return e.hash ? {
        el: e.hash,
        top: Gg(e.hash),
        behavior: s ? r : "instant"
    } : {
        left: 0,
        top: 0,
        behavior: s ? r : "instant"
    }
}
const cC = {
    scrollBehavior(e, t, n) {
        var c;
        const r = xe();
        let s = n || void 0;
        if (!s && t && e && e.meta.scrollToTop !== !1 && lC(t, e) && (s = {
                left: 0,
                top: 0
            }), e.path === t.path) {
            if (t.hash && !e.hash) return {
                left: 0,
                top: 0
            };
            if (e.hash) return {
                el: e.hash,
                top: Ed(e.hash),
                behavior: "smooth"
            }
        }
        if ((c = e.matched[0]) == null ? void 0 : c.children.some(l => l.name === t.name)) return s;
        const o = l => !!(l.meta.pageTransition ? ? _c),
            a = o(t) && o(e) ? "page:transition:finish" : "page:finish";
        return new Promise(l => {
            r.hooks.hookOnce(a, async () => {
                await In(), e.hash && (s = {
                    el: e.hash,
                    top: Ed(e.hash)
                }), l(s)
            })
        })
    }
};

function Ed(e) {
    try {
        const t = document.querySelector(e);
        if (t) return parseFloat(getComputedStyle(t).scrollMarginTop)
    } catch {}
    return 0
}

function lC(e, t) {
    const n = e.matched[0] === t.matched[0];
    return !!(!n || n && JSON.stringify(e.params) !== JSON.stringify(t.params))
}
const uC = {
        hashMode: !1,
        scrollBehaviorType: "auto"
    },
    Dc = zg.hashMode ? ? !1,
    Jt = { ...uC,
        ...zg,
        ...cC
    },
    fC = async (e, t) => {
        var o;
        let n, r;
        if (!((o = e.meta) != null && o.validate)) return;
        const s = ([n, r] = Ir(() => Promise.resolve(e.meta.validate(e))), n = await n, r(), n);
        if (s === !0) return;
        const i = er({
            fatal: !0,
            statusCode: s && s.statusCode || 404,
            statusMessage: s && s.statusMessage || `Page Not Found: ${e.fullPath}`,
            data: {
                path: e.fullPath
            }
        });
        return typeof window < "u" && window.history.pushState({}, "", t.fullPath), i
    },
    dC = async (e, t) => {
        var r, s;
        if (!document.startViewTransition) return;
        const n = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
        if (!e.name) {
            e.meta.pageTransition = !1, e.meta.viewTransition = !1, e.meta.layoutTransition = !1;
            return
        }((r = e == null ? void 0 : e.name) != null && r.includes("story-slug") || (s = t == null ? void 0 : t.name) != null && s.includes("story-slug") || n) && (e.meta.viewTransition = !1), n || (e.meta.pageTransition = !1, e.meta.layoutTransition = !1)
    },
    hC = async e => {
        let t, n;
        const r = ([t, n] = Ir(() => nm({
            path: e.path
        })), t = await t, n(), t);
        if (r.redirect) return Wt(r.redirect, {
            acceptRelative: !0
        }) ? (window.location.href = r.redirect, !1) : r.redirect
    },
    pC = [fC, dC, hC],
    Xs = {};

function mC(e, t, n) {
    const {
        pathname: r,
        search: s,
        hash: i
    } = t, o = e.indexOf("#");
    if (o > -1) {
        const l = i.includes(e.slice(o)) ? e.slice(o).length : 1;
        let u = i.slice(l);
        return u[0] !== "/" && (u = "/" + u), af(u, "")
    }
    const a = af(r, e),
        c = !n || wb(a, n) ? a : n;
    return c + (c.includes("?") ? "" : s) + i
}
const gC = Tt({
        name: "nuxt:router",
        enforce: "pre",
        async setup(e) {
            var _;
            let t, n, r = xs().app.baseURL;
            Dc && !r.includes("#") && (r += "#");
            const s = ((_ = Jt.history) == null ? void 0 : _.call(Jt, r)) ? ? (Dc ? U1(r) : fm(r)),
                i = Jt.routes ? ([t, n] = Ir(() => Jt.routes(Ka)), t = await t, n(), t ? ? Ka) : Ka;
            let o;
            const a = hS({ ...Jt,
                scrollBehavior: (y, w, g) => {
                    if (w === Mt) {
                        o = g;
                        return
                    }
                    if (Jt.scrollBehavior) {
                        if (a.options.scrollBehavior = Jt.scrollBehavior, "scrollRestoration" in window.history) {
                            const v = a.beforeEach(() => {
                                v(), window.history.scrollRestoration = "manual"
                            })
                        }
                        return Jt.scrollBehavior(y, Mt, o || g)
                    }
                },
                history: s,
                routes: i
            });
            "scrollRestoration" in window.history && (window.history.scrollRestoration = "auto"), e.vueApp.use(a);
            const c = Ut(a.currentRoute.value);
            a.afterEach((y, w) => {
                c.value = w
            }), Object.defineProperty(e.vueApp.config.globalProperties, "previousRoute", {
                get: () => c.value
            });
            const l = mC(r, window.location, e.payload.path),
                u = Ut(a.currentRoute.value),
                f = () => {
                    u.value = a.currentRoute.value
                };
            e.hook("page:finish", f), a.afterEach((y, w) => {
                var g, v, b, C;
                ((v = (g = y.matched[0]) == null ? void 0 : g.components) == null ? void 0 : v.default) === ((C = (b = w.matched[0]) == null ? void 0 : b.components) == null ? void 0 : C.default) && f()
            });
            const d = {};
            for (const y in u.value) Object.defineProperty(d, y, {
                get: () => u.value[y],
                enumerable: !0
            });
            e._route = Tn(d), e._middleware || (e._middleware = {
                global: [],
                named: {}
            });
            const h = ca();
            a.afterEach(async (y, w, g) => {
                delete e._processingMiddleware, !e.isHydrating && h.value && await e.runWithContext(qp), g && await e.callHook("page:loading:end")
            });
            try {
                [t, n] = Ir(() => a.isReady()), await t, n()
            } catch (y) {
                [t, n] = Ir(() => e.runWithContext(() => gr(y))), await t, n()
            }
            const m = l !== a.currentRoute.value.fullPath ? a.resolve(l) : a.currentRoute.value;
            f();
            const p = e.payload.state._layout;
            return a.beforeEach(async (y, w) => {
                var g;
                await e.callHook("page:loading:start"), y.meta = zt(y.meta), e.isHydrating && p && !On(y.meta.layout) && (y.meta.layout = p), e._processingMiddleware = !0; {
                    const v = new Set([...pC, ...e._middleware.global]);
                    for (const b of y.matched) {
                        const C = b.meta.middleware;
                        if (C)
                            for (const P of Ml(C)) v.add(P)
                    } {
                        const b = await e.runWithContext(() => nm({
                            path: y.path
                        }));
                        if (b.appMiddleware)
                            for (const C in b.appMiddleware) b.appMiddleware[C] ? v.add(C) : v.delete(C)
                    }
                    for (const b of v) {
                        const C = typeof b == "string" ? e._middleware.named[b] || await ((g = Xs[b]) == null ? void 0 : g.call(Xs).then(P => P.default || P)) : b;
                        if (!C) throw new Error(`Unknown route middleware: '${b}'.`);
                        try {
                            const P = await e.runWithContext(() => C(y, w));
                            if (!e.payload.serverRendered && e.isHydrating && (P === !1 || P instanceof Error)) {
                                const j = P || er({
                                    statusCode: 404,
                                    statusMessage: `Page Not Found: ${l}`
                                });
                                return await e.runWithContext(() => gr(j)), !1
                            }
                            if (P === !0) continue;
                            if (P === !1) return P;
                            if (P) return Wp(P) && P.fatal && await e.runWithContext(() => gr(P)), P
                        } catch (P) {
                            const j = er(P);
                            return j.fatal && await e.runWithContext(() => gr(j)), j
                        }
                    }
                }
            }), a.onError(async () => {
                delete e._processingMiddleware, await e.callHook("page:loading:end")
            }), a.afterEach(async (y, w) => {
                y.matched.length === 0 && await e.runWithContext(() => gr(er({
                    statusCode: 404,
                    fatal: !1,
                    statusMessage: `Page not found: ${y.fullPath}`,
                    data: {
                        path: y.fullPath
                    }
                })))
            }), e.hooks.hookOnce("app:created", async () => {
                try {
                    "name" in m && (m.name = void 0), await a.replace({ ...m,
                        force: !0
                    }), a.options.scrollBehavior = Jt.scrollBehavior
                } catch (y) {
                    await e.runWithContext(() => gr(y))
                }
            }), {
                provide: {
                    router: a
                }
            }
        }
    }),
    yC = "$s";

function bs(...e) {
    const t = typeof e[e.length - 1] == "string" ? e.pop() : void 0;
    typeof e[0] != "string" && e.unshift(t);
    const [n, r] = e;
    if (!n || typeof n != "string") throw new TypeError("[nuxt] [useState] key must be a string: " + n);
    if (r !== void 0 && typeof r != "function") throw new Error("[nuxt] [useState] init must be a function: " + r);
    const s = yC + n,
        i = xe(),
        o = dl(i.payload.state, s);
    if (o.value === void 0 && r) {
        const a = r();
        if (Be(a)) return i.payload.state[s] = a, a;
        o.value = a
    }
    return o
}

function vC(e, t, n) {
    const [r = {}, s] = typeof t == "string" ? [{}, t] : [t, n], i = le(() => Re(e)), o = le(() => Re(r.key) || "$f" + Kr([s, typeof i.value == "string" ? i.value : "", ..._C(r)]));
    if (!r.baseURL && typeof i.value == "string" && i.value[0] === "/" && i.value[1] === "/") throw new Error('[nuxt] [useFetch] the request URL must not start with "//".');
    const {
        server: a,
        lazy: c,
        default: l,
        transform: u,
        pick: f,
        watch: d,
        immediate: h,
        getCachedData: m,
        deep: p,
        dedupe: _,
        ...y
    } = r, w = zt({ ...tw,
        ...y,
        cache: typeof r.cache == "boolean" ? void 0 : r.cache
    }), g = {
        server: a,
        lazy: c,
        default: l,
        transform: u,
        pick: f,
        immediate: h,
        getCachedData: m,
        deep: p,
        dedupe: _,
        watch: d === !1 ? [] : [...d || [], w]
    };
    let v;
    return jt(d === !1 ? o.value : o, () => {
        var M;
        (M = v == null ? void 0 : v.abort) == null || M.call(v, new DOMException("Request aborted as another request to the same endpoint was initiated.", "AbortError")), v = typeof AbortController < "u" ? new AbortController : {};
        const C = Re(r.timeout);
        let P;
        return C && (P = setTimeout(() => v.abort(new DOMException("Request aborted due to timeout.", "AbortError")), C), v.signal.onabort = () => clearTimeout(P)), (r.$fetch || globalThis.$fetch)(i.value, {
            signal: v.signal,
            ...w
        }).finally(() => {
            clearTimeout(P)
        })
    }, g)
}

function _C(e) {
    var n;
    const t = [((n = Re(e.method)) == null ? void 0 : n.toUpperCase()) || "GET", Re(e.baseURL)];
    for (const r of [e.params || e.query]) {
        const s = Re(r);
        if (!s) continue;
        const i = {};
        for (const [o, a] of Object.entries(s)) i[Re(o)] = Re(a);
        t.push(i)
    }
    if (e.body) {
        const r = Re(e.body);
        if (!r) t.push(Kr(r));
        else if (r instanceof ArrayBuffer) t.push(Kr(Object.fromEntries([...new Uint8Array(r).entries()].map(([s, i]) => [s, i.toString()]))));
        else if (r instanceof FormData) {
            const s = {};
            for (const i of r.entries()) {
                const [o, a] = i;
                s[o] = a instanceof File ? a.name : a
            }
            t.push(Kr(s))
        } else if (nl(r)) t.push(Kr(zt(r)));
        else try {
            t.push(Kr(r))
        } catch {
            console.warn("[useFetch] Failed to hash body", r)
        }
    }
    return t
}

function bC(e) {
    if (e != null && e.__asyncLoader && !e.__asyncResolved) return e.__asyncLoader()
}
async function Yg(e, t = at()) {
    const {
        path: n,
        matched: r
    } = t.resolve(e);
    if (!r.length || (t._routePreloaded || (t._routePreloaded = new Set), t._routePreloaded.has(n))) return;
    const s = t._preloadPromises || (t._preloadPromises = []);
    if (s.length > 4) return Promise.all(s).then(() => Yg(e, t));
    t._routePreloaded.add(n);
    const i = r.map(o => {
        var a;
        return (a = o.components) == null ? void 0 : a.default
    }).filter(o => typeof o == "function");
    for (const o of i) {
        const a = Promise.resolve(o()).catch(() => {}).finally(() => s.splice(s.indexOf(a)));
        s.push(a)
    }
    await Promise.all(s)
}

function wC(e = {}) {
    const t = e.path || window.location.pathname;
    let n = {};
    try {
        n = ko(sessionStorage.getItem("nuxt:reload") || "{}")
    } catch {}
    if (e.force || (n == null ? void 0 : n.path) !== t || (n == null ? void 0 : n.expires) < Date.now()) {
        try {
            sessionStorage.setItem("nuxt:reload", JSON.stringify({
                path: t,
                expires: Date.now() + (e.ttl ? ? 1e4)
            }))
        } catch {}
        if (e.persistState) try {
            sessionStorage.setItem("nuxt:reload:state", JSON.stringify({
                state: xe().payload.state
            }))
        } catch {}
        window.location.pathname !== t ? window.location.href = t : window.location.reload()
    }
}
const SC = (...e) => e.find(t => t !== void 0);

function TC(e) {
    const t = e.componentName || "NuxtLink";

    function n(i) {
        return !Dc && typeof i == "string" && i.startsWith("#")
    }

    function r(i, o, a) {
        const c = a ? ? e.trailingSlash;
        if (!i || c !== "append" && c !== "remove") return i;
        if (typeof i == "string") return io(i, c);
        const l = "path" in i && i.path !== void 0 ? i.path : o(i).path;
        return { ...i,
            name: void 0,
            path: io(l, c)
        }
    }

    function s(i) {
        const o = at(),
            a = xs(),
            c = le(() => !!i.target && i.target !== "_self"),
            l = le(() => {
                const _ = i.to || i.href || "";
                return typeof _ == "string" && Wt(_, {
                    acceptRelative: !0
                })
            }),
            u = Mu("RouterLink"),
            f = u && typeof u != "string" ? u.useLink : void 0,
            d = le(() => {
                if (i.external) return !0;
                const _ = i.to || i.href || "";
                return typeof _ == "object" ? !1 : _ === "" || l.value
            }),
            h = le(() => {
                const _ = i.to || i.href || "";
                return d.value ? _ : r(_, o.resolve, i.trailingSlash)
            }),
            m = d.value || f == null ? void 0 : f({ ...i,
                to: h
            }),
            p = le(() => {
                var y;
                const _ = i.trailingSlash ? ? e.trailingSlash;
                if (!h.value || l.value || n(h.value)) return h.value;
                if (d.value) {
                    const w = typeof h.value == "object" && "path" in h.value ? Tc(h.value) : h.value,
                        g = typeof w == "object" ? o.resolve(w).href : w;
                    return io(g, _)
                }
                return typeof h.value == "object" ? ((y = o.resolve(h.value)) == null ? void 0 : y.href) ? ? null : io(Di(a.app.baseURL, h.value), _)
            });
        return {
            to: h,
            hasTarget: c,
            isAbsoluteUrl: l,
            isExternal: d,
            href: p,
            isActive: (m == null ? void 0 : m.isActive) ? ? le(() => h.value === o.currentRoute.value.path),
            isExactActive: (m == null ? void 0 : m.isExactActive) ? ? le(() => h.value === o.currentRoute.value.path),
            route: (m == null ? void 0 : m.route) ? ? le(() => o.resolve(h.value)),
            async navigate(_) {
                await Cl(p.value, {
                    replace: i.replace,
                    external: d.value || c.value
                })
            }
        }
    }
    return Dt({
        name: t,
        props: {
            to: {
                type: [String, Object],
                default: void 0,
                required: !1
            },
            href: {
                type: [String, Object],
                default: void 0,
                required: !1
            },
            target: {
                type: String,
                default: void 0,
                required: !1
            },
            rel: {
                type: String,
                default: void 0,
                required: !1
            },
            noRel: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            prefetch: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            prefetchOn: {
                type: [String, Object],
                default: void 0,
                required: !1
            },
            noPrefetch: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            activeClass: {
                type: String,
                default: void 0,
                required: !1
            },
            exactActiveClass: {
                type: String,
                default: void 0,
                required: !1
            },
            prefetchedClass: {
                type: String,
                default: void 0,
                required: !1
            },
            replace: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            ariaCurrentValue: {
                type: String,
                default: void 0,
                required: !1
            },
            external: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            custom: {
                type: Boolean,
                default: void 0,
                required: !1
            },
            trailingSlash: {
                type: String,
                default: void 0,
                required: !1
            }
        },
        useLink: s,
        setup(i, {
            slots: o
        }) {
            const a = at(),
                {
                    to: c,
                    href: l,
                    navigate: u,
                    isExternal: f,
                    hasTarget: d,
                    isAbsoluteUrl: h
                } = s(i),
                m = Ut(!1),
                p = de(null),
                _ = g => {
                    var v;
                    p.value = i.custom ? (v = g == null ? void 0 : g.$el) == null ? void 0 : v.nextElementSibling : g == null ? void 0 : g.$el
                };

            function y(g) {
                var v, b;
                return !m.value && (typeof i.prefetchOn == "string" ? i.prefetchOn === g : ((v = i.prefetchOn) == null ? void 0 : v[g]) ? ? ((b = e.prefetchOn) == null ? void 0 : b[g])) && (i.prefetch ? ? e.prefetch) !== !1 && i.noPrefetch !== !0 && i.target !== "_blank" && !CC()
            }
            async function w(g = xe()) {
                if (m.value) return;
                m.value = !0;
                const v = typeof c.value == "string" ? c.value : f.value ? Tc(c.value) : a.resolve(c.value).fullPath,
                    b = f.value ? new URL(v, window.location.href).href : v;
                await Promise.all([g.hooks.callHook("link:prefetch", b).catch(() => {}), !f.value && !d.value && Yg(c.value, a).catch(() => {})])
            }
            if (y("visibility")) {
                const g = xe();
                let v, b = null;
                Rt(() => {
                    const C = EC();
                    kl(() => {
                        v = Fo(() => {
                            var P;
                            (P = p == null ? void 0 : p.value) != null && P.tagName && (b = C.observe(p.value, async () => {
                                b == null || b(), b = null, await w(g)
                            }))
                        })
                    })
                }), ar(() => {
                    v && ZS(v), b == null || b(), b = null
                })
            }
            return () => {
                var b;
                if (!f.value && !d.value && !n(c.value)) {
                    const C = {
                        ref: _,
                        to: c.value,
                        activeClass: i.activeClass || e.activeClass,
                        exactActiveClass: i.exactActiveClass || e.exactActiveClass,
                        replace: i.replace,
                        ariaCurrentValue: i.ariaCurrentValue,
                        custom: i.custom
                    };
                    return i.custom || (y("interaction") && (C.onPointerenter = w.bind(null, void 0), C.onFocus = w.bind(null, void 0)), m.value && (C.class = i.prefetchedClass || e.prefetchedClass), C.rel = i.rel || void 0), dt(Mu("RouterLink"), C, o.default)
                }
                const g = i.target || null,
                    v = SC(i.noRel ? "" : i.rel, e.externalRelAttribute, h.value || d.value ? "noopener noreferrer" : "") || null;
                return i.custom ? o.default ? o.default({
                    href: l.value,
                    navigate: u,
                    prefetch: w,
                    get route() {
                        if (!l.value) return;
                        const C = new URL(l.value, window.location.href);
                        return {
                            path: C.pathname,
                            fullPath: C.pathname,
                            get query() {
                                return wl(C.search)
                            },
                            hash: C.hash,
                            params: {},
                            name: void 0,
                            matched: [],
                            redirectedFrom: void 0,
                            meta: {},
                            href: l.value
                        }
                    },
                    rel: v,
                    target: g,
                    isExternal: f.value || d.value,
                    isActive: !1,
                    isExactActive: !1
                }) : null : dt("a", {
                    ref: p,
                    href: l.value || null,
                    rel: v,
                    target: g,
                    onClick: C => {
                        if (!(f.value || d.value)) return C.preventDefault(), i.replace ? a.replace(l.value) : a.push(l.value)
                    }
                }, (b = o.default) == null ? void 0 : b.call(o))
            }
        }
    })
}
const zl = TC(Zb);

function io(e, t) {
    const n = t === "append" ? Op : ai;
    return Wt(e) && !e.startsWith("http") ? e : n(e, !0)
}

function EC() {
    const e = xe();
    if (e._observer) return e._observer;
    let t = null;
    const n = new Map,
        r = (i, o) => (t || (t = new IntersectionObserver(a => {
            for (const c of a) {
                const l = n.get(c.target);
                (c.isIntersecting || c.intersectionRatio > 0) && l && l()
            }
        })), n.set(i, o), t.observe(i), () => {
            n.delete(i), t == null || t.unobserve(i), n.size === 0 && (t == null || t.disconnect(), t = null)
        });
    return e._observer = {
        observe: r
    }
}
const xC = /2g/;

function CC() {
    const e = navigator.connection;
    return !!(e && (e.saveData || xC.test(e.effectiveType)))
}

function AC(e) {
    typeof e.indexable < "u" && (e.indexable = String(e.indexable) !== "false"), typeof e.trailingSlash < "u" && !e.trailingSlash && (e.trailingSlash = String(e.trailingSlash) !== "false"), e.url && !Wt(String(e.url), {
        acceptRelative: !0,
        strict: !1
    }) && (e.url = _b(String(e.url)));
    const t = Object.keys(e).sort((r, s) => r.localeCompare(s)),
        n = {};
    for (const r of t) n[r] = e[r];
    return n
}

function RC(e) {
    const n = [];

    function r(i) {
        if (!i || typeof i != "object" || Object.keys(i).length === 0) return () => {};
        i._context;
        const o = {};
        for (const c in i) {
            const l = i[c];
            typeof l < "u" && l !== "" && (o[c] = l)
        }
        let a;
        return Object.keys(o).filter(c => !c.startsWith("_")).length > 0 && (a = n.push(o)), () => {
            typeof a < "u" && n.splice(a - 1, 1)
        }
    }

    function s(i) {
        var a;
        const o = {};
        i != null && i.debug && (o._context = {}), o._priority = {};
        for (const c in n.sort((l, u) => (l._priority || 0) - (u._priority || 0)))
            for (const l in n[c]) {
                const u = l,
                    f = i != null && i.resolveRefs ? Re(n[c][l]) : n[c][l];
                !l.startsWith("_") && typeof f < "u" && f !== "" && (o[l] = f, typeof n[c]._priority < "u" && n[c]._priority !== -1 && (o._priority[u] = n[c]._priority), i != null && i.debug && (o._context[u] = ((a = n[c]._context) == null ? void 0 : a[u]) || n[c]._context || "anonymous"))
            }
        return i != null && i.skipNormalize ? o : AC(o)
    }
    return {
        stack: n,
        push: r,
        get: s
    }
}
const OC = Tt({
        name: "nuxt-site-config:init",
        enforce: "pre",
        async setup(e) {
            var r;
            const t = RC(),
                n = bs("site-config"); {
                const s = n.value || window.__NUXT_SITE_CONFIG__ || {};
                for (const i in s) i[0] !== "_" && t.push({
                    [i]: s[i],
                    _priority: ((r = s._priority) == null ? void 0 : r[i]) || -1
                })
            }
            return {
                provide: {
                    nuxtSiteConfig: t
                }
            }
        }
    }),
    IC = Tt(() => {
        const e = at();
        kl(() => {
            e.beforeResolve(async () => {
                await new Promise(t => {
                    setTimeout(t, 100), requestAnimationFrame(() => {
                        setTimeout(t, 0)
                    })
                })
            })
        })
    }),
    PC = Tt(e => {
        let t;
        async function n() {
            const r = await tm();
            t && clearTimeout(t), t = setTimeout(n, hf);
            try {
                const s = await $fetch(El("builds/latest.json") + `?${Date.now()}`);
                s.id !== r.id && e.hooks.callHook("app:manifest:update", s)
            } catch {}
        }
        kl(() => {
            t = setTimeout(n, hf)
        })
    }),
    MC = Tt(e => {
        if (!document.startViewTransition) return;
        let t, n = !1,
            r, s;
        const i = () => {
            t = void 0, n = !1, s = void 0, r = void 0
        };
        window.addEventListener("popstate", a => {
            n = a.hasUAVisualTransition, n && (t == null || t.skipTransition())
        }), at().beforeResolve(async (a, c) => {
            const l = a.meta.viewTransition ? ? Xb,
                f = window.matchMedia("(prefers-reduced-motion: reduce)").matches && l !== "always";
            if (l === !1 || f || n || !Sm(a, c)) return;
            const d = new Promise((p, _) => {
                r = p, s = _
            });
            let h;
            const m = new Promise(p => h = p);
            return t = document.startViewTransition(() => (h(), d)), t.finished.then(i), await e.callHook("page:view-transition:start", t), m
        }), e.hook("vue:error", () => {
            s == null || s(), i()
        }), e.hook("page:finish", () => {
            r == null || r(), i()
        })
    }),
    kC = Tt({
        name: "nuxt:chunk-reload",
        setup(e) {
            const t = at(),
                n = xs(),
                r = new Set;
            t.beforeEach(() => {
                r.clear()
            }), e.hook("app:chunkError", ({
                error: i
            }) => {
                r.add(i)
            });

            function s(i) {
                const o = Di(n.app.baseURL, i.fullPath);
                wC({
                    path: o,
                    persistState: !0
                })
            }
            e.hook("app:manifest:update", () => {
                t.beforeResolve(s)
            }), t.onError((i, o) => {
                r.has(i) && s(o)
            })
        }
    }),
    $C = g0(() => ce(() => Promise.resolve().then(() => ZC), void 0,
        import.meta.url).then(e => e.default || e.default || e)),
    DC = [
        ["NuxtIcon", $C]
    ],
    jC = Tt({
        name: "nuxt:global-components",
        setup(e) {
            for (const [t, n] of DC) e.vueApp.component(t, n), e.vueApp.component("Lazy" + t, n)
        }
    }),
    oo = {},
    VC = Tt({
        name: "nuxt:prefetch",
        setup(e) {
            const t = at();
            e.hooks.hook("app:mounted", () => {
                t.beforeEach(async n => {
                    var s;
                    const r = (s = n == null ? void 0 : n.meta) == null ? void 0 : s.layout;
                    r && typeof oo[r] == "function" && await oo[r]()
                })
            }), e.hooks.hook("link:prefetch", n => {
                if (Wt(n)) return;
                const r = t.resolve(n);
                if (!r) return;
                const s = r.meta.layout;
                let i = Ml(r.meta.middleware);
                i = i.filter(o => typeof o == "string");
                for (const o of i) typeof Xs[o] == "function" && Xs[o]();
                typeof s == "string" && s in oo && bC(oo[s])
            })
        }
    }),
    LC = {
        __name: "BlossomCarousel",
        props: {
            as: {
                type: String,
                default: "div"
            },
            repeat: {
                type: Boolean,
                default: !1
            },
            load: {
                type: String,
                default: "conditional"
            }
        },
        setup(e, {
            expose: t
        }) {
            const n = e,
                r = Ut(null);
            t({
                el: r
            });
            let s = null;
            return Rt(async () => {
                if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches && n.load !== "always") return;
                const {
                    Blossom: i
                } = await ce(async () => {
                        const {
                            Blossom: o
                        } = await
                        import ("./BznkS_IM.js");
                        return {
                            Blossom: o
                        }
                    }, [],
                    import.meta.url);
                s = i(r.value), s.init()
            }), ar(() => {
                s == null || s.destroy()
            }), (i, o) => (ne(), Ke(Wh(e.as), {
                ref_key: "root",
                ref: r,
                "blossom-carousel": "true"
            }, {
                default: Fe(() => [fs(i.$slots, "default")]),
                _: 3
            }, 512))
        }
    },
    FC = Tt(e => {
        e.vueApp.component("BlossomCarousel", LC)
    });

function NC(e) {
    try {
        (function(t, n, r, s, i, o, a) {
            n.getElementById("clarity-script") || (t[r] = t[r] || function() {
                (t[r].q = t[r].q || []).push(arguments)
            }, o = n.createElement(s), o.async = 1, o.src = "https://www.clarity.ms/tag/" + i + "?ref=npm", o.id = "clarity-script", a = n.getElementsByTagName(s)[0], a.parentNode.insertBefore(o, a))
        })(window, document, "clarity", "script", e);
        return
    } catch {
        return
    }
}
const BC = {
        init(e) {
            NC(e)
        },
        setTag(e, t) {
            window.clarity("set", e, t)
        },
        identify(e, t, n, r) {
            window.clarity("identify", e, t, n, r)
        },
        consent(e = !0) {
            window.clarity("consent", e)
        },
        upgrade(e) {
            window.clarity("upgrade", e)
        },
        event(e) {
            window.clarity("event", e)
        }
    },
    HC = Tt(() => {
        window.location.hostname === "wearecollins.com" && BC.init("o5sbvf8293")
    }),
    UC = Tt(() => {
        window.requestIdleCallback = window.requestIdleCallback || function(e) {
            const t = Date.now();
            return setTimeout(function() {
                e({
                    didTimeout: !1,
                    timeRemaining: function() {
                        return Math.max(0, 50 - (Date.now() - t))
                    }
                })
            }, 1)
        }, window.cancelIdleCallback = window.cancelIdleCallback || function(e) {
            clearTimeout(e)
        }
    });

function qC(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var mo = {
        exports: {}
    },
    WC = mo.exports,
    xd;

function KC() {
    return xd || (xd = 1, function(e, t) {
        (function(n, r) {
            e.exports = r()
        })(WC, function() {
            function n() {
                return n = Object.assign || function(A) {
                    for (var E = 1; E < arguments.length; E++) {
                        var R = arguments[E];
                        for (var O in R) Object.prototype.hasOwnProperty.call(R, O) && (A[O] = R[O])
                    }
                    return A
                }, n.apply(this, arguments)
            }

            function r(A, E) {
                if (A) {
                    if (typeof A == "string") return s(A, E);
                    var R = Object.prototype.toString.call(A).slice(8, -1);
                    if (R === "Object" && A.constructor && (R = A.constructor.name), R === "Map" || R === "Set") return Array.from(A);
                    if (R === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(R)) return s(A, E)
                }
            }

            function s(A, E) {
                (E == null || E > A.length) && (E = A.length);
                for (var R = 0, O = new Array(E); R < E; R++) O[R] = A[R];
                return O
            }

            function i(A, E) {
                var R = typeof Symbol < "u" && A[Symbol.iterator] || A["@@iterator"];
                if (R) return (R = R.call(A)).next.bind(R);
                if (Array.isArray(A) || (R = r(A)) || E) {
                    R && (A = R);
                    var O = 0;
                    return function() {
                        return O >= A.length ? {
                            done: !0
                        } : {
                            done: !1,
                            value: A[O++]
                        }
                    }
                }
                throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)
            }
            var o = "image-Tb9Ew8CXIwaY6R1kjMvI0uRR-2000x3000-jpg";

            function a(A) {
                var E = A.split("-"),
                    R = E[1],
                    O = E[2],
                    X = E[3];
                if (!R || !O || !X) throw new Error("Malformed asset _ref '" + A + `'. Expected an id like "` + o + '".');
                var $ = O.split("x"),
                    U = $[0],
                    B = $[1],
                    he = +U,
                    ke = +B,
                    Te = isFinite(he) && isFinite(ke);
                if (!Te) throw new Error("Malformed asset _ref '" + A + `'. Expected an id like "` + o + '".');
                return {
                    id: R,
                    width: he,
                    height: ke,
                    format: X
                }
            }
            var c = function(E) {
                    var R = E;
                    return R ? typeof R._ref == "string" : !1
                },
                l = function(E) {
                    var R = E;
                    return R ? typeof R._id == "string" : !1
                },
                u = function(E) {
                    var R = E;
                    return R && R.asset ? typeof R.asset.url == "string" : !1
                };

            function f(A) {
                if (!A) return null;
                var E;
                if (typeof A == "string" && d(A)) E = {
                    asset: {
                        _ref: h(A)
                    }
                };
                else if (typeof A == "string") E = {
                    asset: {
                        _ref: A
                    }
                };
                else if (c(A)) E = {
                    asset: A
                };
                else if (l(A)) E = {
                    asset: {
                        _ref: A._id || ""
                    }
                };
                else if (u(A)) E = {
                    asset: {
                        _ref: h(A.asset.url)
                    }
                };
                else if (typeof A.asset == "object") E = n({}, A);
                else return null;
                var R = A;
                return R.crop && (E.crop = R.crop), R.hotspot && (E.hotspot = R.hotspot), m(E)
            }

            function d(A) {
                return /^https?:\/\//.test("" + A)
            }

            function h(A) {
                var E = A.split("/").slice(-1);
                return ("image-" + E[0]).replace(/\.([a-z]+)$/, "-$1")
            }

            function m(A) {
                if (A.crop && A.hotspot) return A;
                var E = n({}, A);
                return E.crop || (E.crop = {
                    left: 0,
                    top: 0,
                    bottom: 0,
                    right: 0
                }), E.hotspot || (E.hotspot = {
                    x: .5,
                    y: .5,
                    height: 1,
                    width: 1
                }), E
            }
            var p = [
                ["width", "w"],
                ["height", "h"],
                ["format", "fm"],
                ["download", "dl"],
                ["blur", "blur"],
                ["sharpen", "sharp"],
                ["invert", "invert"],
                ["orientation", "or"],
                ["minHeight", "min-h"],
                ["maxHeight", "max-h"],
                ["minWidth", "min-w"],
                ["maxWidth", "max-w"],
                ["quality", "q"],
                ["fit", "fit"],
                ["crop", "crop"],
                ["saturation", "sat"],
                ["auto", "auto"],
                ["dpr", "dpr"],
                ["pad", "pad"],
                ["frame", "frame"]
            ];

            function _(A) {
                var E = n({}, A || {}),
                    R = E.source;
                delete E.source;
                var O = f(R);
                if (!O) throw new Error("Unable to resolve image URL from source (" + JSON.stringify(R) + ")");
                var X = O.asset._ref || O.asset._id || "",
                    $ = a(X),
                    U = Math.round(O.crop.left * $.width),
                    B = Math.round(O.crop.top * $.height),
                    he = {
                        left: U,
                        top: B,
                        width: Math.round($.width - O.crop.right * $.width - U),
                        height: Math.round($.height - O.crop.bottom * $.height - B)
                    },
                    ke = O.hotspot.height * $.height / 2,
                    Te = O.hotspot.width * $.width / 2,
                    $e = O.hotspot.x * $.width,
                    Qe = O.hotspot.y * $.height,
                    Ue = {
                        left: $e - Te,
                        top: Qe - ke,
                        right: $e + Te,
                        bottom: Qe + ke
                    };
                return E.rect || E.focalPoint || E.ignoreImageParams || E.crop || (E = n({}, E, w({
                    crop: he,
                    hotspot: Ue
                }, E))), y(n({}, E, {
                    asset: $
                }))
            }

            function y(A) {
                var E = (A.baseUrl || "https://cdn.sanity.io").replace(/\/+$/, ""),
                    R = A.vanityName ? "/" + A.vanityName : "",
                    O = A.asset.id + "-" + A.asset.width + "x" + A.asset.height + "." + A.asset.format + R,
                    X = E + "/images/" + A.projectId + "/" + A.dataset + "/" + O,
                    $ = [];
                if (A.rect) {
                    var U = A.rect,
                        B = U.left,
                        he = U.top,
                        ke = U.width,
                        Te = U.height,
                        $e = B !== 0 || he !== 0 || Te !== A.asset.height || ke !== A.asset.width;
                    $e && $.push("rect=" + B + "," + he + "," + ke + "," + Te)
                }
                A.bg && $.push("bg=" + A.bg), A.focalPoint && ($.push("fp-x=" + A.focalPoint.x), $.push("fp-y=" + A.focalPoint.y));
                var Qe = [A.flipHorizontal && "h", A.flipVertical && "v"].filter(Boolean).join("");
                return Qe && $.push("flip=" + Qe), p.forEach(function(Ue) {
                    var nt = Ue[0],
                        Ce = Ue[1];
                    typeof A[nt] < "u" ? $.push(Ce + "=" + encodeURIComponent(A[nt])) : typeof A[Ce] < "u" && $.push(Ce + "=" + encodeURIComponent(A[Ce]))
                }), $.length === 0 ? X : X + "?" + $.join("&")
            }

            function w(A, E) {
                var R, O = E.width,
                    X = E.height;
                if (!(O && X)) return {
                    width: O,
                    height: X,
                    rect: A.crop
                };
                var $ = A.crop,
                    U = A.hotspot,
                    B = O / X,
                    he = $.width / $.height;
                if (he > B) {
                    var ke = Math.round($.height),
                        Te = Math.round(ke * B),
                        $e = Math.max(0, Math.round($.top)),
                        Qe = Math.round((U.right - U.left) / 2 + U.left),
                        Ue = Math.max(0, Math.round(Qe - Te / 2));
                    Ue < $.left ? Ue = $.left : Ue + Te > $.left + $.width && (Ue = $.left + $.width - Te), R = {
                        left: Ue,
                        top: $e,
                        width: Te,
                        height: ke
                    }
                } else {
                    var nt = $.width,
                        Ce = Math.round(nt / B),
                        k = Math.max(0, Math.round($.left)),
                        z = Math.round((U.bottom - U.top) / 2 + U.top),
                        H = Math.max(0, Math.round(z - Ce / 2));
                    H < $.top ? H = $.top : H + Ce > $.top + $.height && (H = $.top + $.height - Ce), R = {
                        left: k,
                        top: H,
                        width: nt,
                        height: Ce
                    }
                }
                return {
                    width: O,
                    height: X,
                    rect: R
                }
            }
            var g = ["clip", "crop", "fill", "fillmax", "max", "scale", "min"],
                v = ["top", "bottom", "left", "right", "center", "focalpoint", "entropy"],
                b = ["format"];

            function C(A) {
                return A && "config" in A ? typeof A.config == "function" : !1
            }

            function P(A) {
                return A && "clientConfig" in A ? typeof A.clientConfig == "object" : !1
            }

            function j(A) {
                for (var E = p, R = i(E), O; !(O = R()).done;) {
                    var X = O.value,
                        $ = X[0],
                        U = X[1];
                    if (A === $ || A === U) return $
                }
                return A
            }

            function M(A) {
                if (C(A)) {
                    var E = A.config(),
                        R = E.apiHost,
                        O = E.projectId,
                        X = E.dataset,
                        $ = R || "https://api.sanity.io";
                    return new V(null, {
                        baseUrl: $.replace(/^https:\/\/api\./, "https://cdn."),
                        projectId: O,
                        dataset: X
                    })
                }
                if (P(A)) {
                    var U = A.clientConfig,
                        B = U.apiHost,
                        he = U.projectId,
                        ke = U.dataset,
                        Te = B || "https://api.sanity.io";
                    return new V(null, {
                        baseUrl: Te.replace(/^https:\/\/api\./, "https://cdn."),
                        projectId: he,
                        dataset: ke
                    })
                }
                return new V(null, A || {})
            }
            var V = function() {
                function A(R, O) {
                    this.options = void 0, this.options = R ? n({}, R.options || {}, O || {}) : n({}, O || {})
                }
                var E = A.prototype;
                return E.withOptions = function(O) {
                    var X = O.baseUrl || this.options.baseUrl,
                        $ = {
                            baseUrl: X
                        };
                    for (var U in O)
                        if (O.hasOwnProperty(U)) {
                            var B = j(U);
                            $[B] = O[U]
                        }
                    return new A(this, n({
                        baseUrl: X
                    }, $))
                }, E.image = function(O) {
                    return this.withOptions({
                        source: O
                    })
                }, E.dataset = function(O) {
                    return this.withOptions({
                        dataset: O
                    })
                }, E.projectId = function(O) {
                    return this.withOptions({
                        projectId: O
                    })
                }, E.bg = function(O) {
                    return this.withOptions({
                        bg: O
                    })
                }, E.dpr = function(O) {
                    return this.withOptions(O && O !== 1 ? {
                        dpr: O
                    } : {})
                }, E.width = function(O) {
                    return this.withOptions({
                        width: O
                    })
                }, E.height = function(O) {
                    return this.withOptions({
                        height: O
                    })
                }, E.focalPoint = function(O, X) {
                    return this.withOptions({
                        focalPoint: {
                            x: O,
                            y: X
                        }
                    })
                }, E.maxWidth = function(O) {
                    return this.withOptions({
                        maxWidth: O
                    })
                }, E.minWidth = function(O) {
                    return this.withOptions({
                        minWidth: O
                    })
                }, E.maxHeight = function(O) {
                    return this.withOptions({
                        maxHeight: O
                    })
                }, E.minHeight = function(O) {
                    return this.withOptions({
                        minHeight: O
                    })
                }, E.size = function(O, X) {
                    return this.withOptions({
                        width: O,
                        height: X
                    })
                }, E.blur = function(O) {
                    return this.withOptions({
                        blur: O
                    })
                }, E.sharpen = function(O) {
                    return this.withOptions({
                        sharpen: O
                    })
                }, E.rect = function(O, X, $, U) {
                    return this.withOptions({
                        rect: {
                            left: O,
                            top: X,
                            width: $,
                            height: U
                        }
                    })
                }, E.format = function(O) {
                    return this.withOptions({
                        format: O
                    })
                }, E.invert = function(O) {
                    return this.withOptions({
                        invert: O
                    })
                }, E.orientation = function(O) {
                    return this.withOptions({
                        orientation: O
                    })
                }, E.quality = function(O) {
                    return this.withOptions({
                        quality: O
                    })
                }, E.forceDownload = function(O) {
                    return this.withOptions({
                        download: O
                    })
                }, E.flipHorizontal = function() {
                    return this.withOptions({
                        flipHorizontal: !0
                    })
                }, E.flipVertical = function() {
                    return this.withOptions({
                        flipVertical: !0
                    })
                }, E.ignoreImageParams = function() {
                    return this.withOptions({
                        ignoreImageParams: !0
                    })
                }, E.fit = function(O) {
                    if (g.indexOf(O) === -1) throw new Error('Invalid fit mode "' + O + '"');
                    return this.withOptions({
                        fit: O
                    })
                }, E.crop = function(O) {
                    if (v.indexOf(O) === -1) throw new Error('Invalid crop mode "' + O + '"');
                    return this.withOptions({
                        crop: O
                    })
                }, E.saturation = function(O) {
                    return this.withOptions({
                        saturation: O
                    })
                }, E.auto = function(O) {
                    if (b.indexOf(O) === -1) throw new Error('Invalid auto mode "' + O + '"');
                    return this.withOptions({
                        auto: O
                    })
                }, E.pad = function(O) {
                    return this.withOptions({
                        pad: O
                    })
                }, E.vanityName = function(O) {
                    return this.withOptions({
                        vanityName: O
                    })
                }, E.frame = function(O) {
                    if (O !== 1) throw new Error('Invalid frame value "' + O + '"');
                    return this.withOptions({
                        frame: O
                    })
                }, E.url = function() {
                    return _(this.options)
                }, E.toString = function() {
                    return this.url()
                }, A
            }();
            return M
        })
    }(mo)), mo.exports
}
var zC = KC();
const GC = qC(zC),
    YC = Tt(() => {
        const e = Gt(),
            t = GC(e.client);

        function n(r) {
            return t.image(r)
        }
        return {
            provide: {
                urlFor: n
            }
        }
    }),
    JC = [a1, d1, gC, OC, IC, PC, MC, kC, jC, VC, FC, HC, UC, YC],
    XC = ["innerHTML"],
    QC = Dt({
        __name: "nuxt-icon",
        props: {
            name: {},
            filled: {
                type: Boolean,
                default: !1
            }
        },
        async setup(e) {
            let t, n;
            const r = e,
                s = de("");
            let i = !1;
            async function o() {
                try {
                    const c = await Object.assign({
                        "/assets/icons/arrow-forward.svg": () => ce(() =>
                            import ("./CLaQAm99.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/arrow-outward.svg": () => ce(() =>
                            import ("./jEgUwn9r.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/arrow/e.svg": () => ce(() =>
                            import ("./DOokVkpD.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/arrow/n.svg": () => ce(() =>
                            import ("./CG7pRnKI.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/arrow/ne.svg": () => ce(() =>
                            import ("./mXM3zUIS.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/arrow/nw.svg": () => ce(() =>
                            import ("./D5ThX9Fl.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/arrow/s.svg": () => ce(() =>
                            import ("./BGZvTYCP.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/arrow/se.svg": () => ce(() =>
                            import ("./DJ1cfzPe.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/arrow/sw.svg": () => ce(() =>
                            import ("./C0q6K_B2.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/arrow/w.svg": () => ce(() =>
                            import ("./BzL0D25o.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/check.svg": () => ce(() =>
                            import ("./DctRK64F.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/chevron-right.svg": () => ce(() =>
                            import ("./DNL8gTj1.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/copy.svg": () => ce(() =>
                            import ("./CNA3N-E0.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/cross.svg": () => ce(() =>
                            import ("./CJxOleiA.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/expand-content.svg": () => ce(() =>
                            import ("./CEpk-qBv.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/hamburger.svg": () => ce(() =>
                            import ("./URDOMKFJ.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/laurel.svg": () => ce(() =>
                            import ("./Cp_0EDi8.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/logo.svg": () => ce(() =>
                            import ("./BpRKFkaf.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/mail.svg": () => ce(() =>
                            import ("./D1DkLKdz.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/search.svg": () => ce(() =>
                            import ("./BMVfjXqA.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/shelf.svg": () => ce(() =>
                            import ("./BLVvvY4i.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/spines.svg": () => ce(() =>
                            import ("./i_VBPHXz.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/sword.svg": () => ce(() =>
                            import ("./C4X_NL_q.js"), [],
                            import.meta.url).then(l => l.default),
                        "/assets/icons/triangle.svg": () => ce(() =>
                            import ("./DhX-BcOT.js"), [],
                            import.meta.url).then(l => l.default)
                    })[`/assets/icons/${r.name}.svg`]();
                    c.includes("stroke") && (i = !0), s.value = c
                } catch {
                    console.error(`[nuxt-icons] Icon '${r.name}' doesn't exist in 'assets/icons'`)
                }
            }
            return [t, n] = Ts(() => o()), await t, n(), $i(o), (a, c) => (ne(), ye("span", {
                class: Cn(["nuxt-icon", {
                    "nuxt-icon--fill": !a.filled,
                    "nuxt-icon--stroke": K(i) && !a.filled
                }]),
                innerHTML: K(s)
            }, null, 10, XC))
        }
    }),
    Ui = Object.assign(QC, {
        __name: "NuxtIcon"
    }),
    ZC = Object.freeze(Object.defineProperty({
        __proto__: null,
        default: Ui
    }, Symbol.toStringTag, {
        value: "Module"
    }));

function ir(e) {
    return Ii() ? (sl(e), !0) : !1
}
const za = new WeakMap,
    eA = (...e) => {
        var t;
        const n = e[0],
            r = (t = St()) == null ? void 0 : t.proxy;
        if (r == null && !Es()) throw new Error("injectLocal must be called in setup");
        return r && za.has(r) && n in za.get(r) ? za.get(r)[n] : tt(...e)
    },
    jc = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
const Jg = e => e != null,
    tA = Object.prototype.toString,
    nA = e => tA.call(e) === "[object Object]",
    is = () => {};

function rA(e, t) {
    function n(...r) {
        return new Promise((s, i) => {
            Promise.resolve(e(() => t.apply(this, r), {
                fn: t,
                thisArg: this,
                args: r
            })).then(s).catch(i)
        })
    }
    return n
}

function sA(e, t = {}) {
    let n, r, s = is;
    const i = c => {
        clearTimeout(c), s(), s = is
    };
    let o;
    return c => {
        const l = Re(e),
            u = Re(t.maxWait);
        return n && i(n), l <= 0 || u !== void 0 && u <= 0 ? (r && (i(r), r = null), Promise.resolve(c())) : new Promise((f, d) => {
            s = t.rejectOnCancel ? d : f, o = c, u && !r && (r = setTimeout(() => {
                n && i(n), r = null, f(o())
            }, u)), n = setTimeout(() => {
                r && i(r), r = null, f(c())
            }, l)
        })
    }
}

function Cd(e) {
    return e.endsWith("rem") ? Number.parseFloat(e) * 16 : Number.parseFloat(e)
}

function iA(e) {
    return St()
}

function Qs(e) {
    return Array.isArray(e) ? e : [e]
}

function Xg(e, t = 200, n = {}) {
    return rA(sA(t, n), e)
}

function RM(e, t = 200, n = {}) {
    const r = de(e.value),
        s = Xg(() => {
            r.value = e.value
        }, t, n);
    return Xe(e, () => s()), r
}

function oA(e, t = !0, n) {
    iA() ? Rt(e, n) : t ? e() : In(e)
}

function aA(e, t = 1e3, n = {}) {
    const {
        immediate: r = !0,
        immediateCallback: s = !1
    } = n;
    let i = null;
    const o = de(!1);

    function a() {
        i && (clearInterval(i), i = null)
    }

    function c() {
        o.value = !1, a()
    }

    function l() {
        const u = Re(t);
        u <= 0 || (o.value = !0, s && e(), a(), o.value && (i = setInterval(e, u)))
    }
    if (r && jc && l(), Be(t) || typeof t == "function") {
        const u = Xe(t, () => {
            o.value && jc && l()
        });
        ir(u)
    }
    return ir(c), {
        isActive: o,
        pause: c,
        resume: l
    }
}

function cA(e, t, n) {
    return Xe(e, t, { ...n,
        immediate: !0
    })
}
const ln = jc ? window : void 0;

function nr(e) {
    var t;
    const n = Re(e);
    return (t = n == null ? void 0 : n.$el) != null ? t : n
}

function Vr(...e) {
    const t = [],
        n = () => {
            t.forEach(a => a()), t.length = 0
        },
        r = (a, c, l, u) => (a.addEventListener(c, l, u), () => a.removeEventListener(c, l, u)),
        s = le(() => {
            const a = Qs(Re(e[0])).filter(c => c != null);
            return a.every(c => typeof c != "string") ? a : void 0
        }),
        i = cA(() => {
            var a, c;
            return [(c = (a = s.value) == null ? void 0 : a.map(l => nr(l))) != null ? c : [ln].filter(l => l != null), Qs(Re(s.value ? e[1] : e[0])), Qs(K(s.value ? e[2] : e[1])), Re(s.value ? e[3] : e[2])]
        }, ([a, c, l, u]) => {
            if (n(), !(a != null && a.length) || !(c != null && c.length) || !(l != null && l.length)) return;
            const f = nA(u) ? { ...u
            } : u;
            t.push(...a.flatMap(d => c.flatMap(h => l.map(m => r(d, h, m, f)))))
        }, {
            flush: "post"
        }),
        o = () => {
            i(), n()
        };
    return ir(n), o
}

function lA() {
    const e = de(!1),
        t = St();
    return t && Rt(() => {
        e.value = !0
    }, t), e
}

function va(e) {
    const t = lA();
    return le(() => (t.value, !!e()))
}

function uA(e, t, n = {}) {
    const {
        window: r = ln,
        ...s
    } = n;
    let i;
    const o = va(() => r && "MutationObserver" in r),
        a = () => {
            i && (i.disconnect(), i = void 0)
        },
        c = le(() => {
            const d = Re(e),
                h = Qs(d).map(nr).filter(Jg);
            return new Set(h)
        }),
        l = Xe(() => c.value, d => {
            a(), o.value && d.size && (i = new MutationObserver(t), d.forEach(h => i.observe(h, s)))
        }, {
            immediate: !0,
            flush: "post"
        }),
        u = () => i == null ? void 0 : i.takeRecords(),
        f = () => {
            l(), a()
        };
    return ir(f), {
        isSupported: o,
        stop: f,
        takeRecords: u
    }
}

function fA(e, t, n = {}) {
    const {
        window: r = ln,
        document: s = r == null ? void 0 : r.document,
        flush: i = "sync"
    } = n;
    if (!r || !s) return is;
    let o;
    const a = u => {
            o == null || o(), o = u
        },
        c = $i(() => {
            const u = nr(e);
            if (u) {
                const {
                    stop: f
                } = uA(s, d => {
                    d.map(m => [...m.removedNodes]).flat().some(m => m === u || m.contains(u)) && t(d)
                }, {
                    window: r,
                    childList: !0,
                    subtree: !0
                });
                a(f)
            }
        }, {
            flush: i
        }),
        l = () => {
            c(), a()
        };
    return ir(l), l
}

function dA(e) {
    return typeof e == "function" ? e : typeof e == "string" ? t => t.key === e : Array.isArray(e) ? t => e.includes(t.key) : () => !0
}

function hA(...e) {
    let t, n, r = {};
    e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
    const {
        target: s = ln,
        eventName: i = "keydown",
        passive: o = !1,
        dedupe: a = !1
    } = r, c = dA(t);
    return Vr(s, i, u => {
        u.repeat && Re(a) || c(u) && n(u)
    }, o)
}

function pA(e = {}) {
    var t;
    const {
        window: n = ln,
        deep: r = !0,
        triggerOnRemoval: s = !1
    } = e, i = (t = e.document) != null ? t : n == null ? void 0 : n.document, o = () => {
        var l;
        let u = i == null ? void 0 : i.activeElement;
        if (r)
            for (; u != null && u.shadowRoot;) u = (l = u == null ? void 0 : u.shadowRoot) == null ? void 0 : l.activeElement;
        return u
    }, a = de(), c = () => {
        a.value = o()
    };
    if (n) {
        const l = {
            capture: !0,
            passive: !0
        };
        Vr(n, "blur", u => {
            u.relatedTarget === null && c()
        }, l), Vr(n, "focus", c, l)
    }
    return s && fA(a, c, {
        document: i
    }), c(), a
}

function mA(e, t = {}) {
    const {
        immediate: n = !0,
        fpsLimit: r = void 0,
        window: s = ln
    } = t, i = de(!1), o = le(() => r ? 1e3 / Re(r) : null);
    let a = 0,
        c = null;

    function l(d) {
        if (!i.value || !s) return;
        a || (a = d);
        const h = d - a;
        if (o.value && h < o.value) {
            c = s.requestAnimationFrame(l);
            return
        }
        a = d, e({
            delta: h,
            timestamp: d
        }), c = s.requestAnimationFrame(l)
    }

    function u() {
        !i.value && s && (i.value = !0, a = 0, c = s.requestAnimationFrame(l))
    }

    function f() {
        i.value = !1, c != null && s && (s.cancelAnimationFrame(c), c = null)
    }
    return n && u(), ir(f), {
        isActive: ll(i),
        pause: f,
        resume: u
    }
}
const gA = Symbol("vueuse-ssr-width");

function yA() {
    const e = Es() ? eA(gA, null) : null;
    return typeof e == "number" ? e : void 0
}

function vA(e, t = {}) {
    const {
        window: n = ln,
        ssrWidth: r = yA()
    } = t, s = va(() => n && "matchMedia" in n && typeof n.matchMedia == "function"), i = de(typeof r == "number"), o = Ut(), a = de(!1), c = l => {
        a.value = l.matches
    };
    return $i(() => {
        if (i.value) {
            i.value = !s.value;
            const l = Re(e).split(",");
            a.value = l.some(u => {
                const f = u.includes("not all"),
                    d = u.match(/\(\s*min-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/),
                    h = u.match(/\(\s*max-width:\s*(-?\d+(?:\.\d*)?[a-z]+\s*)\)/);
                let m = !!(d || h);
                return d && m && (m = r >= Cd(d[1])), h && m && (m = r <= Cd(h[1])), f ? !m : m
            });
            return
        }
        s.value && (o.value = n.matchMedia(Re(e)), a.value = o.value.matches)
    }), Vr(o, "change", c, {
        passive: !0
    }), le(() => a.value)
}

function OM(e, t, n = {}) {
    const {
        window: r = ln,
        ...s
    } = n;
    let i;
    const o = va(() => r && "ResizeObserver" in r),
        a = () => {
            i && (i.disconnect(), i = void 0)
        },
        c = le(() => {
            const f = Re(e);
            return Array.isArray(f) ? f.map(d => nr(d)) : [nr(f)]
        }),
        l = Xe(c, f => {
            if (a(), o.value && r) {
                i = new ResizeObserver(t);
                for (const d of f) d && i.observe(d, s)
            }
        }, {
            immediate: !0,
            flush: "post"
        }),
        u = () => {
            a(), l()
        };
    return ir(u), {
        isSupported: o,
        stop: u
    }
}

function _A(e, t, n = {}) {
    const {
        root: r,
        rootMargin: s = "0px",
        threshold: i = 0,
        window: o = ln,
        immediate: a = !0
    } = n, c = va(() => o && "IntersectionObserver" in o), l = le(() => {
        const m = Re(e);
        return Qs(m).map(nr).filter(Jg)
    });
    let u = is;
    const f = de(a),
        d = c.value ? Xe(() => [l.value, nr(r), f.value], ([m, p]) => {
            if (u(), !f.value || !m.length) return;
            const _ = new IntersectionObserver(t, {
                root: nr(p),
                rootMargin: s,
                threshold: i
            });
            m.forEach(y => y && _.observe(y)), u = () => {
                _.disconnect(), u = is
            }
        }, {
            immediate: a,
            flush: "post"
        }) : is,
        h = () => {
            u(), d(), f.value = !1
        };
    return ir(h), {
        isSupported: c,
        isActive: f,
        pause() {
            u(), f.value = !1
        },
        resume() {
            f.value = !0
        },
        stop: h
    }
}

function IM(e = {}) {
    const {
        controls: t = !1,
        interval: n = "requestAnimationFrame"
    } = e, r = de(new Date), s = () => r.value = new Date, i = n === "requestAnimationFrame" ? mA(s, {
        immediate: !0
    }) : aA(s, n, {
        immediate: !0
    });
    return t ? {
        now: r,
        ...i
    } : r
}

function PM(e = {}) {
    const {
        window: t = ln,
        initialWidth: n = Number.POSITIVE_INFINITY,
        initialHeight: r = Number.POSITIVE_INFINITY,
        listenOrientation: s = !0,
        includeScrollbar: i = !0,
        type: o = "inner"
    } = e, a = de(n), c = de(r), l = () => {
        if (t)
            if (o === "outer") a.value = t.outerWidth, c.value = t.outerHeight;
            else if (o === "visual" && t.visualViewport) {
            const {
                width: f,
                height: d,
                scale: h
            } = t.visualViewport;
            a.value = Math.round(f * h), c.value = Math.round(d * h)
        } else i ? (a.value = t.innerWidth, c.value = t.innerHeight) : (a.value = t.document.documentElement.clientWidth, c.value = t.document.documentElement.clientHeight)
    };
    l(), oA(l);
    const u = {
        passive: !0
    };
    if (Vr("resize", l, u), t && o === "visual" && t.visualViewport && Vr(t.visualViewport, "resize", l, u), s) {
        const f = vA("(orientation: portrait)");
        Xe(f, () => l())
    }
    return {
        width: a,
        height: c
    }
}

function cr() {
    return {
        asset: `{
    crop,
    hotspot,
    _type,
    ...asset->{
      _ref,
      _id,
      _type,
      altText,
      url,
      ...metadata {
        lqip,
        ...dimensions {
          width,
          height,
          aspectRatio
        }
      }
    }
  }`,
        mux: `asset->{
    _id,
    _type,
    playbackId,
    assetId,
    filename,
    metadata,
    ...data {
      aspect_ratio,
      "hasAudio": count(tracks[type == "audio"]) > 0
    }
  }`
    }
}
const bA = (e, t = "#ffffff") => {
    const n = i => [0, 0, 0].map((o, a) => parseInt(i.replace("#", "").substr(a * 2, 2), 16)),
        r = i => {
            const [o, a, c] = i.map(l => (l / 255) ** 2.218);
            return o * .2126 + a * .7152 + c * .0722
        },
        s = [e, t].map(n).map(r);
    return (Math.max(...s) + .05) / (Math.min(...s) + .05) / 21
};

function wA() {
    const {
        asset: e
    } = cr(), t = [{
        index: 2,
        value: 2 / 3
    }, {
        index: 0,
        value: 3 / 4
    }, {
        index: 1,
        value: 4 / 5
    }], n = ["lg", "sm", "xl", "xs", "md"], r = on `*[ _type == "caseStudies"][0]{
    _id,
    title,
    subtitle,
    "programs": *[_type == "program"]{
      title,
    }, 
    "caseStudies": *[ _type == "case-study" && display != true && (defined(coverImage) || defined(coverVideoMux))]{ 
        title,
        excerpt,
        caption,
        slug,
        _createdAt,
        comingsoon,
        clientLogo,
        color,
        textColor,
        spineSize,
        orderRank,
        ...meta{
          programs[]->{title},
        },
        coverImage${e},
        coverVideoMux{
          ...asset->{
            _id,
            _type,
            playbackId,
            assetId,
            filename,
            metadata,
            ...data {
              aspect_ratio
            }
          }
        },
      }|order(orderRank)
    }`, s = Gt(), {
        status: i,
        data: o,
        execute: a
    } = jt("caseStudies", () => s.fetch(r), {
        immediate: !1,
        getCachedData: (l, u) => {
            const {
                data: f
            } = jn(l);
            return u.isHydrating ? u.payload.data[l] : f.value || u.static.data[l]
        },
        transform: l => {
            const u = !!(l != null && l.data);
            return u && (l = l.data), l.caseStudies = l.caseStudies.map((f, d) => {
                var _;
                const h = (_ = f.color) != null && _.hex ? f.color : {
                        hex: "#C8BBA5"
                    },
                    m = f.textColor === "black" ? "#000" : f.textColor === "white" ? "#fff" : bA(h.hex) < .1 ? "#000" : "#fff";
                return { ...f,
                    index: d,
                    aspectRatio: t[d % t.length].value,
                    spineHeight: f.spineSize || n[d % n.length],
                    spineWidth: {
                        sm: d === 0 ? 100 : Math.random() * 20 + 80,
                        lg: d === 0 ? 100 : Math.random() * (20 + d % 2 * 10) + (70 + d % 2 * 10)
                    },
                    color: h,
                    contrastColor: m
                }
            }), l.queryPlaceholders = [...l.programs, ...l.caseStudies].map(f => f.title), u ? {
                data: l
            } : l
        }
    });
    async function c() {
        i.value === "idle" && await a()
    }
    return {
        data: o,
        fetchCaseStudiesPage: c
    }
}

function SA() {
    const {
        asset: e
    } = cr(), t = on `*[ _type == "arts-culture"][0]{ 
    _id,
    title,
    subtitle,
    aside{
      label,
      body
    },
    body,
    coverImage${e},
    "latestStories": *[_type == "story" && defined(contentType)] | order(_createdAt desc) [0..3] {
      _id,
      _type,
      title,
      coverImage${e},
      contentType,
      slug,
      contentType == "case-study" => {
        ...caseStudy->{
          _id,
          slug,
        }
      }
    },
    "coverImages": *[_type == "story" && defined(contentType) && references(^._id)]{
      _id,
    },
    "tags": *[_type == "story-cat"]{
      _id,
      title,
      description,
      layout,
      orderRank,
      "stories": *[_type == "story" && defined(contentType) && references(^._id)]{
        _id,
        title,
        excerpt,
        orderRank,
        coverImage${e},
        contentType,
        slug,
        tag,
        cardLayout,
        contentType == "case-study" => {
          ...caseStudy->{
            _id,
            slug,
          }
        }
      }|order(orderRank)
    }|order(orderRank)
  }`, n = Gt(), {
        status: r,
        data: s,
        execute: i
    } = jt("arts-culture", () => n.fetch(t), {
        immediate: !1,
        getCachedData: (a, c) => {
            const {
                data: l
            } = jn(a);
            return c.isHydrating ? c.payload.data[a] : l.value || c.static.data[a]
        },
        transform: a => {
            const c = !!(a != null && a.data);
            c && (a = a.data);
            const l = { ...a,
                tags: a.tags.filter(u => u.stories.length > 0)
            };
            return c ? {
                data: l
            } : l
        }
    });
    async function o() {
        r.value === "idle" && await i()
    }
    return {
        data: s,
        fetchArtsCulturePage: o
    }
}

function TA() {
    const {
        asset: e
    } = cr(), t = [{
        index: 2,
        value: 2 / 3
    }, {
        index: 0,
        value: 3 / 4
    }, {
        index: 1,
        value: 4 / 5
    }], n = on `*[ _type == "home"][0]{ 
      _id,
      title,
      awards,
      cta,
      reelPreview{
        ...asset->{
          _id,
          _type,
          playbackId,
          assetId,
          filename,
          metadata,
          ...data {
            aspect_ratio
          }
        }
      },
      reelPreviewMobile{
        ...asset->{
          _id,
          _type,
          playbackId,
          assetId,
          filename,
          metadata,
          ...data {
            aspect_ratio
          }
        }
      },
      reel{
        ...asset->{
          _id,
          _type,
          playbackId,
          assetId,
          filename,
          metadata,
          ...data {
            aspect_ratio
          }
        }
      },
      "programs": *[_type == "programs"][0]{
        _id,
        title,
        subtitle,
      },
      featuredPrograms[]->{
        _id,
        title,
        excerpt,
        slug
      },
      "caseStudies": *[_type == "caseStudies"][0]{
        _id,
        title,
        subtitle,
        "caseStudies": *[_type == "case-study" && display != true && comingsoon != true && (defined(coverImage) || defined(coverVideoMux))]{
          _id,
          title,
          slug,
          coverImage${e},
          coverVideoMux{
            ...asset->{
              _id,
              _type,
              playbackId,
              assetId,
              filename,
              metadata,
              ...data {
                aspect_ratio
              }
            }
          },
          orderRank,
        }|order(orderRank)[0...9]
      },
      "artsCulture": *[_type == "arts-culture"][0]{
        _id,
        title,
        subtitle,
        "stories": *[_type == "story" && defined(contentType)]{
          contentType == "article" => {
            _id,
            _type,
            title,
            slug,
            contentType,
            coverImage${e},
            _createdAt
          },
          contentType == "case-study" => {
            _id,
            _type,
            title,
            contentType,
            coverImage${e},
            _createdAt,
            ...caseStudy->{
              slug,
            }
          }
        }|order(_createdAt desc)[0...4]
      }
    }`, r = Gt(), {
        status: s,
        data: i,
        execute: o
    } = jt("homepage", () => r.fetch(n), {
        immediate: !1,
        getCachedData: (c, l) => {
            const {
                data: u
            } = jn(c);
            return l.isHydrating ? l.payload.data[c] : u.value || l.static.data[c]
        },
        transform: c => {
            const l = !!(c != null && c.data);
            l && (c = c.data);
            const u = { ...c,
                caseStudies: { ...c.caseStudies,
                    caseStudies: c.caseStudies.caseStudies.map((f, d) => ({ ...f,
                        index: d,
                        aspectRatio: t[d % t.length].value
                    }))
                }
            };
            return l ? {
                data: u
            } : u
        }
    });
    async function a() {
        s.value === "idle" && await o()
    }
    return {
        data: i,
        fetchIndexPage: a
    }
}

function EA() {
    const {
        asset: e
    } = cr(), t = on `*[ _type == "programs"][0]{
    _id,
    title,
    subtitle,
    cta,
    outcomes,
    capabilities,
    "programs": *[_type == "program"]{
      _id,
      title,
      slug,
      excerpt,
      metric,
      orderRank,
    }|order(orderRank),
    "assets": heroImages[]${e}
  }`, n = Gt(), {
        status: r,
        data: s,
        execute: i
    } = jt("programs", () => n.fetch(t), {
        immediate: !1,
        getCachedData: (a, c) => {
            const {
                data: l
            } = jn(a);
            return c.isHydrating ? c.payload.data[a] : l.value || c.static.data[a]
        }
    });
    async function o() {
        r.value === "idle" && await i()
    }
    return {
        data: s,
        fetchProgramsPage: o
    }
}

function xA() {
    const {
        asset: e
    } = cr(), t = on `*[ _type == "program" && slug.current == $slug][0] { 
    _id,
    title,
    slug,
    excerpt,
    description,
    cta,
    usedFor,
    tag->{
      _ref,
      title,
      description,
    },
    featuresTitle,
    featuresSubtitle,
    features,
    impactTitle,
    impactSubtitle,
    impact[]{
      metric,
      metricType,
      arrow,
      title,
      description,
    },
    challengesTitle,
    challengesSubtitle,
    challenges,
    caseStudies[]{
      ...coalesce(reference, @)->{
        _ref,
        title,
        slug,
        clientLogoMark${e},
      },
      "coverImage": coalesce(image, @->coverImage)${e},
    },
    "logos": *[_type == "case-study" && !(_id in coalesce(^.caseStudies, [])[]._ref) && !(_id in coalesce(^.caseStudies, [])[].reference._ref) && display != true && references(^._id) && defined(clientLogoMark)][0...3]{
      title,
      slug,
      clientLogoMark${e}
    }|order(orderRank),
    "programs": *[_type == "program" && _id != ^._id]{
      _id,
      title,
      slug,
      excerpt,
      "assets": *[_type == "case-study" && references(^._id) && defined(coverImage)][0...2] {
        coverImage${e}
      },
    }
  }`, n = Gt(), r = de(null), s = de("idle");
    async function i(o) {
        if (s.value !== "idle") return;
        const a = `program-${o}`,
            {
                data: c
            } = jn(a);
        if (c.value) {
            r.value = c.value;
            return
        }
        const {
            status: l,
            data: u
        } = await jt(a, () => n.fetch(t, {
            slug: o
        }), {
            immediate: !0,
            transform: f => {
                const d = !!(f != null && f.data);
                d && (f = f.data);
                const h = { ...f,
                    caseStudies: [...f.caseStudies || [], ...f.caseStudiesFiller || []]
                };
                return d ? {
                    data: h
                } : h
            }
        });
        r.value = u.value, s.value = l.value
    }
    return {
        data: r,
        fetchProgram: i
    }
}

function CA() {
    const {
        asset: e,
        mux: t
    } = cr(), n = on `*[ _type == "case-study" && slug.current == $slug][0]{
    title,
    slug,
    _id,
    excerpt,
    caption,
    coverImage,
    coverVideoMux{
      ...asset->{
        _id,
        _type,
        playbackId,
        assetId,
        filename,
        metadata,
        ...data {
          aspect_ratio
        }
      }
    },
    meta{
      industry,
      companySize,
      programs[]->{title, slug},
    },
    media[]{
      _type == "image" => ${e},
      _type == "video" => ${t},
      _type == "player" => asset->{
        _id,
        _type,
        playbackId,
        assetId,
        filename,
        metadata,
        "controls": true,
        ...data {
          aspect_ratio,
        }
      }
    },
    body,
    credits[]{
      label,
      name
    },
    complicationsTitle,
    complicationsSubtitle,
    "complications": complicationsNew[]{
      _key,
      title,
      media[]{
        _type == "image" => ${e},
        _type == "mux.video" => ${t}
      },
      description
    },
    impactTitle,
    impactSubtitle,
    impact[]{
      metric,
      metricType,
      arrow,
      title,
      description,
    },
    pressTitle,
    pressSubtitle,
    press[]{
      description,
      link,
      ...press->{
        image${e},
        title,
      }
    },
    "relatedCaseStudies": *[
      _type == "case-study" && 
      _id != ^._id && 
      display != true &&
      comingsoon != true &&
      defined(coverImage) && 
      count((meta.programs[]->_id)[@ in ^.meta.programs[]->_id]) > 0
    ] {
      title,
      slug,
      excerpt,
      coverImage${e},
      "sharedPrograms": meta.programs[]-> {
        _id,
        title,
        slug
      }[_id in ^.^.meta.programs[]->_id],
      "programCount": count((meta.programs[]->_id)[@ in ^.^.meta.programs[]->_id])
    } | order(programCount desc)
  }`, r = Gt(), s = de(null), i = de("idle");
    async function o(a) {
        if (i.value !== "idle") return;
        const c = `caseStudy-${a}`,
            {
                data: l
            } = jn(c);
        if (l.value) {
            s.value = l.value;
            return
        }
        const {
            data: u,
            status: f
        } = await jt(c, () => r.fetch(n, {
            slug: a
        }), {
            immediate: !0,
            transform: d => {
                var p, _;
                const h = !!(d != null && d.data);
                h && (d = d.data);
                const m = { ...d,
                    media: (p = d.media) == null ? void 0 : p.map(y => {
                        let w = y.width,
                            g = y.height;
                        if ((y == null ? void 0 : y._type) === "mux.videoAsset" && y.aspect_ratio) {
                            const [v, b] = y.aspect_ratio.split(":");
                            w = Number(v), g = Number(b)
                        }
                        return { ...y,
                            width: w,
                            height: g
                        }
                    }),
                    credits: (_ = d.credits) == null ? void 0 : _.map(y => {
                        var w;
                        return { ...y,
                            name: Array.isArray(y == null ? void 0 : y.name) ? y == null ? void 0 : y.name : (w = y == null ? void 0 : y.name) == null ? void 0 : w.split(/,\s*/)
                        }
                    })
                };
                return h ? {
                    data: m
                } : m
            }
        });
        s.value = u.value, i.value = f.value
    }
    return {
        data: s,
        fetchCaseStudy: o
    }
}

function AA() {
    const {
        asset: e,
        mux: t
    } = cr(), n = on `*[ _type == "story" && slug.current == $slug][0] { 
    _id,
    title,
    slug,
    tag->{title},
    coverImage${e},
    body[] {
      ...,
      _type == "image" => {
        ...,
        asset-> {
          _id,
          _type,
          ...metadata {
            lqip,
            ...dimensions {
              width,
              height,
              aspectRatio
            }
          }
        }
      },
      _type == "video" => {
        ...,
        ${t}
      },
      _type == "player" => {
        ...,
        asset->{
          _id,
          _type,
          playbackId,
          assetId,
          filename,
          metadata,
          "controls": true,
          ...data {
            aspect_ratio,
          }
        }
      },
      _type == "mux.video" => {
        ...,
        ${t}
      },
      _type == "carousel" => {
        media[]{
          ...,
          asset-> {
            _id,
            _type,
            ...metadata {
              lqip,
              ...dimensions {
                width,
                height,
                aspectRatio
              }
            }
          }
        }
      }
    }
  }`, r = Gt(), s = de(null), i = de("idle");
    async function o(a) {
        if (i.value !== "idle") return;
        const c = `story-${a}`,
            {
                data: l
            } = jn(c);
        if (l.value) {
            s.value = l.value;
            return
        }
        const {
            status: u,
            data: f
        } = await jt(c, () => r.fetch(n, {
            slug: a
        }), {
            immediate: !0
        });
        s.value = f.value, i.value = u.value
    }
    return {
        data: s,
        fetchStory: o
    }
}
const _a = {
        __name: "MyNuxtLink",
        props: {
            to: {
                type: [String, Object, null],
                required: !0
            },
            prefetch: {
                type: Boolean,
                default: !0
            }
        },
        setup(e) {
            const t = e,
                n = de(null),
                {
                    stop: r
                } = _A(n, ([m]) => {
                    m.isIntersecting && h()
                }),
                s = de(!1),
                i = at(),
                {
                    fetchCaseStudiesPage: o
                } = wA(),
                {
                    fetchArtsCulturePage: a
                } = SA(),
                {
                    fetchIndexPage: c
                } = TA(),
                {
                    fetchProgramsPage: l
                } = EA(),
                {
                    fetchProgram: u
                } = xA(),
                {
                    fetchCaseStudy: f
                } = CA(),
                {
                    fetchStory: d
                } = AA(),
                h = async () => {
                    if (!(!t.prefetch || s.value)) try {
                        Fo(async () => {
                            var y;
                            if (s.value) return;
                            await ((y = i.prefetch) == null ? void 0 : y.call(i, t.to));
                            const m = i.resolve(t.to);
                            s.value = !0;
                            const p = m.name,
                                _ = m.params;
                            if (p != null && p.includes("case-studies-slug")) {
                                const {
                                    slug: w
                                } = _;
                                await f(w)
                            } else if (p != null && p.includes("programs-slug")) {
                                const {
                                    slug: w
                                } = _;
                                await u(w)
                            } else if (p != null && p.includes("story-slug")) {
                                const {
                                    slug: w
                                } = _;
                                await d(w)
                            } else p != null && p.includes("arts-culture") ? await a() : p != null && p.includes("index") ? await c() : p != null && p.includes("programs") ? await l() : p != null && p.includes("case-studies") && await o();
                            r()
                        })
                    } catch (m) {
                        console.error("Failed to prefetch data:", m)
                    }
                };
            return (m, p) => {
                const _ = zl;
                return ne(), Ke(_, Oo({
                    ref_key: "root",
                    ref: n
                }, m.$attrs, {
                    to: e.to,
                    onMouseenter: h,
                    onTouchstart: h,
                    onFocus: h
                }), {
                    default: Fe(() => [fs(m.$slots, "default")]),
                    _: 3
                }, 16, ["to"])
            }
        }
    },
    RA = ["status"],
    OA = {
        class: "p cta"
    },
    IA = {
        class: "p email"
    },
    PA = {
        class: "p success"
    },
    MA = Dt({
        __name: "Email",
        props: {
            to: {
                type: String,
                default: null
            },
            success: {
                type: String,
                default: "Copied"
            }
        },
        setup(e) {
            const t = e,
                n = de("idle");
            async function r() {
                t.to && (await navigator.clipboard.writeText(t.to), n.value = "success", setTimeout(() => {
                    n.value = "idle"
                }, 2e3))
            }
            return (s, i) => {
                const o = Ui;
                return ne(), ye("button", {
                    class: "button",
                    status: K(n),
                    onClick: r
                }, [re("span", OA, [re("span", null, [re("span", null, [fs(s.$slots, "default", {}, void 0, !0)])])]), re("span", IA, [re("span", null, [re("span", null, Je(e.to), 1)])]), re("span", PA, [re("span", null, [re("span", null, [re("span", null, Je(e.success), 1), i[0] || (i[0] = ot()), ae(o, {
                    name: "copy"
                })])])])], 8, RA)
            }
        }
    }),
    un = (e, t) => {
        const n = e.__vccOpts || e;
        for (const [r, s] of t) n[r] = s;
        return n
    },
    Qg = Object.assign(un(MA, [
        ["__scopeId", "data-v-f0aa5c8e"]
    ]), {
        __name: "ButtonEmail"
    }),
    kA = {},
    $A = {
        class: "arrow arrow--expand",
        viewBox: "0 0 14 14",
        fill: "none"
    };

function DA(e, t) {
    return ne(), ye("svg", $A, t[0] || (t[0] = [re("path", {
        d: "M8 1H13V6",
        "stroke-width": "2"
    }, null, -1), re("path", {
        d: "M1 8V13H6",
        "stroke-width": "2"
    }, null, -1)]))
}
const jA = Object.assign(un(kA, [
        ["render", DA]
    ]), {
        __name: "ArrowExpand"
    }),
    VA = Dt({
        __name: "index",
        props: {
            to: {
                type: [String, Object],
                default: null
            },
            icon: {
                type: String,
                default: null
            },
            variant: {
                type: String,
                default: "default"
            }
        },
        setup(e) {
            return (t, n) => {
                const r = jA,
                    s = _a;
                return e.to ? (ne(), Ke(s, {
                    key: 0,
                    to: e.to,
                    class: Cn(["button", `button--${e.variant}`])
                }, {
                    default: Fe(() => [fs(t.$slots, "default", {}, void 0, !0), e.icon === "expand" ? (ne(), Ke(r, {
                        key: 0
                    })) : rr("", !0)]),
                    _: 3
                }, 8, ["to", "class"])) : (ne(), ye("button", {
                    key: 1,
                    class: Cn(["button", `button--${e.variant}`])
                }, [fs(t.$slots, "default", {}, void 0, !0), e.icon === "expand" ? (ne(), Ke(r, {
                    key: 0
                })) : rr("", !0)], 2))
            }
        }
    }),
    Gl = Object.assign(un(VA, [
        ["__scopeId", "data-v-e12a4fed"]
    ]), {
        __name: "Button"
    });
async function LA(e, t) {
    return await FA(t).catch(r => (console.error("Failed to get image meta for " + t, r + ""), {
        width: 0,
        height: 0,
        ratio: 0
    }))
}
async function FA(e) {
    if (typeof Image > "u") throw new TypeError("Image not supported");
    return new Promise((t, n) => {
        const r = new Image;
        r.onload = () => {
            const s = {
                width: r.width,
                height: r.height,
                ratio: r.width / r.height
            };
            t(s)
        }, r.onerror = s => n(s), r.src = e
    })
}

function Ad(e) {
    return t => t ? e[t] || t : e.missingValue
}

function NA({
    formatter: e,
    keyMap: t,
    joinWith: n = "/",
    valueMap: r
} = {}) {
    e || (e = (i, o) => `${i}=${o}`), t && typeof t != "function" && (t = Ad(t));
    const s = r || {};
    return Object.keys(s).forEach(i => {
        typeof s[i] != "function" && (s[i] = Ad(s[i]))
    }), (i = {}) => Object.entries(i).filter(([a, c]) => typeof c < "u").map(([a, c]) => {
        const l = s[a];
        return typeof l == "function" && (c = l(i[a])), a = typeof t == "function" ? t(a) : a, e(a, c)
    }).join(n)
}

function nn(e = "") {
    if (typeof e == "number") return e;
    if (typeof e == "string" && e.replace("px", "").match(/^\d+$/g)) return Number.parseInt(e, 10)
}

function BA(e = "") {
    if (e === void 0 || !e.length) return [];
    const t = new Set;
    for (const n of e.split(" ")) {
        const r = Number.parseInt(n.replace("x", ""));
        r && t.add(r)
    }
    return Array.from(t)
}

function HA(e) {
    if (e.length === 0) throw new Error("`densities` must not be empty, configure to `1` to render regular size only (DPR 1.0)")
}

function UA(e) {
    const t = {};
    if (typeof e == "string")
        for (const n of e.split(/[\s,]+/).filter(r => r)) {
            const r = n.split(":");
            r.length !== 2 ? t["1px"] = r[0].trim() : t[r[0].trim()] = r[1].trim()
        } else Object.assign(t, e);
    return t
}

function qA(e) {
    const t = {
            options: e
        },
        n = (s, i = {}) => Zg(t, s, i),
        r = (s, i = {}, o = {}) => n(s, { ...o,
            modifiers: ji(i, o.modifiers || {})
        }).url;
    for (const s in e.presets) r[s] = (i, o, a) => r(i, o, { ...e.presets[s],
        ...a
    });
    return r.options = e, r.getImage = n, r.getMeta = (s, i) => WA(t, s, i), r.getSizes = (s, i) => GA(t, s, i), t.$img = r, r
}
async function WA(e, t, n) {
    const r = Zg(e, t, { ...n
    });
    return typeof r.getMeta == "function" ? await r.getMeta() : await LA(e, r.url)
}

function Zg(e, t, n) {
    var l, u;
    if (t && typeof t != "string") throw new TypeError(`input must be a string (received ${typeof t}: ${JSON.stringify(t)})`);
    if (!t || t.startsWith("data:")) return {
        url: t
    };
    const {
        provider: r,
        defaults: s
    } = KA(e, n.provider || e.options.provider), i = zA(e, n.preset);
    if (t = Wt(t) ? t : gb(t), !r.supportsAlias) {
        for (const f in e.options.alias)
            if (t.startsWith(f)) {
                const d = e.options.alias[f];
                d && (t = Di(d, t.slice(f.length)))
            }
    }
    if (r.validateDomains && Wt(t)) {
        const f = Sl(t).host;
        if (!e.options.domains.find(d => d === f)) return {
            url: t
        }
    }
    const o = ji(n, i, s);
    o.modifiers = { ...o.modifiers
    };
    const a = o.modifiers.format;
    (l = o.modifiers) != null && l.width && (o.modifiers.width = nn(o.modifiers.width)), (u = o.modifiers) != null && u.height && (o.modifiers.height = nn(o.modifiers.height));
    const c = r.getImage(t, o, e);
    return c.format = c.format || a || "", c
}

function KA(e, t) {
    const n = e.options.providers[t];
    if (!n) throw new Error("Unknown provider: " + t);
    return n
}

function zA(e, t) {
    if (!t) return {};
    if (!e.options.presets[t]) throw new Error("Unknown preset: " + t);
    return e.options.presets[t]
}

function GA(e, t, n) {
    var m, p, _, y, w;
    const r = nn((m = n.modifiers) == null ? void 0 : m.width),
        s = nn((p = n.modifiers) == null ? void 0 : p.height),
        i = UA(n.sizes),
        o = (_ = n.densities) != null && _.trim() ? BA(n.densities.trim()) : e.options.densities;
    HA(o);
    const a = r && s ? s / r : 0,
        c = [],
        l = [];
    if (Object.keys(i).length >= 1) {
        for (const g in i) {
            const v = Rd(g, String(i[g]), s, a, e);
            if (v !== void 0) {
                c.push({
                    size: v.size,
                    screenMaxWidth: v.screenMaxWidth,
                    media: `(max-width: ${v.screenMaxWidth}px)`
                });
                for (const b of o) l.push({
                    width: v._cWidth * b,
                    src: Od(e, t, n, v, b)
                })
            }
        }
        YA(c)
    } else
        for (const g of o) {
            const v = Object.keys(i)[0];
            let b = v ? Rd(v, String(i[v]), s, a, e) : void 0;
            b === void 0 && (b = {
                size: "",
                screenMaxWidth: 0,
                _cWidth: (y = n.modifiers) == null ? void 0 : y.width,
                _cHeight: (w = n.modifiers) == null ? void 0 : w.height
            }), l.push({
                width: g,
                src: Od(e, t, n, b, g)
            })
        }
    JA(l);
    const u = l[l.length - 1],
        f = c.length ? c.map(g => `${g.media?g.media+" ":""}${g.size}`).join(", ") : void 0,
        d = f ? "w" : "x",
        h = l.map(g => `${g.src} ${g.width}${d}`).join(", ");
    return {
        sizes: f,
        srcset: h,
        src: u == null ? void 0 : u.src
    }
}

function Rd(e, t, n, r, s) {
    const i = s.options.screens && s.options.screens[e] || Number.parseInt(e),
        o = t.endsWith("vw");
    if (!o && /^\d+$/.test(t) && (t = t + "px"), !o && !t.endsWith("px")) return;
    let a = Number.parseInt(t);
    if (!i || !a) return;
    o && (a = Math.round(a / 100 * i));
    const c = r ? Math.round(a * r) : n;
    return {
        size: t,
        screenMaxWidth: i,
        _cWidth: a,
        _cHeight: c
    }
}

function Od(e, t, n, r, s) {
    return e.$img(t, { ...n.modifiers,
        width: r._cWidth ? r._cWidth * s : void 0,
        height: r._cHeight ? r._cHeight * s : void 0
    }, n)
}

function YA(e) {
    var n;
    e.sort((r, s) => r.screenMaxWidth - s.screenMaxWidth);
    let t = null;
    for (let r = e.length - 1; r >= 0; r--) {
        const s = e[r];
        s.media === t && e.splice(r, 1), t = s.media
    }
    for (let r = 0; r < e.length; r++) e[r].media = ((n = e[r + 1]) == null ? void 0 : n.media) || ""
}

function JA(e) {
    e.sort((n, r) => n.width - r.width);
    let t = null;
    for (let n = e.length - 1; n >= 0; n--) {
        const r = e[n];
        r.width === t && e.splice(n, 1), t = r.width
    }
}
const XA = "https://cdn.sanity.io/images",
    QA = NA({
        keyMap: {
            format: "fm",
            height: "h",
            quality: "q",
            width: "w",
            background: "bg",
            download: "dl",
            dpr: "dpr",
            sharpen: "sharp",
            orientation: "or",
            "min-height": "min-h",
            "max-height": "max-h",
            "min-width": "min-w",
            "max-width": "max-w",
            minHeight: "min-h",
            maxHeight: "max-h",
            minWidth: "min-w",
            maxWidth: "max-w",
            saturation: "sat"
        },
        valueMap: {
            format: {
                jpeg: "jpg"
            },
            fit: {
                cover: "crop",
                contain: "fill",
                fill: "scale",
                inside: "min",
                outside: "max"
            }
        },
        joinWith: "&",
        formatter: (e, t) => String(t) === "true" ? e : `${e}=${t}`
    }),
    ZA = e => {
        const t = e.match(/-(?<width>\d*)x(?<height>\d*)-(?<format>.*)$/);
        if (!t || !t.groups) return {
            width: void 0,
            height: void 0,
            format: void 0
        };
        const n = Number(t.groups.width),
            r = Number(t.groups.height);
        return {
            width: n,
            height: r,
            format: t.groups.format
        }
    },
    eR = (e, {
        modifiers: t = {},
        projectId: n,
        dataset: r = "production"
    } = {}) => {
        const {
            height: s,
            width: i
        } = ZA(e);
        if (t.crop && typeof t.crop != "string" && i && s) {
            const u = t.crop.left * i,
                f = t.crop.top * s,
                d = i - t.crop.right * i,
                h = s - t.crop.bottom * s;
            t.rect = [u, f, d - u, h - f].map(m => m.toFixed(0)).join(","), delete t.crop
        }
        t.hotspot && typeof t.hotspot != "string" && (t["fp-x"] = t.hotspot.x, t["fp-y"] = t.hotspot.y, delete t.hotspot), (!t.format || t.format === "auto") && (t.format === "auto" && delete t.format, t.auto = "format"), t.fit === "contain" && !t.bg && (t.bg = "ffffff");
        const o = QA(t),
            a = e.split("-").slice(1),
            c = a.pop(),
            l = a.join("-") + "." + c + (o ? "?" + o : "");
        return {
            url: Di(XA, n, r, l)
        }
    },
    tR = Object.freeze(Object.defineProperty({
        __proto__: null,
        getImage: eR
    }, Symbol.toStringTag, {
        value: "Module"
    })),
    ey = {
        screens: {
            xs: 320,
            sm: 640,
            md: 768,
            lg: 1024,
            xl: 1280,
            xxl: 1536,
            "2xl": 1536
        },
        presets: {},
        provider: "sanity",
        domains: [],
        alias: {},
        densities: [1, 2, 1, 2],
        format: ["auto", "webp"]
    };
ey.providers = {
    sanity: {
        provider: tR,
        defaults: {
            projectId: "fmzd4n68",
            dataset: "production"
        }
    }
};
const ty = () => {
    const e = xs(),
        t = xe();
    return t.$img || t._img || (t._img = qA({ ...ey,
        nuxt: {
            baseURL: e.app.baseURL
        },
        runtimeConfig: e
    }))
};

function nR(e) {
    var t;
    (t = performance == null ? void 0 : performance.mark) == null || t.call(performance, "mark_feature_usage", {
        detail: {
            feature: e
        }
    })
}
const rR = {
        src: {
            type: String,
            required: !1
        },
        format: {
            type: String,
            required: !1
        },
        quality: {
            type: [Number, String],
            required: !1
        },
        background: {
            type: String,
            required: !1
        },
        fit: {
            type: String,
            required: !1
        },
        modifiers: {
            type: Object,
            required: !1
        },
        preset: {
            type: String,
            required: !1
        },
        provider: {
            type: String,
            required: !1
        },
        sizes: {
            type: [Object, String],
            required: !1
        },
        densities: {
            type: String,
            required: !1
        },
        preload: {
            type: [Boolean, Object],
            required: !1
        },
        width: {
            type: [String, Number],
            required: !1
        },
        height: {
            type: [String, Number],
            required: !1
        },
        alt: {
            type: String,
            required: !1
        },
        referrerpolicy: {
            type: String,
            required: !1
        },
        usemap: {
            type: String,
            required: !1
        },
        longdesc: {
            type: String,
            required: !1
        },
        ismap: {
            type: Boolean,
            required: !1
        },
        loading: {
            type: String,
            required: !1,
            validator: e => ["lazy", "eager"].includes(e)
        },
        crossorigin: {
            type: [Boolean, String],
            required: !1,
            validator: e => ["anonymous", "use-credentials", "", !0, !1].includes(e)
        },
        decoding: {
            type: String,
            required: !1,
            validator: e => ["async", "auto", "sync"].includes(e)
        },
        nonce: {
            type: [String],
            required: !1
        }
    },
    sR = e => {
        const t = le(() => ({
                provider: e.provider,
                preset: e.preset
            })),
            n = le(() => ({
                width: nn(e.width),
                height: nn(e.height),
                alt: e.alt,
                referrerpolicy: e.referrerpolicy,
                usemap: e.usemap,
                longdesc: e.longdesc,
                ismap: e.ismap,
                crossorigin: e.crossorigin === !0 ? "anonymous" : e.crossorigin || void 0,
                loading: e.loading,
                decoding: e.decoding,
                nonce: e.nonce
            })),
            r = ty(),
            s = le(() => ({ ...e.modifiers,
                width: nn(e.width),
                height: nn(e.height),
                format: e.format,
                quality: e.quality || r.options.quality,
                background: e.background,
                fit: e.fit
            }));
        return {
            options: t,
            attrs: n,
            modifiers: s
        }
    },
    iR = { ...rR,
        placeholder: {
            type: [Boolean, String, Number, Array],
            required: !1
        },
        placeholderClass: {
            type: String,
            required: !1
        },
        custom: {
            type: Boolean,
            required: !1
        }
    },
    oR = ["src"],
    aR = Dt({
        __name: "NuxtImg",
        props: iR,
        emits: ["load", "error"],
        setup(e, {
            emit: t
        }) {
            const n = e,
                r = E0(),
                s = t,
                i = !1,
                o = ty(),
                a = sR(n),
                c = de(!1),
                l = de(),
                u = le(() => o.getSizes(n.src, { ...a.options.value,
                    sizes: n.sizes,
                    densities: n.densities,
                    modifiers: { ...a.modifiers.value,
                        width: nn(n.width),
                        height: nn(n.height)
                    }
                })),
                f = le(() => {
                    const y = { ...a.attrs.value,
                        "data-nuxt-img": ""
                    };
                    return (!n.placeholder || c.value) && (y.sizes = u.value.sizes, y.srcset = u.value.srcset), y
                }),
                d = le(() => {
                    let y = n.placeholder;
                    if (y === "" && (y = !0), !y || c.value) return !1;
                    if (typeof y == "string") return y;
                    const w = Array.isArray(y) ? y : typeof y == "number" ? [y, y] : [10, 10];
                    return o(n.src, { ...a.modifiers.value,
                        width: w[0],
                        height: w[1],
                        quality: w[2] || 50,
                        blur: w[3] || 3
                    }, a.options.value)
                }),
                h = le(() => n.sizes ? u.value.src : o(n.src, a.modifiers.value, a.options.value)),
                m = le(() => d.value ? d.value : h.value),
                _ = xe().isHydrating;
            return Rt(() => {
                if (d.value || n.custom) {
                    const y = new Image;
                    h.value && (y.src = h.value), n.sizes && (y.sizes = u.value.sizes || "", y.srcset = u.value.srcset), y.onload = w => {
                        c.value = !0, s("load", w)
                    }, y.onerror = w => {
                        s("error", w)
                    }, nR("nuxt-image");
                    return
                }
                l.value && (l.value.complete && _ && (l.value.getAttribute("data-error") ? s("error", new Event("error")) : s("load", new Event("load"))), l.value.onload = y => {
                    s("load", y)
                }, l.value.onerror = y => {
                    s("error", y)
                })
            }), (y, w) => y.custom ? fs(y.$slots, "default", wv(Oo({
                key: 1
            }, { ...K(i) ? {
                    onerror: "this.setAttribute('data-error', 1)"
                } : {},
                imgAttrs: { ...f.value,
                    ...K(r)
                },
                isLoaded: c.value,
                src: m.value
            }))) : (ne(), ye("img", Oo({
                key: 0,
                ref_key: "imgEl",
                ref: l,
                class: n.placeholder && !c.value ? n.placeholderClass : void 0
            }, { ...K(i) ? {
                    onerror: "this.setAttribute('data-error', 1)"
                } : {},
                ...f.value,
                ...K(r)
            }, {
                src: m.value
            }), null, 16, oR))
        }
    }),
    cR = Object.assign(aR, {
        __name: "NuxtImg"
    }),
    lR = {},
    uR = {
        class: "arrow arrow--forward",
        viewBox: "0 0 20 18",
        fill: "none"
    };

function fR(e, t) {
    return ne(), ye("svg", uR, t[0] || (t[0] = [re("path", {
        d: "M0 9H18",
        "stroke-width": "2"
    }, null, -1), re("path", {
        d: "M10 1L18 9L10 17",
        "stroke-width": "2"
    }, null, -1)]))
}
const dR = Object.assign(un(lR, [
        ["render", fR]
    ]), {
        __name: "ArrowForward"
    }),
    hR = {
        class: "input-group"
    },
    pR = {
        class: "input-field"
    },
    mR = ["disabled"],
    gR = ["disabled"],
    yR = {
        key: 0,
        class: "error-message"
    },
    vR = {
        __name: "Newsletter",
        async setup(e) {
            let t, n;
            const r = de(""),
                {
                    error: s,
                    status: i,
                    execute: o
                } = ([t, n] = Ts(() => vC("/.netlify/functions/subscribe-newsletter", {
                    method: "POST",
                    body: {
                        email: r
                    },
                    immediate: !1,
                    watch: !1
                }, "$Z7Y53d7tpI")), t = await t, n(), t),
                a = de(null);
            return Xe(i, c => {
                c === "success" ? r.value = "" : c === "error" && a.value.addEventListener("input", () => i.value = "", {
                    once: !0
                })
            }), (c, l) => {
                const u = Ui;
                return ne(), ye("form", {
                    class: Cn(["newsletter", {
                        success: K(i) === "success",
                        error: K(i) === "error"
                    }]),
                    onSubmit: l[1] || (l[1] = oi((...f) => K(o) && K(o)(...f), ["prevent"]))
                }, [l[2] || (l[2] = re("label", {
                    for: "email"
                }, "Keep up to date", -1)), re("div", hR, [re("div", pR, [ae(u, {
                    name: K(i) === "success" ? "check" : "mail"
                }, null, 8, ["name"]), i0(re("input", {
                    id: "email",
                    ref_key: "input",
                    ref: a,
                    "onUpdate:modelValue": l[0] || (l[0] = f => Be(r) ? r.value = f : null),
                    type: "email",
                    placeholder: "Your email",
                    disabled: K(i) === "success",
                    required: ""
                }, null, 8, mR), [
                    [V_, K(r)]
                ])]), re("button", {
                    type: "submit",
                    disabled: K(i) === "pending",
                    "aria-label": "subscribe to newsletter"
                }, [ae(u, {
                    name: (K(i) === "pending", "arrow-forward")
                }, null, 8, ["name"])], 8, gR)]), K(i) === "error" ? (ne(), ye("p", yR, Je(K(s).data.message), 1)) : rr("", !0)], 34)
            }
        }
    },
    ny = un(vR, [
        ["__scopeId", "data-v-cb145843"]
    ]);

function ry() {
    const {
        asset: e
    } = cr(), t = on `*[ _type == "site-settings"][0]{
    socials[]{
      _id,
      label,
      url
    },
    links[]{
      _id,
      label,
      url
    },
    cta,
    "latest": *[(_type == "case-study" || _type == "story") && defined(coverImage)][0...3]{
      _id,
      title,
      excerpt,
      slug,
      coverImage${e},
      _key,
      _type,
      _createdAt,
      contentType == "article" => {
        _id,
        title,
        slug,
        contentType,
        coverImage${e},
        _createdAt
      },
      contentType == "case-study" => {
        _id,
        title,
        contentType,
        coverImage${e},
        _createdAt,
        ...caseStudy->{
          slug,
        }
      }
    } | order(_createdAt desc),
  }`, n = Gt(), {
        status: r,
        data: s,
        execute: i
    } = jt("footer", () => n.fetch(t), {
        immediate: !1,
        getCachedData: (a, c) => {
            const {
                data: l
            } = jn(a);
            return c.isHydrating ? c.payload.data[a] : l.value || c.static.data[a]
        }
    });
    async function o() {
        r.value === "idle" && await i()
    }
    return {
        data: s,
        fetchFooterData: o
    }
}
const _R = {
        class: "menu",
        theme: "dark"
    },
    bR = {
        class: "header"
    },
    wR = ["aria-label", "aria-expanded", "aria-controls"],
    SR = ["state"],
    TR = {
        class: "grid"
    },
    ER = {
        class: "nav"
    },
    xR = {
        class: "links"
    },
    CR = ["href"],
    AR = {
        class: "news"
    },
    RR = {
        class: "links mobile-only"
    },
    OR = ["href"],
    IR = {
        class: "socials"
    },
    PR = {
        __name: "AppMenu",
        async setup(e, {
            expose: t
        }) {
            let n, r;
            t({
                close: l
            });
            const {
                data: s,
                fetchFooterData: i
            } = ry();
            [n, r] = Ts(() => i()), await n, r();
            const o = bs("menuOpen", () => !1),
                a = de(!1);
            let c;
            Xe(a, f => {
                c = c || (document == null ? void 0 : document.querySelector(":root")), f ? c.style.setProperty("--color-html", "#2F2E2E") : c.style.setProperty("--color-html", "")
            }), Rt(() => {
                a.value = !0
            });

            function l() {
                a.value = !1, In(() => {
                    o.value = !1
                })
            }
            async function u(f) {
                const d = f.target.getAttribute("href");
                if (d && d.includes("@")) {
                    const h = d.replace("mailto:", "");
                    await navigator.clipboard.writeText(h), f.target.classList.add("copied"), setTimeout(() => {
                        f.target.classList.remove("copied")
                    }, 2e3)
                } else d && (d.startsWith("/") ? (l(), Cl(d)) : window.open(d, "_blank", "noopener,noreferrer"))
            }
            return (f, d) => {
                const h = Ui,
                    m = _a,
                    p = Qg,
                    _ = Gl,
                    y = cR,
                    w = dR,
                    g = ny,
                    v = zl;
                return ne(), ye("div", _R, [re("nav", bR, [ae(m, {
                    class: "logo",
                    to: "/",
                    "aria-label": "go to homepage",
                    onClick: l
                }, {
                    default: Fe(() => [ae(h, {
                        name: "logo"
                    })]),
                    _: 1
                }), re("button", {
                    class: "menu-btn",
                    "aria-label": K(o) ? "close menu" : "open menu",
                    "aria-expanded": K(o),
                    "aria-controls": K(o) ? "menu" : null,
                    onClick: l
                }, [(ne(), ye("svg", {
                    viewBox: "0 0 21 16",
                    state: K(a) ? "cross" : "burger"
                }, d[0] || (d[0] = [re("rect", {
                    y: "3",
                    width: "21",
                    height: "2"
                }, null, -1), re("rect", {
                    y: "11",
                    width: "21",
                    height: "2"
                }, null, -1)]), 8, SR))], 8, wR)]), re("div", TR, [re("div", ER, [re("nav", null, [ae(m, {
                    to: "/case-studies",
                    onClick: l
                }, {
                    default: Fe(() => d[1] || (d[1] = [ot("Case Studies")])),
                    _: 1,
                    __: [1]
                }), ae(m, {
                    to: "/programs",
                    onClick: l
                }, {
                    default: Fe(() => d[2] || (d[2] = [ot("Programs")])),
                    _: 1,
                    __: [2]
                }), ae(m, {
                    to: "/arts-culture",
                    onClick: l
                }, {
                    default: Fe(() => d[3] || (d[3] = [ot("Arts & Culture")])),
                    _: 1,
                    __: [3]
                })]), re("div", xR, [K(s).cta ? (ne(), ye(Me, {
                    key: 0
                }, [K(s).cta.ctaType === "copy action" ? (ne(), Ke(p, {
                    key: 0,
                    class: "head__btn",
                    to: K(s).cta.copy,
                    success: K(s).cta.success
                }, {
                    default: Fe(() => [ot(Je(K(s).cta.label), 1)]),
                    _: 1
                }, 8, ["to", "success"])) : K(s).cta.ctaType === "direct link" ? (ne(), Ke(_, {
                    key: 1,
                    to: K(s).cta.link
                }, {
                    default: Fe(() => [ot(Je(K(s).cta.label), 1)]),
                    _: 1
                }, 8, ["to"])) : rr("", !0)], 64)) : rr("", !0), (ne(!0), ye(Me, null, vr(K(s).links, b => (ne(), ye("button", {
                    key: b.url,
                    class: "linkBtn desktop-only",
                    href: b.url,
                    onClick: oi(u, ["prevent"])
                }, Je(b.label), 9, CR))), 128))])]), re("div", AR, [(ne(!0), ye(Me, null, vr(K(s).latest, b => (ne(), ye("div", {
                    key: b._key,
                    class: "card"
                }, [ae(y, {
                    class: "img",
                    src: b.coverImage._id,
                    placeholder: b.coverImage.lqip,
                    alt: b.coverImage.altText,
                    loading: "lazy",
                    sizes: "120px",
                    width: "120",
                    height: "120",
                    fit: "crop",
                    modifiers: {
                        crop: b.coverImage.crop || "center",
                        hotspot: b.coverImage.hotspot || null
                    }
                }, null, 8, ["src", "placeholder", "alt", "modifiers"]), re("div", null, [re("small", null, [re("span", null, Je(b._type === "story" ? "Story" : "Case Study"), 1), ae(w)]), ae(m, {
                    to: {
                        name: b._type === "story" && b.contentType === "article" ? `${(f._.provides[Vi]||f.$route).matched[0].name}-story-slug` : "case-studies-slug",
                        params: {
                            slug: b.slug.current
                        }
                    },
                    onClick: C => b._type === "story" ? null : l()
                }, {
                    default: Fe(() => [re("h3", null, Je(b.excerpt || b.title), 1)]),
                    _: 2
                }, 1032, ["to", "onClick"])])]))), 128))]), ae(g, {
                    class: "newsletter"
                }), re("div", RR, [(ne(!0), ye(Me, null, vr(K(s).links, b => (ne(), ye("button", {
                    key: b.url,
                    class: "linkBtn mobile-only",
                    href: b.url,
                    onClick: oi(u, ["prevent"])
                }, Je(b.label), 9, OR))), 128))]), re("div", IR, [(ne(!0), ye(Me, null, vr(K(s).socials, b => (ne(), Ke(v, {
                    key: b.url,
                    to: b.url,
                    target: "_blank"
                }, {
                    default: Fe(() => [ot(Je(b.label), 1)]),
                    _: 2
                }, 1032, ["to"]))), 128))])])])
            }
        }
    },
    MR = un(PR, [
        ["__scopeId", "data-v-e7d511e2"]
    ]),
    kR = /^[^-]+.*-.*[^-]+$/,
    $R = /^[^_]+.*_.*[^_]+$/;

function DR(e, t = {}) {
    const n = de([]),
        r = () => {
            n.value.splice(0, n.value.length)
        },
        s = Xg(r, t.chainDelay ? ? 800),
        i = pA(),
        o = l => {
            if (!l.key) return;
            const u = /^[a-z]{1}$/i.test(l.key);
            let f;
            if (n.value.push(l.key), n.value.length >= 2) {
                f = n.value.slice(-2).join("-");
                for (const d of c.value.filter(h => h.chained))
                    if (d.key === f) {
                        d.enabled && (l.preventDefault(), d.handler(l)), r();
                        return
                    }
            }
            for (const d of c.value.filter(h => !h.chained))
                if (l.key.toLowerCase() === d.key && l.metaKey === d.metaKey && l.ctrlKey === d.ctrlKey && !(u && l.shiftKey !== d.shiftKey)) {
                    d.enabled && (l.preventDefault(), d.handler()), r();
                    return
                }
            s()
        },
        a = le(() => {
            var d, h, m;
            const l = (d = i.value) == null ? void 0 : d.tagName,
                u = (h = i.value) == null ? void 0 : h.contentEditable;
            return l === "INPUT" || l === "TEXTAREA" || u === "true" || u === "plaintext-only" ? ((m = i.value) == null ? void 0 : m.name) || !0 : !1
        }),
        c = le(() => Object.entries(Re(e)).map(([l, u]) => {
            var m, p;
            if (!u) return null;
            let f;
            l.includes("-") && l !== "-" && !((m = l.match(kR)) != null && m.length) && console.trace(`[Shortcut] Invalid key: "${l}"`), l.includes("_") && l !== "_" && !((p = l.match($R)) != null && p.length) && console.trace(`[Shortcut] Invalid key: "${l}"`);
            const d = l.includes("-") && l !== "-";
            if (d) f = {
                key: l.toLowerCase(),
                metaKey: !1,
                ctrlKey: !1,
                shiftKey: !1,
                altKey: !1
            };
            else {
                const _ = l.toLowerCase().split("_").map(y => y);
                f = {
                    key: _.filter(y => !["meta", "command", "ctrl", "shift", "alt", "option"].includes(y)).join("_"),
                    metaKey: _.includes("meta") || _.includes("command"),
                    ctrlKey: _.includes("ctrl"),
                    shiftKey: _.includes("shift"),
                    altKey: _.includes("alt") || _.includes("option")
                }
            }
            if (f.chained = d, typeof u == "function" ? f.handler = u : typeof u == "object" && (f = { ...f,
                    handler: u.handler
                }), !f.handler) return console.trace("[Shortcut] Invalid value"), null;
            let h = !0;
            return u.usingInput ? typeof u.usingInput == "string" && (h = a.value === u.usingInput) : h = !a.value, f.enabled = h, f
        }).filter(Boolean));
    return Vr("keydown", o)
}

function jR(e, t) {
    e.indexOf(t) === -1 && e.push(t)
}

function sy(e, t) {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1)
}
const Lr = (e, t, n) => n > t ? t : n < e ? e : n;
let Yl = () => {};
const kn = {},
    iy = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);

function VR(e) {
    return typeof e == "object" && e !== null
}
const oy = e => /^0[^.\s]+$/u.test(e);

function Jl(e) {
    let t;
    return () => (t === void 0 && (t = e()), t)
}
const As = e => e,
    LR = (e, t) => n => t(e(n)),
    Xl = (...e) => e.reduce(LR),
    Ql = (e, t, n) => {
        const r = t - e;
        return r === 0 ? 1 : (n - e) / r
    };
class ay {
    constructor() {
        this.subscriptions = []
    }
    add(t) {
        return jR(this.subscriptions, t), () => sy(this.subscriptions, t)
    }
    notify(t, n, r) {
        const s = this.subscriptions.length;
        if (s)
            if (s === 1) this.subscriptions[0](t, n, r);
            else
                for (let i = 0; i < s; i++) {
                    const o = this.subscriptions[i];
                    o && o(t, n, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const rn = e => e * 1e3,
    xn = e => e / 1e3;

function cy(e, t) {
    return t ? e * (1e3 / t) : 0
}
const FR = (e, t, n) => {
        const r = t - e;
        return ((n - e) % r + r) % r + e
    },
    ly = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
    NR = 1e-7,
    BR = 12;

function HR(e, t, n, r, s) {
    let i, o, a = 0;
    do o = t + (n - t) / 2, i = ly(o, r, s) - e, i > 0 ? n = o : t = o; while (Math.abs(i) > NR && ++a < BR);
    return o
}

function qi(e, t, n, r) {
    if (e === t && n === r) return As;
    const s = i => HR(i, 0, 1, e, n);
    return i => i === 0 || i === 1 ? i : ly(s(i), t, r)
}
const uy = e => t => t <= .5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2,
    fy = e => t => 1 - e(1 - t),
    dy = qi(.33, 1.53, .69, .99),
    Zl = fy(dy),
    hy = uy(Zl),
    py = e => (e *= 2) < 1 ? .5 * Zl(e) : .5 * (2 - Math.pow(2, -10 * (e - 1))),
    eu = e => 1 - Math.sin(Math.acos(e)),
    UR = fy(eu),
    my = uy(eu),
    qR = qi(.42, 0, 1, 1),
    WR = qi(0, 0, .58, 1),
    gy = qi(.42, 0, .58, 1),
    yy = e => Array.isArray(e) && typeof e[0] != "number";

function vy(e, t) {
    return yy(e) ? e[FR(0, e.length, t)] : e
}
const _y = e => Array.isArray(e) && typeof e[0] == "number",
    KR = {
        linear: As,
        easeIn: qR,
        easeInOut: gy,
        easeOut: WR,
        circIn: eu,
        circInOut: my,
        circOut: UR,
        backIn: Zl,
        backInOut: hy,
        backOut: dy,
        anticipate: py
    },
    zR = e => typeof e == "string",
    Id = e => {
        if (_y(e)) {
            Yl(e.length === 4);
            const [t, n, r, s] = e;
            return qi(t, n, r, s)
        } else if (zR(e)) return KR[e];
        return e
    },
    ao = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];

function GR(e, t) {
    let n = new Set,
        r = new Set,
        s = !1,
        i = !1;
    const o = new WeakSet;
    let a = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    };

    function c(u) {
        o.has(u) && (l.schedule(u), e()), u(a)
    }
    const l = {
        schedule: (u, f = !1, d = !1) => {
            const m = d && s ? n : r;
            return f && o.add(u), m.has(u) || m.add(u), u
        },
        cancel: u => {
            r.delete(u), o.delete(u)
        },
        process: u => {
            if (a = u, s) {
                i = !0;
                return
            }
            s = !0, [n, r] = [r, n], n.forEach(c), n.clear(), s = !1, i && (i = !1, l.process(u))
        }
    };
    return l
}
const YR = 40;

function by(e, t) {
    let n = !1,
        r = !0;
    const s = {
            delta: 0,
            timestamp: 0,
            isProcessing: !1
        },
        i = () => n = !0,
        o = ao.reduce((g, v) => (g[v] = GR(i), g), {}),
        {
            setup: a,
            read: c,
            resolveKeyframes: l,
            preUpdate: u,
            update: f,
            preRender: d,
            render: h,
            postRender: m
        } = o,
        p = () => {
            const g = kn.useManualTiming ? s.timestamp : performance.now();
            n = !1, kn.useManualTiming || (s.delta = r ? 1e3 / 60 : Math.max(Math.min(g - s.timestamp, YR), 1)), s.timestamp = g, s.isProcessing = !0, a.process(s), c.process(s), l.process(s), u.process(s), f.process(s), d.process(s), h.process(s), m.process(s), s.isProcessing = !1, n && t && (r = !1, e(p))
        },
        _ = () => {
            n = !0, r = !0, s.isProcessing || e(p)
        };
    return {
        schedule: ao.reduce((g, v) => {
            const b = o[v];
            return g[v] = (C, P = !1, j = !1) => (n || _(), b.schedule(C, P, j)), g
        }, {}),
        cancel: g => {
            for (let v = 0; v < ao.length; v++) o[ao[v]].cancel(g)
        },
        state: s,
        steps: o
    }
}
const {
    schedule: $n,
    cancel: Vc,
    state: Ko
} = by(typeof requestAnimationFrame < "u" ? requestAnimationFrame : As, !0);
let go;

function JR() {
    go = void 0
}
const kt = {
        now: () => (go === void 0 && kt.set(Ko.isProcessing || kn.useManualTiming ? Ko.timestamp : performance.now()), go),
        set: e => {
            go = e, queueMicrotask(JR)
        }
    },
    wy = e => t => typeof t == "string" && t.startsWith(e),
    Sy = wy("--"),
    XR = wy("var(--"),
    tu = e => XR(e) ? QR.test(e.split("/*")[0].trim()) : !1,
    QR = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
    Rs = {
        test: e => typeof e == "number",
        parse: parseFloat,
        transform: e => e
    },
    fi = { ...Rs,
        transform: e => Lr(0, 1, e)
    },
    co = { ...Rs,
        default: 1
    },
    Zs = e => Math.round(e * 1e5) / 1e5,
    nu = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;

function ZR(e) {
    return e == null
}
const eO = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
    ru = (e, t) => n => !!(typeof n == "string" && eO.test(n) && n.startsWith(e) || t && !ZR(n) && Object.prototype.hasOwnProperty.call(n, t)),
    Ty = (e, t, n) => r => {
        if (typeof r != "string") return r;
        const [s, i, o, a] = r.match(nu);
        return {
            [e]: parseFloat(s),
            [t]: parseFloat(i),
            [n]: parseFloat(o),
            alpha: a !== void 0 ? parseFloat(a) : 1
        }
    },
    tO = e => Lr(0, 255, e),
    Ga = { ...Rs,
        transform: e => Math.round(tO(e))
    },
    _r = {
        test: ru("rgb", "red"),
        parse: Ty("red", "green", "blue"),
        transform: ({
            red: e,
            green: t,
            blue: n,
            alpha: r = 1
        }) => "rgba(" + Ga.transform(e) + ", " + Ga.transform(t) + ", " + Ga.transform(n) + ", " + Zs(fi.transform(r)) + ")"
    };

function nO(e) {
    let t = "",
        n = "",
        r = "",
        s = "";
    return e.length > 5 ? (t = e.substring(1, 3), n = e.substring(3, 5), r = e.substring(5, 7), s = e.substring(7, 9)) : (t = e.substring(1, 2), n = e.substring(2, 3), r = e.substring(3, 4), s = e.substring(4, 5), t += t, n += n, r += r, s += s), {
        red: parseInt(t, 16),
        green: parseInt(n, 16),
        blue: parseInt(r, 16),
        alpha: s ? parseInt(s, 16) / 255 : 1
    }
}
const Lc = {
        test: ru("#"),
        parse: nO,
        transform: _r.transform
    },
    Wi = e => ({
        test: t => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
        parse: parseFloat,
        transform: t => `${t}${e}`
    }),
    Nn = Wi("deg"),
    os = Wi("%"),
    ie = Wi("px"),
    rO = Wi("vh"),
    sO = Wi("vw"),
    Pd = { ...os,
        parse: e => os.parse(e) / 100,
        transform: e => os.transform(e * 100)
    },
    Gr = {
        test: ru("hsl", "hue"),
        parse: Ty("hue", "saturation", "lightness"),
        transform: ({
            hue: e,
            saturation: t,
            lightness: n,
            alpha: r = 1
        }) => "hsla(" + Math.round(e) + ", " + os.transform(Zs(t)) + ", " + os.transform(Zs(n)) + ", " + Zs(fi.transform(r)) + ")"
    },
    qe = {
        test: e => _r.test(e) || Lc.test(e) || Gr.test(e),
        parse: e => _r.test(e) ? _r.parse(e) : Gr.test(e) ? Gr.parse(e) : Lc.parse(e),
        transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? _r.transform(e) : Gr.transform(e),
        getAnimatableNone: e => {
            const t = qe.parse(e);
            return t.alpha = 0, qe.transform(t)
        }
    },
    iO = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;

function oO(e) {
    var t, n;
    return isNaN(e) && typeof e == "string" && (((t = e.match(nu)) == null ? void 0 : t.length) || 0) + (((n = e.match(iO)) == null ? void 0 : n.length) || 0) > 0
}
const Ey = "number",
    xy = "color",
    aO = "var",
    cO = "var(",
    Md = "${}",
    lO = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

function di(e) {
    const t = e.toString(),
        n = [],
        r = {
            color: [],
            number: [],
            var: []
        },
        s = [];
    let i = 0;
    const a = t.replace(lO, c => (qe.test(c) ? (r.color.push(i), s.push(xy), n.push(qe.parse(c))) : c.startsWith(cO) ? (r.var.push(i), s.push(aO), n.push(c)) : (r.number.push(i), s.push(Ey), n.push(parseFloat(c))), ++i, Md)).split(Md);
    return {
        values: n,
        split: a,
        indexes: r,
        types: s
    }
}

function Cy(e) {
    return di(e).values
}

function Ay(e) {
    const {
        split: t,
        types: n
    } = di(e), r = t.length;
    return s => {
        let i = "";
        for (let o = 0; o < r; o++)
            if (i += t[o], s[o] !== void 0) {
                const a = n[o];
                a === Ey ? i += Zs(s[o]) : a === xy ? i += qe.transform(s[o]) : i += s[o]
            }
        return i
    }
}
const uO = e => typeof e == "number" ? 0 : qe.test(e) ? qe.getAnimatableNone(e) : e;

function fO(e) {
    const t = Cy(e);
    return Ay(e)(t.map(uO))
}
const Os = {
    test: oO,
    parse: Cy,
    createTransformer: Ay,
    getAnimatableNone: fO
};

function Ya(e, t, n) {
    return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
}

function dO({
    hue: e,
    saturation: t,
    lightness: n,
    alpha: r
}) {
    e /= 360, t /= 100, n /= 100;
    let s = 0,
        i = 0,
        o = 0;
    if (!t) s = i = o = n;
    else {
        const a = n < .5 ? n * (1 + t) : n + t - n * t,
            c = 2 * n - a;
        s = Ya(c, a, e + 1 / 3), i = Ya(c, a, e), o = Ya(c, a, e - 1 / 3)
    }
    return {
        red: Math.round(s * 255),
        green: Math.round(i * 255),
        blue: Math.round(o * 255),
        alpha: r
    }
}

function zo(e, t) {
    return n => n > 0 ? t : e
}
const Ki = (e, t, n) => e + (t - e) * n,
    Ja = (e, t, n) => {
        const r = e * e,
            s = n * (t * t - r) + r;
        return s < 0 ? 0 : Math.sqrt(s)
    },
    hO = [Lc, _r, Gr],
    pO = e => hO.find(t => t.test(e));

function kd(e) {
    const t = pO(e);
    if (!t) return !1;
    let n = t.parse(e);
    return t === Gr && (n = dO(n)), n
}
const $d = (e, t) => {
        const n = kd(e),
            r = kd(t);
        if (!n || !r) return zo(e, t);
        const s = { ...n
        };
        return i => (s.red = Ja(n.red, r.red, i), s.green = Ja(n.green, r.green, i), s.blue = Ja(n.blue, r.blue, i), s.alpha = Ki(n.alpha, r.alpha, i), _r.transform(s))
    },
    Fc = new Set(["none", "hidden"]);

function mO(e, t) {
    return Fc.has(e) ? n => n <= 0 ? e : t : n => n >= 1 ? t : e
}

function gO(e, t) {
    return n => Ki(e, t, n)
}

function su(e) {
    return typeof e == "number" ? gO : typeof e == "string" ? tu(e) ? zo : qe.test(e) ? $d : _O : Array.isArray(e) ? Ry : typeof e == "object" ? qe.test(e) ? $d : yO : zo
}

function Ry(e, t) {
    const n = [...e],
        r = n.length,
        s = e.map((i, o) => su(i)(i, t[o]));
    return i => {
        for (let o = 0; o < r; o++) n[o] = s[o](i);
        return n
    }
}

function yO(e, t) {
    const n = { ...e,
            ...t
        },
        r = {};
    for (const s in n) e[s] !== void 0 && t[s] !== void 0 && (r[s] = su(e[s])(e[s], t[s]));
    return s => {
        for (const i in r) n[i] = r[i](s);
        return n
    }
}

function vO(e, t) {
    const n = [],
        r = {
            color: 0,
            var: 0,
            number: 0
        };
    for (let s = 0; s < t.values.length; s++) {
        const i = t.types[s],
            o = e.indexes[i][r[i]],
            a = e.values[o] ? ? 0;
        n[s] = a, r[i]++
    }
    return n
}
const _O = (e, t) => {
    const n = Os.createTransformer(t),
        r = di(e),
        s = di(t);
    return r.indexes.var.length === s.indexes.var.length && r.indexes.color.length === s.indexes.color.length && r.indexes.number.length >= s.indexes.number.length ? Fc.has(e) && !s.values.length || Fc.has(t) && !r.values.length ? mO(e, t) : Xl(Ry(vO(r, s), s.values), n) : zo(e, t)
};

function Oy(e, t, n) {
    return typeof e == "number" && typeof t == "number" && typeof n == "number" ? Ki(e, t, n) : su(e)(e, t)
}
const bO = e => {
        const t = ({
            timestamp: n
        }) => e(n);
        return {
            start: (n = !0) => $n.update(t, n),
            stop: () => Vc(t),
            now: () => Ko.isProcessing ? Ko.timestamp : kt.now()
        }
    },
    Iy = (e, t, n = 10) => {
        let r = "";
        const s = Math.max(Math.round(t / n), 2);
        for (let i = 0; i < s; i++) r += Math.round(e(i / (s - 1)) * 1e4) / 1e4 + ", ";
        return `linear(${r.substring(0,r.length-2)})`
    },
    Go = 2e4;

function iu(e) {
    let t = 0;
    const n = 50;
    let r = e.next(t);
    for (; !r.done && t < Go;) t += n, r = e.next(t);
    return t >= Go ? 1 / 0 : t
}

function Py(e, t = 100, n) {
    const r = n({ ...e,
            keyframes: [0, t]
        }),
        s = Math.min(iu(r), Go);
    return {
        type: "keyframes",
        ease: i => r.next(s * i).value / t,
        duration: xn(s)
    }
}
const wO = 5;

function My(e, t, n) {
    const r = Math.max(t - wO, 0);
    return cy(n - e(r), t - r)
}
const Le = {
        stiffness: 100,
        damping: 10,
        mass: 1,
        velocity: 0,
        duration: 800,
        bounce: .3,
        visualDuration: .3,
        restSpeed: {
            granular: .01,
            default: 2
        },
        restDelta: {
            granular: .005,
            default: .5
        },
        minDuration: .01,
        maxDuration: 10,
        minDamping: .05,
        maxDamping: 1
    },
    Xa = .001;

function SO({
    duration: e = Le.duration,
    bounce: t = Le.bounce,
    velocity: n = Le.velocity,
    mass: r = Le.mass
}) {
    let s, i, o = 1 - t;
    o = Lr(Le.minDamping, Le.maxDamping, o), e = Lr(Le.minDuration, Le.maxDuration, xn(e)), o < 1 ? (s = l => {
        const u = l * o,
            f = u * e,
            d = u - n,
            h = Nc(l, o),
            m = Math.exp(-f);
        return Xa - d / h * m
    }, i = l => {
        const f = l * o * e,
            d = f * n + n,
            h = Math.pow(o, 2) * Math.pow(l, 2) * e,
            m = Math.exp(-f),
            p = Nc(Math.pow(l, 2), o);
        return (-s(l) + Xa > 0 ? -1 : 1) * ((d - h) * m) / p
    }) : (s = l => {
        const u = Math.exp(-l * e),
            f = (l - n) * e + 1;
        return -Xa + u * f
    }, i = l => {
        const u = Math.exp(-l * e),
            f = (n - l) * (e * e);
        return u * f
    });
    const a = 5 / e,
        c = EO(s, i, a);
    if (e = rn(e), isNaN(c)) return {
        stiffness: Le.stiffness,
        damping: Le.damping,
        duration: e
    }; {
        const l = Math.pow(c, 2) * r;
        return {
            stiffness: l,
            damping: o * 2 * Math.sqrt(r * l),
            duration: e
        }
    }
}
const TO = 12;

function EO(e, t, n) {
    let r = n;
    for (let s = 1; s < TO; s++) r = r - e(r) / t(r);
    return r
}

function Nc(e, t) {
    return e * Math.sqrt(1 - t * t)
}
const xO = ["duration", "bounce"],
    CO = ["stiffness", "damping", "mass"];

function Dd(e, t) {
    return t.some(n => e[n] !== void 0)
}

function AO(e) {
    let t = {
        velocity: Le.velocity,
        stiffness: Le.stiffness,
        damping: Le.damping,
        mass: Le.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!Dd(e, CO) && Dd(e, xO))
        if (e.visualDuration) {
            const n = e.visualDuration,
                r = 2 * Math.PI / (n * 1.2),
                s = r * r,
                i = 2 * Lr(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(s);
            t = { ...t,
                mass: Le.mass,
                stiffness: s,
                damping: i
            }
        } else {
            const n = SO(e);
            t = { ...t,
                ...n,
                mass: Le.mass
            }, t.isResolvedFromDuration = !0
        }
    return t
}

function hi(e = Le.visualDuration, t = Le.bounce) {
    const n = typeof e != "object" ? {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: t
    } : e;
    let {
        restSpeed: r,
        restDelta: s
    } = n;
    const i = n.keyframes[0],
        o = n.keyframes[n.keyframes.length - 1],
        a = {
            done: !1,
            value: i
        },
        {
            stiffness: c,
            damping: l,
            mass: u,
            duration: f,
            velocity: d,
            isResolvedFromDuration: h
        } = AO({ ...n,
            velocity: -xn(n.velocity || 0)
        }),
        m = d || 0,
        p = l / (2 * Math.sqrt(c * u)),
        _ = o - i,
        y = xn(Math.sqrt(c / u)),
        w = Math.abs(_) < 5;
    r || (r = w ? Le.restSpeed.granular : Le.restSpeed.default), s || (s = w ? Le.restDelta.granular : Le.restDelta.default);
    let g;
    if (p < 1) {
        const b = Nc(y, p);
        g = C => {
            const P = Math.exp(-p * y * C);
            return o - P * ((m + p * y * _) / b * Math.sin(b * C) + _ * Math.cos(b * C))
        }
    } else if (p === 1) g = b => o - Math.exp(-y * b) * (_ + (m + y * _) * b);
    else {
        const b = y * Math.sqrt(p * p - 1);
        g = C => {
            const P = Math.exp(-p * y * C),
                j = Math.min(b * C, 300);
            return o - P * ((m + p * y * _) * Math.sinh(j) + b * _ * Math.cosh(j)) / b
        }
    }
    const v = {
        calculatedDuration: h && f || null,
        next: b => {
            const C = g(b);
            if (h) a.done = b >= f;
            else {
                let P = b === 0 ? m : 0;
                p < 1 && (P = b === 0 ? rn(m) : My(g, b, C));
                const j = Math.abs(P) <= r,
                    M = Math.abs(o - C) <= s;
                a.done = j && M
            }
            return a.value = a.done ? o : C, a
        },
        toString: () => {
            const b = Math.min(iu(v), Go),
                C = Iy(P => v.next(b * P).value, b, 30);
            return b + "ms " + C
        },
        toTransition: () => {}
    };
    return v
}
hi.applyToOptions = e => {
    const t = Py(e, 100, hi);
    return e.ease = t.ease, e.duration = rn(t.duration), e.type = "keyframes", e
};

function Bc({
    keyframes: e,
    velocity: t = 0,
    power: n = .8,
    timeConstant: r = 325,
    bounceDamping: s = 10,
    bounceStiffness: i = 500,
    modifyTarget: o,
    min: a,
    max: c,
    restDelta: l = .5,
    restSpeed: u
}) {
    const f = e[0],
        d = {
            done: !1,
            value: f
        },
        h = j => a !== void 0 && j < a || c !== void 0 && j > c,
        m = j => a === void 0 ? c : c === void 0 || Math.abs(a - j) < Math.abs(c - j) ? a : c;
    let p = n * t;
    const _ = f + p,
        y = o === void 0 ? _ : o(_);
    y !== _ && (p = y - f);
    const w = j => -p * Math.exp(-j / r),
        g = j => y + w(j),
        v = j => {
            const M = w(j),
                V = g(j);
            d.done = Math.abs(M) <= l, d.value = d.done ? y : V
        };
    let b, C;
    const P = j => {
        h(d.value) && (b = j, C = hi({
            keyframes: [d.value, m(d.value)],
            velocity: My(g, j, d.value),
            damping: s,
            stiffness: i,
            restDelta: l,
            restSpeed: u
        }))
    };
    return P(0), {
        calculatedDuration: null,
        next: j => {
            let M = !1;
            return !C && b === void 0 && (M = !0, v(j), P(j)), b !== void 0 && j >= b ? C.next(j - b) : (!M && v(j), d)
        }
    }
}

function RO(e, t, n) {
    const r = [],
        s = n || kn.mix || Oy,
        i = e.length - 1;
    for (let o = 0; o < i; o++) {
        let a = s(e[o], e[o + 1]);
        if (t) {
            const c = Array.isArray(t) ? t[o] || As : t;
            a = Xl(c, a)
        }
        r.push(a)
    }
    return r
}

function OO(e, t, {
    clamp: n = !0,
    ease: r,
    mixer: s
} = {}) {
    const i = e.length;
    if (Yl(i === t.length), i === 1) return () => t[0];
    if (i === 2 && t[0] === t[1]) return () => t[1];
    const o = e[0] === e[1];
    e[0] > e[i - 1] && (e = [...e].reverse(), t = [...t].reverse());
    const a = RO(t, r, s),
        c = a.length,
        l = u => {
            if (o && u < e[0]) return t[0];
            let f = 0;
            if (c > 1)
                for (; f < e.length - 2 && !(u < e[f + 1]); f++);
            const d = Ql(e[f], e[f + 1], u);
            return a[f](d)
        };
    return n ? u => l(Lr(e[0], e[i - 1], u)) : l
}

function ky(e, t) {
    const n = e[e.length - 1];
    for (let r = 1; r <= t; r++) {
        const s = Ql(0, t, r);
        e.push(Ki(n, 1, s))
    }
}

function $y(e) {
    const t = [0];
    return ky(t, e.length - 1), t
}

function IO(e, t) {
    return e.map(n => n * t)
}

function PO(e, t) {
    return e.map(() => t || gy).splice(0, e.length - 1)
}

function ei({
    duration: e = 300,
    keyframes: t,
    times: n,
    ease: r = "easeInOut"
}) {
    const s = yy(r) ? r.map(Id) : Id(r),
        i = {
            done: !1,
            value: t[0]
        },
        o = IO(n && n.length === t.length ? n : $y(t), e),
        a = OO(o, t, {
            ease: Array.isArray(s) ? s : PO(t, s)
        });
    return {
        calculatedDuration: e,
        next: c => (i.value = a(c), i.done = c >= e, i)
    }
}
const MO = e => e !== null;

function ou(e, {
    repeat: t,
    repeatType: n = "loop"
}, r, s = 1) {
    const i = e.filter(MO),
        a = s < 0 || t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
    return !a || r === void 0 ? i[a] : r
}
const kO = {
    decay: Bc,
    inertia: Bc,
    tween: ei,
    keyframes: ei,
    spring: hi
};

function Dy(e) {
    typeof e.type == "string" && (e.type = kO[e.type])
}
class au {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(t => {
            this.resolve = t
        })
    }
    notifyFinished() {
        this.resolve()
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
}
const $O = e => e / 100;
class cu extends au {
    constructor(t) {
        super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.stop = () => {
            var r, s;
            const {
                motionValue: n
            } = this.options;
            n && n.updatedAt !== kt.now() && this.tick(kt.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), (s = (r = this.options).onStop) == null || s.call(r))
        }, this.options = t, this.initAnimation(), this.play(), t.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {
            options: t
        } = this;
        Dy(t);
        const {
            type: n = ei,
            repeat: r = 0,
            repeatDelay: s = 0,
            repeatType: i,
            velocity: o = 0
        } = t;
        let {
            keyframes: a
        } = t;
        const c = n || ei;
        c !== ei && typeof a[0] != "number" && (this.mixKeyframes = Xl($O, Oy(a[0], a[1])), a = [0, 100]);
        const l = c({ ...t,
            keyframes: a
        });
        i === "mirror" && (this.mirroredGenerator = c({ ...t,
            keyframes: [...a].reverse(),
            velocity: -o
        })), l.calculatedDuration === null && (l.calculatedDuration = iu(l));
        const {
            calculatedDuration: u
        } = l;
        this.calculatedDuration = u, this.resolvedDuration = u + s, this.totalDuration = this.resolvedDuration * (r + 1) - s, this.generator = l
    }
    updateTime(t) {
        const n = Math.round(t - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = n
    }
    tick(t, n = !1) {
        const {
            generator: r,
            totalDuration: s,
            mixKeyframes: i,
            mirroredGenerator: o,
            resolvedDuration: a,
            calculatedDuration: c
        } = this;
        if (this.startTime === null) return r.next(0);
        const {
            delay: l = 0,
            keyframes: u,
            repeat: f,
            repeatType: d,
            repeatDelay: h,
            type: m,
            onUpdate: p,
            finalKeyframe: _
        } = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, t) : this.speed < 0 && (this.startTime = Math.min(t - s / this.speed, this.startTime)), n ? this.currentTime = t : this.updateTime(t);
        const y = this.currentTime - l * (this.playbackSpeed >= 0 ? 1 : -1),
            w = this.playbackSpeed >= 0 ? y < 0 : y > s;
        this.currentTime = Math.max(y, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = s);
        let g = this.currentTime,
            v = r;
        if (f) {
            const j = Math.min(this.currentTime, s) / a;
            let M = Math.floor(j),
                V = j % 1;
            !V && j >= 1 && (V = 1), V === 1 && M--, M = Math.min(M, f + 1), !!(M % 2) && (d === "reverse" ? (V = 1 - V, h && (V -= h / a)) : d === "mirror" && (v = o)), g = Lr(0, 1, V) * a
        }
        const b = w ? {
            done: !1,
            value: u[0]
        } : v.next(g);
        i && (b.value = i(b.value));
        let {
            done: C
        } = b;
        !w && c !== null && (C = this.playbackSpeed >= 0 ? this.currentTime >= s : this.currentTime <= 0);
        const P = this.holdTime === null && (this.state === "finished" || this.state === "running" && C);
        return P && m !== Bc && (b.value = ou(u, this.options, _, this.speed)), p && p(b.value), P && this.finish(), b
    }
    then(t, n) {
        return this.finished.then(t, n)
    }
    get duration() {
        return xn(this.calculatedDuration)
    }
    get time() {
        return xn(this.currentTime)
    }
    set time(t) {
        var n;
        t = rn(t), this.currentTime = t, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = t : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed), (n = this.driver) == null || n.start(!1)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(t) {
        this.updateTime(kt.now());
        const n = this.playbackSpeed !== t;
        this.playbackSpeed = t, n && (this.time = xn(this.currentTime))
    }
    play() {
        var s, i;
        if (this.isStopped) return;
        const {
            driver: t = bO,
            startTime: n
        } = this.options;
        this.driver || (this.driver = t(o => this.tick(o))), (i = (s = this.options).onPlay) == null || i.call(s);
        const r = this.driver.now();
        this.state === "finished" ? (this.updateFinished(), this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = n ? ? r), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start()
    }
    pause() {
        this.state = "paused", this.updateTime(kt.now()), this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null
    }
    finish() {
        var t, n;
        this.notifyFinished(), this.teardown(), this.state = "finished", (n = (t = this.options).onComplete) == null || n.call(t)
    }
    cancel() {
        var t, n;
        this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), (n = (t = this.options).onCancel) == null || n.call(t)
    }
    teardown() {
        this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(), this.driver = void 0)
    }
    sample(t) {
        return this.startTime = 0, this.tick(t, !0)
    }
    attachTimeline(t) {
        var n;
        return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), (n = this.driver) == null || n.stop(), t.observe(this)
    }
}

function DO(e) {
    for (let t = 1; t < e.length; t++) e[t] ? ? (e[t] = e[t - 1])
}
const br = e => e * 180 / Math.PI,
    Hc = e => {
        const t = br(Math.atan2(e[1], e[0]));
        return Uc(t)
    },
    jO = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
        rotate: Hc,
        rotateZ: Hc,
        skewX: e => br(Math.atan(e[1])),
        skewY: e => br(Math.atan(e[2])),
        skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
    },
    Uc = e => (e = e % 360, e < 0 && (e += 360), e),
    jd = Hc,
    Vd = e => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
    Ld = e => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
    VO = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: Vd,
        scaleY: Ld,
        scale: e => (Vd(e) + Ld(e)) / 2,
        rotateX: e => Uc(br(Math.atan2(e[6], e[5]))),
        rotateY: e => Uc(br(Math.atan2(-e[2], e[0]))),
        rotateZ: jd,
        rotate: jd,
        skewX: e => br(Math.atan(e[4])),
        skewY: e => br(Math.atan(e[1])),
        skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
    };

function qc(e) {
    return e.includes("scale") ? 1 : 0
}

function Wc(e, t) {
    if (!e || e === "none") return qc(t);
    const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, s;
    if (n) r = VO, s = n;
    else {
        const a = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = jO, s = a
    }
    if (!s) return qc(t);
    const i = r[t],
        o = s[1].split(",").map(FO);
    return typeof i == "function" ? i(o) : o[i]
}
const LO = (e, t) => {
    const {
        transform: n = "none"
    } = getComputedStyle(e);
    return Wc(n, t)
};

function FO(e) {
    return parseFloat(e.trim())
}
const Is = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
    Ps = new Set(Is),
    Fd = e => e === Rs || e === ie,
    NO = new Set(["x", "y", "z"]),
    BO = Is.filter(e => !NO.has(e));

function HO(e) {
    const t = [];
    return BO.forEach(n => {
        const r = e.getValue(n);
        r !== void 0 && (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0))
    }), t
}
const kr = {
    width: ({
        x: e
    }, {
        paddingLeft: t = "0",
        paddingRight: n = "0"
    }) => e.max - e.min - parseFloat(t) - parseFloat(n),
    height: ({
        y: e
    }, {
        paddingTop: t = "0",
        paddingBottom: n = "0"
    }) => e.max - e.min - parseFloat(t) - parseFloat(n),
    top: (e, {
        top: t
    }) => parseFloat(t),
    left: (e, {
        left: t
    }) => parseFloat(t),
    bottom: ({
        y: e
    }, {
        top: t
    }) => parseFloat(t) + (e.max - e.min),
    right: ({
        x: e
    }, {
        left: t
    }) => parseFloat(t) + (e.max - e.min),
    x: (e, {
        transform: t
    }) => Wc(t, "x"),
    y: (e, {
        transform: t
    }) => Wc(t, "y")
};
kr.translateX = kr.x;
kr.translateY = kr.y;
const $r = new Set;
let Kc = !1,
    zc = !1,
    Gc = !1;

function jy() {
    if (zc) {
        const e = Array.from($r).filter(r => r.needsMeasurement),
            t = new Set(e.map(r => r.element)),
            n = new Map;
        t.forEach(r => {
            const s = HO(r);
            s.length && (n.set(r, s), r.render())
        }), e.forEach(r => r.measureInitialState()), t.forEach(r => {
            r.render();
            const s = n.get(r);
            s && s.forEach(([i, o]) => {
                var a;
                (a = r.getValue(i)) == null || a.set(o)
            })
        }), e.forEach(r => r.measureEndState()), e.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        })
    }
    zc = !1, Kc = !1, $r.forEach(e => e.complete(Gc)), $r.clear()
}

function Vy() {
    $r.forEach(e => {
        e.readKeyframes(), e.needsMeasurement && (zc = !0)
    })
}

function UO() {
    Gc = !0, Vy(), jy(), Gc = !1
}
class lu {
    constructor(t, n, r, s, i, o = !1) {
        this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...t], this.onComplete = n, this.name = r, this.motionValue = s, this.element = i, this.isAsync = o
    }
    scheduleResolve() {
        this.state = "scheduled", this.isAsync ? ($r.add(this), Kc || (Kc = !0, $n.read(Vy), $n.resolveKeyframes(jy))) : (this.readKeyframes(), this.complete())
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: t,
            name: n,
            element: r,
            motionValue: s
        } = this;
        if (t[0] === null) {
            const i = s == null ? void 0 : s.get(),
                o = t[t.length - 1];
            if (i !== void 0) t[0] = i;
            else if (r && n) {
                const a = r.readValue(n, o);
                a != null && (t[0] = a)
            }
            t[0] === void 0 && (t[0] = o), s && i === void 0 && s.set(t[0])
        }
        DO(t)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(t = !1) {
        this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t), $r.delete(this)
    }
    cancel() {
        this.state === "scheduled" && ($r.delete(this), this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const qO = e => e.startsWith("--");

function WO(e, t, n) {
    qO(t) ? e.style.setProperty(t, n) : e.style[t] = n
}
const KO = Jl(() => window.ScrollTimeline !== void 0),
    zO = {};

function GO(e, t) {
    const n = Jl(e);
    return () => zO[t] ? ? n()
}
const Ly = GO(() => {
        try {
            document.createElement("div").animate({
                opacity: 0
            }, {
                easing: "linear(0, 1)"
            })
        } catch {
            return !1
        }
        return !0
    }, "linearEasing"),
    Ns = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
    Nd = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: Ns([0, .65, .55, 1]),
        circOut: Ns([.55, 0, 1, .45]),
        backIn: Ns([.31, .01, .66, -.59]),
        backOut: Ns([.33, 1.53, .69, .99])
    };

function Fy(e, t) {
    if (e) return typeof e == "function" ? Ly() ? Iy(e, t) : "ease-out" : _y(e) ? Ns(e) : Array.isArray(e) ? e.map(n => Fy(n, t) || Nd.easeOut) : Nd[e]
}

function YO(e, t, n, {
    delay: r = 0,
    duration: s = 300,
    repeat: i = 0,
    repeatType: o = "loop",
    ease: a = "easeOut",
    times: c
} = {}, l = void 0) {
    const u = {
        [t]: n
    };
    c && (u.offset = c);
    const f = Fy(a, s);
    Array.isArray(f) && (u.easing = f);
    const d = {
        delay: r,
        duration: s,
        easing: Array.isArray(f) ? "linear" : f,
        fill: "both",
        iterations: i + 1,
        direction: o === "reverse" ? "alternate" : "normal"
    };
    return l && (d.pseudoElement = l), e.animate(u, d)
}

function uu(e) {
    return typeof e == "function" && "applyToOptions" in e
}

function JO({
    type: e,
    ...t
}) {
    return uu(e) && Ly() ? e.applyToOptions(t) : (t.duration ? ? (t.duration = 300), t.ease ? ? (t.ease = "easeOut"), t)
}
class XO extends au {
    constructor(t) {
        if (super(), this.finishedTime = null, this.isStopped = !1, !t) return;
        const {
            element: n,
            name: r,
            keyframes: s,
            pseudoElement: i,
            allowFlatten: o = !1,
            finalKeyframe: a,
            onComplete: c
        } = t;
        this.isPseudoElement = !!i, this.allowFlatten = o, this.options = t, Yl(typeof t.type != "string");
        const l = JO(t);
        this.animation = YO(n, r, s, l, i), l.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
            if (this.finishedTime = this.time, !i) {
                const u = ou(s, this.options, a, this.speed);
                this.updateMotionValue ? this.updateMotionValue(u) : WO(n, r, u), this.animation.cancel()
            }
            c == null || c(), this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.animation.play(), this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        var t, n;
        (n = (t = this.animation).finish) == null || n.call(t)
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped) return;
        this.isStopped = !0;
        const {
            state: t
        } = this;
        t === "idle" || t === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        var t, n;
        this.isPseudoElement || (n = (t = this.animation).commitStyles) == null || n.call(t)
    }
    get duration() {
        var n, r;
        const t = ((r = (n = this.animation.effect) == null ? void 0 : n.getComputedTiming) == null ? void 0 : r.call(n).duration) || 0;
        return xn(Number(t))
    }
    get time() {
        return xn(Number(this.animation.currentTime) || 0)
    }
    set time(t) {
        this.finishedTime = null, this.animation.currentTime = rn(t)
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(t) {
        t < 0 && (this.finishedTime = null), this.animation.playbackRate = t
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return Number(this.animation.startTime)
    }
    set startTime(t) {
        this.animation.startTime = t
    }
    attachTimeline({
        timeline: t,
        observe: n
    }) {
        var r;
        return this.allowFlatten && ((r = this.animation.effect) == null || r.updateTiming({
            easing: "linear"
        })), this.animation.onfinish = null, t && KO() ? (this.animation.timeline = t, As) : n(this)
    }
}
const Ny = {
    anticipate: py,
    backInOut: hy,
    circInOut: my
};

function QO(e) {
    return e in Ny
}

function ZO(e) {
    typeof e.ease == "string" && QO(e.ease) && (e.ease = Ny[e.ease])
}
const Bd = 10;
class eI extends XO {
    constructor(t) {
        ZO(t), Dy(t), super(t), t.startTime && (this.startTime = t.startTime), this.options = t
    }
    updateMotionValue(t) {
        const {
            motionValue: n,
            onUpdate: r,
            onComplete: s,
            element: i,
            ...o
        } = this.options;
        if (!n) return;
        if (t !== void 0) {
            n.set(t);
            return
        }
        const a = new cu({ ...o,
                autoplay: !1
            }),
            c = rn(this.finishedTime ? ? this.time);
        n.setWithVelocity(a.sample(c - Bd).value, a.sample(c).value, Bd), a.stop()
    }
}
const Hd = (e, t) => t === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (Os.test(e) || e === "0") && !e.startsWith("url("));

function tI(e) {
    const t = e[0];
    if (e.length === 1) return !0;
    for (let n = 0; n < e.length; n++)
        if (e[n] !== t) return !0
}

function nI(e, t, n, r) {
    const s = e[0];
    if (s === null) return !1;
    if (t === "display" || t === "visibility") return !0;
    const i = e[e.length - 1],
        o = Hd(s, t),
        a = Hd(i, t);
    return !o || !a ? !1 : tI(e) || (n === "spring" || uu(n)) && r
}
const rI = new Set(["opacity", "clipPath", "filter", "transform"]),
    sI = Jl(() => Object.hasOwnProperty.call(Element.prototype, "animate"));

function iI(e) {
    var u;
    const {
        motionValue: t,
        name: n,
        repeatDelay: r,
        repeatType: s,
        damping: i,
        type: o
    } = e;
    if (!(((u = t == null ? void 0 : t.owner) == null ? void 0 : u.current) instanceof HTMLElement)) return !1;
    const {
        onUpdate: c,
        transformTemplate: l
    } = t.owner.getProps();
    return sI() && n && rI.has(n) && (n !== "transform" || !l) && !c && !r && s !== "mirror" && i !== 0 && o !== "inertia"
}
const oI = 40;
class aI extends au {
    constructor({
        autoplay: t = !0,
        delay: n = 0,
        type: r = "keyframes",
        repeat: s = 0,
        repeatDelay: i = 0,
        repeatType: o = "loop",
        keyframes: a,
        name: c,
        motionValue: l,
        element: u,
        ...f
    }) {
        var m;
        super(), this.stop = () => {
            var p, _;
            this._animation && (this._animation.stop(), (p = this.stopTimeline) == null || p.call(this)), (_ = this.keyframeResolver) == null || _.cancel()
        }, this.createdAt = kt.now();
        const d = {
                autoplay: t,
                delay: n,
                type: r,
                repeat: s,
                repeatDelay: i,
                repeatType: o,
                name: c,
                motionValue: l,
                element: u,
                ...f
            },
            h = (u == null ? void 0 : u.KeyframeResolver) || lu;
        this.keyframeResolver = new h(a, (p, _, y) => this.onKeyframesResolved(p, _, d, !y), c, l, u), (m = this.keyframeResolver) == null || m.scheduleResolve()
    }
    onKeyframesResolved(t, n, r, s) {
        this.keyframeResolver = void 0;
        const {
            name: i,
            type: o,
            velocity: a,
            delay: c,
            isHandoff: l,
            onUpdate: u
        } = r;
        this.resolvedAt = kt.now(), nI(t, i, o, a) || ((kn.instantAnimations || !c) && (u == null || u(ou(t, r, n))), t[0] = t[t.length - 1], r.duration = 0, r.repeat = 0);
        const d = {
                startTime: s ? this.resolvedAt ? this.resolvedAt - this.createdAt > oI ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
                finalKeyframe: n,
                ...r,
                keyframes: t
            },
            h = !l && iI(d) ? new eI({ ...d,
                element: d.motionValue.owner.current
            }) : new cu(d);
        h.finished.then(() => this.notifyFinished()).catch(As), this.pendingTimeline && (this.stopTimeline = h.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = h
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(t, n) {
        return this.finished.finally(t).then(() => {})
    }
    get animation() {
        var t;
        return this._animation || ((t = this.keyframeResolver) == null || t.resume(), UO()), this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get time() {
        return this.animation.time
    }
    set time(t) {
        this.animation.time = t
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(t) {
        this.animation.speed = t
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(t) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(t) : this.pendingTimeline = t, () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        var t;
        this._animation && this.animation.cancel(), (t = this.keyframeResolver) == null || t.cancel()
    }
}
class cI {
    constructor(t) {
        this.stop = () => this.runAll("stop"), this.animations = t.filter(Boolean)
    }
    get finished() {
        return Promise.all(this.animations.map(t => t.finished))
    }
    getAll(t) {
        return this.animations[0][t]
    }
    setAll(t, n) {
        for (let r = 0; r < this.animations.length; r++) this.animations[r][t] = n
    }
    attachTimeline(t) {
        const n = this.animations.map(r => r.attachTimeline(t));
        return () => {
            n.forEach((r, s) => {
                r && r(), this.animations[s].stop()
            })
        }
    }
    get time() {
        return this.getAll("time")
    }
    set time(t) {
        this.setAll("time", t)
    }
    get speed() {
        return this.getAll("speed")
    }
    set speed(t) {
        this.setAll("speed", t)
    }
    get state() {
        return this.getAll("state")
    }
    get startTime() {
        return this.getAll("startTime")
    }
    get duration() {
        let t = 0;
        for (let n = 0; n < this.animations.length; n++) t = Math.max(t, this.animations[n].duration);
        return t
    }
    runAll(t) {
        this.animations.forEach(n => n[t]())
    }
    play() {
        this.runAll("play")
    }
    pause() {
        this.runAll("pause")
    }
    cancel() {
        this.runAll("cancel")
    }
    complete() {
        this.runAll("complete")
    }
}
class lI extends cI {
    then(t, n) {
        return this.finished.finally(t).then(() => {})
    }
}
const uI = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;

function fI(e) {
    const t = uI.exec(e);
    if (!t) return [, ];
    const [, n, r, s] = t;
    return [`--${n??r}`, s]
}

function By(e, t, n = 1) {
    const [r, s] = fI(e);
    if (!r) return;
    const i = window.getComputedStyle(t).getPropertyValue(r);
    if (i) {
        const o = i.trim();
        return iy(o) ? parseFloat(o) : o
    }
    return tu(s) ? By(s, t, n + 1) : s
}

function Hy(e, t) {
    return (e == null ? void 0 : e[t]) ? ? (e == null ? void 0 : e.default) ? ? e
}
const Uy = new Set(["width", "height", "top", "left", "right", "bottom", ...Is]),
    dI = {
        test: e => e === "auto",
        parse: e => e
    },
    qy = e => t => t.test(e),
    Wy = [Rs, ie, os, Nn, sO, rO, dI],
    Ud = e => Wy.find(qy(e));

function hI(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || oy(e) : !0
}
const pI = new Set(["brightness", "contrast", "saturate", "opacity"]);

function mI(e) {
    const [t, n] = e.slice(0, -1).split("(");
    if (t === "drop-shadow") return e;
    const [r] = n.match(nu) || [];
    if (!r) return e;
    const s = n.replace(r, "");
    let i = pI.has(t) ? 1 : 0;
    return r !== n && (i *= 100), t + "(" + i + s + ")"
}
const gI = /\b([a-z-]*)\(.*?\)/gu,
    Yc = { ...Os,
        getAnimatableNone: e => {
            const t = e.match(gI);
            return t ? t.map(mI).join(" ") : e
        }
    },
    qd = { ...Rs,
        transform: Math.round
    },
    yI = {
        rotate: Nn,
        rotateX: Nn,
        rotateY: Nn,
        rotateZ: Nn,
        scale: co,
        scaleX: co,
        scaleY: co,
        scaleZ: co,
        skew: Nn,
        skewX: Nn,
        skewY: Nn,
        distance: ie,
        translateX: ie,
        translateY: ie,
        translateZ: ie,
        x: ie,
        y: ie,
        z: ie,
        perspective: ie,
        transformPerspective: ie,
        opacity: fi,
        originX: Pd,
        originY: Pd,
        originZ: ie
    },
    fu = {
        borderWidth: ie,
        borderTopWidth: ie,
        borderRightWidth: ie,
        borderBottomWidth: ie,
        borderLeftWidth: ie,
        borderRadius: ie,
        radius: ie,
        borderTopLeftRadius: ie,
        borderTopRightRadius: ie,
        borderBottomRightRadius: ie,
        borderBottomLeftRadius: ie,
        width: ie,
        maxWidth: ie,
        height: ie,
        maxHeight: ie,
        top: ie,
        right: ie,
        bottom: ie,
        left: ie,
        padding: ie,
        paddingTop: ie,
        paddingRight: ie,
        paddingBottom: ie,
        paddingLeft: ie,
        margin: ie,
        marginTop: ie,
        marginRight: ie,
        marginBottom: ie,
        marginLeft: ie,
        backgroundPositionX: ie,
        backgroundPositionY: ie,
        ...yI,
        zIndex: qd,
        fillOpacity: fi,
        strokeOpacity: fi,
        numOctaves: qd
    },
    vI = { ...fu,
        color: qe,
        backgroundColor: qe,
        outlineColor: qe,
        fill: qe,
        stroke: qe,
        borderColor: qe,
        borderTopColor: qe,
        borderRightColor: qe,
        borderBottomColor: qe,
        borderLeftColor: qe,
        filter: Yc,
        WebkitFilter: Yc
    },
    Ky = e => vI[e];

function zy(e, t) {
    let n = Ky(e);
    return n !== Yc && (n = Os), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0
}
const _I = new Set(["auto", "none", "0"]);

function bI(e, t, n) {
    let r = 0,
        s;
    for (; r < e.length && !s;) {
        const i = e[r];
        typeof i == "string" && !_I.has(i) && di(i).values.length && (s = e[r]), r++
    }
    if (s && n)
        for (const i of t) e[i] = zy(n, s)
}
class wI extends lu {
    constructor(t, n, r, s, i) {
        super(t, n, r, s, i, !0)
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: t,
            element: n,
            name: r
        } = this;
        if (!n || !n.current) return;
        super.readKeyframes();
        for (let c = 0; c < t.length; c++) {
            let l = t[c];
            if (typeof l == "string" && (l = l.trim(), tu(l))) {
                const u = By(l, n.current);
                u !== void 0 && (t[c] = u), c === t.length - 1 && (this.finalKeyframe = l)
            }
        }
        if (this.resolveNoneKeyframes(), !Uy.has(r) || t.length !== 2) return;
        const [s, i] = t, o = Ud(s), a = Ud(i);
        if (o !== a)
            if (Fd(o) && Fd(a))
                for (let c = 0; c < t.length; c++) {
                    const l = t[c];
                    typeof l == "string" && (t[c] = parseFloat(l))
                } else kr[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {
            unresolvedKeyframes: t,
            name: n
        } = this, r = [];
        for (let s = 0; s < t.length; s++)(t[s] === null || hI(t[s])) && r.push(s);
        r.length && bI(t, r, n)
    }
    measureInitialState() {
        const {
            element: t,
            unresolvedKeyframes: n,
            name: r
        } = this;
        if (!t || !t.current) return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = kr[r](t.measureViewportBox(), window.getComputedStyle(t.current)), n[0] = this.measuredOrigin;
        const s = n[n.length - 1];
        s !== void 0 && t.getValue(r, s).jump(s, !1)
    }
    measureEndState() {
        var a;
        const {
            element: t,
            name: n,
            unresolvedKeyframes: r
        } = this;
        if (!t || !t.current) return;
        const s = t.getValue(n);
        s && s.jump(this.measuredOrigin, !1);
        const i = r.length - 1,
            o = r[i];
        r[i] = kr[n](t.measureViewportBox(), window.getComputedStyle(t.current)), o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o), (a = this.removedTransforms) != null && a.length && this.removedTransforms.forEach(([c, l]) => {
            t.getValue(c).set(l)
        }), this.resolveNoneKeyframes()
    }
}

function SI(e, t, n) {
    if (e instanceof EventTarget) return [e];
    if (typeof e == "string") {
        let r = document;
        const s = (n == null ? void 0 : n[e]) ? ? r.querySelectorAll(e);
        return s ? Array.from(s) : []
    }
    return Array.from(e)
}
const Gy = (e, t) => t && typeof e == "number" ? t.transform(e) : e,
    Wd = 30,
    TI = e => !isNaN(parseFloat(e));
class EI {
    constructor(t, n = {}) {
        this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = (r, s = !0) => {
            var o, a;
            const i = kt.now();
            if (this.updatedAt !== i && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(r), this.current !== this.prev && ((o = this.events.change) == null || o.notify(this.current), this.dependents))
                for (const c of this.dependents) c.dirty();
            s && ((a = this.events.renderRequest) == null || a.notify(this.current))
        }, this.hasAnimated = !1, this.setCurrent(t), this.owner = n.owner
    }
    setCurrent(t) {
        this.current = t, this.updatedAt = kt.now(), this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = TI(this.current))
    }
    setPrevFrameValue(t = this.current) {
        this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt
    }
    onChange(t) {
        return this.on("change", t)
    }
    on(t, n) {
        this.events[t] || (this.events[t] = new ay);
        const r = this.events[t].add(n);
        return t === "change" ? () => {
            r(), $n.read(() => {
                this.events.change.getSize() || this.stop()
            })
        } : r
    }
    clearListeners() {
        for (const t in this.events) this.events[t].clear()
    }
    attach(t, n) {
        this.passiveEffect = t, this.stopPassiveEffect = n
    }
    set(t, n = !0) {
        !n || !this.passiveEffect ? this.updateAndNotify(t, n) : this.passiveEffect(t, this.updateAndNotify)
    }
    setWithVelocity(t, n, r) {
        this.set(n), this.prev = void 0, this.prevFrameValue = t, this.prevUpdatedAt = this.updatedAt - r
    }
    jump(t, n = !0) {
        this.updateAndNotify(t), this.prev = t, this.prevUpdatedAt = this.prevFrameValue = void 0, n && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        var t;
        (t = this.events.change) == null || t.notify(this.current)
    }
    addDependent(t) {
        this.dependents || (this.dependents = new Set), this.dependents.add(t)
    }
    removeDependent(t) {
        this.dependents && this.dependents.delete(t)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const t = kt.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > Wd) return 0;
        const n = Math.min(this.updatedAt - this.prevUpdatedAt, Wd);
        return cy(parseFloat(this.current) - parseFloat(this.prevFrameValue), n)
    }
    start(t) {
        return this.stop(), new Promise(n => {
            this.hasAnimated = !0, this.animation = t(n), this.events.animationStart && this.events.animationStart.notify()
        }).then(() => {
            this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
        })
    }
    stop() {
        this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        var t, n;
        (t = this.dependents) == null || t.clear(), (n = this.events.destroy) == null || n.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
}

function pi(e, t) {
    return new EI(e, t)
}
const {
    schedule: xI
} = by(queueMicrotask, !1);

function Yy(e) {
    return VR(e) && "ownerSVGElement" in e
}

function CI(e) {
    return Yy(e) && e.tagName === "svg"
}
const ht = e => !!(e && e.getVelocity),
    AI = [...Wy, qe, Os],
    RI = e => AI.find(qy(e));

function du(e) {
    return typeof e == "object" && !Array.isArray(e)
}

function Jy(e, t, n, r) {
    return typeof e == "string" && du(t) ? SI(e, n, r) : e instanceof NodeList ? Array.from(e) : Array.isArray(e) ? e : [e]
}

function OI(e, t, n) {
    return e * (t + 1)
}

function Kd(e, t, n, r) {
    return typeof t == "number" ? t : t.startsWith("-") || t.startsWith("+") ? Math.max(0, e + parseFloat(t)) : t === "<" ? n : t.startsWith("<") ? Math.max(0, n + parseFloat(t.slice(1))) : r.get(t) ? ? e
}

function II(e, t, n) {
    for (let r = 0; r < e.length; r++) {
        const s = e[r];
        s.at > t && s.at < n && (sy(e, s), r--)
    }
}

function PI(e, t, n, r, s, i) {
    II(e, s, i);
    for (let o = 0; o < t.length; o++) e.push({
        value: t[o],
        at: Ki(s, i, r[o]),
        easing: vy(n, o)
    })
}

function MI(e, t) {
    for (let n = 0; n < e.length; n++) e[n] = e[n] / (t + 1)
}

function kI(e, t) {
    return e.at === t.at ? e.value === null ? 1 : t.value === null ? -1 : 0 : e.at - t.at
}
const $I = "easeInOut";

function DI(e, {
    defaultTransition: t = {},
    ...n
} = {}, r, s) {
    const i = t.duration || .3,
        o = new Map,
        a = new Map,
        c = {},
        l = new Map;
    let u = 0,
        f = 0,
        d = 0;
    for (let h = 0; h < e.length; h++) {
        const m = e[h];
        if (typeof m == "string") {
            l.set(m, f);
            continue
        } else if (!Array.isArray(m)) {
            l.set(m.name, Kd(f, m.at, u, l));
            continue
        }
        let [p, _, y = {}] = m;
        y.at !== void 0 && (f = Kd(f, y.at, u, l));
        let w = 0;
        const g = (v, b, C, P = 0, j = 0) => {
            const M = jI(v),
                {
                    delay: V = 0,
                    times: A = $y(M),
                    type: E = "keyframes",
                    repeat: R,
                    repeatType: O,
                    repeatDelay: X = 0,
                    ...$
                } = b;
            let {
                ease: U = t.ease || "easeOut",
                duration: B
            } = b;
            const he = typeof V == "function" ? V(P, j) : V,
                ke = M.length,
                Te = uu(E) ? E : s == null ? void 0 : s[E || "keyframes"];
            if (ke <= 2 && Te) {
                let nt = 100;
                if (ke === 2 && FI(M)) {
                    const z = M[1] - M[0];
                    nt = Math.abs(z)
                }
                const Ce = { ...$
                };
                B !== void 0 && (Ce.duration = rn(B));
                const k = Py(Ce, nt, Te);
                U = k.ease, B = k.duration
            }
            B ? ? (B = i);
            const $e = f + he;
            A.length === 1 && A[0] === 0 && (A[1] = 1);
            const Qe = A.length - M.length;
            if (Qe > 0 && ky(A, Qe), M.length === 1 && M.unshift(null), R) {
                B = OI(B, R);
                const nt = [...M],
                    Ce = [...A];
                U = Array.isArray(U) ? [...U] : [U];
                const k = [...U];
                for (let z = 0; z < R; z++) {
                    M.push(...nt);
                    for (let H = 0; H < nt.length; H++) A.push(Ce[H] + (z + 1)), U.push(H === 0 ? "linear" : vy(k, H - 1))
                }
                MI(A, R)
            }
            const Ue = $e + B;
            PI(C, M, U, A, $e, Ue), w = Math.max(he + B, w), d = Math.max(Ue, d)
        };
        if (ht(p)) {
            const v = zd(p, a);
            g(_, y, Gd("default", v))
        } else {
            const v = Jy(p, _, r, c),
                b = v.length;
            for (let C = 0; C < b; C++) {
                _ = _, y = y;
                const P = v[C],
                    j = zd(P, a);
                for (const M in _) g(_[M], VI(y, M), Gd(M, j), C, b)
            }
        }
        u = f, f += w
    }
    return a.forEach((h, m) => {
        for (const p in h) {
            const _ = h[p];
            _.sort(kI);
            const y = [],
                w = [],
                g = [];
            for (let b = 0; b < _.length; b++) {
                const {
                    at: C,
                    value: P,
                    easing: j
                } = _[b];
                y.push(P), w.push(Ql(0, d, C)), g.push(j || "easeOut")
            }
            w[0] !== 0 && (w.unshift(0), y.unshift(y[0]), g.unshift($I)), w[w.length - 1] !== 1 && (w.push(1), y.push(null)), o.has(m) || o.set(m, {
                keyframes: {},
                transition: {}
            });
            const v = o.get(m);
            v.keyframes[p] = y, v.transition[p] = { ...t,
                duration: d,
                ease: g,
                times: w,
                ...n
            }
        }
    }), o
}

function zd(e, t) {
    return !t.has(e) && t.set(e, {}), t.get(e)
}

function Gd(e, t) {
    return t[e] || (t[e] = []), t[e]
}

function jI(e) {
    return Array.isArray(e) ? e : [e]
}

function VI(e, t) {
    return e && e[t] ? { ...e,
        ...e[t]
    } : { ...e
    }
}
const LI = e => typeof e == "number",
    FI = e => e.every(LI),
    mi = new WeakMap,
    NI = e => Array.isArray(e);

function Yd(e) {
    const t = [{}, {}];
    return e == null || e.values.forEach((n, r) => {
        t[0][r] = n.get(), t[1][r] = n.getVelocity()
    }), t
}

function Xy(e, t, n, r) {
    if (typeof t == "function") {
        const [s, i] = Yd(r);
        t = t(n !== void 0 ? n : e.custom, s, i)
    }
    if (typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function") {
        const [s, i] = Yd(r);
        t = t(n !== void 0 ? n : e.custom, s, i)
    }
    return t
}

function BI(e, t, n) {
    const r = e.getProps();
    return Xy(r, t, r.custom, e)
}

function HI(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, pi(n))
}

function UI(e) {
    return NI(e) ? e[e.length - 1] || 0 : e
}

function qI(e, t) {
    const n = BI(e, t);
    let {
        transitionEnd: r = {},
        transition: s = {},
        ...i
    } = n || {};
    i = { ...i,
        ...r
    };
    for (const o in i) {
        const a = UI(i[o]);
        HI(e, o, a)
    }
}

function WI(e) {
    return !!(ht(e) && e.add)
}

function KI(e, t) {
    const n = e.getValue("willChange");
    if (WI(n)) return n.add(t);
    if (!n && kn.WillChange) {
        const r = new kn.WillChange("auto");
        e.addValue("willChange", r), r.add(t)
    }
}
const hu = e => e.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
    zI = "framerAppearId",
    GI = "data-" + hu(zI);

function YI(e) {
    return e.props[GI]
}
const JI = e => e !== null;

function XI(e, {
    repeat: t,
    repeatType: n = "loop"
}, r) {
    const s = e.filter(JI),
        i = t && n !== "loop" && t % 2 === 1 ? 0 : s.length - 1;
    return s[i]
}
const QI = {
        type: "spring",
        stiffness: 500,
        damping: 25,
        restSpeed: 10
    },
    ZI = e => ({
        type: "spring",
        stiffness: 550,
        damping: e === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10
    }),
    eP = {
        type: "keyframes",
        duration: .8
    },
    tP = {
        type: "keyframes",
        ease: [.25, .1, .35, 1],
        duration: .3
    },
    nP = (e, {
        keyframes: t
    }) => t.length > 2 ? eP : Ps.has(e) ? e.startsWith("scale") ? ZI(t[1]) : QI : tP;

function rP({
    when: e,
    delay: t,
    delayChildren: n,
    staggerChildren: r,
    staggerDirection: s,
    repeat: i,
    repeatType: o,
    repeatDelay: a,
    from: c,
    elapsed: l,
    ...u
}) {
    return !!Object.keys(u).length
}
const Qy = (e, t, n, r = {}, s, i) => o => {
    const a = Hy(r, e) || {},
        c = a.delay || r.delay || 0;
    let {
        elapsed: l = 0
    } = r;
    l = l - rn(c);
    const u = {
        keyframes: Array.isArray(n) ? n : [null, n],
        ease: "easeOut",
        velocity: t.getVelocity(),
        ...a,
        delay: -l,
        onUpdate: d => {
            t.set(d), a.onUpdate && a.onUpdate(d)
        },
        onComplete: () => {
            o(), a.onComplete && a.onComplete()
        },
        name: e,
        motionValue: t,
        element: i ? void 0 : s
    };
    rP(a) || Object.assign(u, nP(e, u)), u.duration && (u.duration = rn(u.duration)), u.repeatDelay && (u.repeatDelay = rn(u.repeatDelay)), u.from !== void 0 && (u.keyframes[0] = u.from);
    let f = !1;
    if ((u.type === !1 || u.duration === 0 && !u.repeatDelay) && (u.duration = 0, u.delay === 0 && (f = !0)), (kn.instantAnimations || kn.skipAnimations) && (f = !0, u.duration = 0, u.delay = 0), u.allowFlatten = !a.type && !a.ease, f && !i && t.get() !== void 0) {
        const d = XI(u.keyframes, a);
        if (d !== void 0) {
            $n.update(() => {
                u.onUpdate(d), u.onComplete()
            });
            return
        }
    }
    return a.isSync ? new cu(u) : new aI(u)
};

function sP({
    protectedKeys: e,
    needsAnimating: t
}, n) {
    const r = e.hasOwnProperty(n) && t[n] !== !0;
    return t[n] = !1, r
}

function iP(e, t, {
    delay: n = 0,
    transitionOverride: r,
    type: s
} = {}) {
    let {
        transition: i = e.getDefaultTransition(),
        transitionEnd: o,
        ...a
    } = t;
    r && (i = r);
    const c = [],
        l = s && e.animationState && e.animationState.getState()[s];
    for (const u in a) {
        const f = e.getValue(u, e.latestValues[u] ? ? null),
            d = a[u];
        if (d === void 0 || l && sP(l, u)) continue;
        const h = {
                delay: n,
                ...Hy(i || {}, u)
            },
            m = f.get();
        if (m !== void 0 && !f.isAnimating && !Array.isArray(d) && d === m && !h.velocity) continue;
        let p = !1;
        if (window.MotionHandoffAnimation) {
            const y = YI(e);
            if (y) {
                const w = window.MotionHandoffAnimation(y, u, $n);
                w !== null && (h.startTime = w, p = !0)
            }
        }
        KI(e, u), f.start(Qy(u, f, d, e.shouldReduceMotion && Uy.has(u) ? {
            type: !1
        } : h, e, p));
        const _ = f.animation;
        _ && c.push(_)
    }
    return o && Promise.all(c).then(() => {
        $n.update(() => {
            o && qI(e, o)
        })
    }), c
}

function oP({
    top: e,
    left: t,
    right: n,
    bottom: r
}) {
    return {
        x: {
            min: t,
            max: n
        },
        y: {
            min: e,
            max: r
        }
    }
}

function aP(e, t) {
    if (!t) return e;
    const n = t({
            x: e.left,
            y: e.top
        }),
        r = t({
            x: e.right,
            y: e.bottom
        });
    return {
        top: n.y,
        left: n.x,
        bottom: r.y,
        right: r.x
    }
}

function cP(e, t) {
    return oP(aP(e.getBoundingClientRect(), t))
}
const Jd = {
        animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"]
    },
    Jc = {};
for (const e in Jd) Jc[e] = {
    isEnabled: t => Jd[e].some(n => !!t[n])
};
const Xd = () => ({
        min: 0,
        max: 0
    }),
    pu = () => ({
        x: Xd(),
        y: Xd()
    }),
    lP = typeof window < "u",
    Xc = {
        current: null
    },
    Zy = {
        current: !1
    };

function uP() {
    if (Zy.current = !0, !!lP)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)"),
                t = () => Xc.current = e.matches;
            e.addEventListener("change", t), t()
        } else Xc.current = !1
}

function fP(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}

function dP(e) {
    return typeof e == "string" || Array.isArray(e)
}
const hP = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
    pP = ["initial", ...hP];

function ev(e) {
    return fP(e.animate) || pP.some(t => dP(e[t]))
}

function mP(e) {
    return !!(ev(e) || e.variants)
}

function gP(e, t, n) {
    for (const r in t) {
        const s = t[r],
            i = n[r];
        if (ht(s)) e.addValue(r, s);
        else if (ht(i)) e.addValue(r, pi(s, {
            owner: e
        }));
        else if (i !== s)
            if (e.hasValue(r)) {
                const o = e.getValue(r);
                o.liveStyle === !0 ? o.jump(s) : o.hasAnimated || o.set(s)
            } else {
                const o = e.getStaticValue(r);
                e.addValue(r, pi(o !== void 0 ? o : s, {
                    owner: e
                }))
            }
    }
    for (const r in n) t[r] === void 0 && e.removeValue(r);
    return t
}
const Qd = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
class tv {
    scrapeMotionValuesFromProps(t, n, r) {
        return {}
    }
    constructor({
        parent: t,
        props: n,
        presenceContext: r,
        reducedMotionConfig: s,
        blockInitialAnimation: i,
        visualState: o
    }, a = {}) {
        this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map, this.KeyframeResolver = lu, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
            this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }, this.renderScheduledAt = 0, this.scheduleRender = () => {
            const d = kt.now();
            this.renderScheduledAt < d && (this.renderScheduledAt = d, $n.render(this.render, !1, !0))
        };
        const {
            latestValues: c,
            renderState: l
        } = o;
        this.latestValues = c, this.baseTarget = { ...c
        }, this.initialValues = n.initial ? { ...c
        } : {}, this.renderState = l, this.parent = t, this.props = n, this.presenceContext = r, this.depth = t ? t.depth + 1 : 0, this.reducedMotionConfig = s, this.options = a, this.blockInitialAnimation = !!i, this.isControllingVariants = ev(n), this.isVariantNode = mP(n), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(t && t.current);
        const {
            willChange: u,
            ...f
        } = this.scrapeMotionValuesFromProps(n, {}, this);
        for (const d in f) {
            const h = f[d];
            c[d] !== void 0 && ht(h) && h.set(c[d], !1)
        }
    }
    mount(t) {
        this.current = t, mi.set(t, this), this.projection && !this.projection.instance && this.projection.mount(t), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((n, r) => this.bindToMotionValue(r, n)), Zy.current || uP(), this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : Xc.current, this.parent && this.parent.children.add(this), this.update(this.props, this.presenceContext)
    }
    unmount() {
        this.projection && this.projection.unmount(), Vc(this.notifyUpdate), Vc(this.render), this.valueSubscriptions.forEach(t => t()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent && this.parent.children.delete(this);
        for (const t in this.events) this.events[t].clear();
        for (const t in this.features) {
            const n = this.features[t];
            n && (n.unmount(), n.isMounted = !1)
        }
        this.current = null
    }
    bindToMotionValue(t, n) {
        this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
        const r = Ps.has(t);
        r && this.onBindTransform && this.onBindTransform();
        const s = n.on("change", a => {
                this.latestValues[t] = a, this.props.onUpdate && $n.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = !0)
            }),
            i = n.on("renderRequest", this.scheduleRender);
        let o;
        window.MotionCheckAppearSync && (o = window.MotionCheckAppearSync(this, t, n)), this.valueSubscriptions.set(t, () => {
            s(), i(), o && o(), n.owner && n.stop()
        })
    }
    sortNodePosition(t) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== t.type ? 0 : this.sortInstanceNodePosition(this.current, t.current)
    }
    updateFeatures() {
        let t = "animation";
        for (t in Jc) {
            const n = Jc[t];
            if (!n) continue;
            const {
                isEnabled: r,
                Feature: s
            } = n;
            if (!this.features[t] && s && r(this.props) && (this.features[t] = new s(this)), this.features[t]) {
                const i = this.features[t];
                i.isMounted ? i.update() : (i.mount(), i.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : pu()
    }
    getStaticValue(t) {
        return this.latestValues[t]
    }
    setStaticValue(t, n) {
        this.latestValues[t] = n
    }
    update(t, n) {
        (t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = t, this.prevPresenceContext = this.presenceContext, this.presenceContext = n;
        for (let r = 0; r < Qd.length; r++) {
            const s = Qd[r];
            this.propEventSubscriptions[s] && (this.propEventSubscriptions[s](), delete this.propEventSubscriptions[s]);
            const i = "on" + s,
                o = t[i];
            o && (this.propEventSubscriptions[s] = this.on(s, o))
        }
        this.prevMotionValues = gP(this, this.scrapeMotionValuesFromProps(t, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(t) {
        return this.props.variants ? this.props.variants[t] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(t) {
        const n = this.getClosestVariantNode();
        if (n) return n.variantChildren && n.variantChildren.add(t), () => n.variantChildren.delete(t)
    }
    addValue(t, n) {
        const r = this.values.get(t);
        n !== r && (r && this.removeValue(t), this.bindToMotionValue(t, n), this.values.set(t, n), this.latestValues[t] = n.get())
    }
    removeValue(t) {
        this.values.delete(t);
        const n = this.valueSubscriptions.get(t);
        n && (n(), this.valueSubscriptions.delete(t)), delete this.latestValues[t], this.removeValueFromRenderState(t, this.renderState)
    }
    hasValue(t) {
        return this.values.has(t)
    }
    getValue(t, n) {
        if (this.props.values && this.props.values[t]) return this.props.values[t];
        let r = this.values.get(t);
        return r === void 0 && n !== void 0 && (r = pi(n === null ? void 0 : n, {
            owner: this
        }), this.addValue(t, r)), r
    }
    readValue(t, n) {
        let r = this.latestValues[t] !== void 0 || !this.current ? this.latestValues[t] : this.getBaseTargetFromProps(this.props, t) ? ? this.readValueFromInstance(this.current, t, this.options);
        return r != null && (typeof r == "string" && (iy(r) || oy(r)) ? r = parseFloat(r) : !RI(r) && Os.test(n) && (r = zy(t, n)), this.setBaseTarget(t, ht(r) ? r.get() : r)), ht(r) ? r.get() : r
    }
    setBaseTarget(t, n) {
        this.baseTarget[t] = n
    }
    getBaseTarget(t) {
        var i;
        const {
            initial: n
        } = this.props;
        let r;
        if (typeof n == "string" || typeof n == "object") {
            const o = Xy(this.props, n, (i = this.presenceContext) == null ? void 0 : i.custom);
            o && (r = o[t])
        }
        if (n && r !== void 0) return r;
        const s = this.getBaseTargetFromProps(this.props, t);
        return s !== void 0 && !ht(s) ? s : this.initialValues[t] !== void 0 && r === void 0 ? void 0 : this.baseTarget[t]
    }
    on(t, n) {
        return this.events[t] || (this.events[t] = new ay), this.events[t].add(n)
    }
    notify(t, ...n) {
        this.events[t] && this.events[t].notify(...n)
    }
    scheduleRenderMicrotask() {
        xI.render(this.render)
    }
}
class nv extends tv {
    constructor() {
        super(...arguments), this.KeyframeResolver = wI
    }
    sortInstanceNodePosition(t, n) {
        return t.compareDocumentPosition(n) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(t, n) {
        return t.style ? t.style[n] : void 0
    }
    removeValueFromRenderState(t, {
        vars: n,
        style: r
    }) {
        delete n[t], delete r[t]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(), delete this.childSubscription);
        const {
            children: t
        } = this.props;
        ht(t) && (this.childSubscription = t.on("change", n => {
            this.current && (this.current.textContent = `${n}`)
        }))
    }
}
const yP = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective"
    },
    vP = Is.length;

function _P(e, t, n) {
    let r = "",
        s = !0;
    for (let i = 0; i < vP; i++) {
        const o = Is[i],
            a = e[o];
        if (a === void 0) continue;
        let c = !0;
        if (typeof a == "number" ? c = a === (o.startsWith("scale") ? 1 : 0) : c = parseFloat(a) === 0, !c || n) {
            const l = Gy(a, fu[o]);
            if (!c) {
                s = !1;
                const u = yP[o] || o;
                r += `${u}(${l}) `
            }
            n && (t[o] = l)
        }
    }
    return r = r.trim(), n ? r = n(t, s ? "" : r) : s && (r = "none"), r
}

function rv(e, t, n) {
    const {
        style: r,
        vars: s,
        transformOrigin: i
    } = e;
    let o = !1,
        a = !1;
    for (const c in t) {
        const l = t[c];
        if (Ps.has(c)) {
            o = !0;
            continue
        } else if (Sy(c)) {
            s[c] = l;
            continue
        } else {
            const u = Gy(l, fu[c]);
            c.startsWith("origin") ? (a = !0, i[c] = u) : r[c] = u
        }
    }
    if (t.transform || (o || n ? r.transform = _P(t, e.transform, n) : r.transform && (r.transform = "none")), a) {
        const {
            originX: c = "50%",
            originY: l = "50%",
            originZ: u = 0
        } = i;
        r.transformOrigin = `${c} ${l} ${u}`
    }
}

function sv(e, {
    style: t,
    vars: n
}, r, s) {
    const i = e.style;
    let o;
    for (o in t) i[o] = t[o];
    s == null || s.applyProjectionStyles(i, r);
    for (o in n) i.setProperty(o, n[o])
}
const bP = {};

function wP(e, {
    layout: t,
    layoutId: n
}) {
    return Ps.has(e) || e.startsWith("origin") || (t || n !== void 0) && (!!bP[e] || e === "opacity")
}

function iv(e, t, n) {
    var i;
    const {
        style: r
    } = e, s = {};
    for (const o in r)(ht(r[o]) || t.style && ht(t.style[o]) || wP(o, e) || ((i = n == null ? void 0 : n.getValue(o)) == null ? void 0 : i.liveStyle) !== void 0) && (s[o] = r[o]);
    return s
}

function SP(e) {
    return window.getComputedStyle(e)
}
class TP extends nv {
    constructor() {
        super(...arguments), this.type = "html", this.renderInstance = sv
    }
    readValueFromInstance(t, n) {
        var r;
        if (Ps.has(n)) return (r = this.projection) != null && r.isProjecting ? qc(n) : LO(t, n); {
            const s = SP(t),
                i = (Sy(n) ? s.getPropertyValue(n) : s[n]) || 0;
            return typeof i == "string" ? i.trim() : i
        }
    }
    measureInstanceViewportBox(t, {
        transformPagePoint: n
    }) {
        return cP(t, n)
    }
    build(t, n, r) {
        rv(t, n, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return iv(t, n, r)
    }
}

function EP(e, t) {
    return e in t
}
class xP extends tv {
    constructor() {
        super(...arguments), this.type = "object"
    }
    readValueFromInstance(t, n) {
        if (EP(n, t)) {
            const r = t[n];
            if (typeof r == "string" || typeof r == "number") return r
        }
    }
    getBaseTargetFromProps() {}
    removeValueFromRenderState(t, n) {
        delete n.output[t]
    }
    measureInstanceViewportBox() {
        return pu()
    }
    build(t, n) {
        Object.assign(t.output, n)
    }
    renderInstance(t, {
        output: n
    }) {
        Object.assign(t, n)
    }
    sortInstanceNodePosition() {
        return 0
    }
}
const CP = {
        offset: "stroke-dashoffset",
        array: "stroke-dasharray"
    },
    AP = {
        offset: "strokeDashoffset",
        array: "strokeDasharray"
    };

function RP(e, t, n = 1, r = 0, s = !0) {
    e.pathLength = 1;
    const i = s ? CP : AP;
    e[i.offset] = ie.transform(-r);
    const o = ie.transform(t),
        a = ie.transform(n);
    e[i.array] = `${o} ${a}`
}

function OP(e, {
    attrX: t,
    attrY: n,
    attrScale: r,
    pathLength: s,
    pathSpacing: i = 1,
    pathOffset: o = 0,
    ...a
}, c, l, u) {
    if (rv(e, a, l), c) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style, e.style = {};
    const {
        attrs: f,
        style: d
    } = e;
    f.transform && (d.transform = f.transform, delete f.transform), (d.transform || f.transformOrigin) && (d.transformOrigin = f.transformOrigin ? ? "50% 50%", delete f.transformOrigin), d.transform && (d.transformBox = (u == null ? void 0 : u.transformBox) ? ? "fill-box", delete f.transformBox), t !== void 0 && (f.x = t), n !== void 0 && (f.y = n), r !== void 0 && (f.scale = r), s !== void 0 && RP(f, s, i, o, !1)
}
const ov = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]),
    IP = e => typeof e == "string" && e.toLowerCase() === "svg";

function PP(e, t, n, r) {
    sv(e, t, void 0, r);
    for (const s in t.attrs) e.setAttribute(ov.has(s) ? s : hu(s), t.attrs[s])
}

function MP(e, t, n) {
    const r = iv(e, t, n);
    for (const s in e)
        if (ht(e[s]) || ht(t[s])) {
            const i = Is.indexOf(s) !== -1 ? "attr" + s.charAt(0).toUpperCase() + s.substring(1) : s;
            r[i] = e[s]
        }
    return r
}
class kP extends nv {
    constructor() {
        super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = pu
    }
    getBaseTargetFromProps(t, n) {
        return t[n]
    }
    readValueFromInstance(t, n) {
        if (Ps.has(n)) {
            const r = Ky(n);
            return r && r.default || 0
        }
        return n = ov.has(n) ? n : hu(n), t.getAttribute(n)
    }
    scrapeMotionValuesFromProps(t, n, r) {
        return MP(t, n, r)
    }
    build(t, n, r) {
        OP(t, n, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(t, n, r, s) {
        PP(t, n, r, s)
    }
    mount(t) {
        this.isSVGTag = IP(t.tagName), super.mount(t)
    }
}

function $P(e) {
    const t = {
            presenceContext: null,
            props: {},
            visualState: {
                renderState: {
                    transform: {},
                    transformOrigin: {},
                    style: {},
                    vars: {},
                    attrs: {}
                },
                latestValues: {}
            }
        },
        n = Yy(e) && !CI(e) ? new kP(t) : new TP(t);
    n.mount(e), mi.set(e, n)
}

function DP(e) {
    const t = {
            presenceContext: null,
            props: {},
            visualState: {
                renderState: {
                    output: {}
                },
                latestValues: {}
            }
        },
        n = new xP(t);
    n.mount(e), mi.set(e, n)
}

function jP(e, t, n) {
    const r = ht(e) ? e : pi(e);
    return r.start(Qy("", r, t, n)), r.animation
}

function VP(e, t) {
    return ht(e) || typeof e == "number" || typeof e == "string" && !du(t)
}

function av(e, t, n, r) {
    const s = [];
    if (VP(e, t)) s.push(jP(e, du(t) && t.default || t, n && (n.default || n)));
    else {
        const i = Jy(e, t, r),
            o = i.length;
        for (let a = 0; a < o; a++) {
            const c = i[a],
                l = c instanceof Element ? $P : DP;
            mi.has(c) || l(c);
            const u = mi.get(c),
                f = { ...n
                };
            "delay" in f && typeof f.delay == "function" && (f.delay = f.delay(a, o)), s.push(...iP(u, { ...t,
                transition: f
            }, {}))
        }
    }
    return s
}

function LP(e, t, n) {
    const r = [];
    return DI(e, t, n, {
        spring: hi
    }).forEach(({
        keyframes: i,
        transition: o
    }, a) => {
        r.push(...av(a, i, o))
    }), r
}

function FP(e) {
    return Array.isArray(e) && e.some(Array.isArray)
}

function NP(e) {
    function t(n, r, s) {
        let i = [];
        return FP(n) ? i = LP(n, r, e) : i = av(n, r, s, e), new lI(i)
    }
    return t
}
const Zd = NP(),
    It = {
        light: {
            key: "light",
            background: "#f8f8f7",
            foreground: "#140700",
            mid: "#5e5855"
        },
        alt: {
            key: "alt",
            background: "#ffffff",
            foreground: "#000000",
            mid: "#5e5855"
        },
        dark: {
            key: "dark",
            background: "#140700",
            foreground: "#f8f8f7",
            mid: "#d0d0c8"
        }
    },
    eh = {
        index: "light",
        "arts-culture": "light",
        "case-studies": "dark",
        "case-studies-slug": "dark",
        programs: "light",
        "programs-slug": "light"
    };
let Xt;
const mu = () => {
        const e = xl(),
            t = bs("_theme", () => eh[e.name] || "light"),
            n = bs("themeColor", () => (eh[e.name] || "light") === "dark" ? "#000" : "#fff");
        return {
            value: le({
                get() {
                    return {
                        meta: n,
                        ...It[t.value]
                    }
                },
                set(i) {
                    if (It[i] && (t.value = i, Xt = Xt || (document == null ? void 0 : document.querySelector(":root")), !!Xt)) {
                        for (const o in It[t.value]) Xt.style.setProperty(`--color-${o}`, It[t.value][o]);
                        n.value = It[t.value].background, Xt.style.setProperty("--color-html", n.value)
                    }
                }
            }),
            tween: (i, {
                duration: o = .5,
                ease: a = [.445, .05, .55, .95]
            } = {}) => {
                if (!It[i]) return;
                const c = t.value;
                if (t.value = i, Xt = Xt || (document == null ? void 0 : document.querySelector(":root")), !!Xt) {
                    for (const l in It[i]) Zd(It[c][l], It[i][l], {
                        duration: o,
                        ease: a,
                        onUpdate: u => {
                            Xt.style.setProperty(`--color-${l}`, u)
                        }
                    });
                    Zd(It[c].background, It[i].background, {
                        duration: o,
                        ease: a,
                        onUpdate: l => {
                            Xt.style.setProperty("--color-html", l)
                        }
                    }), n.value = It[i].background
                }
            }
        }
    },
    BP = {
        class: "header"
    },
    HP = ["aria-label", "aria-expanded", "aria-controls"],
    UP = ["state"],
    qP = {
        __name: "AppHeader",
        setup(e) {
            const t = bs("menuOpen", () => !1),
                n = de(!1);
            Rt(() => {
                const m = /iPad|iPhone|iPod/.test(navigator.userAgent),
                    p = /^((?!chrome|android).)*safari/i.test(navigator.userAgent);
                n.value = m && p
            }), Xe(t, m => {
                m ? (document.body.style.overflow = "hidden", o = hA("Escape", () => {
                    open.value = !1
                }), c.value = !1) : (document.body.style.overflow = "", o == null || o())
            });
            const r = xl();
            DR({
                escape: () => {
                    r.name.includes("story-slug") || (t.value = !1)
                },
                m: () => {
                    r.name.includes("story-slug") || (t.value ? i.value.close() : t.value = !0)
                }
            });
            const s = at(),
                i = de(null);
            s.beforeEach((m, p) => {
                var _, y;
                (_ = m.name) != null && _.includes("story-slug") || (y = p.name) != null && y.includes("story-slug") || (t.value = !1)
            });
            let o, a = 0;
            const c = de(!1),
                l = {
                    up: 1,
                    down: 1
                },
                u = de(!0);

            function f() {
                if (t.value) return;
                const m = window.pageYOffset || document.documentElement.scrollTop;
                u.value = m === 0, m > a + l.down ? c.value = !0 : m < a - l.up && (c.value = !1), a = m > 0 ? m : 0
            }
            Rt(() => {
                window.addEventListener("scroll", f, {
                    passive: !0
                })
            }), ar(() => {
                window.removeEventListener("scroll", f)
            });
            const d = mu(),
                h = bs("themeColor", () => "#fff");
            return $i(() => {
                t.value ? h.value = "#0f0f0f" : setTimeout(() => {
                    t.value || (h.value = d.value.background)
                }, 330)
            }), (m, p) => {
                const _ = Ui,
                    y = _a,
                    w = MR;
                return ne(), ye("header", {
                    class: Cn(["app-header", {
                        "header--hidden": K(c),
                        "header--at-top": K(u),
                        "header--ios-safari": K(n)
                    }])
                }, [re("nav", BP, [ae(y, {
                    class: "logo",
                    to: "/",
                    "aria-label": "go to homepage"
                }, {
                    default: Fe(() => [ae(_, {
                        name: "logo"
                    })]),
                    _: 1
                }), re("button", {
                    class: "menu-btn",
                    "aria-label": K(t) ? "close menu" : "open menu",
                    "aria-expanded": K(t),
                    "aria-controls": K(t) ? "menu" : null,
                    onClick: p[0] || (p[0] = g => t.value = !K(t))
                }, [(ne(), ye("svg", {
                    viewBox: "0 0 21 16",
                    state: K(t) ? "cross" : "burger"
                }, p[1] || (p[1] = [re("rect", {
                    y: "3",
                    width: "21",
                    height: "2"
                }, null, -1), re("rect", {
                    y: "11",
                    width: "21",
                    height: "2"
                }, null, -1)]), 8, UP))], 8, HP)]), ae(Tp, {
                    name: "menu"
                }, {
                    default: Fe(() => [K(t) ? (ne(), Ke(w, {
                        key: 0,
                        ref_key: "menu",
                        ref: i,
                        class: "menu"
                    }, null, 512)) : rr("", !0)]),
                    _: 1
                })], 2)
            }
        }
    },
    WP = un(qP, [
        ["__scopeId", "data-v-68f42b3d"]
    ]),
    cv = (e = "RouteProvider") => Dt({
        name: e,
        props: {
            route: {
                type: Object,
                required: !0
            },
            vnode: Object,
            vnodeRef: Object,
            renderKey: String,
            trackRootNodes: Boolean
        },
        setup(t) {
            const n = t.renderKey,
                r = t.route,
                s = {};
            for (const i in t.route) Object.defineProperty(s, i, {
                get: () => n === t.renderKey ? t.route[i] : r[i],
                enumerable: !0
            });
            return Rr(Vi, Tn(s)), () => t.vnode ? dt(t.vnode, {
                ref: t.vnodeRef
            }) : t.vnode
        }
    }),
    KP = cv(),
    th = new WeakMap,
    zP = Dt({
        name: "NuxtPage",
        inheritAttrs: !1,
        props: {
            name: {
                type: String
            },
            transition: {
                type: [Boolean, Object],
                default: void 0
            },
            keepalive: {
                type: [Boolean, Object],
                default: void 0
            },
            route: {
                type: Object
            },
            pageKey: {
                type: [Function, String],
                default: null
            }
        },
        setup(e, {
            attrs: t,
            slots: n,
            expose: r
        }) {
            const s = xe(),
                i = de(),
                o = tt(Vi, null);
            let a;
            r({
                pageRef: i
            });
            const c = tt(yw, null);
            let l;
            const u = s.deferHydration();
            if (s.isHydrating) {
                const d = s.hooks.hookOnce("app:error", u);
                at().beforeEach(d)
            }
            e.pageKey && Xe(() => e.pageKey, (d, h) => {
                d !== h && s.callHook("page:loading:start")
            });
            let f = !1; {
                const d = at().beforeResolve(() => {
                    f = !1
                });
                ar(() => {
                    d()
                })
            }
            return () => dt(vm, {
                name: e.name,
                route: e.route,
                ...t
            }, {
                default: d => {
                    const h = YP(o, d.route, d.Component),
                        m = o && o.matched.length === d.route.matched.length;
                    if (!d.Component) {
                        if (l && !m) return l;
                        u();
                        return
                    }
                    if (l && c && !c.isCurrent(d.route)) return l;
                    if (h && o && (!c || c != null && c.isCurrent(o))) return m ? l : null;
                    const p = Oc(d, e.pageKey),
                        _ = JP(o, d.route, d.Component);
                    !s.isHydrating && a === p && !_ && In(() => {
                        f = !0, s.callHook("page:loading:end")
                    }), a = p;
                    const y = !!(e.transition ? ? d.route.meta.pageTransition ? ? _c),
                        w = y && GP([e.transition, d.route.meta.pageTransition, _c, {
                            onAfterLeave() {
                                delete s._runningTransition, s.callHook("page:transition:finish", d.Component)
                            }
                        }]),
                        g = e.keepalive ? ? d.route.meta.keepalive ? ? Qb;
                    return l = YS(y && w, _S(g, dt(dp, {
                        suspensible: !0,
                        onPending: () => {
                            y && (s._runningTransition = !0), s.callHook("page:start", d.Component)
                        },
                        onResolve: () => {
                            In(() => s.callHook("page:finish", d.Component).then(() => {
                                if (!f && !_) return f = !0, s.callHook("page:loading:end")
                            }).finally(u))
                        }
                    }, {
                        default: () => {
                            const v = {
                                key: p || void 0,
                                vnode: n.default ? XP(n.default, d) : d.Component,
                                route: d.route,
                                renderKey: p || void 0,
                                trackRootNodes: y,
                                vnodeRef: i
                            };
                            if (!g) return dt(KP, v);
                            const b = d.Component.type,
                                C = b;
                            let P = th.get(C);
                            return P || (P = cv(b.name || b.__name), th.set(C, P)), dt(P, v)
                        }
                    }))).default(), l
                }
            })
        }
    });

function GP(e) {
    const t = e.filter(Boolean).map(n => ({ ...n,
        onAfterLeave: n.onAfterLeave ? Ml(n.onAfterLeave) : void 0
    }));
    return ji(...t)
}

function YP(e, t, n) {
    if (!e) return !1;
    const r = t.matched.findIndex(s => {
        var i;
        return ((i = s.components) == null ? void 0 : i.default) === (n == null ? void 0 : n.type)
    });
    return !r || r === -1 ? !1 : t.matched.slice(0, r).some((s, i) => {
        var o, a, c;
        return ((o = s.components) == null ? void 0 : o.default) !== ((c = (a = e.matched[i]) == null ? void 0 : a.components) == null ? void 0 : c.default)
    }) || n && Oc({
        route: t,
        Component: n
    }) !== Oc({
        route: e,
        Component: n
    })
}

function JP(e, t, n) {
    return e ? t.matched.findIndex(s => {
        var i;
        return ((i = s.components) == null ? void 0 : i.default) === (n == null ? void 0 : n.type)
    }) < t.matched.length - 1 : !1
}

function XP(e, t) {
    const n = e(t);
    return n.length === 1 ? dt(n[0]) : dt(Me, void 0, n)
}
const QP = {
        class: "grid",
        theme: "dark"
    },
    ZP = {
        class: "nav"
    },
    eM = {
        class: "links"
    },
    tM = ["href"],
    nM = {
        class: "links mobile-only"
    },
    rM = ["href"],
    sM = {
        class: "socials"
    },
    iM = {
        __name: "AppFooter",
        async setup(e) {
            let t, n;
            const {
                data: r,
                fetchFooterData: s
            } = ry();
            [t, n] = Ts(() => s()), await t, n();
            async function i(o) {
                const a = o.target.getAttribute("href");
                if (a && a.includes("@")) {
                    const c = a.replace("mailto:", "");
                    await navigator.clipboard.writeText(c), o.target.classList.add("copied"), setTimeout(() => {
                        o.target.classList.remove("copied")
                    }, 2e3)
                } else a && (a.startsWith("/") ? Cl(a) : window.open(a, "_blank", "noopener,noreferrer"))
            }
            return (o, a) => {
                const c = _a,
                    l = Qg,
                    u = Gl,
                    f = ny,
                    d = zl;
                return ne(), ye("footer", QP, [re("div", ZP, [re("nav", null, [ae(c, {
                    to: "/case-studies"
                }, {
                    default: Fe(() => a[0] || (a[0] = [ot("Case Studies")])),
                    _: 1,
                    __: [0]
                }), ae(c, {
                    to: "/programs"
                }, {
                    default: Fe(() => a[1] || (a[1] = [ot("Programs")])),
                    _: 1,
                    __: [1]
                }), ae(c, {
                    to: "/arts-culture"
                }, {
                    default: Fe(() => a[2] || (a[2] = [ot("Arts & Culture")])),
                    _: 1,
                    __: [2]
                })]), re("div", eM, [K(r).cta ? (ne(), ye(Me, {
                    key: 0
                }, [K(r).cta.ctaType === "copy action" ? (ne(), Ke(l, {
                    key: 0,
                    class: "head__btn",
                    to: K(r).cta.copy,
                    success: K(r).cta.success
                }, {
                    default: Fe(() => [ot(Je(K(r).cta.label), 1)]),
                    _: 1
                }, 8, ["to", "success"])) : K(r).cta.ctaType === "direct link" ? (ne(), Ke(u, {
                    key: 1,
                    to: K(r).cta.link
                }, {
                    default: Fe(() => [ot(Je(K(r).cta.label), 1)]),
                    _: 1
                }, 8, ["to"])) : rr("", !0)], 64)) : rr("", !0), (ne(!0), ye(Me, null, vr(K(r).links, h => (ne(), ye("button", {
                    key: h.url,
                    href: h.url,
                    class: "linkBtn desktop-only",
                    onClick: oi(i, ["prevent"])
                }, Je(h.label), 9, tM))), 128))])]), ae(f, {
                    class: "newsletter"
                }), re("div", nM, [(ne(!0), ye(Me, null, vr(K(r).links, h => (ne(), ye("button", {
                    key: h.url,
                    class: "linkBtn",
                    href: h.url,
                    onClick: oi(i, ["prevent"])
                }, Je(h.label), 9, rM))), 128))]), re("div", sM, [(ne(!0), ye(Me, null, vr(K(r).socials, h => (ne(), Ke(d, {
                    key: h.url,
                    to: h.url,
                    target: "_blank"
                }, {
                    default: Fe(() => [ot(Je(h.label), 1)]),
                    _: 2
                }, 1032, ["to"]))), 128))])])
            }
        }
    },
    oM = un(iM, [
        ["__scopeId", "data-v-1f973d3b"]
    ]);

function aM() {
    const e = on `*[ _type == "site-settings"][0]{
    name,
    shortName,
    description,
    icon,
    ogImage,
  }`,
        t = Gt(),
        {
            status: n,
            data: r,
            execute: s
        } = jt("ogmeta", () => t.fetch(e), {
            immediate: !1,
            getCachedData: (o, a) => {
                const {
                    data: c
                } = jn(o);
                return a.isHydrating ? a.payload.data[o] : c.value || a.static.data[o]
            }
        });
    async function i() {
        n.value === "idle" && await s()
    }
    return {
        data: r,
        fetchOgMeta: i
    }
}
const cM = {
        class: "root"
    },
    lM = {
        __name: "app",
        async setup(e) {
            let t, n;
            const r = mu(),
                {
                    fetchOgMeta: s
                } = aM();
            return [t, n] = Ts(() => s()), await t, n(), Qw({
                htmlAttrs: {
                    lang: "en"
                },
                title: "COLLINS",
                meta: [{
                    name: "theme-color",
                    content: () => r.value.value.meta.value
                }]
            }), (i, o) => {
                const a = WP,
                    c = zP,
                    l = oM;
                return ne(), ye("div", cM, [ae(a), re("main", null, [ae(c)]), ae(l)])
            }
        }
    },
    uM = un(lM, [
        ["__scopeId", "data-v-0ec62649"]
    ]),
    fM = {
        theme: "dark"
    },
    dM = {
        class: "page"
    },
    hM = Dt({
        __name: "error",
        props: {
            error: Object
        },
        async setup(e) {
            let t, n;
            const r = mu();
            r.value.value = "dark";
            const {
                data: s
            } = ([t, n] = Ts(() => jt(() => {
                const o = ["Stand by.", "I need to freshen up my girdle.", "The shower is broken. I'll be there soon.", "B apologies for tysops & grammar", "I've been double booked.", "I need to use the washroom. Give me 2 seconds.", "Would you like a tea?"],
                    a = Math.floor(Math.random() * o.length);
                return o[a]
            }, "$SRczhxzGWt")), t = await t, n(), t);

            function i() {
                qp({
                    redirect: "/"
                })
            }
            return (o, a) => {
                const c = Gl;
                return ne(), ye("div", fM, [re("div", dM, [re("h1", null, Je(e.error.statusCode), 1), re("p", null, Je(K(s)), 1), ae(c, {
                    onClick: i
                }, {
                    default: Fe(() => a[0] || (a[0] = [ot("Home")])),
                    _: 1,
                    __: [0]
                })])])
            }
        }
    }),
    pM = un(hM, [
        ["__scopeId", "data-v-57bfd391"]
    ]),
    mM = {
        key: 0
    },
    nh = {
        __name: "nuxt-root",
        setup(e) {
            const t = () => null,
                n = xe(),
                r = n.deferHydration();
            if (n.isHydrating) {
                const l = n.hooks.hookOnce("app:error", r);
                at().beforeEach(l)
            }
            const s = !1;
            Rr(Vi, xl()), n.hooks.callHookWith(l => l.map(u => u()), "vue:setup");
            const i = ca(),
                o = !1,
                a = /bot\b|chrome-lighthouse|facebookexternalhit|google\b/i;
            Hh((l, u, f) => {
                if (n.hooks.callHook("vue:error", l, u, f).catch(d => console.error("[nuxt] Error in `vue:error` hook", d)), a.test(navigator.userAgent)) return n.hooks.callHook("app:error", l), console.error(`[nuxt] Not rendering error page for bot with user agent \`${navigator.userAgent}\`:`, l), !1;
                if (Wp(l) && (l.fatal || l.unhandled)) return n.runWithContext(() => gr(l)), !1
            });
            const c = !1;
            return (l, u) => (ne(), Ke(dp, {
                onResolve: K(r)
            }, {
                default: Fe(() => [K(o) ? (ne(), ye("div", mM)) : K(i) ? (ne(), Ke(K(pM), {
                    key: 1,
                    error: K(i)
                }, null, 8, ["error"])) : K(c) ? (ne(), Ke(K(t), {
                    key: 2,
                    context: K(c)
                }, null, 8, ["context"])) : K(s) ? (ne(), Ke(Wh(K(s)), {
                    key: 3
                })) : (ne(), Ke(K(uM), {
                    key: 4
                }))]),
                _: 1
            }, 8, ["onResolve"]))
        }
    };
let rh; {
    let e;
    rh = async function() {
        var o, a;
        if (e) return e;
        const n = !!(((o = window.__NUXT__) == null ? void 0 : o.serverRendered) ? ? ((a = document.getElementById("__NUXT_DATA__")) == null ? void 0 : a.dataset.ssr) === "true"),
            r = n ? q_(nh) : U_(nh),
            s = iw({
                vueApp: r
            });
        async function i(c) {
            var l;
            await s.callHook("app:error", c), (l = s.payload).error || (l.error = er(c))
        }
        r.config.errorHandler = i, s.hook("app:suspense:resolve", () => {
            r.config.errorHandler === i && (r.config.errorHandler = void 0)
        }), !n && df.id && s.hook("app:suspense:resolve", () => {
            var c;
            (c = document.getElementById(df.id)) == null || c.remove()
        });
        try {
            await cw(s, JC)
        } catch (c) {
            i(c)
        }
        try {
            await s.hooks.callHook("app:created", r), await s.hooks.callHook("app:beforeMount", r), r.mount(nw), await s.hooks.callHook("app:mounted", r), await In()
        } catch (c) {
            i(c)
        }
        return r
    }, e = rh().catch(t => {
        throw console.error("Error while mounting app:", t), t
    })
}
export {
    jA as $, AA as A, de as B, Rt as C, le as D, at as E, Me as F, In as G, ar as H, Ui as I, Cn as J, DR as K, Zd as L, ki as M, xM as N, zl as O, _A as P, TA as Q, _a as R, Wh as S, SA as T, EA as U, PM as V, bs as W, xA as X, ce as Y, IM as Z, cR as _, re as a, Vi as a0, SI as a1, qC as a2, _M as a3, bM as a4, Xe as a5, i0 as a6, SM as a7, Be as a8, oi as a9, cy as aA, OO as aB, $y as aC, Lr as aD, As as aE, Ko as aF, KO as aG, ty as aH, ig as aI, AM as aJ, Mu as aK, dR as aL, V_ as aa, wM as ab, lA as ac, wA as ad, RM as ae, Tp as af, yM as ag, OM as ah, Vr as ai, CA as aj, Ut as ak, GC as al, xe as am, EM as an, fs as ao, g0 as ap, dt as aq, Oo as ar, vM as as, vA as at, $i as au, VR as av, Yy as aw, $n as ax, Vc as ay, Ql as az, Ke as b, ye as c, Dt as d, rr as e, un as f, on as g, Gt as h, jt as i, jn as j, mu as k, TM as l, K as m, ae as n, ne as o, zP as p, Fe as q, vr as r, ea as s, Je as t, cr as u, ot as v, Ts as w, Gl as x, Qg as y, xl as z
};