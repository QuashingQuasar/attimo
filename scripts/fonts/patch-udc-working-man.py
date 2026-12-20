"""Add real accented glyphs to UDC Working Man Sans (Regular, Light, Rough).

The shipped fonts (Fontself Maker 1.003) have no accent glyphs: the cmap maps
every accented Latin-1 letter to its bare base letter (Ä -> A, Ø -> O, é -> e)
and has no Æ æ Œ œ ß at all. This script builds the missing glyphs from each
font's own shapes, so the marks carry that weight's hand-drawn texture:

  dieresis   two copies of `period`
  acute/grave `quotesingle`, rotated
  circumflex two rotated `quotesingle`
  ring       `period` scaled up, minus a smaller `period`
  cedilla    `comma`, hung under the letter
  tilde      `S`, turned on its side and flattened
  Ø ø        O/o + `slash`
  Æ æ Œ œ    left half of A/O joined to E
  ß          S S (the all-caps spelling)
  Polish     ć ń ś ź (acute), ż (one dot of the dieresis), ą ę (ogonek) and
             ł (stroke). The ogonek and the stroke are drawn as rounded
             strokes at each weight's stem thickness (shapes approved by
             Gilles on 20 Dec 2026); the others reuse the marks above.
  Czech      č ď ě ň ř š ť ž (caron: the circumflex legs flipped into a V;
             the font's lowercase are small capitals, so ď ť take the same
             V caron as Ď Ť) and ů (the ring above).

New glyphs are appended to the glyph order, the cmap is repointed to them, and
the base letter's kerning is copied so spacing is unchanged.

The untouched foundry files live in fonts-src/udc-working-man-sans/ (not
served). Always patch from those, never from public/fonts (already patched).

Usage, from the repo root:
  for n in UDC_Working_Man_Sans UDC_Working_Man_Sans_Light UDC_Working_Man_Sans_Rough; do
    uv run --with fonttools --with skia-pathops python scripts/fonts/patch-udc-working-man.py \
      fonts-src/udc-working-man-sans/$n.otf public/fonts/$n.otf
  done
"""
import math
import sys

import pathops
from fontTools.misc.transform import Transform
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.t2CharStringPen import T2CharStringPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

# name -> (codepoint, base glyph, mark)
DIACRITICS = {}
for base, uc, lc in [
    ("A", 0xC4, 0xE4), ("E", 0xCB, 0xEB), ("I", 0xCF, 0xEF),
    ("O", 0xD6, 0xF6), ("U", 0xDC, 0xFC), ("Y", 0x178, 0xFF),
]:
    DIACRITICS[base + "dieresis"] = (uc, base, "dieresis")
    DIACRITICS[base.lower() + "dieresis"] = (lc, base.lower(), "dieresis")
for mark, table in {
    "acute": [("A", 0xC1, 0xE1), ("E", 0xC9, 0xE9), ("I", 0xCD, 0xED),
              ("O", 0xD3, 0xF3), ("U", 0xDA, 0xFA), ("Y", 0xDD, 0xFD)],
    "grave": [("A", 0xC0, 0xE0), ("E", 0xC8, 0xE8), ("I", 0xCC, 0xEC),
              ("O", 0xD2, 0xF2), ("U", 0xD9, 0xF9)],
    "circumflex": [("A", 0xC2, 0xE2), ("E", 0xCA, 0xEA), ("I", 0xCE, 0xEE),
                   ("O", 0xD4, 0xF4), ("U", 0xDB, 0xFB)],
    "tilde": [("A", 0xC3, 0xE3), ("N", 0xD1, 0xF1), ("O", 0xD5, 0xF5)],
    "ring": [("A", 0xC5, 0xE5)],
    "cedilla": [("C", 0xC7, 0xE7)],
    "slash": [("O", 0xD8, 0xF8)],
}.items():
    for base, uc, lc in table:
        DIACRITICS[base + mark] = (uc, base, mark)
        DIACRITICS[base.lower() + mark] = (lc, base.lower(), mark)

# Polish (20 Dec 2026, /pl locale)
for base, uc, lc in [("C", 0x106, 0x107), ("N", 0x143, 0x144), ("S", 0x15A, 0x15B), ("Z", 0x179, 0x17A)]:
    DIACRITICS[base + "acute"] = (uc, base, "acute")
    DIACRITICS[base.lower() + "acute"] = (lc, base.lower(), "acute")
