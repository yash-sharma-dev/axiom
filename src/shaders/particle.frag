varying float vRadius;
varying float vAlpha;

void main() {
  float dist = length(gl_PointCoord - vec2(0.5));
  if (dist > 0.5) discard;

  float soft = 1.0 - smoothstep(0.2, 0.5, dist);

  float rNorm = clamp(vRadius / 4.0, 0.0, 1.0);

  vec3 coreColor  = vec3(0.94, 0.88, 1.00);
  vec3 midColor   = vec3(0.55, 0.52, 0.62);
  vec3 edgeColor  = vec3(0.18, 0.17, 0.22);

  vec3 col = mix(coreColor, midColor,  smoothstep(0.0, 0.5, rNorm));
       col = mix(col,       edgeColor, smoothstep(0.5, 1.0, rNorm));

  float edgeFade = 1.0 - smoothstep(0.6, 1.0, rNorm);
  float alpha = soft * vAlpha * edgeFade;

  gl_FragColor = vec4(col, alpha);
}
