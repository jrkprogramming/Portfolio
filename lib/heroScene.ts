import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'

/**
 * The 3D hero: phones among pulsing circles.
 *
 * One world unit is one CSS pixel at z = 0, so each 3D phone starts exactly on
 * top of the <Phone> it replaces and then turns into its pose.
 */

const ACCENT = '#4C4C47'
const RIM_LIGHT = '#9C9C95'
const INK = '#1A1A19'
const PAPER = '#EAEAE8'
const FOV = 32
const RIPPLES = 4

type Options = {
  canvas: HTMLCanvasElement
  /** The area the canvas covers. */
  hero: HTMLElement
  /** Left, right, front. */
  phones: HTMLElement[]
  /** False draws a single still frame. */
  animate: boolean
  onReady: () => void
  /** The browser took the graphics context away: show the page's own phones again. */
  onLost: () => void
}

// Circles travel outward from the centre: a crisp front edge, then a fading trail.
const WAVES = /* glsl */ `
  uniform float uTime;
  uniform float uReach;
  uniform vec3 uRipples[${RIPPLES}];

  float front(float d, float trail) {
    return d > 0.0 ? exp(-d * d / 30.0) : exp(d / trail);
  }

  float waves(vec2 p) {
    float r = length(p);
    float sum = 0.0;
    for (int i = 0; i < 3; i++) {
      float k = fract(uTime * 0.1 + float(i) / 3.0);
      sum += front(r - k * uReach, 48.0) * pow(1.0 - k, 1.4) * smoothstep(0.0, 0.12, k);
    }
    for (int i = 0; i < ${RIPPLES}; i++) {
      float age = uTime - uRipples[i].z;
      if (age < 0.0 || age > 2.0) continue;
      sum += front(distance(p, uRipples[i].xy) - age * 480.0, 40.0) * (1.0 - age / 2.0);
    }
    return sum;
  }
`

const circlesMaterial = (uniforms: Record<string, THREE.IUniform>) =>
  new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    vertexShader: /* glsl */ `
      varying vec2 vPos;
      void main() {
        vPos = position.xy;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uStep;
      uniform vec3 uInk;
      varying vec2 vPos;
      ${WAVES}

      void main() {
        float r = length(vPos);
        float w = waves(vPos);
        float index = max(1.0, floor(r / uStep + 0.5));
        float px = fwidth(r);
        float ring = 1.0 - smoothstep(0.4 * px, 1.4 * px, abs(r - index * uStep));

        // Every other circle is a slowly turning run of dashes.
        float turn = atan(vPos.y, vPos.x) / 6.28318 + uTime * 0.012 * (mod(index, 4.0) < 2.0 ? 1.0 : -1.0);
        float dash = smoothstep(0.0, 0.04, abs(fract(turn * index * 7.0) - 0.5) - 0.17);
        float arc = smoothstep(0.42, 0.5, abs(fract(turn) - 0.5) + 0.2);
        // Ink on paper: hairline rings (peak 0.5), soft travelling washes (peak 0.28),
        // click ripples as rings (peak 0.5) and a faint centre wash (peak 0.08).
        float hair = ring * mix(0.2, 0.34 * dash, mod(index, 2.0)) * 1.5;
        float lit = ring * arc * 0.5 * step(mod(index, 3.0), 0.5);
        float rings = max(hair, lit);

        float fade = 1.0 - smoothstep(0.35 * uReach, uReach, r);
        float glow = 0.08 * exp(-r * r / (uStep * uStep * 14.0));
        float wash = 0.28 * min(w, 1.0);
        float ripple = 0.5 * ring * min(w, 1.0);
        float alpha = min(max(max(rings, ripple), max(wash, glow)), 0.5) * fade;
        gl_FragColor = vec4(uInk, alpha);
      }
    `,
  })

