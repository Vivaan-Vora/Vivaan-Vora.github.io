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

  /* ---------- terminal: pick a project and replay its real results ---------- */
  const term = $("#termOut"), runs = $("#termRuns");
  if (term) {
    const script = [
      ["Rocket CV", "$ rocket-cv --device raspberry-pi", "tracking flight at 28 FPS over Wi-Fi", "post-flight tracking error: -18%"],
      ["Fall detection", "$ fall-detect --model random-forest", "6 activity classes · 2,400 labeled samples", "fall-detection accuracy: 97%"],
      ["PID pendulum", "$ pendulum --config stable --disturb", "recovery 0.14 s · overshoot 16.64%", "steady-state error: 0.0028°"],
      ["RAG agents", "$ rag-agents --vector-db pinecone", "3 orchestration architectures", "avg agent latency: -22%"],
      ["Failure triage", "$ triage --fuzz 6000", "24/24 edge cases pass · 0 crashes", "identical output on Python 3.9-3.13"]
    ];
    if (runs) runs.innerHTML = script.map((s, i) => `<button type="button" class="run-btn" data-run="${i}"><i class="bi bi-play-fill"></i>${esc(s[0])}</button>`).join("");
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    let token = 0, visible = false, auto = true, idx = 0;
    const play = async (i, my) => {
      runs && runs.querySelectorAll(".run-btn").forEach((b, k) => b.classList.toggle("on", k === i));
      const [, cmd, ...outs] = script[i];
      const lines = term.innerHTML ? term.innerHTML.split("\n") : [];
      if (lines.length > 8) term.innerHTML = lines.slice(-4).join("\n");
      const prefix = term.innerHTML ? term.innerHTML + "\n" : "";
      if (RM) { term.innerHTML = prefix + `<span class="cmd">${esc(cmd)}</span>\n` + outs.map(o => `<span class="ok">✓</span> ${esc(o)}`).join("\n"); return; }
      for (let k = 1; k <= cmd.length; k++) { if (my !== token) return; term.innerHTML = prefix + `<span class="cmd">${esc(cmd.slice(0, k))}</span><span class="caret"></span>`; await sleep(22 + Math.random() * 34); }
      term.innerHTML = prefix + `<span class="cmd">${esc(cmd)}</span>`; await sleep(300);
      for (const o of outs) { if (my !== token) return; term.innerHTML += `\n<span class="ok">✓</span> ${esc(o)}`; await sleep(380); }
    };
    const loop = async () => {
      const my = ++token;
      while (my === token && auto) {
        while (!visible) { await sleep(300); if (my !== token) return; }
        await play(idx, my); if (my !== token) return;
        await sleep(2200); idx = (idx + 1) % script.length;
      }
    };
    if (runs) runs.addEventListener("click", e => {
      const b = e.target.closest(".run-btn"); if (!b) return;
      auto = false; idx = +b.dataset.run; term.innerHTML = ""; play(idx, ++token);
    });
    whenVisible(term, v => { const was = visible; visible = v; if (v && !was && auto && token === 0) loop(); });
    if (RM) { visible = true; script.forEach((s, i) => play(i, token)); }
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
    let pushAnim = 0, pushSide = 1, autoPush = true, idleT = 0;
    const kick = dir => { thd += dir * 1.25; pushSide = dir; pushAnim = 1; flash = 1; autoPush = false; idleT = t; };
    const K0 = { ...K };
    const gp = $("#gainP"), gd = $("#gainD");
    const syncG = () => { if (gp) { K.p = +gp.value; $("#gainPv").textContent = gp.value; } if (gd) { K.d = +gd.value; $("#gainDv").textContent = gd.value; } };
    [gp, gd].forEach(s => s && s.addEventListener("input", () => { syncG(); autoPush = false; idleT = t; }));
    document.querySelectorAll(".push-btn[data-push]").forEach(b => b.addEventListener("click", () => kick(+b.dataset.push)));
    const rs = $("#simReset"); if (rs) rs.addEventListener("click", () => { gp.value = K0.p; gd.value = K0.d; syncG(); x = 0; xd = 0; th = .14; thd = 0; I = 0; });
    cv.addEventListener("click", e => { const r = cv.getBoundingClientRect(); const px = (e.clientX - r.left) / r.width * W; kick(px < W / 2 + x * 150 ? 1 : -1); });
    cv.style.cursor = "pointer";
    const step = () => {
      if (autoPush && t >= nextPush) { thd += pushDir * 1.1; pushSide = pushDir; pushAnim = 1; pushDir *= -1; nextPush += 4; flash = 1; }
      I = Math.max(-.5, Math.min(.5, I + th * dt));
      F = Math.max(-40, Math.min(40, K.p * th + K.i * I + K.d * thd + K.x * x + K.v * xd));
      const s = Math.sin(th), c = Math.cos(th), tot = M + m, tmp = (F + m * l * thd * thd * s) / tot;
      const thdd = (g * s - c * tmp) / (l * (4 / 3 - m * c * c / tot)), xdd = tmp - m * l * thdd * c / tot;
      xd += xdd * dt; x += xd * dt; thd += thdd * dt; th += thd * dt; t += dt;
      if (Math.abs(th) > 1.2) { x = 0; xd = 0; th = .14; thd = 0; I = 0; }
      if (!autoPush && t - idleT > 12) { autoPush = true; nextPush = t + 2; }
      if (Math.abs(x) > 1.4) { x = Math.sign(x) * 1.4; xd = 0; }
    };
    const teal = "#2dd4bf", amber = "#f5a524", txt = "rgba(226,244,240,.62)";
    const trail = [];
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const scale = 150, groundY = 222, cx = W / 2 + x * scale, wheelR = 9;
      // backdrop: soft spotlight behind the rig
      const bg = ctx.createRadialGradient(W / 2, groundY - 70, 10, W / 2, groundY - 70, 300);
      bg.addColorStop(0, "rgba(45,212,191,.10)"); bg.addColorStop(1, "rgba(45,212,191,0)");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      // floor in perspective, lines scroll with the cart
      ctx.save(); ctx.beginPath(); ctx.rect(0, groundY + 22, W, 34); ctx.clip();
      const fl = ctx.createLinearGradient(0, groundY + 22, 0, groundY + 56);
      fl.addColorStop(0, "rgba(255,255,255,.06)"); fl.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = fl; ctx.fillRect(0, groundY + 22, W, 34);
      ctx.strokeStyle = "rgba(255,255,255,.07)"; ctx.lineWidth = 1;
      const off = ((-x * scale) % 36 + 36) % 36;
      for (let gx = off - 36 * 4; gx < W + 36 * 4; gx += 36) {
        const dx = gx - W / 2; ctx.beginPath(); ctx.moveTo(gx, groundY + 22); ctx.lineTo(W / 2 + dx * 1.6, groundY + 56); ctx.stroke();
      }
      ctx.restore();
      // rail with end stops
      const rg = ctx.createLinearGradient(0, groundY + 17, 0, groundY + 25);
      rg.addColorStop(0, "#5f7a77"); rg.addColorStop(1, "#253b3a");
      ctx.fillStyle = rg; ctx.beginPath(); ctx.roundRect(28, groundY + 18, W - 56, 6, 3); ctx.fill();
      ctx.fillStyle = "#7f9895"; [[24, 1], [W - 32, -1]].forEach(([sx]) => { ctx.beginPath(); ctx.roundRect(sx, groundY + 8, 8, 20, 2); ctx.fill(); });
      // setpoint guide
      ctx.setLineDash([3, 6]); ctx.strokeStyle = "rgba(45,212,191,.22)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx, groundY - 8); ctx.lineTo(cx, groundY - 182); ctx.stroke(); ctx.setLineDash([]);
      // control force arrow under the cart
      const fa = Math.max(-90, Math.min(90, F * 2.4));
      if (Math.abs(fa) > 3) {
        const ay = groundY + 40, ag = ctx.createLinearGradient(cx, 0, cx + fa, 0);
        ag.addColorStop(0, "rgba(245,165,36,0)"); ag.addColorStop(1, amber);
        ctx.strokeStyle = ag; ctx.lineWidth = 3; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(cx, ay); ctx.lineTo(cx + fa, ay); ctx.stroke();
        ctx.fillStyle = amber; const sg = Math.sign(fa);
        ctx.beginPath(); ctx.moveTo(cx + fa + sg * 8, ay); ctx.lineTo(cx + fa - sg, ay - 5); ctx.lineTo(cx + fa - sg, ay + 5); ctx.fill();
      }
      // pole geometry
      const L = 128, hx = cx, hy = groundY - 16, px = hx + L * Math.sin(th), py = hy - L * Math.cos(th);
      trail.push([px, py]); if (trail.length > 14) trail.shift();
      // motion trail of the pole tip
      trail.forEach(([tx, ty], k) => {
        const a = (k + 1) / trail.length;
        ctx.strokeStyle = `rgba(45,212,191,${a * .09})`; ctx.lineWidth = 5; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(tx, ty); ctx.stroke();
      });
      // cart shadow
      ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.beginPath(); ctx.ellipse(cx, groundY + 28, 44, 4, 0, 0, 7); ctx.fill();
      // wheels (spin with travel)
      const rot = (x * scale) / wheelR;
      [cx - 24, cx + 24].forEach(wx => {
        const wy = groundY + 9;
        ctx.fillStyle = "#0b1a1a"; ctx.beginPath(); ctx.arc(wx, wy, wheelR, 0, 7); ctx.fill();
        ctx.strokeStyle = "#9fb7b3"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(wx, wy, wheelR - 1, 0, 7); ctx.stroke();
        ctx.lineWidth = 1.5;
        for (let k = 0; k < 3; k++) { const a = rot + k * 2.094; ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + Math.cos(a) * (wheelR - 2), wy + Math.sin(a) * (wheelR - 2)); ctx.stroke(); }
        ctx.fillStyle = "#9fb7b3"; ctx.beginPath(); ctx.arc(wx, wy, 2, 0, 7); ctx.fill();
      });
      // cart body
      const cb = ctx.createLinearGradient(0, groundY - 22, 0, groundY + 6);
      cb.addColorStop(0, "#f2fbf9"); cb.addColorStop(1, "#b9d3ce");
      ctx.fillStyle = cb; ctx.beginPath(); ctx.roundRect(cx - 40, groundY - 22, 80, 26, 7); ctx.fill();
      ctx.fillStyle = "#0f2e33"; ctx.fillRect(cx - 30, groundY - 8, 60, 2);
      ctx.fillStyle = Math.abs(F) > 6 ? amber : teal; ctx.beginPath(); ctx.arc(cx + 30, groundY - 14, 2.5, 0, 7); ctx.fill();
      // pole
      const pg = ctx.createLinearGradient(hx, hy, px, py);
      pg.addColorStop(0, "#14b8a6"); pg.addColorStop(1, flash > 0 ? amber : teal);
      ctx.strokeStyle = pg; ctx.lineWidth = 7; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(px, py); ctx.stroke();
      // bob with glow
      const gl = ctx.createRadialGradient(px, py, 2, px, py, 30);
      gl.addColorStop(0, flash > 0 ? `rgba(245,165,36,${.35 + flash * .3})` : "rgba(45,212,191,.35)"); gl.addColorStop(1, "rgba(45,212,191,0)");
      ctx.fillStyle = gl; ctx.beginPath(); ctx.arc(px, py, 30, 0, 7); ctx.fill();
      ctx.fillStyle = flash > 0 ? amber : teal; ctx.beginPath(); ctx.arc(px, py, 12, 0, 7); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.arc(px - 4, py - 4, 3.5, 0, 7); ctx.fill();
      // hinge
      ctx.fillStyle = "#0f2e33"; ctx.beginPath(); ctx.arc(hx, hy, 6, 0, 7); ctx.fill();
      ctx.fillStyle = "#cfe6e2"; ctx.beginPath(); ctx.arc(hx, hy, 2.5, 0, 7); ctx.fill();
      // angle arc
      if (Math.abs(th) > .01) {
        ctx.strokeStyle = "rgba(245,165,36,.7)"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(hx, hy, 42, -Math.PI / 2, -Math.PI / 2 + th, th < 0); ctx.stroke();
      }
      // the push: an impulse that slams into the bob
      if (pushAnim > 0) {
        const k = 1 - pushAnim, sx = px - pushSide * (70 - k * 52);
        ctx.strokeStyle = `rgba(245,165,36,${pushAnim})`; ctx.lineWidth = 2.5;
        for (let r = 0; r < 3; r++) { ctx.beginPath(); ctx.arc(sx - pushSide * r * 9, py, 8 + r * 5, pushSide > 0 ? -.9 : Math.PI - .9, pushSide > 0 ? .9 : Math.PI + .9); ctx.stroke(); }
      }
      // angle trace with filled area
      const top = 278, hgt = 50, x0 = 22, x1 = W - 22, mid = top + hgt / 2;
      ctx.fillStyle = "rgba(255,255,255,.03)"; ctx.beginPath(); ctx.roundRect(x0 - 6, top - 6, x1 - x0 + 12, hgt + 12, 8); ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.10)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x0, mid); ctx.lineTo(x1, mid); ctx.stroke();
      if (hist.length > 1) {
        const pt = i2 => [x0 + i2 * (x1 - x0) / 240, mid - Math.max(-1, Math.min(1, hist[i2] / .15)) * hgt / 2];
        const ar = ctx.createLinearGradient(0, top, 0, top + hgt);
        ar.addColorStop(0, "rgba(45,212,191,.28)"); ar.addColorStop(.5, "rgba(45,212,191,.02)"); ar.addColorStop(1, "rgba(45,212,191,.28)");
        ctx.fillStyle = ar; ctx.beginPath(); ctx.moveTo(x0, mid);
        hist.forEach((_, i2) => ctx.lineTo(...pt(i2))); ctx.lineTo(pt(hist.length - 1)[0], mid); ctx.fill();
        ctx.strokeStyle = teal; ctx.lineWidth = 2; ctx.lineJoin = "round"; ctx.beginPath();
        hist.forEach((_, i2) => { const [a, b] = pt(i2); i2 ? ctx.lineTo(a, b) : ctx.moveTo(a, b); }); ctx.stroke();
        const [lx, ly] = pt(hist.length - 1); ctx.fillStyle = teal; ctx.beginPath(); ctx.arc(lx, ly, 3, 0, 7); ctx.fill();
      }
      // HUD
      ctx.fillStyle = txt; ctx.font = "500 12px 'JetBrains Mono', monospace";
      ctx.fillText(`θ ${(th * 57.2958).toFixed(1).padStart(5)}°`, 22, 30);
      ctx.fillText(`F ${F.toFixed(1).padStart(5)} N`, 22, 48);
      ctx.fillText("angle θ(t)", x0, top - 12);
      if (flash > 0) { ctx.fillStyle = `rgba(245,165,36,${flash})`; ctx.font = "600 12px 'JetBrains Mono', monospace"; ctx.fillText("PUSH", 22, 66); }
    };
    let last = 0, raf = 0, on = false, acc = 0;
    const frame = ts => {
      if (!on) return;
      const el = last ? Math.min(.05, (ts - last) / 1000) : 0; last = ts; acc += el;
      while (acc >= dt) { step(); acc -= dt; }
      flash = Math.max(0, flash - el * 1.2); pushAnim = Math.max(0, pushAnim - el * 2.2);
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
