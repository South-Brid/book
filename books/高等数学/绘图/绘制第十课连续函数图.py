"""重绘第十课的连续函数示意图。"""
from pathlib import Path

import matplotlib.pyplot as plt
import numpy as np

dest = Path(__file__).resolve().parents[1] / "assets" / "plots"
blue, red = "#254cad", "#a7462a"


def axes():
    fig, ax = plt.subplots(figsize=(3.4, 2.65), layout="constrained")
    ax.spines[["top", "right"]].set_visible(False)
    ax.set_xlabel("$x$", loc="right")
    ax.set_ylabel("$y$", rotation=0, loc="top")
    return fig, ax


def save(fig, name):
    fig.savefig(dest / f"continuous-{name}.svg")
    plt.close(fig)


fig, ax = axes()
for k in (-1, 0, 1):
    x = np.linspace(-1.53, 1.53, 220) + k * np.pi
    ax.plot(x, np.tan(x), color=blue)
for x in (-np.pi / 2, np.pi / 2):
    ax.axvline(x, ls="--", color=red)
ax.axhline(0, lw=.7, color="gray")
ax.set(xlim=(-3.3, 3.3), ylim=(-4, 4), title=r"$y=\tan x$")
ax.set_xticks([-np.pi, -np.pi / 2, 0, np.pi / 2, np.pi],
              [r"$-\pi$", r"$-\pi/2$", "0", r"$\pi/2$", r"$\pi$"])
save(fig, "tangent")

fig, ax = axes()
x = np.linspace(-np.pi / 2, np.pi / 2, 200)
ax.plot(x, x, ":", color="gray", label="$y=x$")
for xx, yy, color, label in [(x, np.sin(x), blue, r"$\sin x$"),
                              (np.sin(x), x, red, r"$\arcsin x$")]:
    ax.plot(xx, yy, color=color, label=label)
    ax.scatter(xx[[0, -1]], yy[[0, -1]], color=color, s=14)
ax.set_aspect("equal")
ax.legend(fontsize=8, loc="upper left")
save(fig, "inverse")

fig, ax = axes()
x = np.linspace(-2, 2, 250)
y = np.sin(np.pi * x / 2)
ax.plot(x, y, color=blue, label=r"$y=\sin(\pi x/2)$")
ax.scatter([-2, -1, 1, 2], [0, -1, 1, 0], color=blue)
for level in (-1, 1):
    ax.axhline(level, color=red, ls=":", lw=1)
ax.set(ylim=(-1.35, 1.35), xticks=range(-2, 3), yticks=[-1, 0, 1])
ax.legend(fontsize=8)
save(fig, "extrema")

fig, ax = axes()
ax.plot([0, 1], [1, 4], color=blue)
ax.scatter([0, 1], [1, 4], facecolors="white", edgecolors=blue, zorder=3)
ax.set(xticks=[0, 1], xticklabels=["$a$", "$b$"], yticks=[1, 4],
       xlim=(-.1, 1.1), ylim=(.5, 4.5))
save(fig, "open")

fig, ax = axes()
x = np.linspace(-1.25, 1.25, 300)
ax.plot(x, x**3-x+1, label="$y=x^3-x+1$", color=blue)
ax.axhline(1, color=red, linestyle="--", label=r"$y=\mu=1$")
ax.scatter([-1, 0, 1], [1]*3, color=red, zorder=3)
ends = x[[0, -1]]
ax.scatter(ends, ends**3-ends+1, color=blue)
ax.set_xticks([-1.25, -1, 0, 1, 1.25], ["$a$", "-1", "0", "1", "$b$"])
ax.legend(loc="upper left", fontsize=8)
save(fig, "intermediate")

fig, ax = axes()
x = np.linspace(0, np.pi, 200)
ax.plot(x, np.cos(x), color=blue, label=r"$y=\cos x$")
ax.axhline(0, color="gray", lw=.8)
ax.scatter([np.pi / 2], [0], color=red, zorder=3)
ax.set_xticks([0, np.pi / 2, np.pi], ["0", r"$\pi/2$", r"$\pi$"])
ax.legend()
save(fig, "cosine")
