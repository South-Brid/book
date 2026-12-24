"""第十九课单调性与凹凸性配图，更新 assets/plots 下的 shape-*.svg。

单调性一组中蓝色为上升段、红色为下降段。凹凸性一组中蓝色为凹弧、红色为凸弧。
"""
from pathlib import Path

import matplotlib as mpl
import matplotlib.pyplot as plt
import numpy as np

mpl.rcParams.update({"svg.hashsalt": "shape", "font.size": 11})
dest = Path(__file__).resolve().parents[1] / "assets" / "plots"
blue, red, green, gray, ink = "#244eb4", "#b03923", "#087268", "#848998", "#111a3d"


def save(fig, name):
    fig.savefig(dest / f"shape-{name}.svg", metadata={"Date": None})
    plt.close(fig)


def axes(xlim, ylim, xticks=(), yticks=(), names=("$x$", "$y$"), zero=(-10, -14)):
    """xticks、yticks 可写成 {位置: 标签}。"""
    fig, ax = plt.subplots(figsize=(3.4, 2.9))
    fig.subplots_adjust(left=.06, bottom=.06, right=.91, top=.91)
    ax.set(xlim=xlim, ylim=ylim)
    for setter, ticks in ((ax.set_xticks, xticks), (ax.set_yticks, yticks)):
        ticks = ticks if isinstance(ticks, dict) else {t: f"${t:g}$" for t in ticks}
        setter(list(ticks), list(ticks.values()))
    ax.spines[["top", "right"]].set_visible(False)
    for side in ("left", "bottom"):
        ax.spines[side].set_position("zero")
        ax.spines[side].set_color(gray)
    ax.tick_params(color=gray, labelcolor=ink, labelsize=10, length=3)
    for label in ax.get_xticklabels() + ax.get_yticklabels():
        label.set_bbox({"facecolor": "white", "edgecolor": "none", "pad": .4, "alpha": .8})
    ax.plot(xlim[1], 0, ">", color=gray, ms=5, clip_on=False)
    ax.plot(0, ylim[1], "^", color=gray, ms=5, clip_on=False)
    ax.annotate(names[0], (xlim[1], 0), (6, -4), textcoords="offset points")
    ax.annotate(names[1], (0, ylim[1]), (-4, 6), textcoords="offset points")
    if zero:
        ax.annotate("$0$", (0, 0), zero, textcoords="offset points", fontsize=10)
    return fig, ax


def curve(ax, f, a, b, color, style="-", width=2.1):
    # 端点附近取点更密，尖点和竖直切线处不会被削平。
    s = (1 - np.cos(np.linspace(0, np.pi, 900))) / 2
    x = a + (b - a) * s
    y = f(x)
    low, high = ax.get_ylim()
    y = np.where((low <= y) & (y <= high), y, np.nan)
    ax.plot(x, y, style, color=color, lw=width, solid_capstyle="round")


def dot(ax, x, y, label=None, offset=(6, 6), color=ink):
    ax.scatter(x, y, color=color, s=26, zorder=5)
    if label:
        ax.annotate(label, (x, y), offset, textcoords="offset points", color=color, fontsize=10.5)


def guide(ax, xs, ys):
    ax.plot(xs, ys, ":", lw=1.1, color=gray, zorder=0)


def segment(ax, x, y, slope, half, color=green):
    ax.plot([x - half, x + half], [y - slope * half, y + slope * half], color=color, lw=2)


# 单调性
fig, ax = axes((-1.7, 1.8), (-3, 3.2), (-1, 1), (-1, 1), zero=(5, -14))
curve(ax, lambda x: x**3, -1.45, 1.47, blue)
segment(ax, 0, 0, 0, .62)
dot(ax, 0, 0)
save(fig, "cube-monotone")

