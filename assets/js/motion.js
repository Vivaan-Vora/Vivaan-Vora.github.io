/* Animated components: rotating headline, terminal, live cart-pole sim,
   activity feed, skill-logo marquee, counters, card spotlight. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const whenVisible = (el, fn, opts = {}) => {
    if (!el) return;
    if (!("IntersectionObserver" in window)) return fn(true);
    new IntersectionObserver(es => es.forEach(e => fn(e.isIntersecting)), opts).observe(el);
  };

  /* ---------- rotating headline word ---------- */
  const rot = $("#rotWord");
  if (rot) {
    const words = ["robots", "vision systems", "controllers", "ML pipelines", "AI agents"];
    let i = 0;
    if (!RM) setInterval(() => {
      rot.classList.add("out");
      setTimeout(() => { i = (i + 1) % words.length; rot.textContent = words[i]; rot.classList.remove("out"); rot.classList.add("in"); setTimeout(() => rot.classList.remove("in"), 450); }, 300);
    }, 2400);
  }

  /* ---------- hero blobs follow the mouse a little ---------- */
  const bg = $(".hero-bg");
  if (bg && !RM) window.addEventListener("pointermove", e => {
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    bg.style.setProperty("--px", (x * 30).toFixed(1) + "px"); bg.style.setProperty("--py", (y * 30).toFixed(1) + "px");
  }, { passive: true });

  /* ---------- terminal typewriter (real results only) ---------- */
  const term = $("#termOut");
  if (term) {
    const script = [
      ["$ rocket-cv --device raspberry-pi", "tracking flight @ 28 FPS over Wi-Fi", "post-flight tracking error: -18%"],
      ["$ fall-detect --model random-forest", "6 activity classes · 2,400 labeled samples", "fall-detection accuracy: 97%"],
      ["$ pendulum --config stable --disturb", "recovery 0.14 s · overshoot 16.64%", "steady-state error: 0.0028°"],
      ["$ mammoly --audit bias", "1,800+ clinical records", "validation accuracy: 91%"],
      ["$ rag-agents --vector-db pinecone", "3 orchestration architectures", "avg agent latency: -22%"],
      ["$ triage --fuzz 6000", "24/24 edge cases pass · 0 crashes", "identical output on Python 3.9-3.13"]
    ];
    if (RM) {
      term.innerHTML = script.map(b => `<span class="cmd">${esc(b[0])}</span>\n${b.slice(1).map(o => `<span class="ok">✓</span> ${esc(o)}`).join("\n")}`).join("\n\n");
    } else {
      let running = false, visible = false;
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      const loop = async () => {
        running = true;
        {
          for (const block of script) {
            while (!visible) await sleep(300);
            const lines = term.innerHTML ? term.innerHTML.split("\n") : [];
            if (lines.length > 8) term.innerHTML = lines.slice(-5).join("\n");
            const prefix = term.innerHTML ? term.innerHTML + "\n" : "";
            const cmd = block[0];
            for (let k = 1; k <= cmd.length; k++) { term.innerHTML = prefix + `<span class="cmd">${esc(cmd.slice(0, k))}</span><span class="caret"></span>`; await sleep(28 + Math.random() * 40); }
            term.innerHTML = prefix + `<span class="cmd">${esc(cmd)}</span>`;
            await sleep(350);
            for (const out of block.slice(1)) { term.innerHTML += `\n<span class="ok">✓</span> ${esc(out)}`; await sleep(420); }
            term.innerHTML += `\n<span class="caret"></span>`; await sleep(1500);
            term.innerHTML = term.innerHTML.replace(/\n<span class="caret"><\/span>$/, "");
          }
        }
      };
      whenVisible(term, v => { visible = v; if (v && !running) loop(); });
    }
  }

  /* ---------- live PID cart-pole ---------- */
  const cv = $("#pendulum");
  if (cv) {
    const ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    const M = 1, m = .25, l = .5, g = 9.81, dt = 1 / 240, K = { p: 55, i: 6, d: 9, x: 2.2, v: 3.6 };
    let x = 0, xd = 0, th = .14, thd = 0, I = 0, t = 0, F = 0, nextPush = 3, pushDir = 1, flash = 0;
    const hist = [];
    const step = () => {
      if (t >= nextPush) { thd += pushDir * 1.1; pushDir *= -1; nextPush += 4; flash = 1; }
      I = Math.max(-.5, Math.min(.5, I + th * dt));
      F = Math.max(-40, Math.min(40, K.p * th + K.i * I + K.d * thd + K.x * x + K.v * xd));
      const s = Math.sin(th), c = Math.cos(th), tot = M + m, tmp = (F + m * l * thd * thd * s) / tot;
      const thdd = (g * s - c * tmp) / (l * (4 / 3 - m * c * c / tot)), xdd = tmp - m * l * thdd * c / tot;
      xd += xdd * dt; x += xd * dt; thd += thdd * dt; th += thd * dt; t += dt;
      if (Math.abs(th) > 1.2) { x = 0; xd = 0; th = .14; thd = 0; I = 0; }
    };
    const teal = "#2dd4bf", dim = "rgba(255,255,255,.14)", txt = "rgba(255,255,255,.6)";
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const scale = 150, cx = W / 2 + x * scale, groundY = 205;
      // grid
      ctx.strokeStyle = "rgba(255,255,255,.05)"; ctx.lineWidth = 1;
      for (let gx = ((-x * scale) % 40 + 40) % 40; gx < W; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, 20); ctx.lineTo(gx, groundY); ctx.stroke(); }
      // track
      ctx.strokeStyle = dim; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(20, groundY + 14); ctx.lineTo(W - 20, groundY + 14); ctx.stroke();
      // force arrow
      const fa = F * 2.2;
      if (Math.abs(fa) > 2) { ctx.strokeStyle = "#f59e0b"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(cx, groundY); ctx.lineTo(cx + fa, groundY); ctx.stroke();
        ctx.fillStyle = "#f59e0b"; ctx.beginPath(); ctx.moveTo(cx + fa + Math.sign(fa) * 7, groundY); ctx.lineTo(cx + fa, groundY - 5); ctx.lineTo(cx + fa, groundY + 5); ctx.fill(); }
      // cart
      ctx.fillStyle = "#e6f4f1"; ctx.beginPath(); ctx.roundRect(cx - 34, groundY - 12, 68, 24, 6); ctx.fill();
      ctx.fillStyle = "#0f2e33"; [cx - 20, cx + 20].forEach(wx => { ctx.beginPath(); ctx.arc(wx, groundY + 12, 5, 0, 7); ctx.fill(); });
      // pole
      const L = 150, px = cx + L * Math.sin(th), py = groundY - L * Math.cos(th);
      ctx.strokeStyle = flash > 0 ? `rgba(245,158,11,${.4 + flash * .6})` : teal; ctx.lineWidth = 6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx, groundY - 6); ctx.lineTo(px, py); ctx.stroke();
      ctx.fillStyle = teal; ctx.beginPath(); ctx.arc(px, py, 11, 0, 7); ctx.fill();
      ctx.fillStyle = "#0f2e33"; ctx.beginPath(); ctx.arc(cx, groundY - 6, 4, 0, 7); ctx.fill();
      // angle trace
      const top = 250, hgt = 70;
      ctx.strokeStyle = "rgba(255,255,255,.08)"; ctx.beginPath(); ctx.moveTo(20, top + hgt / 2); ctx.lineTo(W - 20, top + hgt / 2); ctx.stroke();
      ctx.strokeStyle = teal; ctx.lineWidth = 2; ctx.beginPath();
      hist.forEach((v, i2) => { const hx = 20 + i2 * (W - 40) / 240, hy = top + hgt / 2 - Math.max(-1, Math.min(1, v / .15)) * hgt / 2; i2 ? ctx.lineTo(hx, hy) : ctx.moveTo(hx, hy); });
      ctx.stroke();
      ctx.fillStyle = txt; ctx.font = "500 12px 'JetBrains Mono', monospace";
      ctx.fillText(`θ ${(th * 57.2958).toFixed(1).padStart(5)}°`, 22, 36);
      ctx.fillText(`F ${F.toFixed(1).padStart(5)} N`, 22, 54);
      ctx.fillText("angle θ(t)", 22, top - 6);
      if (flash > 0) { ctx.fillStyle = `rgba(245,158,11,${flash})`; ctx.fillText("disturbance!", W - 120, 36); }
    };
    let last = 0, raf = 0, on = false, acc = 0;
    const frame = ts => {
      if (!on) return;
      const el = last ? Math.min(.05, (ts - last) / 1000) : 0; last = ts; acc += el;
      while (acc >= dt) { step(); acc -= dt; }
      flash = Math.max(0, flash - el * 1.2);
      hist.push(th); if (hist.length > 240) hist.shift();
      draw(); raf = requestAnimationFrame(frame);
    };
    if (RM) { for (let k = 0; k < 600; k++) step(); draw(); }
    else {
      let vis = false, paused = false;
      const sync = () => { cancelAnimationFrame(raf); on = vis && !paused; if (on) { last = 0; raf = requestAnimationFrame(frame); } };
      whenVisible(cv, v => { vis = v; sync(); });
      const tg = $("#simToggle");
      if (tg) tg.addEventListener("click", () => {
        paused = !paused; tg.setAttribute("aria-pressed", paused);
        tg.innerHTML = paused ? '<i class="bi bi-play-fill"></i><span>Play</span>' : '<i class="bi bi-pause-fill"></i><span>Pause</span>';
        sync();
      });
    }
  }

  /* ---------- activity feed (vertical loop) ---------- */
  const feed = $("#feedTrack");
  if (feed) {
    const items = [
      ...EXPERIENCE.filter(e => !e.end).map(e => ({ logo: e.logo, t: e.role, s: e.org })),
    ];
    const html = items.map(i => `<div class="feed-item"><span class="logo">${esc(i.logo)}</span><div><b>${esc(i.t)}</b><span>${esc(i.s)}</span></div><i class="pulse"></i></div>`).join("");
    feed.innerHTML = html;
  }

  /* ---------- skill-logo marquee ---------- */
  const LOGOS = ["python", "cpp", "c", "java", "typescript", "javascript", "matlab", "sql", "verilog", "html", "css",
    "pytorch", "tensorflow", "opencv", "numpy", "scikit-learn", "pinecone", "mcp-servers",
    "solidworks", "fusion-360", "autocad", "stm32", "arduino", "raspberry-pi", "simulink",
    "react", "fastapi", "flask", "streamlit", "firebase", "docker", "git"];
  const row = list => list.map(n => `<img src="assets/img/skills/${n}.svg" alt="${n.replace(/-/g, " ")}" loading="lazy" height="28">`).join("");
  const half = Math.ceil(LOGOS.length / 2);
  [["#mq1", LOGOS.slice(0, half)], ["#mq2", LOGOS.slice(half)]].forEach(([sel, list]) => {
    const el = $(sel); if (el) el.innerHTML = sel === "#mq1" ? `<div class="mq-inner">${row(LOGOS)}</div>` : "";
  });

  /* ---------- counters ---------- */
  $$(".stats b").forEach(b => {
    const target = parseInt(b.textContent, 10); if (!target || RM) return;
    b.textContent = "0"; let done = false;
    whenVisible(b, v => {
      if (!v || done) return; done = true;
      const t0 = performance.now();
      const tick = n => { const p = Math.min(1, (n - t0) / 1100), e = 1 - Math.pow(1 - p, 3); b.textContent = Math.round(target * e); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  });

  /* ---------- cursor spotlight on cards ---------- */
  let spotEl = null, spotRect = null;
  addEventListener("scroll", () => (spotEl = null), { passive: true });
  if (!RM) document.addEventListener("pointermove", e => {
    const c = e.target.closest(".tile, .p-card, .exp-card, .i-card, .jump-cards a"); if (!c) return;
    if (c !== spotEl) { spotEl = c; spotRect = c.getBoundingClientRect(); }
    const r = spotRect;
    c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });

  /* ---------- "How I built it" opens the project popup ---------- */
  document.addEventListener("click", e => {
    const a = e.target.closest("[data-proj-id]"); if (!a) return;
    const i = PROJECTS.findIndex(p => p.id === a.dataset.projId);
    const card = $(`.p-card[data-proj="${i}"]`); if (!card) return;
    e.preventDefault(); card.click();
  });

  /* ---------- geometric hero mosaic (Bauhaus-style tiles that keep re-arranging) ---------- */
  const geo = $("#geo");
  if (geo) {
    const PAL = ["#0f2e33", "#0e8a7d", "#2dd4bf", "#d5efea", "#f2e3c6", "#ffffff"];
    const SHAPES = ["q", "c", "arch", "leaf", "d", "q", "ring", "stripe"];
    const pick = a => a[Math.floor(Math.random() * a.length)];
    const LIGHT = ["#ffffff", "#d5efea", "#f2e3c6"];
    const pair = () => { const bg = pick(PAL); let fg; do fg = pick(PAL); while (fg === bg || (LIGHT.includes(bg) && LIGHT.includes(fg))); return [bg, fg]; };
    const seed = [["q", 0, "#0f2e33", "#2dd4bf"], ["arch", 0, "#f2e3c6", "#0e8a7d"], ["c", 0, "#d5efea", "#0f2e33"],
      ["leaf", 90, "#0e8a7d", "#d5efea"], null, ["q", 180, "#2dd4bf", "#0f2e33"],
      ["stripe", 0, "#ffffff", "#0e8a7d"], ["d", 0, "#0f2e33", "#f2e3c6"], ["ring", 0, "#f2e3c6", "#0f2e33"]];
    const mono = geo.querySelector(".geo-mono");
    geo.innerHTML = seed.map((t, i) => t ? `<i class="gt" style="--bg:${t[2]};--fg:${t[3]};--r:${t[1]}deg;--d:${i * 70}ms"><b class="s-${t[0]}"></b></i>`
      : `<i class="gt mono" style="--d:${i * 70}ms"></i>`).join("");
    const mt = geo.querySelector(".mono"); if (mt) { mt.className = "gt"; mt.style.cssText = `--bg:#0f2e33;--fg:#2dd4bf;--r:0deg;--d:${4 * 70}ms`; mt.innerHTML = "<b class=\"s-ring\"></b>"; }
    const tiles = $$(".gt:not(.mono)", geo);
    const spin = t => { const r = parseFloat(t.style.getPropertyValue("--r")) + 90; t.style.setProperty("--r", r + "deg"); };
    const morph = t => {
      const b = t.firstElementChild, [bg, fg] = pair();
      t.style.setProperty("--bg", bg); t.style.setProperty("--fg", fg);
      b.className = "s-" + pick(SHAPES.filter(s => "s-" + s !== b.className));
    };
    tiles.forEach(t => t.addEventListener("pointerenter", () => spin(t)));
    if (!RM) {
      let on = true, k = 0;
      whenVisible(geo, v => (on = v));
      setInterval(() => {
        if (!on || document.hidden) return;
        const t = pick(tiles);
        (k++ % 3 === 2) ? morph(t) : spin(t);
      }, 3200);
    }
    requestAnimationFrame(() => geo.classList.add("on"));
  }

  /* ---------- section titles: words slide up out of a mask ---------- */
  $$(".section-title h2").forEach(h => {
    h.innerHTML = h.textContent.trim().split(/\s+/).map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
    if (RM) return h.classList.add("in");
    whenVisible(h, v => v && h.classList.add("in"), { rootMargin: "0px 0px -60px 0px" });
  });

  /* ---------- scroll progress bar ---------- */
  const bar = document.createElement("div"); bar.className = "scroll-progress"; document.body.appendChild(bar);
  const prog = () => (bar.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))})`);
  addEventListener("scroll", prog, { passive: true }); prog();
})();