DIACRITICS["Zdotaccent"] = (0x17B, "Z", "dotaccent")
DIACRITICS["zdotaccent"] = (0x17C, "z", "dotaccent")
for base, uc, lc in [("A", 0x104, 0x105), ("E", 0x118, 0x119)]:
    DIACRITICS[base + "ogonek"] = (uc, base, "ogonek")
    DIACRITICS[base.lower() + "ogonek"] = (lc, base.lower(), "ogonek")
DIACRITICS["Lslash"] = (0x141, "L", "lstroke")
DIACRITICS["lslash"] = (0x142, "l", "lstroke")

# Czech (20 Dec 2026, /cz locale)
for base, uc, lc in [("C", 0x10C, 0x10D), ("E", 0x11A, 0x11B), ("N", 0x147, 0x148),
                     ("R", 0x158, 0x159), ("S", 0x160, 0x161), ("Z", 0x17D, 0x17E)]:
    DIACRITICS[base + "caron"] = (uc, base, "caron")
    DIACRITICS[base.lower() + "caron"] = (lc, base.lower(), "caron")
for base, uc, lc in [("D", 0x10E, 0x10F), ("T", 0x164, 0x165)]:
    DIACRITICS[base + "caron"] = (uc, base, "caron")
    DIACRITICS[base.lower() + "caron"] = (lc, base.lower(), "caron")
DIACRITICS["Uring"] = (0x16E, "U", "ring")
DIACRITICS["uring"] = (0x16F, "u", "ring")

# Where the ogonek hangs, as a fraction of the letter's width in from its
# right edge (A: under the right leg; E: under the end of the bottom bar).
OGONEK_INSET = {"A": 0.153, "a": 0.153, "E": 0.206, "e": 0.206}

# ligatures: name -> (codepoint, left glyph, right glyph)
LIGATURES = {
    "AE": (0xC6, "A", "E"), "ae": (0xE6, "a", "e"),
    "OE": (0x152, "O", "E"), "oe": (0x153, "o", "e"),
    "germandbls": (0xDF, "S", "S"),
}


def to_path(glyphset, name, t=Transform()):
    p = pathops.Path()
    glyphset[name].draw(TransformPen(p.getPen(), t))
    return p


def bounds_of(glyphset, name, t=Transform()):
    bp = BoundsPen(glyphset)
    glyphset[name].draw(TransformPen(bp, t))
    return bp.bounds


def path_bounds(p):
    return p.bounds  # (xMin, yMin, xMax, yMax)


def place(glyphset, name, t, cx, y, anchor="bottom"):
    """Transform glyph `name` by t, then move so its bbox is centred on cx and
    its bottom (or top) edge sits at y."""
    x0, y0, x1, y1 = bounds_of(glyphset, name, t)
    dx = cx - (x0 + x1) / 2
    dy = y - (y0 if anchor == "bottom" else y1)
    return Transform(1, 0, 0, 1, dx, dy).transform(t)


def rot(deg, s=1.0):
    a = math.radians(deg)
    return Transform(s * math.cos(a), s * math.sin(a),
                     -s * math.sin(a), s * math.cos(a), 0, 0)


def union(paths):
    out = pathops.Path()
    for p in paths:
        out = pathops.op(out, p, pathops.PathOp.UNION, fix_winding=True)
    return out


def rect(x0, y0, x1, y1):
    p = pathops.Path()
    pen = p.getPen()
    pen.moveTo((x0, y0)); pen.lineTo((x1, y0)); pen.lineTo((x1, y1)); pen.lineTo((x0, y1))
    pen.closePath()
    return p


def stroke_t(m, length, angle):
    """Transform that turns `hyphen` into a stroke of the given length and
    the accent thickness, rotated by `angle` degrees (positive = rising)."""
    hx0, hy0, hx1, hy1 = m["hyphen"]
    sc = Transform().scale(length / (hx1 - hx0), m["thick"] / (hy1 - hy0))
    return rot(angle).transform(sc)


