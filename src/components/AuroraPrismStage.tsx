import { useEffect, useRef, useState } from 'react'
import type { LabAtmosphere } from '../content'

interface AuroraPrismStageProps {
  atmosphere: LabAtmosphere
  running: boolean
  pointer: { x: number; y: number }
}

const VERT_SRC = `#version 300 es
in vec2 aPos;
out vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`

const FRAG_SRC = `#version 300 es
precision highp float;

in vec2 vUv;
out vec4 outColor;

uniform float uTime;
uniform vec2 uRes;
uniform vec2 uMouse;
uniform vec3 uColBase;
uniform vec3 uColA;
uniform vec3 uColB;
uniform vec3 uColC;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

// ACES Filmic tone mapping keeps highlights pearlescent and prevents harsh white clipping
vec3 aces(vec3 x) {
  return clamp((x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14), 0.0, 1.0);
}

// Crisp, sculpted dark-luxury silk wave ribbons (inspired by Apple Pro display wallpapers)
vec3 silkWaves(vec2 p, float t) {
  vec3 col = uColBase;

  // Subtle ambient diagonal depth gradient
  float diagGrad = smoothstep(-0.9, 0.9, p.x * 0.65 - p.y * 0.55);
  col += mix(uColC, uColA, diagGrad) * 0.075;

  // Rotate space gently for sweeping diagonal flow
  float cs = 0.89, sn = -0.45;
  vec2 rp = mat2(cs, -sn, sn, cs) * p;

  // 5 layered sculpted silk ribbons with sharp illuminated edges and deep velvety valleys
  for (int i = 0; i < 5; i++) {
    float fi = float(i);
    float phase = fi * 1.18 + t * (0.24 + fi * 0.035);
    float wave =
      sin(rp.x * (2.05 + fi * 0.32) + phase) * (0.16 - fi * 0.012) +
      cos(rp.x * (3.6 - fi * 0.25) - phase * 0.72) * 0.055;
    float offset = (fi - 2.0) * 0.115;
    float d = rp.y - (wave + offset);

    // Sculpted asymmetric silk sheet: crisp luminous upper rim fading into dark translucent fold
    float rim = exp(-abs(d) * 52.0);
    float sheen = exp(-abs(d) * 16.0) * smoothstep(-0.02, 0.12, -d + 0.04);
    float veil = exp(-pow((d + 0.08) * 6.8, 2.0)) * smoothstep(0.06, -0.05, d);

    // Rich color blend along each ribbon's length
    float tintMix = clamp(0.5 + 0.45 * sin(rp.x * 1.65 + fi * 0.85 - t * 0.2), 0.0, 1.0);
    vec3 ribbonCol = mix(uColA, uColB, tintMix);
    if (i == 0 || i == 4) ribbonCol = mix(ribbonCol, uColC, 0.48);

    float fadeEnds = smoothstep(1.08, 0.22, abs(rp.x));
    col += ribbonCol * veil * (0.22 + 0.04 * fi) * fadeEnds;
    col += mix(ribbonCol, vec3(0.95, 0.97, 1.0), 0.35) * sheen * 0.24 * fadeEnds;
    col += mix(vec3(1.0), ribbonCol, 0.32) * rim * (0.42 + 0.06 * sin(rp.x * 3.0 + t)) * fadeEnds;
  }

  return col;
}

void main() {
  vec2 uv = vUv;
  float aspect = uRes.x / max(1.0, uRes.y);
  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  vec2 mouseOffset = (uMouse - 0.5) * vec2(aspect, 1.0);

  vec2 fieldP = p - mouseOffset * 0.11;
  float t = uTime;

  // 1. Deep dark silk aurora field
  vec3 col = silkWaves(fieldP, t);

  // 2. Delicate crisp celestial orbital filament rings framing the centerpiece
  // Keep medallion & orbital center rock-steady so center typography never wobbles on hover;
  // pointer gently modulates the flowing background silk waves only.
  vec2 lp = p;
  float dist = length(lp);
  float angle = atan(lp.y, lp.x);

  // Tilted precision ellipse
  vec2 ep = mat2(0.92, -0.39, 0.39, 0.92) * lp;
  float ellDist = abs(length(ep * vec2(1.0, 2.55)) - 0.485);
  float ellLine = exp(-ellDist * 230.0) * 0.55;
  float ellGlow = exp(-ellDist * 28.0) * 0.14;
  vec3 ellTint = mix(uColA, uColB, 0.5 + 0.5 * ep.x * 1.8);
  col += ellTint * (ellLine + ellGlow);

  // Moving diamond light bead gliding along the precision ellipse
  float beadAng = t * 0.45 + 0.6;
  vec2 beadLocal = vec2(cos(beadAng) * 0.485, sin(beadAng) * (0.485 / 2.55));
  vec2 beadPos = mat2(0.92, 0.39, -0.39, 0.92) * beadLocal;
  float beadD = length(lp - beadPos);
  col += mix(vec3(1.0), uColB, 0.4) * (exp(-beadD * 95.0) * 1.1 + exp(-beadD * 18.0) * 0.25);

  // 3. Center Dark Smoked Obsidian Optical Glass Medallion (crisp contrast behind ZL mark)
  float lensR = 0.255;
  if (dist < lensR) {
    float nd = dist / lensR;
    vec2 dir = dist > 0.0001 ? lp / dist : vec2(0.0);
    // Subtle physical glass edge refraction (strongest near rim, calm dark center)
    float bend = pow(nd, 2.2) * 0.14;
    vec3 refrR = silkWaves(fieldP - dir * bend * 1.15, t);
    vec3 refrG = silkWaves(fieldP - dir * bend * 1.00, t);
    vec3 refrB = silkWaves(fieldP - dir * bend * 0.85, t);
    vec3 refracted = vec3(refrR.r, refrG.g, refrB.b);

    // Smoked obsidian tint keeps the interior deep, rich, and crystal-clear for the ZL monogram
    vec3 smokedGlass = mix(uColBase * 0.85, refracted * 0.52, 0.65);

    // Crisp Fresnel specular edge reflection (upper-left studio key light + lower-right warm bounce)
    float fresnel = pow(nd, 5.2);
    float keyLight = pow(max(0.0, dot(dir, normalize(vec2(-0.62, 0.78)))), 4.0) * smoothstep(0.62, 0.99, nd);
    float bounceLight = pow(max(0.0, dot(dir, normalize(vec2(0.68, -0.72)))), 4.0) * smoothstep(0.68, 0.99, nd);

    col = smokedGlass;
    col += mix(uColA, uColB, 0.5 + 0.5 * dir.x) * fresnel * 0.42;
    col += vec3(0.95, 0.98, 1.0) * keyLight * 0.55;
    col += uColB * bounceLight * 0.34;
  }

  // Razor-sharp machined bevel edge on the smoked glass medallion + subtle outer arc
  float bevel = exp(-pow((dist - lensR) / 0.0036, 2.0));
  float bevelGlow = exp(-pow((dist - lensR) / 0.022, 2.0)) * 0.22;
  float outerArc = exp(-pow((dist - (lensR + 0.082)) / 0.0018, 2.0)) * 0.32 * smoothstep(-0.15, 0.85, cos(angle - t * 0.22 - 0.9));
  vec3 rimColor = mix(uColA, uColB, 0.5 + 0.5 * cos(angle + 0.65));

  col += mix(vec3(1.0), rimColor, 0.45) * bevel * 0.72;
  col += rimColor * bevelGlow;
  col += rimColor * outerArc;

  // 4. Fine studio vignette grounding all 4 corners into #060914 obsidian
  float vig = 1.0 - smoothstep(0.26, 0.94, length(p * vec2(0.86, 1.08)));
  col *= 0.48 + 0.58 * vig;

  // 5. Filmic tone mapping + subtle anti-banding dither
  col = aces(col * 1.08);
  col += (hash(gl_FragCoord.xy) - 0.5) * (1.2 / 255.0);

  outColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}`

