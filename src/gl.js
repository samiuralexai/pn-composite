/* The few WebGL pieces the two 3D drawings need, in place of a full 3D library. */
export function open(host, maxRatio) {
  const canvas = document.createElement('canvas')
  const gl = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'high-performance' })
  if (!gl) return null
  canvas.style.cssText = 'display:block;position:absolute;inset:0;width:100%;height:100%'
  host.append(canvas)
  gl.clearColor(0, 0, 0, 0)
  return { gl, canvas, ratio: Math.min(devicePixelRatio || 1, maxRatio) }
}

export function program(gl, vertex, fragment) {
  const p = gl.createProgram()
  for (const [type, body] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, `#version 300 es\nprecision highp float;\n${body}`); gl.compileShader(s); gl.attachShader(p, s)
  }
  gl.linkProgram(p)
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p) || 'The drawing could not be prepared')
  const at = {}
  return { p, u: (name) => (name in at ? at[name] : (at[name] = gl.getUniformLocation(p, name))) }
}

export function attribute(gl, prog, name, data, size, { each = 0, usage = gl.STATIC_DRAW } = {}) {
  const buffer = gl.createBuffer(), i = gl.getAttribLocation(prog.p, name)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, data, usage)
  if (i >= 0) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 0, 0); gl.vertexAttribDivisor(i, each) }
  return buffer
}

/* Column-major perspective matrix; ox and oy shift the picture by a share of the view. */
export function perspective(fov, aspect, near, far, ox = 0, oy = 0) {
  const f = 1 / Math.tan((fov * Math.PI) / 360)
  return new Float32Array([f / aspect, 0, 0, 0, 0, f, 0, 0, 2 * ox, 2 * oy, (far + near) / (near - far), -1, 0, 0, (2 * far * near) / (near - far), 0])
}
/* Turn about x, then y, as a 3 x 3 matrix. */
export function turn(rx, ry) {
  const a = Math.cos(rx), b = Math.sin(rx), c = Math.cos(ry), d = Math.sin(ry)
  return new Float32Array([c, b * d, -a * d, 0, a, b, d, -b * c, a * c])
}
