"""重绘第五课的振荡包络和无穷大判据。"""
import numpy as np

from 绘制例题补图 import graph, save, RED, INK, GUIDE


def shrinking_oscillation():
    ax = graph()
    radius = 1 / np.linspace(1/.34, 350, 1900)
    for x in (-radius, radius):
        edge = np.array([0, x[0]])
        ax.fill_between(edge, -abs(edge), abs(edge), color="#dbe2ff")
        ax.plot(edge, abs(edge), "--", color=GUIDE, lw=1)
        ax.plot(edge, -abs(edge), "--", color=GUIDE, lw=1)
        ax.plot(x, x * np.sin(1/x), color=RED, lw=1.6)
    ax.scatter(0, 0, facecolors="white", edgecolors=INK, zorder=4, s=24)
    ax.set(xticks=[-.3, 0, .3], yticks=[-.3, 0, .3])
    save(ax, "shrinking-oscillation")


def infinite_near_zero():
    for power in (1, 2):
        ax = graph()
        for sign in (-1, 1):
            x = sign * np.linspace(.04, 1.4, 400)
            ax.plot(x, 1/x**power, color=RED, lw=2)
        ax.axvline(0, color=GUIDE, ls=":")
        ax.axhline(0, color=GUIDE, lw=.8)
        ax.axhline(4, color=INK, ls="--", lw=1)
        if power == 1:
            ax.axhline(-4, color=INK, ls="--", lw=1)
        delta = 4**(-1/power)
        ax.axvspan(-delta, delta, color="#dbe2ff", zorder=-1)
        ax.set(xlim=(-1.4, 1.4), ylim=(-9, 9) if power == 1 else (-.5, 9),
               xticks=[-1, -delta, delta, 1], yticks=[-4, 0, 4] if power == 1 else [0, 4, 8])
        save(ax, "infinite-reciprocal" if power == 1 else "infinite-square")


if __name__ == "__main__":
    shrinking_oscillation()
    infinite_near_zero()
