"""从 logo.jpg 提取鸟头图形，用 marching squares 转成 SVG 双色路径。

输出：包含 .mk-line（黑线/描边）与 .mk-fill（白色填充）两组的 SVG，
两色均可用 CSS 变量覆盖，便于顶栏（黑线白脸）与页脚（白线反白）复用同一份几何。
"""

import io
import os
from collections import defaultdict

import numpy as np
from PIL import Image

SRC = r"D:\AI workspace\workspace\GEO\官网\文档\logo.jpg"
OUT = r"D:\tmp\biofruit\mark-trace.svg"

# 图形在 800x800 原图中的精确 bbox
X0, Y0, X1, Y1 = 335, 195, 498, 338

SCALE = 4  # 先放大再做等值线，让轮廓平滑

# 各 case 的边交点组合（边：t=上 r=右 b=下 l=左）
TABLE = {
    1: [("t", "l")], 2: [("t", "r")], 3: [("l", "r")], 4: [("r", "b")],
    6: [("t", "b")], 7: [("l", "b")], 8: [("l", "b")], 9: [("t", "b")],
    11: [("r", "b")], 12: [("l", "r")], 13: [("t", "r")], 14: [("l", "t")],
}


def luma(rgb):
    return 0.299 * rgb[..., 0] + 0.587 * rgb[..., 1] + 0.114 * rgb[..., 2]


def key(pt):
    return (round(pt[0], 4), round(pt[1], 4))


def marching_squares(field, level):
    """等值线提取：返回若干闭合环（像素索引空间，逆/顺时针不定，交给 evenodd）。"""
    h, w = field.shape
    above = field > level
    segs = []

    def interp(p1, p2, v1, v2):
        t = (level - v1) / (v2 - v1) if v2 != v1 else 0.5
        return (p1[0] + t * (p2[0] - p1[0]), p1[1] + t * (p2[1] - p1[1]))

    for y in range(h - 1):
        for x in range(w - 1):
            v = (field[y, x], field[y, x + 1], field[y + 1, x + 1], field[y + 1, x])
            b = (above[y, x], above[y, x + 1], above[y + 1, x + 1], above[y + 1, x])
            code = b[0] * 1 + b[1] * 2 + b[2] * 4 + b[3] * 8
            if code in (0, 15):
                continue
            p = ((x, y), (x + 1, y), (x + 1, y + 1), (x, y + 1))
            e = {}
            if b[0] != b[1]:
                e["t"] = interp(p[0], p[1], v[0], v[1])
            if b[1] != b[2]:
                e["r"] = interp(p[1], p[2], v[1], v[2])
            if b[3] != b[2]:
                e["b"] = interp(p[3], p[2], v[3], v[2])
            if b[0] != b[3]:
                e["l"] = interp(p[0], p[3], v[0], v[3])

            if code in (5, 10):
                c = (v[0] + v[1] + v[2] + v[3]) / 4
                if code == 5:
                    pairs = [("t", "r"), ("b", "l")] if c > level else [("l", "t"), ("r", "b")]
                else:
                    pairs = [("l", "t"), ("r", "b")] if c > level else [("t", "r"), ("b", "l")]
            else:
                pairs = TABLE.get(code, [])

            for a, bb in pairs:
                if a in e and bb in e:
                    segs.append((e[a], e[bb]))

    # 无向图串联成环（方向由 evenodd 兜底，不需要统一朝向）
    adj = defaultdict(list)
    for i, (a, b) in enumerate(segs):
        adj[key(a)].append(i)
        adj[key(b)].append(i)

    used = set()
    loops = []
    for i in range(len(segs)):
        if i in used:
            continue
        used.add(i)
        a, b = segs[i]
        pts = [a, b]
        # 向前走
        cur = key(b)
        while True:
            nxt = next((j for j in adj[cur] if j not in used), None)
            if nxt is None:
                break
            used.add(nxt)
            sa, sb = segs[nxt]
            other = sb if key(sa) == cur else sa
            pts.append(other)
            cur = key(other)
        # 向后走，把起点之前的部分接上
        cur = key(a)
        while True:
            nxt = next((j for j in adj[cur] if j not in used), None)
            if nxt is None:
                break
            used.add(nxt)
            sa, sb = segs[nxt]
            other = sb if key(sa) == cur else sa
            pts.insert(0, other)
            cur = key(other)
        if len(pts) > 8:
            loops.append(pts)
    return loops


def _rdp(p, eps):
    if len(p) < 3:
        return p
    p = np.asarray(p, dtype=float)
    a, b = p[0], p[-1]
    ab = b - a
    n = np.hypot(ab[0], ab[1])
    if n == 0:
        d = np.hypot(p[:, 0] - a[0], p[:, 1] - a[1])
    else:
        d = np.abs(ab[0] * (p[:, 1] - a[1]) - ab[1] * (p[:, 0] - a[0])) / n
    idx = int(np.argmax(d))
    if d[idx] > eps:
        left = _rdp(p[: idx + 1], eps)
        right = _rdp(p[idx:], eps)
        return np.vstack([left[:-1], right])
    return np.array([a, b])


def simplify(loop, eps):
    loop = list(loop)
    if loop[0] == loop[-1]:
        loop = loop[:-1]
    if len(loop) < 4:
        return loop
    # 从离起点最远点切开，避免闭合环简化失真
    arr = np.asarray(loop, dtype=float)
    d = np.hypot(*(arr - arr[0]).T)
    k = int(np.argmax(d))
    p1 = _rdp(arr[: k + 1], eps)
    p2 = _rdp(np.vstack([arr[k:], arr[:1]]), eps)
    out = np.vstack([p1[:-1], p2[:-1]])
    return [(float(q[0]), float(q[1])) for q in out]


def area(pts):
    s = 0.0
    for i in range(len(pts)):
        x1, y1 = pts[i]
        x2, y2 = pts[(i + 1) % len(pts)]
        s += x1 * y2 - x2 * y1
    return abs(s) / 2


def to_path(loops, eps, min_area=3.0):
    parts = []
    for loop in loops:
        pts = simplify(loop, eps)
        if len(pts) < 3 or area(pts) < min_area:
            continue
        d = "M" + "L".join(f"{x:.2f} {y:.2f}" for x, y in pts) + "Z"
        parts.append(d)
    return "".join(parts)


def main():
    im = Image.open(SRC).convert("RGB").crop((X0, Y0, X1, Y1))
    w, h = im.size
    big = im.resize((w * SCALE, h * SCALE), Image.LANCZOS)
    f = luma(np.asarray(big).astype(np.float32))

    black_loops = marching_squares(f, 55)
    white_loops = marching_squares(f, 178)

    def norm(loops):
        return [[(x / SCALE, y / SCALE) for x, y in lp] for lp in loops]

    black_loops = norm(black_loops)
    white_loops = norm(white_loops)

    d_black = to_path(black_loops, 0.12)
    d_white = to_path(white_loops, 0.12)

    svg = (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
        'aria-hidden="true" focusable="false">\n'
        '  <path class="mk-line" fill="var(--mk-line,#05090D)" fill-rule="evenodd" '
        f'd="{d_black}"/>\n'
        f'  <path class="mk-fill" fill="var(--mk-fill,#fff)" fill-rule="evenodd" d="{d_white}"/>\n'
        "</svg>\n"
    )
    with io.open(OUT, "w", encoding="utf-8") as fh:
        fh.write(svg)
    print("viewBox", w, h, "black", len(black_loops), "white", len(white_loops),
          "bytes", os.path.getsize(OUT))


main()