const dotsMaterial = (uniforms: Record<string, THREE.IUniform>) =>
  new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    blending: THREE.NormalBlending,
    vertexShader: /* glsl */ `
      uniform float uPixel;
      varying float vLit;
      varying float vFade;
      ${WAVES}
      void main() {
        float w = min(waves(position.xy), 1.5);
        vec4 view = modelViewMatrix * vec4(position.xy, position.z + w * 46.0, 1.0);
        vLit = w;
        vFade = 1.0 - smoothstep(0.3 * uReach, 0.95 * uReach, length(position.xy));
        gl_Position = projectionMatrix * view;
        gl_PointSize = uPixel * (1.5 + w * 2.6);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uInk;
      varying float vLit;
      varying float vFade;
      void main() {
        float dot = 1.0 - smoothstep(0.3, 0.5, length(gl_PointCoord - 0.5));
        float lit = clamp(vLit * 1.6, 0.0, 1.0);
        // Ink specks: faint at rest, full ink where a wave passes.
        vec3 color = mix(uInk * 0.25, uInk, lit);
        gl_FragColor = vec4(color, dot * vFade * (0.35 + lit));
      }
    `,
  })

function roundedRect(width: number, height: number, radius: number) {
  const x = width / 2
  const y = height / 2
  const shape = new THREE.Shape()
  shape.moveTo(-x + radius, -y)
  shape.lineTo(x - radius, -y)
  shape.absarc(x - radius, -y + radius, radius, -Math.PI / 2, 0)
  shape.lineTo(x, y - radius)
  shape.absarc(x - radius, y - radius, radius, 0, Math.PI / 2)
  shape.lineTo(-x + radius, y)
  shape.absarc(-x + radius, y - radius, radius, Math.PI / 2, Math.PI)
  shape.lineTo(-x, -y + radius)
  shape.absarc(-x + radius, -y + radius, radius, Math.PI, Math.PI * 1.5)
  return shape
}

/** One unit wide, with the screen facing +z at z = 0. */
function phoneParts(aspect: number) {
  const depth = 0.05
  const bevel = 0.012
  const body = new THREE.ExtrudeGeometry(
    roundedRect(1 - bevel * 2, aspect - bevel * 2, 0.135 - bevel),
    { depth, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, curveSegments: 20 },
  )
  body.translate(0, 0, -depth - bevel - 0.002)

  const inset = 0.02
  const width = 1 - inset * 2
  const height = aspect - inset * 2
  const screen = new THREE.ShapeGeometry(roundedRect(width, height, 0.112), 20)
  const position = screen.getAttribute('position')
  const uv = screen.getAttribute('uv')
  for (let i = 0; i < position.count; i++) {
    uv.setXY(i, position.getX(i) / width + 0.5, position.getY(i) / height + 0.5)
  }
  return { body, screen }
}

