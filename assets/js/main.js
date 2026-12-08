(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  /* ---------- skills lookup ---------- */
  const discOf = {};
  Object.entries(SKILLS).forEach(([d, list]) => list.forEach(s => (discOf[s] = d)));
  const color = s => (DISCIPLINES[discOf[s]] || DISCIPLINES.other).color;
  const allSkillNames = Object.values(SKILLS).flat();

  // where each skill is used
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

  /* ---------- hero ---------- */
  $("#firstName").textContent = PROFILE.first;
  $("#aboutText").innerHTML = PROFILE.about.map(p => `<p>${esc(p)}</p>`).join("");
  const initials = PROFILE.name.split(" ").map(w => w[0]).join("");
  $("#heroPhoto").innerHTML = PROFILE.photo ? `<img src="${esc(PROFILE.photo)}" alt="${esc(PROFILE.name)}">` : `<div class="initials">${initials}</div>`;
  $("#heroChips").innerHTML = PROFILE.chips.map(c => `<span class="pill"><i class="bi ${c.icon}"></i>${esc(c.text)}</span>`).join("");
  const socials = `
    <a href="mailto:${esc(PROFILE.links.email)}" aria-label="Email"><i class="bi bi-envelope-fill"></i></a>
    <a href="${esc(PROFILE.links.linkedin)}" target="_blank" rel="noopener" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
    <a href="${esc(PROFILE.links.github)}" target="_blank" rel="noopener" aria-label="GitHub"><i class="bi bi-github"></i></a>`;
  $("#heroSocials").innerHTML = socials; $("#footSocials").innerHTML = socials;
  $("#resumeBtn").href = PROFILE.resume; $("#resumeLink").href = PROFILE.resume;
  $("#year").textContent = now.getFullYear();
  $("#whatIDo").innerHTML = PROFILE.whatIDo.map(w =>
    `<div class="do-item"><span class="ic"><i class="bi ${w.icon}"></i></span><div><b>${esc(w.title)}</b><span>${esc(w.sub)}</span></div></div>`).join("");

  /* ---------- skill graph (radial) ---------- */
  (function graph() {
    const svg = $("#skillGraph"), C = 130, keys = Object.keys(SKILLS);
    const total = allSkillNames.length, gap = 0.12;
    let a0 = -Math.PI / 2, out = "";
    const avail = 2 * Math.PI - gap * keys.length;
    keys.forEach(k => {
      const list = SKILLS[k], col = DISCIPLINES[k].color, span = avail * list.length / total;
      const mid = a0 + span / 2, hx = C + 46 * Math.cos(mid), hy = C + 46 * Math.sin(mid);
      out += `<line x1="${C}" y1="${C}" x2="${hx}" y2="${hy}" stroke="${col}" stroke-opacity=".5" stroke-width="1.4"/>`;
      list.forEach((s, j) => {
        const a = a0 + span * (j + 0.5) / list.length, r = j % 2 ? 100 : 114;
        const x = C + r * Math.cos(a), y = C + r * Math.sin(a);
        out += `<line x1="${hx}" y1="${hy}" x2="${x}" y2="${y}" stroke="${col}" stroke-opacity=".28" stroke-width="1"/>`;
        out += `<circle class="sk" data-skill="${esc(s)}" cx="${x}" cy="${y}" r="${usage[s] ? 4.2 : 3}" fill="${col}" fill-opacity="${usage[s] ? 1 : .55}"><title>${esc(s)}</title></circle>`;
      });
      out += `<circle cx="${hx}" cy="${hy}" r="6.5" fill="${col}"><title>${esc(DISCIPLINES[k].name)}</title></circle>`;
      a0 += span + gap;
    });
    out += `<circle cx="${C}" cy="${C}" r="4" fill="#123f7a"/>`;
    svg.innerHTML = out;
    $("#discList").innerHTML = keys.map(k =>
      `<li data-disc="${k}"><span><i class="dot" style="background:${DISCIPLINES[k].color}"></i>${esc(DISCIPLINES[k].name)}</span><b>${SKILLS[k].length}</b></li>`).join("");
  })();

  /* ---------- education ---------- */
  $("#education").innerHTML = EDUCATION.map(e => `
    <div class="edu-card">
      <div class="edu-head"><span class="logo">${esc(e.logo)}</span>
        <div><h4>${esc(e.degree)}</h4><div class="org">${esc(e.school)}</div></div></div>
      <div class="badges"><span class="badge">${esc(e.dates)}</span><span class="badge solid">${esc(e.gpa)}</span></div>
      ${e.notes.map(n => `<p class="note">${esc(n)}</p>`).join("")}
      <div class="course-list">${e.coursework.map(c => `<span>${esc(c)}</span>`).join("")}</div>
    </div>`).join("");

  /* ---------- timeline ---------- */
  (function timeline() {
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
    $("#timeline").innerHTML = `<div class="tl-grid"><div></div><div class="tl-axis">${axis}</div>${rows}
      <div class="tl-today" style="left:calc(220px + (100% - 220px) * ${((TODAY + 1 - lo) / span).toFixed(4)})"></div></div>`;
    $("#timeline").addEventListener("click", ev => {
      const b = ev.target.closest("[data-exp]"); if (!b) return;
      const card = $(`#exp-${b.dataset.exp}`); card.classList.add("open"); card.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  })();

  /* ---------- experience ---------- */
  $("#experience").innerHTML = EXPERIENCE.map((e, i) => `
    <article class="exp-card" id="exp-${i}">
      <div class="exp-top">
        <div class="edu-head"><span class="logo">${esc(e.logo)}</span>
          <div><h4>${esc(e.role)}</h4><div class="org">${esc(e.org)}${e.where ? ": " + esc(e.where) : ""}</div></div></div>
        <div class="exp-right"><span class="badge">${esc(range(e))}</span>
          <button class="see-more" aria-expanded="false">See more <i class="bi bi-chevron-down"></i></button></div>
      </div>
      <p class="exp-summary">${esc(e.summary)}</p>
      <ul class="exp-more">${e.points.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
      <div class="chips">${e.skills.map(s => chip(s)).join("")}</div>
    </article>`).join("");
  document.addEventListener("click", ev => {
    const b = ev.target.closest(".see-more"); if (!b) return;
    const c = b.closest(".exp-card"); c.classList.toggle("open"); b.setAttribute("aria-expanded", c.classList.contains("open"));
  });

  $("#leadership").innerHTML = LEADERSHIP.map((e, i) => `
    <article class="lead-card" id="lead-${i}">
      <div class="edu-head"><span class="logo">${esc(e.logo)}</span><div><h4>${esc(e.role)}</h4><div class="org">${esc(e.org)}</div></div></div>
      <p>${esc(e.summary)}</p>
      <span class="badge">${esc(range(e))}</span>
    </article>`).join("");

  /* ---------- skills section ---------- */
  const used = allSkillNames.filter(s => usage[s]);
  $("#skillStats").innerHTML = [
    [allSkillNames.length, "skills"], [Object.keys(SKILLS).length, "disciplines"],
    [EXPERIENCE.length, "roles"], [PROJECTS.length, "projects"]
  ].map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("");
  const maxLen = Math.max(...Object.values(SKILLS).map(l => l.length));
  $("#discBars").innerHTML = Object.keys(SKILLS).map(k => {
    const list = SKILLS[k], u = list.filter(s => usage[s]).length, col = DISCIPLINES[k].color;
    return `<div class="bar-row" data-disc="${k}"><span><i class="dot" style="background:${col}"></i>${esc(DISCIPLINES[k].name)}</span>
      <div class="bar-track"><i style="width:${u / maxLen * 100}%;background:${col}"></i><i style="width:${(list.length - u) / maxLen * 100}%;background:${col};opacity:.3"></i></div><b>${list.length}</b></div>`;
  }).join("") + `<div class="bar-legend"><span><i style="background:#123f7a"></i>Used in my roles/projects</span><span><i style="background:#123f7a;opacity:.3"></i>Also proficient</span></div>`;
  const top = used.slice().sort((a, b) => usage[b].length - usage[a].length || a.localeCompare(b)).slice(0, 14);
  $("#topSkills").innerHTML = top.map(s => chip(s, ` <em>×${usage[s].length}</em>`)).join("");
  $("#allSkills").innerHTML = Object.keys(SKILLS).map(k => `
    <div class="disc-block" id="disc-${k}"><h5><i class="dot" style="background:${DISCIPLINES[k].color}"></i>${esc(DISCIPLINES[k].name)}</h5>
    <div class="chips">${SKILLS[k].map(s => chip(s)).join("")}</div></div>`).join("");
  document.addEventListener("click", ev => {
    const d = ev.target.closest("[data-disc]"); if (!d || ev.target.closest(".chip")) return;
    $(`#disc-${d.dataset.disc}`).scrollIntoView({ behavior: "smooth", block: "center" });
  });

  /* ---------- projects ---------- */
  const card = (p, i) => {
    const shown = p.skills.slice(0, 4), more = p.skills.length - shown.length;
    const n = (p.images || []).length;
    return `<button class="p-card" data-proj="${i}">
      <div class="p-img"><img src="${esc(p.cover)}" alt="${esc(p.title)}" loading="lazy">
        ${p.tag ? `<span class="p-flag">${esc(p.tag)}</span>` : ""}
        ${n ? `<span class="p-count"><i class="bi bi-images"></i>${n}${p.link ? ' <i class="bi bi-github"></i>' : ""}</span>` : (p.link ? `<span class="p-count"><i class="bi bi-github"></i></span>` : "")}</div>
      <div class="p-body">
        <div class="p-meta">${[p.year, p.org].filter(Boolean).map(esc).join(" · ") || "&nbsp;"}</div>
        <h4>${esc(p.title)}</h4><p>${esc(p.blurb)}</p>
        <div class="p-skills">${shown.map(s => `<span><i class="dot" style="background:${color(s)}"></i>${esc(s)}</span>`).join("")}${more > 0 ? `<b>+${more}</b>` : ""}</div>
      </div></button>`;
  };
  const renderProjects = ids => {
    const list = PROJECTS.map((p, i) => [p, i]).filter(([p]) => !ids || ids.includes(p.id));
    $("#projectGrid").innerHTML = list.map(([p, i]) => card(p, i)).join("");
  };
  renderProjects();

  /* ---------- project modal ---------- */
  const modal = $("#modal");
  const openProject = i => {
    const p = PROJECTS[i];
    const imgs = p.images && p.images.length ? p.images : [p.cover];
    $("#modalBody").innerHTML = `
      <div class="p-meta">${[p.year, p.org].filter(Boolean).map(esc).join(" · ")}</div>
      <h3>${esc(p.title)}</h3><p class="lead">${esc(p.blurb)}</p>
      ${p.stats ? `<div class="m-stats">${p.stats.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join("")}</div>` : ""}
      <div class="gallery${imgs.length > 1 ? " multi" : ""}">${imgs.map(s => `<img src="${esc(s)}" alt="${esc(p.title)}" loading="lazy">`).join("")}</div>
      <div class="chips">${p.skills.map(s => chip(s)).join("")}</div>
      ${p.body.map(([h, t]) => `<h5>${esc(h)}</h5><p class="txt">${esc(t)}</p>`).join("")}
      ${p.link ? `<div class="m-actions"><a class="btn-primary" href="${esc(p.link)}" target="_blank" rel="noopener"><i class="bi bi-github"></i> View code on GitHub</a></div>` : ""}`;
    modal.classList.add("show"); modal.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    history.replaceState(null, "", "#project-" + p.id);
  };
  const closeModal = () => {
    if (!modal.classList.contains("show")) return;
    modal.classList.remove("show"); modal.setAttribute("aria-hidden", "true"); document.body.style.overflow = "";
    history.replaceState(null, "", "#projects");
  };
  document.addEventListener("click", ev => { const c = ev.target.closest("[data-proj]"); if (c) { closeDrawer(); openProject(+c.dataset.proj); } });
  $("#modalClose").onclick = closeModal;
  modal.addEventListener("click", ev => { if (ev.target === modal) closeModal(); });

  /* ---------- drawer (skills + interests) ---------- */
  const drawer = $("#drawer"), bg = $("#drawerBg");
  const openDrawer = html => { $("#drawerBody").innerHTML = html; drawer.classList.add("show"); bg.classList.add("show"); drawer.setAttribute("aria-hidden", "false"); };
  function closeDrawer() { drawer.classList.remove("show"); bg.classList.remove("show"); drawer.setAttribute("aria-hidden", "true"); }
  $("#drawerClose").onclick = closeDrawer; bg.onclick = closeDrawer;
  const useItem = u => {
    const attr = u.kind === "proj" ? `data-proj="${u.i}"` : `data-goto="${u.kind === "exp" ? "exp" : "lead"}-${u.i}"`;
    const logo = u.kind === "proj" ? `<span class="logo"><i class="bi bi-tools"></i></span>` : `<span class="logo">${esc(u.logo)}</span>`;
    return `<div class="use-item" ${attr}>${logo}<div><b>${esc(u.title)}</b><span>${esc(u.sub)}</span></div></div>`;
  };
  document.addEventListener("click", ev => {
    const c = ev.target.closest("[data-skill]"); if (!c) return;
    const s = c.dataset.skill, d = DISCIPLINES[discOf[s]] || DISCIPLINES.other, uses = usage[s] || [];
    if (modal.classList.contains("show")) closeModal();
    openDrawer(`<h3>${esc(s)}</h3><div class="disc-tag"><i class="dot" style="background:${d.color}"></i>${esc(d.name)}</div>
      <div class="eyebrow">${uses.length ? `Used in ${uses.length} place${uses.length > 1 ? "s" : ""}` : "Where I've used it"}</div>
      ${uses.length ? uses.map(useItem).join("") : `<p class="empty">Listed on my resume; not tied to a specific role or project on this site yet.</p>`}`);
  });
  document.addEventListener("click", ev => {
    const g = ev.target.closest("[data-goto]"); if (!g) return;
    closeDrawer(); const el = $("#" + g.dataset.goto);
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
  $("#interestGrid").innerHTML = INTERESTS.map((t, i) => {
    const bits = [t.projects.length && plural(t.projects.length, "project"), t.roles.length && plural(t.roles.length, "role")].filter(Boolean).join(" · ");
    return `<button class="i-card" data-interest="${i}"><span class="ic"><i class="bi ${t.icon}"></i></span><div><b>${esc(t.title)}</b><span>${bits}</span></div></button>`;
  }).join("");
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

  /* ---------- nav, keyboard, scroll ---------- */
  document.addEventListener("keydown", ev => { if (ev.key === "Escape") { closeModal(); closeDrawer(); } });
  $(".menu-btn").onclick = () => $("#navmenu").classList.toggle("open");
  $("#navmenu").addEventListener("click", () => $("#navmenu").classList.remove("open"));
  const links = [...document.querySelectorAll("#navmenu a")];
  const secs = links.map(a => $(a.getAttribute("href")));
  const onScroll = () => {
    const y = window.scrollY + 120;
    let cur = 0; secs.forEach((s, i) => { if (s.offsetTop <= y) cur = i; });
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) cur = secs.length - 1;
    links.forEach((a, i) => a.classList.toggle("active", i === cur));
    $("#scroll-top").classList.toggle("show", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // deep link: #project-routix opens that project
  const m = location.hash.match(/^#project-(.+)$/);
  if (m) { const i = PROJECTS.findIndex(p => p.id === m[1]); if (i >= 0) { $("#projects").scrollIntoView(); openProject(i); } }
})();
