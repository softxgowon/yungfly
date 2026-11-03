<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import * as THREE from 'three'

const container = ref(null)
const webglFailed = ref(false)

let renderer, scene, camera, animationId, resizeObserver
let planeGroup, ringGroup, orbitDot, stars
let hoverX = 0, hoverY = 0, isHovering = false
const reducedMotion = typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

const BODY_COLOR = 0xFFFFFF
const TRIM_COLOR = 0x2A2438   // тёмный контур / окна / акценты
const ACCENT_COLOR = 0x9A67E0 // небольшая акцентная полоса на хвосте, сдержанная

// добавляет позади меша слегка увеличенный клон, видимый только с обратной стороны граней — классический приём тонированного контура "inverted hull". дёшево и надёжно, без пост-обработки.
function addOutline(mesh, scale = 1.09) {
  const outline = new THREE.Mesh(
    mesh.geometry,
    new THREE.MeshBasicMaterial({ color: TRIM_COLOR, side: THREE.BackSide })
  )
  outline.position.copy(mesh.position)
  outline.rotation.copy(mesh.rotation)
  outline.scale.copy(mesh.scale).multiplyScalar(scale)
  return outline
}

function buildFuselage() {
  // профиль точек (радиус, положение по оси) — от носа (маленький радиус) к хвосту (маленький радиус), с секцией салона постоянного радиуса посередине, как на настоящем чертеже самолёта в трёх проекциях. lathe вращает этот профиль вокруг своей локальной оси Y, получая настоящую круглую сужающуюся трубу (а не угловатый конус).
  const profile = [
    [0.010, -1.55], [0.130, -1.42], [0.210, -1.26], [0.255, -1.08],
    [0.260, -0.85], [0.260, 0.85],
    [0.230, 1.05], [0.150, 1.28], [0.070, 1.44], [0.015, 1.55]
  ].map(([r, y]) => new THREE.Vector2(r, y))

  const geo = new THREE.LatheGeometry(profile, 28)
  const mat = new THREE.MeshStandardMaterial({ color: BODY_COLOR, roughness: 0.4, metalness: 0.08 })
  const mesh = new THREE.Mesh(geo, mat)
  // укладываем lathe (построенный вдоль локальной Y) набок, чтобы длинная ось шла горизонтально на экране — нос оказывается направлен в сторону +X.
  mesh.rotation.z = Math.PI / 2
  return mesh
}

function buildWindows() {
  const group = new THREE.Group()
  const mat = new THREE.MeshBasicMaterial({ color: TRIM_COLOR })
  const count = 9
  for (let i = 0; i < count; i++) {
    const x = -0.75 + (i / (count - 1)) * 1.5
    const win = new THREE.Mesh(new THREE.CircleGeometry(0.045, 16), mat)
    win.position.set(x, 0.06, 0.258)
    group.add(win)
  }
  return group
}

function buildWing(mirror = false) {
  // простая, намеренно плоская выметенная пластина чётко читается как крыло в ракурсе почти сбоку — без борьбы с ориентацией shape/extrude.
  const geo = new THREE.BoxGeometry(0.55, 0.025, 1.35)
  const mat = new THREE.MeshStandardMaterial({ color: BODY_COLOR, roughness: 0.45, metalness: 0.05 })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(0.05, -0.14, mirror ? -0.75 : 0.75)
  mesh.rotation.set(0.05, mirror ? 0.28 : -0.28, 0)
  return mesh
}

function buildTailStabilizer(mirror = false) {
  const geo = new THREE.BoxGeometry(0.28, 0.02, 0.5)
  const mat = new THREE.MeshStandardMaterial({ color: BODY_COLOR, roughness: 0.45, metalness: 0.05 })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(-1.32, 0.06, mirror ? -0.24 : 0.24)
  mesh.rotation.set(0, mirror ? 0.22 : -0.22, 0)
  return mesh
}

