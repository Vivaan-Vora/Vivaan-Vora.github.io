/* Skill Graph page: radial tree (me → discipline → group → skill), with
   pan/zoom, a details panel, tree and ranked views, search, and hash links:
   skill-graph.html#view=tree&disc=ml&skill=PyTorch&item=proj-routix  */
(() => {
  const svg = document.getElementById("sgGraph");
  if (!svg) return;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const NS = "http://www.w3.org/2000/svg";
  const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const fmt = s => { const [y, m] = s.split("-").map(Number); return `${MONTHS[m - 1]} ${y}`; };
  const range = e => e.label || (e.start ? `${fmt(e.start)} – ${e.end ? fmt(e.end) : "Present"}` : (e.year || ""));
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  /* ---------- data model ---------- */
  const DKEYS = Object.keys(SKILLS);
  const discOf = {}, groupOf = {};
  DKEYS.forEach(d => Object.entries(SKILL_GROUPS[d]).forEach(([g, list]) => list.forEach(s => { discOf[s] = d; groupOf[s] = g; })));
  const col = d => DISCIPLINES[d].color;

  // items = roles, leadership and projects, each with a stable id for links
  const items = [
    ...EXPERIENCE.map((e, i) => ({ id: `exp-${i}`, kind: "Experience", title: e.org, sub: e.role, when: range(e), text: e.summary, skills: e.skills, logo: e.logo, href: `index.html#exp-${i}`, live: !e.end })),
    ...LEADERSHIP.map((e, i) => ({ id: `lead-${i}`, kind: "Leadership", title: e.org, sub: e.role, when: range(e), text: e.summary, skills: e.skills, logo: e.logo, href: `index.html#lead-${i}`, live: !e.end })),
    ...PROJECTS.map(p => ({ id: `proj-${p.id}`, kind: "Project", title: p.title, sub: p.tag || "Project", when: p.year || "", text: p.blurb, skills: p.skills, logo: "", href: `index.html#project-${p.id}`, img: p.cover }))
  ];
  for (let i = items.length - 1; i >= 0; i--) if (!items[i].skills.length) items.splice(i, 1);   // roles with no skills stay off the graph
  const itemById = Object.fromEntries(items.map(it => [it.id, it]));
  const usedIn = {};
  items.forEach(it => it.skills.forEach(s => (usedIn[s] = usedIn[s] || []).push(it)));
  const uses = s => (usedIn[s] || []).length;
  const allSkills = Object.values(SKILLS).flat();
  const pairs = s => {           // skills that show up alongside s
    const c = {};
    (usedIn[s] || []).forEach(it => it.skills.forEach(o => { if (o !== s) c[o] = (c[o] || 0) + 1; }));
    return Object.entries(c).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(e => e[0]);
  };

  /* ---------- radial layout ---------- */
  const R_HUB = 118, R_GRP = 222, R_LEAF = 318;
  const GAP_D = 0.11, GAP_G = 0.035;                         // radians between disciplines / groups
  const nGroups = DKEYS.reduce((n, d) => n + Object.keys(SKILL_GROUPS[d]).length, 0);
  const step = (2 * Math.PI - GAP_D * DKEYS.length - GAP_G * (nGroups - DKEYS.length)) / allSkills.length;
  const nodes = [];      // {type, key, d, g, a, r, x, y, parent}
  const byKey = {};
  const pol = (a, r) => [r * Math.cos(a), r * Math.sin(a)];
  const root = { type: "root", key: "root", a: 0, r: 0, x: 0, y: 0 };
  let a = -Math.PI / 2 + GAP_D / 2;
  DKEYS.forEach(d => {
    const hub = { type: "disc", key: d, d, children: [] };
    Object.entries(SKILL_GROUPS[d]).forEach(([g, list], gi) => {
      if (gi) a += GAP_G;
      const grp = { type: "group", key: `${d}/${g}`, d, g, children: [], parent: hub };
      list.forEach(s => {
        const leaf = { type: "skill", key: s, d, g, a: a + step / 2, r: R_LEAF, parent: grp };
        [leaf.x, leaf.y] = pol(leaf.a, R_LEAF);
        grp.children.push(leaf); a += step;
      });
      grp.a = (grp.children[0].a + grp.children.at(-1).a) / 2; grp.r = R_GRP;
      [grp.x, grp.y] = pol(grp.a, R_GRP);
      hub.children.push(grp);
    });
    hub.a = (hub.children[0].a + hub.children.at(-1).a) / 2; hub.r = R_HUB; hub.parent = root;
    [hub.x, hub.y] = pol(hub.a, R_HUB);
    a += GAP_D;
    nodes.push(hub); hub.children.forEach(g => { nodes.push(g); g.children.forEach(l => nodes.push(l)); });
  });
  nodes.forEach(n => (byKey[n.key] = n));

  // smooth radial link: leaves the parent heading outward, arrives at the child radially
  const link = (p, c) => {
    const rm = (p.r + c.r) / 2;
    const [x1, y1] = p.type === "root" ? [0, 0] : pol(p.a, rm);
    const [x2, y2] = pol(c.a, rm);
    return `M${p.x.toFixed(1)},${p.y.toFixed(1)}C${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)} ${c.x.toFixed(1)},${c.y.toFixed(1)}`;
  };
  const dotR = s => { const u = uses(s); return u ? Math.min(4.2 + u * 1.55, 9.5) : 4; };
  const angDeg = a => a * 180 / Math.PI;

  /* ---------- draw ---------- */
  const el = (tag, attrs = {}, parent) => {
    const e = document.createElementNS(NS, tag);
    Object.entries(attrs).forEach(([k, v]) => e.setAttribute(k, v));
    if (parent) parent.appendChild(e);
    return e;
  };
  const view = el("g", { class: "sg-viewport" }, svg);
  const deco = el("g", { class: "sg-deco", "aria-hidden": "true" }, view);
  [R_HUB, R_GRP, R_LEAF].forEach((r, i) => el("circle", { r, class: `orbit o${i}` }, deco));
  el("circle", { r: R_LEAF + 175, class: "orbit outer" }, deco);
  const gLinks = el("g", { class: "sg-links" }, view);
  const gNodes = el("g", { class: "sg-nodes" }, view);
  const elOf = {};       // key → {link, node}
  const maxA = 2 * Math.PI;

  nodes.forEach(n => {
    const parent = n.parent;
    const delay = REDUCED ? 0 : ((n.a + Math.PI / 2 + maxA) % maxA) / maxA * 0.9 + { disc: 0, group: 0.25, skill: 0.5 }[n.type];
    const path = el("path", { d: link(parent, n), class: `ln ln-${n.type}`, stroke: col(n.d), pathLength: 1, style: `--dl:${delay.toFixed(2)}s` }, gLinks);
    const g = el("g", { class: `nd nd-${n.type}`, transform: `translate(${n.x.toFixed(1)},${n.y.toFixed(1)})`, tabindex: n.type === "skill" ? -1 : 0, "data-key": n.key, style: `--dl:${(delay + 0.15).toFixed(2)}s;--c:${col(n.d)}` }, gNodes);
    const inner = el("g", { class: "pop" }, g);
    if (n.type === "disc") {
      el("circle", { r: 26, class: "halo" }, inner);
      el("circle", { r: 15, fill: col(n.d) }, inner);
      const c = Math.cos(n.a), sn = Math.sin(n.a);
      const side = Math.abs(c) > 0.45;
      const t = el("text", side ? { class: "lbl-disc", x: c > 0 ? 24 : -24, dy: ".35em", "text-anchor": c > 0 ? "start" : "end" }
        : { class: "lbl-disc", y: sn > 0 ? 40 : -30, "text-anchor": "middle" }, inner);
      t.textContent = DISCIPLINES[n.d].name;
    } else if (n.type === "group") {
      el("rect", { x: -6, y: -6, width: 12, height: 12, rx: 2.5, fill: "#fff", stroke: col(n.d), "stroke-width": 2.2, transform: "rotate(45)" }, inner);
      const deg = angDeg(n.a), flip = Math.cos(n.a) < 0;
      const t = el("text", { class: "lbl-grp", transform: `rotate(${flip ? deg + 180 : deg}) translate(${flip ? -11 : 11},0)`, "text-anchor": flip ? "end" : "start", dy: ".35em" }, inner);
      t.textContent = n.g;
    } else {
      const u = uses(n.key);
      el("circle", { r: dotR(n.key) + 7, class: "hit" }, inner);
      el("circle", { r: dotR(n.key), class: u ? "dot-on" : "dot-off", fill: u ? col(n.d) : "#fff", stroke: col(n.d) }, inner);
      const deg = angDeg(n.a), flip = Math.cos(n.a) < 0, off = dotR(n.key) + 7;
      const t = el("text", { class: "lbl-skill", transform: `rotate(${flip ? deg + 180 : deg}) translate(${flip ? -off : off},0)`, "text-anchor": flip ? "end" : "start", dy: ".35em" }, inner);
      t.textContent = n.key;
    }
    elOf[n.key] = { link: path, node: g };
  });
  // root on top
  const rootG = el("g", { class: "nd nd-root", tabindex: 0, "data-key": "root" }, gNodes);
  el("circle", { r: 54, class: "pulse p1" }, rootG);
  el("circle", { r: 54, class: "pulse p2" }, rootG);
  el("circle", { r: 40, class: "core" }, rootG);
  const rt = el("text", { class: "lbl-root", dy: ".35em", "text-anchor": "middle" }, rootG);
  rt.textContent = "Skills";
  requestAnimationFrame(() => svg.classList.add("ready"));

  /* ---------- pan / zoom ---------- */
  const stage = $("#sgStage");
  let T = { k: 1, x: 0, y: 0 }, anim = 0;
  const applyT = () => {
    view.setAttribute("transform", `translate(${T.x.toFixed(2)},${T.y.toFixed(2)}) scale(${T.k.toFixed(4)})`);
    svg.classList.toggle("zoomed", T.k > 1.35);
  };
  const clampK = k => Math.max(0.7, Math.min(4, k));
  const toSvg = (cx, cy) => { const p = svg.createSVGPoint(); p.x = cx; p.y = cy; return p.matrixTransform(svg.getScreenCTM().inverse()); };
  const zoomAt = (k, px, py) => { k = clampK(k); T = { k, x: px - (px - T.x) * k / T.k, y: py - (py - T.y) * k / T.k }; applyT(); };
  const animateTo = (target, ms = 650) => {
    cancelAnimationFrame(anim);
    if (REDUCED) { T = target; applyT(); return; }
    const from = { ...T }, t0 = performance.now();
    const ease = t => 1 - Math.pow(1 - t, 3);
    const tick = now => {
      const t = Math.min(1, (now - t0) / ms), e = ease(t);
      T = { k: from.k + (target.k - from.k) * e, x: from.x + (target.x - from.x) * e, y: from.y + (target.y - from.y) * e };
      applyT(); if (t < 1) anim = requestAnimationFrame(tick);
    };
    anim = requestAnimationFrame(tick);
  };
  const focusOn = (n, k) => animateTo({ k, x: -n.x * k * 0.82, y: -n.y * k * 0.82 });
  const resetView = () => animateTo({ k: 1, x: 0, y: 0 });

  svg.addEventListener("wheel", ev => {
    ev.preventDefault(); cancelAnimationFrame(anim);
    const p = toSvg(ev.clientX, ev.clientY);
    zoomAt(T.k * Math.exp(-ev.deltaY * (ev.ctrlKey ? 0.01 : 0.0018)), p.x, p.y);
  }, { passive: false });

  const ptrs = new Map(); let dragged = false, start = null, pinch = null;
  svg.addEventListener("pointerdown", ev => {
    ptrs.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    dragged = false; cancelAnimationFrame(anim);
    if (ptrs.size === 1) start = { x: ev.clientX, y: ev.clientY, T: { ...T } };
    if (ptrs.size === 2) { const [p1, p2] = [...ptrs.values()]; pinch = { d: Math.hypot(p1.x - p2.x, p1.y - p2.y), k: T.k }; }
  });
  svg.addEventListener("pointermove", ev => {
    if (!ptrs.has(ev.pointerId)) return;
    ptrs.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (ptrs.size === 2 && pinch) {
      const [p1, p2] = [...ptrs.values()], m = toSvg((p1.x + p2.x) / 2, (p1.y + p2.y) / 2);
      zoomAt(pinch.k * Math.hypot(p1.x - p2.x, p1.y - p2.y) / pinch.d, m.x, m.y); dragged = true; return;
    }
    if (!start) return;
    if (!dragged && Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 5) return;
    if (!dragged) { dragged = true; svg.setPointerCapture(ev.pointerId); svg.classList.add("grabbing"); }
    const a0 = toSvg(start.x, start.y), a1 = toSvg(ev.clientX, ev.clientY);
    T = { ...start.T, x: start.T.x + a1.x - a0.x, y: start.T.y + a1.y - a0.y }; applyT();
  });
  const endPtr = ev => { ptrs.delete(ev.pointerId); if (ptrs.size < 2) pinch = null; if (!ptrs.size) { start = null; svg.classList.remove("grabbing"); } };
  svg.addEventListener("pointerup", endPtr); svg.addEventListener("pointercancel", endPtr);
  $(".sg-zoom").addEventListener("click", ev => {
    const b = ev.target.closest("[data-zoom]"); if (!b) return;
    if (b.dataset.zoom === "reset") return resetView();
    const k = clampK(T.k * (b.dataset.zoom === "in" ? 1.4 : 1 / 1.4));
    animateTo({ k, x: T.x * k / T.k, y: T.y * k / T.k }, 300);
  });

  /* ---------- state + hash ---------- */
  const S = { view: "graph", disc: new Set(), skill: "", item: "", group: "" };
  const readHash = () => {
    const h = new URLSearchParams(location.hash.slice(1)), q = new URLSearchParams(location.search);
    S.view = ["graph", "tree", "list"].includes(h.get("view")) ? h.get("view") : (matchMedia("(max-width: 700px)").matches ? "tree" : "graph");
    S.disc = new Set((h.get("disc") || q.get("disc") || "").split(",").filter(d => SKILLS[d]));
    S.skill = discOf[h.get("skill")] ? h.get("skill") : "";
    let it = h.get("item") || q.get("focus") || "";
    S.item = itemById[it] ? it : "";
    S.group = "";
  };
  const writeHash = () => {
    const h = new URLSearchParams();
    if (S.view !== (matchMedia("(max-width: 700px)").matches ? "tree" : "graph")) h.set("view", S.view);
    if (S.disc.size) h.set("disc", [...S.disc].join(","));
    if (S.item) h.set("item", S.item);
    if (S.skill) h.set("skill", S.skill);
    const str = h.toString().replace(/%2C/g, ",");
    history.replaceState(null, "", location.pathname + (str ? "#" + str : ""));
  };

  /* ---------- toolbars ---------- */
  $("#sgStats").innerHTML = [[allSkills.length, "skills"], [DKEYS.length, "disciplines"], [items.filter(it => it.kind !== "Project").length, "roles"], [PROJECTS.length, "projects"]]
    .map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join("");
  $("#discBar").insertAdjacentHTML("beforeend", DKEYS.map(d =>
    `<button class="sg-chip" data-disc="${d}" aria-pressed="false"><i class="dot" style="background:${col(d)}"></i>${esc(DISCIPLINES[d].name)} <em>${SKILLS[d].length}</em></button>`).join(""));
  const itemChip = it => `<button class="sg-chip" data-item="${it.id}" aria-pressed="false">${it.live ? '<i class="live-dot" title="Current"></i>' : ""}${esc(it.title)}</button>`;
  $("#expBar").insertAdjacentHTML("beforeend", items.filter(it => it.kind !== "Project").map(itemChip).join(""));
  $("#projBar").insertAdjacentHTML("beforeend", items.filter(it => it.kind === "Project").map(itemChip).join(""));

  /* ---------- highlight ---------- */
  const activeSkills = () => {
    if (S.item) return new Set(itemById[S.item].skills);
    if (S.skill) return new Set([S.skill]);
    if (S.group) return new Set(byKey[S.group].children.map(c => c.key));
    return null;
  };
  const highlight = () => {
    const act = activeSkills(), rel = S.skill && !S.item ? new Set(pairs(S.skill)) : null;
    const discOn = d => !S.disc.size || S.disc.has(d);
    const litGroups = new Set(), litDiscs = new Set();
    if (act) act.forEach(s => { litGroups.add(`${discOf[s]}/${groupOf[s]}`); litDiscs.add(discOf[s]); });
    svg.classList.toggle("has-focus", !!act);
    nodes.forEach(n => {
      const { node, link: ln } = elOf[n.key];
      let on, hot = false, near = false;
      if (n.type === "skill") { on = discOn(n.d) && (!act || act.has(n.key) || (rel && rel.has(n.key))); hot = !!act && act.has(n.key); near = !!rel && rel.has(n.key); }
      else if (n.type === "group") { on = discOn(n.d) && (!act || litGroups.has(n.key)); hot = !!act && litGroups.has(n.key); }
      else { on = discOn(n.d) && (!act || litDiscs.has(n.d)); hot = !!act && litDiscs.has(n.d); }
      node.classList.toggle("dim", !on); ln.classList.toggle("dim", !on);
      node.classList.toggle("hot", hot); ln.classList.toggle("hot", hot);
      node.classList.toggle("near", near && !hot); ln.classList.toggle("near", near && !hot);
      node.classList.toggle("sel", n.key === S.skill || n.key === S.group);
    });
    $$("#discBar [data-disc]").forEach(b => b.setAttribute("aria-pressed", S.disc.has(b.dataset.disc)));
    $$("[data-item].sg-chip").forEach(b => b.setAttribute("aria-pressed", b.dataset.item === S.item));
    $$(".seg [data-view]").forEach(b => b.setAttribute("aria-pressed", b.dataset.view === S.view));
    // tree + list views share the same filters
    $$("[data-sk]").forEach(r => {
      const s = r.dataset.sk;
      r.classList.toggle("dim", !discOn(discOf[s]) || (!!act && !act.has(s)));
      r.classList.toggle("hot", !!act && act.has(s));
    });
    $$(".tree-col").forEach(c => c.classList.toggle("dim", !discOn(c.dataset.d)));
  };

  /* ---------- panel ---------- */
  const panel = $("#sgPanel");
  const skillBtn = (s, extra = "") => `<button class="sg-skill" data-pick-skill="${esc(s)}"><i class="dot" style="background:${uses(s) ? col(discOf[s]) : "#fff"};border:1.5px solid ${col(discOf[s])}"></i>${esc(s)}${extra}</button>`;
  const itemRow = it => `<button class="sg-item" data-pick-item="${it.id}">
      <span class="logo">${it.kind === "Project" ? '<i class="bi bi-tools"></i>' : esc(it.logo)}</span>
      <span><b>${esc(it.title)}</b><small>${esc(it.kind === "Project" ? `Project${it.when ? " · " + it.when : ""}` : it.sub)}</small></span><i class="bi bi-chevron-right"></i></button>`;
  const mixBar = list => {
    const c = {}; list.forEach(s => (c[discOf[s]] = (c[discOf[s]] || 0) + 1));
    return `<div class="mix">${DKEYS.filter(d => c[d]).map(d => `<i style="flex:${c[d]};background:${col(d)}" title="${esc(DISCIPLINES[d].name)}: ${c[d]}"></i>`).join("")}</div>
      <div class="mix-key">${DKEYS.filter(d => c[d]).map(d => `<span><i class="dot" style="background:${col(d)}"></i>${esc(DISCIPLINES[d].name)} ${c[d]}</span>`).join("")}</div>`;
  };
  const clearBtn = `<button class="sg-clear" data-clear><i class="bi bi-x"></i> Clear</button>`;

  const panelOverview = () => {
    const maxLen = Math.max(...DKEYS.map(d => SKILLS[d].length));
    const top = allSkills.filter(uses).sort((x, y) => uses(y) - uses(x) || x.localeCompare(y)).slice(0, 10);
    return `<h3>Select a skill, role, or project</h3>
      <p class="muted">Click any dot to see where I've used it and what it pairs with. Click a role or project to light up everything it took.</p>
      <div class="eyebrow">Skills by discipline</div>
      ${DKEYS.map(d => { const u = SKILLS[d].filter(uses).length;
        return `<button class="disc-row" data-pick-disc="${d}"><span><i class="dot" style="background:${col(d)}"></i>${esc(DISCIPLINES[d].name)}</span>
          <span class="track"><i style="width:${u / maxLen * 100}%;background:${col(d)}"></i><i style="width:${(SKILLS[d].length - u) / maxLen * 100}%;background:${col(d)};opacity:.28"></i></span><b>${SKILLS[d].length}</b></button>`; }).join("")}
      <div class="eyebrow">Most used</div><div class="sg-skills">${top.map(s => skillBtn(s, ` <em>×${uses(s)}</em>`)).join("")}</div>`;
  };
  const panelSkill = s => {
    const d = discOf[s], list = usedIn[s] || [], pr = pairs(s).slice(0, 8), sib = SKILL_GROUPS[d][groupOf[s]].filter(x => x !== s);
    return `${clearBtn}<div class="crumbs"><button data-pick-disc="${d}"><i class="dot" style="background:${col(d)}"></i>${esc(DISCIPLINES[d].name)}</button><i class="bi bi-chevron-right"></i><button data-pick-group="${esc(d + "/" + groupOf[s])}">${esc(groupOf[s])}</button></div>
      <h3>${esc(s)}</h3>
      <div class="meter"><span>${[0, 1, 2, 3].map(i => `<i class="${i < Math.min(list.length, 4) ? "on" : ""}" style="--c:${col(d)}"></i>`).join("")}</span>
        <b>${list.length ? `Used in ${plural(list.length, list.length === 1 ? "place" : "place")}` : "Also proficient"}</b></div>
      ${list.length ? `<div class="eyebrow">Used in</div>${list.map(itemRow).join("")}` : `<p class="muted">I know this one but it isn't tied to a role or project on this site yet.</p>`}
      ${pr.length ? `<div class="eyebrow">Often paired with</div><div class="sg-skills">${pr.map(x => skillBtn(x)).join("")}</div>` : ""}
      <div class="eyebrow">Same branch</div><div class="sg-skills">${sib.map(x => skillBtn(x)).join("")}</div>`;
  };
  const panelItem = id => {
    const it = itemById[id];
    const groups = DKEYS.map(d => [d, it.skills.filter(s => discOf[s] === d)]).filter(x => x[1].length);
    return `${clearBtn}<div class="eyebrow">${esc(it.kind)}${it.live ? ' · <span class="now">Now</span>' : ""}</div>
      ${it.img ? `<img class="sg-cover" src="${esc(it.img)}" alt="">` : ""}
      <h3>${esc(it.title)}</h3><p class="sub">${esc(it.kind === "Project" ? "" : it.sub)}${it.when ? `${it.kind === "Project" ? "" : " · "}${esc(it.when)}` : ""}</p>
      <p>${esc(it.text)}</p>
      <div class="eyebrow">${plural(it.skills.length, "skill")} it took</div>${mixBar(it.skills)}
      ${groups.map(([d, l]) => `<div class="sg-skills">${l.map(s => skillBtn(s)).join("")}</div>`).join("")}
      <a class="btn-primary sg-open" href="${esc(it.href)}" target="_top">${it.kind === "Project" ? "Open the project" : "Read more in Experience"} <i class="bi bi-arrow-right"></i></a>`;
  };
  const panelDisc = d => {
    const list = SKILLS[d], u = list.filter(uses);
    const its = items.filter(it => it.skills.some(s => discOf[s] === d))
      .sort((x, y) => y.skills.filter(s => discOf[s] === d).length - x.skills.filter(s => discOf[s] === d).length).slice(0, 5);
    return `${clearBtn}<div class="eyebrow">Discipline</div><h3 style="color:${col(d)}">${esc(DISCIPLINES[d].name)}</h3>
      <p class="muted">${list.length} skills · ${u.length} used in my roles and projects</p>
      ${Object.entries(SKILL_GROUPS[d]).map(([g, l]) => `<div class="eyebrow">${esc(g)}</div><div class="sg-skills">${l.map(s => skillBtn(s)).join("")}</div>`).join("")}
      ${its.length ? `<div class="eyebrow">Where I use it most</div>${its.map(itemRow).join("")}` : ""}`;
  };
  const panelGroup = key => {
    const n = byKey[key], list = n.children.map(c => c.key);
    return `${clearBtn}<div class="crumbs"><button data-pick-disc="${n.d}"><i class="dot" style="background:${col(n.d)}"></i>${esc(DISCIPLINES[n.d].name)}</button></div>
      <h3>${esc(n.g)}</h3><p class="muted">${plural(list.length, "skill")} · ${list.filter(uses).length} used in roles or projects</p>
      <div class="sg-skills">${list.map(s => skillBtn(s, uses(s) ? ` <em>×${uses(s)}</em>` : "")).join("")}</div>`;
  };
  const renderPanel = () => {
    panel.classList.remove("swap"); void panel.offsetWidth; panel.classList.add("swap");
    if (S.skill) panel.innerHTML = panelSkill(S.skill);
    else if (S.item) panel.innerHTML = panelItem(S.item);
    else if (S.group) panel.innerHTML = panelGroup(S.group);
    else if (S.disc.size === 1) panel.innerHTML = panelDisc([...S.disc][0]);
    else panel.innerHTML = panelOverview();
    const peek = $("#sgPeek"), label = S.skill || (S.item && itemById[S.item].title) || (S.group && byKey[S.group].g);
    peek.hidden = !label; if (label) peek.innerHTML = `<b>${esc(label)}</b> details <i class="bi bi-arrow-down"></i>`;
  };

  /* ---------- tree + ranked views ---------- */
  const renderTree = () => {
    $("#sgTree").innerHTML = DKEYS.map(d => `<section class="tree-col" data-d="${d}" style="--c:${col(d)}">
      <header><i class="dot" style="background:${col(d)}"></i>${esc(DISCIPLINES[d].name)}<em>${SKILLS[d].length}</em></header>
      ${Object.entries(SKILL_GROUPS[d]).map(([g, l]) => `<div class="tree-grp"><h4>${esc(g)}</h4>
        ${l.map(s => `<button class="tree-sk" data-sk="${esc(s)}" data-pick-skill="${esc(s)}"><i class="${uses(s) ? "on" : ""}"></i>${esc(s)}${uses(s) ? `<em>×${uses(s)}</em>` : ""}</button>`).join("")}</div>`).join("")}
    </section>`).join("");
  };
  let sortBy = "uses";
  const renderList = () => {
    const order = allSkills.slice().sort(sortBy === "name" ? (x, y) => x.localeCompare(y)
      : sortBy === "disc" ? (x, y) => DKEYS.indexOf(discOf[x]) - DKEYS.indexOf(discOf[y]) || uses(y) - uses(x) || x.localeCompare(y)
      : (x, y) => uses(y) - uses(x) || x.localeCompare(y));
    const max = Math.max(...allSkills.map(uses));
    $("#sgList").innerHTML = `<div class="list-head"><span>${allSkills.length} skills, ranked by how many of my roles and projects use them</span>
      <div class="seg small">${[["uses", "Most used"], ["disc", "By discipline"], ["name", "A–Z"]].map(([k, l]) => `<button data-sort="${k}" aria-pressed="${k === sortBy}">${l}</button>`).join("")}</div></div>
      ${order.map((s, i) => `<button class="list-row" data-sk="${esc(s)}" data-pick-skill="${esc(s)}" style="--i:${Math.min(i, 30)}">
        <span class="nm"><i class="dot" style="background:${col(discOf[s])}"></i>${esc(s)}</span>
        <span class="bar"><i style="width:${uses(s) / max * 100}%;background:${col(discOf[s])}"></i></span>
        <b>${uses(s) || "–"}</b></button>`).join("")}`;
  };

  /* ---------- actions ---------- */
  const update = (opts = {}) => {
    $("#sgStage").hidden = S.view !== "graph";
    $("#sgTree").hidden = S.view !== "tree";
    $("#sgList").hidden = S.view !== "list";
    highlight(); renderPanel(); writeHash();
    if (S.view === "graph" && opts.zoom) {
      if (S.skill) focusOn(byKey[S.skill], 1.7);
      else if (S.group) focusOn(byKey[S.group], 1.5);
      else resetView();
    }
  };
  const pickSkill = s => { S.skill = S.skill === s && !S.item ? "" : s; S.item = ""; S.group = ""; update({ zoom: true }); };
  const pickItem = id => { S.item = S.item === id ? "" : id; S.skill = ""; S.group = ""; update({ zoom: true }); };
  const pickGroup = key => { S.group = S.group === key ? "" : key; S.skill = ""; S.item = ""; update({ zoom: true }); };
  const pickDisc = (d, only) => {
    if (only) S.disc = new Set([d]); else S.disc.has(d) ? S.disc.delete(d) : S.disc.add(d);
    S.skill = ""; S.item = ""; S.group = ""; update({ zoom: true });
  };
  const clearAll = () => { S.skill = ""; S.item = ""; S.group = ""; S.disc.clear(); update({ zoom: true }); };

  svg.addEventListener("click", ev => {
    if (dragged) return;
    const g = ev.target.closest(".nd"); if (!g) { if (S.skill || S.item || S.group) clearAll(); return; }
    const n = byKey[g.dataset.key];
    if (g.dataset.key === "root") return clearAll();
    if (n.type === "skill") pickSkill(n.key);
    else if (n.type === "group") pickGroup(n.key);
    else pickDisc(n.d, true);
  });
  svg.addEventListener("keydown", ev => {
    if (ev.key !== "Enter" && ev.key !== " ") return;
    const g = ev.target.closest(".nd"); if (!g) return; ev.preventDefault(); g.dispatchEvent(new MouseEvent("click", { bubbles: true }));
  });
  document.addEventListener("click", ev => {
    const t = ev.target.closest("[data-pick-skill],[data-pick-item],[data-pick-disc],[data-pick-group],[data-clear],[data-item].sg-chip,[data-disc].sg-chip,[data-view],[data-sort]");
    if (!t) return;
    if (t.dataset.pickSkill) pickSkill(t.dataset.pickSkill);
    else if (t.dataset.pickItem) pickItem(t.dataset.pickItem);
    else if (t.dataset.pickGroup) pickGroup(t.dataset.pickGroup);
    else if (t.dataset.pickDisc) pickDisc(t.dataset.pickDisc, true);
    else if (t.hasAttribute("data-clear")) clearAll();
    else if (t.dataset.item) pickItem(t.dataset.item);
    else if (t.dataset.disc) pickDisc(t.dataset.disc, false);
    else if (t.dataset.view) { S.view = t.dataset.view; update({ zoom: true }); }
    else if (t.dataset.sort) { sortBy = t.dataset.sort; renderList(); highlight(); }
  });
  $("#sgPeek").addEventListener("click", () => panel.scrollIntoView({ behavior: "smooth", block: "start" }));

  // hover tooltip + path glow
  const tip = $("#sgTip");
  svg.addEventListener("pointerover", ev => {
    const g = ev.target.closest(".nd-skill,.nd-group"); if (!g || ptrs.size) return;
    const n = byKey[g.dataset.key];
    let p = n; while (p && p.type !== "root") { elOf[p.key].link.classList.add("hover"); p = p.parent; }
    tip.innerHTML = n.type === "skill"
      ? `<b>${esc(n.key)}</b><span>${uses(n.key) ? `Used in ${plural(uses(n.key), "role or project").replace("roles or projects", "roles or projects")}` : "Also proficient"}</span>`
      : `<b>${esc(n.g)}</b><span>${plural(n.children.length, "skill")}</span>`;
    tip.hidden = false;
  });
  svg.addEventListener("pointermove", ev => {
    if (tip.hidden) return;
    const r = stage.getBoundingClientRect();
    tip.style.transform = `translate(${Math.min(ev.clientX - r.left + 14, r.width - 200)}px,${ev.clientY - r.top + 16}px)`;
  });
  svg.addEventListener("pointerout", ev => {
    const g = ev.target.closest(".nd-skill,.nd-group"); if (!g) return;
    $$(".ln.hover", svg).forEach(l => l.classList.remove("hover")); tip.hidden = true;
  });

  /* ---------- search (combobox) ---------- */
  const input = $("#sgSearch"), results = $("#sgResults");
  const pool = [
    ...allSkills.map(s => ({ type: "skill", key: s, label: s, meta: DISCIPLINES[discOf[s]].name, c: col(discOf[s]) })),
    ...items.map(it => ({ type: "item", key: it.id, label: it.title, meta: it.kind === "Project" ? "Project" : it.sub, c: "#0f2e33" }))
  ];
  let hits = [], cur = -1;
  const showResults = () => {
    const q = input.value.trim().toLowerCase();
    hits = q ? pool.filter(p => p.label.toLowerCase().includes(q) || p.meta.toLowerCase().includes(q))
      .sort((x, y) => (y.label.toLowerCase().startsWith(q)) - (x.label.toLowerCase().startsWith(q))).slice(0, 8) : [];
    cur = hits.length ? 0 : -1;
    results.innerHTML = hits.length ? hits.map((h, i) => `<li role="option" id="sgr-${i}" data-i="${i}" aria-selected="${i === cur}">
      <i class="${h.type === "skill" ? "dot" : "bi bi-briefcase"}" style="${h.type === "skill" ? `background:${h.c}` : ""}"></i><span>${esc(h.label)}</span><small>${esc(h.meta)}</small></li>`).join("")
      : q ? `<li class="none">No matches for “${esc(input.value.trim())}”</li>` : "";
    results.hidden = !q; input.setAttribute("aria-expanded", String(!!q));
    // live highlight of matching skills on the graph
    const qs = q ? new Set(allSkills.filter(s => s.toLowerCase().includes(q))) : null;
    nodes.forEach(n => { if (n.type === "skill") elOf[n.key].node.classList.toggle("match", !!qs && qs.has(n.key)); });
    svg.classList.toggle("searching", !!qs);
  };
  const choose = i => {
    const h = hits[i]; if (!h) return;
    input.value = ""; showResults(); input.blur();
    h.type === "skill" ? (S.skill = "", pickSkill(h.key)) : (S.item = "", pickItem(h.key));
  };
  input.addEventListener("input", showResults);
  input.addEventListener("keydown", ev => {
    if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
      ev.preventDefault(); if (!hits.length) return;
      cur = (cur + (ev.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length;
      $$("li[data-i]", results).forEach(li => li.setAttribute("aria-selected", +li.dataset.i === cur));
      input.setAttribute("aria-activedescendant", `sgr-${cur}`);
    } else if (ev.key === "Enter") { ev.preventDefault(); choose(cur); }
    else if (ev.key === "Escape") { input.value = ""; showResults(); }
  });
  results.addEventListener("mousedown", ev => { const li = ev.target.closest("li[data-i]"); if (li) { ev.preventDefault(); choose(+li.dataset.i); } });
  input.addEventListener("blur", () => setTimeout(() => (results.hidden = true), 120));
  document.addEventListener("keydown", ev => {
    if (ev.key === "/" && document.activeElement !== input && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { ev.preventDefault(); input.focus(); }
    else if (ev.key === "Escape" && document.activeElement !== input) clearAll();
  });

  /* ---------- go ---------- */
  renderTree(); renderList();
  readHash();
  update({ zoom: !!(S.skill || S.group) });
  window.addEventListener("hashchange", () => { readHash(); update({ zoom: true }); });
})();

/* when embedded in the homepage, report height so the frame fits with no inner scroll */
(() => {
  if (window.self === window.top) return;
  let lastH = 0;
  const send = () => { const h = Math.ceil(document.querySelector("#main").getBoundingClientRect().height) + 8;
    if (Math.abs(h - lastH) > 2) { lastH = h; parent.postMessage({ sgH: h }, location.origin); } };
  new ResizeObserver(send).observe(document.querySelector("#main")); addEventListener("load", send); send();
})();
