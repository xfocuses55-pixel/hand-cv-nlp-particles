import { heart, flower, saturn, fireworks } from "./shapes.js";

let particles, geometry, material;
let currentShape = heart;
let t = 0;

export function initParticles(scene) {
  geometry = new THREE.BufferGeometry();
  material = new THREE.PointsMaterial({
    size: 2,
    vertexColors: true
  });

  particles = new THREE.Points(geometry, material);
  scene.add(particles);

  rebuild();
}

function rebuild() {
  const pts = currentShape();
  const pos = [];
  const col = [];

  pts.forEach(p => {
    pos.push(p.x, p.y, p.z);
    col.push(Math.random(), Math.random(), Math.random());
  });

  geometry.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
}

export function updateParticles() {
  t += 0.01;
  particles.rotation.y += 0.003;
  particles.rotation.x = Math.sin(t) * 0.2;
}

export function updateFromCV(data) {
  particles.scale.setScalar(1 + data.pinch * 10);
  particles.rotation.y += data.speed * 0.1;
}

export function switchShape(name) {
  if (name === "heart") currentShape = heart;
  if (name === "flower") currentShape = flower;
  if (name === "saturn") currentShape = saturn;
  if (name === "fireworks") currentShape = fireworks;
  rebuild();
}
