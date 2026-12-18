from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

plots = Path(__file__).resolve().parents[1] / "assets" / "plots"
plt.rcParams.update({"font.size": 10, "svg.hashsalt": "infinitesimal-comparison"})


def compare(x, curves, filename):
    fig, ax = plt.subplots(figsize=(3.35, 2.4), layout="constrained")
    ax.axhline(0, color="#565e72", linewidth=0.7)
    ax.axvline(0, color="#565e72", linewidth=0.7)
    for y, label, color, style in curves:
        ax.plot(x, y, color=color, linestyle=style, label=label)
    ax.plot(0, 0, "o", color="#34312d", markersize=3)
    ax.set(xlabel=r"$x$", ylabel=r"$y$")
    ax.spines[["right", "top"]].set_visible(False)
    ax.legend(frameon=False, fontsize=9)
    fig.savefig(plots / filename, transparent=True, metadata={"Date": None})
    plt.close(fig)


x = np.linspace(-0.85, 0.85, 301)
line = (x, r"$y=x$", "#2747d4", "--")
compare(x, [line, (x**3, r"$y=x^3$", "#c2410c", "-")], "order-cubic.svg")
compare(x, [line, (np.log1p(x), r"$y=\ln(1+x)$", "#c2410c", "-")], "order-log.svg")
compare(x, [line, (np.expm1(x), r"$y=e^x-1$", "#c2410c", "-")], "order-exp.svg")
