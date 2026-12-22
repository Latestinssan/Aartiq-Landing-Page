/** Painterly animated WebGL gradient. No dependencies. */
export interface GradientTheme {
  deep: string;   // lower-left shadow
  base: string;   // main field
  accent: string; // right-hand bloom
  haze: string;   // soft clouds
  light: string;  // diagonal brush stroke
  angle: number;  // stroke angle, radians
  warp: number;   // 0..1.5 distortion
}

export const themes = {
  periwinkle: { deep: "#0f2486", base: "#5f7ae8", accent: "#6a66f4", haze: "#b7ade6", light: "#f3f4ff", angle: 0.85, warp: 0.7 },
  dawn:       { deep: "#6b2a6e", base: "#f08a84", accent: "#ff7a59", haze: "#ffc2b4", light: "#fff6e6", angle: 0.55, warp: 0.8 },
  lagoon:     { deep: "#04364a", base: "#1c9aa6", accent: "#2f7fe0", haze: "#96ddd0", light: "#efffF8", angle: 1.05, warp: 0.9 },
  meadow:     { deep: "#173f2c", base: "#5ea878", accent: "#b9c94f", haze: "#cfe6b8", light: "#fbffe9", angle: 0.35, warp: 0.6 },
  midnight:   { deep: "#04051a", base: "#1b1f63", accent: "#5b2bb5", haze: "#4a5bb8", light: "#a9c4ff", angle: 0.95, warp: 1.1 },
  pearl:      { deep: "#8d97b8", base: "#cfd6ee", accent: "#d9cbee", haze: "#f1e4ec", light: "#ffffff", angle: 0.75, warp: 0.5 },
} satisfies Record<string, GradientTheme>;

export type ThemeName = keyof typeof themes;

export interface GradientOptions {
  theme?: ThemeName | GradientTheme;
  speed?: number;       // 1 = default drift
  grain?: number;       // 0..0.15
  interactive?: boolean; // follow the pointer
}

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 res, mouse;
uniform float time, angle, warp, grain;
uniform vec3 deep, base, accent, haze, light;

float hash(vec2 p){
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
             mix(hash(i + vec2(0,1)), hash(i + vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p){
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = mat2(1.6, 1.2, -1.2, 1.6) * p;
    a *= 0.5;
  }
  return v;
}
float blob(vec2 p, vec2 c, vec2 r){
  return 1.0 - smoothstep(0.35, 1.25, length((p - c) / r));
}

void main(){
  vec2 uv = gl_FragCoord.xy / res;
  float asp = res.x / res.y;
  float t = time * 0.06;

  // domain warp: everything below bends through this field
  vec2 q = vec2(fbm(uv * 2.0 + t), fbm(uv * 2.0 + vec2(5.2, 1.3) - t));
  vec2 w = uv + (q - 0.5) * warp * 0.35 + mouse * 0.03;

  vec3 col = mix(base, accent, smoothstep(0.35, 1.0, w.x));
  col = mix(col, deep, blob(w, vec2(-0.02, 0.08), vec2(0.55, 0.7)));
  col = mix(col, haze, 0.85 * blob(w, vec2(0.68 + 0.05 * sin(t * 3.0), 0.45), vec2(0.45, 0.38)));
  col = mix(col, accent, 0.9 * blob(w, vec2(0.93, 0.9 + 0.04 * cos(t * 2.0)), vec2(0.3, 0.28)));

  // diagonal brush stroke with feathered bristles
  vec2 s = (w - vec2(0.3, 0.64)) * vec2(asp, 1.0);
  float c = cos(angle), n = sin(angle);
  s = mat2(c, -n, n, c) * s;
  float bristle = fbm(vec2(s.x * 2.5 - t * 2.0, s.y * 16.0));
  float feather = fbm(s * vec2(6.0, 9.0) + q * 2.0);
  float d = s.y + (feather - 0.5) * 0.22;
  float stroke = exp(-d * d * 28.0) * (1.0 - smoothstep(0.3, 1.1, abs(s.x)));
  float glow = exp(-d * d * 6.0) * (1.0 - smoothstep(0.2, 1.3, abs(s.x)));
  col = mix(col, haze, glow * 0.55);
  col = mix(col, light, clamp(stroke * (0.35 + 1.3 * bristle), 0.0, 0.95));

  // dusk falloff toward the bottom edge
  col = mix(col, mix(col, deep, 0.45), 1.0 - smoothstep(0.0, 0.45, w.y));

  col += (hash(gl_FragCoord.xy) - 0.5) * grain;
  gl_FragColor = vec4(col, 1.0);
}`;

const rgb = (hex: string): [number, number, number] => {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
};
const KEYS = ["deep", "base", "accent", "haze", "light"] as const;
const resolve = (t: ThemeName | GradientTheme) => (typeof t === "string" ? themes[t] : t);

export function createGradient(canvas: HTMLCanvasElement, opts: GradientOptions = {}) {
  const { speed = 1, grain = 0.05, interactive = true } = opts;
  let target: GradientTheme = resolve(opts.theme ?? "periwinkle");
  const fallback = () => {
    canvas.style.background =
      `linear-gradient(35deg, ${target.deep}, ${target.base} 40%, ${target.light} 60%, ${target.accent})`;
  };

  const gl = canvas.getContext("webgl", { antialias: false });
  if (!gl) {
    fallback();
    return { setTheme(t: ThemeName | GradientTheme) { target = resolve(t); fallback(); }, destroy() {} };
  }

  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const u = (name: string) => gl.getUniformLocation(prog, name);

  // live values ease toward the target so theme switches crossfade
  const live = { c: KEYS.map((k) => rgb(target[k])), angle: target.angle, warp: target.warp };
  const mouse = [0, 0], aim = [0, 0];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let raf = 0, last = 0, clock = 12;

  const draw = (now: number) => {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
    last = now;
    if (!still) clock += dt * speed;
    const k = still ? 1 : 1 - Math.exp(-dt * 4);
    KEYS.forEach((key, i) => {
      const goal = rgb(target[key]);
      live.c[i] = live.c[i].map((v, j) => v + (goal[j] - v) * k) as [number, number, number];
      gl.uniform3fv(u(key), live.c[i]);
    });
    live.angle += (target.angle - live.angle) * k;
    live.warp += (target.warp - live.warp) * k;
    mouse[0] += (aim[0] - mouse[0]) * k * 0.5;
    mouse[1] += (aim[1] - mouse[1]) * k * 0.5;

    // soft imagery: 1x resolution is enough and saves GPU
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
    }
    gl.uniform2f(u("res"), w, h);
    gl.uniform2f(u("mouse"), mouse[0], mouse[1]);
    gl.uniform1f(u("time"), clock);
    gl.uniform1f(u("angle"), live.angle);
    gl.uniform1f(u("warp"), live.warp);
    gl.uniform1f(u("grain"), grain);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!still) raf = requestAnimationFrame(draw);
  };
  const redraw = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); };

  const move = (e: PointerEvent) => {
    aim[0] = e.clientX / innerWidth - 0.5;
    aim[1] = 0.5 - e.clientY / innerHeight;
  };
  if (interactive && !still) addEventListener("pointermove", move);
  const ro = new ResizeObserver(redraw);
  ro.observe(canvas);
  redraw();

  return {
    setTheme(t: ThemeName | GradientTheme) { target = resolve(t); redraw(); },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      removeEventListener("pointermove", move);
    },
  };
}