def warp(gs, name, t, amp, steps=10):
    """Draw glyph `name` through t, then bend it into one sine wave along x."""
    from fontTools.misc.bezierTools import splitCubicAtT
    from fontTools.pens.recordingPen import RecordingPen
    rec = RecordingPen()
    gs[name].draw(TransformPen(rec, t))
    x0, y0, x1, y1 = bounds_of(gs, name, t)
    L = x1 - x0
    f = lambda pt: (pt[0], pt[1] + amp * math.sin(2 * math.pi * (pt[0] - x0) / L))
    out = pathops.Path(); pen = out.getPen(); cur = None
    for op, args in rec.value:
        if op == "moveTo":
            cur = args[0]; pen.moveTo(f(cur))
        elif op == "lineTo":
            p = args[0]
            for k in range(1, steps + 1):
                q = (cur[0] + (p[0] - cur[0]) * k / steps, cur[1] + (p[1] - cur[1]) * k / steps)
                pen.lineTo(f(q))
            cur = p
        elif op == "curveTo":
            segs = splitCubicAtT(cur, *args, *[k / steps for k in range(1, steps)])
            for a, b, c, d in segs:
                pen.curveTo(f(b), f(c), f(d))
            cur = args[-1]
        elif op in ("closePath", "endPath"):
            pen.closePath()
    return out


def to_path_from(path, t):
    out = pathops.Path()
    path.draw(TransformPen(out.getPen(), t))
    return out


def _bez(p0, p1, p2, p3, t):
    u = 1 - t
    return (u**3*p0[0] + 3*u*u*t*p1[0] + 3*u*t*t*p2[0] + t**3*p3[0],
            u**3*p0[1] + 3*u*u*t*p1[1] + 3*u*t*t*p2[1] + t**3*p3[1])


