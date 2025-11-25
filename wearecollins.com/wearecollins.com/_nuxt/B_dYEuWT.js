function s(t, r) {
    return (t % r + r) % r
}

function u(t, r, f, n, o, c = !1) {
    return c && (t = Math.min(f, Math.max(r, t))), (t - r) / (f - r) * (o - n) + n
}

function a(t, r, f) {
    return t < r ? r : t > f ? f : t
}
export {
    u as a, a as c, s as m
};