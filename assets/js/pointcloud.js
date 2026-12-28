/*
 * Point cloud wave, adapted from the Subframe Motion Library ("point-cloud-wave").
 * Copyright (c) 2026 Subframe. MIT License.
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
 * SOFTWARE.
 *
 * Changes: plain JS (no React), transparent so it sits over the page, teal dots
 * that follow light/dark mode, a scan line that sweeps like a LiDAR pass, and the
 * swell height follows the pointer.
 */
(() => {
  const FRAGMENT = `
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform float u_control;
uniform vec3 u_color;
uniform vec3 u_scan;
uniform float u_yoff;
vec2 frame(){ return (gl_FragCoord.xy-.5*u_resolution)/min(u_resolution.x,u_resolution.y); }
void main(){
  vec2 p=frame(); p.y-=u_yoff;
  float a=0.0; vec3 col=u_color;
  float scanX=mod(u_time*.22,2.6)-1.3;
  for(int i=0;i<30;i++){
    float row=float(i);
    float z=.45+row*.052;
    float scale=1.0/(1.0+z);
    float xCell=floor(p.x/scale*28.0+.5);
    float x=xCell/28.0;
    float height=sin(x*5.0+z*4.0-u_time*.48)*(.045+.11*u_control)+.04*cos(x*9.0-z*3.0);
    vec2 spot=vec2(x*scale,(.3-z*.31+height)*scale);
    float radius=.0042*scale+.0006;
    float d=length(p-spot);
    float m=1.0-smoothstep(radius,radius+.0012,d);
    float shade=.35+.65*scale;
    float hit=exp(-pow((x*scale-scanX)*9.0,2.0));
    vec3 c=mix(u_color,u_scan,hit);
    if(m*shade>a){ a=m*shade; col=c; }
  }
  gl_FragColor=vec4(col*a,a);
}`;

  const RM = matchMedia("(prefers-reduced-motion: reduce)");
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);

  function mount(canvas) {
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
    if (!gl) { canvas.remove(); return; }
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null; };
    const v = sh(gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"), f = sh(gl.FRAGMENT_SHADER, FRAGMENT);
    const prog = gl.createProgram(); if (!v || !f) { canvas.remove(); return; }
    gl.attachShader(prog, v); gl.attachShader(prog, f); gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { canvas.remove(); return; }
    gl.useProgram(prog);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const U = n => gl.getUniformLocation(prog, n);
    const uRes = U("u_resolution"), uT = U("u_time"), uC = U("u_control"), uCol = U("u_color"), uScan = U("u_scan"), uY = U("u_yoff");
    const yoff = parseFloat(canvas.dataset.yoff || "0");
    let t = 4, ctl = .35, target = .35, last = 0, raf = 0, vis = false, lost = false;
    const colors = () => {
      const dark = document.documentElement.dataset.theme === "dark";
      gl.uniform3fv(uCol, hex(dark ? "#2dd4bf" : "#0b7468"));
      gl.uniform3fv(uScan, hex(dark ? "#f2c26b" : "#e8743b"));
    };
    const draw = () => {
      if (lost) return;
      gl.uniform2f(uRes, canvas.width, canvas.height); gl.uniform1f(uT, t); gl.uniform1f(uC, ctl); gl.uniform1f(uY, yoff);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 6);
    };
    const tick = now => {
      if (!vis || RM.matches || document.hidden || lost) { raf = 0; last = 0; return; }
      if (last) t += Math.min((now - last) / 1000, .05);
      last = now; ctl += (target - ctl) * .04; draw(); raf = requestAnimationFrame(tick);
    };
    const sync = () => { cancelAnimationFrame(raf); raf = 0; last = 0; draw(); if (vis && !RM.matches && !document.hidden) raf = requestAnimationFrame(tick); };
    const resize = () => {
      const r = canvas.getBoundingClientRect(); if (!r.width || !r.height) return;
      const k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2600000 / (r.width * r.height)));
      const w = Math.round(r.width * k), h = Math.round(r.height * k);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); draw(); }
    };
    canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); lost = true; canvas.style.opacity = 0; });
    new ResizeObserver(resize).observe(canvas); resize(); colors(); draw();
    new IntersectionObserver(es => { vis = es[0].isIntersecting; sync(); }).observe(canvas);
    document.addEventListener("visibilitychange", sync); RM.addEventListener("change", sync);
    document.addEventListener("themechange", () => { colors(); draw(); });
    const host = canvas.parentElement;
    host.addEventListener("pointermove", e => { const r = host.getBoundingClientRect(); target = .2 + .8 * (1 - Math.abs((e.clientX - r.left) / r.width - .5) * 2); }, { passive: true });
    host.addEventListener("pointerleave", () => { target = .35; });
    canvas.classList.add("on");
  }
  document.querySelectorAll("canvas.pcloud").forEach(mount);
})();
