uniform float uTime;
uniform float uScrollProgress;
uniform float uSize;

attribute float aScale;
attribute float aRadius;
attribute float aPhase;

varying float vRadius;
varying float vAlpha;

void main() {
  vec3 pos = position;

  float expanded = smoothstep(0.0, 0.25, uScrollProgress);
  float collapse = 1.0 - expanded;
  pos *= mix(0.05, 1.0, expanded);

  vec3 dir = length(pos) > 0.0001 ? normalize(pos) : vec3(0.0, 1.0, 0.0);

  float breathe = sin(uTime * 0.8 + aPhase) * 0.04 * aRadius;
  pos += dir * breathe;

  float breakout = step(0.85, aScale) * smoothstep(0.15, 0.25, uScrollProgress);
  pos += dir * breakout * aRadius * 0.4;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  float sizeExpand = mix(0.1, 1.0, expanded);
  gl_PointSize = uSize * aScale * sizeExpand * (1.0 / -mvPosition.z);

  vRadius = aRadius;
  vAlpha = mix(0.2, 1.0, expanded);
}
