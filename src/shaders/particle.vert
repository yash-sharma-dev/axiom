uniform float uTime;
uniform float uScroll;
uniform float uSize;

attribute float aScale;

varying vec3 vColor;

void main() {
  vec3 pos = position;

  pos.y -= uScroll * 0.002;

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;

  gl_PointSize = uSize * aScale * (1.0 / -mvPosition.z);

  vColor = color;
}
