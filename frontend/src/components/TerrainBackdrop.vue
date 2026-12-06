<template>
  <div ref="hostEl" class="pointer-events-none absolute inset-0" aria-hidden="true">
    <div ref="stickyEl" class="sticky top-0 h-screen w-full"></div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import * as THREE from 'three'
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js'
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js'

const CORAL = new THREE.Color(0xff6b4a)
const SAND = new THREE.Color(0xffd8a8)
const DEEP = new THREE.Color(0x0b0605)
const LIGHT_CORAL = new THREE.Color(0xd94828)
const LIGHT_SAND = new THREE.Color(0xa3331a)
const LIGHT_DEEP = new THREE.Color(0xd9c6b8)

// Ashima 3D simplex noise, condensed.
const SNOISE = /* glsl */ `
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+1.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.0-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;vec4 s1=floor(b1)*2.0+1.0;vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);m=m*m;
  return 42.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}`

const SKY_VERTEX = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

const SKY_FRAGMENT = /* glsl */ `
uniform float uTime;
uniform vec3 uCoral;
varying vec2 vUv;
float hash21(vec2 p) {
  p = fract(p * vec2(234.34, 435.345));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
void main() {
  vec3 col = mix(vec3(0.05, 0.024, 0.02), vec3(0.008, 0.004, 0.004), vUv.y);
  col += uCoral * exp(-abs(vUv.y - 0.3) * 6.0) * 0.10;
  vec2 cell = floor(vUv * vec2(240.0, 110.0));
  vec2 f = fract(vUv * vec2(240.0, 110.0)) - 0.5;
  float star = smoothstep(0.42, 0.08, length(f)) * step(0.996, hash21(cell)) * smoothstep(0.35, 0.6, vUv.y);
  float tw = 0.5 + 0.5 * sin(uTime * (1.0 + hash21(cell + 7.0) * 2.0) + hash21(cell + 3.0) * 6.28);
  col += vec3(1.0, 0.93, 0.85) * star * tw * 0.5;
  gl_FragColor = vec4(col, 1.0);
}`

const SKY_FRAGMENT_LIGHT = /* glsl */ `
uniform vec3 uCoral;
varying vec2 vUv;
void main() {
  vec3 col = mix(vec3(0.937, 0.882, 0.835), vec3(0.984, 0.969, 0.957), vUv.y);
  col += uCoral * exp(-abs(vUv.y - 0.28) * 5.0) * 0.05;
  gl_FragColor = vec4(col, 1.0);
}`

const TERRAIN_VERTEX = /* glsl */ `
uniform vec2 uOffset;
varying float vH;
varying float vDist;
${SNOISE}
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vec2 sp = (wp.xz + uOffset) * 0.09;
  float n1 = snoise(vec3(sp, 0.0));
  float n2 = snoise(vec3(sp * 2.7 + 7.0, 0.0));
  float h = n1 * 2.8 + (1.0 - abs(n2)) * 1.5;
  h = max(h + 0.9, 0.0);
  wp.y += h;
  vH = h;
  vDist = length(wp.xz - vec2(0.0, 10.0));
  gl_Position = projectionMatrix * viewMatrix * wp;
}`

const TERRAIN_FRAGMENT = /* glsl */ `
uniform vec3 uCoral;
uniform vec3 uSand;
uniform vec3 uDeep;
varying float vH;
varying float vDist;
void main() {
  vec3 col = mix(uDeep * 1.4, uCoral, clamp(vH / 3.0, 0.0, 1.0));
  col = mix(col, uSand, smoothstep(2.6, 4.4, vH));
  float fog = exp(-vDist * 0.02);
  gl_FragColor = vec4(col * (0.25 + fog * 0.75), fog * 0.9);
}`

const TERRAIN_FRAGMENT_LIGHT = /* glsl */ `
uniform vec3 uCoral;
uniform vec3 uSand;
uniform vec3 uDeep;
varying float vH;
varying float vDist;
void main() {
  vec3 bg = vec3(0.984, 0.969, 0.957);
  vec3 col = mix(uDeep, uCoral, clamp(vH / 3.0, 0.0, 1.0));
  col = mix(col, uSand, smoothstep(2.6, 4.4, vH));
  float fog = exp(-vDist * 0.02);
  col = mix(bg, col, 0.25 + fog * 0.75);
  gl_FragColor = vec4(col, 0.15 + fog * 0.8);
}`

