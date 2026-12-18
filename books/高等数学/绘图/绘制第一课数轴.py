"""用 Matplotlib 重新生成 Vue 课程使用的 SVG 图表。"""

import io
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt


PLOT_DIR = Path(__file__).resolve().parents[1] / "assets/plots"
ACCENT = "#2747d4"
INK = "#141a2b"
PAPER = "#f1f3f8"


def number_lines(rows):
    """Each row contains a formula, a left/right endpoint and their inclusion flags."""
    fig, axes = plt.subplots(len(rows), figsize=(4.8, 0.77 * len(rows)), squeeze=False)
    fig.subplots_adjust(left=0.02, right=0.97, top=0.98, bottom=0.02, hspace=0.12)
    for ax, (formula, left, right, closed_left, closed_right) in zip(axes.flat, rows):
        ax.set(xlim=(-1.65, 3.65), ylim=(-0.6, 0.78))
        ax.axis("off")
        ax.text(-1.62, 0.54, formula, va="center", color=INK, fontsize=14)
        ax.annotate("", (3.6, 0), (-1.6, 0), zorder=0, arrowprops=dict(arrowstyle="->", color="#7a8296"))
        if left is None and right is None:
            # The integer set consists of individual points, extending in both directions.
            for x in range(-1, 4):
                ax.plot(x, 0, "o", color=ACCENT)
                ax.text(x, -0.16, str(x), ha="center", va="top", color=INK)
            for x in (-1.48, 3.42):
                ax.text(x, 0.04, "…", color=ACCENT, ha="center", va="center")
            continue
        start = -1.5 if left is None else left
        stop = 3.48 if right is None else right
        ax.plot([start, stop], [0, 0], color=ACCENT, lw=3, solid_capstyle="butt")
        for value, included in ((left, closed_left), (right, closed_right)):
            if value is not None:
                ax.plot(value, 0, "o", ms=8, mec=ACCENT, mew=1.7, mfc=ACCENT if included else PAPER)
                ax.text(value, -0.16, str(value), ha="center", va="top", color=INK)
        if left is None or right is None:
            ax.plot(start if left is None else stop, 0, "<" if left is None else ">", color=ACCENT)
    stream = io.BytesIO()
    fig.savefig(stream, format="svg", facecolor=PAPER, metadata={"Date": None})
    plt.close(fig)
    return b"\n".join(line.rstrip() for line in stream.getvalue().splitlines()) + b"\n"


def main():
    matplotlib.rcParams["svg.hashsalt"] = "lesson-one"
    charts = {
        "rays": [
            (r"$x>1\quad (1,+\infty)$", 1, None, False, False),
            (r"$x\geq 2\quad [2,+\infty)$", 2, None, True, False),
            (r"$x<0\quad (-\infty,0)$", None, 0, False, False),
            (r"$x\leq 2\quad (-\infty,2]$", None, 2, False, True),
        ],
        "bounds": [
            (r"$0<x<1\quad (0,1)$", 0, 1, False, False),
            (r"$\mathbb{Z}$", None, None, False, False),
        ],
    }
    PLOT_DIR.mkdir(parents=True, exist_ok=True)
    for name, rows in charts.items():
        (PLOT_DIR / f"{name}.svg").write_bytes(number_lines(rows))


if __name__ == "__main__":
    main()
