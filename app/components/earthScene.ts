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
  varying vec2 vUv;
  varying vec3 vNormal;

  void main() {
    float rim = pow(1.0 - abs(normalize(vNormal).z), 3.0);
    vec3 surface = texture2D(earthMap, vUv).rgb;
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

const routes = [
  { from: [-0.13, 51.51], to: [116.41, 39.90], height: 0.29 },
  { from: [51.39, 35.69], to: [116.41, 39.90], height: 0.21 },
  { from: [100.50, 13.76], to: [116.41, 39.90], height: 0.15 },
  { from: [151.21, -33.87], to: [116.41, 39.90], height: 0.25 },
] as const;

function globePoint([longitude, latitude]: readonly [number, number]) {
  const lon = -longitude * Math.PI / 180;
  const lat = latitude * Math.PI / 180;
  return new Vector3(Math.cos(lat) * Math.cos(lon), Math.sin(lat), Math.cos(lat) * Math.sin(lon));
}

function addRoutes(globe: Group, dotGeometry: SphereGeometry) {
  const lineMaterial = new LineBasicMaterial({ color: 0xf3ae76, transparent: true, opacity: 0.62 });
  const packetMaterial = new MeshBasicMaterial({ color: 0xffc892 });

  return routes.map(({ from, to, height }) => {
    const start = globePoint(from);
    const end = globePoint(to);
    const arc = Array.from({ length: 65 }, (_, index) => {
      const progress = index / 64;
      return new Vector3().lerpVectors(start, end, progress).normalize()
        .multiplyScalar(1.005 + height * Math.sin(Math.PI * progress));
    });
    const line = new Line(new BufferGeometry().setFromPoints(arc), lineMaterial);
    const packet = new Mesh(dotGeometry, packetMaterial);
    packet.scale.setScalar(0.55);
    globe.add(line, packet);
    return { arc, packet };
  });
}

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
  const surface = new ShaderMaterial({
    uniforms: { earthMap: { value: texture }, glowColor: { value: new Color(0x0cd1eb) } },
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
  const arcs = addRoutes(globe, dotGeometry);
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
    arcs.forEach(({ arc, packet }, index) => {
      const progress = ((elapsed * 0.27 + index * 0.21) % 1) * (arc.length - 1);
      const point = Math.floor(progress);
      packet.position.lerpVectors(arc[point], arc[point + 1], progress - point);
    });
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
