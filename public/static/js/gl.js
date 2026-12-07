/* Zain Studio - Three.js scenes (lazy, desktop only; CSS orb is the mobile / no-WebGL fallback) */
const ZS = window.ZS
const COLORS = ['#8b5cff', '#4f8bff', '#22d3ee', '#ff4d6d', '#ffb02e', '#2ee6a6']

async function boot() {
  if (!ZS || ZS.reduce || ZS.isMobile) return
  const canvasOK = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')) } catch (e) { return false } })()
  if (!canvasOK) return
  const heroEl = document.getElementById('hero')
  const morphEl = document.getElementById('morph')
  if (!heroEl) return

  const THREE = await import('three')
  const { RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js')
  const { RoundedBoxGeometry } = await import('three/addons/geometries/RoundedBoxGeometry.js')

  const dpr = Math.min(window.devicePixelRatio || 1, 1.75)
  const mouse = { x: 0, y: 0, sx: 0, sy: 0 }
  window.addEventListener('pointermove', (e) => { mouse.x = (e.clientX / innerWidth) * 2 - 1; mouse.y = -((e.clientY / innerHeight) * 2 - 1) }, { passive: true })

  function makeRenderer(canvas) {
    const r = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' })
    r.setPixelRatio(dpr)
    r.toneMapping = THREE.ACESFilmicToneMapping
    r.toneMappingExposure = 1.05
    return r
  }
  const envCache = new WeakMap()
  function envFor(renderer) {
    const pm = new THREE.PMREMGenerator(renderer)
    const tex = pm.fromScene(new RoomEnvironment(), 0.04).texture
    pm.dispose(); return tex
  }
  function sizeOf(canvas) { const r = canvas.getBoundingClientRect(); return [Math.max(2, r.width), Math.max(2, r.height)] }

  function particles(count, spread, size, color) {
    const g = new THREE.BufferGeometry()
    const pos = new Float32Array(count * 3), seed = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      const r = spread * (0.45 + Math.random() * 0.9), th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1)
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th) * 1.4
      pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.9
      pos[i * 3 + 2] = r * Math.cos(ph)
      seed[i] = Math.random() * 100
    }
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    g.setAttribute('seed', new THREE.BufferAttribute(seed, 1))
    const tex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.4, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c) })()
    const m = new THREE.PointsMaterial({ size, map: tex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, color: new THREE.Color(color), opacity: 0.9, sizeAttenuation: true })
    return new THREE.Points(g, m)
  }

  function glassMat(color) {
    return new THREE.MeshPhysicalMaterial({ color: new THREE.Color(color), metalness: 0.0, roughness: 0.06, transmission: 1, thickness: 1.4, ior: 1.45, iridescence: 1, iridescenceIOR: 1.3, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.6, attenuationColor: new THREE.Color(color), attenuationDistance: 1.6, specularIntensity: 1 })
  }

  /* ================= HERO ================= */
  const heroCanvas = document.createElement('canvas'); heroCanvas.id = 'glHero'; heroCanvas.setAttribute('aria-hidden', 'true')
  heroEl.querySelector('.hero-bg').appendChild(heroCanvas)
  const hr = makeRenderer(heroCanvas)
  const hScene = new THREE.Scene()
  hScene.environment = envFor(hr)
  const hCam = new THREE.PerspectiveCamera(38, 1, 0.1, 100); hCam.position.set(0, 0, 8.2)
  const hGroup = new THREE.Group(); hScene.add(hGroup)
  const orb = new THREE.Mesh(new THREE.IcosahedronGeometry(1.7, 24), glassMat('#8b6dff'))
  hGroup.add(orb)
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.62, 3), new THREE.MeshStandardMaterial({ color: '#b9a7ff', emissive: '#6d4aff', emissiveIntensity: 2.2, roughness: 0.3, flatShading: true }))
  hGroup.add(core)
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.55, 0.012, 8, 220), new THREE.MeshBasicMaterial({ color: '#a994ff', transparent: true, opacity: 0.55 }))
  ring.rotation.x = Math.PI / 2.3; hGroup.add(ring)
  const ring2 = ring.clone(); ring2.scale.setScalar(1.22); ring2.rotation.set(Math.PI / 1.8, 0.5, 0); ring2.material = ring.material.clone(); ring2.material.opacity = 0.25; hGroup.add(ring2)
  const hLight = new THREE.PointLight('#8b6dff', 40, 20); hLight.position.set(3, 2, 4); hScene.add(hLight)
  const hLight2 = new THREE.PointLight('#22d3ee', 22, 20); hLight2.position.set(-4, -2, 3); hScene.add(hLight2)
  const hP = particles(900, 4.6, 0.055, '#c4b5ff'); hScene.add(hP)
  const hp0 = hP.geometry.attributes.position.array.slice()

  function hResize() {
    const [w, h] = sizeOf(heroCanvas); hr.setSize(w, h, false); hCam.aspect = w / h
    // orb sits right of centre on wide screens
    hGroup.position.x = w > 1000 ? 3.5 : w > 700 ? 2.2 : 0
    hGroup.position.y = w > 700 ? 0 : 1.2
    hGroup.scale.setScalar(w > 1000 ? 0.92 : 0.75)
    hCam.updateProjectionMatrix()
  }
  hResize()
  let heroVisible = true
  new IntersectionObserver((en) => { heroVisible = en[0].isIntersecting }, { threshold: 0 }).observe(heroEl)
  heroEl.classList.add('gl-on')
  requestAnimationFrame(() => heroCanvas.classList.add('on'))

  /* ================= MORPH ================= */
  let mr, mScene, mCam, mMesh, mCanvas, mParts, mLight, mResize
  const geos = [
    () => new THREE.IcosahedronGeometry(1.7, 16),
    () => new RoundedBoxGeometry(2.3, 2.3, 2.3, 8, 0.38),
    () => new RoundedBoxGeometry(1.5, 2.9, 0.7, 8, 0.3),
    () => new THREE.TorusGeometry(1.45, 0.55, 64, 160),
    () => new THREE.OctahedronGeometry(2, 2),
    () => new THREE.TorusKnotGeometry(1.2, 0.42, 220, 36)
  ]
  const camPos = [[0, 0, 8], [2.2, 1.4, 7.4], [-2, 0.4, 7.2], [0, 2.4, 7.6], [-2.4, -1, 7.6], [1.6, -1.8, 7.2]]
  if (morphEl) {
    const stage = morphEl.querySelector('.morph-stage')
    mCanvas = document.createElement('canvas'); mCanvas.id = 'glMorph'; mCanvas.setAttribute('aria-hidden', 'true'); stage.appendChild(mCanvas)
    mr = makeRenderer(mCanvas)
    mScene = new THREE.Scene(); mScene.environment = envFor(mr)
    mCam = new THREE.PerspectiveCamera(38, 1, 0.1, 100); mCam.position.set(0, 0, 8)
    mMesh = new THREE.Mesh(geos[0](), glassMat(COLORS[0])); mScene.add(mMesh)
    mLight = new THREE.PointLight(COLORS[0], 45, 20); mLight.position.set(3, 2, 4); mScene.add(mLight)
    const l2 = new THREE.PointLight('#ffffff', 14, 20); l2.position.set(-4, 3, 3); mScene.add(l2)
    mParts = particles(500, 4.2, 0.05, COLORS[0]); mScene.add(mParts)
    mResize = () => { const [w, h] = sizeOf(mCanvas); mr.setSize(w, h, false); mCam.aspect = w / h; mCam.updateProjectionMatrix() }
    mResize()
    mCanvas.classList.add('on'); morphEl.classList.add('gl-on')
  }
  window.addEventListener('resize', () => { hResize(); mResize && mResize() })

  let morphVisible = false
  if (morphEl) new IntersectionObserver((en) => { morphVisible = en[0].isIntersecting }, { threshold: 0 }).observe(morphEl)

  /* morph state machine */
  const target = new THREE.Color(COLORS[0]), cur = new THREE.Color(COLORS[0])
  let shown = 0, swapT = 1, pending = -1
  const camTarget = new THREE.Vector3(...camPos[0])

  const clock = new THREE.Clock()
  function tick() {
    requestAnimationFrame(tick)
    const t = clock.getElapsedTime(), dt = Math.min(clock.getDelta(), 0.05)
    mouse.sx += (mouse.x - mouse.sx) * 0.05; mouse.sy += (mouse.y - mouse.sy) * 0.05

    if (heroVisible) {
      hGroup.rotation.y = t * 0.18 + mouse.sx * 0.55
      hGroup.rotation.x = Math.sin(t * 0.4) * 0.1 - mouse.sy * 0.4
      orb.scale.setScalar(1 + Math.sin(t * 1.3) * 0.025)
      orb.rotation.y = t * 0.12
      core.rotation.x = t * 0.5; core.rotation.y = t * 0.7
      core.position.set(mouse.sx * 0.35, mouse.sy * 0.35, 0)
      ring.rotation.z = t * 0.22; ring2.rotation.z = -t * 0.15
      hLight.position.x = 3 + mouse.sx * 4; hLight.position.y = 2 + mouse.sy * 3
      // particles drift + repel from pointer
      const pa = hP.geometry.attributes.position, sd = hP.geometry.attributes.seed
      const mx = mouse.sx * 5.5 - hGroup.position.x * 0.2, my = mouse.sy * 3.4
      for (let i = 0; i < pa.count; i++) {
        const s = sd.array[i]
        let x = hp0[i * 3] + Math.sin(t * 0.3 + s) * 0.18
        let y = hp0[i * 3 + 1] + Math.cos(t * 0.27 + s) * 0.18
        const z = hp0[i * 3 + 2] + Math.sin(t * 0.2 + s * 2) * 0.15
        const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy
        if (d2 < 2.6) { const f = (2.6 - d2) * 0.32; x += dx * f; y += dy * f }
        pa.array[i * 3] = x; pa.array[i * 3 + 1] = y; pa.array[i * 3 + 2] = z
      }
      pa.needsUpdate = true
      hP.rotation.y = t * 0.02 + mouse.sx * 0.1
      hr.render(hScene, hCam)
    }

    if (morphVisible && mr) {
      const m = ZS.morph || { i: 0, p: 0 }
      if (m.i !== shown && pending !== m.i) { pending = m.i; swapT = 0 }
      if (pending >= 0) {
        swapT = Math.min(1, swapT + 0.045)
        const s = swapT < 0.5 ? 1 - swapT * 2 : (swapT - 0.5) * 2
        mMesh.scale.setScalar(Math.max(0.001, s * s * (3 - 2 * s)))
        if (swapT >= 0.5 && shown !== pending) {
          mMesh.geometry.dispose(); mMesh.geometry = geos[pending](); shown = pending
          target.set(COLORS[pending]); camTarget.set(...camPos[pending])
        }
        if (swapT >= 1) { pending = -1; mMesh.scale.setScalar(1) }
      }
      cur.lerp(target, 0.06)
      mMesh.material.color.copy(cur); mMesh.material.attenuationColor.copy(cur)
      mLight.color.copy(cur); mParts.material.color.copy(cur).lerp(new THREE.Color('#ffffff'), 0.35)
      mMesh.rotation.y = t * 0.3 + (m.p || 0) * Math.PI * 2 + mouse.sx * 0.5
      mMesh.rotation.x = Math.sin(t * 0.5) * 0.2 - mouse.sy * 0.35 + (shown === 3 ? 1 : 0)
      mCam.position.lerp(camTarget, 0.04); mCam.position.x += mouse.sx * 0.02
      mCam.lookAt(0, 0, 0)
      mParts.rotation.y = t * 0.05 + (m.p || 0) * 2
      mr.render(mScene, mCam)
    }
  }
  tick()
  document.dispatchEvent(new CustomEvent('zs:gl'))
}

const start = () => boot().catch((e) => console.warn('[gl] disabled:', e && e.message))
if (ZS && ZS.isReady) start()
else document.addEventListener('zs:ready', start, { once: true })
