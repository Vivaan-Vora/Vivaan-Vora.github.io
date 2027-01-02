/* Extra motion and the contact form.
   - hero: a drifting sensor network that links up around the cursor
   - tinted bands: a fine grid whose cells light up and fade (pattern after
     Subframe's "animated grid pattern", rewritten in plain JS)
   - magnetic buttons on desktop
   - contact form: sends straight to email through FormSubmit
   Everything decorative stops for reduced motion. */
(() => {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const dark = () => document.documentElement.dataset.theme === "dark";

  /* ---------- hero sensor network ---------- */
  const net = $("#netBg");
  if (net && !RM) {
    const ctx = net.getContext("2d"), host = net.parentElement;
    let W = 0, H = 0, pts = [], mx = -1e4, my = -1e4, raf = 0, vis = true;
    const size = () => {
      const r = host.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1);
      W = r.width; H = r.height; net.width = W * k; net.height = H * k; ctx.setTransform(k, 0, 0, k, 0, 0);
      const n = Math.round(Math.min(90, W * H / 15000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25, r: 1 + Math.random() * 1.6 }));
    };
    const tick = () => {
      if (!vis) { raf = 0; return; }
      ctx.clearRect(0, 0, W, H);
      const c = dark() ? "45,212,191" : "11,116,104";
      for (const p of pts) {
        const dx = p.x - mx, dy = p.y - my, d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140) { const f = (1 - Math.sqrt(d2) / 140) * .6; p.vx += dx / 140 * f * .08; p.vy += dy / 140 * f * .08; }
        p.vx *= .985; p.vy *= .985; p.vx += (Math.random() - .5) * .01; p.vy += (Math.random() - .5) * .01;
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy);
          if (d < 120) { ctx.strokeStyle = `rgba(${c},${(1 - d / 120) * .22})`; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        const dm = Math.hypot(a.x - mx, a.y - my);
        if (dm < 190) { ctx.strokeStyle = `rgba(232,116,59,${(1 - dm / 190) * .55})`; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke(); }
        ctx.fillStyle = `rgba(${c},${dm < 190 ? .9 : .45})`; ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 7); ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    size(); addEventListener("resize", size);
    host.addEventListener("pointermove", e => { const r = host.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
    host.addEventListener("pointerleave", () => { mx = my = -1e4; });
    new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !raf) raf = requestAnimationFrame(tick); }).observe(host);
  }

  /* ---------- animated grid in tinted bands ---------- */
  if (!RM) $$(".mh-band.tint").forEach(band => {
    const g = document.createElement("div"); g.className = "cell-grid"; g.setAttribute("aria-hidden", "true");
    band.prepend(g);
    const S = 44;
    const spawn = () => {
      if (document.hidden) return;
      const r = band.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
      const cols = Math.ceil(r.width / S), rows = Math.ceil(r.height / S);
      for (let k = 0; k < 3; k++) {
        const c = document.createElement("i");
        c.style.left = ((Math.random() * cols) | 0) * S + "px"; c.style.top = ((Math.random() * rows) | 0) * S + "px";
        g.appendChild(c); setTimeout(() => c.remove(), 4200);
      }
    };
    setInterval(spawn, 700);
  });

  /* ---------- magnetic buttons ---------- */
  if (FINE && !RM) {
    $$(".mh-btn, .push-btn, .run-btn, .sim-toggle, .theme-toggle, #scroll-top").forEach(b => {
      b.classList.add("magnetic");
      b.addEventListener("pointermove", e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${((e.clientX - r.left) / r.width - .5) * 10}px, ${((e.clientY - r.top) / r.height - .5) * 8}px)`;
      });
      b.addEventListener("pointerleave", () => { b.style.transform = ""; });
    });
  }

  /* ---------- hero name: letters lift as the cursor passes ---------- */
  const fn = $("#firstName");
  if (fn && !RM) {
    const t = fn.textContent; fn.setAttribute("aria-label", t);
    fn.innerHTML = [...t].map((ch, i) => `<span class="ltr" aria-hidden="true" style="--i:${i}">${ch}</span>`).join("");
  }

  /* ---------- contact form: send straight to email ---------- */
  const WEB3FORMS_KEY = "f8555f90-12ab-498a-8af3-d6f6a2af7a80"; // paste the access key from web3forms.com here
  const form = $("#contactForm");
  if (form) {
    const status = $("#cfStatus"), btn = form.querySelector(".send-btn"), lbl = btn.querySelector(".lbl");
    const set = (state, msg) => { form.dataset.state = state; status.textContent = msg || ""; status.className = "cf-status " + state; };
    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (form._honey.value) return;
      const bad = [...form.querySelectorAll("[required]")].filter(f => !f.checkValidity());
      form.querySelectorAll(".fl").forEach(l => l.classList.remove("err"));
      if (bad.length) { bad.forEach(f => f.closest(".fl").classList.add("err")); bad[0].focus(); set("error", bad.some(f => f.type === "email" && f.value) ? "That email address doesn't look right." : "Please fill in every field."); return; }
      set("sending", ""); lbl.textContent = "Sending…"; btn.disabled = true;
      try {
        const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 12000);
        const fields = { name: form.name.value, email: form.email.value, subject: "Portfolio: " + form.subject.value, message: form.message.value };
        // Web3Forms when a key is set (public key, safe to ship), otherwise FormSubmit
        const res = WEB3FORMS_KEY
          ? await fetch("https://api.web3forms.com/submit", { method: "POST", signal: ctl.signal,
              body: (() => { const fd = new FormData(); Object.entries({ access_key: WEB3FORMS_KEY, from_name: "Portfolio contact form", replyto: fields.email, ...fields }).forEach(([k, v]) => fd.append(k, v)); return fd; })() })
          : await fetch("https://formsubmit.co/ajax/vivora@ucsc.edu", { method: "POST", signal: ctl.signal, headers: { "Content-Type": "application/json", Accept: "application/json" },
              body: JSON.stringify({ ...fields, _subject: fields.subject, _replyto: fields.email, _template: "table", _captcha: "false" }) });
        clearTimeout(timer);
        const j = await res.json().catch(() => ({}));
        if (res.ok && String(j.success) === "true") {
          set("sent", "Sent! Thanks for reaching out, I'll reply soon."); document.dispatchEvent(new CustomEvent("cf:sent", { detail: btn })); lbl.textContent = "Sent"; form.reset();
          setTimeout(() => { lbl.textContent = "Send message"; btn.disabled = false; form.dataset.state = ""; }, 4000);
          return;
        }
        throw new Error(j.message || "failed");
      } catch (err) {
        set("error", "Sorry, that didn't send. Please try again in a moment, or email vivora@ucsc.edu.");
        lbl.textContent = "Send message"; btn.disabled = false;
      }
    });
  }
})();
