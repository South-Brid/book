"""第十二课反三角函数与切线图，更新 assets/plots 下的 rules-*.svg。"""
from pathlib import Path

import matplotlib as mpl
import matplotlib.pyplot as plt
import numpy as np
from matplotlib.patches import Arc

mpl.rcParams.update({"svg.hashsalt": "rules", "font.size": 11})
dest = Path(__file__).resolve().parents[1] / "assets" / "plots"
blue, red, green, gray, ink = "#244eb4", "#b03923", "#087268", "#848998", "#111a3d"


def save(fig, name):
    fig.savefig(dest / f"rules-{name}.svg", metadata={"Date": None})
    plt.close(fig)


def triangle(name, base, hypotenuse):
    fig, ax = plt.subplots(figsize=(3.4, 2.2))
    fig.subplots_adjust(0, 0, 1, 1)
    ax.set_aspect("equal")
    ax.set(xlim=(-.23, 3.45), ylim=(-.49, 2.25))
    ax.axis("off")
    h = 2
    angle = np.arctan2(h, 3)
    ax.fill([0, 3, 3], [0, 0, h], facecolor="#f3f6ff", edgecolor=blue, lw=1.9)
    ax.plot([2.8, 2.8, 3], [0, .2, .2], color=blue, lw=1.2)
    ax.add_patch(Arc((0, 0), 1.15, 1.15, theta2=np.degrees(angle), color=red, lw=1.5))
    ax.text(.83 * np.cos(angle / 2), .83 * np.sin(angle / 2), "$y$",
            color=red, ha="center", va="center", fontsize=13)
    ax.text(1.5, -.24, base, color=ink, ha="center", va="center", fontsize=13)
    ax.text(3.14, h / 2, "$x$", color=ink, va="center", fontsize=13)
    ax.text(1.37, 1.2, hypotenuse, color=ink, ha="center", va="center",
            rotation=np.degrees(angle), fontsize=13)
    save(fig, name)


triangle("arcsin", r"$\sqrt{1-x^2}$", "$1$")
triangle("arctan", "$1$", r"$\sqrt{1+x^2}$")


def graph(xlim, ylim, yticks, zero_offset):
    fig, ax = plt.subplots(figsize=(3.4, 3))
    fig.subplots_adjust(left=.045, bottom=.065, right=.93, top=.82)
    ax.set(xlim=xlim, ylim=ylim, xticks=[-1, 1, 2], yticks=yticks)
    ax.spines[["top", "right"]].set_visible(False)
    for side in ["left", "bottom"]:
        ax.spines[side].set_position("zero")
        ax.spines[side].set_color(gray)
    ax.tick_params(color=gray, labelcolor=ink, labelsize=10, length=3)
    ax.plot(xlim[1], 0, ">", color=gray, ms=5, clip_on=False)
    ax.plot(0, ylim[1], "^", color=gray, ms=5, clip_on=False)
    ax.annotate("$x$", (xlim[1], 0), (5, -4), textcoords="offset points")
    ax.annotate("$y$", (0, ylim[1]), (-15, -2), textcoords="offset points")
    ax.annotate("$0$", (0, 0), zero_offset, textcoords="offset points", fontsize=10)
    return ax, np.linspace(*xlim, 1000)


def curve(ax, x, y, color, label, style="-", width=1.7):
    # 在导出前截到坐标范围内，避免不支持 SVG 裁剪的阅读器把线画到图例上。
    low, high = ax.get_ylim()
    visible = (low <= y) & (y <= high)
    ax.plot(x[visible], y[visible], style, color=color, label=label, lw=width)


def mark(ax, y, label, offset, color=ink):
    ax.plot([0, 1, 1], [y, y, 0], lw=1, color=gray, ls=":", zorder=0)
    ax.scatter(1, y, color=color, s=26, zorder=5)
    ax.annotate(label, (1, y), offset, textcoords="offset points", color=color)


def save_graph(ax, name):
    ax.legend(loc="lower center", bbox_to_anchor=(.5, .865),
              bbox_transform=ax.figure.transFigure, ncols=3, frameon=False,
              handlelength=1.4, handletextpad=.35, columnspacing=.9, borderaxespad=0)
    save(ax.figure, name)


ax, x = graph((-1.45, 2.65), (-1.1, 7.2), [np.e, 5], (4, -13))
ax.set_yticklabels(["$e$", "$5$"])
curve(ax, x, np.exp(x), blue, "$f(x)=e^x=f'(x)$", width=2)
curve(ax, x, np.e * x, red, r"$y=e\cdot x$", "--")
ax.scatter(0, 1, s=16, color=blue, zorder=5)
ax.annotate("$(0,1)$", (0, 1), (-35, 6), textcoords="offset points", color=blue)
mark(ax, np.e, "$(1,e)$", (6, -15))
save_graph(ax, "exp")

ax, x = graph((-1.55, 2.65), (-1.35, 5.3), [-1, 1, 2, 4], (-12, 8))
curve(ax, x, x**2, blue, "$y=x^2$", width=2)
curve(ax, x, 2*x-1, red, "$y=2x-1$", "--")
curve(ax, x, 2*x, green, "$y=2x$")
mark(ax, 1, "$(1,1)$", (6, -15))
mark(ax, 2, "$(1,2)$", (-29, 10), green)
save_graph(ax, "square")