fig, ax = axes((-3.4, 3.6), (-3.3, 3.5), {2: "$x_2$"}, zero=(5, 5))
for label, spot, offset in (("$x_1$", (-1.6, 0), (-5, 6)), ("$f(x_1)$", (0, -.625), (6, -7)), ("$f(x_2)$", (0, .5), (-35, 1))):
    ax.annotate(label, spot, offset, textcoords="offset points", color=ink, fontsize=10)
for a, b in ((-3.3, -.3), (.29, 3.4)):
    curve(ax, lambda x: 1 / x, a, b, red)
guide(ax, [-1.6, -1.6, 0], [0, -.625, -.625])
guide(ax, [2, 2, 0], [0, .5, .5])
dot(ax, -1.6, -.625)
dot(ax, 2, .5)
save(fig, "reciprocal")

pi = np.pi
fig, ax = axes((-3.7, 3.9), (-3.7, 3.9), {-pi: r"$-\pi$", pi: r"$\pi$"}, {-pi: r"$-\pi$", pi: r"$\pi$"}, zero=(6, -14))
curve(ax, lambda x: x - np.sin(x), -pi, pi, blue)
guide(ax, [pi, pi, 0], [0, pi, pi])
guide(ax, [-pi, -pi, 0], [0, -pi, -pi])
segment(ax, 0, 0, 0, 1.05)
dot(ax, 0, 0)
dot(ax, pi, pi)
dot(ax, -pi, -pi)
save(fig, "x-minus-sin")

fig, ax = axes((-3.6, 2.4), (-4.6, 1), (-2, 1), (-2, -4), zero=(-10, 5))
f = lambda x: x - np.exp(x)
curve(ax, f, -3.6, 0, blue)
curve(ax, f, 0, 1.75, red)
segment(ax, 0, -1, 0, .7)
dot(ax, 0, -1, "$(0,-1)$", (8, 7))
save(fig, "x-minus-exp")

fig, ax = axes((-3, 3.2), (-.45, 2.5), (-1, 1), (1,), zero=(5, -14))
f = lambda x: np.cbrt(x**2)
curve(ax, f, -2.9, 0, red)
curve(ax, f, 0, 2.9, blue)
dot(ax, 0, 0)
save(fig, "cusp")

fig, ax = axes((-2.4, 2.6), (-3.4, 3.6), (-1, 1), (-2, 2), zero=(5, 4))
f = lambda x: x**3 - 3 * x
curve(ax, f, -2.15, -1, blue)
curve(ax, f, -1, 1, red)
curve(ax, f, 1, 2.17, blue)
for x in (-1, 1):
    guide(ax, [x, x, 0], [0, f(x), f(x)])
    segment(ax, x, f(x), 0, .5)
    dot(ax, x, f(x))
save(fig, "cubic")

fig, ax = axes((-3.4, 3.6), (-1.7, 1.8), (-1, 1), (), zero=None)
f = lambda x: x - 5 / 3 * np.sign(x) * np.abs(x)**.6
curve(ax, f, -3.3, -1, blue)
curve(ax, f, -1, 0, red)
curve(ax, f, 0, 1, red)
curve(ax, f, 1, 3.4, blue)
ax.plot([0, 0], [-.85, .85], color=green, lw=1.8)
for x, label, offset in ((-1, r"$(-1,\frac{2}{3})$", (-24, 9)), (1, r"$(1,-\frac{2}{3})$", (-10, -20))):
    guide(ax, [x, x], [0, f(x)])
    dot(ax, x, f(x), label, offset)
dot(ax, 0, 0, "$0$", (6, 5))
save(fig, "vertical-tangent")

fig, ax = axes((-.35, 3.2), (-1.35, 1.8), (1, 2, 3), (1,), zero=(-11, -14))
curve(ax, np.log1p, 0, 3, blue)
curve(ax, lambda x: x - x**2 / 2, 0, 3, red, "--")
ax.plot([2, 2], [0, np.log(3)], color=green, lw=1.8)
dot(ax, 2, np.log(3), color=blue)
dot(ax, 2, 0, color=red)
ax.text(1.25, 1.42, r"$y=\ln(1+x)$", color=blue, fontsize=10.5)
ax.text(.42, -.86, r"$y=x-\frac{x^2}{2}$", color=red, fontsize=11.5)
save(fig, "log-inequality")

