/* ==========================================================================
   AIO2O Official Corporate Homepage — Interactive AI Motion Suite
   1. Luminous Violet 3D Knowledge Quantization Lattice (#quantum-canvas)
   2. AI Negotiation Live Price-Convergence Simulator (#nego-canvas)
   3. On-Device AI Acoustic Noise & TV-Echo Cancellation DSP (#acoustic-canvas)
   4. Scroll Progress, Staggered Reveals, Cubic KPI Count-Up & Marquee Control
   5. Dual Theme Toggle, 3-Solution Studio, 24-FAQ Filter, Modals & Inquiry Form
   ========================================================================== */

(() => {
  'use strict';

  // Official AIO2O Vector Wordmark Path2D Cache (436.13 x 71.71)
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

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function rgba(rgb, a) {
    return `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${Math.max(0, Math.min(1, a)).toFixed(3)})`;
  }

  function drawRoundedRect(c, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + rr, y);
    c.lineTo(x + w - rr, y);
    c.quadraticCurveTo(x + w, y, x + w, y + rr);
    c.lineTo(x + w, y + h - rr);
    c.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    c.lineTo(x + rr, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - rr);
    c.lineTo(x, y + rr);
    c.quadraticCurveTo(x, y, x + rr, y);
    c.closePath();
  }

  function normalizeAngleDelta(target, current) {
    let diff = (target - current) % (Math.PI * 2);
    if (diff > Math.PI) diff -= Math.PI * 2;
    if (diff < -Math.PI) diff += Math.PI * 2;
    return diff;
  }

  function rotate3D(x, y, z, rx, ry) {
    const cy = Math.cos(ry);
    const sy = Math.sin(ry);
    const x1 = x * cy - z * sy;
    const z1 = x * sy + z * cy;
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

  // Global Application State
  const state = {
    data: null,
    theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
    mode: 'quantized', // 'entropy' | 'quantized' | 'machine'
    activeAxis: 'all',
    selectedIdx: -1,
    hoveredIdx: -1,
    activeSol: 'negotiation',

    // 3D Camera & Physics
    rotY: 0.42,
    rotX: 0.22,
    velY: 0.0026,
    velX: 0,
    targetRotY: null,
    targetRotX: null,
    dragging: false,
    dragMoved: false,
    lastPtrX: 0,
    lastPtrY: 0,
    mouseNdcX: 0,
    mouseNdcY: 0,

    // Quantization Morph (starts at 0.14 so user immediately sees live crystallization)
    quantMorph: 0.14,
    quantVel: 0,
    quantTarget: 1.0,

    particles: [],
    vertices: [],
    constellationEdges: [],
    pulses: [],
    projectedVertices: [],

    width: 600,
    height: 500,
    dpr: Math.min(window.devicePixelRatio || 1, 2),
    reducedMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    time: 0,

    // Live Negotiation Simulator Progress
    negoProgress: 0,
    negoHoldTimer: 0
  };

  const dom = {};
  let ctx = null;
  let negoCtx = null;
  let acousticCtx = null;

  // =========================================================================
  // 1. 3D KNOWLEDGE QUANTIZATION LATTICE (PROPOSAL LUMINOUS VIOLET PALETTE)
  // =========================================================================
  function build3DTopology() {
    const rand = mulberry32(20261211);
    const quanta = state.data.quanta;
    const n = quanta.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    state.vertices = quanta.map((q, i) => {
      const y = 1 - (i / (n - 1)) * 1.54 - 0.23;
      const rAtY = Math.sqrt(Math.max(0.05, 1 - y * y));
      const theta = goldenAngle * i * 1.65;
      const lx = Math.cos(theta) * rAtY;
      const lz = Math.sin(theta) * rAtY;

      const cRad = 0.55 + rand() * 1.15;
      const cPhi = Math.acos(2 * rand() - 1);
      const cTheta = rand() * Math.PI * 2;

      return {
        idx: i,
        q,
        domainObj: state.data.domains.find((d) => d.id === q.domain),
        lattice: { x: lx, y, z: lz },
        chaos: {
          x: cRad * Math.sin(cPhi) * Math.cos(cTheta),
          y: cRad * Math.sin(cPhi) * Math.sin(cTheta),
          z: cRad * Math.cos(cPhi)
        },
        driftPhase: rand() * Math.PI * 2,
        driftSpeed: 0.4 + rand() * 0.7
      };
    });

    state.constellationEdges = [];
    for (let i = 0; i < state.vertices.length; i++) {
      const a = state.vertices[i];
      for (let j = i + 1; j < state.vertices.length; j++) {
        const b = state.vertices[j];
        const dist = Math.hypot(
          a.lattice.x - b.lattice.x,
          a.lattice.y - b.lattice.y,
          a.lattice.z - b.lattice.z
        );
        if (a.q.domain === b.q.domain || dist < 0.78) {
          state.constellationEdges.push({
            a: i,
            b: j,
            sameDomain: a.q.domain === b.q.domain
          });
        }
      }
    }

    state.particles = [];
    for (let i = 0; i < 360; i++) {
      let lx, ly, lz, ringType = 0;
      if (i < 240) {
        const py = 1 - (i / 239) * 2;
        const rr = Math.sqrt(Math.max(0, 1 - py * py));
        const th = goldenAngle * i;
        const shellR = i % 5 === 0 ? 0.62 : 1.0;
        lx = Math.cos(th) * rr * shellR;
        ly = py * shellR;
        lz = Math.sin(th) * rr * shellR;
      } else {
        const k = i - 240;
        const ang = (k / 40) * Math.PI * 2;
        const rRing = 1.15;
        if (k < 40) {
          lx = Math.cos(ang) * rRing; ly = 0; lz = Math.sin(ang) * rRing; ringType = 1;
        } else if (k < 80) {
          lx = Math.cos(ang) * rRing; ly = Math.sin(ang) * rRing * 0.86; lz = Math.sin(ang) * rRing * 0.5; ringType = 2;
        } else {
          lx = Math.cos(ang) * rRing * 0.5; ly = Math.sin(ang) * rRing * 0.86; lz = Math.cos(ang) * rRing * 0.86; ringType = 3;
        }
      }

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
        size: ringType > 0 ? 1.4 : (rand() > 0.72 ? 1.9 : 1.15)
      });
    }

    state.pulses = [];
    for (let i = 0; i < 18; i++) {
      state.pulses.push({
        vertexIdx: i % state.vertices.length,
        t: rand(),
        speed: 0.0048 + rand() * 0.0042,
        isCyan: i % 3 === 0
      });
    }
  }

  function focusVertex3D(idx) {
    if (idx < 0 || !state.vertices[idx]) {
      state.targetRotY = null;
      state.targetRotX = null;
      return;
    }
    const v = state.vertices[idx].lattice;
    const desiredRotY = Math.atan2(v.x, v.z);
    const xzDist = Math.hypot(v.x, v.z);
    const desiredRotX = Math.max(-0.75, Math.min(0.75, Math.atan2(v.y, xzDist) * 0.75));
    state.targetRotY = desiredRotY;
    state.targetRotX = desiredRotX;
  }

  function getPalette() {
    if (state.theme === 'light') {
      if (state.mode === 'entropy') {
        return {
          ink: [20, 20, 29],
          violet: [37, 99, 235],
          lavender: [59, 130, 246],
          cyan: [2, 132, 199],
          signal: [229, 72, 77],
          muted: [108, 112, 132],
          pillBg: 'rgba(255, 255, 255, 0.94)',
          pillBorder: 'rgba(229, 72, 77, 0.32)',
          coreBg: '#ffffff',
          coreGlow: [229, 72, 77]
        };
      }
      if (state.mode === 'machine') {
        return {
          ink: [20, 20, 29],
          violet: [37, 99, 235],
          lavender: [37, 99, 235],
          cyan: [2, 132, 199],
          signal: [2, 132, 199],
          muted: [92, 96, 118],
          pillBg: 'rgba(255, 255, 255, 0.95)',
          pillBorder: 'rgba(2, 132, 199, 0.35)',
          coreBg: '#eff6ff',
          coreGlow: [2, 132, 199]
        };
      }
      return {
        ink: [20, 20, 29],
        violet: [37, 99, 235],
        lavender: [59, 130, 246],
        cyan: [2, 132, 199],
        signal: [37, 99, 235],
        muted: [108, 112, 132],
        pillBg: 'rgba(255, 255, 255, 0.95)',
        pillBorder: 'rgba(37, 99, 235, 0.28)',
        coreBg: '#ffffff',
        coreGlow: [37, 99, 235]
      };
    }

    // Dark Mode — Luminous Indigo-Violet (#07080B + #2563EB + #60A5FA + #38BDF8)
    if (state.mode === 'entropy') {
      return {
        ink: [242, 242, 247],
        violet: [96, 165, 250],
        lavender: [191, 219, 254],
        cyan: [255, 92, 108],
        signal: [255, 92, 108],
        muted: [152, 158, 176],
        pillBg: 'rgba(14, 18, 26, 0.92)',
        pillBorder: 'rgba(255, 92, 108, 0.36)',
        coreBg: '#140f16',
        coreGlow: [255, 92, 108]
      };
    }
    if (state.mode === 'machine') {
      return {
        ink: [242, 242, 247],
        violet: [37, 99, 235],
        lavender: [96, 165, 250],
        cyan: [56, 189, 248],
        signal: [56, 189, 248],
        muted: [152, 158, 176],
        pillBg: 'rgba(17, 17, 28, 0.94)',
        pillBorder: 'rgba(56, 189, 248, 0.42)',
        coreBg: '#0b1324',
        coreGlow: [56, 189, 248]
      };
    }
    return {
      ink: [242, 242, 247],
      violet: [37, 99, 235],
      lavender: [96, 165, 250],
      cyan: [56, 189, 248],
      signal: [96, 165, 250],
      muted: [156, 162, 182],
      pillBg: 'rgba(12, 22, 41, 0.92)',
      pillBorder: 'rgba(96, 165, 250, 0.40)',
      coreBg: '#0c1629',
      coreGlow: [37, 99, 235]
    };
  }

  function resizeHeroCanvas() {
    if (!dom.heroVisual || !dom.canvas) return;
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

  function drawHero3D() {
    if (!ctx || !state.data) return;
    const w = state.width;
    const h = state.height;
    const isMobile = w < 560;
    const pal = getPalette();

    ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const cx = w * 0.5;
    const cy = isMobile ? h * 0.52 : h * 0.49;
    const radius = isMobile
      ? Math.min(w * 0.34, h * 0.36)
      : Math.min(w * 0.30, h * 0.355);

    const qm = Math.max(0, Math.min(1, state.quantMorph));
    const rx = state.rotX + (state.dragging ? 0 : state.mouseNdcY * 0.12);
    const ry = state.rotY + (state.dragging ? 0 : state.mouseNdcX * 0.16);

    // 0. LUMINOUS RADIAL BLOOM & PULSE WAVE BEHIND SPHERE
    const bloomR = radius * 1.45;
    const bloom = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, bloomR);
    bloom.addColorStop(0, rgba(pal.coreGlow, state.theme === 'light' ? 0.16 : 0.32));
    bloom.addColorStop(0.48, rgba(pal.lavender, state.theme === 'light' ? 0.07 : 0.12));
    bloom.addColorStop(1, rgba(pal.coreGlow, 0));
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.arc(cx, cy, bloomR, 0, Math.PI * 2);
    ctx.fill();

    // Expanding Signal Pulse Ring from Center Core
    if (qm > 0.35 && !state.reducedMotion) {
      const waveT = (state.time * 0.36) % 1;
      const waveR = lerp(radius * 0.22, radius * 1.28, waveT);
      const waveAlpha = (1 - waveT) * (1 - waveT) * 0.34 * qm;
      ctx.strokeStyle = rgba(pal.lavender, waveAlpha);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 1. CALIBRATION ORBITAL BEZEL
    if (qm > 0.08) {
      const outerR = radius * 1.24;
      ctx.save();
      ctx.strokeStyle = rgba(pal.lavender, 0.22 * qm);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.stroke();

      // Fine degree ticks
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2 + state.rotY * 0.15;
        const major = i % 9 === 0;
        const r1 = outerR - (major ? 6 : 3);
        const r2 = outerR + (major ? 2.5 : 0);
        ctx.strokeStyle = rgba(major ? pal.signal : pal.lavender, (major ? 0.58 : 0.18) * qm);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. 3D GEODESIC MERIDIANS & LATITUDE RINGS
    if (qm > 0.15) {
      ctx.save();
      ctx.lineWidth = 0.8;
      for (let m = 0; m < 6; m++) {
        const phi = (m / 6) * Math.PI;
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const t = (s / 48) * Math.PI * 2;
          const pr = project(
            rotate3D(Math.sin(t) * Math.cos(phi), Math.cos(t), Math.sin(t) * Math.sin(phi), rx, ry),
            cx, cy, radius
          );
          if (s === 0) ctx.moveTo(pr.sx, pr.sy);
          else ctx.lineTo(pr.sx, pr.sy);
        }
        ctx.strokeStyle = rgba(pal.lavender, 0.14 * qm);
        ctx.stroke();
      }
      [-0.54, 0, 0.54].forEach((latY) => {
        const rLat = Math.sqrt(1 - latY * latY);
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const t = (s / 48) * Math.PI * 2;
          const pr = project(rotate3D(Math.cos(t) * rLat, latY, Math.sin(t) * rLat, rx, ry), cx, cy, radius);
          if (s === 0) ctx.moveTo(pr.sx, pr.sy);
          else ctx.lineTo(pr.sx, pr.sy);
        }
        ctx.strokeStyle = rgba(latY === 0 ? pal.signal : pal.lavender, (latY === 0 ? 0.28 : 0.12) * qm);
        ctx.stroke();
      });
      ctx.restore();
    }

    // 3. PROJECT 18 VERIFIED VERTICES
    state.projectedVertices = state.vertices.map((v) => {
      const drift = (1 - qm) * 0.18;
      const dx = Math.sin(state.time * v.driftSpeed + v.driftPhase) * drift;
      const dy = Math.cos(state.time * v.driftSpeed * 0.8 + v.driftPhase) * drift;
      const dz = Math.sin(state.time * 0.6 + v.driftPhase) * drift;

      const wx = lerp(v.chaos.x + dx, v.lattice.x, qm);
      const wy = lerp(v.chaos.y + dy, v.lattice.y, qm);
      const wz = lerp(v.chaos.z + dz, v.lattice.z, qm);

      const pr = project(rotate3D(wx, wy, wz, rx, ry), cx, cy, radius);
      const axisMatch = state.activeAxis === 'all' || v.q.domain === state.activeAxis;
      return {
        ...v,
        ...pr,
        axisMatch,
        isSelected: state.selectedIdx === v.idx,
        isHovered: state.hoveredIdx === v.idx
      };
    });

    // 4. 360 LUMINOUS MICRO-QUANTA PARTICLES
    for (const p of state.particles) {
      const noiseAmp = (1 - qm) * 0.22;
      const x = lerp(p.cx + Math.sin(state.time * p.speed + p.phase) * noiseAmp, p.lx, qm);
      const y = lerp(p.cy + Math.cos(state.time * p.speed * 0.9 + p.phase) * noiseAmp, p.ly, qm);
      const z = lerp(p.cz + Math.sin(state.time * 0.5 + p.phase) * noiseAmp, p.lz, qm);

      const pr = project(rotate3D(x, y, z, rx, ry), cx, cy, radius);
      const depthAlpha = Math.max(0.10, Math.min(0.82, (pr.z + 1.35) / 2.15));
      const dotR = p.size * pr.scale * (0.78 + qm * 0.26);

      let col = pal.ink;
      if (state.mode === 'entropy') col = p.ringType > 0 ? pal.signal : pal.muted;
      else if (p.ringType === 1) col = pal.cyan;
      else if (p.ringType > 1) col = pal.lavender;
      else col = pal.lavender;

      ctx.fillStyle = rgba(col, depthAlpha * (p.ringType > 0 ? 0.72 : 0.45));
      ctx.beginPath();
      ctx.arc(pr.sx, pr.sy, Math.max(0.9, dotR * 0.75), 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. CONSTELLATION & CORE ONTOLOGY RAYS
    if (qm > 0.12) {
      ctx.save();
      for (const edge of state.constellationEdges) {
        const pa = state.projectedVertices[edge.a];
        const pb = state.projectedVertices[edge.b];
        const active = (pa.axisMatch && pb.axisMatch) &&
          (state.selectedIdx === -1 || pa.isSelected || pb.isSelected);
        const zAlpha = Math.max(0.08, ((pa.z + pb.z) * 0.5 + 1.2) / 2.1);

        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.lineWidth = (pa.isSelected || pb.isSelected) ? 1.5 : 0.85;
        ctx.strokeStyle = (pa.isSelected || pb.isSelected)
          ? rgba(pal.signal, 0.85 * qm)
          : rgba(pal.lavender, (active ? (edge.sameDomain ? 0.34 : 0.15) : 0.04) * zAlpha * qm);
        ctx.stroke();
      }

      for (const pv of state.projectedVertices) {
        if (!pv.axisMatch) continue;
        if (!(pv.isSelected || pv.isHovered || (state.mode === 'machine' && pv.z > 0.12))) continue;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(pv.sx, pv.sy);
        ctx.lineWidth = pv.isSelected ? 1.7 : 0.9;
        ctx.setLineDash(state.mode === 'machine' ? [4, 4] : []);
        ctx.strokeStyle = pv.isSelected ? rgba(pal.cyan, 0.92 * qm) : rgba(pal.lavender, 0.38 * qm);
        ctx.stroke();
        ctx.setLineDash([]);

        if (state.mode === 'machine' && (pv.isSelected || (!isMobile && pv.z > 0.56))) {
          const mx = (cx + pv.sx) * 0.54;
          const my = (cy + pv.sy) * 0.54;
          const pred = pv.q.predicate.replace('schema:', '');
          ctx.font = '600 9px "JetBrains Mono", monospace';
          const tw = ctx.measureText(pred).width + 10;
          drawRoundedRect(ctx, mx - tw / 2, my - 8, tw, 16, 4);
          ctx.fillStyle = pal.coreBg;
          ctx.fill();
          ctx.strokeStyle = rgba(pal.cyan, pv.isSelected ? 0.9 : 0.45);
          ctx.lineWidth = 0.85;
          ctx.stroke();
          ctx.fillStyle = rgba(pal.ink, 0.95);
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(pred, mx, my);
        }
      }
      ctx.restore();
    }

    // 6. TRAVELING ELECTRIC VIOLET & CYAN CITATION PHOTONS
    if (qm > 0.42) {
      for (const pulse of state.pulses) {
        const pv = state.projectedVertices[pulse.vertexIdx];
        if (!pv || !pv.axisMatch) continue;
        if (state.selectedIdx !== -1 && pv.idx !== state.selectedIdx && pv.q.domain !== state.vertices[state.selectedIdx].q.domain) {
          continue;
        }
        const px = lerp(pv.sx, cx, pulse.t);
        const py = lerp(pv.sy, cy, pulse.t);
        const fade = Math.sin(pulse.t * Math.PI);
        const pCol = pulse.isCyan ? pal.cyan : pal.lavender;

        // Luminous halo + crisp photon core
        ctx.fillStyle = rgba(pCol, 0.28 * fade * qm);
        ctx.beginPath();
        ctx.arc(px, py, 6.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = rgba(pCol, 0.96 * fade * qm);
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 7. LUMINOUS CENTER NUCLEUS WITH OFFICIAL VECTOR AIO2O WORDMARK
    ctx.save();
    const coreR = isMobile ? 30 : 38;
    const coreGrad = ctx.createRadialGradient(cx, cy - 8, 4, cx, cy, coreR);
    if (state.theme === 'light') {
      coreGrad.addColorStop(0, '#ffffff');
      coreGrad.addColorStop(1, '#e0ecff');
    } else {
      coreGrad.addColorStop(0, '#102347');
      coreGrad.addColorStop(1, '#080e1c');
    }
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = rgba(pal.signal, state.mode === 'entropy' ? 0.45 : 0.88);
    ctx.lineWidth = 1.6;
    ctx.setLineDash(state.mode === 'entropy' ? [3, 4] : []);
    ctx.beginPath();
    ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Rotating Dual Electric Arcs around Nucleus
    if (qm > 0.2) {
      const arcStart = state.time * 0.48;
      ctx.strokeStyle = rgba(pal.cyan, 0.88 * qm);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR + 6, arcStart, arcStart + Math.PI * 0.46);
      ctx.stroke();
      ctx.strokeStyle = rgba(pal.violet, 0.92 * qm);
      ctx.beginPath();
      ctx.arc(cx, cy, coreR + 6, arcStart + Math.PI, arcStart + Math.PI * 1.46);
      ctx.stroke();
    }

    // Official Infinite-Resolution AIO2O Wordmark
    ctx.save();
    const logoTargetW = isMobile ? 44 : 56;
    const logoScale = logoTargetW / 436.13;
    const logoTargetH = 71.71 * logoScale;
    ctx.translate(cx - logoTargetW / 2, cy - logoTargetH / 2 - 5);
    ctx.scale(logoScale, logoScale);
    ctx.fillStyle = rgba(pal.ink, 0.98);
    for (const p2d of AIO2O_LOGO_PATHS) ctx.fill(p2d);
    ctx.restore();

    ctx.fillStyle = rgba(pal.lavender, 0.95);
    ctx.font = `600 ${isMobile ? 7.2 : 8.2}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      state.mode === 'entropy' ? 'UNSTRUCTURED' : (state.mode === 'machine' ? '@GRAPH' : '18 QUANTA'),
      cx,
      cy + 11.5
    );
    ctx.restore();

    // 8. 18 VERIFIED VERTEX MARKERS (Z-sorted)
    const sorted = [...state.projectedVertices].sort((a, b) => a.z - b.z);
    for (const pv of sorted) {
      const zNorm = Math.max(0.22, Math.min(1, (pv.z + 1.15) / 2.0));
      const dimmed = !pv.axisMatch ||
        (state.selectedIdx !== -1 && !pv.isSelected && pv.q.domain !== state.vertices[state.selectedIdx].q.domain);
      const alpha = dimmed ? zNorm * 0.24 : zNorm;
      const r = (pv.isSelected ? 5.6 : (pv.isHovered ? 4.8 : 3.5)) * pv.scale;

      ctx.save();
      if (pv.isSelected || pv.isHovered) {
        ctx.fillStyle = rgba(pv.isSelected ? pal.cyan : pal.violet, 0.28);
        ctx.beginPath();
        ctx.arc(pv.sx, pv.sy, r * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(pv.sx, pv.sy, r, 0, Math.PI * 2);
      ctx.fillStyle = pv.isSelected
        ? rgba(pal.cyan, 1)
        : (pv.isHovered ? rgba(pal.violet, 1) : pal.coreBg);
      ctx.strokeStyle = pv.isSelected
        ? '#ffffff'
        : rgba(pal.lavender, Math.min(1, alpha * 0.98));
      ctx.lineWidth = pv.isSelected ? 2 : 1.5;
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // 9. ZERO-OVERLAP GLASS CALLOUT PLATES
    if (state.mode === 'entropy' && qm < 0.35) {
      ctx.save();
      ctx.font = `500 ${isMobile ? 10 : 11.5}px "Pretendard Variable", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ENTROPY_FRAGMENTS.forEach((txt, i) => {
        const pv = state.projectedVertices[(i * 2) % state.projectedVertices.length];
        if (!pv) return;
        const a = Math.max(0.22, Math.min(0.80, (pv.z + 1.1) / 2.2)) * (1 - qm * 2.2);
        const fx = Math.max(84, Math.min(w - 84, pv.sx));
        const fy = Math.max(46, Math.min(h - 54, pv.sy - 12));
        ctx.fillStyle = i >= 6 ? rgba(pal.signal, a) : rgba(pal.muted, a);
        ctx.fillText(txt, fx, fy);
      });
      ctx.restore();
    } else if (qm >= 0.35) {
      drawLeaderCallouts(cx, cy, radius, w, h, isMobile, pal, qm);
    }
  }

  function drawLeaderCallouts(cx, cy, radius, w, h, isMobile, pal, qm) {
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

    const minY = isMobile ? 42 : 54;
    const maxY = isMobile ? h - 24 : h - 58;
    const rowGap = isMobile ? 38 : 46;

    function layoutSide(list, side) {
      list.sort((a, b) => a.sy - b.sy);
      const placed = [];
      for (const pv of list) {
        let ly = Math.max(minY, Math.min(maxY, pv.sy));
        for (const prev of placed) {
          if (Math.abs(ly - prev.ly) < rowGap) ly = prev.ly + rowGap;
        }
        ly = Math.min(maxY, ly);
        placed.push({ pv, ly, side });
      }
      for (let i = placed.length - 2; i >= 0; i--) {
        if (placed[i + 1].ly - placed[i].ly < rowGap) {
          placed[i].ly = Math.max(minY, placed[i + 1].ly - rowGap);
        }
      }
      return placed;
    }

    const allPlaced = [...layoutSide(leftSide, 'left'), ...layoutSide(rightSide, 'right')];

    ctx.save();
    for (const item of allPlaced) {
      const { pv, ly, side } = item;
      const isFocus = pv.isSelected || pv.isHovered;
      const shortSchema = pv.q.schemaType
        .replace('SoftwareApplication', 'Software')
        .replace('QuantitativeValue', 'Metric');

      const labelMain = state.mode === 'machine'
        ? `#${pv.q.id.replace('q-', '')}`
        : pv.q.shortLabel;
      const labelSub = state.mode === 'machine'
        ? `${isMobile ? shortSchema : pv.q.schemaType} · ${pv.q.source.date}`
        : `${pv.q.source.name} ${pv.q.source.date}`;

      const mainFont = `${isFocus ? 700 : 600} ${isMobile ? 10.5 : 11.5}px ${state.mode === 'machine' ? '"JetBrains Mono", monospace' : '"Pretendard Variable", sans-serif'}`;
      ctx.font = mainFont;
      const mainW = ctx.measureText(labelMain).width;

      ctx.font = `500 ${isMobile ? 8.5 : 9.2}px "JetBrains Mono", monospace`;
      const subW = ctx.measureText(labelSub).width;
      const boxW = Math.max(mainW, subW) + 18;
      const boxH = isMobile ? 30 : 34;

      const margin = isMobile ? 10 : 18;
      const anchorX = side === 'right'
        ? Math.min(w - boxW - margin, Math.max(cx + radius * (isMobile ? 0.74 : 0.88), pv.sx + 24))
        : Math.max(boxW + margin, Math.min(cx - radius * (isMobile ? 0.74 : 0.88), pv.sx - 24));
      const elbowX = side === 'right' ? anchorX - 12 : anchorX + 12;

      ctx.beginPath();
      ctx.moveTo(pv.sx, pv.sy);
      ctx.lineTo(elbowX, ly);
      ctx.lineTo(anchorX, ly);
      ctx.lineWidth = isFocus ? 1.4 : 0.85;
      ctx.strokeStyle = isFocus ? rgba(pal.cyan, 0.92 * qm) : rgba(pal.lavender, 0.42 * qm);
      ctx.stroke();

      const rectX = side === 'right' ? anchorX : anchorX - boxW;
      const rectY = ly - boxH / 2;

      drawRoundedRect(ctx, rectX, rectY, boxW, boxH, 8);
      ctx.fillStyle = pal.pillBg;
      ctx.fill();
      ctx.strokeStyle = isFocus ? rgba(pal.cyan, 0.95) : pal.pillBorder;
      ctx.lineWidth = isFocus ? 1.4 : 1;
      ctx.stroke();

      ctx.fillStyle = rgba(pal.ink, isFocus ? 1 : 0.92);
      ctx.font = mainFont;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(labelMain, rectX + 9, rectY + 4.5);

      ctx.fillStyle = isFocus ? rgba(pal.cyan, 0.95) : rgba(pal.lavender, 0.88);
      ctx.font = `500 ${isMobile ? 8.5 : 9.2}px "JetBrains Mono", monospace`;
      ctx.fillText(labelSub, rectX + 9, rectY + (isMobile ? 17.5 : 19.5));
    }
    ctx.restore();
  }

  // =========================================================================
  // 2. LIVE MOTION ENGINE: AI NEGOTIATION PRICE-CONVERGENCE SIMULATOR
  // =========================================================================
  function resizeSubCanvas(canvas) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return null;
    const dpr = state.dpr;
    const w = Math.floor(rect.width);
    const h = Math.floor(rect.height);
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }
    return { w, h, ctx: canvas.getContext('2d') };
  }

  function drawNegotiationSim() {
    if (state.activeSol !== 'negotiation' || !dom.negoCanvas) return;
    const info = resizeSubCanvas(dom.negoCanvas);
    if (!info) return;
    const { w, h, ctx: c } = info;
    c.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    // Advance simulation smoothly
    if (!state.reducedMotion) {
      if (state.negoProgress < 1) {
        state.negoProgress = Math.min(1, state.negoProgress + 0.0042);
      } else {
        state.negoHoldTimer += 1;
        if (state.negoHoldTimer > 190) {
          state.negoProgress = 0;
          state.negoHoldTimer = 0;
        }
      }
    } else {
      state.negoProgress = 1;
    }

    const padL = 48;
    const padR = 26;
    const padT = 30;
    const padB = 34;
    const gw = w - padL - padR;
    const gh = h - padT - padB;

    // 4 Negotiation Rounds Data (Index: Supplier Ask vs AI Counter -> Converge 94.2 = +5.8% margin gain)
    const supplierPts = [100.0, 98.2, 95.9, 94.2];
    const aiPts = [90.4, 92.3, 93.5, 94.2];
    const minV = 89.0;
    const maxV = 101.5;

    const toX = (i) => padL + (i / 3) * gw;
    const toY = (v) => padT + ((maxV - v) / (maxV - minV)) * gh;

    // Grid lines
    c.strokeStyle = 'rgba(96, 165, 250, 0.14)';
    c.lineWidth = 1;
    [100, 97, 94.2, 91].forEach((val) => {
      const y = toY(val);
      c.beginPath();
      c.moveTo(padL, y);
      c.lineTo(w - padR, y);
      c.stroke();

      c.fillStyle = val === 94.2 ? '#34D399' : '#989EB0';
      c.font = '600 9.5px "JetBrains Mono", monospace';
      c.textAlign = 'right';
      c.textBaseline = 'middle';
      c.fillText(`${val.toFixed(1)}`, padL - 8, y);
    });

    // Target optimal band highlight
    const bandY1 = toY(94.8);
    const bandY2 = toY(93.6);
    c.fillStyle = 'rgba(52, 211, 153, 0.12)';
    c.fillRect(padL, bandY1, gw, bandY2 - bandY1);

    // X-axis round labels
    ['R1 견적수신', 'R2 전략역제안', 'R3 조건최적화', 'R4 합의완료'].forEach((lbl, i) => {
      c.fillStyle = '#989EB0';
      c.font = '600 10px "Pretendard Variable", sans-serif';
      c.textAlign = 'center';
      c.fillText(lbl, toX(i), h - 14);
    });

    // Interpolate current point along 3 segments
    const segFloat = state.negoProgress * 3;
    const segIdx = Math.min(2, Math.floor(segFloat));
    const segT = segFloat - segIdx;

    function getPartialPolyline(pts) {
      const out = [{ x: toX(0), y: toY(pts[0]), v: pts[0] }];
      for (let i = 0; i <= segIdx; i++) {
        if (i < segIdx) {
          out.push({ x: toX(i + 1), y: toY(pts[i + 1]), v: pts[i + 1] });
        } else {
          const x = lerp(toX(i), toX(i + 1), segT);
          const v = lerp(pts[i], pts[i + 1], segT);
          out.push({ x, y: toY(v), v });
        }
      }
      return out;
    }

    const supLine = getPartialPolyline(supplierPts);
    const aiLine = getPartialPolyline(aiPts);
    const supHead = supLine[supLine.length - 1];
    const aiHead = aiLine[aiLine.length - 1];

    // Shaded Negotiation Gap Area between curves
    c.beginPath();
    supLine.forEach((p, i) => (i === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y)));
    for (let i = aiLine.length - 1; i >= 0; i--) c.lineTo(aiLine[i].x, aiLine[i].y);
    c.closePath();
    const gapGrad = c.createLinearGradient(padL, 0, w - padR, 0);
    gapGrad.addColorStop(0, 'rgba(37, 99, 235, 0.22)');
    gapGrad.addColorStop(1, 'rgba(52, 211, 153, 0.25)');
    c.fillStyle = gapGrad;
    c.fill();

    // Draw Supplier Ask Line (Coral)
    c.beginPath();
    supLine.forEach((p, i) => (i === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y)));
    c.strokeStyle = '#FF5C6C';
    c.lineWidth = 2.4;
    c.stroke();

    // Draw AIO2O Agent Strategy Line (Electric Violet -> Cyan)
    const aiGrad = c.createLinearGradient(padL, 0, w - padR, 0);
    aiGrad.addColorStop(0, '#2563EB');
    aiGrad.addColorStop(1, '#38BDF8');
    c.beginPath();
    aiLine.forEach((p, i) => (i === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y)));
    c.strokeStyle = aiGrad;
    c.lineWidth = 2.8;
    c.stroke();

    // Active Pulsing Heads
    [
      { p: supHead, col: '#FF5C6C', lbl: `공급사 ${supHead.v.toFixed(1)}` },
      { p: aiHead, col: '#38BDF8', lbl: `AI 에이전트 ${aiHead.v.toFixed(1)}` }
    ].forEach((node, idx) => {
      c.fillStyle = idx === 0 ? 'rgba(255,92,108,0.28)' : 'rgba(56,189,248,0.32)';
      c.beginPath();
      c.arc(node.p.x, node.p.y, 8 + Math.sin(state.time * 5) * 2, 0, Math.PI * 2);
      c.fill();

      c.fillStyle = node.col;
      c.beginPath();
      c.arc(node.p.x, node.p.y, 4, 0, Math.PI * 2);
      c.fill();

      // Tag badge
      if (state.negoProgress < 0.94) {
        c.font = '700 10px "Pretendard Variable", sans-serif';
        const tw = c.measureText(node.lbl).width + 12;
        const bx = Math.min(w - padR - tw, Math.max(padL, node.p.x - tw / 2));
        const by = idx === 0 ? node.p.y - 24 : node.p.y + 10;
        drawRoundedRect(c, bx, by, tw, 18, 5);
        c.fillStyle = 'rgba(14, 18, 26, 0.92)';
        c.fill();
        c.strokeStyle = node.col;
        c.lineWidth = 1;
        c.stroke();
        c.fillStyle = '#F2F2F7';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(node.lbl, bx + tw / 2, by + 9.5);
      }
    });

    // Converged Deal Locked Badge
    if (state.negoProgress >= 0.94) {
      const gx = toX(3);
      const gy = toY(94.2);
      c.fillStyle = 'rgba(52, 211, 153, 0.32)';
      c.beginPath();
      c.arc(gx, gy, 15 + Math.sin(state.time * 6) * 3, 0, Math.PI * 2);
      c.fill();

      const badgeW = 148;
      const bx = gx - badgeW - 14;
      const by = gy - 26;
      drawRoundedRect(c, bx, by, badgeW, 32, 8);
      c.fillStyle = '#0C1629';
      c.fill();
      c.strokeStyle = '#34D399';
      c.lineWidth = 1.5;
      c.stroke();
      c.fillStyle = '#34D399';
      c.font = '700 11px "JetBrains Mono", monospace';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText('DEAL LOCKED · +5.8%', bx + badgeW / 2, by + 16.5);
    }

    // Legend Top-Left
    c.font = '600 10.5px "Pretendard Variable", sans-serif';
    c.textAlign = 'left';
    c.fillStyle = '#FF5C6C';
    c.fillText('● 공급사 제시가', padL + 6, 14);
    c.fillStyle = '#60A5FA';
    c.fillText('● AIO2O AI 목표가 전략', padL + 106, 14);

    if (dom.negoReadout) {
      const round = Math.min(4, Math.floor(state.negoProgress * 3.99) + 1);
      const gain = (100 - supHead.v).toFixed(1);
      dom.negoReadout.textContent = state.negoProgress >= 0.94
        ? `● ROUND 04 LOCKED · SAVED +5.8%`
        : `● ROUND 0${round} LIVE · SAVING +${gain}%`;
    }
  }

  // =========================================================================
  // 3. LIVE MOTION ENGINE: ON-DEVICE AI ACOUSTIC NOISE & TV-ECHO DSP WAVEFORM
  // =========================================================================
  function drawAcousticDSP() {
    if (state.activeSol !== 'ondevice' || !dom.acousticCanvas) return;
    const info = resizeSubCanvas(dom.acousticCanvas);
    if (!info) return;
    const { w, h, ctx: c } = info;
    c.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    const midX = w * 0.5;
    const midY = h * 0.52;
    const t = state.time * 3.2;

    // Subtle horizontal centerline
    c.strokeStyle = 'rgba(96, 165, 250, 0.16)';
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(12, midY);
    c.lineTo(w - 12, midY);
    c.stroke();

    // Left Zone: Noisy Ambient + TV Echo Wave (Coral / Amber)
    c.beginPath();
    for (let x = 14; x < midX - 42; x += 2) {
      const norm = (x - 14) / (midX - 56);
      const env = Math.sin(norm * Math.PI);
      const noise =
        Math.sin(x * 0.14 - t * 1.9) * 28 +
        Math.sin(x * 0.37 + t * 3.1) * 16 +
        Math.cos(x * 0.61 - t * 2.4) * 11;
      const y = midY + noise * (0.42 + env * 0.58);
      if (x === 14) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.strokeStyle = '#FF5C6C';
    c.lineWidth = 2;
    c.stroke();

    // Secondary TV Echo Ghost Wave (Left)
    c.beginPath();
    for (let x = 14; x < midX - 42; x += 3) {
      const echo = Math.sin(x * 0.21 - t * 1.4 + 1.2) * 20 + Math.cos(x * 0.45 - t * 2.1) * 9;
      const y = midY + echo * 0.72;
      if (x === 14) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    c.strokeStyle = 'rgba(255, 176, 32, 0.55)';
    c.lineWidth = 1.4;
    c.stroke();

    // Right Zone: Crystal-Clear Purified Voice Command Wave (Electric Cyan + Emerald)
    c.beginPath();
    for (let x = midX + 42; x < w - 14; x += 2) {
      const norm = (x - (midX + 42)) / (w - midX - 56);
      const env = Math.sin(norm * Math.PI);
      const pure = Math.sin(x * 0.065 - t * 1.6) * 34 * (0.35 + env * 0.65);
      const y = midY + pure;
      if (x === midX + 42) c.moveTo(x, y);
      else c.lineTo(x, y);
    }
    const cleanGrad = c.createLinearGradient(midX + 42, 0, w - 14, 0);
    cleanGrad.addColorStop(0, '#60A5FA');
    cleanGrad.addColorStop(0.5, '#38BDF8');
    cleanGrad.addColorStop(1, '#34D399');
    c.strokeStyle = cleanGrad;
    c.lineWidth = 2.8;
    c.stroke();

    // Center Glowing AIO2O NPU sLM Chip Gate
    const chipW = 84;
    const chipH = 104;
    const chipX = midX - chipW / 2;
    const chipY = midY - chipH / 2;

    const glow = c.createRadialGradient(midX, midY, 8, midX, midY, 76);
    glow.addColorStop(0, 'rgba(37, 99, 235, 0.48)');
    glow.addColorStop(1, 'rgba(37, 99, 235, 0)');
    c.fillStyle = glow;
    c.beginPath();
    c.arc(midX, midY, 76, 0, Math.PI * 2);
    c.fill();

    // Chip pins
    c.strokeStyle = '#60A5FA';
    c.lineWidth = 1.6;
    for (let i = 0; i < 5; i++) {
      const py = chipY + 16 + i * 18;
      c.beginPath();
      c.moveTo(chipX - 8, py); c.lineTo(chipX, py);
      c.moveTo(chipX + chipW, py); c.lineTo(chipX + chipW + 8, py);
      c.stroke();
    }

    drawRoundedRect(c, chipX, chipY, chipW, chipH, 12);
    c.fillStyle = '#0C1629';
    c.fill();
    c.strokeStyle = '#60A5FA';
    c.lineWidth = 1.8;
    c.stroke();

    // Scanning light bar inside chip
    const scanY = chipY + 10 + ((Math.sin(state.time * 2.6) + 1) * 0.5) * (chipH - 20);
    c.strokeStyle = 'rgba(56, 189, 248, 0.65)';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(chipX + 8, scanY);
    c.lineTo(chipX + chipW - 8, scanY);
    c.stroke();

    c.fillStyle = '#BFDBFE';
    c.font = '700 10px "JetBrains Mono", monospace';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('AIO2O', midX, midY - 14);
    c.fillStyle = '#FFFFFF';
    c.font = '800 11.5px "JetBrains Mono", monospace';
    c.fillText('NPU sLM', midX, midY + 4);
    c.fillStyle = '#34D399';
    c.font = '600 8.5px "JetBrains Mono", monospace';
    c.fillText('ECHO OFF', midX, midY + 22);

    // Top-left & Top-right zone headers
    c.font = '700 10.5px "Pretendard Variable", sans-serif';
    c.textAlign = 'left';
    c.fillStyle = '#FF5C6C';
    c.fillText('입력: 생활 잡음 + TV 에코', 16, 18);

    c.textAlign = 'right';
    c.fillStyle = '#34D399';
    c.fillText('출력: 서버 없는 기기 내 순수 음성 인식', w - 16, 18);

    // Bottom status pills
    c.font = '600 9.5px "JetBrains Mono", monospace';
    c.textAlign = 'left';
    c.fillStyle = '#989EB0';
    c.fillText('RAW MIC INPUT · SNR +4dB', 16, h - 14);
    c.textAlign = 'right';
    c.fillStyle = '#38BDF8';
    c.fillText('LOCAL INFERENCE · 0 CLOUD CALLS', w - 16, h - 14);
  }

  // =========================================================================
  // MAIN 60FPS ANIMATION LOOP
  // =========================================================================
  function tick() {
    state.time += 0.016;

    // Spring-physics quantization morph
    const force = (state.quantTarget - state.quantMorph) * 0.085;
    state.quantVel = (state.quantVel + force) * 0.78;
    state.quantMorph += state.quantVel;
    if (Math.abs(state.quantTarget - state.quantMorph) < 0.001 && Math.abs(state.quantVel) < 0.001) {
      state.quantMorph = state.quantTarget;
      state.quantVel = 0;
    }

    // 3D Camera rotation
    if (!state.dragging) {
      if (state.targetRotY !== null && state.targetRotX !== null) {
        const dY = normalizeAngleDelta(state.targetRotY, state.rotY);
        const dX = state.targetRotX - state.rotX;
        state.rotY += dY * 0.085;
        state.rotX += dX * 0.085;
        if (Math.abs(dY) < 0.004 && Math.abs(dX) < 0.004) {
          state.targetRotY = null;
          state.targetRotX = null;
          state.velY = 0.0012;
        }
      } else if (!state.reducedMotion) {
        state.rotY += state.velY;
        state.rotX += state.velX;
        state.velY = lerp(state.velY, state.mode === 'entropy' ? 0.0012 : 0.0024, 0.03);
        state.velX *= 0.94;
        state.rotX = lerp(state.rotX, 0.22, 0.01);
      }
    }

    // Advance citation photons
    if (!state.reducedMotion) {
      for (const pulse of state.pulses) {
        pulse.t += pulse.speed;
        if (pulse.t >= 1) pulse.t = 0;
      }
    }

    drawHero3D();
    drawNegotiationSim();
    drawAcousticDSP();

    requestAnimationFrame(tick);
  }

  // =========================================================================
  // UI STATE SYNC: DOSSIER, MODE, THEME, FILTERS, TABS, FAQ, MODALS, FORM
  // =========================================================================
  function updateDossier() {
    if (!state.data) return;
    const isCore = state.selectedIdx < 0 || !state.data.quanta[state.selectedIdx];
    const item = isCore ? state.data.core : state.data.quanta[state.selectedIdx];
    const domainLabel = isCore
      ? 'AIO2O 공식'
      : (state.data.domains.find((d) => d.id === item.domain)?.label || item.domain);

    if (dom.dosIdx) {
      dom.dosIdx.textContent = isCore
        ? `CORE / ${state.data.quanta.length}`
        : `${String(state.selectedIdx + 1).padStart(2, '0')} / ${state.data.quanta.length}`;
    }
    dom.dosDomain.textContent = domainLabel;
    dom.dosSource.textContent = `${item.source.name} (${item.source.date}) ↗`;
    dom.dosSource.href = item.source.url;
    dom.dosTitle.textContent = item.title;
    dom.dosMetric.textContent = item.metric;
    dom.dosSummary.textContent = item.summary;

    if (dom.dosTriple) {
      dom.dosTriple.innerHTML = '';
      const s1 = document.createElement('span');
      s1.textContent = item.triple.subject;
      const s2 = document.createElement('span');
      s2.className = 't-pred';
      s2.textContent = `—[${item.triple.predicate}]→`;
      const s3 = document.createElement('span');
      s3.textContent = item.triple.object;
      dom.dosTriple.append(s1, s2, s3);
    }

    const snippet = isCore
      ? item.jsonldSnippet
      : {
          '@type': item.schemaType,
          '@id': `https://www.o2osolution.ai/#${item.id}`,
          predicate: item.predicate,
          name: item.title,
          measuredValue: item.metric,
          citation: { name: item.source.name, datePublished: item.source.date, url: item.source.url }
        };
    dom.dosViewMachine.textContent = JSON.stringify(snippet, null, 2);

    const isEntropy = state.mode === 'entropy';
    const isMachine = state.mode === 'machine';
    dom.dosViewHuman.hidden = isEntropy || isMachine;
    dom.dosViewEntropy.hidden = !isEntropy;
    dom.dosViewMachine.hidden = !isMachine;
  }

  function setMode(nextMode) {
    state.mode = nextMode;
    state.quantTarget = nextMode === 'entropy' ? 0.0 : 1.0;

    document.querySelectorAll('[data-mode]').forEach((btn) => {
      const active = btn.dataset.mode === nextMode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (dom.stageHudStatus) {
      dom.stageHudStatus.textContent = nextMode === 'entropy'
        ? 'STATE 00 · UNSTRUCTURED WEB NOISE'
        : nextMode === 'machine'
          ? 'STATE 02 · SCHEMA.ORG @GRAPH MACHINE VIEW'
          : 'STATE 01 · 18 VERIFIED QUANTA · DRAG 3D';
    }
    updateDossier();
  }

  function setTheme(nextTheme) {
    state.theme = nextTheme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    try { localStorage.setItem('aio2o_theme', state.theme); } catch (e) {}
    const meta = document.getElementById('theme-color-meta');
    if (meta) meta.setAttribute('content', state.theme === 'light' ? '#F6F8FB' : '#07080B');
    if (dom.themeIcon) dom.themeIcon.textContent = state.theme === 'light' ? '☾' : '☀';
    if (dom.themeLabel) dom.themeLabel.textContent = state.theme === 'light' ? 'DARK' : 'LIGHT';
  }

  function selectVertex(idx) {
    state.selectedIdx = idx;
    if (state.mode === 'entropy' && idx >= 0) setMode('quantized');
    focusVertex3D(idx);
    updateDossier();
  }

  function selectVertexById(id) {
    if (!state.data) return;
    const idx = state.data.quanta.findIndex((q) => q.id === id);
    selectVertex(idx);
  }

  function setAxisFilter(axis) {
    state.activeAxis = axis;
    document.querySelectorAll('[data-axis]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.axis === axis);
    });
    if (axis !== 'all') {
      const firstMatch = state.data.quanta.findIndex((q) => q.domain === axis);
      if (firstMatch >= 0) selectVertex(firstMatch);
    } else {
      selectVertex(-1);
    }
  }

  // Modal Helpers
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add('is-open'));
    if (id === 'video-modal' && dom.introVideo) {
      dom.introVideo.play().catch(() => {});
    }
    if (id === 'qa-drawer' && dom.qaInput) {
      setTimeout(() => dom.qaInput.focus(), 120);
    }
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    if (id === 'video-modal' && dom.introVideo) {
      dom.introVideo.pause();
    }
    setTimeout(() => {
      if (!el.classList.contains('is-open')) el.hidden = true;
    }, 240);
  }

  // Grounded AI Q&A Search (18 Quanta + 24 DOM FAQs)
  function buildFaqIndex() {
    return Array.from(document.querySelectorAll('#faq-grid .faq-item')).map((el) => ({
      q: el.querySelector('summary')?.textContent?.trim() || '',
      a: el.querySelector('.faq-answer')?.textContent?.trim() || '',
      cat: el.dataset.cat || ''
    }));
  }

  function runGroundedQuery(rawQuery) {
    const query = rawQuery.trim();
    if (!query || !state.data) return;

    // 1. Check presets first
    const preset = state.data.presets.find(
      (p) => p.query === query || p.label === query
    );
    if (preset) {
      if (preset.focusNode && preset.focusNode !== 'core-aio2o') {
        selectVertexById(preset.focusNode);
      } else {
        selectVertex(-1);
      }
      renderQaResult(preset.query, preset.answer, preset.highlightNodes || []);
      return;
    }

    // 2. Token score across 18 Quanta & 24 FAQs
    const tokens = query.toLowerCase().split(/[\s,?!·/]+/).filter((t) => t.length >= 2);
    const scoredQ = state.data.quanta
      .map((q) => {
        const hay = `${q.title} ${q.summary} ${q.metric} ${q.tags.join(' ')} ${q.source.name}`.toLowerCase();
        let score = 0;
        for (const tk of tokens) if (hay.includes(tk)) score += 3;
        if (hay.includes(query.toLowerCase())) score += 6;
        return { q, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    const faqIndex = buildFaqIndex();
    const scoredF = faqIndex
      .map((f) => {
        const hay = `${f.q} ${f.a}`.toLowerCase();
        let score = 0;
        for (const tk of tokens) if (hay.includes(tk)) score += 2;
        if (hay.includes(query.toLowerCase())) score += 5;
        return { f, score };
      })
      .filter((x) => x.score > 0)
      .sort((a, b) => b.score - a.score);

    if (scoredQ.length === 0 && scoredF.length === 0) {
      renderQaResult(
        query,
        '입력하신 질의와 직접 일치하는 공식 기록을 찾지 못했습니다. “KT커머스 협상”, “ADO2 금남시장”, “온디바이스 특허”, “비용”, “PoC”, “수상 실적” 같은 키워드로 검색해 보세요.',
        []
      );
      return;
    }

    const parts = [];
    const nodeIds = [];
    if (scoredQ.length > 0) {
      selectVertexById(scoredQ[0].q.id);
      scoredQ.slice(0, 2).forEach((item) => {
        parts.push(item.q.aiCitation);
        nodeIds.push(item.q.id);
      });
    }
    if (scoredF.length > 0) {
      parts.push(`[공식 FAQ] ${scoredF[0].f.a}`);
    }
    renderQaResult(query, parts.join(' '), nodeIds);
  }

  function renderQaResult(question, answerText, nodeIds) {
    dom.qaOutput.innerHTML = '';
    const qEl = document.createElement('div');
    qEl.className = 'qa-ans-q';
    qEl.textContent = `Q. ${question}`;

    const aEl = document.createElement('p');
    aEl.style.margin = '0';
    aEl.textContent = answerText;

    dom.qaOutput.append(qEl, aEl);

    if (nodeIds.length > 0 && state.data) {
      const links = document.createElement('div');
      links.className = 'qa-ans-links';
      nodeIds.forEach((id) => {
        const q = state.data.quanta.find((item) => item.id === id);
        if (!q) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'qa-ans-link';
        btn.textContent = `✦ ${q.shortLabel} (${q.source.name})`;
        btn.addEventListener('click', () => {
          selectVertexById(q.id);
          closeModal('qa-drawer');
        });
        links.appendChild(btn);
      });
      dom.qaOutput.appendChild(links);
    }
  }

  // Machine-Readable File Preview Modal
  async function openCodePreview(target) {
    dom.codeModalTitle.textContent = target === 'schema-graph' ? 'Schema.org @graph (Inline JSON-LD)' : `/${target}`;
    dom.codeModalBody.textContent = '불러오는 중...';
    openModal('code-modal');

    if (target === 'schema-graph') {
      const scriptEl = document.getElementById('schema-graph');
      try {
        dom.codeModalBody.textContent = JSON.stringify(JSON.parse(scriptEl.textContent), null, 2);
      } catch (e) {
        dom.codeModalBody.textContent = scriptEl ? scriptEl.textContent : '';
      }
      return;
    }

    try {
      const res = await fetch(target);
      const txt = await res.text();
      if (target.endsWith('.json')) {
        dom.codeModalBody.textContent = JSON.stringify(JSON.parse(txt), null, 2);
      } else {
        dom.codeModalBody.textContent = txt;
      }
    } catch (err) {
      dom.codeModalBody.textContent = `파일을 불러오지 못했습니다: ${target}`;
    }
  }

  // =========================================================================
  // SCROLL CHOREOGRAPHY: PROGRESS BAR, [data-anim] REVEALS & [data-count]
  // =========================================================================
  function initScrollChoreography() {
    // 1. Reading progress bar
    const progressEl = document.getElementById('scroll-progress');
    const updateProgress = () => {
      if (!progressEl) return;
      const scrollTop = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressEl.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100).toFixed(1)}%`;
    };
    window.addEventListener('scroll', updateProgress, { passive: true });
    updateProgress();

    // 2. Staggered reveal animations
    const animEls = document.querySelectorAll('[data-anim]');
    if ('IntersectionObserver' in window && !state.reducedMotion) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
      );
      animEls.forEach((el) => io.observe(el));
    } else {
      animEls.forEach((el) => el.classList.add('is-in'));
    }

    // 3. Cubic Ease-Out Count-Up for Bento KPI Numbers
    const countEls = document.querySelectorAll('[data-count]');
    if ('IntersectionObserver' in window && !state.reducedMotion) {
      const countIo = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.count, 10);
            const prefix = el.dataset.prefix || '';
            const suffix = el.dataset.suffix || '';
            if (Number.isNaN(target)) return;

            const startTime = performance.now();
            const duration = 1150;
            const step = (now) => {
              const p = Math.min(1, (now - startTime) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              const cur = Math.round(target * eased);
              el.textContent = `${prefix}${cur.toLocaleString('ko-KR')}${suffix}`;
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
            countIo.unobserve(el);
          });
        },
        { threshold: 0.25 }
      );
      countEls.forEach((el) => countIo.observe(el));
    }
  }

  // =========================================================================
  // POINTER & TOUCH INTERACTION ON 3D CANVAS
  // =========================================================================
  function bindCanvasInteractions() {
    const canvas = dom.canvas;

    function getHitVertex(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      let best = -1;
      let bestDist = 26;
      for (const pv of state.projectedVertices) {
        if (!pv.axisMatch) continue;
        const d = Math.hypot(pv.sx - x, pv.sy - y);
        if (d < bestDist) {
          bestDist = d;
          best = pv.idx;
        }
      }
      return best;
    }

    canvas.addEventListener('pointerdown', (e) => {
      state.dragging = true;
      state.dragMoved = false;
      state.lastPtrX = e.clientX;
      state.lastPtrY = e.clientY;
      state.targetRotY = null;
      state.targetRotX = null;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      state.mouseNdcX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      state.mouseNdcY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

      if (state.dragging) {
        const dx = e.clientX - state.lastPtrX;
        const dy = e.clientY - state.lastPtrY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) state.dragMoved = true;
        state.rotY += dx * 0.0075;
        state.rotX = Math.max(-1.05, Math.min(1.05, state.rotX + dy * 0.0065));
        state.velY = dx * 0.0009;
        state.velX = dy * 0.0005;
        state.lastPtrX = e.clientX;
        state.lastPtrY = e.clientY;
        return;
      }

      const hit = getHitVertex(e.clientX, e.clientY);
      state.hoveredIdx = hit;
      canvas.style.cursor = hit >= 0 ? 'pointer' : 'grab';
    });

    canvas.addEventListener('pointerup', (e) => {
      if (!state.dragMoved) {
        const hit = getHitVertex(e.clientX, e.clientY);
        if (hit >= 0) {
          selectVertex(hit);
        } else {
          // Clicking core nucleus returns to Core overview
          const rect = canvas.getBoundingClientRect();
          const cx = rect.width * 0.5;
          const cy = rect.width < 560 ? rect.height * 0.52 : rect.height * 0.49;
          if (Math.hypot(e.clientX - rect.left - cx, e.clientY - rect.top - cy) < 42) {
            selectVertex(-1);
          }
        }
      }
      state.dragging = false;
    });

    canvas.addEventListener('pointerleave', () => {
      state.hoveredIdx = -1;
      state.mouseNdcX = 0;
      state.mouseNdcY = 0;
    });
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  async function init() {
    dom.heroVisual = document.getElementById('hero-visual');
    dom.canvas = document.getElementById('quantum-canvas');
    dom.negoCanvas = document.getElementById('nego-canvas');
    dom.negoReadout = document.getElementById('nego-live-readout');
    dom.acousticCanvas = document.getElementById('acoustic-canvas');

    dom.dosIdx = document.getElementById('dos-idx');
    dom.dosDomain = document.getElementById('dos-domain');
    dom.dosSource = document.getElementById('dos-source');
    dom.dosTitle = document.getElementById('dos-title');
    dom.dosMetric = document.getElementById('dos-metric');
    dom.dosSummary = document.getElementById('dos-summary');
    dom.dosTriple = document.getElementById('dos-triple');
    dom.dosViewHuman = document.getElementById('dos-view-human');
    dom.dosViewEntropy = document.getElementById('dos-view-entropy');
    dom.dosViewMachine = document.getElementById('dos-view-machine');
    dom.stageHudStatus = document.getElementById('stage-hud-status');

    dom.themeToggle = document.getElementById('theme-toggle');
    dom.themeIcon = document.getElementById('theme-icon');
    dom.themeLabel = document.getElementById('theme-label');

    dom.qaPresets = document.getElementById('qa-presets');
    dom.qaOutput = document.getElementById('qa-output');
    dom.qaForm = document.getElementById('qa-form');
    dom.qaInput = document.getElementById('qa-input');
    dom.introVideo = document.getElementById('intro-video-el');
    dom.codeModalTitle = document.getElementById('code-modal-title');
    dom.codeModalBody = document.getElementById('code-modal-body');

    // Apply initial theme button label
    setTheme(state.theme);

    // Theme toggle
    dom.themeToggle?.addEventListener('click', () => {
      setTheme(state.theme === 'dark' ? 'light' : 'dark');
    });

    // Mode switchers (PC + Mobile)
    document.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    // Domain axis filters
    document.querySelectorAll('[data-axis]').forEach((btn) => {
      btn.addEventListener('click', () => setAxisFilter(btn.dataset.axis));
    });

    // Hero KPI tile clicks -> Focus corresponding verified node in 3D sphere!
    document.querySelectorAll('[data-focus-node]').forEach((btn) => {
      btn.addEventListener('click', () => selectVertexById(btn.dataset.focusNode));
    });

    // Dossier step controls
    document.getElementById('dos-prev')?.addEventListener('click', () => {
      if (!state.data) return;
      const len = state.data.quanta.length;
      const next = state.selectedIdx <= 0 ? len - 1 : state.selectedIdx - 1;
      selectVertex(next);
    });
    document.getElementById('dos-next')?.addEventListener('click', () => {
      if (!state.data) return;
      const len = state.data.quanta.length;
      const next = state.selectedIdx >= len - 1 ? 0 : state.selectedIdx + 1;
      selectVertex(next);
    });
    document.getElementById('dos-core')?.addEventListener('click', () => selectVertex(-1));

    // 3-Solution Live Motion Graphics Studio Tabs
    document.querySelectorAll('[data-sol]').forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.sol;
        state.activeSol = target;
        document.querySelectorAll('[data-sol]').forEach((t) => {
          const active = t.dataset.sol === target;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        document.querySelectorAll('[data-sol-panel]').forEach((p) => {
          p.classList.toggle('is-active', p.dataset.solPanel === target);
        });
        if (target === 'negotiation') {
          state.negoProgress = 0;
          state.negoHoldTimer = 0;
        }
      });
    });

    // Replay negotiation simulator button
    document.getElementById('nego-replay-btn')?.addEventListener('click', () => {
      state.negoProgress = 0;
      state.negoHoldTimer = 0;
    });

    // Preset inquiry solution selector links
    document.querySelectorAll('[data-preset-sol]').forEach((link) => {
      link.addEventListener('click', () => {
        const selectEl = document.getElementById('inq-solution');
        if (selectEl) selectEl.value = link.dataset.presetSol;
      });
    });

    // Partner marquee pause toggle
    const marqueeBox = document.getElementById('partner-marquee');
    const marqueeBtn = document.getElementById('marquee-toggle-btn');
    marqueeBtn?.addEventListener('click', () => {
      const paused = marqueeBox.classList.toggle('is-paused');
      marqueeBtn.setAttribute('aria-pressed', String(paused));
      marqueeBtn.textContent = paused ? '로고 흐름 재개' : '로고 흐름 멈춤';
    });

    // 24-FAQ Category Filter
    document.querySelectorAll('[data-faq-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cat = btn.dataset.faqCat;
        document.querySelectorAll('[data-faq-cat]').forEach((b) => {
          b.classList.toggle('is-active', b.dataset.faqCat === cat);
        });
        document.querySelectorAll('#faq-grid .faq-item').forEach((item) => {
          const show = cat === 'all' || item.dataset.cat === cat;
          item.classList.toggle('is-hidden', !show);
        });
      });
    });

    // Modals: QA, Intro Video, Code Preview
    ['open-qa-nav', 'open-qa-hero', 'open-qa-contact'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', () => openModal('qa-drawer'));
    });
    document.querySelectorAll('[data-open-video]').forEach((btn) => {
      btn.addEventListener('click', () => openModal('video-modal'));
    });
    document.querySelectorAll('[data-preview]').forEach((btn) => {
      btn.addEventListener('click', () => openCodePreview(btn.dataset.preview));
    });
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => closeModal(el.dataset.closeModal));
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        ['qa-drawer', 'video-modal', 'code-modal'].forEach(closeModal);
      }
    });

    // QA Form
    dom.qaForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      runGroundedQuery(dom.qaInput.value);
    });

    // Consultation Inquiry Form
    const inqForm = document.getElementById('inquiry-form');
    const inqFeedback = document.getElementById('inquiry-feedback');
    inqForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const company = document.getElementById('inq-company').value.trim();
      const name = document.getElementById('inq-name').value.trim();
      const email = document.getElementById('inq-email').value.trim();
      const phone = document.getElementById('inq-phone').value.trim();
      const solution = document.getElementById('inq-solution').value;
      const msg = document.getElementById('inq-msg').value.trim();
      const consent = document.getElementById('inq-consent').checked;

      if (!company || !name || !email || !msg || !consent) {
        inqFeedback.hidden = false;
        inqFeedback.style.color = 'var(--coral)';
        inqFeedback.textContent = '필수 항목(회사명, 담당자명, 이메일, 문의 내용, 개인정보 동의)을 모두 입력해 주세요.';
        return;
      }

      const subject = encodeURIComponent(`[AIO2O 도입문의] ${company} · ${solution}`);
      const body = encodeURIComponent(
        `회사·기관명: ${company}\n담당자명: ${name}\n이메일: ${email}\n연락처: ${phone || '-'}\n관심 솔루션: ${solution}\n\n문의 내용:\n${msg}`
      );
      inqFeedback.hidden = false;
      inqFeedback.style.color = 'var(--emerald)';
      inqFeedback.innerHTML =
        `✓ 문의 내용이 정리되었습니다. 빠른 접수를 위해 <a href="mailto:contact@o2o.kr?subject=${subject}&body=${body}" style="text-decoration:underline;color:var(--accent-3);">메일 앱으로 바로 발송(contact@o2o.kr)</a>하시거나 070-4260-8310으로 연락 주세요.`;
    });

    // Fetch Quantized Knowledge Graph JSON
    try {
      const res = await fetch('data/knowledge-graph.json');
      state.data = await res.json();
    } catch (err) {
      console.error('Failed to load knowledge-graph.json', err);
      return;
    }

    // Populate QA Presets
    if (dom.qaPresets && state.data.presets) {
      dom.qaPresets.innerHTML = '';
      state.data.presets.forEach((p) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'qa-preset';
        btn.textContent = p.label;
        btn.addEventListener('click', () => {
          dom.qaInput.value = p.query;
          runGroundedQuery(p.query);
        });
        dom.qaPresets.appendChild(btn);
      });
    }

    build3DTopology();
    resizeHeroCanvas();
    bindCanvasInteractions();
    updateDossier();
    initScrollChoreography();

    window.addEventListener('resize', resizeHeroCanvas);
    requestAnimationFrame(tick);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
