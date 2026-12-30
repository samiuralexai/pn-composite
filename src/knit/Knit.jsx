import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { attribute, open, perspective, program, turn } from '../gl.js'
import { C, stageColours, teePiece } from './patterns.js'

const ROW = 0.8 // height of a course relative to the width of a loop
const TAU = Math.PI * 2

const vertex = `
in vec3 position; in vec3 normal; in vec2 uv;
uniform mat4 uView; uniform mat3 uTurn; uniform float uZ;
in vec2 aPos; in vec4 aInfo;
in vec3 aA; in vec3 aB; in vec3 aC; in vec3 aD;
uniform float uTime, uRows, uKnit, uDye, uPrint, uEmb, uWash, uCut, uSew, uCalm;
uniform vec3 uRaw; uniform vec3 uPointer;
out vec3 vCol; out vec3 vN; out vec2 vUv; out float vDepth; out float vWet;
void main() {
  float row = aInfo.x, col = aInfo.y, piece = aInfo.z, rnd = aInfo.w;
  float across = mod(row, 2.0) < 1.0 ? col : 1.0 - col;
  float on = smoothstep(0.0, 1.6, uKnit * (uRows + 2.6) - row - across);
  vec3 p = position * on + vec3(aPos, 0.0) + (1.0 - on) * vec3(0.0, 2.5, 2.0);

  float amp = mix(0.75, 0.22, uCalm) + uWash * 1.5;
  float sp = 0.45 + uWash * 2.2;
  float a = p.x * 0.24 + uTime * sp, b = p.y * 0.2 - uTime * sp * 0.7;
  float dx = amp * 0.24 * cos(a) * cos(b), dy = -amp * 0.2 * sin(a) * sin(b);
  p.z += amp * sin(a) * cos(b);
  vec2 d = p.xy - uPointer.xy;
  float g = uPointer.z * 2.4 * exp(-dot(d, d) / 22.0);
  p.z -= g; dx += g * d.x / 11.0; dy += g * d.y / 11.0;

  if (piece < 0.5) {
    float f = clamp(uCut * 1.7 - rnd * 0.7, 0.0, 1.0);
    p.y -= f * f * 34.0; p.x += (rnd - 0.5) * 9.0 * f; p.z += f * 5.0 * rnd;
    p = mix(p, vec3(aPos.x, p.y, p.z), step(0.995, f));
    if (f > 0.995) p = vec3(0.0, -999.0, 0.0);
  } else if (piece > 1.5) {
    float s = piece > 2.5 ? 1.0 : -1.0;
    p.xy += vec2(s * 2.6, -1.2) * (uCut - uSew);
  }

  float hn = row / uRows;
  float dye = smoothstep(0.0, 0.16, uDye * 1.16 - hn + 0.03 * sin(col * 24.0));
  vCol = mix(uRaw, aA, dye);
  vCol = mix(vCol, aB, smoothstep(0.0, 0.12, uPrint * 1.12 - col));
  vCol = mix(vCol, aC, smoothstep(0.0, 0.05, uEmb * 1.05 - clamp((col - 0.33) * 3.0, 0.0, 1.0)));
  vCol = mix(vCol, aD, smoothstep(0.0, 0.1, uSew * 1.1 - (1.0 - hn)));
  vWet = uWash;
  vN = normalize(uTurn * normalize(normal + vec3(-dx, -dy, 0.0) * 1.4));
  vUv = uv; vDepth = position.z;
  gl_Position = uView * vec4(uTurn * p - vec3(0.0, 0.0, uZ), 1.0);
}`

