export const atomVertexShader = /* glsl */ `
  attribute vec3 aAtomPos;
  attribute vec3 aColor;
  attribute vec3 aEnergyColor;
  attribute vec4 aRandom; // x: seed, y: speed, z: size, w: phase
  attribute float aEdge;

  uniform float uTime;
  uniform float uGather;   // 0 -> 1: floating atoms pulled magnetically toward center
  uniform float uForm;     // 0 -> 1: magnetic cloud snaps into real portrait
  uniform float uExplode;  // 0 -> 1: portrait bursts outward back to atoms
  uniform float uPixelRatio;
  uniform float uBaseSize;
  uniform vec2 uMouse;
  uniform float uMouseActive;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vGlow;

  mat2 rot2d(float a) {
    float c = cos(a);
    float s = sin(a);
    return mat2(c, -s, s, c);
  }

  float easeInOutCubic(float t) {
    return t < 0.5 ? 4.0 * t * t * t : 1.0 - pow(-2.0 * t + 2.0, 3.0) / 2.0;
  }

  void main() {
    float seed = aRandom.x;
    float speed = aRandom.y;
    float sizeMul = aRandom.z;
    float phase = aRandom.w;

    // 1. Floating orbital atom state
    vec3 atom = aAtomPos;
    float orbitAngle = uTime * 0.28 * speed + phase;
    atom.xz = rot2d(orbitAngle) * atom.xz;
    atom.xy = rot2d(uTime * 0.09 * (seed - 0.5)) * atom.xy;
    atom.y += sin(uTime * 0.9 + phase) * 0.08;

    // 2. Magnetic attraction spiral toward center
    float gatherLocal = clamp((uGather - seed * 0.28) / 0.72, 0.0, 1.0);
    gatherLocal = easeInOutCubic(gatherLocal);
    vec3 gathered = mix(atom, position * 0.35 + vec3(0.0, 0.0, sin(phase) * 0.25), gatherLocal);
    // Swirl during magnetic pull
    float swirl = sin(gatherLocal * 3.14159) * (1.2 + seed);
    gathered.xz = rot2d(swirl) * gathered.xz;

    // 3. Portrait reconstruction
    float formLocal = clamp((uForm - seed * 0.24) / 0.76, 0.0, 1.0);
    formLocal = easeInOutCubic(formLocal);
    vec3 formed = mix(gathered, position, formLocal);

    // Subtle living breath when portrait is revealed
    formed.z += sin(uTime * 1.4 + position.x * 2.0 + position.y * 2.0) * 0.015 * formLocal;

    // 4. Particle explosion outward
    float expLocal = clamp((uExplode - seed * 0.2) / 0.8, 0.0, 1.0);
    expLocal = easeInOutCubic(expLocal);
    vec3 dir = normalize(position + vec3((seed - 0.5) * 0.6, (fract(seed * 7.3) - 0.5) * 0.6, 0.4));
    vec3 explodedPos = formed + dir * expLocal * (2.2 + seed * 1.8);
    explodedPos.xz = rot2d(expLocal * (seed - 0.5) * 2.2) * explodedPos.xz;

    // Blend seamlessly back toward floating atom positions at the end of explosion
    vec3 finalPos = mix(explodedPos, atom, smoothstep(0.55, 1.0, expLocal));

    // Interactive cursor attraction / repulsion
    if (uMouseActive > 0.01) {
      vec2 toParticle = finalPos.xy - uMouse * 1.75;
      float dist = length(toParticle);
      float radius = 0.65;
      if (dist < radius && dist > 0.001) {
        float force = (1.0 - dist / radius);
        force = force * force * 0.32 * uMouseActive;
        finalPos.xy += normalize(toParticle) * force;
        finalPos.z += force * 0.45;
      }
    }

    vec4 mvPosition = modelViewMatrix * vec4(finalPos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Dynamic color: glowing cyan/blue/violet in atom & explosion states -> real photo RGB in portrait state
    float portraitMix = formLocal * (1.0 - smoothstep(0.0, 0.45, expLocal));
    vec3 rimTint = mix(aColor, vec3(0.22, 0.74, 0.97), aEdge * 0.38);
    vColor = mix(aEnergyColor, rimTint, portraitMix);

    vGlow = 1.0 - portraitMix * 0.75;
    vAlpha = mix(0.92, 0.98, portraitMix) * (1.0 - smoothstep(0.75, 1.0, expLocal) * 0.15);

    float energyScale = mix(1.55, 1.0, portraitMix);
    float ptSize = uBaseSize * sizeMul * energyScale * uPixelRatio * (1.0 / -mvPosition.z);
    gl_PointSize = clamp(ptSize, 1.2, 16.0);
  }
`;

export const atomFragmentShader = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  varying float vGlow;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;

    // Crisp bright core + soft bloom halo
    float core = smoothstep(0.48, 0.08, d);
    float halo = exp(-d * (6.5 - vGlow * 2.5));
    float strength = mix(core, halo, vGlow * 0.6);

    gl_FragColor = vec4(vColor * (1.0 + vGlow * 0.35), strength * vAlpha);
  }
`;
