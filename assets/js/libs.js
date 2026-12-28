/* Effects built on open-source libraries, loaded from a CDN:
   Lenis (smooth scroll), GSAP (hero name + tile ripple), Motion (springy
   project cards), tsParticles confetti (after a message is sent), plus a
   marquee of tools in the style of Magic UI's Marquee.
   Each block checks that its library loaded, so the site still works without it. */
(() => {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];

  /* ---------- marquee of tools ---------- */
  const mq = $("#marquee");
  if (mq && typeof SKILLS !== "undefined") {
    const pick = ["Python", "C++", "C", "ROS2", "PyTorch", "OpenCV", "TensorFlow", "Computer Vision", "Reinforcement Learning", "Sensor Fusion",
      "Raspberry Pi", "STM32", "Arduino", "SolidWorks", "Fusion 360", "TypeScript", "React", "FastAPI", "Gazebo", "MATLAB", "Git / GitHub"];
    const disc = name => Object.keys(SKILLS).find(k => SKILLS[k].includes(name));
    const row = list => list.filter(disc).map(n => `<span class="mq-item"><i style="background:${DISCIPLINES[disc(n)].color}"></i>${n}</span>`).join("");
    const half = Math.ceil(pick.length / 2), a = row(pick.slice(0, half)), b = row(pick.slice(half));
    mq.innerHTML = `<div class="mq-row"><div class="mq-track">${a}${a}</div></div><div class="mq-row rev"><div class="mq-track">${b}${b}</div></div>`;
  }

  /* ---------- Lenis smooth scrolling (desktop only) ---------- */
  if (!RM && window.Lenis && matchMedia("(pointer: fine)").matches) {
    document.documentElement.style.scrollBehavior = "auto";
    const lenis = new Lenis({ lerp: .09, wheelMultiplier: 1, anchors: { offset: -76 }, prevent: n => !!(n.closest && n.closest("[data-lenis-prevent], .modal, .drawer")) });
    window.lenis = lenis;
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
    // pause page scrolling while a popup is open
    new MutationObserver(() => { document.body.style.overflow === "hidden" ? lenis.stop() : lenis.start(); })
      .observe(document.body, { attributes: true, attributeFilter: ["style"] });
  }

  /* ---------- GSAP: the name bounces in; tiles ripple when clicked ---------- */
  if (!RM && window.gsap) {
    const letters = $$("#firstName .ltr");
    if (letters.length) {
      gsap.set(letters, { yPercent: -120, opacity: 0, rotate: () => gsap.utils.random(-25, 25) });
      const go = () => gsap.to(letters, { yPercent: 0, opacity: 1, rotate: 0, duration: 1.1, ease: "bounce.out", stagger: .07, delay: .55, clearProps: "transform" });
      document.documentElement.classList.contains("loaded") ? go() : new MutationObserver((m, o) => { if (document.documentElement.classList.contains("loaded")) { o.disconnect(); go(); } }).observe(document.documentElement, { attributes: true });
    }
    const geo = $("#geo");
    if (geo) geo.addEventListener("click", e => {
      const tiles = [...geo.children], t = e.target.closest(".gt"); if (!t) return;
      gsap.timeline()
        .to(tiles, { scale: .82, rotate: (i) => (i % 2 ? 6 : -6), duration: .22, ease: "power2.in", stagger: { grid: [3, 3], from: tiles.indexOf(t), amount: .3 } })
        .to(tiles, { scale: 1, rotate: 0, duration: .9, ease: "elastic.out(1, .45)", stagger: { grid: [3, 3], from: tiles.indexOf(t), amount: .3 } }, "-=.15");
    });
  }

  /* ---------- Motion: project cards spring in ---------- */
  if (!RM && window.Motion && Motion.inView && Motion.animate) {
    const grid = $(".project-grid") || $("#projects .grid") || ($(".p-card") && $(".p-card").parentElement);
    if (grid) {
      const cards = [...grid.querySelectorAll(".p-card")];
      cards.forEach(c => { c.classList.remove("reveal"); c.style.opacity = 0; c.style.transform = "translateY(46px) scale(.94)"; });
      const cols = () => Math.max(1, Math.round(grid.clientWidth / (cards[0] ? cards[0].offsetWidth : 1)));
      const show = (c, i) => {
        if (c.dataset.shown) return; c.dataset.shown = 1;
        Motion.animate(c, { opacity: [0, 1], transform: ["translateY(46px) scale(.94)", "translateY(0px) scale(1)"] },
          { type: "spring", stiffness: 260, damping: 20, delay: (i % cols()) * .08 }).then(() => { c.style.transform = ""; c.style.opacity = ""; });
      };
      // each card reveals itself: on a phone the grid is far taller than the screen
      cards.forEach((c, i) => Motion.inView(c, () => show(c, i), { amount: .2 }));
      // safety net: never leave a card invisible
      setTimeout(() => cards.forEach(c => { if (!c.dataset.shown && c.getBoundingClientRect().top < innerHeight) { c.style.opacity = ""; c.style.transform = ""; c.dataset.shown = 1; } }), 2500);
    }
  }

  /* ---------- the robot mascot: peeks up, blinks, waves when a message is sent ---------- */
  const bot = $("#bot");
  if (bot) {
    // spring-driven peek: the scroll sets a target, a spring chases it, so the robot
    // glides up and down at the same pace both ways, leans as it moves and settles with a small bounce
    const foot = document.getElementById("footer"), perch = bot.parentElement;
    let target = 0, pos = 0, vel = 0, last = 0, raf = 0, waved = false;
    const RMq = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const aim = () => {
      const range = Math.min(perch.offsetHeight * 1.6, foot.offsetHeight * .85);
      const shown = innerHeight - foot.getBoundingClientRect().top;
      target = Math.min(1, Math.max(0, shown / range));
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(step); }
    };
    const draw = () => {
      const h = bot.offsetHeight, lean = Math.max(-9, Math.min(9, -vel * 5)), squash = Math.max(.93, 1 - Math.abs(vel) * .025);
      bot.style.transform = `translateY(${(h * (1 - .92 * pos)).toFixed(1)}px) rotate(${lean.toFixed(2)}deg) scale(${(2 - squash).toFixed(3)}, ${squash.toFixed(3)})`;
      bot.style.setProperty("--rise", pos.toFixed(3));
    };
    const step = now => {
      const dt = Math.min(.032, (now - last) / 1000); last = now;
      if (RMq) { pos = target; vel = 0; }
      else { vel += ((target - pos) * 170 - vel * 19) * dt; pos += vel * dt; } // stiffness 170, damping 19
      draw();
      const up = target > .98; bot.classList.toggle("up", up);
      if (up && pos > .9 && !waved) { waved = true; setTimeout(() => bot.click(), 150); } // wave hello the first time
      raf = Math.abs(target - pos) < .0005 && Math.abs(vel) < .0005 ? 0 : requestAnimationFrame(step);
      if (!raf) { pos = target; draw(); }
    };
    addEventListener("scroll", aim, { passive: true });
    addEventListener("resize", aim); aim();
    bot.addEventListener("click", () => { bot.classList.remove("wave"); void bot.offsetWidth; bot.classList.add("wave"); });
    document.addEventListener("cf:sent", () => { bot.classList.add("wave", "happy"); setTimeout(() => bot.classList.remove("happy"), 4000); });
    bot.addEventListener("animationend", e => { if (e.animationName === "botWave") bot.classList.remove("wave"); });
    bot.removeAttribute("aria-hidden"); bot.setAttribute("role", "button"); bot.setAttribute("aria-label", "Robot mascot, click to make it wave"); bot.tabIndex = 0;
    bot.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); bot.click(); } });
  }

  /* ---------- tsParticles: confetti when a message is sent ---------- */
  document.addEventListener("cf:sent", e => {
    if (RM || typeof window.confetti !== "function") return;
    const r = e.detail.getBoundingClientRect();
    confetti({ particleCount: 140, spread: 85, startVelocity: 38, origin: { x: (r.left + r.width / 2) / innerWidth, y: r.top / innerHeight },
      colors: ["#0b7468", "#14b8a6", "#2dd4bf", "#e8743b", "#f2e2c4"] });
  });
})();
