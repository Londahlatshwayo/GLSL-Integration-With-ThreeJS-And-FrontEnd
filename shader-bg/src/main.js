import * as THREE from 'three';

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas });
const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const scene = new THREE.Scene();
const geometry = new THREE.PlaneGeometry(2, 2);

const material = new THREE.ShaderMaterial({
  uniforms: {
    u_time:       { value: 0.0 },
    u_resolution: { value: new THREE.Vector2() },
  },
  vertexShader: `
    void main() {
      gl_Position = vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    precision highp float;
    uniform float u_time;
    uniform vec2 u_resolution;

    // --- paste your palette() and main logic here ---
    // replace iTime  → u_time
    // replace iResolution → u_resolution
    // replace fragCoord   → gl_FragCoord.xy
    // replace fragColor = → gl_FragColor =
    // remove any "precision" line at the top
  `,
});

const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

function resize() {
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  material.uniforms.u_resolution.value.set(
    window.innerWidth, window.innerHeight
  );
}
window.addEventListener('resize', resize);
resize();

const clock = new THREE.Clock();
(function loop() {
  requestAnimationFrame(loop);
  material.uniforms.u_time.value = clock.getElapsedTime();
  renderer.render(scene, camera);
})();