const THEME_UNIFORMS: Record<
  LabAtmosphere,
  {
    base: [number, number, number]
    a: [number, number, number]
    b: [number, number, number]
    c: [number, number, number]
  }
> = {
  obsidian: {
    base: [0.02, 0.032, 0.075],
    a: [0.22, 0.64, 1.0],
    b: [0.95, 0.72, 0.44],
    c: [0.34, 0.38, 0.88],
  },
  glacier: {
    base: [0.015, 0.04, 0.092],
    a: [0.16, 0.82, 0.98],
    b: [0.58, 0.9, 1.0],
    c: [0.16, 0.44, 0.9],
  },
  rose: {
    base: [0.045, 0.024, 0.062],
    a: [0.96, 0.64, 0.48],
    b: [0.9, 0.46, 0.68],
    c: [0.52, 0.3, 0.74],
  },
}

function compile(gl: WebGL2RenderingContext, type: number, src: string) {
  const shader = gl.createShader(type)
  if (!shader) return null
  gl.shaderSource(shader, src)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader)
    return null
  }
  return shader
}

/**
 * Pure WebGL2 GLSL sculpted dark-luxury liquid silk ribbons & smoked obsidian glass medallion.
 * Crisp ACES Filmic highlights, zero harsh blowout, live atmosphere transitions.
 */
