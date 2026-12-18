"""重绘四课中用于读图、对照与程序应用的补充插图。"""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np


OUT = Path(__file__).resolve().parents[1] / "assets/plots"
PAPER, INK, RED, GUIDE = "#f1f3f8", "#141a2b", "#2747d4", "#7a8296"
matplotlib.rcParams["svg.hashsalt"] = "worked-examples"


def graph(xlabel="$x$", ylabel="$y$"):
    fig, ax = plt.subplots(figsize=(4.9, 2.6), layout="constrained", facecolor=PAPER)
    ax.set_facecolor(PAPER)
    ax.spines[["top", "right"]].set_visible(False)
    ax.spines[["left", "bottom"]].set_color(GUIDE)
    ax.tick_params(colors=INK)
    ax.set_xlabel(xlabel, loc="right")
    ax.set_ylabel(ylabel, rotation=0, loc="top")
    return ax


def save(ax, name):
    path = OUT / (name + ".svg")
    ax.figure.savefig(path, metadata={"Date": None})
    plt.close(ax.figure)
    path.write_bytes(b"\n".join(line.rstrip() for line in path.read_bytes().splitlines()) + b"\n")


def mark(ax, x, y, closed, color=RED):
    ax.scatter(x, y, s=58, edgecolor=color, facecolor=color if closed else PAPER,
               linewidth=1.8, zorder=5)


def point_values():
    for changed in (False, True):
        ax = graph()
        x = np.linspace(-0.25, 1.55, 300)
        y = x**2 if changed else x
        ax.plot(x, y, color=RED, lw=2.4, label="$y=x^2$" if changed else "$y=x$")
        ax.axvline(1, color=GUIDE, ls=":", lw=1)
        ax.axhline(1, color=GUIDE, ls="--", lw=1)
        for start, end in [(.63, .91), (1.38, 1.09)]:
            ax.annotate("", xy=(end, end**2 if changed else end),
                        xytext=(start, start**2 if changed else start),
                        arrowprops={"arrowstyle": "-|>", "color": INK, "lw": 1.5})
        mark(ax, 1, 1, False)
        ax.annotate("(1, 1)", (1, 1), xytext=(10, -19), textcoords="offset points")
        if changed:
            ax.hlines(2, 0, 1, color=GUIDE, ls=":")
            mark(ax, 1, 2, True, INK)
            ax.annotate("(1, 2)", (1, 2), xytext=(-41, 7), textcoords="offset points")
        ax.set(xlim=(-.25, 1.6), ylim=(-.3, 2.5), xticks=[0, .5, 1, 1.5], yticks=[0, 1, 2])
        ax.legend(frameon=False, loc="upper left")
        save(ax, "point-redefined" if changed else "point-undefined")


def sets_and_functions():
    ax = graph("ms", "")
    for y, start, end in [(2, 0, 100), (1, 100, 300), (0, 300, 410)]:
        ax.hlines(y, start, end, color=RED, lw=3)
        mark(ax, start, y, True)
        if y:
            mark(ax, end, y, False)
        else:
            ax.annotate("", (420, y), (402, y), arrowprops={"arrowstyle": "->", "color": RED})
    ax.set(xticks=[0, 100, 300], yticks=[2, 1, 0], yticklabels=["[0, 100)", "[100, 300)", "[300, ∞)"],
           xlim=(-12, 430), ylim=(-.45, 2.45))
    save(ax, "latency-buckets")

    ax = graph()
    x = np.linspace(-2.5, 2.5)
    ax.plot(x, abs(x), lw=3, color=RED, label=r"$\sqrt{x^2}=|x|$")
    ax.plot(x[x >= 0], x[x >= 0], "--", color=INK, label=r"$(\sqrt{x})^2=x,\ x\geq 0$")
    ax.axvline(-2, color=GUIDE, ls=":")
    mark(ax, -2, 2, True)
    ax.legend(frameon=False, fontsize=9, loc="upper center")
    ax.set(ylim=(-.1, 3.5), xticks=[-2, -1, 0, 1, 2], yticks=[0, 1, 2])
    save(ax, "root-domains")

    ax = graph()
    x = np.linspace(0, np.pi/2, 250)
    ax.plot(x, np.sqrt(np.sin(x)), color=RED, lw=2.4, label=r"$\sqrt{\sin x}$")
    ax.plot(x, np.sin(x), "--", color=INK, label=r"$\sin x$")
    ax.axvline(np.pi/6, ls=":", color=GUIDE)
    ax.set_xticks([0, np.pi/6, np.pi/2], ["0", "$π/6$", "$π/2$"])
    ax.set_yticks([0, .5, np.sqrt(.5), 1], ["0", "0.5", r"$\sqrt{0.5}$", "1"])
    ax.legend(frameon=False)
    save(ax, "compose-sine")

    ax = graph()
    t = np.linspace(-1.22, .95, 350)
    y = 2*t**3 + 1
    ax.plot(t, y, color=RED, lw=2.3, label="$2x^3+1$")
    ax.plot(y, t, color=INK, lw=2, label=r"$\sqrt[3]{(x-1)/2}$")
    ax.plot([-2, 2.2], [-2, 2.2], ":", color=GUIDE, label="$y=x$")
    mark(ax, 0, 1, True)
    mark(ax, 1, 0, True, INK)
    ax.set(xlim=(-1.7, 2.2), ylim=(-1.7, 2.2), aspect="equal", xticks=[-1, 0, 1, 2], yticks=[-1, 0, 1, 2])
    ax.legend(frameon=False, loc="center left", bbox_to_anchor=(1, .5), fontsize=9)
    save(ax, "inverse-cubic")

    ax = graph()
    x = np.linspace(.1, 2, 280)
    ax.plot(x, 1/x, color=GUIDE, lw=1.3)
    for lo, hi, c in [(.1, 1, RED), (1, 2, INK)]:
        xx = np.linspace(lo, hi, 200)
        ax.plot(xx, 1/xx, color=c, lw=2.4)
    mark(ax, 1, 1, True)
    mark(ax, 2, .5, False, INK)
    ax.set(xticks=[0, .5, 1, 2], yticks=[.5, 1, 5, 10], xlim=(0, 2.1))
    save(ax, "bounded-reciprocal")

    ax = graph()
    x = np.linspace(-np.pi, 3*np.pi, 500)
    ax.axhline(0, color=GUIDE, lw=1)
    ax.axvline(0, color=GUIDE, lw=1)
    ax.plot(x, np.sin(x), lw=2, color=RED, label="$\\sin x$")
    ax.plot(x, 1/(1+x*x), ls="--", color=INK, label="$1/(1+x^2)$")
    ax.annotate("", (.5*np.pi, 1.13), (2.5*np.pi, 1.13), arrowprops={"arrowstyle": "<->"})
    ax.text(1.5*np.pi, 1.17, "$2π$", ha="center")
    ax.set(ylim=(-1.25, 1.55), yticks=[-1, 0, 1])
    ax.set_xticks(np.pi*np.array([-1, 0, 1, 2, 3]), ["−π", "0", "π", "2π", "3π"])
    ax.legend(frameon=False, loc="lower right", fontsize=9)
    save(ax, "symmetry-period")


