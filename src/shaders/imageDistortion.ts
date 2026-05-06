/**
 * Шейдер для hover-distortion на изображениях.
 * Канвас — quad с текстурой; на ховере центр волны (uMouse) расходится рябью,
 * RGB-каналы расходятся, давая chromatic aberration.
 *
 * Использование: см. components/DistortionImage.tsx — вешает <canvas>
 * поверх <img>, передаёт текстуру в шейдер.
 */

export const imageDistortionVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const imageDistortionFragment = /* glsl */ `
uniform sampler2D uTexture;
uniform vec2  uMouse;     // 0..1, в координатах UV
uniform float uHover;     // 0..1, плавный микс
uniform float uTime;
uniform vec2  uResolution;
varying vec2 vUv;

void main() {
  vec2 uv = vUv;

  // Расстояние от курсора, с учётом aspect-ratio (чтобы рябь была круглой, а не яйцеобразной)
  vec2 m = uMouse;
  float aspect = uResolution.x / uResolution.y;
  vec2 d = uv - m;
  d.x *= aspect;
  float dist = length(d);

  // Концентрическая волна, бегущая от курсора наружу
  float wave = sin(dist * 22.0 - uTime * 4.5) * 0.014;
  wave *= smoothstep(0.6, 0.0, dist) * uHover;

  // Радиальное смещение UV
  vec2 dir = normalize(d + 0.0001);
  vec2 offs = dir * wave;

  // RGB shift — каждый канал смещается чуть по-разному, плюс sample отдельно
  float aberr = 0.012 * uHover * smoothstep(0.5, 0.0, dist);
  float r = texture2D(uTexture, uv + offs + dir * aberr).r;
  float g = texture2D(uTexture, uv + offs).g;
  float b = texture2D(uTexture, uv + offs - dir * aberr).b;

  gl_FragColor = vec4(r, g, b, 1.0);
}
`;
