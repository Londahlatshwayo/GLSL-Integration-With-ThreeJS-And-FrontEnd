import * as THREE from 'three';
const canvas   = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas });
const camera   = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const scene    = new THREE.Scene();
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
  `
,
  fragmentShader: `
    precision highp float;
    uniform float u_time;       // was: iTime
    uniform vec2  u_resolution; // was: iResolution
    vec3 palette(float t) {
      vec3 a = vec3(0.058, 0.168, 0.448);
      vec3 b = vec3(0.5, 0.5, 0.5);
      vec3 c = vec3(1.0, 1.0, 1.0);
      vec3 d = vec3(1.448, 0.142, 0.278);
      return a + b * cos(6.28318 * (c * t + d));
    }
    void main() {  // was: mainImage(out vec4 fragColor, in vec2 fragCoord)
      vec2 uv = (gl_FragCoord.xy * 2.0 - u_resolution) / u_resolution.y;
               // ^ was fragCoord           ^ was iResolution.xy
      vec2 uv0 = uv;
      vec3 finalColour = vec3(0.0);
      for (float i = 0.0; i < 1.5; i++) {
        uv *= 1.3;
        uv  = fract(uv);
        uv -= 0.5;
        float d = length(uv);
        vec3 col = palette(length(uv0) + i * 2.0 - u_time * 0.5);
                                                       // ^ was iTime
        d -= sin(d * 20.0 + u_time) / 2.0;
                            // ^ was iTime
        d  = abs(d);
        d  = pow(0.1 / d, 1.8);
        finalColour += col *= d;
      }
      gl_FragColor = vec4(finalColour, 1.0);
      // ^ was: fragColor =
    }
  `
,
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