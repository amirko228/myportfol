import { simplexNoise3D } from './noise.glsl';

/**
 * Полноэкранный плэйн-фон: тонкий шум-флоу, реагирующий на курсор.
 * Используется как декорация под heavy-секциями.
 */
export const bgPlaneVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const bgPlaneFragment = /* glsl */ `
uniform float uTime;
uniform vec2  uMouse;
uniform vec3  uColor;
uniform float uOpacity;
varying vec2 vUv;

${simplexNoise3D}

void main() {
  vec2 uv = vUv * 2.0 - 1.0;

  // Деформация UV в сторону курсора — глобальное "тяготение"
  vec2 toMouse = uv - uMouse;
  float pull = exp(-dot(toMouse, toMouse) * 1.6) * 0.18;
  uv -= toMouse * pull;

  // Многослойный шум
  float n  = snoise(vec3(uv * 1.2, uTime * 0.07));
  float n2 = snoise(vec3(uv * 3.4 + 5.0, uTime * 0.12));
  float v = smoothstep(-0.4, 0.6, n * 0.7 + n2 * 0.3);

  vec3 col = uColor * v;
  gl_FragColor = vec4(col, v * uOpacity);
}
`;