const fragment = `
out vec4 colour;
in vec3 vCol; in vec3 vN; in vec2 vUv; in float vDepth; in float vWet;
void main() {
  vec3 n = normalize(vN);
  float ply = sin((vUv.x * 7.0 + vUv.y * 2.0) * 6.2831);
  float key = max(dot(n, normalize(vec3(-0.45, 0.65, 0.75))), 0.0);
  float sky = 0.5 + 0.5 * n.y;
  float ao = smoothstep(-0.30, 0.20, vDepth);
  vec3 col = vCol * (0.20 + 0.28 * sky + 0.95 * key) * mix(0.32, 1.0, ao) * (0.92 + 0.10 * ply);
  col += vWet * 0.30 * pow(key, 14.0);
  col = clamp(col, 0.0, 1.0);
  colour = vec4(mix(1.055 * pow(col, vec3(0.41666)) - 0.055, col * 12.92, lessThanEqual(col, vec3(0.0031308))), 1.0);
}`

const linear = (v) => (v < 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
const rgb = (hex) => [1, 3, 5].map((i) => linear(parseInt(hex.slice(i, i + 2), 16) / 255))

/* One loop of jersey as a tube. The path repeats, so neighbouring loops join into one thread. */
function loop(steps = 22, sides = 6, radius = 0.135) {
  const position = [], normal = [], uv = [], index = []
  const at = (u) => { const t = u * TAU; return [u - 0.5 + 0.19 * Math.sin(2 * t), -0.72 * Math.cos(t), -0.17 * Math.cos(2 * t)] }
  const unit = (v) => { const l = Math.hypot(...v); return v.map((x) => x / l) }
  for (let i = 0; i <= steps; i++) {
    const u = i / steps, c = at(u), a = at(u - 1e-4), b = at(u + 1e-4)
    const T = unit(b.map((v, k) => v - a[k])), N = unit([-T[2] * T[0], -T[2] * T[1], 1 - T[2] * T[2]])
    const B = [T[1] * N[2] - T[2] * N[1], T[2] * N[0] - T[0] * N[2], T[0] * N[1] - T[1] * N[0]]
    for (let j = 0; j <= sides; j++) {
      const v = (j / sides) * TAU, n = N.map((x, k) => -Math.cos(v) * x + Math.sin(v) * B[k])
      normal.push(...n); position.push(...c.map((x, k) => x + radius * n[k])); uv.push(u, j / sides)
    }
  }
  for (let i = 1; i <= steps; i++) for (let j = 1; j <= sides; j++) {
    const w = sides + 1, a = w * (i - 1) + j - 1, b = w * i + j - 1, c = w * i + j, d = w * (i - 1) + j
    index.push(a, b, d, b, c, d)
  }
  return { position: new Float32Array(position), normal: new Float32Array(normal), uv: new Float32Array(uv), index: new Uint16Array(index) }
}

function build(cols, rows) {
  const n = cols * rows, pos = new Float32Array(n * 2), info = new Float32Array(n * 4), col = [0, 1, 2, 3].map(() => new Float32Array(n * 3)), cache = {}
  let k = 0
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++, k++) {
    const x = i - (cols - 1) / 2, y = (j - (rows - 1) / 2) * ROW
    pos.set([x, y], k * 2)
    info.set([j, i / (cols - 1), teePiece(x, y), Math.random()], k * 4)
    stageColours(i, j, cols, rows, x, y).forEach((h, s) => col[s].set((cache[h] ??= rgb(h)), k * 3))
  }
  return { n, pos, info, col }
}

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const ease = (v) => { const t = clamp01(v); return t * t * (3 - 2 * t) }

