/* Motion for the middle of the page: timelines that draw,
   project cards that tilt, and staggered card entrances. All of it stops for
   reduced motion. */
(() => {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $$ = s => [...document.querySelectorAll(s)];

  /* ---- 1. timelines draw as you scroll; dots light when their card arrives ---- */
  const tls = $$(".vtl");
  tls.forEach(tl => { const f = document.createElement("span"); f.className = "vtl-fill"; f.setAttribute("aria-hidden", "true"); tl.prepend(f); });
  const paintTL = () => {
    const mid = innerHeight * .62;
    tls.forEach(tl => {
      const r = tl.getBoundingClientRect(); if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const p = Math.max(0, Math.min(1, (mid - r.top) / r.height));
      tl.querySelector(".vtl-fill").style.transform = `scaleY(${p.toFixed(4)})`;
      tl.querySelectorAll(".vt-item").forEach(li => li.classList.toggle("lit", li.getBoundingClientRect().top + 30 < mid));
    });
  };
  if (RM) { tls.forEach(tl => { tl.querySelector(".vtl-fill").style.transform = "scaleY(1)"; tl.querySelectorAll(".vt-item").forEach(li => li.classList.add("lit")); }); }
  else {
    let tk = false;
    addEventListener("scroll", () => { if (tk) return; tk = true; requestAnimationFrame(() => { paintTL(); tk = false; }); }, { passive: true });
    addEventListener("resize", paintTL); paintTL();
  }

  /* ---- 3. project cards tilt toward the cursor ---- */
  if (!RM && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    document.addEventListener("pointermove", e => {
      const c = e.target.closest && e.target.closest(".p-card, .vt-card"); if (!c) return;
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      const max = c.classList.contains("p-card") ? 7 : 2.2;
      c.classList.add("tilting");
      c.style.setProperty("--mx", (x * 100).toFixed(1) + "%"); c.style.setProperty("--my", (y * 100).toFixed(1) + "%");
      c.style.transform = `perspective(900px) rotateX(${((.5 - y) * max).toFixed(2)}deg) rotateY(${((x - .5) * max).toFixed(2)}deg) translateY(-4px)`;
    }, { passive: true });
    document.addEventListener("pointerout", e => {
      const c = e.target.closest && e.target.closest(".p-card, .vt-card"); if (!c || c.contains(e.relatedTarget)) return;
      c.classList.remove("tilting"); c.style.transform = "";
    });
  }

  /* ---- 4. cards in a grid rise one after another ---- */
  const stagger = () => $$(".project-grid, .bento").forEach(g => [...g.children].forEach((c, i) => c.style.setProperty("--stg", (i % 4) * 90 + "ms")));
  stagger(); setTimeout(stagger, 800);
})();
