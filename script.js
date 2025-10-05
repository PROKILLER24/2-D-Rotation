import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';



const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75, window.innerWidth / window.innerHeight, 0.1, 1000
);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector("#draw") });
renderer.setSize(window.innerWidth, window.innerHeight);

// Cube
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// Lighting
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(3, 3, 3);
scene.add(light);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);

controls.enableDamping = true;
controls.dampingFactor = 0.05;

// 🧠 Payload structure to track user state
const payload = {
  mouseDown: false,
  lastRotation: { x: 0, y: 0 },
  cameraPosition: { x: camera.position.x, y: camera.position.y, z: camera.position.z },
  cubeRotation: { x: cube.rotation.x, y: cube.rotation.y, z: cube.rotation.z },
  action: null
};

// 🔥 Event Listeners for user interaction
renderer.domElement.addEventListener('mousedown', () => {
  payload.mouseDown = true;
  payload.action = "start-rotate";
});
renderer.domElement.addEventListener('mouseup', () => {
  payload.mouseDown = false;
  payload.action = "stop-rotate";
});
renderer.domElement.addEventListener('mousemove', () => {
  if (payload.mouseDown) {
    payload.action = "rotating";
  }
});
renderer.domElement.addEventListener('wheel', (e) => {
  payload.action = e.deltaY < 0 ? "zoom-in" : "zoom-out";
});

// 🎮 Animation loop
function animate() {
  requestAnimationFrame(animate);
  controls.update();

  // Update payload values continuously
  payload.cubeRotation = {
    x: cube.rotation.x,
    y: cube.rotation.y,
    z: cube.rotation.z
  };
  payload.cameraPosition = {
    x: camera.position.x,
    y: camera.position.y,
    z: camera.position.z
  };

  renderer.render(scene, camera);

  // Log payload (for debugging)
  console.log(payload);
}
animate();
