/* ==========================================================================
   AIO2O — 3D Knowledge Quantization Lattice Engine (60fps HiDPI Canvas)
   - True 3D perspective projection, geodesic meridians & 380 physics particles
   - Live physical state transitions: 00 Entropy <-> 01 Quantized <-> 02 Machine
   - Smooth 3D drag/touch inertia, auto-focus vertex rotation & leader callouts
   - Zero-Hallucination Grounded Q&A & Live Machine File Preview
   ========================================================================== */

(() => {
  'use strict';

  // Official AIO2O Vector Wordmark Path2D Cache (436.13 x 71.71) for infinite-res canvas core
  const AIO2O_LOGO_PATHS = [
    'M390.07,71.5c-30.68,0-46.06-11-46.06-35.67S359.39.26,390.07.26s46.06,10.93,46.06,35.57S420.74,71.5,390.07,71.5Zm0-61.85c-24.32,0-35,6.8-35,26.18s10.66,26.29,35,26.29,35-6.9,35-26.29S414.38,9.65,390.07,9.65Z',
    'M254.35,70.37V49.58c0-12.6,8.52-18.69,24.11-18.69h30c11,0,15.8-3.67,15.8-10.39,0-8.19-7.28-10.71-21.44-10.71H258.35L265.53.13h41.86c19.79,0,27.49,8.09,27.49,19.74s-7.39,19.42-25.44,19.42h-30c-9.43,0-14.36,3.05-14.36,10.19V60.82H335.9l-7.18,9.55Z',
    'M199.57,71.5c-30.67,0-46.06-11-46.06-35.67S168.9.26,199.57.26s46.06,10.93,46.06,35.57S230.25,71.5,199.57,71.5Zm0-61.85c-24.31,0-35,6.8-35,26.18s10.67,26.29,35,26.29,35-6.9,35-26.29S223.89,9.65,199.57,9.65Z',
    'M28.62,70.37,35.39,61h47.8L51.6,13.15,13.13,70.37H0L44.52,4.7A8.8,8.8,0,0,1,51.8.47,8.63,8.63,0,0,1,59.09,4.7L103,70.37Z',
    'M107,53.77l11.38,17.94c.17-22.16,0-44.37.08-66.51h0V4.8c0-2.86-2.69-4.84-5.83-4.8S107,2,107,4.83'
  ].map((d) => new Path2D(d));

  const ENTROPY_FRAGMENTS = [
    '“혁신적인 글로벌 AI...”',
    '“최고의 기술력으로...”',
    '“미래 가치를 선도...”',
    '“다양한 기업과 함께...”',
    '“차세대 플랫폼...”',
    '“비즈니스 극대화...”',
    'UNVERIFIED_CLAIM',
    'NO_CITATION_FOUND'
  ];

  // Deterministic pseudo-random generator for clean reproducible 3D topology
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Application State
  const state = {
    data: null,
    theme: 'dark', // 'dark' (Obsidian default) | 'light' (Archival Paper)
    mode: 'quantized', // 'entropy' | 'quantized' | 'machine'
    activeAxis: 'all',
    selectedIdx: -1, // -1 = Core AIO2O, 0..17 = quanta index
    hoveredIdx: -1,

    // 3D Camera & Physics
    rotY: 0.42,
    rotX: 0.22,
    velY: 0.0024,
    velX: 0,
    targetRotY: null,
    targetRotX: null,
    dragging: false,
    dragMoved: false,
    lastPtrX: 0,
    lastPtrY: 0,
    mouseNdcX: 0,
    mouseNdcY: 0,

    // Quantization morph factor: 0 = chaos noise, 1 = crisp 3D geodesic lattice
    // Starts at 0.12 on load so user immediately witnesses physical crystallization!
    quantMorph: 0.12,
    quantVel: 0,
    quantTarget: 1.0,

    // 3D Geometry Pools
    particles: [],
    vertices: [],
    constellationEdges: [],
    pulses: [],
    projectedVertices: [],

    // Canvas metrics
    width: 600,
    height: 500,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    time: 0
  };

  const dom = {};
  let ctx = null;

  // =========================================================================
  // 3D MATH & PROJECTION
  // =========================================================================
  function rotate3D(x, y, z, rx, ry) {
    // Rotate around Y
    const cy = Math.cos(ry);
    const sy = Math.sin(ry);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
    // Rotate around X
    const cx = Math.cos(rx);
    const sx = Math.sin(rx);
    const y2 = y * cx - z1 * sx;
    const z2 = y * sx + z1 * cx;
    return { x: x1, y: y2, z: z2 };
  }

  function project(p, cx, cy, radius, fov = 3.2) {
    const depth = fov / (fov - p.z);
    return {
      sx: cx + p.x * radius * depth,
      sy: cy + p.y * radius * depth,
      z: p.z,
      scale: depth
    };
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function normalizeAngleDelta(target, current) {
    let diff = (target - current) % (Math.PI * 2);
    if (diff > Math.PI) diff -= Math.PI * 2;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return diff;
  }

  // =========================================================================
  // BUILD 3D QUANTIZATION GEOMETRY (18 Fibonacci Vertices + 360 Lattice Particles)
  // =========================================================================
  function build3DTopology() {
    const rand = mulberry32(20261211);
    const quanta = state.data.quanta;
    const n = quanta.length;

    // 1. Place 18 Verified Fact Vertices cleanly on a Fibonacci Sphere
    // Grouped gently by domain sector for coherent geodesic constellations
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    state.vertices = quanta.map((q, i) => {
      const y = 1 - (i / (n - 1)) * 1.56 - 0.22; // Keep clear of exact poles (-0.78..+0.78)
      const rAtY = Math.sqrt(Math.max(0.05, 1 - y * y));
      const theta = goldenAngle * i * 1.65;
      const lx = Math.cos(theta) * rAtY;
      const lz = Math.sin(theta) * rAtY;

      // Scattered entropy coordinates (wild diffuse cloud)
      const cRad = 0.55 + rand() * 1.15;
      const cPhi = Math.acos(2 * rand() - 1);
      const cTheta = rand() * Math.PI * 2;
      const cx = cRad * Math.sin(cPhi) * Math.cos(cTheta);
      const cy = cRad * Math.sin(cPhi) * Math.sin(cTheta);
      const cz = cRad * Math.cos(cPhi);

      return {
        idx: i,
        q,
        domainObj: state.data.domains.find((d) => d.id === q.domain),
        lattice: { x: lx, y, z: lz },
        chaos: { x: cx, y: cy, z: cz },
        driftPhase: rand() * Math.PI * 2,
        driftSpeed: 0.4 + rand() * 0.7
      };
    });

    // 2. Build Geodesic Constellation Edges (connect same-domain vertices + nearest neighbors)
    state.constellationEdges = [];
    for (let i = 0; i < state.vertices.length; i++) {
      const a = state.vertices[i];
      // Connect to same-domain peers
      for (let j = i + 1; j < state.vertices.length; j++) {
        const b = state.vertices[j];
        const dist = Math.hypot(
          a.lattice.x - b.lattice.x,
          a.lattice.y - b.lattice.y,
          a.lattice.z - b.lattice.z
        );
        if (a.q.domain === b.q.domain || dist < 0.76) {
          state.constellationEdges.push({
            a: i,
            b: j,
            sameDomain: a.q.domain === b.q.domain,
            domain: a.q.domain
          });
        }
      }
    }

    // 3. Build 360 Precision Micro-Quanta Particles
    // 240 snap onto geodesic sphere lattice; 120 snap onto 3 orthogonal astrolabe calibration rings
    state.particles = [];
    const totalP = 360;
    for (let i = 0; i < totalP; i++) {
      let lx, ly, lz, ringType = 0;
      if (i < 240) {
        const k = i;
        const py = 1 - (k / 239) * 2;
        const rr = Math.sqrt(Math.max(0, 1 - py * py));
        const th = goldenAngle * k;
        const shellR = i % 5 === 0 ? 0.62 : 1.0;
        lx = Math.cos(th) * rr * shellR;
        ly = py * shellR;
        lz = Math.sin(th) * rr * shellR;
      } else {
        const k = i - 240;
        const ang = (k / 40) * Math.PI * 2;
        const rRing = 1.14;
        if (k < 40) {
          // Equatorial ring
          lx = Math.cos(ang) * rRing;
          ly = 0;
          lz = Math.sin(ang) * rRing;
          ringType = 1;
        } else if (k < 80) {
          // Tilted meridian ring A
          lx = Math.cos(ang) * rRing;
          ly = Math.sin(ang) * rRing * 0.86;
          lz = Math.sin(ang) * rRing * 0.50;
          ringType = 2;
        } else {
          // Tilted meridian ring B
          lx = Math.cos(ang) * rRing * 0.50;
          ly = Math.sin(ang) * rRing * 0.86;
          lz = Math.cos(ang) * rRing * 0.86;
          ringType = 3;
        }
      }

      // Entropy chaos positions
      const cr = 0.35 + rand() * 1.45;
      const cPhi = Math.acos(2 * rand() - 1);
      const cTh = rand() * Math.PI * 2;
      state.particles.push({
        lx, ly, lz,
        cx: cr * Math.sin(cPhi) * Math.cos(cTh),
        cy: cr * Math.sin(cPhi) * Math.sin(cTh),
        cz: cr * Math.cos(cPhi),
        ringType,
        phase: rand() * Math.PI * 2,
        speed: 0.35 + rand() * 0.85,
        size: ringType > 0 ? 1.15 : (rand() > 0.72 ? 1.65 : 1.05)
      });
    }

    // 4. Signal Pulses (Citation Photons firing from verified vertices into AIO2O core)
    state.pulses = [];
    for (let i = 0; i < 14; i++) {
      state.pulses.push({
        vertexIdx: i % state.vertices.length,
        t: rand(),
        speed: 0.0045 + rand() * 0.004
      });
    }
  }

  // Rotate camera smoothly so chosen vertex faces front-center
  function focusVertex3D(idx) {
    if (idx < 0 || !state.vertices[idx]) {
      state.targetRotY = null;
      state.targetRotX = null;
      return;
    }
    const v = state.vertices[idx].lattice;
    // Target rotY so rotated z is maximized (+front) and x ~ 0
    const desiredRotY = Math.atan2(v.x, v.z);
    const xzDist = Math.hypot(v.x, v.z);
    const desiredRotX = Math.max(-0.75, Math.min(0.75, Math.atan2(v.y, xzDist) * 0.75));
    state.targetRotY = desiredRotY;
    state.targetRotX = desiredRotX;
  }

  // =========================================================================
  // CANVAS RENDERING (Museum-Grade Architectural Optics)
  // =========================================================================
  function resizeCanvas() {
    const rect = dom.heroVisual.getBoundingClientRect();
    state.width = Math.max(260, Math.floor(rect.width));
    state.height = Math.max(220, Math.floor(rect.height));
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);

    dom.canvas.width = Math.floor(state.width * state.dpr);
    dom.canvas.height = Math.floor(state.height * state.dpr);
    dom.canvas.style.width = `${state.width}px`;
    dom.canvas.style.height = `${state.height}px`;
    ctx = dom.canvas.getContext('2d');
  }

  function getPalette() {
    if (state.theme === 'light') {
      if (state.mode === 'machine') {
        return {
          ink: [10, 10, 10],
          muted: [110, 109, 103],
          signal: [10, 10, 10],
          pillBg: 'rgba(244, 243, 238, 0.95)',
          pillBorder: 'rgba(10, 10, 10, 0.28)',
          coreBg: '#eeede7'
        };
      }
      if (state.mode === 'entropy') {
        return {
          ink: [13, 13, 12],
          muted: [138, 136, 128],
          signal: [185, 28, 28],
          pillBg: 'rgba(246, 245, 240, 0.94)',
          pillBorder: 'rgba(13, 13, 12, 0.16)',
          coreBg: '#f2f1ec'
        };
      }
      return {
        ink: [13, 13, 12],
        muted: [122, 120, 113],
        signal: [26, 68, 255],
        pillBg: 'rgba(246, 245, 240, 0.95)',
        pillBorder: 'rgba(13, 13, 12, 0.18)',
        coreBg: '#f6f5f0'
      };
    }

    // Obsidian Dark Theme (Default)
    if (state.mode === 'machine') {
      return {
        ink: [255, 255, 255],
        muted: [132, 131, 125],
        signal: [244, 243, 238],
        pillBg: 'rgba(8, 8, 11, 0.94)',
        pillBorder: 'rgba(255, 255, 255, 0.28)',
        coreBg: '#050507'
      };
    }
    if (state.mode === 'entropy') {
      return {
        ink: [244, 243, 238],
        muted: [122, 120, 114],
        signal: [224, 82, 82],
        pillBg: 'rgba(13, 12, 14, 0.92)',
        pillBorder: 'rgba(244, 243, 238, 0.16)',
        coreBg: '#090809'
      };
    }
    return {
      ink: [244, 243, 238],
      muted: [134, 133, 126],
      signal: [216, 168, 94],
      pillBg: 'rgba(13, 13, 17, 0.94)',
      pillBorder: 'rgba(244, 243, 238, 0.20)',
      coreBg: '#08080a'
    };
  }

  function rgba(rgb, a) {
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${a.toFixed(3)})`;
  }

  function drawFrame() {
    if (!ctx || !state.data) return;
    const w = state.width;
    const h = state.height;
    const isMobile = w < 560;
    const pal = getPalette();

    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5;
    // Slight vertical offset on desktop to sit centered between top HUD and bottom axis bar
    const cy = isMobile ? h * 0.52 : h * 0.485;
    const radius = isMobile
      ? Math.min(w * 0.34, h * 0.36)
      : Math.min(w * 0.30, h * 0.355);

    const qm = Math.max(0, Math.min(1, state.quantMorph));
    const rx = state.rotX + (state.dragging ? 0 : state.mouseNdcY * 0.12);
    const ry = state.rotY + (state.dragging ? 0 : state.mouseNdcX * 0.16);

    // 1. ARCHITECTURAL CALIBRATION COMPASS BACKDROP (Fades in with quantization)
    if (qm > 0.08) {
      const outerR = radius * 1.24;
      ctx.save();
      ctx.strokeStyle = rgba(pal.ink, 0.085 * qm);
      ctx.lineWidth = 1;

      // Outer precision ring
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.stroke();

      // Equatorial hairline crosshairs extending softly beyond sphere
      ctx.beginPath();
      ctx.moveTo(cx - outerR - 18, cy);
      ctx.lineTo(cx - radius * 0.28, cy);
      ctx.moveTo(cx + radius * 0.28, cy);
      ctx.lineTo(cx + outerR + 18, cy);
      ctx.moveTo(cx, cy - outerR - 14);
      ctx.lineTo(cx, cy - radius * 0.28);
      ctx.moveTo(cx, cy + radius * 0.28);
      ctx.lineTo(cx, cy + outerR + 14);
      ctx.stroke();

      // Fine degree calibration ticks around outer bezel
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2 + state.rotY * 0.15;
        const major = i % 9 === 0;
        const r1 = outerR - (major ? 6 : 3);
        const r2 = outerR + (major ? 2 : 0);
        ctx.strokeStyle = rgba(pal.ink, (major ? 0.28 : 0.10) * qm);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. 3D GEODESIC MERIDIAN & LATITUDE ARCS (Clean scientific globe skeleton)
    if (qm > 0.15) {
      ctx.save();
      ctx.lineWidth = 0.75;
      // 6 Great-Circle Meridians
      for (let m = 0; m < 6; m++) {
        const phi = (m / 6) * Math.PI;
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const t = (s / 48) * Math.PI * 2;
          const x = Math.sin(t) * Math.cos(phi);
          const y = Math.cos(t);
          const z = Math.sin(t) * Math.sin(phi);
          const pr = project(rotate3D(x, y, z, rx, ry), cx, cy, radius);
          if (s === 0) ctx.moveTo(pr.sx, pr.sy);
          else ctx.lineTo(pr.sx, pr.sy);
        }
        ctx.strokeStyle = rgba(pal.ink, 0.065 * qm);
        ctx.stroke();
      }
      // 3 Latitude Parallels (-35deg, 0deg, +35deg)
      [-0.56, 0, 0.56].forEach((latY) => {
        const rLat = Math.sqrt(1 - latY * latY);
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const t = (s / 48) * Math.PI * 2;
          const pr = project(rotate3D(Math.cos(t) * rLat, latY, Math.sin(t) * rLat, rx, ry), cx, cy, radius);
          if (s === 0) ctx.moveTo(pr.sx, pr.sy);
          else ctx.lineTo(pr.sx, pr.sy);
        }
        ctx.strokeStyle = rgba(pal.ink, (latY === 0 ? 0.13 : 0.06) * qm);
        ctx.stroke();
      });
      ctx.restore();
    }

    // 3. PROJECT ALL 18 VERIFIED VERTICES
    state.projectedVertices = state.vertices.map((v) => {
      const drift = (1 - qm) * 0.18;
      const dx = Math.sin(state.time * v.driftSpeed + v.driftPhase) * drift;
      const dy = Math.cos(state.time * v.driftSpeed * 0.8 + v.driftPhase) * drift;
      const dz = Math.sin(state.time * 0.6 + v.driftPhase) * drift;

      const wx = lerp(v.chaos.x + dx, v.lattice.x, qm);
      const wy = lerp(v.chaos.y + dy, v.lattice.y, qm);
      const wz = lerp(v.chaos.z + dz, v.lattice.z, qm);

      const rot = rotate3D(wx, wy, wz, rx, ry);
      const pr = project(rot, cx, cy, radius);
      const axisMatch = state.activeAxis === 'all' || v.q.domain === state.activeAxis;
      const isSelected = state.selectedIdx === v.idx;
      const isHovered = state.hoveredIdx === v.idx;
      return { ...v, ...pr, axisMatch, isSelected, isHovered };
    });

    // 4. DRAW 360 MICRO-QUANTA PARTICLES (Morphing between chaos noise and 3D lattice)
    for (const p of state.particles) {
      const noiseAmp = (1 - qm) * 0.22;
      const nx = Math.sin(state.time * p.speed + p.phase) * noiseAmp;
      const ny = Math.cos(state.time * p.speed * 0.9 + p.phase) * noiseAmp;
      const nz = Math.sin(state.time * 0.5 + p.phase) * noiseAmp;

      const x = lerp(p.cx + nx, p.lx, qm);
      const y = lerp(p.cy + ny, p.ly, qm);
      const z = lerp(p.cz + nz, p.lz, qm);

      const pr = project(rotate3D(x, y, z, rx, ry), cx, cy, radius);
      const depthAlpha = Math.max(0.08, Math.min(0.62, (pr.z + 1.35) / 2.2));
      const dotR = p.size * pr.scale * (0.75 + qm * 0.25);

      ctx.fillStyle = p.ringType > 0 && state.mode !== 'entropy'
        ? rgba(pal.signal, depthAlpha * 0.55 * qm)
        : rgba(pal.ink, depthAlpha * (0.35 + (1 - qm) * 0.35));

      // Sharp square micro-dots (architectural precision vs blurry glow circles!)
      const sz = Math.max(1.1, dotR);
      ctx.fillRect(pr.sx - sz * 0.5, pr.sy - sz * 0.5, sz, sz);
    }

    // 5. DRAW CONSTELLATION & CORE ONTOLOGY EDGES
    if (qm > 0.12) {
      ctx.save();
      for (const edge of state.constellationEdges) {
        const pa = state.projectedVertices[edge.a];
        const pb = state.projectedVertices[edge.b];
        const active = (pa.axisMatch && pb.axisMatch) &&
          (state.selectedIdx === -1 || pa.isSelected || pb.isSelected);
        const avgZ = (pa.z + pb.z) * 0.5;
        const zAlpha = Math.max(0.05, (avgZ + 1.2) / 2.1);

        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.lineWidth = active && (pa.isSelected || pb.isSelected) ? 1.25 : 0.75;
        ctx.strokeStyle = (pa.isSelected || pb.isSelected)
          ? rgba(pal.signal, 0.72 * qm)
          : rgba(pal.ink, (active ? (edge.sameDomain ? 0.22 : 0.10) : 0.03) * zAlpha * qm);
        ctx.stroke();
      }

      // Radial Vectors from Active/Selected Vertices to Core AIO2O
      for (const pv of state.projectedVertices) {
        if (!pv.axisMatch) continue;
        const showCoreRay = pv.isSelected || pv.isHovered || (state.mode === 'machine' && pv.z > 0.15);
        if (!showCoreRay) continue;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(pv.sx, pv.sy);
        ctx.lineWidth = pv.isSelected ? 1.4 : 0.8;
        ctx.setLineDash(state.mode === 'machine' ? [3, 4] : []);
        ctx.strokeStyle = pv.isSelected
          ? rgba(pal.signal, 0.88 * qm)
          : rgba(pal.ink, 0.24 * qm);
        ctx.stroke();
        ctx.setLineDash([]);

        // In Machine Mode (02), print exact RDF Predicate along the active ray (avoid crowding on mobile!)
        const showPredicate = state.mode === 'machine' && (pv.isSelected || (!isMobile && pv.z > 0.58));
        if (showPredicate) {
          const mx = (cx + pv.sx) * 0.54;
          const my = (cy + pv.sy) * 0.54;
          const pred = pv.q.predicate.replace('schema:', '');
          ctx.font = '500 9px "JetBrains Mono", monospace';
          const tw = ctx.measureText(pred).width + 8;
          ctx.fillStyle = pal.coreBg;
          ctx.fillRect(mx - tw / 2, my - 7, tw, 14);
          ctx.strokeStyle = rgba(pal.ink, pv.isSelected ? 0.72 : 0.25);
          ctx.lineWidth = 0.75;
          ctx.strokeRect(mx - tw / 2, my - 7, tw, 14);
          ctx.fillStyle = rgba(pal.ink, pv.isSelected ? 0.96 : 0.72);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(pred, mx, my);
        }
      }
      ctx.restore();
    }

    // 6. TRAVELING CITATION PULSES (Verified Fact -> AIO2O Core)
    if (qm > 0.45) {
      for (const pulse of state.pulses) {
        const pv = state.projectedVertices[pulse.vertexIdx];
        if (!pv || !pv.axisMatch) continue;
        if (state.selectedIdx !== -1 && pv.idx !== state.selectedIdx && pv.q.domain !== state.vertices[state.selectedIdx].q.domain) {
          continue;
        }
        const px = lerp(pv.sx, cx, pulse.t);
        const py = lerp(pv.sy, cy, pulse.t);
        const fade = Math.sin(pulse.t * Math.PI);
        ctx.fillStyle = rgba(pal.signal, 0.85 * fade * qm);
        ctx.fillRect(px - 2, py - 2, 4, 4);
      }
    }

    // 7. CENTER ARCHITECTURAL NUCLEUS (Hollow Precision Crosshair Instrument)
    ctx.save();
    const coreR = isMobile ? 28 : 34;
    ctx.fillStyle = pal.coreBg;
    ctx.beginPath();
    ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = rgba(pal.ink, state.mode === 'entropy' ? 0.22 : 0.78);
    ctx.lineWidth = 1.25;
    ctx.setLineDash(state.mode === 'entropy' ? [3, 4] : []);
    ctx.beginPath();
    ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Rotating outer precision arc around nucleus
    if (qm > 0.2) {
      const arcStart = state.time * 0.35;
      ctx.strokeStyle = rgba(pal.signal, 0.85 * qm);
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR + 6, arcStart, arcStart + Math.PI * 0.42);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, coreR + 6, arcStart + Math.PI, arcStart + Math.PI * 1.42);
      ctx.stroke();
    }

    // Render Official Infinite-Res Vector AIO2O Wordmark inside the 3D Core Nucleus
    ctx.save();
    const logoTargetW = isMobile ? 42 : 52;
    const logoScale = logoTargetW / 436.13;
    const logoTargetH = 71.71 * logoScale;
    ctx.translate(cx - logoTargetW / 2, cy - logoTargetH / 2 - 4.5);
    ctx.scale(logoScale, logoScale);
    ctx.fillStyle = rgba(pal.ink, 0.96);
    for (const p2d of AIO2O_LOGO_PATHS) {
      ctx.fill(p2d);
    }
    ctx.restore();

    ctx.fillStyle = rgba(pal.muted, 0.9);
    ctx.font = `500 ${isMobile ? 7.2 : 7.8}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.mode === 'entropy' ? 'UNSTRUCTURED' : (state.mode === 'machine' ? '@GRAPH' : '18 QUANTA'), cx, cy + 10);
    ctx.restore();

    // 8. DRAW 18 VERIFIED VERTEX MARKERS (Z-sorted back to front)
    const sorted = [...state.projectedVertices].sort((a, b) => a.z - b.z);
    for (const pv of sorted) {
      const zNorm = Math.max(0.16, Math.min(1, (pv.z + 1.15) / 2.0));
      const dimmed = !pv.axisMatch || (state.selectedIdx !== -1 && !pv.isSelected && pv.q.domain !== state.vertices[state.selectedIdx].q.domain);
      const alpha = dimmed ? zNorm * 0.22 : zNorm;
      const r = (pv.isSelected ? 5.2 : (pv.isHovered ? 4.4 : 3.2)) * pv.scale;

      ctx.save();
      if (pv.isSelected) {
        // Sharp Palantir/Leica target reticle corners [ + ] around selected vertex
        const b = r + 7;
        const len = 4.5;
        ctx.strokeStyle = rgba(pal.signal, 0.95);
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        // Top-left
        ctx.moveTo(pv.sx - b, pv.sy - b + len); ctx.lineTo(pv.sx - b, pv.sy - b); ctx.lineTo(pv.sx - b + len, pv.sy - b);
        // Top-right
        ctx.moveTo(pv.sx + b - len, pv.sy - b); ctx.lineTo(pv.sx + b, pv.sy - b); ctx.lineTo(pv.sx + b, pv.sy - b + len);
        // Bottom-right
        ctx.moveTo(pv.sx + b, pv.sy + b - len); ctx.lineTo(pv.sx + b, pv.sy + b); ctx.lineTo(pv.sx + b - len, pv.sy + b);
        // Bottom-left
        ctx.moveTo(pv.sx - b + len, pv.sy + b); ctx.lineTo(pv.sx - b, pv.sy + b); ctx.lineTo(pv.sx - b, pv.sy + b - len);
        ctx.stroke();
      }

      // Crisp Geometric Diamond/Square Vertex (No cartoonish glossy balls!)
      ctx.translate(pv.sx, pv.sy);
      ctx.rotate(Math.PI / 4);
      ctx.fillStyle = pv.isSelected
        ? rgba(pal.signal, 1)
        : (pv.isHovered ? rgba(pal.ink, 1) : pal.coreBg);
      ctx.strokeStyle = pv.isSelected
        ? rgba(pal.signal, 1)
        : rgba(pal.ink, Math.min(1, alpha * 0.95));
      ctx.lineWidth = pv.isSelected ? 1.6 : 1.25;
      ctx.fillRect(-r, -r, r * 2, r * 2);
      ctx.strokeRect(-r, -r, r * 2, r * 2);
      ctx.restore();
    }

    // 9. SWISS TECHNICAL LEADER-LINE CALLOUTS (Zero overlap, front-hemisphere only!)
    if (state.mode === 'entropy' && qm < 0.35) {
      // Drifting unstructured marketing clichés showing why AI fails to cite normal sites
      ctx.save();
      ctx.font = `400 ${isMobile ? 10 : 11}px "Pretendard Variable", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ENTROPY_FRAGMENTS.forEach((txt, i) => {
        const pv = state.projectedVertices[i * 2 % state.projectedVertices.length];
        if (!pv) return;
        const a = Math.max(0.18, Math.min(0.68, (pv.z + 1.1) / 2.2)) * (1 - qm * 2.2);
        const fx = Math.max(82, Math.min(w - 82, pv.sx));
        const fy = Math.max(40, Math.min(h - 52, pv.sy - 12));
        ctx.fillStyle = i >= 6 ? rgba(pal.signal, a * 0.85) : rgba(pal.muted, a);
        ctx.fillText(txt, fx, fy);
      });
      ctx.restore();
    } else if (qm >= 0.35) {
      drawLeaderCallouts(cx, cy, radius, w, h, isMobile, pal, qm);
    }
  }

  function drawLeaderCallouts(cx, cy, radius, w, h, isMobile, pal, qm) {
    // Select cleanest front-facing vertices (always include selected & hovered)
    const maxCallouts = isMobile ? 3 : 6;
    const candidates = state.projectedVertices
      .filter((pv) => pv.axisMatch && (pv.isSelected || pv.isHovered || pv.z > 0.12))
      .sort((a, b) => {
        if (a.isSelected !== b.isSelected) return a.isSelected ? -1 : 1;
        if (a.isHovered !== b.isHovered) return a.isHovered ? -1 : 1;
        return b.z - a.z;
      })
      .slice(0, maxCallouts);

    const leftSide = [];
    const rightSide = [];
    for (const c of candidates) {
      if (c.sx < cx) leftSide.push(c);
      else rightSide.push(c);
    }

    const minY = isMobile ? 34 : 46;
    const maxY = isMobile ? h - 22 : h - 54;
    const rowGap = isMobile ? 36 : 44;

    function layoutSide(list, side) {
      list.sort((a, b) => a.sy - b.sy);
      const placed = [];
      for (const pv of list) {
        let ly = Math.max(minY, Math.min(maxY, pv.sy));
        for (const prev of placed) {
          if (Math.abs(ly - prev.ly) < rowGap) {
            ly = prev.ly + rowGap;
          }
        }
        ly = Math.min(maxY, ly);
        placed.push({ pv, ly, side });
      }
      // Second reverse pass if bottom clamped
      for (let i = placed.length - 2; i >= 0; i--) {
        if (placed[i + 1].ly - placed[i].ly < rowGap) {
          placed[i].ly = Math.max(minY, placed[i + 1].ly - rowGap);
        }
      }
      return placed;
    }

    const allPlaced = [
      ...layoutSide(leftSide, 'left'),
      ...layoutSide(rightSide, 'right')
    ];

    ctx.save();
    for (const item of allPlaced) {
      const { pv, ly, side } = item;
      const isFocus = pv.isSelected || pv.isHovered;
      const shortSchema = pv.q.schemaType
        .replace('SoftwareApplication', 'Software')
        .replace('WebApplication', 'WebApp')
        .replace('QuantitativeValue', 'Metric');
      const labelMain = state.mode === 'machine'
        ? `#${pv.q.id.replace('q-', '')}`
        : pv.q.shortLabel;
      const labelSub = state.mode === 'machine'
        ? `${isMobile ? shortSchema : pv.q.schemaType} · ${pv.q.source.date}`
        : `${pv.q.source.name} ${pv.q.source.date}`;

      ctx.font = isFocus
        ? `600 ${isMobile ? 10.5 : 11.5}px ${state.mode === 'machine' ? '"JetBrains Mono", monospace' : '"Pretendard Variable", sans-serif'}`
        : `500 ${isMobile ? 10 : 11}px ${state.mode === 'machine' ? '"JetBrains Mono", monospace' : '"Pretendard Variable", sans-serif'}`;
      const mainW = ctx.measureText(labelMain).width;

      ctx.font = `400 ${isMobile ? 8.5 : 9}px "JetBrains Mono", monospace`;
      const subW = ctx.measureText(labelSub).width;
      const boxW = Math.max(mainW, subW) + 14;
      const boxH = isMobile ? 28 : 31;

      const margin = isMobile ? 12 : 24;
      const anchorX = side === 'right'
        ? Math.min(w - boxW - margin, Math.max(cx + radius * (isMobile ? 0.76 : 0.90), pv.sx + 26))
        : Math.max(boxW + margin, Math.min(cx - radius * (isMobile ? 0.76 : 0.90), pv.sx - 26));

      const elbowX = side === 'right' ? anchorX - 12 : anchorX + 12;

      // Crisp 2-Segment Technical Leader Line
      ctx.beginPath();
      ctx.moveTo(pv.sx, pv.sy);
      ctx.lineTo(elbowX, ly);
      ctx.lineTo(anchorX, ly);
      ctx.lineWidth = isFocus ? 1.15 : 0.75;
      ctx.strokeStyle = isFocus
        ? rgba(pal.signal, 0.92 * qm)
        : rgba(pal.ink, 0.28 * qm);
      ctx.stroke();

      // Architectural Label Plate (Sharp 0px corners, 1px hairline border)
      const rectX = side === 'right' ? anchorX : anchorX - boxW;
      const rectY = ly - boxH / 2;

      ctx.fillStyle = pal.pillBg;
      ctx.fillRect(rectX, rectY, boxW, boxH);
      ctx.strokeStyle = isFocus ? rgba(pal.signal, 0.92) : pal.pillBorder;
      ctx.lineWidth = isFocus ? 1.2 : 0.8;
      ctx.strokeRect(rectX, rectY, boxW, boxH);

      // Left signal bar on focused callout
      if (isFocus) {
        ctx.fillStyle = rgba(pal.signal, 1);
        ctx.fillRect(rectX, rectY, 2.5, boxH);
      }

      // Main Label Text
      ctx.fillStyle = rgba(pal.ink, isFocus ? 1 : 0.86);
      ctx.font = isFocus
        ? `600 ${isMobile ? 10.5 : 11.5}px ${state.mode === 'machine' ? '"JetBrains Mono", monospace' : '"Pretendard Variable", sans-serif'}`
        : `500 ${isMobile ? 10 : 11}px ${state.mode === 'machine' ? '"JetBrains Mono", monospace' : '"Pretendard Variable", sans-serif'}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(labelMain, rectX + 7, rectY + 4);

      // Subline Source/Schema Text
      ctx.fillStyle = isFocus ? rgba(pal.signal, 0.92) : rgba(pal.muted, 0.9);
      ctx.font = `400 ${isMobile ? 8.5 : 9}px "JetBrains Mono", monospace`;
      ctx.fillText(labelSub, rectX + 7, rectY + (isMobile ? 16 : 18));
    }
    ctx.restore();
  }

  // =========================================================================
  // ANIMATION LOOP (60fps Physics + Crystallization Morph)
  // =========================================================================
  function tick() {
    state.time += 0.016;

    // Spring-damper quantization morph (gives tactile physical snap!)
    const stiffness = 0.085;
    const damping = 0.76;
    const force = (state.quantTarget - state.quantMorph) * stiffness;
    state.quantVel = (state.quantVel + force) * damping;
    state.quantMorph += state.quantVel;

    // Smooth camera orientation
    if (!state.dragging) {
      if (state.targetRotY !== null) {
        const dy = normalizeAngleDelta(state.targetRotY, state.rotY);
        const dx = state.targetRotX - state.rotX;
        state.rotY += dy * 0.09;
        state.rotX += dx * 0.09;
        if (Math.abs(dy) < 0.004 && Math.abs(dx) < 0.004) {
          state.targetRotY = null;
          state.targetRotX = null;
        }
      } else if (!state.reducedMotion) {
        const idleSpin = state.mode === 'entropy' ? 0.0014 : 0.0022;
        state.velY += (idleSpin - state.velY) * 0.04;
        state.velX *= 0.92;
        state.rotY += state.velY;
        state.rotX = Math.max(-0.85, Math.min(0.85, state.rotX + state.velX));
      }
    }

    // Advance Citation Signal Pulses
    if (!state.reducedMotion) {
      for (const p of state.pulses) {
        p.t += p.speed * (state.mode === 'machine' ? 1.45 : 1);
        if (p.t >= 1) p.t = 0;
      }
    }

    drawFrame();
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // DOSSIER & UI STATE SYNCHRONIZATION
  // =========================================================================
  function renderDossier() {
    if (!state.data) return;
    const isCore = state.selectedIdx === -1;
    const v = isCore ? null : state.vertices[state.selectedIdx];

    const idxText = isCore ? '00 / 18' : `${String(state.selectedIdx + 1).padStart(2, '0')} / 18`;
    const domainText = isCore ? 'ORGANIZATION' : (v.domainObj ? v.domainObj.label : v.q.domain);
    const idText = isCore ? '#organization' : `#${v.q.id}`;
    const titleText = isCore ? state.data.core.title : v.q.title;
    const metricText = isCore ? state.data.core.metric : v.q.metric;
    const summaryText = isCore ? state.data.core.summary : v.q.summary;
    const triple = isCore ? state.data.core.triple : v.q.triple;
    const source = isCore ? state.data.core.source : v.q.source;

    const isMobile = window.innerWidth <= 920;

    dom.dosIndex.textContent = idxText;
    dom.dosDomain.textContent = domainText;
    dom.dosId.textContent = idText;
    dom.dosTitle.textContent = isMobile && isCore ? 'AIO2O · 에이전틱 AI 플랫폼' : titleText;
    dom.dosMetric.textContent = isMobile && isCore ? '18 QUANTA' : metricText;
    dom.dosSummary.textContent = summaryText;

    dom.dosSubj.textContent = triple.subject;
    dom.dosPred.textContent = triple.predicate;
    dom.dosObj.textContent = triple.object;

    dom.dosSourceLink.href = source.url;
    dom.dosSourceText.textContent = isMobile && isCore
      ? `AIO2O 공식 · ${source.date}`
      : `${source.name} · ${source.date}`;

    // Machine JSON-LD payload
    const payload = isCore
      ? (isMobile
        ? { '@type': 'Organization', legalName: '(주)에이아이오투오', ceo: '안성민', quanta: 18 }
        : state.data.core.jsonldSnippet)
      : (isMobile
        ? { '@type': v.q.schemaType, '@id': `#${v.q.id}`, predicate: v.q.predicate, source: `${source.name} (${source.date})` }
        : {
            '@context': 'https://schema.org',
            '@type': v.q.schemaType,
            '@id': `https://www.o2osolution.ai/#${v.q.id}`,
            predicate: v.q.predicate,
            claim: triple.object,
            source: { name: source.name, date: source.date, url: source.url },
            grounding: '100% Verified'
          });
    dom.dosJson.textContent = JSON.stringify(payload, null, 2);

    // Toggle which dossier view is visible based on Mode (00 / 01 / 02)
    dom.dosViewHuman.hidden = state.mode !== 'quantized';
    dom.dosViewEntropy.hidden = state.mode !== 'entropy';
    dom.dosViewMachine.hidden = state.mode !== 'machine';

    // Sync Proof Rail highlight
    document.querySelectorAll('.rail-cell[data-jump-node]').forEach((btn) => {
      const match = !isCore && v.q.id === btn.dataset.jumpNode;
      btn.classList.toggle('is-active', match);
    });
  }

  function syncThemeColorMeta() {
    const metaTheme = document.getElementById('meta-theme-color');
    if (!metaTheme) return;
    if (state.theme === 'light') {
      metaTheme.setAttribute('content', state.mode === 'machine' ? '#eeede7' : '#f6f5f0');
    } else {
      metaTheme.setAttribute('content', state.mode === 'machine' ? '#050507' : '#08080a');
    }
  }

  function setTheme(theme, persist = true) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    if (persist) {
      try { localStorage.setItem('aio2o_theme', state.theme); } catch {}
    }
    if (dom.themeIcon && dom.themeLabel) {
      dom.themeIcon.textContent = state.theme === 'dark' ? '☀' : '☾';
      dom.themeLabel.textContent = state.theme === 'dark' ? 'LIGHT' : 'DARK';
    }
    syncThemeColorMeta();
  }

  function setMode(mode) {
    state.mode = mode;
    document.documentElement.setAttribute('data-mode', mode);
    syncThemeColorMeta();

    state.quantTarget = mode === 'entropy' ? 0.0 : 1.0;

    if (dom.btnToggleTheme) {
      dom.btnToggleTheme.addEventListener('click', () => {
        setTheme(state.theme === 'dark' ? 'light' : 'dark');
      });
    }

    document.querySelectorAll('[data-set-mode]').forEach((btn) => {
      const active = btn.dataset.setMode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    const hudLabels = {
      entropy: 'UNSTRUCTURED WEB · CITATION RELIABILITY 14%',
      quantized: 'AIO2O ENTERPRISE GRAPH · 18 VERIFIED FACTS',
      machine: 'AI CRAWLER VIEW · SCHEMA.ORG @GRAPH · 15 AI BOTS'
    };
    dom.hudState.textContent = hudLabels[mode];

    renderDossier();
  }

  function selectVertexById(qid) {
    const idx = state.vertices.findIndex((v) => v.q.id === qid);
    if (idx === -1) return;
    state.selectedIdx = idx;
    state.activeAxis = 'all';
    syncAxisButtons();
    if (state.mode === 'entropy') setMode('quantized');
    focusVertex3D(idx);
    renderDossier();
  }

  function selectVertexByIdx(idx) {
    state.selectedIdx = idx;
    if (idx >= 0) {
      if (state.mode === 'entropy') setMode('quantized');
      focusVertex3D(idx);
    } else {
      state.targetRotY = null;
      state.targetRotX = null;
    }
    renderDossier();
  }

  function setAxis(axis) {
    state.activeAxis = axis;
    syncAxisButtons();
    if (axis === 'all') {
      selectVertexByIdx(-1);
      return;
    }
    const first = state.vertices.findIndex((v) => v.q.domain === axis);
    if (first !== -1) selectVertexByIdx(first);
  }

  function syncAxisButtons() {
    document.querySelectorAll('[data-axis]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.axis === state.activeAxis);
    });
  }

  // =========================================================================
  // POINTER / TOUCH 3D ORBIT & VERTEX HIT-TESTING
  // =========================================================================
  function findHitVertex(clientX, clientY) {
    const rect = dom.canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    let best = -1;
    let bestDist = 26;
    for (const pv of state.projectedVertices) {
      if (!pv.axisMatch) continue;
      const d = Math.hypot(pv.sx - x, pv.sy - y);
      if (d < bestDist && pv.z > -0.35) {
        bestDist = d;
        best = pv.idx;
      }
    }
    return best;
  }

  function bindCanvasEvents() {
    const c = dom.canvas;

    c.addEventListener('pointerdown', (e) => {
      state.dragging = true;
      state.dragMoved = false;
      state.targetRotY = null;
      state.targetRotX = null;
      state.lastPtrX = e.clientX;
      state.lastPtrY = e.clientY;
      c.setPointerCapture(e.pointerId);
    });

    c.addEventListener('pointermove', (e) => {
      const rect = c.getBoundingClientRect();
      state.mouseNdcX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      state.mouseNdcY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (state.dragging) {
        const dx = e.clientX - state.lastPtrX;
        const dy = e.clientY - state.lastPtrY;
        if (Math.hypot(dx, dy) > 3) state.dragMoved = true;
        state.rotY += dx * 0.0072;
        state.rotX = Math.max(-0.9, Math.min(0.9, state.rotX + dy * 0.0072));
        state.velY = dx * 0.0018;
        state.velX = dy * 0.0018;
        state.lastPtrX = e.clientX;
        state.lastPtrY = e.clientY;
      } else {
        const hit = findHitVertex(e.clientX, e.clientY);
        state.hoveredIdx = hit;
        c.style.cursor = hit !== -1 ? 'pointer' : 'grab';
      }
    });

    c.addEventListener('pointerup', (e) => {
      if (state.dragging && !state.dragMoved) {
        const hit = findHitVertex(e.clientX, e.clientY);
        if (hit !== -1) {
          selectVertexByIdx(hit);
        } else {
          // Check center nucleus click -> reset to Core
          const rect = c.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          if (Math.hypot(x - state.width * 0.5, y - state.height * 0.5) < 42) {
            setAxis('all');
          }
        }
      }
      state.dragging = false;
    });

    c.addEventListener('pointerleave', () => {
      state.hoveredIdx = -1;
      state.mouseNdcX = 0;
      state.mouseNdcY = 0;
    });
  }

  // =========================================================================
  // GROUNDED Q&A & MACHINE FILE MODAL
  // =========================================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function openQa() {
    dom.qaDrawer.classList.add('is-open');
    dom.qaDrawer.setAttribute('aria-hidden', 'false');
    setTimeout(() => dom.qaInput && dom.qaInput.focus(), 140);
  }

  function closeQa() {
    dom.qaDrawer.classList.remove('is-open');
    dom.qaDrawer.setAttribute('aria-hidden', 'true');
  }

  function runGroundedQuery(raw) {
    const query = raw.trim();
    if (!query) return;

    const preset = (state.data.presets || []).find((p) => p.query === query);
    if (preset) {
      const cited = preset.highlightNodes
        .map((id) => state.data.quanta.find((q) => q.id === id))
        .filter(Boolean);
      renderQaAnswer(query, preset.answer, cited);
      if (preset.focusNode && preset.focusNode !== 'core-aio2o') {
        selectVertexById(preset.focusNode);
      }
      return;
    }

    const tokens = query.toLowerCase().split(/[\s,·/?!]+/).filter(Boolean);
    const matches = state.data.quanta
      .map((q) => {
        const text = `${q.title} ${q.summary} ${q.metric} ${q.triple.subject} ${q.triple.object} ${q.source.name} ${(q.tags || []).join(' ')}`.toLowerCase();
        let score = 0;
        for (const t of tokens) {
          if (text.includes(t)) score += t.length >= 2 ? 3 : 1;
        }
        return { q, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    if (matches.length === 0) {
      dom.qaOutput.innerHTML = `
        <div class="qa-ans-q">Q. ${escapeHtml(query)}</div>
        <p class="qa-ans-body">수록된 18개 공식 검증 팩트 범위 내에서 일치하는 출처를 찾지 못했습니다. 근거 없는 추정은 생성하지 않습니다. <strong>KT커머스, 이익률, ITU, ADO2, 무빙포스터, 판교, 안성민</strong> 등으로 질의해 보세요.</p>
      `;
      return;
    }

    const top = matches.slice(0, 3).map((m) => m.q);
    renderQaAnswer(query, top.map((q) => q.aiCitation).join(' '), top);
    selectVertexById(top[0].id);
  }

  function renderQaAnswer(question, body, cited) {
    const links = cited.map((q) =>
      `<a class="qa-ans-link" href="${escapeHtml(q.source.url)}" target="_blank" rel="noopener noreferrer">#${escapeHtml(q.id)} · ${escapeHtml(q.source.name)} (${escapeHtml(q.source.date)}) ↗</a>`
    ).join('');
    dom.qaOutput.innerHTML = `
      <div class="qa-ans-q">Q. ${escapeHtml(question)}</div>
      <p class="qa-ans-body">${escapeHtml(body)}</p>
      <div class="qa-ans-links">${links}</div>
    `;
  }

  async function openCodeModal(path, title) {
    dom.codeModalTitle.textContent = title || path;
    dom.codeModalBody.textContent = 'Loading...';
    dom.codeModal.classList.add('is-open');
    dom.codeModal.setAttribute('aria-hidden', 'false');
    try {
      const res = await fetch(path);
      if (!res.ok) throw new Error('HTTP error');
      dom.codeModalBody.textContent = await res.text();
    } catch {
      dom.codeModalBody.textContent = JSON.stringify(state.data, null, 2);
    }
  }

  function openInlineModal(id, title) {
    const src = document.getElementById(id);
    dom.codeModalTitle.textContent = title || id;
    dom.codeModalBody.textContent = src ? src.textContent.trim() : '';
    dom.codeModal.classList.add('is-open');
    dom.codeModal.setAttribute('aria-hidden', 'false');
  }

  function closeCodeModal() {
    dom.codeModal.classList.remove('is-open');
    dom.codeModal.setAttribute('aria-hidden', 'true');
  }

  // =========================================================================
  // EVENT WIRING & BOOTSTRAP
  // =========================================================================
  function bindUiEvents() {
    if (dom.btnToggleTheme) {
      dom.btnToggleTheme.addEventListener('click', () => {
        setTheme(state.theme === 'dark' ? 'light' : 'dark');
      });
    }

    document.querySelectorAll('[data-set-mode]').forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.setMode));
    });

    document.querySelectorAll('[data-axis]').forEach((btn) => {
      btn.addEventListener('click', () => setAxis(btn.dataset.axis));
    });

    document.querySelectorAll('[data-jump-node]').forEach((btn) => {
      btn.addEventListener('click', () => selectVertexById(btn.dataset.jumpNode));
    });

    document.querySelectorAll('[data-jump-top]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectVertexById(btn.dataset.jumpTop);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    dom.btnPrevNode.addEventListener('click', () => {
      const len = state.vertices.length;
      const next = state.selectedIdx <= 0 ? len - 1 : state.selectedIdx - 1;
      selectVertexByIdx(next);
    });

    dom.btnNextNode.addEventListener('click', () => {
      const len = state.vertices.length;
      const next = (state.selectedIdx + 1) % len;
      selectVertexByIdx(next);
    });

    dom.btnResetNode.addEventListener('click', () => setAxis('all'));

    // Matrix filter & row click -> focus 3D vertex
    document.querySelectorAll('[data-mfilter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.mfilter;
        document.querySelectorAll('[data-mfilter]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        document.querySelectorAll('#matrix-tbody tr').forEach((row) => {
          row.classList.toggle('is-hidden', f !== 'all' && row.dataset.domain !== f);
        });
      });
    });

    document.querySelectorAll('#matrix-tbody tr').forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const qid = row.dataset.qid;
        if (qid) {
          selectVertexById(qid);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });

    // Q&A Modal Triggers
    [dom.btnOpenQa, document.getElementById('btn-open-qa-hero'), document.getElementById('btn-open-qa-contact')].forEach((b) => {
      if (b) b.addEventListener('click', openQa);
    });
    document.querySelectorAll('[data-close-qa]').forEach((b) => b.addEventListener('click', closeQa));
    document.querySelectorAll('[data-qa-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = (state.data.presets || []).find((p) => p.id === btn.dataset.qaPreset);
        if (preset) runGroundedQuery(preset.query);
      });
    });
    dom.qaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      runGroundedQuery(dom.qaInput.value);
    });

    // Machine File Preview
    if (dom.btnOpenLlms) {
      dom.btnOpenLlms.addEventListener('click', () => openCodeModal('./llms.txt', '/llms.txt'));
    }
    document.querySelectorAll('[data-preview-file]').forEach((btn) => {
      btn.addEventListener('click', () => openCodeModal(btn.dataset.previewFile, btn.dataset.previewTitle));
    });
    document.querySelectorAll('[data-preview-inline]').forEach((btn) => {
      btn.addEventListener('click', () => openInlineModal(btn.dataset.previewInline, btn.dataset.previewTitle));
    });
    document.querySelectorAll('[data-close-modal]').forEach((b) => b.addEventListener('click', closeCodeModal));

    dom.btnCopyCode.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(dom.codeModalBody.textContent);
        dom.btnCopyCode.textContent = 'COPIED';
        setTimeout(() => { dom.btnCopyCode.textContent = 'COPY'; }, 1400);
      } catch {
        dom.btnCopyCode.textContent = 'SELECT';
      }
    });

    // Keyboard shortcuts: 1/2/3 switch modes, Escape closes overlays
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeQa();
        closeCodeModal();
      } else if (document.activeElement.tagName !== 'INPUT') {
        if (e.key === '1') setMode('entropy');
        else if (e.key === '2') setMode('quantized');
        else if (e.key === '3') setMode('machine');
      }
    });

    // Responsive ResizeObserver
    const ro = new ResizeObserver(() => resizeCanvas());
    ro.observe(dom.heroVisual);
  }

  async function init() {
    dom.canvas = document.getElementById('quantum-canvas');
    dom.heroVisual = document.getElementById('hero-visual');
    dom.hudState = document.getElementById('hud-state');
    dom.btnToggleTheme = document.getElementById('btn-toggle-theme');
    dom.themeIcon = document.getElementById('theme-icon');
    dom.themeLabel = document.getElementById('theme-label');
    dom.btnOpenLlms = document.getElementById('btn-open-llms');
    dom.btnOpenQa = document.getElementById('btn-open-qa');
    dom.btnPrevNode = document.getElementById('btn-prev-node');
    dom.btnNextNode = document.getElementById('btn-next-node');
    dom.btnResetNode = document.getElementById('btn-reset-node');

    dom.dosIndex = document.getElementById('dos-index');
    dom.dosDomain = document.getElementById('dos-domain');
    dom.dosId = document.getElementById('dos-id');
    dom.dosTitle = document.getElementById('dos-title');
    dom.dosMetric = document.getElementById('dos-metric');
    dom.dosSummary = document.getElementById('dos-summary');
    dom.dosSubj = document.getElementById('dos-subj');
    dom.dosPred = document.getElementById('dos-pred');
    dom.dosObj = document.getElementById('dos-obj');
    dom.dosSourceLink = document.getElementById('dos-source-link');
    dom.dosSourceText = document.getElementById('dos-source-text');
    dom.dosViewHuman = document.getElementById('dos-view-human');
    dom.dosViewEntropy = document.getElementById('dos-view-entropy');
    dom.dosViewMachine = document.getElementById('dos-view-machine');
    dom.dosJson = document.getElementById('dos-json');

    dom.qaDrawer = document.getElementById('qa-drawer');
    dom.qaOutput = document.getElementById('qa-output');
    dom.qaForm = document.getElementById('qa-form');
    dom.qaInput = document.getElementById('qa-input');

    dom.codeModal = document.getElementById('code-modal');
    dom.codeModalTitle = document.getElementById('code-modal-title');
    dom.codeModalBody = document.getElementById('code-modal-body');
    dom.btnCopyCode = document.getElementById('btn-copy-code');

    const res = await fetch('./data/knowledge-graph.json');
    state.data = await res.json();

    // Restore saved theme preference (defaults cleanly to Obsidian Dark)
    let savedTheme = 'dark';
    try {
      const stored = localStorage.getItem('aio2o_theme');
      if (stored === 'light' || stored === 'dark') savedTheme = stored;
    } catch {}
    setTheme(savedTheme, false);

    build3DTopology();
    resizeCanvas();
    bindCanvasEvents();
    bindUiEvents();

    // Start immediately focused on #q-kt-commerce after crystallization settles?
    // Keep Core (all 18 overview) on load so user sees the full enterprise architecture immediately!
    renderDossier();
    if (state.reducedMotion) {
      state.quantMorph = 1.0;
    }
    requestAnimationFrame(tick);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
