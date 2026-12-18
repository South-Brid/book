"""重绘第四课的板书示意图。"""
import io
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np


PLOT_DIR = Path(__file__).resolve().parents[1] / "assets/plots"
PAPER, CLAY, INK = "#f1f3f8", "#2747d4", "#141a2b"


def axes():
    fig, ax = plt.subplots(figsize=(5.5, 2.6), layout="constrained", facecolor=PAPER)
    ax.set_facecolor(PAPER)
    ax.spines[["right", "top"]].set_visible(False)
    ax.spines[["left", "bottom"]].set_color("#7a8296")
    ax.tick_params(colors=INK)
    ax.set_xlabel("$x$", loc="right")
    ax.set_ylabel("$y$", loc="top", rotation=0)
    return fig, ax


def save(fig, name):
    buf = io.BytesIO()
    fig.savefig(buf, format="svg", metadata={"Date": None})
    plt.close(fig)
    (PLOT_DIR / f"{name}.svg").write_bytes(
        b"\n".join(line.rstrip() for line in buf.getvalue().splitlines()) + b"\n"
    )


def main():
    matplotlib.rcParams["svg.hashsalt"] = "function-limits"
    fig, ax = axes()
    x = np.linspace(-16, 16, 500)
    ax.plot(x, np.arctan(x), color=CLAY, lw=2.5)
    for level in (-np.pi / 2, np.pi / 2):
        ax.axhline(level, color=INK, ls="--", lw=1)
    ax.axhline(0, color="#7a8296", lw=0.7)
    ax.axvline(0, color="#7a8296", lw=0.7)
    ax.set_yticks([-np.pi / 2, 0, np.pi / 2], [r"$-\pi/2$", "0", r"$\pi/2$"])
    save(fig, "limit-arctan")

    fig, ax = axes()
    x = np.linspace(0.4, 1.6)
    ax.axhspan(1.8, 2.2, color="#dbe2ff")
    for edge in (0.8, 1.2):
        ax.axvline(edge, color=INK, ls=":", lw=1.2)
    ax.plot(x, x + 1, color=CLAY, lw=2.5)
    ax.scatter([1], [2], s=65, facecolors=PAPER, edgecolors=CLAY, zorder=3)
    ax.set_xticks([0.4, 0.8, 1, 1.2, 1.6])
    ax.set_yticks([1.4, 1.8, 2, 2.2, 2.6])
    save(fig, "limit-hole")

    fig, ax = axes()
    left, right = np.linspace(-1, 0), np.linspace(0, 1)
    ax.axvline(0, color="#7a8296", lw=0.8)
    ax.plot(left, left**2, color=INK, lw=2.4, label="$x^2$")
    ax.plot(right, 2**right, color=CLAY, lw=2.4, label="$2^x$")
    ax.scatter([0], [0], color=INK, zorder=3)
    ax.scatter([0], [1], facecolors=PAPER, edgecolors=CLAY, s=65, zorder=3)
    ax.set_yticks([0, 1, 2])
    ax.legend(frameon=False)
    save(fig, "limit-sides")

    fig, ax = axes()
    t = np.linspace(np.pi, 18 * np.pi, 2500)
    ax.plot(1 / t, np.sin(t), color="#7a8296", lw=1.1)
    n = np.arange(1, 19)
    ax.scatter(1 / (n * np.pi), np.zeros(len(n)), s=16, color=INK, zorder=3)
    n = np.arange(1, 9)
    ax.scatter(1 / (2 * n * np.pi + np.pi / 2), np.ones(len(n)),
               s=24, marker="^", color=CLAY, zorder=3)
    ax.set(xlim=(0, 0.33), ylim=(-1.15, 1.18), yticks=[-1, 0, 1])
    save(fig, "limit-oscillation")


if __name__ == "__main__":
    main()
