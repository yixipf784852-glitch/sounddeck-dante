// Eclipse Relic celestial layer for ÅMARA reader stage (2080 × 1188).
// Preserves 100% of the original hand-painted #83 bronze astrolabe artwork,
// adding refined engraved brass compass scales, irregular broken astrolabe arcs,
// counter-tilted elliptical orbits, radial solar ruler rays, drifting gold-leaf
// chips, and a restrained diamond-ring eclipse star drawn directly from the
// floating widget's (plate.js / mini.js) visual vocabulary.

const VERT = `
attribute vec2 aPos;
varying vec2 vClip;
void main() {
  vClip = aPos;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

// Pass 1: Premultiplied normal-over engraved antique-bronze & gilt filigree
// (etched compass scale, irregular broken arcs, solar ruler rays, tilted orbits,
// orbiting bronze-gold diamond markers, and drifting gold-leaf shards).
const ETCH_FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

varying vec2 vClip;
uniform vec4 uView;    // [sx, sy, ox, oy]
uniform vec2 uTarget;  // framebuffer (w, h)
uniform vec2 uCenter;  // live #83 astrolabe center in stage px
uniform float uSpin;   // damped continuous playback angle (rad)
uniform float uGlow;   // 0..1 music energy / chorus warmth
uniform float uTime;   // calm ambient phase (rad)
uniform float uPulse;  // 0..1 page-turn / track-change impulse

const float PI = 3.14159265359;
const float TAU = 6.28318530718;

float stroke(float d, float halfW, float aa) {
  return 1.0 - smoothstep(halfW - aa, halfW + aa, abs(d));
}

// Irregular calligraphic broken-arc mask inspired by plate.js sd-amr-scales
float brokenArc(float a, float seed) {
  float u = fract(a / TAU + seed);
  float m1 = smoothstep(0.00, 0.012, u) * (1.0 - smoothstep(0.21, 0.225, u));
  float m2 = smoothstep(0.29, 0.302, u) * (1.0 - smoothstep(0.62, 0.635, u));
  float m3 = smoothstep(0.66, 0.672, u) * (1.0 - smoothstep(0.71, 0.722, u));
  float m4 = smoothstep(0.77, 0.785, u) * (1.0 - smoothstep(0.93, 0.945, u));
  return clamp(m1 + m2 + m3 + m4, 0.0, 1.0);
}

// Distance to an axis-aligned ellipse approximated accurately in pixel space
float ellipseDist(vec2 p, vec2 ab) {
  vec2 q = p / ab;
  float k0 = length(q);
  if (k0 < 1e-4) return min(ab.x, ab.y);
  float k1 = length(q / ab);
  return k0 * (k0 - 1.0) / max(k1, 1e-5);
}

vec2 rot2(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}

// Composite premultiplied straight color (rgb, a) over accumulator (acc.rgb, acc.a)
void over(inout vec4 acc, vec3 rgb, float a) {
  a = clamp(a, 0.0, 1.0);
  if (a <= 0.0005) return;
  acc.rgb = rgb * a + acc.rgb * (1.0 - a);
  acc.a = a + acc.a * (1.0 - a);
}

void main() {
  vec2 stage = (vClip - uView.zw) / uView.xy;
  float px = 2.0 / (uTarget.x * abs(uView.x));
  float aa = max(0.85, px * 1.15);

  vec2 p = stage - uCenter;
  float r = length(p);
  // Early out well outside the astrolabe relic zone (saves >60% fragment cost)
  if (r > 700.0) discard;

  float ang = atan(p.y, p.x); // -PI..PI
  vec4 acc = vec4(0.0);

  // Palette lifted directly from plate.js (antique copper-umber + muted engraved gilt)
  vec3 umber  = vec3(0.365, 0.231, 0.141); // #5d3b24 engraved sepia-bronze
  vec3 copper = vec3(0.585, 0.380, 0.215); // #956137 warm aged copper
  vec3 gilt   = vec3(0.790, 0.565, 0.320); // #c99052 muted antique gold leaf
  vec3 ivory  = vec3(0.955, 0.835, 0.625); // #f4d59f sunlit rim highlight

  // Subtle spatial directional copper sheen matching upper-left studio light
  float lightBias = clamp(0.55 - 0.45 * (p.x * 0.58 + p.y * 0.62) / max(r, 120.0), 0.0, 1.0);
  vec3 lineTone = mix(umber, copper, lightBias * 0.72 + uGlow * 0.18);
  vec3 goldTone = mix(copper, gilt, 0.50 + 0.50 * lightBias);

  // Fade outer effects gently on the far right (x > 1180) so typography stays spotless
  float rightFade = 1.0 - smoothstep(1120.0, 1340.0, stage.x);
  float active = 0.36 + 0.64 * uGlow;

  // -------------------------------------------------------------------------
  // 1. Outer Engraved Compass Scale & Fine Dotted Bead Track (sd-amr-scales)
  // -------------------------------------------------------------------------
  float aOut = ang - uSpin * 0.14;
  // Main hairline ring at R = 562
  float cMain = stroke(r - 562.0, 1.05 * aa, aa);
  float cArc = brokenArc(aOut, 0.08);
  over(acc, lineTone, cMain * (0.26 + 0.42 * cArc) * active * rightFade);

  // Fine dotted bead scale track at R = 577 (like plate.js stroke-dasharray="1 3.9")
  if (abs(r - 577.0) < 6.0 * aa) {
    float nDots = 168.0;
    float dCell = abs(fract(aOut / TAU * nDots + 0.5) - 0.5) * (TAU * 577.0 / nDots);
    float dotM = (1.0 - smoothstep(0.95 * aa, 1.85 * aa, length(vec2(r - 577.0, dCell))));
    float arcMask = brokenArc(aOut, 0.31);
    over(acc, goldTone, dotM * (0.20 + 0.42 * arcMask) * active * rightFade);
  }

  // 72 engraved compass graduation ticks around R = 562 (every 6th tick is a major diamond notch)
  if (r > 546.0 && r < 600.0) {
    float nTicks = 72.0;
    float tIdx = floor(fract(aOut / TAU + 0.5 / nTicks) * nTicks);
    float isMajor = step(5.5, mod(tIdx + 0.5, 6.0));
    float dAng = abs(fract(aOut / TAU * nTicks + 0.5) - 0.5) * (TAU * r / nTicks);
    float halfLen = isMajor > 0.5 ? 11.5 : 5.2;
    float tickR = 1.0 - smoothstep(halfLen - aa, halfLen + aa, abs(r - 562.0));
    float tickW = stroke(dAng, (isMajor > 0.5 ? 1.15 : 0.68) * aa, aa);
    over(acc, isMajor > 0.5 ? goldTone : lineTone, tickR * tickW * (isMajor > 0.5 ? 0.54 : 0.30) * active * rightFade);

    // Subtle 4-point diamond pip outside major 12-hour compass points (R = 589)
    if (isMajor > 0.5 && abs(r - 589.0) < 8.0) {
      float diam = abs(r - 589.0) * 0.9 + dAng * 1.3;
      float dPip = 1.0 - smoothstep(4.2 - aa, 4.2 + aa, diam);
      over(acc, mix(gilt, ivory, 0.32 * uGlow), dPip * (0.42 + 0.36 * uGlow) * rightFade);
    }
  }

  // Counter-rotating outer calligraphic broken arc at R = 602
  float aOuter2 = ang + uSpin * 0.095;
  float cOuter2 = stroke(r - 602.0, 0.72 * aa, aa) * brokenArc(aOuter2, 0.62);
  over(acc, lineTone, cOuter2 * (0.24 + 0.30 * uGlow) * rightFade);

  // -------------------------------------------------------------------------
  // 2. Delicate Radial Solar Ruler Rays along Upper-Left Sunlit Rim (sd-amr-rays)
  // -------------------------------------------------------------------------
  if (r > 536.0 && r < 596.0) {
    // Upper-left sunlit sector matching plate.js (~145 deg .. 235 deg -> -2.95..-1.55 rad)
    float sector = smoothstep(-3.05, -2.65, ang) * (1.0 - smoothstep(-1.65, -1.25, ang));
    if (sector > 0.005) {
      float aRay = ang - uSpin * 0.04;
      float nRays = 96.0;
      float idx = floor(fract(aRay / TAU + 0.5 / nRays) * nRays);
      float dArc = abs(fract(aRay / TAU * nRays + 0.5) - 0.5) * (TAU * r / nRays);
      float h = fract(sin(idx * 78.233) * 43758.5453);
      float longRay = step(5.5, mod(idx, 6.0));
      float rStart = 541.0 + fract(idx * 0.37) * 4.0;
      float rLen = 11.0 + h * 13.0 + longRay * 18.0 * (0.72 + 0.28 * uGlow);
      float inLen = smoothstep(rStart - aa, rStart + aa, r) * (1.0 - smoothstep(rStart + rLen - aa, rStart + rLen + aa, r));
      float rayW = stroke(dArc, (longRay > 0.5 ? 1.05 : 0.62) * aa, aa);
      over(acc, mix(copper, ivory, 0.42), sector * inLen * rayW * (0.28 + 0.42 * uGlow));
    }
  }

  // -------------------------------------------------------------------------
  // 3. Counter-Tilted Elliptical Relic Orbits (sd-amr-band & sd-amr-echo)
  // -------------------------------------------------------------------------
  // Orbit A: Primary inclined hairline ellipse aligned with polar axis (-22 deg)
  {
    float tiltA = -0.385 + 0.025 * sin(uSpin * 0.32);
    vec2 q = rot2(p, -tiltA);
    vec2 ab = vec2(614.0, 208.0);
    float dE = ellipseDist(q, ab);
    float eAng = atan(q.y / ab.y, q.x / ab.x);
    // Double hairline + subtle dotted interior track (sd-amr-band DNA!)
    float lineA = stroke(dE, 1.08 * aa, aa);
    float arcA = 0.34 + 0.66 * brokenArc(eAng - uSpin * 0.22, 0.14);
    float vanishA = 0.48 + 0.52 * smoothstep(-0.8, 0.8, sin(eAng - 0.5));
    over(acc, mix(copper, gilt, 0.42), lineA * arcA * vanishA * (0.30 + 0.42 * uGlow) * rightFade);

    // Whisper-thin companion parallel echo track (+8px outward)
    float lineA2 = stroke(dE - 8.0, 0.62 * aa, aa) * brokenArc(eAng + uSpin * 0.12, 0.52);
    over(acc, lineTone, lineA2 * vanishA * (0.20 + 0.26 * uGlow) * rightFade);

    // Fine beaded ticks along Orbit A
    if (abs(dE + 6.0) < 5.0 * aa) {
      float nB = 108.0;
      float dB = abs(fract((eAng - uSpin * 0.22) / TAU * nB + 0.5) - 0.5) * (TAU * 420.0 / nB);
      float bead = 1.0 - smoothstep(0.85 * aa, 1.65 * aa, length(vec2(dE + 6.0, dB)));
      over(acc, gilt, bead * vanishA * (0.20 + 0.36 * uGlow) * rightFade);
    }

    // Orbiting sculpted miniature 12-ray sun seal marker along Orbit A (sd-amr-sun motif!)
    float mAng = 0.55 + uSpin * 0.52;
    vec2 mPos = vec2(cos(mAng) * ab.x, sin(mAng) * ab.y);
    vec2 md = q - mPos;
    float dm = length(md);
    if (dm < 20.0) {
      float ma = atan(md.y, md.x) - uSpin * 0.8;
      float petal = 0.5 + 0.5 * cos(ma * 12.0);
      float rayR = 7.5 + 6.5 * pow(petal, 2.2);
      float sealM = 1.0 - smoothstep(rayR - aa, rayR + aa, dm);
      float discM = 1.0 - smoothstep(6.2 - aa, 6.2 + aa, dm);
      float rimM = stroke(dm - 6.8, 0.85 * aa, aa);
      float coreM = 1.0 - smoothstep(2.6 - aa, 2.6 + aa, dm);
      over(acc, mix(copper, gilt, 0.55), sealM * (0.55 + 0.35 * uGlow) * rightFade);
      over(acc, umber, discM * 0.86 * rightFade);
      over(acc, mix(gilt, ivory, 0.5), rimM * 0.88 * rightFade);
      over(acc, ivory, coreM * (0.72 + 0.28 * uGlow) * rightFade);
    }
  }

  // Orbit B: Counter-tilted broken-arc echo ellipse (+30 deg, sd-amr-echo)
  {
    float tiltB = 0.52 - 0.03 * cos(uSpin * 0.28);
    vec2 q = rot2(p, -tiltB);
    vec2 ab = vec2(552.0, 174.0);
    float dE = ellipseDist(q, ab);
    float eAng = atan(q.y / ab.y, q.x / ab.x);
    float lineB = stroke(dE, 0.92 * aa, aa) * brokenArc(eAng + uSpin * 0.28, 0.41);
    over(acc, lineTone, lineB * (0.25 + 0.38 * uGlow) * rightFade);

    // Counter-orbiting miniature gold diamond marker along Orbit B
    float mAng = 2.65 - uSpin * 0.68;
    vec2 mPos = vec2(cos(mAng) * ab.x, sin(mAng) * ab.y);
    vec2 md = q - mPos;
    float dDiam = abs(md.x) + abs(md.y);
    if (dDiam < 13.0) {
      float fillD = 1.0 - smoothstep(5.8 - aa, 5.8 + aa, dDiam);
      float rimD = stroke(dDiam - 6.4, 0.90 * aa, aa);
      over(acc, umber, fillD * 0.82 * rightFade);
      over(acc, mix(gilt, ivory, 0.55), rimD * 0.90 * rightFade);
    }
  }

  // -------------------------------------------------------------------------
  // 4. Drifting Antique-Gold Leaf Chips (sd-amr-chips, active during playback)
  // -------------------------------------------------------------------------
  if (uGlow > 0.03) {
    for (int i = 0; i < 14; i++) {
      float fi = float(i);
      float baseA = fi * 0.4488 + 0.19 * sin(fi * 3.1);
      float aChip = baseA + uSpin * (0.11 + mod(fi, 4.0) * 0.035);
      float rChip = 425.0 + mod(fi * 67.0, 210.0) + 14.0 * sin(uTime * 0.7 + fi * 1.9);
      vec2 cp = vec2(cos(aChip), sin(aChip)) * rChip;
      vec2 dp = p - cp;
      if (dot(dp, dp) < 120.0) {
        vec2 rp = rot2(dp, fi * 1.24 + uSpin * 0.8);
        // Tiny asymmetric gold-leaf shard matching mini.js chips
        float sz = 3.0 + mod(fi, 3.0) * 1.1;
        float dShard = max(abs(rp.x) * 0.75 + abs(rp.y) * 1.25 - sz, -rp.x - sz * 0.8);
        float mShard = 1.0 - smoothstep(-aa * 0.5, aa * 0.8, dShard);
        float tw = 0.52 + 0.48 * sin(uTime * 1.9 + fi * 2.3);
        over(acc, mix(copper, ivory, 0.45 + 0.35 * tw), mShard * tw * uGlow * 0.72 * rightFade);
      }
    }
  }

  // -------------------------------------------------------------------------
  // 5. Subtle Page-Turn / Track-Change Golden Compass Arc Pulse
  // -------------------------------------------------------------------------
  if (uPulse > 0.005) {
    float rP = 562.0 + 16.0 * uPulse;
    float pRing = stroke(r - rP, 1.3 * aa, aa);
    over(acc, mix(gilt, ivory, 0.55), pRing * uPulse * 0.45 * rightFade);
  }

  if (acc.a <= 0.002) discard;
  gl_FragColor = acc;
}`;

