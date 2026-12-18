"""第十一课板书示意图，运行后更新 assets/plots 下的 derivative-*.svg。"""
from pathlib import Path
import matplotlib as mpl
import matplotlib.pyplot as plt
import numpy as np

mpl.rcParams.update({"svg.hashsalt": "derivative", "font.size": 11})
dest = Path(__file__).resolve().parents[1] / "assets" / "plots"
blue, red, green, gray = "#244eb4", "#b03923", "#087268", "#848998"


def axes(title, xlim, ylim, xticks, yticks):
    fig, ax = plt.subplots(figsize=(3.4, 2.9), layout="constrained")
    ax.spines[["top", "right"]].set_visible(False)
    ax.set(title=title, xlim=xlim, ylim=ylim, xticks=xticks, yticks=yticks)
    ax.set_xlabel("$x$", loc="right", labelpad=-8)
    ax.set_ylabel("$y$", rotation=0, loc="top", labelpad=-6)
    ax.axhline(0, lw=.8, color=gray)
    ax.axvline(0, lw=.8, color=gray)
    return ax


def point(ax, x, y, label, offset=(6, -16)):
    ax.scatter(x, y, c="#111a3d", s=22, zorder=5)
    ax.annotate(label, (x, y), xytext=offset, textcoords="offset points")


def save(ax, name):
    ax.figure.savefig(dest / f"derivative-{name}.svg", metadata={"Date": None})
    plt.close(ax.figure)


ax = axes(r"$y=x^2\sin(1/x)$", (-.42, .42), (-.17, .17), [-.3, 0, .3], [-.1, 0, .1])
x = np.linspace(-.42, .42, 3000)
for sign in [-1, 1]:
    ax.plot(x, sign*x**2, "--", color=green, lw=1)
ax.plot(x, x**2*np.sin(1/x), color=blue)
ax.axhline(0, color=red, ls="--")
point(ax, 0, 0, "$O$", (-16, 6))
save(ax, "oscillation")

x = np.linspace(-1.6, 1.6, 500)
ax = axes(r"$y=\sqrt[3]{x}$", (-1.6, 1.6), (-1.5, 1.5), [-1, 0, 1], [-1, 0, 1])
ax.plot(x**3, x, color=blue, lw=2)
ax.axvline(0, color=red, ls="--")
point(ax, 0, 0, "$O$")
save(ax, "vertical")

ax = axes("$y=|x|$", (-1.6, 1.6), (-.4, 1.8), [-1, 0, 1], [0, 1])
ax.plot(x, abs(x), lw=2, color=blue)
ax.text(-1.45, .65, "$k=-1$")
ax.text(.64, .42, "$k=1$")
point(ax, 0, 0, "$O$")
save(ax, "corner")

ax = axes("$y=x^2$", (-1.6, 1.6), (-.5, 2), [-1, 0, 1], [0, 1])
ax.plot(x, x**2, lw=2, color=blue)
ax.axhline(0, color=red, ls="--")
ax.axvline(0, color=green, ls=":")
point(ax, 0, 0, "$O$")
save(ax, "horizontal")

ax = axes(r"$x_0=1$", (-.2, 2.8), (-.55, .85), [0, 1, 2], [-.5, 0, .5])
x = np.linspace(-.2, 2.8, 361)
l, r = x[x <= 1], x[x >= 1]
ax.plot(l, (l**2-1)/4, lw=2, color=blue)
ax.plot(r, np.log(r)/2, lw=2, color=green)
ax.plot(x, (x-1)/2, "--", color=red)
point(ax, 1, 0, "$(1,0)$", (8, -23))
save(ax, "join")

ax = axes(r"$y=\ln x$", (-.35, 5.35), (-1.4, 3.25), [0, 1, 4], [-1, 0, 1, 2])
ax.set_aspect("equal")
x = np.linspace(.05, 5.35, 300)
ax.plot(x, np.log(x), color=blue, lw=2)
ax.axline((np.e, 1), slope=1/np.e, ls="--", color=red)
ax.axline((np.e, 1), slope=-np.e, ls=":", color=green, lw=2)
point(ax, np.e, 1, "$(e,1)$", (-40, 11))
save(ax, "normal")

ax = axes("$y=x^2$", (-1.4, 2.8), (-1, 5.7), [-1, 0, 1, 2], [0, 2, 4])
x = np.linspace(-1.4, 2.8, 300)
ax.plot(x, x**2, color=blue, lw=2)
ax.axhline(0, color=red, ls="--")
ax.plot(x, 4*x-4, color=green, ls="--")
point(ax, 0, 0, "$(0,0)$", (-33, -16))
point(ax, 1, 0, "$(1,0)$", (8, -13))
point(ax, 2, 4, "$(2,4)$", (-42, 5))
save(ax, "external")
