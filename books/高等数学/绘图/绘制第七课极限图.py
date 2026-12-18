from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

plots = Path(__file__).resolve().parents[1] / "assets" / "plots"
teal, rust, gray = "#c2410c", "#2747d4", "#535b65"
plt.rcParams.update({"font.size": 10, "svg.fonttype": "path", "svg.hashsalt": "limit-criteria"})


def axes():
    fig, ax = plt.subplots(figsize=(3.3, 2.25), layout="constrained")
    ax.spines[["top", "right"]].set_visible(False)
    return fig, ax


def save(fig, name):
    fig.savefig(plots / (name + ".svg"), transparent=True, metadata={"Date": None})
    plt.close(fig)


fig, ax = axes()
n = np.arange(1, 15)
sums = [np.sum(1 / np.sqrt(j*j + np.arange(1, j+1))) for j in n]
ax.plot(n, n/np.sqrt(n*n+1), "^", color=gray, markersize=4, label=r"$U_n$")
ax.plot(n, sums, "o", color=teal, markersize=3.6, label=r"$S_n$")
ax.plot(n, n/np.sqrt(n*n+n), "v", color=rust, markersize=4, label=r"$L_n$")
ax.axhline(1, color=gray, linestyle=":", linewidth=1)
ax.set(xlabel=r"$n$", ylabel=r"$y$", xticks=[1, 5, 10, 14])
ax.legend(loc="lower right", frameon=False)
save(fig, "squeezed-sum")

fig, ax = axes()
values = [np.sqrt(2)]
for _ in range(7):
    values.append(np.sqrt(2 + values[-1]))
ax.plot(range(1, 9), values, "o", color=teal)
ax.axhline(2, linestyle="--", color=rust, label=r"$y=2$")
ax.annotate(r"$(1,\sqrt{2})$", (1, values[0]), xytext=(2, 1.47))
ax.set(xlabel=r"$n$", ylabel=r"$a_n$", xticks=[1, 2, 4, 6, 8], ylim=(1.34, 2.09))
ax.legend(loc="center right", frameon=False)
save(fig, "nested-radicals")

fig, ax = axes()
x = np.linspace(-2, 2, 301)
ax.axhline(0, color=gray, linewidth=.6)
ax.axvline(0, color=gray, linewidth=.6)
ax.plot(x, x, "--", color=rust, label=r"$y=x$")
ax.plot(x, np.sin(x), color=teal, label=r"$y=\sin x$")
ax.plot(0, 0, "o", ms=3, color=gray)
ax.set(xlabel=r"$x$", ylabel=r"$y$", aspect="equal")
ax.legend(frameon=False, loc="upper left", fontsize=8)
save(fig, "sine-and-line")

fig, ax = axes()
angle = .85
c, s = np.cos(angle), np.sin(angle)
arc = np.linspace(0, angle, 100)
ax.fill([0, 1, 1], [0, 0, np.tan(angle)], color="#dbe2ff")
ax.fill(np.r_[0, np.cos(arc)], np.r_[0, np.sin(arc)], color="#fde0cc")
ax.fill([0, 1, c], [0, 0, s], color="#89beb4")
ax.plot([0, 1, 1, 0], [0, 0, np.tan(angle), 0], color=gray)
ax.plot([1, c], [0, s], color=teal)
ax.plot(np.cos(arc), np.sin(arc), color=teal)
ax.plot(.24*np.cos(arc), .24*np.sin(arc), color=rust)
for x, y, label, dx, dy in [(0, 0, "O", -.1, -.12), (1, 0, "A", .025, -.1),
                             (c, s, "P", -.14, .035), (1, np.tan(angle), "T", .02, .025)]:
    ax.text(x+dx, y+dy, f"\u0024{label}\u0024")
ax.text(.27, .06, r"$x$")
ax.set_aspect("equal")
ax.set(xlim=(-.13, 1.16), ylim=(-.14, 1.32))
ax.axis("off")
save(fig, "unit-circle-squeeze")