// Pass 2: Restrained Additive Sunlit Gilt Glints
// - Diamond-ring eclipse star (sd-amr-eclipseStar) gliding subtly along the
//   sunlit upper-left bronze rim of #83, scaling gently with music heat!
// - Whisper-soft orbital starlight tails behind the two orbiting markers.
const GLINT_FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif

varying vec2 vClip;
uniform vec4 uView;
uniform vec2 uTarget;
uniform vec2 uCenter;
uniform float uSpin;
uniform float uGlow;
uniform float uTime;
uniform float uPulse;

const float TAU = 6.28318530718;

vec2 rot2(vec2 p, float a) {
  float c = cos(a), s = sin(a);
  return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
}

// Crisp needle-like 4-point celestial sparkle (matches sd-amr-sparkle)
float sparkle4(vec2 q, float sx, float sy, float coreR) {
  vec2 aq = abs(q);
  float rayV = exp(-aq.x * 0.85) * exp(-aq.y / sy);
  float rayH = exp(-aq.y * 0.95) * exp(-aq.x / sx);
  float diag = exp(-abs(aq.x - aq.y) * 0.75) * exp(-(aq.x + aq.y) / (sx * 0.28)) * 0.35;
  float core = exp(-dot(q, q) / (coreR * coreR));
  return clamp(rayV * 0.85 + rayH * 0.72 + diag + core, 0.0, 1.4);
}

