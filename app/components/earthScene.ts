import {
  BufferGeometry, Color, Group, Line, LineBasicMaterial, LineLoop, Mesh,
  MeshBasicMaterial, OrthographicCamera, Scene, ShaderMaterial, SphereGeometry,
  TextureLoader, Vector3, WebGLRenderer, BackSide,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// Texture and globe shading adapted from https://github.com/GhostCatcg/3d-earth/tree/2b52a9b004921249aacecc7958c5cc094266cb2e.
const globeVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const globeFragment = /* glsl */ `
  uniform sampler2D earthMap;
  uniform vec3 glowColor;
  uniform vec3 networkColor;
  uniform vec3 networkBackground;
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    float rim = pow(1.0 - abs(normalize(vNormal).z), 3.0);
    vec3 surface = texture2D(earthMap, vUv).rgb;
    // Tint the baked borders with the same blue as the translucent network lines.
    float border = smoothstep(0.045, 0.205, surface.g - surface.r);
    float borderStrength = min(0.065 + surface.r * 0.50, 0.23);
    vec3 networkTint = mix(networkBackground, networkColor, borderStrength);
    surface = mix(surface, networkTint, border * 0.92);
    gl_FragColor = vec4(surface + glowColor * rim * 0.57, 1.0);
  }
`;

const atmosphereFragment = /* glsl */ `
  uniform vec3 glowColor;
  varying vec3 vNormal;

  void main() {
    float halo = pow(abs(normalize(vNormal).z), 1.7);
    gl_FragColor = vec4(glowColor, halo * 0.65);
  }
`;

function addOrbits(scene: Scene, dotGeometry: SphereGeometry) {
  const lineMaterial = new LineBasicMaterial({ color: 0x699fdf, transparent: true, opacity: 0.34 });
  const satelliteMaterial = new MeshBasicMaterial({ color: 0xa2ccfa });

  return [
    { radius: 1.22, inclination: 0.16 },
    { radius: 1.31, inclination: -0.50 },
  ].map(({ radius, inclination }) => {
    const path = Array.from({ length: 128 }, (_, index) => {
      const angle = index * Math.PI / 64;
      return new Vector3(radius * Math.cos(angle), 0, radius * Math.sin(angle));
    });
    const orbit = new LineLoop(new BufferGeometry().setFromPoints(path), lineMaterial);
    const satellite = new Mesh(dotGeometry, satelliteMaterial);
    orbit.rotation.set(0.18, 0, inclination);
    orbit.add(satellite);
    scene.add(orbit);
    return { satellite, radius };
  });
}

export async function mountEarth(element: HTMLElement, signal: AbortSignal) {
  if (signal.aborted) return;
  const texture = await new TextureLoader().loadAsync("/earth/texture.webp");
  if (signal.aborted) {
    texture.dispose();
    return;
  }

  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  } catch (error) {
    texture.dispose();
    throw error;
  }

  const scene = new Scene();
  const camera = new OrthographicCamera(-1.35, 1.35, 1.35, -1.35, 0.1, 20);
  camera.position.set(0, 0.55, -4.65);
  camera.lookAt(0, 0, 0);

  const globe = new Group();
  const sphere = new SphereGeometry(1, 64, 48);
  const palette = getComputedStyle(element);
  const surface = new ShaderMaterial({
    uniforms: {
      earthMap: { value: texture },
      glowColor: { value: new Color(0x0cd1eb) },
      networkColor: { value: new Color(palette.getPropertyValue("--accent").trim()) },
      networkBackground: { value: new Color(palette.getPropertyValue("--hero-background").trim()) },
    },
    vertexShader: globeVertex,
    fragmentShader: globeFragment,
  });
  const atmosphere = new ShaderMaterial({
    uniforms: { glowColor: { value: new Color(0x4390d1) } },
    vertexShader: globeVertex,
    fragmentShader: atmosphereFragment,
    side: BackSide,
    transparent: true,
    depthWrite: false,
  });
  const halo = new Mesh(sphere, atmosphere);
  halo.scale.setScalar(1.08);
  globe.add(new Mesh(sphere, surface), halo);
  scene.add(globe);

  const dotGeometry = new SphereGeometry(0.018, 12, 8);
  const orbits = addOrbits(scene, dotGeometry);

  const canvas = renderer.domElement;
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.enableZoom = false;
  canvas.style.touchAction = "pan-y";
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

  let frame = 0;
  let lastTime: number | undefined;
  let elapsed = 0;

  function render() {
    globe.rotation.y = elapsed * 0.10;
    orbits.forEach(({ satellite, radius }, index) => {
      const angle = elapsed * (0.55 - index * 0.14) + index * 2.2;
      satellite.position.set(radius * Math.cos(angle), 0, radius * Math.sin(angle));
    });
    controls.update();
    renderer.render(scene, camera);
  }

  function animate(now: number) {
    if (lastTime !== undefined) elapsed += Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    render();
    frame = requestAnimationFrame(animate);
  }

  function resize() {
    const { clientWidth: width, clientHeight: height } = element;
    if (!width || !height) return;
    const aspect = width / height;
    camera.right = 1.35 * Math.max(aspect, 1);
    camera.left = -camera.right;
    camera.top = 1.35 / Math.min(aspect, 1);
    camera.bottom = -camera.top;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    render();
  }

  const visibility = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    lastTime = undefined;
    if (entry.isIntersecting) frame = requestAnimationFrame(animate);
  });
  const sizing = new ResizeObserver(resize);

  function dispose() {
    signal.removeEventListener("abort", dispose);
    canvas.removeEventListener("webglcontextlost", dispose);
    visibility.disconnect();
    sizing.disconnect();
    cancelAnimationFrame(frame);
    controls.dispose();
    const resources = new Set<{ dispose: () => void }>();
    scene.traverse(object => {
      if (object instanceof Mesh || object instanceof Line) {
        resources.add(object.geometry).add(object.material);
      }
    });
    resources.forEach(resource => resource.dispose());
    texture.dispose();
    renderer.dispose();
    canvas.remove();
  }

  sizing.observe(element);
  visibility.observe(element);
  signal.addEventListener("abort", dispose, { once: true });
  canvas.addEventListener("webglcontextlost", dispose, { once: true });
  resize();
  element.append(canvas);
}