export function AuroraPrismStage({ atmosphere, running, pointer }: AuroraPrismStageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [fallback, setFallback] = useState(false)
  const runningRef = useRef(running)
  const pointerRef = useRef(pointer)
  const atmosphereRef = useRef<LabAtmosphere>(atmosphere)
  const renderNowRef = useRef<(() => void) | null>(null)

  runningRef.current = running
  pointerRef.current = pointer
  atmosphereRef.current = atmosphere

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' })
    if (!gl) {
      setFallback(true)
      return
    }

    const vs = compile(gl, gl.VERTEX_SHADER, VERT_SRC)
    const fs = compile(gl, gl.FRAGMENT_SHADER, FRAG_SRC)
    if (!vs || !fs) {
      setFallback(true)
      return
    }

    const prog = gl.createProgram()
    if (!prog) {
      setFallback(true)
      return
    }
    gl.attachShader(prog, vs)
    gl.attachShader(prog, fs)
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      setFallback(true)
      return
    }

    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const posLoc = gl.getAttribLocation(prog, 'aPos')
    gl.enableVertexAttribArray(posLoc)
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0)

    const locTime = gl.getUniformLocation(prog, 'uTime')
    const locRes = gl.getUniformLocation(prog, 'uRes')
    const locMouse = gl.getUniformLocation(prog, 'uMouse')
    const locBase = gl.getUniformLocation(prog, 'uColBase')
    const locA = gl.getUniformLocation(prog, 'uColA')
    const locB = gl.getUniformLocation(prog, 'uColB')
    const locC = gl.getUniformLocation(prog, 'uColC')

    let rafId = 0
    let time = 2.6
    let lastStamp = performance.now()
    const smoothMouse = { x: 0.5, y: 0.5 }
    const curBase = [...THEME_UNIFORMS[atmosphereRef.current].base]
    const curA = [...THEME_UNIFORMS[atmosphereRef.current].a]
    const curB = [...THEME_UNIFORMS[atmosphereRef.current].b]
    const curC = [...THEME_UNIFORMS[atmosphereRef.current].c]

    const lerp3 = (cur: number[], target: [number, number, number], k: number) => {
      for (let i = 0; i < 3; i++) cur[i] += (target[i] - cur[i]) * k
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = Math.max(1, Math.floor(rect.width * dpr))
      const h = Math.max(1, Math.floor(rect.height * dpr))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
      }
      gl.viewport(0, 0, w, h)
      render(0)
    }

    const render = (delta: number) => {
      const target = THEME_UNIFORMS[atmosphereRef.current]
      const k = delta > 0 ? Math.min(1, delta * 4.5) : 1
      lerp3(curBase, target.base, k)
      lerp3(curA, target.a, k)
      lerp3(curB, target.b, k)
      lerp3(curC, target.c, k)

      smoothMouse.x += (pointerRef.current.x - smoothMouse.x) * (delta > 0 ? Math.min(1, delta * 5.5) : 1)
      smoothMouse.y += (pointerRef.current.y - smoothMouse.y) * (delta > 0 ? Math.min(1, delta * 5.5) : 1)

      gl.useProgram(prog)
      gl.uniform1f(locTime, time)
      gl.uniform2f(locRes, canvas.width, canvas.height)
      gl.uniform2f(locMouse, smoothMouse.x, 1.0 - smoothMouse.y)
      gl.uniform3fv(locBase, curBase)
      gl.uniform3fv(locA, curA)
      gl.uniform3fv(locB, curB)
      gl.uniform3fv(locC, curC)
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    }

    const tick = (now: number) => {
      const delta = Math.min((now - lastStamp) / 1000, 0.08)
      lastStamp = now
      if (runningRef.current) {
        time += delta
        render(delta)
        rafId = requestAnimationFrame(tick)
      }
    }

    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    renderNowRef.current = () => render(0)
    resize()

    if (runningRef.current) {
      lastStamp = performance.now()
      rafId = requestAnimationFrame(tick)
    }

    const onLost = (event: Event) => {
      event.preventDefault()
      setFallback(true)
    }
    canvas.addEventListener('webglcontextlost', onLost)

    return () => {
      renderNowRef.current = null
      cancelAnimationFrame(rafId)
      observer.disconnect()
      canvas.removeEventListener('webglcontextlost', onLost)
      gl.deleteBuffer(buf)
      gl.deleteProgram(prog)
      gl.deleteShader(vs)
      gl.deleteShader(fs)
    }
  }, [running])

  useEffect(() => {
    if (!running && !fallback) {
      renderNowRef.current?.()
    }
  }, [atmosphere, running, fallback])

  if (fallback) {
    return <div className="aurora-fallback" aria-hidden="true" />
  }

  return <canvas ref={canvasRef} className="aurora-shader-canvas" aria-hidden="true" />
}
