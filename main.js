import { initParticles, updateParticles, switchShape, updateFromCV } from "./particles.js";
import { initHandTracking } from "./handTracker.js";
import { initVoiceCommands } from "./nlp.js";

let scene, camera, renderer;

init();
animate();

function init() {
  scene = new THREE.Scene();

  camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  camera.position.z = 140;

  renderer = new THREE.WebGLRenderer({
    canvas: document.getElementById("three-canvas"),
    alpha: true
  });
  renderer.setSize(window.innerWidth, window.innerHeight);

  initParticles(scene);

  initHandTracking((cvData) => {
    updateFromCV(cvData);

    if (cvData.pinch < 0.04) switchShape("saturn");
    else if (cvData.openness === "OPEN") switchShape("flower");
    else switchShape("heart");
  });

  initVoiceCommands((command) => {
    if (["heart", "flower", "saturn", "fireworks"].includes(command)) {
      switchShape(command);
    }
  });

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}

function animate() {
  requestAnimationFrame(animate);
  updateParticles();
  renderer.render(scene, camera);
}