function buildFin() {
  const geo = new THREE.BoxGeometry(0.42, 0.42, 0.02)
  const mat = new THREE.MeshStandardMaterial({ color: BODY_COLOR, roughness: 0.45, metalness: 0.05 })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(-1.28, 0.22, 0)
  mesh.rotation.z = -0.32 // со стреловидностью назад
  return mesh
}

function buildAccentStripe() {
  const geo = new THREE.BoxGeometry(3.02, 0.05, 0.01)
  const mat = new THREE.MeshBasicMaterial({ color: ACCENT_COLOR })
  const mesh = new THREE.Mesh(geo, mat)
  mesh.position.set(0, -0.06, 0.259)
  return mesh
}

function buildPlane() {
  const group = new THREE.Group()

  const fuselage = buildFuselage()
  group.add(fuselage)
  group.add(addOutline(fuselage, 1.06))

  const wingL = buildWing(true)
  const wingR = buildWing(false)
  group.add(wingL, wingR)
  group.add(addOutline(wingL, 1.15), addOutline(wingR, 1.15))

  const stabL = buildTailStabilizer(true)
  const stabR = buildTailStabilizer(false)
  group.add(stabL, stabR)
  group.add(addOutline(stabL, 1.18), addOutline(stabR, 1.18))

  const fin = buildFin()
  group.add(fin)
  group.add(addOutline(fin, 1.12))

  group.add(buildWindows())
  group.add(buildAccentStripe())

  // ровная, в основном боковая поза — лёгкий поворот по рысканью для глубины, без крена.
  group.rotation.y = 0.1
  group.rotation.z = 0
  return group
}

function buildOrbitRing() {
  const group = new THREE.Group()

  const torusGeo = new THREE.TorusGeometry(2.5, 0.008, 8, 96)
  const torusMat = new THREE.MeshBasicMaterial({ color: 0x9A67E0, transparent: true, opacity: 0.3 })
  const torus = new THREE.Mesh(torusGeo, torusMat)
  torus.rotation.x = Math.PI / 2.4
  group.add(torus)

  const dotGeo = new THREE.SphereGeometry(0.06, 16, 16)
  const dotMat = new THREE.MeshStandardMaterial({ color: 0xFFFFFF, emissive: 0x9A67E0, emissiveIntensity: 0.6 })
  const dot = new THREE.Mesh(dotGeo, dotMat)
  dot.position.set(2.5, 0, 0)

  const pivot = new THREE.Object3D()
  pivot.rotation.x = Math.PI / 2.4
  pivot.add(dot)
  group.add(pivot)

  return { group, pivot, dot }
}

function buildStars() {
  const count = 220
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 12
    positions[i * 3 + 1] = (Math.random() - 0.5) * 8
    positions[i * 3 + 2] = -Math.random() * 8 - 1.5
  }
  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const mat = new THREE.PointsMaterial({
    color: 0xE6E6FA, size: 0.035, transparent: true, opacity: 0.6,
    sizeAttenuation: true, blending: THREE.AdditiveBlending, depthWrite: false
  })
  return new THREE.Points(geo, mat)
}