def sequences():
    ax = graph("$n$", "$a_n$")
    n = np.arange(1, 10)
    ax.axhline(0, color=GUIDE)
    ax.scatter(n, .5**n, color=INK, label="$2^{-n}$")
    ax.scatter(n, (-.5)**n, marker="x", color=RED, label="$(-1/2)^n$", zorder=4)
    ax.set(xticks=[1, 2, 3, 5, 7, 9], yticks=[-.5, 0, .25, .5])
    ax.legend(frameon=False)
    save(ax, "geometric-sequences")

    ax = graph("$n$", "$a_n$")
    odd, even = np.arange(1, 14, 2), np.arange(2, 15, 2)
    ax.axhline(0, color=GUIDE, lw=.8)
    ax.scatter(odd, np.zeros_like(odd), color=INK, marker="s", label="$a_{2k-1}=0$")
    ax.scatter(even, 1/even, color=RED, label="$a_{2k}=1/(2k)$")
    ax.legend(frameon=False)
    ax.set(xticks=[1, 2, 4, 8, 12, 14], yticks=[0, .25, .5], ylim=(-.07, .58))
    save(ax, "odd-even-sequences")


def function_limits():
    ax = graph()
    x = np.linspace(1, 10, 450)
    n = np.arange(1, 11)
    ax.plot(x, 1/x, color=RED, lw=2.2, label="$y=1/x$")
    ax.scatter(n, 1/n, color=INK, zorder=3, label="$(n,1/n)$")
    ax.axhline(0, color=GUIDE, ls="--")
    ax.set(yticks=[0, .5, 1], xticks=[1, 2, 4, 6, 8, 10])
    ax.legend(frameon=False)
    save(ax, "reciprocal-samples")

    ax = graph()
    x = np.linspace(-.6, 2.7, 300)
    t = np.pi/6
    ax.plot(x, np.sin(x), color=RED, lw=2.2, label=r"$\sin x$")
    ax.plot(x, np.cos(x), "--", color=INK, label=r"$\cos x$")
    ax.axvline(t, color=GUIDE, ls=":")
    mark(ax, t, .5, True)
    mark(ax, t, np.cos(t), True, INK)
    ax.set_xticks([0, t, np.pi/2], ["0", "$π/6$", "$π/2$"])
    ax.set_yticks([0, .5, np.sqrt(3)/2], ["0", "1/2", r"$\sqrt{3}/2$"])
    ax.legend(frameon=False, loc="lower left")
    save(ax, "limits-trig")

    ax = graph()
    x = np.linspace(-1.5, 1.5, 300)
    ax.plot(x, np.exp(x), color=RED, lw=2.2, label="$e^x$")
    ax.plot(x, np.exp(-x), "--", color=INK, label="$e^{-x}$")
    ax.axvline(0, color=GUIDE, ls=":")
    mark(ax, 0, 1, True)
    ax.annotate("(0, 1)", (0, 1), xytext=(6, -17), textcoords="offset points")
    ax.set(ylim=(0, 4.8), yticks=[0, 1, 2, 4])
    ax.legend(frameon=False, loc="upper center")
    save(ax, "limits-exponential")

    ax = graph("$t$ (s)", "px")
    ax.plot([0, 1, 2], [0, 100, 140], color=RED, lw=2.4, label="$p(t)$")
    ax.plot([1, 2], [0, 40], "--", color=INK, label="$40(t-1)$")
    ax.axvline(1, ls=":", color=GUIDE)
    mark(ax, 1, 100, True)
    mark(ax, 1, 0, True, INK)
    ax.set(xticks=[0, .5, 1, 1.5, 2], yticks=[0, 40, 100, 140])
    ax.legend(frameon=False)
    save(ax, "keyframe-position")


if __name__ == "__main__":
    sets_and_functions()
    sequences()
    function_limits()
    point_values()
