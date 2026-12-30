import { useEffect, useRef, useState } from 'react'
import { attribute, open, perspective, program, turn } from '../gl.js'

/* A drawing made of points and thread that re-threads itself into one shape per business. */
const TAU = Math.PI * 2
const ring = (r, n, z = 0, cx = 0, cy = 0) => Array.from({ length: n }, (_, i) => [cx + r * Math.cos((i / n) * TAU), cy + r * Math.sin((i / n) * TAU), z])
const chain = (pts, closed) => pts.slice(closed ? 0 : 1).map((p, i) => (closed ? [p, pts[(i + 1) % pts.length]] : [pts[i], p]))

function box([x0, y0, z0], [x1, y1, z1], [nx, ny, nz]) {
  const at = (a, b, n, i) => a + ((b - a) * i) / n, l = [], p = []
  for (const z of [z0, z1]) {
    for (let i = 0; i <= nx; i++) for (let j = 0; j < ny; j++) l.push([[at(x0, x1, nx, i), at(y0, y1, ny, j), z], [at(x0, x1, nx, i), at(y0, y1, ny, j + 1), z]])
    for (let j = 0; j <= ny; j++) for (let i = 0; i < nx; i++) l.push([[at(x0, x1, nx, i), at(y0, y1, ny, j), z], [at(x0, x1, nx, i + 1), at(y0, y1, ny, j), z]])
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) if (!i || !j || i === nx || j === ny) p.push([at(x0, x1, nx, i), at(y0, y1, ny, j), z])
  }
  for (let k = 0; k < nz; k++) for (const [x, y] of [...Array(nx + 1).keys()].flatMap((i) => [[at(x0, x1, nx, i), y0], [at(x0, x1, nx, i), y1]]).concat([...Array(ny + 1).keys()].flatMap((j) => [[x0, at(y0, y1, ny, j)], [x1, at(y0, y1, ny, j)]])))
    l.push([[x, y, at(z0, z1, nz, k)], [x, y, at(z0, z1, nz, k + 1)]])
  return { l, p }
}