# 定义 1：弦的中点与弧上对应点
for name, f, color, low in (
    ("chord-concave", lambda x: .45 * (x - 1.55)**2 + .55, blue, True),
    ("chord-convex", lambda x: 2.55 - .45 * (x - 2.05)**2, red, False),
):
    a, b = .6, 3
    m = (a + b) / 2
    fig, ax = axes((-.15, 3.6), (-.15, 3.1), {a: "$x_1$", m: r"$\frac{x_1+x_2}{2}$", b: "$x_2$"}, zero=(-11, -12))
    curve(ax, f, .3, 3.25, color)
    ax.plot([a, b], [f(a), f(b)], color=ink, lw=1.5)
    for x in (a, b):
        guide(ax, [x, x], [0, f(x)])
        dot(ax, x, f(x))
    mid = (f(a) + f(b)) / 2
    guide(ax, [m, m], [0, max(mid, f(m))])
    ax.plot([m, m], [mid, f(m)], color=green, lw=1.8)
    dot(ax, m, mid, "$M$", (-15, 4) if low else (4, -15))
    dot(ax, m, f(m), "$P$", (5, -14) if low else (-14, 5), color)
    fig.subplots_adjust(bottom=.12)
    save(fig, name)

# 升降与弯曲方向的四种组合
fig, all_axes = plt.subplots(1, 4, figsize=(6.6, 1.75))
fig.subplots_adjust(.02, .16, .98, .96, wspace=.18)
t = np.linspace(0, 1, 200)
quarter = np.sqrt(1 - .92 * t**2)
shapes = (
    (t, 1 - quarter, blue, r"$f'>0,\ f''>0$"),
    (1 - t, quarter * -1 + 1, blue, r"$f'<0,\ f''>0$"),
    (1 - t, quarter, red, r"$f'>0,\ f''<0$"),
    (t, quarter, red, r"$f'<0,\ f''<0$"),
)
for ax, (x, y, color, label) in zip(all_axes, shapes):
    ax.plot(x, y, color=color, lw=2.4, solid_capstyle="round")
    ax.set(xlim=(-.15, 1.15), ylim=(-.12, 1.12), xticks=[], yticks=[])
    ax.set_xlabel(label, color=ink, fontsize=11, labelpad=4)
    ax.spines[:].set_color("#d5d9e4")
save(fig, "four-arcs")

# 凹凸性
fig, ax = axes((-.5, 4.4), (-2.2, 2), (1, 2, 4), (-1, 1), zero=(-10, -14))
curve(ax, np.log, .1, 4.2, red)
for x, half in ((.5, .4), (1.4, .85), (3.2, 1)):
    segment(ax, x, np.log(x), 1 / x, half)
    dot(ax, x, np.log(x), color=green)
save(fig, "log")

fig, ax = axes((-1.7, 1.8), (-3, 3.2), (-1, 1), (-1, 1), zero=(5, -14))
curve(ax, lambda x: x**3, -1.45, 0, red)
curve(ax, lambda x: x**3, 0, 1.47, blue)
dot(ax, 0, 0)
save(fig, "cube-bend")

fig, ax = axes((-3, 3.2), (-1.8, 1.9), (-1, 1), (-1, 1), zero=(6, -14))
curve(ax, np.cbrt, -2.9, 0, blue)
curve(ax, np.cbrt, 0, 3, red)
dot(ax, 0, 0)
save(fig, "cbrt-bend")

fig, ax = axes((-1.6, 1.7), (-.5, 3.2), (-1, 1), (1,), zero=(5, -14))
curve(ax, lambda x: x**4, -1.33, 1.33, blue)
dot(ax, 0, 0)
save(fig, "fourth-power")