function init() {
  const el = container.value
  if (!el) return
  const width = el.clientWidth
  const height = el.clientHeight

  scene = new THREE.Scene()
  camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100)
  camera.position.set(0, 0.04, 6)
  camera.lookAt(0, 0, 0)

  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  } catch {
    webglFailed.value = true
    return
  }
  renderer.setClearColor(0x000000, 0)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.setSize(width, height)
  el.appendChild(renderer.domElement)

  scene.add(new THREE.AmbientLight(0xffffff, 1.0))
  const key = new THREE.DirectionalLight(0xffffff, 1.3)
  key.position.set(2, 3, 4)
  scene.add(key)
  const rim = new THREE.PointLight(0x9a67e0, 1.4, 14)
  rim.position.set(-3, 1.5, 2)
  scene.add(rim)
  const fill = new THREE.PointLight(0xffffff, 0.8, 14)
  fill.position.set(3, -1, 3)
  scene.add(fill)

  planeGroup = buildPlane()
  scene.add(planeGroup)

  const ring = buildOrbitRing()
  ringGroup = ring.group
  orbitDot = ring.pivot
  scene.add(ringGroup)

  stars = buildStars()
  scene.add(stars)

  const clock = new THREE.Clock()
  const baseYaw = planeGroup.rotation.y
  const MAX_YAW = 0.9    // насколько самолёт поворачивается влево/вправо к курсору
  const MAX_PITCH = 0.45 // насколько нос поднимается/опускается к курсору

  function renderFrame() {
    const t = clock.getElapsedTime()

    if (isHovering) {
      // задаём собственное вращение самолёта от положения курсора — это и есть ощущение "взял и крутишь", со сглаживанием, чтобы не дёргалось.
      const targetYaw = baseYaw + hoverX * MAX_YAW
      const targetPitch = -hoverY * MAX_PITCH
      planeGroup.rotation.y += (targetYaw - planeGroup.rotation.y) * 0.08
      planeGroup.rotation.x += (targetPitch - planeGroup.rotation.x) * 0.08
    } else if (!reducedMotion) {
      planeGroup.rotation.y += (baseYaw + Math.sin(t * 0.35) * 0.05 - planeGroup.rotation.y) * 0.04
      planeGroup.rotation.x += (0 - planeGroup.rotation.x) * 0.04
    }

    if (!reducedMotion) {
      planeGroup.position.y = Math.sin(t * 0.8) * 0.1
      ringGroup.rotation.z = t * 0.08
      orbitDot.rotation.y = t * 0.6
      stars.rotation.y = t * 0.02
    }

    renderer.render(scene, camera)
    animationId = requestAnimationFrame(renderFrame)
  }
  renderFrame()

  resizeObserver = new ResizeObserver(() => {
    if (!el.clientWidth || !el.clientHeight) return
    camera.aspect = el.clientWidth / el.clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(el.clientWidth, el.clientHeight)
  })
  resizeObserver.observe(el)
}

// положение курсора относительно самого 3D-контейнера (а не всей страницы), нормализованное в диапазон -1..1 — поэтому самолёт поворачивается вслед за курсором только пока тот действительно наведён на блок, и возвращается в исходную позу, как только курсор уходит.
function onPointerMove(e) {
  const rect = container.value?.getBoundingClientRect()
  if (!rect) return
  hoverX = ((e.clientX - rect.left) / rect.width) * 2 - 1
  hoverY = ((e.clientY - rect.top) / rect.height) * 2 - 1
}
function onPointerEnter() { isHovering = true }
function onPointerLeave() { isHovering = false }

onMounted(() => {
  init()
  const el = container.value
  el?.addEventListener('pointermove', onPointerMove)
  el?.addEventListener('pointerenter', onPointerEnter)
  el?.addEventListener('pointerleave', onPointerLeave)
})

onBeforeUnmount(() => {
  const el = container.value
  el?.removeEventListener('pointermove', onPointerMove)
  el?.removeEventListener('pointerenter', onPointerEnter)
  el?.removeEventListener('pointerleave', onPointerLeave)
  if (animationId) cancelAnimationFrame(animationId)
  resizeObserver?.disconnect()
  if (renderer) {
    renderer.dispose()
    renderer.domElement?.remove()
  }
  scene?.traverse((obj) => {
    obj.geometry?.dispose?.()
    if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose?.())
    else obj.material?.dispose?.()
  })
})
</script>

<template>
  <div ref="container" class="w-full h-full min-h-[280px] cursor-grab" aria-hidden="true">
    <div v-if="webglFailed" class="w-full h-full flex items-center justify-center opacity-40">
      <svg width="120" height="120" viewBox="0 0 64 64" fill="none">
        <path d="M18 44 L18 20 L46 44 L46 20" stroke="#000000" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      </svg>
    </div>
  </div>
</template>
