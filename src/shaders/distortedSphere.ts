import { simplexNoise3D } from './noise.glsl';

/**
 * Vertex-шейдер для искажённой сферы:
 * - displacement по нормали через 3D simplex noise
 * - реакция на положение курсора (uMouse)
 * - реакция на скролл (uScroll)
 */
export const distortedSphereVertex = /* glsl */ `
uniform float uTime;
uniform float uScroll;
uniform vec2  uMouse;
uniform float uDisplace;

varying vec3 vNormal;
varying vec3 vPos;
varying float vDisplacement;

${simplexNoise3D}

void main() {
  vec3 pos = position;
  vec3 nor = normalize(normal);

  // Базовый шум — медленный, объёмный
  float n  = snoise(pos * 1.4 + uTime * 0.18);

  // Дополнительный высокочастотный слой даёт "колкость" поверхности
  float n2 = snoise(pos * 3.2 - uTime * 0.35);

  // Курсор подталкивает шум: смещение в зависимости от полусферы, обращённой к курсору
  vec2 m   = uMouse * 1.2;
  float md = dot(normalize(pos.xy), m) * 0.6;

  float disp = (n * 0.5 + n2 * 0.25 + md * 0.3) * uDisplace
             + uScroll * 0.18;

  pos += nor * disp;

  vNormal = nor;
  vPos = pos;
  vDisplacement = disp;

  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

/**
 * Fragment-шейдер: матовый fresnel + акцентный rim,
 * без всякой металличности, чтобы не делать "blender-style".
 */
export const distortedSphereFragment = /* glsl */ `
uniform vec3  uColorA;   // основной (чёрный/белый — фон)
uniform vec3  uColorB;   // акцентный (vermillion)
uniform float uTime;

varying vec3  vNormal;
varying vec3  vPos;
varying float vDisplacement;

void main() {
  // Fresnel — чем перпендикулярнее взгляду, тем сильнее
  vec3 viewDir = normalize(cameraPosition - vPos);
  float fres = pow(1.0 - max(dot(viewDir, normalize(vNormal)), 0.0), 2.0);

  // Смешиваем по displacement: горбы получают акцентный цвет
  float t = smoothstep(-0.2, 0.5, vDisplacement);
  vec3  base = mix(uColorA, uColorB, t * 0.6);

  // Rim
  base += uColorB * fres * 0.55;

  // Грейн через шум по экрану — добавляет "плёночности"
  float g = fract(sin(dot(vPos.xy * 90.0, vec2(12.9898, 78.233))) * 43758.5453);
  base += (g - 0.5) * 0.04;

  gl_FragColor = vec4(base, 1.0);
}
`;
