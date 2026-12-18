"""用 Matplotlib 重新生成 Vue 课程使用的 SVG 图表。"""
import io
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np


PLOT_DIR = Path(__file__).resolve().parents[1] / "assets/plots"
PAPER, INK, CLAY = "#f1f3f8", "#141a2b", "#2747d4"


def draw(name):
    band = name.startswith("band")
    fig, ax = plt.subplots(figsize=(7.6, 2.75) if band else (4.4, 2.55),
                           layout="constrained", facecolor=PAPER)
    ax.set_facecolor(PAPER)
    n = np.arange(1, 19 if band else 13)
    ax.set_xlim(0.4, n[-1] + 0.6)
    ax.set_xticks([1, 2, 4, 6, 8, 10, 12, 14, 16, 18] if band else [1, 2, 4, 6, 8, 10, 12])
    ax.set_xlabel("$n$", loc="right")
    ax.set_ylabel("$a_n$", rotation=0, loc="top", labelpad=8)
    ax.spines[["top", "right"]].set_visible(False)
    ax.spines[["bottom", "left"]].set_color("#7a8296")
    ax.tick_params(colors=INK, labelsize=9)
    ax.set_axisbelow(True)
    ax.grid(axis="x", color="#dfe3ec", lw=0.6)
    if band:
        k = int(name.removeprefix("band"))
        eps = 1 / k
        y = 1 + (-1.0) ** (n + 1) / n
        ax.axhspan(1-eps, 1+eps, color="#dbe2ff", zorder=0)
        for edge in (1-eps, 1+eps):
            ax.axhline(edge, color=CLAY, ls=":", lw=1)
        ax.axhline(1, color=INK, lw=1)
        ax.axvline(k, color="#565e72", ls="--", lw=1)
        ax.text(k+0.16, 1.93, f"$N={k}$", color=INK)
        ax.scatter(n[n <= k], y[n <= k], s=30, facecolors=PAPER, edgecolors=CLAY, zorder=3)
        ax.scatter(n[n > k], y[n > k], s=30, color=CLAY, zorder=3)
        ax.set_ylim(0.39, 2.12)
        ax.set_yticks([1-eps, 1, 1+eps, 2], [f"{1-eps:g}", "1", f"{1+eps:g}", "2"])
    elif name == "fraction":
        ax.axhline(1, color=INK, ls="--", lw=1)
        ax.scatter(n, n/(n+1), s=28, color=CLAY)
        ax.set(ylim=(0.42, 1.08), yticks=[0.5, 0.75, 1])
    else:
        y = (-1) ** (n+1)
        for height in (-1, 1):
            ax.axhline(height, color="#7a8296", ls=":", lw=1)
        ax.scatter(n, y, s=30, color=CLAY, zorder=3)
        ax.set(ylim=(-1.35, 1.35), yticks=[-1, 0, 1])
    stream = io.BytesIO()
    fig.savefig(stream, format="svg", metadata={"Date": None})
    plt.close(fig)
    return b"\n".join(line.rstrip() for line in stream.getvalue().splitlines()) + b"\n"


def main():
    matplotlib.rcParams["svg.hashsalt"] = "lesson-three"
    PLOT_DIR.mkdir(parents=True, exist_ok=True)
    for name in ("fraction", "band2", "band4", "band10", "alternate"):
        (PLOT_DIR / f"{name}.svg").write_bytes(draw(name))


if __name__ == "__main__":
    main()