function mount(host: HTMLElement, light: boolean): (() => void) | null {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')

  let renderer: THREE.WebGLRenderer
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: true,
      powerPreference: 'low-power'
    })
  } catch {
    return null
  }

  const mobile = matchMedia('(max-width: 700px)').matches
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
  renderer.setClearColor(0x000000, 0)
  renderer.toneMapping = light ? THREE.NoToneMapping : THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.0
  host.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 400)
  camera.position.set(0, 1.4, 10)

  const skyUniforms = {
    uTime: { value: 0 },
    uCoral: { value: CORAL }
  }
  const sky = new THREE.Mesh(
    new THREE.PlaneGeometry(320, 160),
    new THREE.ShaderMaterial({
      vertexShader: SKY_VERTEX,
      fragmentShader: light ? SKY_FRAGMENT_LIGHT : SKY_FRAGMENT,
      uniforms: skyUniforms,
      depthWrite: false,
      depthTest: false
    })
  )
  sky.position.set(0, 12, -95)
  sky.renderOrder = -10
  scene.add(sky)

  const seg = mobile ? 70 : 130
  const terrainUniforms = {
    uOffset: { value: new THREE.Vector2(0, 0) },
    uCoral: { value: light ? LIGHT_CORAL : CORAL },
    uSand: { value: light ? LIGHT_SAND : SAND },
    uDeep: { value: light ? LIGHT_DEEP : DEEP }
  }
  const terrain = new THREE.Mesh(
    new THREE.PlaneGeometry(120, 160, seg, seg),
    new THREE.ShaderMaterial({
      vertexShader: TERRAIN_VERTEX,
      fragmentShader: light ? TERRAIN_FRAGMENT_LIGHT : TERRAIN_FRAGMENT,
      uniforms: terrainUniforms,
      wireframe: true,
      transparent: true,
      depthWrite: false,
      blending: light ? THREE.NormalBlending : THREE.AdditiveBlending
    })
  )
  terrain.rotation.x = -Math.PI / 2
  terrain.position.set(0, -2.4, -60)
  scene.add(terrain)

  let softwareGL = false
  try {
    const gl = renderer.getContext()
    const info = gl.getExtension('WEBGL_debug_renderer_info')
    const rname = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : ''
    softwareGL = /swiftshader|llvmpipe|software/i.test(rname)
  } catch {
    softwareGL = false
  }
  const useBloom = !light && !mobile && !reduced.matches && !softwareGL
  let composer: EffectComposer | null = null
  if (useBloom) {
    composer = new EffectComposer(renderer)
    composer.addPass(new RenderPass(scene, camera))
    composer.addPass(new UnrealBloomPass(new THREE.Vector2(innerWidth / 2, innerHeight / 2), 0.55, 0.5, 0.32))
    composer.addPass(new OutputPass())
  }

  let pointerX = 0
  let pointerY = 0
  let progress = 0
  let paused = reduced.matches
  let frame = 0
  let previous = 0
  let elapsed = 0
  let dirty = true
  let lost = false

  const draw = () => {
    if (lost) return
    if (composer) composer.render()
    else renderer.render(scene, camera)
    dirty = false
  }

  const applyFrame = () => {
    const p = progress
    camera.position.z = 10 - p * 2.2
    camera.position.y = 1.4 - p * 1.0
    camera.position.x = pointerX * 1.6
    camera.lookAt(pointerX * 2.2, -0.5 - pointerY * 0.5 - p * 0.8, -30)
    terrain.position.x = -pointerX * 0.8
  }

  const resize = () => {
    renderer.setSize(innerWidth, innerHeight, false)
    composer?.setSize(innerWidth, innerHeight)
    camera.aspect = innerWidth / innerHeight
    camera.updateProjectionMatrix()
    dirty = true
    draw()
  }
  addEventListener('resize', resize)

  const onPointerMove = (e: PointerEvent) => {
    if (reduced.matches) return
    pointerX = e.clientX / innerWidth - 0.5
    pointerY = e.clientY / innerHeight - 0.5
    if (paused) {
      applyFrame()
      draw()
    }
  }
  addEventListener('pointermove', onPointerMove, { passive: true })

  // Scroll: the flight speeds up and the camera dives toward the ridgelines.
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight
    const next = max > 0 ? THREE.MathUtils.smoothstep(scrollY / max, 0, 0.55) : 0
    if (Math.abs(next - progress) > 0.001) {
      progress = next
      dirty = true
      if (paused) {
        applyFrame()
        draw()
      }
    }
  }
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  const onReducedChange = (e: MediaQueryListEvent) => {
    paused = e.matches
    if (paused) pointerX = pointerY = 0
    dirty = true
    draw()
  }
  reduced.addEventListener('change', onReducedChange)

  const onVisibility = () => {
    previous = 0
    dirty = true
  }
  document.addEventListener('visibilitychange', onVisibility)

  const tick = (now: number) => {
    if (lost) return
    frame = requestAnimationFrame(tick)
    if (document.hidden || now - previous < 33) return
    previous = now
    if (!paused) {
      elapsed += 0.016
      skyUniforms.uTime.value = elapsed
      terrainUniforms.uOffset.value.y = elapsed * (1.6 + progress * 2.6)
      dirty = true
    }
    if (!dirty) return
    applyFrame()
    draw()
  }

  renderer.domElement.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    lost = true
    cancelAnimationFrame(frame)
  })

  resize()
  applyFrame()
  draw()
  requestAnimationFrame(tick)

  return () => {
    lost = true
    cancelAnimationFrame(frame)
    removeEventListener('resize', resize)
    removeEventListener('pointermove', onPointerMove)
    removeEventListener('scroll', onScroll)
    document.removeEventListener('visibilitychange', onVisibility)
    reduced.removeEventListener('change', onReducedChange)
    renderer.dispose()
    renderer.domElement.remove()
  }
}

const hostEl = ref<HTMLElement | null>(null)
const stickyEl = ref<HTMLElement | null>(null)
let dispose: (() => void) | null = null
let themeObserver: MutationObserver | null = null
let light = !document.documentElement.classList.contains('dark')

onMounted(() => {
  if (stickyEl.value) dispose = mount(stickyEl.value, light)
  themeObserver = new MutationObserver(() => {
    const next = !document.documentElement.classList.contains('dark')
    if (next !== light) {
      light = next
      dispose?.()
      dispose = stickyEl.value ? mount(stickyEl.value, light) : null
    }
  })
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  })
})

onBeforeUnmount(() => {
  themeObserver?.disconnect()
  themeObserver = null
  dispose?.()
  dispose = null
})
</script>
