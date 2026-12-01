/* The wafer in three dimensions: a 300 mm disc the reader can turn in the light, every die an instance,
   red where a defect fell. Built with `npm run build:wafer` → docs/js/wafer3d.js; loaded only by the
   silicon-wafer lab, and only on a capable device. */
import {
  Scene, PerspectiveCamera, WebGLRenderer, CylinderGeometry, BoxGeometry, SphereGeometry, MeshStandardMaterial, MeshPhysicalMaterial,
  Mesh, InstancedMesh, Object3D, Color, DirectionalLight, HemisphereLight, Group, PMREMGenerator, SRGBColorSpace, ACESFilmicToneMapping,
} from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export function mountWafer(stage, { R, EDGE }) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace; renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 0.95;
  renderer.domElement.className = 'wafer-gl'; stage.appendChild(renderer.domElement);
  const scene = new Scene();
  scene.environment = new PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new PerspectiveCamera(34, 4 / 3, 1, 2000);
  camera.position.set(0, 260, 330); camera.lookAt(0, 0, 0);
  const key = new DirectionalLight(0xffffff, 2.2); key.position.set(-200, 300, 180); scene.add(key);
  scene.add(new HemisphereLight(0xbfd0ea, 0x202430, 0.5));

  const wafer = new Group(); scene.add(wafer);
  const S = 1;                                  // 1 unit = 1 mm
  const disc = new Mesh(new CylinderGeometry(R * S, R * S, 1.6, 128), new MeshPhysicalMaterial({ color: 0x7d8ea6, metalness: 0.95, roughness: 0.12, clearcoat: 0.6, clearcoatRoughness: 0.2 }));
  wafer.add(disc);
  const dieMat = new MeshStandardMaterial({ color: 0xffffff, metalness: 0.8, roughness: 0.28 });
  let dies = null, dots = null;
  const good = new Color(0x2f3a52), bad = new Color(0xcd5c5c);
  const dummy = new Object3D();

  function update(list, defects) {
    if (dies) { wafer.remove(dies); dies.geometry.dispose(); dies.dispose(); }
    if (dots) { wafer.remove(dots); dots.geometry.dispose(); dots.dispose(); }
    if (!list.length) return;
    const s = list[0].s;
    dies = new InstancedMesh(new BoxGeometry(s - 0.6, 0.5, s - 0.6), dieMat, list.length);
    list.forEach((d, i) => { dummy.position.set(d.x + s / 2, 1.05, d.y + s / 2); dummy.updateMatrix(); dies.setMatrixAt(i, dummy.matrix); dies.setColorAt(i, d.bad ? bad : good); });
    dies.instanceMatrix.needsUpdate = true; dies.instanceColor.needsUpdate = true; wafer.add(dies);
    dots = new InstancedMesh(new SphereGeometry(0.9, 10, 8), new MeshStandardMaterial({ color: 0xe4c98a, emissive: 0xe4c98a, emissiveIntensity: 1.2 }), defects.length);
    defects.forEach(([x, y], i) => { dummy.position.set(x, 1.6, y); dummy.updateMatrix(); dots.setMatrixAt(i, dummy.matrix); });
    dots.instanceMatrix.needsUpdate = true; wafer.add(dots);
    render();
  }

  // turn it by hand; at rest it drifts slowly in the light
  let rx = 0.0, ry = 0.35, drag = null, idle = true;
  const onDown = (e) => { drag = { x: e.clientX, y: e.clientY, rx, ry }; idle = false; renderer.domElement.setPointerCapture(e.pointerId); };
  const onMove = (e) => { if (!drag) return; ry = drag.ry + (e.clientX - drag.x) * 0.01; rx = Math.max(-0.6, Math.min(0.9, drag.rx + (e.clientY - drag.y) * 0.01)); render(); };
  const onUp = () => { drag = null; };
  renderer.domElement.addEventListener('pointerdown', onDown); renderer.domElement.addEventListener('pointermove', onMove);
  renderer.domElement.addEventListener('pointerup', onUp); renderer.domElement.addEventListener('pointercancel', onUp);

  function fit() {
    const w = stage.clientWidth || 640, h = Math.round(w * 0.72);
    renderer.setSize(w, h, false); renderer.domElement.style.width = '100%'; renderer.domElement.style.height = h + 'px';
    camera.aspect = w / h; camera.updateProjectionMatrix(); render();
  }
  function render() { wafer.rotation.set(rx, ry, 0); renderer.render(scene, camera); }
  let seen = false;
  const io = new IntersectionObserver((es) => { seen = es.some((e) => e.isIntersecting); if (seen) tickDrift(); }, { threshold: 0.1 });
  io.observe(stage);
  function tickDrift() { if (!seen || !stage.isConnected) return; if (idle) { ry += 0.0025; render(); } requestAnimationFrame(tickDrift); }
  new ResizeObserver(fit).observe(stage); fit();
  return { update };
}