def _stroke(points, widths, cap_start=False):
    """Closed outline around a polyline with per-point widths, round end cap
    (and round start cap if asked)."""
    left, right, n = [], [], len(points)
    for i, (x, y) in enumerate(points):
        a = points[max(i - 1, 0)]; b = points[min(i + 1, n - 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]; L = math.hypot(dx, dy) or 1
        nx, ny = -dy / L, dx / L; w = widths[i] / 2
        left.append((x + nx * w, y + ny * w)); right.append((x - nx * w, y - ny * w))

    def cap(p, q, w, steps=10):
        ang = math.atan2(p[1] - q[1], p[0] - q[0])
        return [(p[0] + w * math.cos(ang + math.pi / 2 - math.pi * k / steps),
                 p[1] + w * math.sin(ang + math.pi / 2 - math.pi * k / steps)) for k in range(1, steps)]
    poly = left + cap(points[-1], points[-2], widths[-1] / 2) + right[::-1]
    if cap_start:
        poly += cap(points[0], points[1], widths[0] / 2)
    out = pathops.Path(); pen = out.getPen()
    pen.moveTo(poly[0])
    for pt in poly[1:]:
        pen.lineTo(pt)
    pen.closePath()
    return out


def build_mark(gs, mark, base, m):
    """Return a pathops.Path for the mark (or the whole glyph for slash)."""
    if mark == "ogonek":
        bx0, by0, bx1, by1 = bounds_of(gs, base)
        k, d = m["polish_k"], m["cap"] * 0.2514
        x = bx1 - OGONEK_INSET[base] * (bx1 - bx0)
        p0, p1, p2, p3 = (x, 40 * k), (x - 18 * k, -d * 0.40), (x - 120 * k, -d * 1.02), (x + 48 * k, -d * 0.96)
        pts = [_bez(p0, p1, p2, p3, i / 40) for i in range(41)]
        ws = [(88 + (52 - 88) * (i / 40) ** 1.2) * k for i in range(41)]
        return _stroke(pts, ws)
    if mark == "lstroke":
        bx0, by0, bx1, by1 = bounds_of(gs, base)
        k = m["polish_k"]
        cx, cy = bx0 + m["stem_w"] * 0.457, m["cap"] * 0.4957
        a, h = math.radians(28), m["cap"] * 0.359 / 2
        q0 = (cx - h * math.cos(a), cy - h * math.sin(a)); q1 = (cx + h * math.cos(a), cy + h * math.sin(a))
        pts = [(q0[0] + (q1[0] - q0[0]) * i / 10, q0[1] + (q1[1] - q0[1]) * i / 10) for i in range(11)]
        return _stroke(pts, [74 * k] * 11, cap_start=True)
    x0, y0, x1, y1 = bounds_of(gs, base)
    cx = (x0 + x1) / 2
    top = y1 + m["gap"]
    # narrow letters (I) get accents sized as for a normal-width letter
    half = max(x1 - x0, m["ref_w"]) / 2
    x0, x1 = cx - half, cx + half
    if mark == "dieresis":
        s = m["dot"]
        dw = (m["period"][2] - m["period"][0]) * s
        sep = max(dw * 1.75, (x1 - x0) * 0.36)
        return union([to_path(gs, "period", place(gs, "period", Transform().scale(s), cx + d * sep / 2, top))
                      for d in (-1, 1)])
    if mark == "dotaccent":
        s = m["dot"]
        return to_path(gs, "period", place(gs, "period", Transform().scale(s), cx, top))
    if mark in ("acute", "grave"):
        ang = 32 if mark == "acute" else -32
        t = stroke_t(m, (x1 - x0) * 0.40, ang)
        t = place(gs, "hyphen", t, cx + (0.03 if mark == "acute" else -0.03) * (x1 - x0), top)
        return to_path(gs, "hyphen", t)
    if mark == "circumflex":
        L = (x1 - x0) * 0.30
        legs = []
        for ang, side in ((38, -1), (-38, 1)):
            t = stroke_t(m, L, ang)
            bx0, by0, bx1, by1 = bounds_of(gs, "hyphen", t)
            w = bx1 - bx0
            legs.append(to_path(gs, "hyphen", place(gs, "hyphen", t, cx + side * (w / 2 - m["thick"] * 0.45), top)))
        return union(legs)
    if mark == "caron":
        L = (x1 - x0) * 0.30
        legs = []
        for ang, side in ((-38, -1), (38, 1)):
            t = stroke_t(m, L, ang)
            bx0, by0, bx1, by1 = bounds_of(gs, "hyphen", t)
            w = bx1 - bx0
            legs.append(to_path(gs, "hyphen", place(gs, "hyphen", t, cx + side * (w / 2 - m["thick"] * 0.45), top)))
        return union(legs)
    if mark == "ring":
        outer = place(gs, "period", Transform().scale(m["ring_out"]), cx, top)
        ox0, oy0, ox1, oy1 = bounds_of(gs, "period", outer)
        inner = place(gs, "period", Transform().scale(m["ring_in"]), cx, (oy0 + oy1) / 2)
        ix0, iy0, ix1, iy1 = bounds_of(gs, "period", inner)
        inner = Transform(1, 0, 0, 1, 0, (oy0 + oy1) / 2 - (iy0 + iy1) / 2).transform(inner)
        return pathops.op(to_path(gs, "period", outer), to_path(gs, "period", inner),
                          pathops.PathOp.DIFFERENCE, fix_winding=True)
    if mark == "cedilla":
        s = m["ced"]
        t = Transform().scale(s, -s)  # flip so the tail curls back under
        bx0, by0, bx1, by1 = bounds_of(gs, "comma", t)
        t = place(gs, "comma", t, cx, y0 + (by1 - by0) * 0.25, anchor="top")
        return to_path(gs, "comma", t)
    if mark == "tilde":
        L = (x1 - x0) * 0.56
        t = stroke_t(m, L, 0)
        wave = warp(gs, "hyphen", t, amp=m["thick"] * 0.42)
        bx0, by0, bx1, by1 = wave.bounds
        return to_path_from(wave, Transform(1, 0, 0, 1, cx - (bx0 + bx1) / 2, top - by0))
    raise ValueError(mark)


def build(font_in, font_out):
    f = TTFont(font_in)
    gs = f.getGlyphSet()
    hmtx = f["hmtx"]
    cff = f["CFF "].cff
    td = cff.topDictIndex[0]
    cs = td.CharStrings
    private = td.Private

    cap = f["OS/2"].sCapHeight
    pb = bounds_of(gs, "period")
    stem = bounds_of(gs, "I")
    stem_w = stem[2] - stem[0]
    m = {
        "gap": cap * 0.075,
        "period": pb,
        "dot": 0.82,
        "tick": 0.8,
        "ring_out": 1.45,
        "ring_in": 0.62,
        "ced": 0.9,
        "hyphen": bounds_of(gs, "hyphen"),
    }
    hb = m["hyphen"]
    m["thick"] = (hb[3] - hb[1]) * 0.78
    eb = bounds_of(gs, "E")
    m["ref_w"] = (eb[2] - eb[0]) * 0.85
    # Polish ogonek/stroke: drawn on the Regular (stem 129, cap 696) and
    # scaled to each weight's stem.
    m["cap"], m["stem_w"], m["polish_k"] = cap, stem_w, stem_w / 129

    new = {}  # name -> (path, advance, codepoint, left_base, right_base)

    for name, (cp, base, mark) in DIACRITICS.items():
        if base not in gs:
            continue
        basep = to_path(gs, base)
        if mark == "slash":
            x0, y0, x1, y1 = bounds_of(gs, base)
            sx0, sy0, sx1, sy1 = bounds_of(gs, "slash")
            h = (y1 - y0) * 1.12
            w = (x1 - x0) * 1.08
            t = Transform().scale(w / (sx1 - sx0), h / (sy1 - sy0))
            t = place(gs, "slash", t, (x0 + x1) / 2, y0 - (y1 - y0) * 0.06)
            path = union([basep, to_path(gs, "slash", t)])
        else:
            path = union([basep, build_mark(gs, mark, base, m)])
        new[name] = (path, hmtx[base][0], cp, base, base)

    for name, (cp, left, right) in LIGATURES.items():
        if left == right:  # ß -> SS
            adv = hmtx[left][0]
            path = union([to_path(gs, left), to_path(gs, right, Transform(1, 0, 0, 1, adv, 0))])
            new[name] = (path, adv * 2, cp, left, right)
            continue
        lx0, ly0, lx1, ly1 = bounds_of(gs, left)
        rx0, ry0, rx1, ry1 = bounds_of(gs, right)
        cx = (lx0 + lx1) / 2
        # keep the left half of A/O up to the middle of the stem we graft on
        clip = rect(lx0 - 50, ly0 - 100, cx + stem_w * 0.5, ly1 + 100)
        lhalf = pathops.op(to_path(gs, left), clip, pathops.PathOp.INTERSECTION, fix_winding=True)
        dx = (cx - stem_w * 0.5) - rx0
        path = union([lhalf, to_path(gs, right, Transform(1, 0, 0, 1, dx, 0))])
        adv = round(hmtx[right][0] + dx)
        new[name] = (path, adv, cp, left, right)

    # --- add glyphs to CFF, hmtx, cmap
    order = f.getGlyphOrder()
    for name, (path, adv, cp, _, _) in new.items():
        pen = T2CharStringPen(adv, gs)
        path.draw(pen)
        charstring = pen.getCharString(private=private, globalSubrs=cff.GlobalSubrs)
        cs.charStringsIndex.append(charstring)
        cs.charStrings[name] = len(cs.charStringsIndex) - 1
        td.charset.append(name)
        order.append(name)
        b = path.bounds
        hmtx[name] = (int(round(adv)), int(math.floor(b[0])) if b else 0)
    f.setGlyphOrder(order)
    for table in f["cmap"].tables:
        if table.isUnicode():
            for name, (_, _, cp, _, _) in new.items():
                if cp <= 0xFFFF or table.format in (12, 13):
                    table.cmap[cp] = name
            if "germandbls" in new:
                table.cmap[0x1E9E] = "germandbls"  # capital sharp s, same SS

    copy_kerning(f, new)
    f["post"].formatType = 3.0 if f["post"].formatType == 3.0 else f["post"].formatType
    f.save(font_out)
    return sorted(new)


def copy_kerning(f, new):
    """Give each new glyph the kerning of its base: left_base when it is the
    second glyph of a pair, right_base when it is the first."""
    gpos = f["GPOS"].table
    for lookup in gpos.LookupList.Lookup:
        if lookup.LookupType != 2:
            continue
        for st in lookup.SubTable:
            if st.Format == 1:
                cov = st.Coverage.glyphs
                index = {g: i for i, g in enumerate(cov)}
                # as second glyph
                for ps in st.PairSet:
                    recs = {r.SecondGlyph: r for r in ps.PairValueRecord}
                    for name, (*_, left, right) in new.items():
                        if left in recs:
                            import copy
                            r = copy.deepcopy(recs[left])
                            r.SecondGlyph = name
                            ps.PairValueRecord.append(r)
                    ps.PairValueCount = len(ps.PairValueRecord)
                # as first glyph
                import copy
                for name, (*_, left, right) in new.items():
                    if right in index:
                        cov.append(name)
                        st.PairSet.append(copy.deepcopy(st.PairSet[index[right]]))
                st.PairSetCount = len(st.PairSet)
            elif st.Format == 2:
                c1 = st.ClassDef1.classDefs
                c2 = st.ClassDef2.classDefs
                cov = st.Coverage.glyphs
                covset = set(cov)
                for name, (*_, left, right) in new.items():
                    if right in covset:
                        cov.append(name)
                        if right in c1:
                            c1[name] = c1[right]
                    if left in c2:
                        c2[name] = c2[left]


if __name__ == "__main__":
    names = build(sys.argv[1], sys.argv[2])
    print(f"{sys.argv[2]}: +{len(names)} glyphs")
