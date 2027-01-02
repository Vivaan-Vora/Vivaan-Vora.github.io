(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const SHOW_COURSEWORK = false;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const IS_GRAPH = !!$("#sgGraph");
  const HOME = IS_GRAPH ? "index.html" : "";

  /* ---------- skills lookup ---------- */
  const discOf = {};
  Object.entries(SKILLS).forEach(([d, list]) => list.forEach(s => (discOf[s] = d)));
  const color = s => (DISCIPLINES[discOf[s]] || DISCIPLINES.software).color;
  const allSkillNames = Object.values(SKILLS).flat();
  const usage = {};
  const addUse = (skill, item) => (usage[skill] = usage[skill] || []).push(item);
  EXPERIENCE.forEach((e, i) => e.skills.forEach(s => addUse(s, { kind: "exp", i, title: e.role, sub: e.org, logo: e.logo })));
  LEADERSHIP.forEach((e, i) => e.skills.forEach(s => addUse(s, { kind: "lead", i, title: e.role, sub: e.org, logo: e.logo })));
  PROJECTS.forEach((p, i) => p.skills.forEach(s => addUse(s, { kind: "proj", i, title: p.title, sub: "Project" + (p.year ? " · " + p.year : ""), logo: "" })));

  /* ---------- dates ---------- */
  const ym = s => { const [y, m] = s.split("-").map(Number); return y * 12 + (m - 1); };
  const fmt = s => { const [y, m] = s.split("-").map(Number); return `${MONTHS[m - 1]} ${y}`; };
  const range = e => e.label || `${fmt(e.start)} – ${e.end ? fmt(e.end) : "Present"}`;
  const now = new Date(); const TODAY = now.getFullYear() * 12 + now.getMonth();

  const chip = (s, extra = "") => `<button class="chip" data-skill="${esc(s)}"><i class="dot" style="background:${color(s)}"></i>${esc(s)}${extra}</button>`;
  const set = (sel, html) => { const el = $(sel); if (el) el.innerHTML = html; return el; };

  /* ---------- shared: header/footer bits ---------- */
  const socials = `
    <a href="mailto:${esc(PROFILE.links.email)}" aria-label="Email"><i class="bi bi-envelope-fill"></i></a>
    <a href="${esc(PROFILE.links.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
    <a href="${esc(PROFILE.links.github)}" target="_blank" rel="noopener" aria-label="GitHub"><i class="bi bi-github"></i></a>`;
  set("#footSocials", socials); set("#contactSocials", socials);
  set("#year", now.getFullYear());

  /* ---------- hero ---------- */
  if ($("#firstName")) {
    $("#firstName").textContent = PROFILE.name;
    set("#aboutText", PROFILE.about.map(p => `<p>${esc(p)}</p>`).join(""));
    const initials = PROFILE.name.split(" ").map(w => w[0]).join("");
    set("#heroPhoto", PROFILE.photo ? `<img src="${esc(PROFILE.photo)}" alt="${esc(PROFILE.name)}">` : `<div class="geo" id="geo" role="img" aria-label="Geometric tile pattern"></div>`);
    set("#heroChips", PROFILE.chips.map(c => `<span class="pill"><i class="bi ${c.icon}"></i>${esc(c.text)}</span>`).join(""));
    set("#whatIDo", PROFILE.whatIDo.map(w =>
      `<div class="do-item"><span class="ic"><i class="bi ${w.icon}"></i></span><div><b>${esc(w.title)}</b><span>${esc(w.sub)}</span></div></div>`).join(""));
  }

  /* ---------- radial graph (small on home, large on graph page) ---------- */
  function radial(svg, opts) {
    const { size, hubR, r1, r2, labels, dotR } = opts;
    const C = size / 2, keys = Object.keys(SKILLS), total = allSkillNames.length, gap = labels ? 0.06 : 0.12;
    const avail = 2 * Math.PI - gap * keys.length;
    let a0 = -Math.PI / 2, lines = "", dots = "", hubs = "", txt = "";
    keys.forEach(k => {
      const list = SKILLS[k], col = DISCIPLINES[k].color, span = avail * list.length / total;
      const mid = a0 + span / 2, hx = C + hubR * Math.cos(mid), hy = C + hubR * Math.sin(mid);
      lines += `<line class="hub-line" data-d="${k}" x1="${C}" y1="${C}" x2="${hx}" y2="${hy}" stroke="${col}" stroke-opacity=".55" stroke-width="${labels ? 2 : 1.4}"/>`;
      list.forEach((s, j) => {
        const a = a0 + span * (j + 0.5) / list.length, r = labels ? r1 : (j % 2 ? r1 : r2);
        const x = C + r * Math.cos(a), y = C + r * Math.sin(a), u = !!usage[s];
        lines += `<line class="sk-line" data-d="${k}" data-s="${esc(s)}" x1="${hx}" y1="${hy}" x2="${x}" y2="${y}" stroke="${col}" stroke-opacity=".28" stroke-width="1"/>`;
        dots += `<circle class="sk" data-skill="${esc(s)}" data-d="${k}" cx="${x}" cy="${y}" r="${u ? dotR : dotR * .72}" fill="${col}" fill-opacity="${u ? 1 : .55}"><title>${esc(s)}</title></circle>`;
        if (labels) {
          const deg = a * 180 / Math.PI, flip = Math.cos(a) < 0, lx = C + (r + 12) * Math.cos(a), ly = C + (r + 12) * Math.sin(a);
          txt += `<text class="sk-label" data-skill="${esc(s)}" data-d="${k}" x="${lx}" y="${ly}" dy=".35em" text-anchor="${flip ? "end" : "start"}" transform="rotate(${flip ? deg + 180 : deg} ${lx} ${ly})">${esc(s)}</text>`;
        }
      });
      hubs += `<circle class="hub" data-d="${k}" cx="${hx}" cy="${hy}" r="${labels ? 11 : 6.5}" fill="${col}"><title>${esc(DISCIPLINES[k].name)}</title></circle>`;
      a0 += span + gap;
    });
    const center = labels ? `<circle cx="${C}" cy="${C}" r="30" fill="#0f2e33"/><text x="${C}" y="${C}" dy=".35em" text-anchor="middle" class="center-label"></text>` : `<circle cx="${C}" cy="${C}" r="4" fill="#0f2e33"/>`;
    svg.innerHTML = lines + hubs + dots + txt + center;
  }
  const discList = () => Object.keys(SKILLS).map(k =>
    `<li data-disc="${k}"><span><i class="dot" style="background:${DISCIPLINES[k].color}"></i>${esc(DISCIPLINES[k].name)}</span><b>${SKILLS[k].length}</b></li>`).join("");
  if ($("#skillGraph")) { radial($("#skillGraph"), { size: 260, hubR: 46, r1: 100, r2: 114, dotR: 4.2 }); set("#discList", discList()); }

  /* ---------- education ---------- */
  if ($("#education")) {
    const e = EDUCATION[0];
    set("#education", `
      <div class="edu-card">
        <div class="edu-head"><span class="logo">${esc(e.logo)}</span>
          <div><h4>${esc(e.degree)}</h4><div class="org">${esc(e.school)}</div></div></div>
        <div class="badges"><span class="badge">${esc(e.dates)}</span>${e.gpa ? `<span class="badge solid">${esc(e.gpa)}</span>` : ""}</div>
        ${e.notes.map(n => `<p class="note">${esc(n)}</p>`).join("")}
      </div>
      <div class="edu-card">
        <div class="edu-head"><span class="logo"><i class="bi bi-journal-code"></i></span>
          <div><h4>Relevant Coursework</h4><div class="org">${esc(e.school)}</div></div></div>
        <div class="course-list">${e.coursework.flatMap(g => g.courses).map(c => `<span>${esc(c[1])}</span>`).join("")}</div>
      </div>`);
  }

  /* ---------- timeline ---------- */
  if ($("#timeline")) {
    const starts = EXPERIENCE.map(e => ym(e.start));
    const lo = Math.min(...starts) - 1, hi = TODAY + 2, span = hi - lo;
    const pct = m => ((m - lo) / span * 100).toFixed(2) + "%";
    let axis = "";
    for (let m = lo; m <= hi; m++) if (m % 3 === 0) axis += `<span style="left:${pct(m)}">${MONTHS[m % 12]} ${String(Math.floor(m / 12)).slice(2)}</span>`;
    const edu = EDUCATION[0];
    let rows = `<div class="tl-label"><span class="logo">${esc(edu.logo)}</span><div><b>Education</b><span>${esc(edu.school.replace("University of California, ", "UC "))}</span></div></div>
      <div class="tl-track"><div class="tl-bar edu" style="left:0;width:100%">${esc(edu.degree)} · ${esc(edu.dates)} →</div></div>`;
    EXPERIENCE.forEach((e, i) => {
      const s = ym(e.start), en = e.end ? ym(e.end) + 1 : TODAY + 1;
      rows += `<div class="tl-label"><span class="logo">${esc(e.logo)}</span><div><b title="${esc(e.org)}">${esc(e.org)}</b><span>${esc(e.role)}</span></div></div>
        <div class="tl-track"><div class="tl-bar${e.end ? "" : " live"}" data-exp="${i}" title="${esc(range(e))}" style="left:${pct(s)};width:calc(${pct(en)} - ${pct(s)})"></div></div>`;
    });
    set("#timeline", `<div class="tl-grid"><div></div><div class="tl-axis">${axis}</div>${rows}
      <div class="tl-today" style="left:calc(220px + (100% - 220px) * ${((TODAY + 1 - lo) / span).toFixed(4)})"></div></div>`);
    $("#timeline").addEventListener("click", ev => {
      const b = ev.target.closest("[data-exp]"); if (!b) return;
      const card = $(`#exp-${b.dataset.exp}`); showTabFor(card); card.classList.add("open"); card.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------- experience ---------- */
  const SHOW = 6;
  const expCard = (e, i) => {
    const more = e.skills.length - SHOW;
    return `<article class="exp-card reveal" id="exp-${i}">
      <div class="exp-top">
        <div class="edu-head"><span class="logo">${esc(e.logo)}</span>
          <div><h4>${esc(e.role)}</h4><div class="org">${esc(e.org)}${e.where ? ": " + esc(e.where) : ""}</div></div></div>
        <div class="exp-right"><span class="badge">${esc(range(e))}</span>
          <button class="see-more" aria-expanded="false">See more <i class="bi bi-chevron-down"></i></button></div>
      </div>
      <p class="exp-summary">${esc(e.summary)}</p>
      <ul class="exp-more">${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      <div class="chips">${e.skills.slice(0, SHOW).map(s => chip(s)).join("")}</div>
      <a class="graph-link" href="skill-graph.html#item=exp-${i}">${more > 0 ? `+${more} more in the skill graph` : "See these in the skill graph"} <i class="bi bi-arrow-right"></i></a>
    </article>`;
  };
  const expOf = type => EXPERIENCE.map((e, i) => e.type === type ? expCard(e, i) : "").join("");
  set("#experience", expOf("work"));
  set("#experience-clubs", expOf("club"));
  document.addEventListener("click", ev => {
    const b = ev.target.closest(".see-more"); if (!b) return;
    const c = b.closest(".exp-card"); c.classList.toggle("open"); b.setAttribute("aria-expanded", c.classList.contains("open"));
  });
  /* ---------- resume tabs ---------- */
  const tabs = $$('.tabs [role="tab"]');
  const pick = t => {
    tabs.forEach(b => { const on = b === t; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; $("#" + b.getAttribute("aria-controls")).hidden = !on; });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => pick(t));
    t.addEventListener("keydown", e => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length]; pick(n); n.focus();
    });
  });
  const cnt = { work: EXPERIENCE.filter(e => e.type === "work").length, club: EXPERIENCE.filter(e => e.type === "club").length, lead: LEADERSHIP.length };
  $$("[data-count]").forEach(s => (s.textContent = cnt[s.dataset.count]));
  const showTabFor = el => { const pnl = el && el.closest(".tab-panel"); if (pnl) pick($(`[aria-controls="${pnl.id}"]`)); };

  set("#leadership", LEADERSHIP.map((e, i) => `
    <article class="lead-card reveal" id="lead-${i}">
      <div class="edu-head"><span class="logo">${esc(e.logo)}</span><div><h4>${esc(e.role)}</h4><div class="org">${esc(e.org)}</div></div></div>
      <p>${esc(e.summary)}</p><span class="badge">${esc(range(e))}</span>
    </article>`).join(""));

  /* ---------- skills summary ---------- */
  const used = allSkillNames.filter(s => usage[s]);
  const statsHtml = [[allSkillNames.length, "skills"], [Object.keys(SKILLS).length, "disciplines"], [EXPERIENCE.length + LEADERSHIP.filter(l => l.skills && l.skills.length).length, "roles"], [PROJECTS.length, "projects"]]
    .map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("");
  set("#skillStats", statsHtml);
  const maxLen = Math.max(...Object.values(SKILLS).map(l => l.length));
  set("#discBars", Object.keys(SKILLS).map(k => {
    const list = SKILLS[k], u = list.filter(s => usage[s]).length, col = DISCIPLINES[k].color;
    return `<a class="bar-row" href="skill-graph.html#disc=${k}"><span><i class="dot" style="background:${col}"></i>${esc(DISCIPLINES[k].name)}</span>
      <div class="bar-track"><i style="width:${u / maxLen * 100}%;background:${col}"></i><i style="width:${(list.length - u) / maxLen * 100}%;background:${col};opacity:.3"></i></div><b>${list.length}</b></a>`;
  }).join("") + `<div class="bar-legend"><span><i style="background:#0f2e33"></i>Used in my roles/projects</span><span><i style="background:#0f2e33;opacity:.3"></i>Also proficient</span></div>`);
  const top = used.slice().sort((a, b) => usage[b].length - usage[a].length || a.localeCompare(b));
  set("#topSkills", top.slice(0, 14).map(s => chip(s, ` <em>×${usage[s].length}</em>`)).join(""));

  /* ---------- projects ---------- */
  const card = (p, i) => {
    const shown = p.skills.slice(0, 4), more = p.skills.length - shown.length, n = (p.images || []).length;
    return `<button class="p-card reveal" data-proj="${i}">
      <div class="p-img"><img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy">
        ${p.tag ? `<span class="p-flag">${esc(p.tag)}</span>` : ""}
        ${p.stats && p.stats[0] ? `<span class="p-stat"><b>${esc(p.stats[0][0])}</b>${esc(p.stats[0][1])}</span>` : ""}
        ${n || p.link ? `<span class="p-count">${n ? `<i class="bi bi-images"></i>${n}` : ""}${p.link ? ' <i class="bi bi-github"></i>' : ""}</span>` : ""}</div>
      <div class="p-body">
        <div class="p-meta">${[p.year, p.org].filter(Boolean).map(esc).join(" · ") || "&nbsp;"}</div>
        <h3>${esc(p.title)}</h3><p>${esc(p.blurb)}</p>
        <ul class="p-skills">${shown.map(s => `<li><i class="dot" style="background:${color(s)}"></i>${esc(s)}</li>`).join("")}${more > 0 ? `<li class="more">+${more}</li>` : ""}</ul>
      </div></button>`;
  };
  set("#projectGrid", PROJECTS.map(card).join(""));

  /* ---------- project modal ---------- */
  const modal = $("#modal");
  const openProject = i => {
    const p = PROJECTS[i], imgs = p.images && p.images.length ? p.images : [p.cover];
    set("#modalBody", `
      <div class="p-meta">${[p.year, p.org].filter(Boolean).map(esc).join(" · ")}</div>
      <h3>${esc(p.title)}</h3><p class="lead">${esc(p.blurb)}</p>
      ${p.stats ? `<div class="m-stats">${p.stats.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>` : ""}
      <div class="gallery${imgs.length > 1 ? " multi" : ""}">${imgs.map(s => `<img src="${esc(s)}" alt="${esc(p.title)}" loading="lazy">`).join("")}</div>
      <div class="chips">${p.skills.map(s => chip(s)).join("")}</div>
      ${p.body.map(([h, t]) => `<h5>${esc(h)}</h5><p class="txt">${esc(t)}</p>`).join("")}
      <div class="m-actions">${p.link ? `<a class="btn-primary" href="${esc(p.link)}" target="_blank" rel="noopener"><i class="bi bi-github"></i> View code on GitHub</a>` : ""}
        <a class="btn-ghost" href="skill-graph.html#item=proj-${esc(p.id)}"><i class="bi bi-diagram-3"></i> See skills in the graph</a></div>`);
    modal.classList.add("show"); modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    history.replaceState(null, "", "#project-" + p.id);
  };
  const closeModal = () => {
    if (!modal || !modal.classList.contains("show")) return;
    modal.classList.remove("show"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = "";
    history.replaceState(null, "", "#projects");
  };
  document.addEventListener("click", ev => {
    const c = ev.target.closest("[data-proj]"); if (!c) return;
    if (IS_GRAPH) { window.top.location.href = `index.html#project-${PROJECTS[+c.dataset.proj].id}`; return; }
    closeDrawer(); openProject(+c.dataset.proj);
  });
  if (modal) { $("#modalClose").onclick = closeModal; modal.addEventListener("click", ev => { if (ev.target === modal) closeModal(); }); }

  /* ---------- drawer ---------- */
  const drawer = $("#drawer"), bg = $("#drawerBg");
  const openDrawer = html => { set("#drawerBody", html); drawer.classList.add("show"); bg.classList.add("show"); drawer.setAttribute("aria-hidden", "false"); };
  function closeDrawer() { if (!drawer) return; drawer.classList.remove("show"); bg.classList.remove("show"); drawer.setAttribute("aria-hidden", "true"); }
  if (drawer) { $("#drawerClose").onclick = closeDrawer; bg.onclick = closeDrawer; }
  const useItem = u => {
    const attr = u.kind === "proj" ? `data-proj="${u.i}"` : `data-goto="${u.kind === "exp" ? "exp" : "lead"}-${u.i}"`;
    const logo = u.kind === "proj" ? `<span class="logo"><i class="bi bi-tools"></i></span>` : `<span class="logo">${esc(u.logo)}</span>`;
    return `<div class="use-item" ${attr}>${logo}<div><b>${esc(u.title)}</b><span>${esc(u.sub)}</span></div></div>`;
  };
  const skillDrawer = s => {
    const d = DISCIPLINES[discOf[s]] || DISCIPLINES.software, uses = usage[s] || [];
    openDrawer(`<h3>${esc(s)}</h3><div class="disc-tag"><i class="dot" style="background:${d.color}"></i>${esc(d.name)}</div>
      <div class="eyebrow">${uses.length ? `Used in ${uses.length} place${uses.length > 1 ? "s" : ""}` : "Where it's used"}</div>
      ${uses.length ? uses.map(useItem).join("") : `<p class="empty">Not tied to a specific role or project on this site yet.</p>`}`);
  };
  document.addEventListener("click", ev => {
    const c = ev.target.closest("[data-skill]"); if (!c) return;
    closeModal(); skillDrawer(c.dataset.skill);
  });
  document.addEventListener("click", ev => {
    const g = ev.target.closest("[data-goto]"); if (!g) return;
    if (IS_GRAPH) { window.top.location.href = "index.html#" + g.dataset.goto; return; }
    closeDrawer(); const el = $("#" + g.dataset.goto); showTabFor(el);
    if (el.classList.contains("exp-card")) el.classList.add("open");
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  });

  /* ---------- interests ---------- */
  const roleIdx = org => {
    let i = EXPERIENCE.findIndex(e => e.org === org); if (i >= 0) return { kind: "exp", i, title: EXPERIENCE[i].role, sub: org, logo: EXPERIENCE[i].logo };
    i = LEADERSHIP.findIndex(e => e.org === org); if (i >= 0) return { kind: "lead", i, title: LEADERSHIP[i].role, sub: org, logo: LEADERSHIP[i].logo };
    return null;
  };
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;
  set("#interestGrid", INTERESTS.map((t, i) => {
    const bits = [t.projects.length && plural(t.projects.length, "project"), t.roles.length && plural(t.roles.length, "role")].filter(Boolean).join(" · ");
    return `<button class="i-card reveal" data-interest="${i}"><span class="ic"><i class="bi ${t.icon}"></i></span><div><b>${esc(t.title)}</b><span>${bits}</span></div></button>`;
  }).join(""));
  document.addEventListener("click", ev => {
    const c = ev.target.closest("[data-interest]"); if (!c) return;
    const t = INTERESTS[+c.dataset.interest];
    const projs = t.projects.map(id => PROJECTS.findIndex(p => p.id === id)).filter(i => i >= 0)
      .map(i => ({ kind: "proj", i, title: PROJECTS[i].title, sub: "Project" + (PROJECTS[i].year ? " · " + PROJECTS[i].year : "") }));
    const roles = t.roles.map(roleIdx).filter(Boolean);
    openDrawer(`<h3>${esc(t.title)}</h3><div class="disc-tag"><i class="bi ${t.icon}"></i>Interest</div>
      ${projs.length ? `<div class="eyebrow">Projects</div>${projs.map(useItem).join("")}` : ""}
      ${roles.length ? `<div class="eyebrow mt">Roles</div>${roles.map(useItem).join("")}` : ""}`);
  });

  /* ---------- vertical timelines (education, experience, leadership) ---------- */
  const bar = '<span class="sep" aria-hidden="true"> | </span>';
  const vCard = (id, title, meta, body, gkey, url) => `
    <li class="vt-item"><article class="vt-card reveal" id="${id}">
      <h4>${url ? `<a class="org-link" href="${esc(url)}" target="_blank" rel="noopener">${(() => { const w = String(title).split(" "); const last = w.pop(); return esc(w.join(" ")) + (w.length ? " " : "") + `<span class="nowrap">${esc(last)}<i class="bi bi-arrow-up-right"></i></span>`; })()}</a>` : esc(title)}</h4>
      <p class="vt-meta">${meta.filter(Boolean).map(m => `<span>${esc(m)}</span>`).join(bar)}</p>
      ${body}
      ${gkey ? `<a class="graph-link" href="skill-graph.html#item=${gkey}">See the skills in the graph <i class="bi bi-arrow-right"></i></a>` : ""}
    </article></li>`;
  const bullets = pts => pts && pts.length ? `<ul class="vt-pts">${pts.slice(0, 3).map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : "";
  if ($("#eduTL")) {
    const e = EDUCATION[0];
    // Coursework is hidden for now; set SHOW_COURSEWORK to true to bring it back
    const coursework = `
      <p class="vt-line"><b>Coursework:</b></p>
      <dl class="cw">${e.coursework.map(g => `<div class="cw-row"><dt>${esc(g.group)}</dt><dd>${g.courses.map(([code, title, url]) =>
        `<a class="cw-c" href="${esc(url)}" target="_blank" rel="noopener"><b>${esc(code)}</b> ${esc(title)}</a>`).join("")}</dd></div>`).join("")}</dl>`;
    set("#eduTL", vCard("edu-0", e.school, ["Bachelor of Science"], `
      <p class="vt-line"><b>Major:</b> Robotics Engineering</p>
      <p class="vt-line"><b>Minor:</b> ${esc((e.notes[0] || "").replace(/^Minor in /, ""))}</p>
${SHOW_COURSEWORK ? coursework : ""}`, ""));
    const rows = EXPERIENCE.map((e, i) => [e, i]).sort((a, b) => (b[0].start > a[0].start ? 1 : -1));
    const exp = type => rows.filter(([e]) => e.type === type).map(([e, i]) =>
      vCard(`exp-${i}`, e.org, [e.role, e.where, range(e)], bullets(e.points), `exp-${i}`, e.url)).join("");
    set("#expTL", exp("work"));
    set("#researchTL", exp("research"));
    set("#clubTL", exp("club"));
    // leadership: roles kept in EXPERIENCE with type "lead" plus the LEADERSHIP list, newest first
    const leadRows = [
      ...rows.filter(([e]) => e.type === "lead").map(([e, i]) => [e.start, vCard(`exp-${i}`, e.org, [e.role, e.where, range(e)], bullets(e.points), `exp-${i}`, e.url)]),
      ...LEADERSHIP.map((e, i) => [e.start, vCard(`lead-${i}`, e.org, [e.role, range(e)], bullets(e.points || [e.summary]), e.skills.length ? `lead-${i}` : "", e.url)])
    ].sort((a, b) => (b[0] > a[0] ? 1 : -1));
    set("#leadTL", leadRows.map(r => r[1]).join(""));
    set("#infoCard", [["Name", PROFILE.name], ["School", e.school], ["Major", "Robotics Engineering"], ["Minor", (e.notes[0] || "").replace(/^Minor in /, "")]]
      .map(([k, v]) => `<li><strong>${k}:</strong> <span>${esc(v)}</span></li>`).join(""));
  }

  /* ---------- embedded skill graph: links scroll to it instead of opening a page ---------- */
  const frame = $("#sgFrame");
  if (frame) {
    const mail = $("#mailBtn"); if (mail) mail.href = "mailto:" + PROFILE.links.email;
    document.addEventListener("themechange", () => { try { const d = frame.contentDocument.documentElement; d.dataset.theme = document.documentElement.dataset.theme || ""; frame.contentWindow.dispatchEvent(new Event("themechange")); } catch (_) {} });
    addEventListener("message", e => { if (e.source === frame.contentWindow && e.data && e.data.sgH) frame.style.height = e.data.sgH + "px"; });
    const openGraph = hash => {
      frame.loading = "eager";
      try {
        const w = frame.contentWindow;
        if (w && w.document && w.document.readyState !== "loading" && w.location.pathname.endsWith("skill-graph.html")) w.location.hash = hash;
        else frame.src = "skill-graph.html" + (hash ? "#" + hash : "");
      } catch (_) { frame.src = "skill-graph.html" + (hash ? "#" + hash : ""); }
      $("#skill-graph").scrollIntoView({ behavior: "smooth", block: "start" });
    };
    document.addEventListener("click", e => {
      const a = e.target.closest('a[href^="skill-graph.html"]'); if (!a) return;
      e.preventDefault();
      if (typeof closeModal === "function") closeModal();
      openGraph((a.getAttribute("href").split("#")[1]) || "");
    });
    /* links coming out of the graph (project / role) */
    addEventListener("hashchange", () => {
      const pm = location.hash.match(/^#project-(.+)$/);
      if (pm) { const i = PROJECTS.findIndex(p => p.id === pm[1]); const c = $(`.p-card[data-proj="${i}"]`); if (c) { c.scrollIntoView({ block: "center" }); c.click(); } }
    });
  }

  /* ---------- page load + parallax ---------- */
  window.addEventListener("load", () => document.documentElement.classList.add("loaded"));
  setTimeout(() => document.documentElement.classList.add("loaded"), 2500);
  const par = $(".mh-par");
  if (par && !matchMedia("(prefers-reduced-motion: reduce)").matches && matchMedia("(min-width: 901px)").matches) {
    let tk = false;
    addEventListener("scroll", () => {
      if (tk) return; tk = true;
      requestAnimationFrame(() => { const y = Math.min(scrollY, innerHeight); par.style.transform = `translate3d(0,${y * .28}px,0)`; tk = false; });
    }, { passive: true });
  }

  /* ---------- light / dark ---------- */
  const themeBtn = $("#themeBtn");
  if (themeBtn) {
    const root = document.documentElement;
    const paint = () => {
      const d = root.dataset.theme === "dark";
      themeBtn.innerHTML = `<i class="bi ${d ? "bi-sun" : "bi-moon-stars"}"></i>`;
      themeBtn.setAttribute("aria-label", d ? "Switch to light mode" : "Switch to dark mode");
    };
    themeBtn.addEventListener("click", () => {
      root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
      try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
      paint(); document.dispatchEvent(new Event("themechange"));
    });
    paint();
  }

  /* ---------- nav, keyboard, scroll, reveal ---------- */
  document.addEventListener("keydown", ev => { if (ev.key === "Escape") { closeModal(); closeDrawer(); } });
  $(".menu-btn").onclick = () => $("#navmenu").classList.toggle("open");
  $("#navmenu").addEventListener("click", () => $("#navmenu").classList.remove("open"));
  const links = $$("#navmenu a").filter(a => a.getAttribute("href").startsWith("#"));
  const secs = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
  const onScroll = () => {
    if (!IS_GRAPH && secs.length) {
      const y = window.scrollY + 120;
      let cur = 0; secs.forEach((s, i) => { if (s.offsetTop <= y) cur = i; });
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = secs.length - 1;
      links.forEach((a, i) => a.classList.toggle("active", i === cur));
    }
    $("#scroll-top").classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(el => io.observe(el));
  } else $$(".reveal").forEach(el => el.classList.add("in"));

  // deep links: #project-<id> opens a project; #exp-N opens a card
  const m = location.hash.match(/^#project-(.+)$/);
  if (m && modal) { const i = PROJECTS.findIndex(p => p.id === m[1]); if (i >= 0) { $("#projects").scrollIntoView(); openProject(i); } }
  const ex = location.hash.match(/^#exp-(\d+)$/); if (ex && $(location.hash)) { showTabFor($(location.hash)); $(location.hash).classList.add("open"); }
})();

/* abstract background shapes per band (decorative, generated so each section differs) */
(() => {
  const bands = document.querySelectorAll(".mh-band, .mh-hero");
  const kinds = ["ring", "half", "dots", "bar", "sq", "wave"];
  const wave = '<svg viewBox="0 0 200 40" width="100%" height="100%"><path d="M0 20 Q25 0 50 20 T100 20 T150 20 T200 20" fill="none" stroke="currentColor" stroke-width="3"/></svg>';
  bands.forEach((b, n) => {
    const d = document.createElement("div"); d.className = "deco"; d.setAttribute("aria-hidden", "true");
    const spots = n % 2 ? [[3, 12], [88, 62], [92, 8]] : [[91, 14], [4, 70], [80, 86]];
    d.innerHTML = spots.map(([x, y], k) => {
      const kind = kinds[(n * 2 + k) % kinds.length];
      const size = { ring: 120, half: 90, dots: 140, bar: 160, sq: 54, wave: 180 }[kind];
      const h = kind === "wave" ? 36 : kind === "half" ? size / 2 : kind === "bar" ? 3 : size;
      return `<i class="${kind}" style="left:${x}%;top:${y}%;width:${size}px;height:${h}px;color:var(--blue);animation-delay:-${(n * 3 + k * 5) % 17}s">${kind === "wave" ? wave : ""}</i>`;
    }).join("");
    b.prepend(d);
  });
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  let tk = false;
  addEventListener("scroll", () => {
    if (tk) return; tk = true;
    requestAnimationFrame(() => {
      document.querySelectorAll(".deco").forEach(d => { const r = d.parentElement.getBoundingClientRect();
        if (r.bottom > 0 && r.top < innerHeight) d.style.transform = `translate3d(0,${(r.top * -0.08).toFixed(1)}px,0)`; });
      tk = false;
    });
  }, { passive: true });
})();
