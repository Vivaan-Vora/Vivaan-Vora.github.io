(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; };
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmt = s => { const [y, m] = s.split("-").map(Number); return `${MONTHS[m - 1]} ${y}`; };
  const range = e => e.label || `${fmt(e.start)} – ${e.end ? fmt(e.end) : "Present"}`;

  /* ---------- icons (one stroke family, 1.6px) ---------- */
  const svg = (d, extra = "") => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" ${extra}>${d}</svg>`;
  const IC = {
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    out: svg('<path d="M7 17 17 7M8 7h9v9"/>'),
    mail: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
    github: svg('<path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21"/>'),
    linkedin: svg('<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>'),
    pause: svg('<path d="M9 6v12M15 6v12"/>'),
    play: svg('<path d="M8 5.5v13l10-6.5z"/>'),
    sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'),
    moon: svg('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'),
    close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>')
  };
  $$(".toc .ext").forEach(a => a.insertAdjacentHTML("beforeend", IC.out));
  $("#modalClose").innerHTML = IC.close;

  /* ---------- side column ---------- */
  const current = EXPERIENCE.find(e => e.type === "work" && !e.end);
  set("#pitch", `${current ? `${esc(current.role)} at ${esc(current.org.replace(/ Inc$/, ""))}. ` : ""}Looking for robotics, embedded, and ML engineering internships.`);
  const L = PROFILE.links;
  set("#socials", [
    [`mailto:${L.email}`, IC.mail, "Email"],
    [L.linkedin, IC.linkedin, "LinkedIn"],
    [L.github, IC.github, "GitHub"]
  ].map(([h, i, t]) => `<li><a href="${esc(h)}"${h.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${i}<span>${t}</span></a></li>`).join(""));
  set("#year", new Date().getFullYear());

  /* ---------- light / dark toggle ---------- */
  const root = document.documentElement, sysDark = matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : sysDark.matches;
  $("#socials").insertAdjacentHTML("beforeend", '<li><button class="theme-btn" id="themeBtn" type="button"></button></li>');
  const themeBtn = $("#themeBtn");
  const paintBtn = () => {
    const d = isDark();
    themeBtn.innerHTML = `${d ? IC.sun : IC.moon}<span>${d ? "Light mode" : "Dark mode"}</span>`;
    themeBtn.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode");
  };
  themeBtn.addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    paintBtn(); document.dispatchEvent(new Event("themechange"));
  });
  sysDark.addEventListener("change", paintBtn);
  paintBtn();

  /* ---------- about ---------- */
  set("#aboutText", PROFILE.about.map(p => `<p>${esc(p)}</p>`).join(""));
  set("#facts", PROFILE.chips.map(c => `<div><dt>${c.icon.includes("geo") ? "Based in" : "Degree"}</dt><dd>${esc(c.text)}</dd></div>`).join(""));

  /* ---------- experience rows ---------- */
  const tags = list => `<ul class="tags">${list.map(s => `<li><a href="skill-graph.html#skill=${encodeURIComponent(s)}">${esc(s)}</a></li>`).join("")}</ul>`;
  const row = (e, id, gkey) => `
    <li class="row" id="${id}">
      <p class="when">${esc(range(e))}</p>
      <div class="what">
        <h4>${esc(e.role)} <span class="at">· ${esc(e.org)}</span></h4>
        <p>${esc(e.summary)}</p>
        ${e.points && e.points.length ? `<details><summary>${IC.plus}<span>Details</span></summary><ul class="points">${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul></details>` : ""}
        ${e.skills && e.skills.length ? tags(e.skills) : ""}
        ${gkey && e.skills && e.skills.length ? `<a class="row-link" href="skill-graph.html#item=${gkey}">Open in the skill graph ${IC.arrow}</a>` : ""}
      </div>
    </li>`;
  set("#expWork", EXPERIENCE.map((e, i) => e.type === "work" ? row(e, `exp-${i}`, `exp-${i}`) : "").join(""));
  set("#expClubs", EXPERIENCE.map((e, i) => e.type === "club" ? row(e, `exp-${i}`, `exp-${i}`) : "").join(""));
  set("#leadership", LEADERSHIP.map((e, i) => row(e, `lead-${i}`, e.skills.length ? `lead-${i}` : "")).join(""));
  const ed = EDUCATION[0];
  set("#education", `<div class="row"><p class="when">${esc(ed.dates)}</p><div class="what">
    <h4>${esc(ed.degree)} <span class="at">· ${esc(ed.school)}</span></h4>
    ${ed.notes.map(n => `<p>${esc(n)}</p>`).join("")}
    <details><summary>${IC.plus}<span>Relevant coursework</span></summary><ul class="points cols">${ed.coursework.map(c => `<li>${esc(c)}</li>`).join("")}</ul></details>
  </div></div>`);

  /* ---------- projects ---------- */
  set("#projectList", PROJECTS.map((p, i) => {
    const stat = p.stats && p.stats[0];
    return `<li class="proj" id="proj-${esc(p.id)}">
      <button class="proj-hit" type="button" data-proj="${i}" aria-label="Open ${esc(p.title)} details"></button>
      <img src="${esc(p.cover)}" alt="" loading="lazy" width="240" height="150">
      <div class="proj-body">
        <p class="meta">${[p.year, p.org, p.tag].filter(Boolean).map(esc).join(" · ")}</p>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.blurb)}</p>
        ${stat ? `<p class="stat"><b>${esc(stat[0])}</b> ${esc(stat[1])}</p>` : ""}
        <ul class="tags plain">${p.skills.slice(0, 5).map(s => `<li>${esc(s)}</li>`).join("")}${p.skills.length > 5 ? `<li>+${p.skills.length - 5}</li>` : ""}</ul>
      </div>
    </li>`;
  }).join(""));

  /* ---------- skills ---------- */
  const used = {};
  [...EXPERIENCE, ...LEADERSHIP, ...PROJECTS].forEach(x => (x.skills || []).forEach(s => (used[s] = (used[s] || 0) + 1)));
  set("#skillGroups", Object.keys(SKILLS).map(k => {
    const list = SKILLS[k].slice().sort((a, b) => (used[b] || 0) - (used[a] || 0));
    return `<div class="skill-row"><h3><a href="skill-graph.html#disc=${k}">${esc(DISCIPLINES[k].name)}</a> <span class="n">${list.length}</span></h3>
      <p class="skill-list">${list.map(s => `<a href="skill-graph.html#skill=${encodeURIComponent(s)}"${used[s] ? "" : ' class="quiet"'}>${esc(s)}</a>`).join('<span class="sep" aria-hidden="true"> / </span>')}</p></div>`;
  }).join(""));

  /* ---------- interests ---------- */
  const pIdx = id => PROJECTS.findIndex(p => p.id === id);
  set("#interests", INTERESTS.map(t => {
    const ps = t.projects.map(pIdx).filter(i => i >= 0);
    return `<li><b>${esc(t.title)}</b>${ps.length ? `<span>${ps.map(i => `<button type="button" class="link" data-proj="${i}">${esc(PROJECTS[i].title)}</button>`).join(", ")}</span>` : `<span>${t.roles.map(esc).join(", ")}</span>`}</li>`;
  }).join(""));

  /* ---------- project dialog ---------- */
  const modal = $("#modal");
  const openProject = i => {
    const p = PROJECTS[i], imgs = p.images && p.images.length ? p.images : [p.cover];
    set("#modalBody", `
      <p class="meta">${[p.year, p.org, p.tag].filter(Boolean).map(esc).join(" · ")}</p>
      <h2 id="mTitle">${esc(p.title)}</h2>
      <p class="lead">${esc(p.blurb)}</p>
      ${p.stats ? `<dl class="m-stats">${p.stats.map(([v, l]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
      <div class="gallery${imgs.length > 1 ? " multi" : ""}">${imgs.map(s => `<img src="${esc(s)}" alt="${esc(p.title)} screenshot" loading="lazy">`).join("")}</div>
      ${p.body.map(([h, t]) => `<h3>${esc(h)}</h3>${t.includes("•") ? `<ul class="points">${t.split("\n").filter(Boolean).map(l => `<li>${esc(l.replace(/^•\s*/, ""))}</li>`).join("")}</ul>` : `<p>${esc(t)}</p>`}`).join("")}
      ${tags(p.skills)}
      <div class="m-actions">
        ${p.link ? `<a class="btn" href="${esc(p.link)}" target="_blank" rel="noopener">${IC.github}View code on GitHub</a>` : ""}
        <a class="btn ghost" href="skill-graph.html#item=proj-${esc(p.id)}">See it in the skill graph ${IC.arrow}</a>
      </div>`);
    if (!modal.open) modal.showModal();
    modal.scrollTop = 0;
    history.replaceState(null, "", "#project-" + p.id);
  };
  modal.addEventListener("close", () => history.replaceState(null, "", location.pathname + "#projects"));
  $("#modalClose").onclick = () => modal.close();
  modal.addEventListener("click", ev => { if (ev.target === modal) modal.close(); });
  document.addEventListener("click", ev => {
    const b = ev.target.closest("[data-proj]");
    if (b) { openProject(+b.dataset.proj); return; }
    const o = ev.target.closest("[data-open]");
    if (o) { ev.preventDefault(); openProject(pIdx(o.dataset.open)); }
  });

  /* ---------- section highlight in the side nav ---------- */
  const navLinks = $$('.toc a[href^="#"]');
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      navLinks.forEach(a => a.toggleAttribute("aria-current", a.getAttribute("href") === "#" + e.target.id));
    }), { rootMargin: "-30% 0px -60% 0px" });
    navLinks.forEach(a => { const s = $(a.getAttribute("href")); if (s) io.observe(s); });
  }

  /* ---------- deep links ---------- */
  const m = location.hash.match(/^#project-(.+)$/);
  if (m && pIdx(m[1]) >= 0) openProject(pIdx(m[1]));
  const ex = location.hash.match(/^#(exp|lead)-\d+$/);
  if (ex && $(location.hash)) { const d = $(location.hash + " details"); if (d) d.open = true; }

  /* ---------- live PID cart-pole ---------- */
  const cv = $("#pendulum");
  if (cv) {
    const ctx = cv.getContext("2d"), W = cv.width, H = cv.height;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * dpr; cv.height = H * dpr; ctx.scale(dpr, dpr);
    const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
    let C = {};
    const readColors = () => (C = { ink: css("--ink"), mute: css("--ink-3"), line: css("--line"), acc: css("--accent-fill"), bg: css("--surface") });
    readColors();
    const recolor = () => { readColors(); draw(); };
    matchMedia("(prefers-color-scheme: dark)").addEventListener("change", recolor);
    document.addEventListener("themechange", recolor);
    const M = 1, mp = .25, l = .5, g = 9.81, dt = 1 / 240, K = { p: 55, i: 6, d: 9, x: 2.2, v: 3.6 };
    let x = 0, xd = 0, th = .14, thd = 0, I = 0, t = 0, F = 0, nextPush = 3, pushDir = 1, flash = 0;
    const hist = [];
    const step = () => {
      if (t >= nextPush) { thd += pushDir * 1.1; pushDir *= -1; nextPush += 4; flash = 1; }
      I = Math.max(-.5, Math.min(.5, I + th * dt));
      F = Math.max(-40, Math.min(40, K.p * th + K.i * I + K.d * thd + K.x * x + K.v * xd));
      const s = Math.sin(th), c = Math.cos(th), tot = M + mp, tmp = (F + mp * l * thd * thd * s) / tot;
      const thdd = (g * s - c * tmp) / (l * (4 / 3 - mp * c * c / tot)), xdd = tmp - mp * l * thdd * c / tot;
      xd += xdd * dt; x += xd * dt; thd += thdd * dt; th += thd * dt; t += dt;
      if (Math.abs(th) > 1.2) { x = 0; xd = 0; th = .14; thd = 0; I = 0; }
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const scale = 150, cx = W / 2 + x * scale, gy = 178;
      ctx.strokeStyle = C.line; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(16, gy + 13); ctx.lineTo(W - 16, gy + 13); ctx.stroke();
      for (let tx = ((-x * scale) % 32 + 32) % 32 + 16; tx < W - 16; tx += 32) { ctx.beginPath(); ctx.moveTo(tx, gy + 13); ctx.lineTo(tx - 6, gy + 19); ctx.stroke(); }
      const fa = F * 2.2;
      if (Math.abs(fa) > 2) {
        ctx.strokeStyle = C.acc; ctx.fillStyle = C.acc; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(cx, gy); ctx.lineTo(cx + fa, gy); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx + fa + Math.sign(fa) * 7, gy); ctx.lineTo(cx + fa, gy - 5); ctx.lineTo(cx + fa, gy + 5); ctx.fill();
      }
      ctx.fillStyle = C.ink; ctx.beginPath(); ctx.roundRect(cx - 32, gy - 11, 64, 22, 5); ctx.fill();
      ctx.fillStyle = C.bg; [cx - 18, cx + 18].forEach(wx => { ctx.beginPath(); ctx.arc(wx, gy + 11, 4.5, 0, 7); ctx.fill(); });
      const Lp = 130, px = cx + Lp * Math.sin(th), py = gy - Lp * Math.cos(th);
      ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(cx, gy - 5); ctx.lineTo(px, py); ctx.stroke();
      ctx.fillStyle = flash > 0 ? C.acc : C.ink; ctx.beginPath(); ctx.arc(px, py, 9, 0, 7); ctx.fill();
      const top = 222, hgt = 56;
      ctx.strokeStyle = C.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(16, top + hgt / 2); ctx.lineTo(W - 16, top + hgt / 2); ctx.stroke();
      ctx.strokeStyle = C.acc; ctx.lineWidth = 2; ctx.beginPath();
      hist.forEach((v, k) => { const hx = 16 + k * (W - 32) / 240, hy = top + hgt / 2 - Math.max(-1, Math.min(1, v / .15)) * hgt / 2; k ? ctx.lineTo(hx, hy) : ctx.moveTo(hx, hy); });
      ctx.stroke();
      ctx.fillStyle = C.mute; ctx.font = "500 13px 'Geist Mono', monospace";
      ctx.fillText(`θ ${(th * 57.2958).toFixed(1).padStart(5)}°`, 18, 28);
      ctx.fillText(`F ${F.toFixed(1).padStart(5)} N`, 18, 48);
      ctx.fillText("angle θ(t)", 18, top - 6);
      if (flash > 0) { ctx.globalAlpha = flash; ctx.fillStyle = C.acc; ctx.textAlign = "right"; ctx.fillText("push", W - 18, 28); ctx.textAlign = "left"; ctx.globalAlpha = 1; }
    };
    let last = 0, raf = 0, acc = 0, vis = false, paused = RM;
    const frame = ts => {
      const el = last ? Math.min(.05, (ts - last) / 1000) : 0; last = ts; acc += el;
      while (acc >= dt) { step(); acc -= dt; }
      flash = Math.max(0, flash - el * 1.2);
      hist.push(th); if (hist.length > 240) hist.shift();
      draw(); raf = requestAnimationFrame(frame);
    };
    const tg = $("#simToggle");
    const sync = () => {
      cancelAnimationFrame(raf);
      if (vis && !paused) { last = 0; raf = requestAnimationFrame(frame); }
      tg.innerHTML = paused ? `${IC.play}<span>Play</span>` : `${IC.pause}<span>Pause</span>`;
      tg.setAttribute("aria-pressed", paused);
    };
    for (let k = 0; k < 900; k++) { step(); if (k % 4 === 0) { hist.push(th); if (hist.length > 240) hist.shift(); } }
    draw();
    new IntersectionObserver(es => { vis = es[0].isIntersecting; sync(); }).observe(cv);
    tg.addEventListener("click", () => { paused = !paused; sync(); });
  }
})();
