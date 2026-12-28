/* Motion for the middle of the page: timelines that draw, headings that decode,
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

  /* ---- 2. section headings decode from symbols into words ---- */
  const GLYPHS = "01<>/\\_#=+*[]{}";
  const decode = el => {
    if (el.dataset.decoded) return; el.dataset.decoded = "1";
    const text = el.textContent, n = text.length, t0 = performance.now(), dur = 380 + n * 34;
    el.setAttribute("aria-label", text);
    const step = now => {
      const k = Math.min(1, (now - t0) / dur);
      let out = "";
      for (let i = 0; i < n; i++) {
        const c = text[i];
        if (c === " " || i / n < k * 1.15 - .15) out += c;
        else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = k < 1 ? out : text;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (!RM) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { decode(e.target); io.unobserve(e.target); } }), { threshold: .6 });
    $$(".mh-h2").forEach(h => { h.style.minWidth = h.offsetWidth ? "" : ""; io.observe(h); });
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
