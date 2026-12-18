"""对照同一分母在 x = 1 处产生的竖直渐近线与可去间断点。"""
import numpy as np

from 绘制例题补图 import graph, mark, save, RED, GUIDE


def draw_examples():
    left = np.linspace(.4, .995, 400)
    right = np.linspace(1.005, 1.6, 400)

    ax = graph()
    ax.axvline(1, ls="--", color=GUIDE)
    ax.axhline(0, lw=.8, color=GUIDE)
    for x in (left, right):
        ax.plot(x, (2*x-3)/((x-1)*(x-4)), color=RED, lw=2)
    ax.set(xlim=(.4, 1.6), ylim=(-12, 12), xticks=[.5, 1, 1.5], yticks=[-10, 0, 10])
    save(ax, "limit-rules-pole")

    ax = graph()
    x = np.linspace(.4, 1.6, 400)
    ax.axhline(-1/3, ls=":", color=GUIDE)
    ax.plot(x, 1/(x-4), color=RED, lw=2)
    mark(ax, 1, -1/3, False)
    ax.set(xticks=[.5, 1, 1.5], yticks=[-.4, -1/3, -.28],
           yticklabels=["−0.4", "$-1/3$", "−0.28"])
    save(ax, "limit-rules-hole")


if __name__ == "__main__":
    draw_examples()
