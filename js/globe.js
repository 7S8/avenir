/*
  Earth at night, drawn live with WebGL2.
  AVENIR_GLOBE(canvas, options) returns { goTo(lat, lon), project(lat, lon), destroy() }.
  options.place(w, h) -> { x, y, r }: centre and radius of the globe in CSS pixels.
*/
window.AVENIR_GLOBE = (canvas, opt) => {
  const gl = canvas.getContext("webgl2", { antialias: false, alpha: false, powerPreference: "low-power" });
  if (!gl) return null;
  const VS = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;
  const FS = `#version 300 es
precision highp float;
uniform vec2 uRes,uC,uView;uniform float uR,uPx,uT,uFlare,uReady,uGain;uniform sampler2D uL,uG;out vec4 o;
const float PI=3.14159265;
const vec3 BG=vec3(.0392,.0392,.0392),HOT=vec3(.957,.176,.514),SOFT=vec3(1.,.77,.87),SILVER=vec3(.83,.84,.89);
float h1(vec2 p){uvec2 q=floatBitsToUint(p)*uvec2(1597334673U,3812015801U);uint n=(q.x^q.y)*1597334673U;n^=n>>15;n*=2654435769U;n^=n>>16;return float(n)/4294967295.;}
void main(){
  vec2 p=(gl_FragCoord.xy-uC)/uR;float d=length(p);vec3 c=BG;
  float up=dot(p/max(d,1e-4),vec2(0.,1.));               // 1 at the top of the globe
  float px=1./uR;
  if(d<1.){
    vec3 n=vec3(p,sqrt(1.-d*d));
    float cy=cos(uView.x),sy=sin(uView.x);
    vec3 g=vec3(n.x,n.y*cy+n.z*sy,n.z*cy-n.y*sy);
    float lat=asin(clamp(g.y,-1.,1.)),lon=uView.y+atan(g.x,g.z);
    vec2 uv=vec2(fract(lon/(2.*PI)+.5),.5-lat/PI);
    float land=textureLod(uG,uv,0.).r,soft=textureLod(uG,uv,2.6).r;
    float glow=textureLod(uL,uv,4.2).r,near=textureLod(uL,uv,2.2).r,fine=textureLod(uL,uv,.0).r;
    float face=smoothstep(0.,.55,n.z);
    // ground: dark sea, graphite land with relief, lit coastline
    c=mix(vec3(.018,.018,.026),vec3(.075,.07,.085)*(.45+land),smoothstep(.12,.4,land));
    float coast=smoothstep(.12,.4,land)*(1.-smoothstep(.28,.56,soft));
    c+=SILVER*coast*.17*face;
    // sparks: one jittered point per cell, denser and brighter where cities are
    float size=max(uPx*2.35,uR*.0052),rows=floor(PI*uR/size);
    float row=floor((.5-lat/PI)*rows),rl=(.5-(row+.5)/rows)*PI,cols=max(4.,floor(2.*rows*cos(rl)));
    float cx=uv.x*cols,col=floor(cx);
    vec2 id=vec2(col,row);float r1=h1(id+.7),r2=h1(id+17.3),r3=h1(id+91.1);
    vec2 cuv=vec2((col+.5)/cols,(row+.5)/rows);
    float cl=textureLod(uL,cuv,.6).r,cg=textureLod(uL,cuv,3.4).r,cland=smoothstep(.15,.4,textureLod(uG,cuv,0.).r);
    float cs=cland*(1.-smoothstep(.3,.6,textureLod(uG,cuv,2.6).r));
    float dens=cland*clamp(.13+cl*1.7+cg*3.2+cs*.34,0.,.94);
    vec2 q=vec2(fract(cx),fract((.5-lat/PI)*rows))-.5-(vec2(h1(id+5.1),h1(id+33.9))-.5)*.62;
    float big=mix(.15,.42,clamp(cl*1.4+r3*r3*.45,0.,1.));
    float dot_=smoothstep(big+.12,big-.12,length(q));
    float lum=(.2+.42*r2*r2+cl*1.5+cg*1.1)*step(r1,dens)*uGain;
    float tw=.86+.14*sin(uT*(1.+r3*2.)+r1*50.);
    vec3 tint=mix(SILVER,vec3(1.),clamp(cl*2.,0.,1.));
    tint=mix(tint,r2>.9?HOT*1.15:SOFT,step(.72,r2)*.85);
    float fade=smoothstep(.03,.34,n.z);
    c+=tint*lum*mix(.16,dot_,fade)*tw*mix(.55,1.,face)*uReady;
    c+=(mix(HOT,SOFT,.45)*glow*.95+SOFT*near*.42+vec3(1.)*fine*fine*.5)*mix(.5,1.,face)*uReady;
    // air: thin bright limb, dawn from the top
    float rim=pow(1.-n.z,3.2);
    c+=mix(HOT,SILVER,.72)*rim*(.1+.16*max(up,0.));
    c+=(mix(HOT,SOFT,.5)*pow(1.-n.z,2.)*pow(max(up,0.),16.)*.6+SOFT*exp(-(1.-d)*26.)*pow(max(up,0.),42.)*.9)*uFlare;
    c+=mix(SILVER,SOFT,.4)*exp(-(1.-d)*uR/(uPx*1.6))*(.2+.45*pow(max(up,0.),3.));
  }else{
    vec2 s=floor(gl_FragCoord.xy/(uPx*3.));float r=h1(s+3.);
    vec2 w=fract(gl_FragCoord.xy/(uPx*3.))-.5;
    if(r>.9986)c+=vec3(1.,.95,.98)*smoothstep(.4,.05,length(w))*(.25+.75*h1(s+9.))*(.75+.25*sin(uT*1.3+r*9e3));
  }
  float a=max(d-1.,0.),t=max(up,0.);
  if(d>=1.){
    c+=HOT*exp(-a*15.)*(.03+.12*pow(t,4.));
    c+=(HOT*exp(-a*7.5)*pow(t,10.)*.42+mix(HOT,SOFT,.6)*exp(-a*24.)*pow(t,26.)*.75)*uFlare;
    c+=mix(SILVER,SOFT,.4)*exp(-a*uR/(uPx*2.))*(.16+.45*pow(t,3.));
  }
  c+=vec3(1.,.95,.98)*exp(-abs(d-1.)*95.)*pow(t,130.)*1.25*uFlare;
  c+=(h1(gl_FragCoord.xy+fract(uT))-.5)/160.;
  o=vec4(c,1.);
}`;
  const mk = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, mk(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const U = n => gl.getUniformLocation(prog, n), u = Object.fromEntries(["uRes", "uC", "uView", "uR", "uPx", "uT", "uFlare", "uReady", "uGain", "uL", "uG"].map(n => [n, U(n)]));

  let loaded = 0, readyAt = 0;
  const tex = (unit, src) => {
    const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, 1, 1, 0, gl.RED, gl.UNSIGNED_BYTE, new Uint8Array([0]));
    const im = new Image();
    im.onload = () => {
      gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      if (++loaded === 2) { readyAt = performance.now(); wake(); }
    };
    im.src = src;
  };
  tex(0, window.AVENIR_EARTH.lights); tex(1, window.AVENIR_EARTH.land);
  gl.uniform1f(u.uGain, opt.gain ?? 1); gl.uniform1i(u.uL, 0); gl.uniform1i(u.uG, 1);

  const rad = Math.PI / 180, still = matchMedia("(prefers-reduced-motion: reduce)");
  let W = 0, H = 0, dpr = 1, place = { x: 0, y: 0, r: 1 };
  let lat = opt.lat ?? 15, lon = opt.lon ?? 30, vel = 0, target = null, drag = null, seen = false, raf = 0, last = 0;

  function size() {
    W = canvas.clientWidth; H = canvas.clientHeight; if (!W || !H) return;
    dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.2e6 / (W * H)));
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    place = opt.place(W, H); wake();
  }
  function draw(now) {
    raf = 0; if (!seen || !W) return;
    const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
    if (target) {
      const k = still.matches ? 1 : 1 - Math.exp(-dt * 4.2), dl = ((target.lon - lon + 540) % 360) - 180;
      lat += (target.lat - lat) * k; lon += dl * k;
      if (Math.abs(dl) + Math.abs(target.lat - lat) < .05) target = null;
    } else if (!drag) {
      lon += vel * dt; vel *= Math.exp(-dt * 2.4);
      if (!still.matches && opt.spin && now > (opt.rest || 0)) lon += opt.spin * dt;
    }
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.uC, place.x * dpr, (H - place.y) * dpr); gl.uniform1f(u.uR, place.r * dpr); gl.uniform1f(u.uPx, dpr);
    gl.uniform2f(u.uView, lat * rad, lon * rad); gl.uniform1f(u.uT, still.matches ? 0 : (now / 1000) % 1000); gl.uniform1f(u.uFlare, opt.flare ?? 1);
    gl.uniform1f(u.uReady, loaded < 2 ? 0 : still.matches ? 1 : Math.min(1, (now - readyAt) / 900));
    gl.drawArrays(gl.TRIANGLES, 0, 3); canvas.classList.add("on"); // stays hidden until the first picture is ready
    opt.after?.(now);
    if (!still.matches || target || drag) wake();
  }
  function wake() { if (!raf && seen) raf = requestAnimationFrame(draw); }

  const api = {
    goTo(a, b) { target = { lat: Math.max(-35, Math.min(50, a)), lon: b }; opt.rest = performance.now() + 6000; vel = 0; wake(); },
    // screen position of a place; z < 0 means it is on the far side
    project(a, b, lift = 1) {
      const la = a * rad, lo = (b - lon) * rad, v = lat * rad;
      const x = Math.cos(la) * Math.sin(lo), y0 = Math.sin(la), z0 = Math.cos(la) * Math.cos(lo);
      return { x: place.x + x * place.r * lift, y: place.y - (y0 * Math.cos(v) - z0 * Math.sin(v)) * place.r * lift, z: z0 * Math.cos(v) + y0 * Math.sin(v) };
    },
    wake,
    get size() { return { W, H, dpr, r: place.r }; },
  };
  if (opt.drag) {
    const grip = opt.grip || canvas; // the element that catches the pointer
    grip.style.touchAction = "pan-y"; grip.style.cursor = "grab";
    let moved = 0;
    grip.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, t: e.timeStamp }; moved = 0; target = null; vel = 0; grip.setPointerCapture(e.pointerId); grip.style.cursor = "grabbing"; wake(); });
    grip.addEventListener("pointermove", e => {
      if (!drag) return;
      const k = 57 / place.r, dx = e.clientX - drag.x, dy = e.clientY - drag.y, dt = Math.max(8, e.timeStamp - drag.t) / 1000;
      lon -= dx * k; lat = Math.max(-50, Math.min(60, lat + dy * k)); vel = -dx * k / dt * .5; moved += Math.abs(dx) + Math.abs(dy);
      drag = { x: e.clientX, y: e.clientY, t: e.timeStamp }; opt.rest = performance.now() + 5000; wake();
    });
    const up = e => { if (!drag) return; drag = null; grip.style.cursor = "grab"; if (e.type === "pointerup" && moved < 6) { const b = canvas.getBoundingClientRect(); opt.tap?.(e.clientX - b.left, e.clientY - b.top); } wake(); };
    grip.addEventListener("pointerup", up); grip.addEventListener("pointercancel", up);
  }
  const ro = new ResizeObserver(size); ro.observe(canvas);
  const io = new IntersectionObserver(es => { seen = es.at(-1).isIntersecting; if (seen) { last = performance.now(); wake(); } }); io.observe(canvas);
  size();
  return api;
};