fig, ax = axes((-3, 3.2), (-.45, 2.5), (-1, 1), (1,), zero=(5, -14))
curve(ax, lambda x: np.cbrt(x**2), -2.9, 0, red)
curve(ax, lambda x: np.cbrt(x**2), 0, 2.9, red)
dot(ax, 0, 0)
save(fig, "cusp-bend")

fig, ax = axes((-.9, 5.6), (-1.1, .62), (1, 2, 4), (), zero=(-10, -14))
f = lambda x: x * np.exp(-x)
curve(ax, f, -.5, 2, red)
curve(ax, f, 2, 5.5, blue)
guide(ax, [2, 2], [0, f(2)])
dot(ax, 2, f(2), r"$(2,2\mathrm{e}^{-2})$", (3, 8))
save(fig, "x-exp")

fig, ax = axes((-1.3, 2.4), (-1.1, 3.4), (-1, 2), (), zero=(-10, -14))
f = lambda x: x**4 - 2 * x**3 + 1
curve(ax, f, -1.1, 0, blue)
curve(ax, f, 0, 1, red)
curve(ax, f, 1, 2.15, blue)
dot(ax, 0, 1, "$(0,1)$", (6, 5))
dot(ax, 1, 0, "$(1,0)$", (5, 6))
save(fig, "quartic")

fig, ax = axes((-.72, 1.25), (-.3, .72), (-.5, .5, 1), (), zero=(-10, -14))
f = lambda x: (x - 1) * np.cbrt(x)**5
curve(ax, f, -.7, 0, blue)
curve(ax, f, 0, .25, red)
curve(ax, f, .25, 1.2, blue)
dot(ax, 0, 0, "$(0,0)$", (5, 7))
dot(ax, .25, f(.25), r"$x=\frac{1}{4}$", (-20, -20))
save(fig, "five-thirds")

fig, ax = axes((-.3, 3.3), (-.8, 3.5), {1.65: r"$\frac{x+y}{2}$", 2.8: "$y$"}, names=("$t$", "$s$"), zero=(-10, -14))
f = lambda t: t * np.log(t)
curve(ax, f, .001, 3, blue)
a, b, m = .5, 2.8, 1.65
ax.plot([a, b], [f(a), f(b)], color=ink, lw=1.5)
guide(ax, [b, b], [0, f(b)])
guide(ax, [m, m], [0, f(m)])
ax.plot([m, m], [f(m), (f(a) + f(b)) / 2], color=green, lw=1.8)
for x in (a, b):
    dot(ax, x, f(x))
dot(ax, m, (f(a) + f(b)) / 2, "$M$", (-15, 4))
dot(ax, m, f(m), "$P$", (5, -11), blue)
guide(ax, [a, a], [0, f(a)])
ax.annotate("$x$", (a, 0), (-3, 6), textcoords="offset points", color=ink, fontsize=10)
save(fig, "t-log")

# 程序应用：两条缓动曲线
fig, ax = axes((-.08, 1.12), (-.28, 1.14), {1: "$1$"}, (1,), names=("$t$", "$p$"), zero=(-10, -14))
guide(ax, [1, 1, 0], [0, 1, 1])
curve(ax, lambda t: 3 * t**2 - 2 * t**3, 0, 1, blue)
curve(ax, lambda t: 3 * t**3 - 2 * t**2, 0, 1, red, "--")
dot(ax, .5, .5, "$A$", (-14, 4), blue)
guide(ax, [4 / 9, 4 / 9], [0, -32 / 243])
ax.annotate(r"$\frac{4}{9}$", (4 / 9, 0), (-4, 7), textcoords="offset points", color=ink)
dot(ax, 4 / 9, -32 / 243, "$B$", (4, -13), red)
dot(ax, 1, 1)
save(fig, "easing")