export async function startHeroScene(options: Options): Promise<() => void> {
  const { canvas, hero, phones, animate, onReady, onLost } = options
  // Fetched again (from cache) by address: a responsive <img> reports its size on
  // the page, not the size of the file, and WebGL needs the file's.
  const loader = new THREE.TextureLoader()
  const textures = await Promise.all(
    phones.map(async (phone) => {
      const image = phone.querySelector('img') as HTMLImageElement
      await image.decode()
      return loader.loadAsync(image.currentSrc || image.src)
    }),
  )

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' })
  renderer.setClearColor(PAPER, 1)
  let pixelRatio = Math.min(window.devicePixelRatio, 2)

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(FOV, 1, 50, 6000)
  const garbage: { dispose: () => void }[] = [renderer]

  // Something for the metal edges to reflect.
  const room = new RoomEnvironment()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const environment = pmrem.fromScene(room, 0.04)
  scene.environment = environment.texture
  scene.environmentIntensity = 0.75
  room.dispose()
  pmrem.dispose()
  garbage.push(environment)
  const rim = new THREE.DirectionalLight(RIM_LIGHT, 2.2)
  rim.position.set(-1, 0.6, -0.35)
  scene.add(rim)

  const uniforms = {
    uTime: { value: 0 },
    uReach: { value: 1 },
    uStep: { value: 1 },
    uPixel: { value: pixelRatio },
    uInk: { value: new THREE.Color().setStyle(INK, THREE.LinearSRGBColorSpace) },
    uRipples: { value: Array.from({ length: RIPPLES }, () => new THREE.Vector3(0, 0, -100)) },
  }

  const backdrop = new THREE.Group()
  const circles = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), circlesMaterial(uniforms))
  const dots = new THREE.Points(new THREE.BufferGeometry(), dotsMaterial(uniforms))
  backdrop.add(circles, dots)
  scene.add(backdrop)

  const { body, screen } = phoneParts(phones[2].offsetHeight / phones[2].offsetWidth)
  const metal = new THREE.MeshStandardMaterial({ color: '#2b2b2f', metalness: 0.95, roughness: 0.32 })
  garbage.push(body, screen, metal, circles.geometry, circles.material, dots.material)
  const models = textures.map((texture, index) => {
    texture.colorSpace = THREE.SRGBColorSpace
    texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy())
    const glass = new THREE.MeshBasicMaterial({ map: texture })
    garbage.push(texture, glass)
    const model = new THREE.Group()
    model.add(new THREE.Mesh(body, metal), new THREE.Mesh(screen, glass))
    scene.add(model)
    const side = index === 0 ? -1 : index === 1 ? 1 : 0
    return { model, side, home: new THREE.Vector3(), width: 1 }
  })

  // Two thin hoops that pass in front of and behind the phones, each carrying a light.
  const hoopMaterial = new THREE.MeshBasicMaterial({ color: INK, transparent: true, opacity: 0 })
  const beadMaterial = new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0 })
  const beadGeometry = new THREE.SphereGeometry(5, 16, 12)
  garbage.push(hoopMaterial, beadMaterial, beadGeometry)
  const orbit = new THREE.Group()
  scene.add(orbit)
  const hoops = [
    { size: 1, tilt: new THREE.Euler(1.28, 0.2, 0), speed: 0.55 },
    { size: 1.16, tilt: new THREE.Euler(1.42, -0.34, 0), speed: -0.4 },
  ].map(({ size, tilt, speed }) => {
    const group = new THREE.Group()
    group.rotation.copy(tilt)
    const hoop = new THREE.Mesh(new THREE.BufferGeometry(), hoopMaterial)
    const bead = new THREE.Mesh(beadGeometry, beadMaterial)
    group.add(hoop, bead)
    orbit.add(group)
    return { size, speed, hoop, bead, radius: 1 }
  })

  const center = new THREE.Vector2()

  function layout() {
    const area = hero.getBoundingClientRect()
    const { width, height } = area
    if (!width || !height) return
    renderer.setPixelRatio(pixelRatio)
    renderer.setSize(width, height, false)
    uniforms.uPixel.value = pixelRatio
    camera.aspect = width / height
    camera.position.z = height / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2))
    camera.updateProjectionMatrix()

    models.forEach((entry, index) => {
      const box = phones[index].getBoundingClientRect()
      entry.width = box.width
      entry.home.set(
        box.left - area.left + box.width / 2 - width / 2,
        height / 2 - (box.top - area.top + box.height / 2),
        0,
      )
      entry.model.scale.setScalar(box.width)
    })

    const middle = models[2]
    const span = models[1].home.x - models[0].home.x + middle.width
    // The middle of what is visible: the phones run off the bottom of the section.
    const top = middle.home.y + phones[2].offsetHeight / 2
    center.set(middle.home.x, (top - height / 2) / 2)

    uniforms.uReach.value = Math.max(width * 0.72, span * 1.5)
    uniforms.uStep.value = middle.width * 0.29
    backdrop.position.set(center.x, center.y, -middle.width * 0.7)
    circles.scale.setScalar(1)
    circles.geometry.dispose()
    circles.geometry = new THREE.PlaneGeometry(uniforms.uReach.value * 2, uniforms.uReach.value * 2)

    const gap = Math.max(18, middle.width * 0.1)
    const count = Math.ceil(uniforms.uReach.value / gap)
    const points: number[] = []
    for (let x = -count; x <= count; x++) {
      for (let y = -count; y <= count; y++) {
        if (x * x + y * y < count * count) points.push(x * gap, y * gap, 8)
      }
    }
    dots.geometry.dispose()
    dots.geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(points, 3))

    orbit.position.set(center.x, center.y, -middle.width * 0.12)
    for (const entry of hoops) {
      entry.radius = span * 0.5 * entry.size
      entry.hoop.geometry.dispose()
      entry.hoop.geometry = new THREE.TorusGeometry(entry.radius, Math.max(0.8, middle.width * 0.004), 8, 180)
    }
  }

  const pointer = new THREE.Vector2()
  const eased = new THREE.Vector2()
  let pose = animate ? 0 : 1

  function draw(time: number) {
    uniforms.uTime.value = time
    eased.lerp(pointer, animate ? 0.06 : 1)
    const p = 1 - Math.pow(1 - pose, 3)

    backdrop.rotation.set(-0.3 - eased.y * 0.08, eased.x * 0.16, 0)
    for (const { model, side, home, width } of models) {
      const bob = Math.sin(time * 0.9 + side * 1.7) * width * 0.014
      model.position.set(
        home.x + p * (side * width * 0.05 + eased.x * width * (side ? 0.02 : 0.05)),
        home.y + p * (bob - eased.y * width * 0.02),
        // Behind the middle phone from the start, so they never cross it.
        (side ? -0.14 : 0) * width + p * width * (side ? -0.1 : 0.06),
      )
      model.rotation.set(
        p * (eased.y * 0.1 - 0.02 + Math.sin(time * 0.6 + side) * 0.012),
        p * (side * -0.36 + eased.x * 0.24 + Math.sin(time * 0.5 + side) * 0.06),
        p * side * -0.035,
      )
    }

    hoopMaterial.opacity = p * 0.35
    beadMaterial.opacity = p
    orbit.rotation.set(eased.y * 0.12, eased.x * 0.2, Math.sin(time * 0.2) * 0.08)
    hoops.forEach(({ bead, radius, speed }, index) => {
      const angle = time * speed + index * 2.4
      bead.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius, 0)
      bead.scale.setScalar(Math.max(0.6, models[2].width / 300))
    })
    renderer.render(scene, camera)
  }

  let frame = 0
  let last = 0
  let clock = 2
  let visible = true
  let slow = 0

  function tick(now: number) {
    frame = requestAnimationFrame(tick)
    const delta = last ? now - last : 16
    last = now
    clock += Math.min(delta, 50) / 1000
    pose = Math.min(1, pose + Math.min(delta, 50) / 1600)
    // Trade sharpness for smoothness on a device that can't keep up.
    slow = delta > 34 && delta < 500 ? slow + 1 : Math.max(0, slow - 1)
    if (slow > 40 && pixelRatio > 1) {
      pixelRatio = Math.max(1, pixelRatio - 0.5)
      slow = 0
      layout()
    }
    draw(clock)
  }

  function run() {
    const should = animate && visible && !document.hidden
    if (should && !frame) {
      last = 0
      frame = requestAnimationFrame(tick)
    } else if (!should && frame) {
      cancelAnimationFrame(frame)
      frame = 0
    }
  }

  const raycaster = new THREE.Raycaster()
  const locate = (event: PointerEvent) => {
    const area = hero.getBoundingClientRect()
    return new THREE.Vector2(
      ((event.clientX - area.left) / area.width) * 2 - 1,
      1 - ((event.clientY - area.top) / area.height) * 2,
    )
  }
  const onMove = (event: PointerEvent) => {
    if (event.pointerType !== 'touch') pointer.copy(locate(event)).clampScalar(-1, 1)
  }
  let nextRipple = 0
  const onDown = (event: PointerEvent) => {
    raycaster.setFromCamera(locate(event), camera)
    const hit = raycaster.intersectObject(circles)[0]
    if (!hit) return
    const point = circles.worldToLocal(hit.point)
    uniforms.uRipples.value[nextRipple++ % RIPPLES].set(point.x, point.y, clock)
  }
  const onContextLost = (event: Event) => {
    event.preventDefault()
    visible = false
    run()
    onLost()
  }

  const resize = new ResizeObserver(() => {
    layout()
    if (!frame) draw(clock)
  })
  const sight = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    run()
  })

  canvas.addEventListener('webglcontextlost', onContextLost)
  if (animate) {
    window.addEventListener('pointermove', onMove, { passive: true })
    hero.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('visibilitychange', run)
    sight.observe(hero)
  }
  layout()
  draw(clock)
  resize.observe(hero)
  onReady()
  run()

  return () => {
    cancelAnimationFrame(frame)
    resize.disconnect()
    sight.disconnect()
    canvas.removeEventListener('webglcontextlost', onContextLost)
    window.removeEventListener('pointermove', onMove)
    hero.removeEventListener('pointerdown', onDown)
    document.removeEventListener('visibilitychange', run)
    dots.geometry.dispose()
    hoops.forEach(({ hoop }) => hoop.geometry.dispose())
    garbage.reverse().forEach((item) => item.dispose())
  }
}
