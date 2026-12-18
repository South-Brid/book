"""生成第九课的增量、端点和分段函数图。"""
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
import numpy as np

PLOTS = Path(__file__).resolve().parents[1] / "assets" / "plots"
TEAL, RUST, GRAY = "#c2410c", "#2747d4", "#565e72"
plt.rcParams.update({"font.size": 10, "svg.hashsalt": "continuity"})


def axes():
    fig, ax = plt.subplots(figsize=(3.4, 2.45), layout="constrained")
    ax.spines[["right", "top"]].set_visible(False)
    ax.axhline(0, color=GRAY, lw=.65)
    ax.axvline(0, color=GRAY, lw=.65)
    ax.set(xlabel=r"$x$", ylabel=r"$y$")
    return fig, ax


def branch(ax, start, end, func, label, color=TEAL):
    x = np.linspace(start, end, 260)
    ax.plot(x, func(x), color=color, label=label, lw=1.8)


def point(ax, x, y, closed):
    ax.scatter(x, y, s=40, zorder=4, facecolor=TEAL if closed else "white",
               edgecolor=TEAL, linewidth=1.5)


def save(fig, name):
    fig.savefig(PLOTS / f"continuity-{name}.svg", transparent=True, metadata={"Date": None})
    plt.close(fig)


fig, ax = axes()
branch(ax, 0, 1.48, lambda x: .5+x*x, r"$y=f(x)$")
a, b = .58, 1.2
c, d = .5+a*a, .5+b*b
ax.plot([a, a, b, b], [0, c, c, d], "--", color=GRAY, lw=.9)
ax.annotate("", (b, c-.18), (a, c-.18), arrowprops={"arrowstyle": "<->", "color": RUST})
ax.annotate("", (b+.07, d), (b+.07, c), arrowprops={"arrowstyle": "<->", "color": RUST})
ax.text(.75, c-.44, r"$\Delta x$")
ax.text(b+.11, (c+d)/2, r"$\Delta y$")
ax.scatter([a, b], [c, d], s=18, color=TEAL)
ax.set(xticks=[a,b], xticklabels=[r"$x_0$", r"$x_0+\Delta x$"],
       yticks=[c,d], yticklabels=[r"$f(x_0)$", r"$f(x_0+\Delta x)$"], xlim=(0,1.65))
save(fig, "increment")

fig, ax = axes()
branch(ax, -1.3, 0, lambda x: x+1, r"$x+1$")
branch(ax, 0, 1.3, lambda x: 2-.4*x, r"$2-0.4x$", RUST)
point(ax, 0, 1, True)
point(ax, 0, 2, False)
ax.set(xticks=[-1,0,1], yticks=[0,1,2], ylim=(-.4,2.4))
save(fig, "one-sided")

fig, ax = axes()
branch(ax, -1.4, 0, lambda x: x+1, r"$x+1$")
branch(ax, 0, 1.35, np.exp, r"$e^x$", RUST)
point(ax, 0, 1, True)
ax.legend(frameon=False)
save(fig, "joined")

fig, ax = axes()
branch(ax, -4, 0, lambda x: np.sinc(x/np.pi), r"$y=\frac{\sin x}{x}$")
branch(ax, 0, 4, lambda x: np.sinc(x/np.pi), None)
point(ax, 0, 1, True)
ax.legend(frameon=False, loc="lower center")
ax.set(ylim=(-.48,1.2), yticks=[0,1])
save(fig, "sinc")

fig, ax = axes()
branch(ax, -1.3, 1, lambda x: x*x+1, r"$x^2+1$")
branch(ax, 1, 2.1, lambda x: 2*x-1, r"$2x-1$", RUST)
point(ax, 1, 2, True)
point(ax, 1, 1, False)
ax.legend(frameon=False)
ax.set(xticks=[-1,0,1,2], yticks=[0,1,2,3])
save(fig, "unequal")

fig, ax = plt.subplots(figsize=(3.4,1.5), layout="constrained")
for y, closed in [(1,False),(0,True)]:
    ax.plot([-.12,1.12],[y,y],color=GRAY,lw=1)
    ax.plot([0,1],[y,y],color=TEAL,lw=3)
    point(ax,[0,1],[y,y],closed)
    ax.text(-.42,y,r"$[a,b]$" if closed else r"$(a,b)$",va="center")
for x, lab, inside in [(0,"a",.18),(1,"b",.82)]:
    ax.text(x,-.29,f"${lab}$",ha="center")
    ax.annotate("", (x,.2), (inside,.2),arrowprops={"arrowstyle":"->","color":RUST})
ax.set(xlim=(-.47,1.15),ylim=(-.4,1.3))
ax.axis("off")
save(fig,"intervals")

fig, ax = axes()
branch(ax,-2.7,2,lambda x:x+2,r"$y=x+2$")
branch(ax,2,3.1,lambda x:x+2,None)
point(ax,2,4,False)
ax.set(xticks=[-2,0,2],yticks=[0,2,4])
ax.legend(frameon=False)
save(fig,"quotient-hole")

fig, ax = axes()
branch(ax,-1.6,0,np.exp,r"$y=e^x$")
branch(ax,0,1.1,np.exp,None)
point(ax,0,1,False)
point(ax,0,2,True)
ax.set(xticks=[-1,0,1],yticks=[0,1,2,3])
ax.legend(frameon=False)
save(fig,"exp-changed")

fig, ax = axes()
branch(ax,-2,-1,np.zeros_like,None)
branch(ax,-1,1,lambda x:x+1,r"$x+1$",RUST)
branch(ax,1,2,np.zeros_like,None)
point(ax,-1,0,True)
point(ax,1,0,False)
point(ax,1,1,True)
point(ax,1,2,False)
ax.set(xticks=[-2,-1,0,1,2],yticks=[0,1,2],ylim=(-.3,2.4))
save(fig,"jump")

fig, ax = axes()
branch(ax,-1.2,1,lambda x:x*x+1,r"$x^2+1$")
branch(ax,1.01,3,lambda x: np.log(x-1),r"$\ln(x-1)$",RUST)
point(ax,1,2,True)
ax.axvline(1,color=GRAY,ls=":",lw=1)
ax.set(xticks=[-1,0,1,2,3],ylim=(-4.5,3.5))
ax.legend(frameon=False,fontsize=8)
save(fig,"log-join")

fig, ax = axes()
branch(ax,-1.2,0,lambda x:-np.ones_like(x),r"$-1$")
branch(ax,0,.99,lambda x:1/(x-1),r"$\frac{1}{x-1}$",RUST)
branch(ax,1.01,2.5,lambda x:1/(x-1),None,RUST)
point(ax,0,-1,True)
ax.axvline(1,color=GRAY,ls=":",lw=1)
ax.set(xticks=[-1,0,1,2],ylim=(-5,5))
ax.legend(frameon=False,fontsize=8)
save(fig,"reciprocal-join")