function cone() {
  const wind = (turns, per, dir) => Array.from({ length: turns * per + 1 }, (_, i) => {
    const t = i / (turns * per), r = 1.02 - 0.5 * t, a = dir * t * turns * TAU
    return [r * Math.cos(a), -1.35 + 2.5 * t, r * Math.sin(a)]
  })
  const a = wind(24, 22, 1), b = wind(7, 26, -1)
  const loose = Array.from({ length: 40 }, (_, i) => { const t = i / 39; return [0.52 + t * 1.5, 1.15 + 0.5 * Math.sin(t * 4.2) - t * 0.35, 0.2 * Math.sin(t * 5)] })
  return { l: [...chain(a), ...chain(b), ...chain(loose)], p: [...a.filter((_, i) => i % 9 === 0), ...loose.filter((_, i) => i % 13 === 0)] }
}
function cloth() {
  const X = 30, Y = 17, g = (i, j) => { const x = -1.85 + (3.7 * i) / X, y = -1.3 + (2.6 * j) / Y; return [x, y + (i % 2 ? 0.045 : -0.045), 0.3 * Math.sin(x * 2 + y * 0.8) + 0.12 * Math.sin(y * 3)] }
  const l = [], p = []
  for (let j = 0; j <= Y; j++) for (let i = 0; i <= X; i++) {
    if (i < X) l.push([g(i, j), g(i + 1, j)])
    if (j < Y && i % 2 === 0) l.push([g(i, j), g(i, j + 1)])
    if ((i + j * 2) % 5 === 0) p.push(g(i, j))
  }
  return { l, p }
}
function tee() {
  const o = [[-0.42, 1.35], [-0.95, 1.2], [-1.85, 0.45], [-1.42, -0.02], [-0.98, 0.32], [-0.98, -1.5], [0.98, -1.5], [0.98, 0.32], [1.42, -0.02], [1.85, 0.45], [0.95, 1.2], [0.42, 1.35], [0.24, 1.12], [0, 1.04], [-0.24, 1.12]]
  const inside = (x, y) => { let c = false; for (let i = 0, j = o.length - 1; i < o.length; j = i++) { const [a, b] = o[i], [d, e] = o[j]; if (b > y !== e > y && x < ((d - a) * (y - b)) / (e - b) + a) c = !c } return c }
  const S = 0.155, l = [], p = [], z = (x) => 0.32 * Math.sqrt(Math.max(0, 1 - Math.min(1, (x / 1.05) ** 2))) + 0.05
  for (const s of [1, -1]) for (let x = -1.86; x < 1.9; x += S) for (let y = -1.5; y < 1.4; y += S) {
    if (!inside(x, y)) continue
    const a = [x, y, s * z(x)]
    if (inside(x + S, y)) l.push([a, [x + S, y, s * z(x + S)]])
    if (inside(x, y + S)) l.push([a, [x, y + S, s * z(x)]])
  }
  o.forEach(([x, y], i) => { const [u, v] = o[(i + 1) % o.length], n = Math.max(2, Math.round(Math.hypot(u - x, v - y) / 0.16)); const seg = Array.from({ length: n + 1 }, (_, k) => [x + ((u - x) * k) / n, y + ((v - y) * k) / n, 0]); l.push(...chain(seg), ...chain(seg)); p.push(...seg.slice(0, -1)) })
  return { l, p }
}
function button() {
  const l = [], p = []
  for (const [r, z] of [[1.45, 0.16], [1.45, -0.16], [1.16, 0.2], [1.02, 0.08], [1.52, 0]]) l.push(...chain(ring(r, 64, z), true))
  ring(1.45, 32, 0.16).forEach((a, i) => { l.push([a, ring(1.45, 32, -0.16)[i]], [a, ring(1.16, 32, 0.2)[i]], [ring(1.16, 32, 0.2)[i], ring(1.02, 32, 0.08)[i]]); p.push(a) })
  const h = [[-0.34, 0.34], [0.34, 0.34], [0.34, -0.34], [-0.34, -0.34]]
  h.forEach(([x, y]) => { for (const z of [0.08, -0.08]) l.push(...chain(ring(0.19, 20, z, x, y), true)); p.push(...ring(0.19, 5, 0.08, x, y)) })
  for (let k = -3; k <= 3; k++) { const d = k * 0.03; l.push([[-0.34 + d, 0.34 + d, 0.12], [0.34 + d, -0.34 + d, 0.12]], [[0.34 + d, 0.34 - d, 0.15], [-0.34 + d, -0.34 - d, 0.15]]) }
  return { l, p }
}
function truck() {
  const a = box([-1.95, -0.55, -0.5], [0.72, 0.95, 0.5], [9, 5, 3]), b = box([0.82, -0.55, -0.46], [1.75, 0.42, 0.46], [3, 3, 3])
  const l = [...a.l, ...b.l], p = [...a.p, ...b.p]
  for (const x of [-1.45, -0.8, 1.28]) for (const z of [0.52, -0.52]) { l.push(...chain(ring(0.31, 26, z, x, -0.66), true), ...chain(ring(0.15, 14, z, x, -0.66), true)); p.push([x, -0.66, z]) }
  return { l, p }
}
function bag() {
  const a = box([-1.05, -1.5, -0.42], [1.05, 0.65, 0.42], [8, 8, 3]), l = a.l, p = a.p
  for (const z of [0.42, -0.42]) { const h = Array.from({ length: 30 }, (_, i) => { const t = Math.PI * (i / 29); return [-0.5 * Math.cos(t), 0.65 + 0.85 * Math.sin(t), z] }); l.push(...chain(h), ...chain(h)); p.push(...h.filter((_, i) => i % 7 === 0)) }
  return { l, p }
}

const vertex = `in vec3 position; in vec3 to; uniform mat4 uView; uniform mat3 uTurn; uniform float uMix,uSize,uOff,uZ; out float vD;
void main(){ vec3 q=mix(position,to,uMix); float s=sin(uMix*3.14159); q+=s*.22*vec3(sin(q.y*4.+q.z*3.),cos(q.x*4.),sin(q.x*3.+q.y*5.)); q=uTurn*q; vD=smoothstep(-1.5,1.3,q.z); gl_Position=uView*vec4(q.xy,q.z-uZ,1.); gl_Position.xy+=uOff*gl_Position.w; gl_PointSize=uSize*(.7+.7*vD); }`
const dots = `in float vD; out vec4 col; void main(){ float d=length(gl_PointCoord-.5); if(d>.5) discard; col=vec4(.961,.518,.196,smoothstep(.5,.42,d)*(.5+.5*vD)); }`
const thread = `in float vD; out vec4 col; void main(){ col=vec4(mix(vec3(.45,.66,.52),vec3(.106,.263,.173),vD),.3+.7*vD); }`

let ready // the six shapes are worked out once and kept
function prepare() {
  if (ready) return ready
  const raw = [cone(), cloth(), tee(), button(), truck(), bag()]
  const N = Math.max(...raw.map((s) => s.p.length)), M = Math.max(...raw.map((s) => s.l.length))
  const fill = (list, n) => Float32Array.from(Array.from({ length: n }, (_, i) => list[Math.floor((i * list.length) / n)]).flat(2))
  return (ready = raw.map((s) => ({ p: fill(s.p, N), l: fill(s.l, M) })))
}