void main() {
  vec2 stage = (vClip - uView.zw) / uView.xy;
  vec2 p = stage - uCenter;
  if (length(p) > 680.0) discard;

  float rightFade = 1.0 - smoothstep(1120.0, 1340.0, stage.x);
  vec3 addCol = vec3(0.0);

  // 1. Diamond-Ring Eclipse Star on the sunlit upper-left outer bronze rim
  //    (mirrors plate.js sd-amr-eclipseStar, comfortably framed at ~-150 deg along #83 rim)
  {
    float sAng = -2.62 + 0.13 * sin(uSpin * 0.38) - 0.06 * uPulse;
    float sRad = 516.0;
    vec2 sp = vec2(cos(sAng), sin(sAng)) * sRad;
    vec2 d = p - sp;
    float dist = length(d);
    if (dist < 140.0) {
      float heat = 0.25 + 0.75 * uGlow + 0.35 * uPulse;
      float scale = 0.78 + 0.36 * uGlow + 0.18 * uPulse;
      vec2 ds = d / scale;
      float h1 = exp(-dist * dist / (24.0 * 24.0 * scale * scale));
      float h2 = exp(-dist * dist / (66.0 * 66.0 * scale * scale));
      vec3 halo = vec3(1.00, 0.89, 0.62) * h1 * 0.36 + vec3(0.95, 0.52, 0.18) * h2 * 0.17;
      float spk = sparkle4(ds, 48.0, 28.0, 4.4);
      vec3 star = mix(vec3(1.00, 0.78, 0.44), vec3(1.00, 0.96, 0.86), clamp(spk, 0.0, 1.0)) * spk * 0.56;
      addCol += (halo + star) * heat;
    }
  }

  // 2. Soft Luminous Glints & Vanishing Arc Trails on Orbit A & Orbit B Markers
  if (uGlow > 0.04 || uPulse > 0.01) {
    float tiltA = -0.385 + 0.025 * sin(uSpin * 0.32);
    vec2 q = rot2(p, -tiltA);
    vec2 ab = vec2(614.0, 208.0);
    float mAng = 0.55 + uSpin * 0.52;
    vec2 mPos = vec2(cos(mAng) * ab.x, sin(mAng) * ab.y);
    vec2 dm = q - mPos;
    float dLen = length(dm);
    if (dLen < 75.0) {
      float spk = sparkle4(dm, 19.0, 14.0, 3.5);
      float aura = exp(-dLen * dLen / (28.0 * 28.0));
      addCol += (vec3(1.0, 0.82, 0.48) * aura * 0.25 + vec3(1.0, 0.94, 0.78) * spk * 0.46) * (uGlow * 0.85 + uPulse * 0.5) * rightFade;
    }
    float dEll = abs(length(q / ab) - 1.0) * 320.0;
    if (dEll < 6.5) {
      float eAng = atan(q.y / ab.y, q.x / ab.x);
      float behind = fract((mAng - eAng) / TAU);
      float tail = (1.0 - smoothstep(0.0, 0.16 + 0.06 * uGlow, behind)) * smoothstep(0.0, 0.008, behind);
      float w = exp(-dEll * dEll * 0.42);
      addCol += vec3(0.96, 0.68, 0.32) * tail * w * (0.34 * uGlow + 0.24 * uPulse) * rightFade;
    }

    // Orbit B counter-orbiting diamond pinpoint glint
    float tiltB = 0.52 - 0.03 * cos(uSpin * 0.28);
    vec2 qb = rot2(p, -tiltB);
    vec2 abb = vec2(552.0, 174.0);
    float mbAng = 2.65 - uSpin * 0.68;
    vec2 mbPos = vec2(cos(mbAng) * abb.x, sin(mbAng) * abb.y);
    vec2 dmb = qb - mbPos;
    float dmbLen = length(dmb);
    if (dmbLen < 55.0) {
      float spkB = sparkle4(dmb, 14.0, 11.0, 2.8);
      addCol += vec3(1.0, 0.90, 0.68) * spkB * 0.36 * uGlow * rightFade;
    }
  }

  float lum = max(addCol.r, max(addCol.g, addCol.b));
  if (lum <= 0.002) discard;
  gl_FragColor = vec4(addCol, 0.0);
}`;

function compile(gl, vsSrc, fsSrc, uniforms) {
  const mk = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, mk(gl.VERTEX_SHADER, vsSrc));
  gl.attachShader(prog, mk(gl.FRAGMENT_SHADER, fsSrc));
  gl.bindAttribLocation(prog, 0, 'aPos');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
  const loc = {};
  for (const u of uniforms) loc[u] = gl.getUniformLocation(prog, u);
  return { prog, loc };
}

export class EclipseRelic {
  constructor(gl) {
    this.gl = gl;
    const uniforms = ['uView', 'uTarget', 'uCenter', 'uSpin', 'uGlow', 'uTime', 'uPulse'];
    this.etch = compile(gl, VERT, ETCH_FRAG, uniforms);
    this.glint = compile(gl, VERT, GLINT_FRAG, uniforms);
    this.quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  }

  draw(viewTransform, targetW, targetH, cx, cy, pose) {
    const gl = this.gl;
    const spin = pose.WheelSpin ?? 0;
    const glow = pose.WheelGlow ?? 0;
    const pulse = pose.WheelPulse ?? 0;
    const time = (pose.Orbit ?? 0) * 3.14 + spin * 0.65;

    gl.disable(gl.SCISSOR_TEST);
    gl.disable(gl.CULL_FACE);
    gl.disable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.quad);
    gl.enableVertexAttribArray(0);
    gl.disableVertexAttribArray(1);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const setUniforms = (loc) => {
      gl.uniform4f(loc.uView, viewTransform[0], viewTransform[1], viewTransform[2], viewTransform[3]);
      gl.uniform2f(loc.uTarget, targetW, targetH);
      gl.uniform2f(loc.uCenter, cx, cy);
      gl.uniform1f(loc.uSpin, spin);
      gl.uniform1f(loc.uGlow, glow);
      gl.uniform1f(loc.uTime, time);
      gl.uniform1f(loc.uPulse, pulse);
    };

    // Pass 1: Engraved bronze-and-gilt filigree (premultiplied normal over)
    gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(this.etch.prog);
    setUniforms(this.etch.loc);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // Pass 2: Restrained luminous diamond-ring eclipse star & orbital trail (additive)
    gl.blendFuncSeparate(gl.ONE, gl.ONE, gl.ZERO, gl.ONE);
    gl.useProgram(this.glint.prog);
    setUniforms(this.glint.loc);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    gl.enable(gl.SCISSOR_TEST);
  }

  dispose() {
    const gl = this.gl;
    if (!gl) return;
    if (this.quad) { gl.deleteBuffer(this.quad); this.quad = null; }
    if (this.etch) { gl.deleteProgram(this.etch.prog); this.etch = null; }
    if (this.glint) { gl.deleteProgram(this.glint.prog); this.glint = null; }
  }
}