export default function Knit({ progress, cols, rows, className = '' }) {
  const wrap = useRef(), still = !!useReducedMotion()
  const [life, setLife] = useState(0)
  useEffect(() => {
    const el = wrap.current, view = open(el, 1.75)
    if (!view) return
    const { gl, canvas, ratio } = view, prog = program(gl, vertex, fragment), { u } = prog, tube = loop(), cloth = build(cols, rows)
    gl.useProgram(prog.p); gl.bindVertexArray(gl.createVertexArray())
    attribute(gl, prog, 'position', tube.position, 3); attribute(gl, prog, 'normal', tube.normal, 3); attribute(gl, prog, 'uv', tube.uv, 2)
    attribute(gl, prog, 'aPos', cloth.pos, 2, { each: 1 }); attribute(gl, prog, 'aInfo', cloth.info, 4, { each: 1 })
    ;['aA', 'aB', 'aC', 'aD'].forEach((name, s) => attribute(gl, prog, name, cloth.col[s], 3, { each: 1 }))
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, tube.index, gl.STATIC_DRAW)
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE)
    gl.uniform1f(u('uRows'), rows); gl.uniform3fv(u('uRaw'), rgb(C.ecru))

    let lens = null, z = 100, time = 0, last = 0, raf = 0, box = null
    const ptr = { x: 0, y: 0, over: false }, press = [999, 999, 0]
    const draw = (dt) => {
      if (!lens) return
      const s = progress.get() * 8, at = (k) => ease((s - k) / 0.75), ry = Math.sin(at(7) * TAU) * 0.5
      if (!still) time += dt
      press[2] += ((ptr.over ? 1 : 0) - press[2]) * Math.min(1, dt * 5)
      if (ptr.over) { // where the pointer meets the cloth
        const dx = (ptr.x + lens[8]) / lens[0], dy = (ptr.y + lens[9]) / lens[5], c = Math.cos(ry), d = Math.sin(ry), t = (z * c) / (c - dx * d)
        const hx = dx * t, hz = z - t, f = press[0] > 900 ? 1 : Math.min(1, dt * 8)
        press[0] += (c * hx - d * hz - press[0]) * f; press[1] += (dy * t - press[1]) * f
      }
      const set = { uTime: time, uKnit: 0.12 + 0.88 * at(0), uDye: at(1), uPrint: at(2), uEmb: at(3), uWash: still ? 0 : Math.sin(clamp01(s - 4) * Math.PI), uCut: at(5), uSew: at(6), uCalm: at(5), uZ: z }
      for (const k in set) gl.uniform1f(u(k), set[k])
      gl.uniform3fv(u('uPointer'), press); gl.uniformMatrix4fv(u('uView'), false, lens); gl.uniformMatrix3fv(u('uTurn'), false, turn(0, ry))
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.drawElementsInstanced(gl.TRIANGLES, tube.index.length, gl.UNSIGNED_SHORT, 0, cloth.n)
    }
    const run = (now) => { raf = requestAnimationFrame(run); const dt = Math.min(0.05, (now - last) / 1000); last = now; draw(dt) }
    const size = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); gl.viewport(0, 0, canvas.width, canvas.height)
      const beside = w > 800 // desktop: cloth sits right of the copy
      z = Math.max(22, ((beside ? 84 : 47) / 2) * (h / w)) / Math.tan((28 * Math.PI) / 360)
      lens = perspective(28, w / h, 1, 400, beside ? -0.2 : 0, beside ? 28 / h : 0); draw(0)
    }
    const ro = new ResizeObserver(size); ro.observe(el)
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting && !still) { last = performance.now(); raf = requestAnimationFrame(run) } }, { rootMargin: '100px' }); io.observe(el)
    const move = (e) => {
      box = el.getBoundingClientRect()
      ptr.x = ((e.clientX - box.left) / box.width) * 2 - 1; ptr.y = 1 - ((e.clientY - box.top) / box.height) * 2
      ptr.over = Math.abs(ptr.x) < 1 && Math.abs(ptr.y) < 1
    }
    if (!still) window.addEventListener('pointermove', move, { passive: true })
    const off = still ? progress.on('change', () => requestAnimationFrame(() => draw(0))) : () => {}
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf) }, back = () => setLife((n) => n + 1)
    canvas.addEventListener('webglcontextlost', lost); canvas.addEventListener('webglcontextrestored', back)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); window.removeEventListener('pointermove', move); off()
      canvas.removeEventListener('webglcontextlost', lost); canvas.removeEventListener('webglcontextrestored', back)
      gl.getExtension('WEBGL_lose_context')?.loseContext(); canvas.remove()
    }
  }, [cols, rows, progress, still, life])
  return <div ref={wrap} className={`knit ${className}`} aria-hidden="true" />
}