export default function Points({ shape, still }) {
  const host = useRef(), api = useRef(), now = useRef(shape)
  const [life, setLife] = useState(0)
  now.current = shape
  useEffect(() => {
    const el = host.current, view = open(el, 2)
    if (!view) return
    const { gl, canvas, ratio } = view, shapes = prepare()
    const make = (key, fragment) => {
      const prog = program(gl, vertex, fragment), vao = gl.createVertexArray(), from = shapes[now.current][key].slice(), to = from.slice()
      gl.bindVertexArray(vao)
      const opt = { usage: gl.DYNAMIC_DRAW }
      return { key, prog, vao, from, to, n: from.length / 3, a: attribute(gl, prog, 'position', from, 3, opt), b: attribute(gl, prog, 'to', to, 3, opt) }
    }
    const lines = make('l', thread), points = make('p', dots)
    gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    let cur = now.current, mix = 1, t = 0, last = 0, raf = 0, px = 0, py = 0, rx = 0.12, ry = still ? 0.3 : 0, z = 6.9, off = 0, dot = 5, lens = null
    const eased = () => (mix < 0.5 ? 4 * mix ** 3 : 1 - (-2 * mix + 2) ** 3 / 2)
    const draw = () => {
      if (!lens) return
      if (!still) { ry += (Math.sin(t * 0.35) * 0.42 + px * 0.25 - ry) * 0.06; rx += (0.12 + py * 0.12 - rx) * 0.06 }
      gl.clear(gl.COLOR_BUFFER_BIT)
      const r = turn(rx, ry), e = eased()
      for (const o of [lines, points]) {
        const { u } = o.prog
        gl.useProgram(o.prog.p); gl.bindVertexArray(o.vao)
        gl.uniformMatrix4fv(u('uView'), false, lens); gl.uniformMatrix3fv(u('uTurn'), false, r)
        gl.uniform1f(u('uMix'), e); gl.uniform1f(u('uZ'), z); gl.uniform1f(u('uSize'), dot); gl.uniform1f(u('uOff'), 0)
        if (o === points) gl.drawArrays(gl.POINTS, 0, o.n)
        else { gl.drawArrays(gl.LINES, 0, o.n); gl.uniform1f(u('uOff'), off); gl.drawArrays(gl.LINES, 0, o.n) }
      }
    }
    const loop = (at) => { raf = requestAnimationFrame(loop); const dt = Math.min(0.05, (at - last) / 1000); last = at; t += dt; mix = Math.min(1, mix + dt / 0.7); draw() }
    const size = () => {
      const w = el.clientWidth, h = el.clientHeight
      if (!w || !h) return
      canvas.width = Math.round(w * ratio); canvas.height = Math.round(h * ratio); gl.viewport(0, 0, canvas.width, canvas.height)
      z = 6.9 * Math.max(1, (1.1 * h) / w); off = 1.3 / h; dot = Math.max(5, h / 62) * ratio; lens = perspective(32, w / h, 0.1, 50); draw()
    }
    const ro = new ResizeObserver(size); ro.observe(el)
    // The loop stops completely while the drawing is off screen.
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting && !still) { last = performance.now(); raf = requestAnimationFrame(loop) } }); io.observe(el)
    const move = (e) => { px = e.clientX / innerWidth - 0.5; py = e.clientY / innerHeight - 0.5 }
    if (!still) addEventListener('pointermove', move, { passive: true })
    api.current = (k) => {
      if (k === cur) return
      const m = eased()
      for (const o of [lines, points]) {
        for (let i = 0; i < o.from.length; i++) o.from[i] += (o.to[i] - o.from[i]) * m
        o.to.set(shapes[k][o.key])
        gl.bindBuffer(gl.ARRAY_BUFFER, o.a); gl.bufferSubData(gl.ARRAY_BUFFER, 0, o.from); gl.bindBuffer(gl.ARRAY_BUFFER, o.b); gl.bufferSubData(gl.ARRAY_BUFFER, 0, o.to)
      }
      cur = k; mix = still ? 1 : 0; if (still) draw()
    }
    const lost = (e) => { e.preventDefault(); cancelAnimationFrame(raf) }, back = () => setLife((n) => n + 1)
    canvas.addEventListener('webglcontextlost', lost); canvas.addEventListener('webglcontextrestored', back)
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', move); api.current = null
      canvas.removeEventListener('webglcontextlost', lost); canvas.removeEventListener('webglcontextrestored', back)
      gl.getExtension('WEBGL_lose_context')?.loseContext(); canvas.remove()
    }
  }, [still, life])
  useEffect(() => { api.current?.(shape) }, [shape])
  return <div className="points" ref={host} aria-hidden="true" />
}
