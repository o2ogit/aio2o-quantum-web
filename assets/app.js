/* ==========================================================================
   AIO2O Official Corporate Homepage v5 — Enterprise Motion & Interaction Engine
   1. CEO's 3D Knowledge Quantization Orbital Sphere (#quantum-canvas)
   2. Salesforce-Style 4-Tab Auto-Progress Spotlight Reel (6s + Pause)
   3. Live 60fps AI Negotiation (#nego-canvas) & On-Device DSP (#acoustic-canvas)
   4. Mid-Page Zero-Friction 1-Field Diagnosis Flow (#diag-form)
   5. 3D Perspective Coverflow Customer Case Carousel (#coverflow-stage)
   6. Objection-First 24-FAQ Filter, Scrollspy, KPI Count-Up & Modals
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

  function lerp(a, b, t) { return a + (b - a) * t; }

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
    return { sx: cx + p.x * radius * depth, sy: cy + p.y * radius * depth, z: p.z, scale: depth };
  }

  const state = {
    data: null,
    theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
    mode: 'quantized',
    activeAxis: 'all',
    selectedIdx: -1,
    hoveredIdx: -1,

    // Spotlight Reel State (0=AEO, 1=Negotiation, 2=Marketing, 3=On-Device)
    reelIdx: 0,
    reelPaused: false,
    reelTimer: null,

    // 3D Coverflow State (0..4)
    cfIdx: 0,
    cfPaused: false,
    cfTimer: null,

    // 3D Sphere Camera & Physics
    rotY: 0.42,
    rotX: 0.22,
    velY: 0.0025,
    velX: 0,
    targetRotY: null,
    targetRotX: null,
    dragging: false,
    dragMoved: false,
    lastPtrX: 0,
    lastPtrY: 0,
    mouseNdcX: 0,
    mouseNdcY: 0,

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

    negoProgress: 0,
    negoHoldTimer: 0
  };

  const dom = {};
  let ctx = null;

  // =========================================================================
  // 1. 3D KNOWLEDGE QUANTIZATION ORBITAL SPHERE (OBSIDIAN + SAPPHIRE BLUE)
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
      const cRad = 0.55 + rand() * 1.15;
      const cPhi = Math.acos(2 * rand() - 1);
      const cTheta = rand() * Math.PI * 2;
      return {
        idx: i,
        q,
        domainObj: state.data.domains.find((d) => d.id === q.domain),
        lattice: { x: Math.cos(theta) * rAtY, y, z: Math.sin(theta) * rAtY },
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
        const dist = Math.hypot(a.lattice.x - b.lattice.x, a.lattice.y - b.lattice.y, a.lattice.z - b.lattice.z);
        if (a.q.domain === b.q.domain || dist < 0.78) {
          state.constellationEdges.push({ a: i, b: j, sameDomain: a.q.domain === b.q.domain });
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
        lx = Math.cos(th) * rr * shellR; ly = py * shellR; lz = Math.sin(th) * rr * shellR;
      } else {
        const k = i - 240;
        const ang = (k / 40) * Math.PI * 2;
        const rRing = 1.15;
        if (k < 40) { lx = Math.cos(ang) * rRing; ly = 0; lz = Math.sin(ang) * rRing; ringType = 1; }
        else if (k < 80) { lx = Math.cos(ang) * rRing; ly = Math.sin(ang) * rRing * 0.86; lz = Math.sin(ang) * rRing * 0.5; ringType = 2; }
        else { lx = Math.cos(ang) * rRing * 0.5; ly = Math.sin(ang) * rRing * 0.86; lz = Math.cos(ang) * rRing * 0.86; ringType = 3; }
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
      state.pulses.push({ vertexIdx: i % state.vertices.length, t: rand(), speed: 0.0048 + rand() * 0.0042, isCyan: i % 3 === 0 });
    }
  }

  function focusVertex3D(idx) {
    if (idx < 0 || !state.vertices[idx]) {
      state.targetRotY = null;
      state.targetRotX = null;
      return;
    }
    const v = state.vertices[idx].lattice;
    state.targetRotY = Math.atan2(v.x, v.z);
    state.targetRotX = Math.max(-0.75, Math.min(0.75, Math.atan2(v.y, Math.hypot(v.x, v.z)) * 0.75));
  }

  function getPalette() {
    if (state.theme === 'light') {
      if (state.mode === 'entropy') {
        return {
          ink: [15, 23, 42], primary: [37, 99, 235], sky: [59, 130, 246], cyan: [2, 132, 199],
          signal: [225, 29, 72], muted: [100, 116, 139],
          pillBg: 'rgba(255, 255, 255, 0.94)', pillBorder: 'rgba(225, 29, 72, 0.30)',
          coreBg: '#ffffff', coreGlow: [225, 29, 72]
        };
      }
      if (state.mode === 'machine') {
        return {
          ink: [15, 23, 42], primary: [37, 99, 235], sky: [37, 99, 235], cyan: [2, 132, 199],
          signal: [2, 132, 199], muted: [71, 85, 105],
          pillBg: 'rgba(255, 255, 255, 0.95)', pillBorder: 'rgba(2, 132, 199, 0.36)',
          coreBg: '#eff6ff', coreGlow: [2, 132, 199]
        };
      }
      return {
        ink: [15, 23, 42], primary: [37, 99, 235], sky: [59, 130, 246], cyan: [2, 132, 199],
        signal: [37, 99, 235], muted: [100, 116, 139],
        pillBg: 'rgba(255, 255, 255, 0.95)', pillBorder: 'rgba(37, 99, 235, 0.28)',
        coreBg: '#ffffff', coreGlow: [37, 99, 235]
      };
    }

    if (state.mode === 'entropy') {
      return {
        ink: [244, 247, 252], primary: [96, 165, 250], sky: [191, 219, 254], cyan: [251, 113, 133],
        signal: [251, 113, 133], muted: [127, 142, 168],
        pillBg: 'rgba(11, 18, 32, 0.92)', pillBorder: 'rgba(251, 113, 133, 0.36)',
        coreBg: '#120d16', coreGlow: [251, 113, 133]
      };
    }
    if (state.mode === 'machine') {
      return {
        ink: [244, 247, 252], primary: [37, 99, 235], sky: [96, 165, 250], cyan: [56, 189, 248],
        signal: [56, 189, 248], muted: [127, 142, 168],
        pillBg: 'rgba(8, 15, 30, 0.94)', pillBorder: 'rgba(56, 189, 248, 0.44)',
        coreBg: '#091326', coreGlow: [56, 189, 248]
      };
    }
    return {
      ink: [244, 247, 252], primary: [37, 99, 235], sky: [96, 165, 250], cyan: [56, 189, 248],
      signal: [96, 165, 250], muted: [127, 142, 168],
      pillBg: 'rgba(10, 23, 48, 0.90)', pillBorder: 'rgba(96, 165, 250, 0.40)',
      coreBg: '#0a1730', coreGlow: [37, 99, 235]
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
    const radius = isMobile ? Math.min(w * 0.34, h * 0.36) : Math.min(w * 0.30, h * 0.355);
    const qm = Math.max(0, Math.min(1, state.quantMorph));
    const rx = state.rotX + (state.dragging ? 0 : state.mouseNdcY * 0.12);
    const ry = state.rotY + (state.dragging ? 0 : state.mouseNdcX * 0.16);

    const bloomR = radius * 1.45;
    const bloom = ctx.createRadialGradient(cx, cy, radius * 0.08, cx, cy, bloomR);
    bloom.addColorStop(0, rgba(pal.coreGlow, state.theme === 'light' ? 0.14 : 0.30));
    bloom.addColorStop(0.48, rgba(pal.sky, state.theme === 'light' ? 0.06 : 0.11));
    bloom.addColorStop(1, rgba(pal.coreGlow, 0));
    ctx.fillStyle = bloom;
    ctx.beginPath();
    ctx.arc(cx, cy, bloomR, 0, Math.PI * 2);
    ctx.fill();

    if (qm > 0.35 && !state.reducedMotion) {
      const waveT = (state.time * 0.36) % 1;
      const waveR = lerp(radius * 0.22, radius * 1.28, waveT);
      ctx.strokeStyle = rgba(pal.sky, (1 - waveT) * (1 - waveT) * 0.32 * qm);
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(cx, cy, waveR, 0, Math.PI * 2);
      ctx.stroke();
    }

    if (qm > 0.08) {
      const outerR = radius * 1.24;
      ctx.save();
      ctx.strokeStyle = rgba(pal.sky, 0.22 * qm);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, outerR, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 72; i++) {
        const a = (i / 72) * Math.PI * 2 + state.rotY * 0.15;
        const major = i % 9 === 0;
        const r1 = outerR - (major ? 6 : 3);
        const r2 = outerR + (major ? 2.5 : 0);
        ctx.strokeStyle = rgba(major ? pal.signal : pal.sky, (major ? 0.56 : 0.18) * qm);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.stroke();
      }
      ctx.restore();
    }

    if (qm > 0.15) {
      ctx.save();
      ctx.lineWidth = 0.8;
      for (let m = 0; m < 6; m++) {
        const phi = (m / 6) * Math.PI;
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const t = (s / 48) * Math.PI * 2;
          const pr = project(rotate3D(Math.sin(t) * Math.cos(phi), Math.cos(t), Math.sin(t) * Math.sin(phi), rx, ry), cx, cy, radius);
          if (s === 0) ctx.moveTo(pr.sx, pr.sy);
          else ctx.lineTo(pr.sx, pr.sy);
        }
        ctx.strokeStyle = rgba(pal.sky, 0.14 * qm);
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
        ctx.strokeStyle = rgba(latY === 0 ? pal.signal : pal.sky, (latY === 0 ? 0.28 : 0.12) * qm);
        ctx.stroke();
      });
      ctx.restore();
    }

    state.projectedVertices = state.vertices.map((v) => {
      const drift = (1 - qm) * 0.18;
      const wx = lerp(v.chaos.x + Math.sin(state.time * v.driftSpeed + v.driftPhase) * drift, v.lattice.x, qm);
      const wy = lerp(v.chaos.y + Math.cos(state.time * v.driftSpeed * 0.8 + v.driftPhase) * drift, v.lattice.y, qm);
      const wz = lerp(v.chaos.z + Math.sin(state.time * 0.6 + v.driftPhase) * drift, v.lattice.z, qm);
      const pr = project(rotate3D(wx, wy, wz, rx, ry), cx, cy, radius);
      const axisMatch = state.activeAxis === 'all' || v.q.domain === state.activeAxis;
      return { ...v, ...pr, axisMatch, isSelected: state.selectedIdx === v.idx, isHovered: state.hoveredIdx === v.idx };
    });

    for (const p of state.particles) {
      const noiseAmp = (1 - qm) * 0.22;
      const x = lerp(p.cx + Math.sin(state.time * p.speed + p.phase) * noiseAmp, p.lx, qm);
      const y = lerp(p.cy + Math.cos(state.time * p.speed * 0.9 + p.phase) * noiseAmp, p.ly, qm);
      const z = lerp(p.cz + Math.sin(state.time * 0.5 + p.phase) * noiseAmp, p.lz, qm);
      const pr = project(rotate3D(x, y, z, rx, ry), cx, cy, radius);
      const depthAlpha = Math.max(0.10, Math.min(0.82, (pr.z + 1.35) / 2.15));
      const dotR = p.size * pr.scale * (0.78 + qm * 0.26);
      const col = state.mode === 'entropy' ? (p.ringType > 0 ? pal.signal : pal.muted) : (p.ringType === 1 ? pal.cyan : pal.sky);
      ctx.fillStyle = rgba(col, depthAlpha * (p.ringType > 0 ? 0.72 : 0.45));
      ctx.beginPath();
      ctx.arc(pr.sx, pr.sy, Math.max(0.9, dotR * 0.75), 0, Math.PI * 2);
      ctx.fill();
    }

    if (qm > 0.12) {
      ctx.save();
      for (const edge of state.constellationEdges) {
        const pa = state.projectedVertices[edge.a];
        const pb = state.projectedVertices[edge.b];
        const active = (pa.axisMatch && pb.axisMatch) && (state.selectedIdx === -1 || pa.isSelected || pb.isSelected);
        const zAlpha = Math.max(0.08, ((pa.z + pb.z) * 0.5 + 1.2) / 2.1);
        ctx.beginPath();
        ctx.moveTo(pa.sx, pa.sy);
        ctx.lineTo(pb.sx, pb.sy);
        ctx.lineWidth = (pa.isSelected || pb.isSelected) ? 1.5 : 0.85;
        ctx.strokeStyle = (pa.isSelected || pb.isSelected)
          ? rgba(pal.signal, 0.85 * qm)
          : rgba(pal.sky, (active ? (edge.sameDomain ? 0.34 : 0.15) : 0.04) * zAlpha * qm);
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
        ctx.strokeStyle = pv.isSelected ? rgba(pal.cyan, 0.92 * qm) : rgba(pal.sky, 0.38 * qm);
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

    if (qm > 0.42) {
      for (const pulse of state.pulses) {
        const pv = state.projectedVertices[pulse.vertexIdx];
        if (!pv || !pv.axisMatch) continue;
        if (state.selectedIdx !== -1 && pv.idx !== state.selectedIdx && pv.q.domain !== state.vertices[state.selectedIdx].q.domain) continue;
        const px = lerp(pv.sx, cx, pulse.t);
        const py = lerp(pv.sy, cy, pulse.t);
        const fade = Math.sin(pulse.t * Math.PI);
        const pCol = pulse.isCyan ? pal.cyan : pal.sky;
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

    ctx.save();
    const coreR = isMobile ? 30 : 38;
    const coreGrad = ctx.createRadialGradient(cx, cy - 8, 4, cx, cy, coreR);
    if (state.theme === 'light') { coreGrad.addColorStop(0, '#ffffff'); coreGrad.addColorStop(1, '#e0ecff'); }
    else { coreGrad.addColorStop(0, '#102347'); coreGrad.addColorStop(1, '#060c1a'); }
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

    if (qm > 0.2) {
      const arcStart = state.time * 0.48;
      ctx.strokeStyle = rgba(pal.cyan, 0.88 * qm);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR + 6, arcStart, arcStart + Math.PI * 0.46);
      ctx.stroke();
      ctx.strokeStyle = rgba(pal.primary, 0.92 * qm);
      ctx.beginPath();
      ctx.arc(cx, cy, coreR + 6, arcStart + Math.PI, arcStart + Math.PI * 1.46);
      ctx.stroke();
    }

    ctx.save();
    const logoTargetW = isMobile ? 44 : 56;
    const logoScale = logoTargetW / 436.13;
    const logoTargetH = 71.71 * logoScale;
    ctx.translate(cx - logoTargetW / 2, cy - logoTargetH / 2 - 5);
    ctx.scale(logoScale, logoScale);
    ctx.fillStyle = rgba(pal.ink, 0.98);
    for (const p2d of AIO2O_LOGO_PATHS) ctx.fill(p2d);
    ctx.restore();

    ctx.fillStyle = rgba(pal.sky, 0.95);
    ctx.font = `600 ${isMobile ? 7.2 : 8.2}px "JetBrains Mono", monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(state.mode === 'entropy' ? 'UNSTRUCTURED' : (state.mode === 'machine' ? '@GRAPH' : '18 QUANTA'), cx, cy + 11.5);
    ctx.restore();

    const sorted = [...state.projectedVertices].sort((a, b) => a.z - b.z);
    for (const pv of sorted) {
      const zNorm = Math.max(0.22, Math.min(1, (pv.z + 1.15) / 2.0));
      const dimmed = !pv.axisMatch || (state.selectedIdx !== -1 && !pv.isSelected && pv.q.domain !== state.vertices[state.selectedIdx].q.domain);
      const alpha = dimmed ? zNorm * 0.24 : zNorm;
      const r = (pv.isSelected ? 5.6 : (pv.isHovered ? 4.8 : 3.5)) * pv.scale;
      ctx.save();
      if (pv.isSelected || pv.isHovered) {
        ctx.fillStyle = rgba(pv.isSelected ? pal.cyan : pal.primary, 0.28);
        ctx.beginPath();
        ctx.arc(pv.sx, pv.sy, r * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(pv.sx, pv.sy, r, 0, Math.PI * 2);
      ctx.fillStyle = pv.isSelected ? rgba(pal.cyan, 1) : (pv.isHovered ? rgba(pal.primary, 1) : pal.coreBg);
      ctx.strokeStyle = pv.isSelected ? '#ffffff' : rgba(pal.sky, Math.min(1, alpha * 0.98));
      ctx.lineWidth = pv.isSelected ? 2 : 1.5;
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    if (state.mode === 'entropy' && qm < 0.35) {
      ctx.save();
      ctx.font = `500 ${isMobile ? 10 : 11.5}px "Pretendard Variable", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ENTROPY_FRAGMENTS.forEach((txt, i) => {
        const pv = state.projectedVertices[(i * 2) % state.projectedVertices.length];
        if (!pv) return;
        const a = Math.max(0.22, Math.min(0.80, (pv.z + 1.1) / 2.2)) * (1 - qm * 2.2);
        ctx.fillStyle = i >= 6 ? rgba(pal.signal, a) : rgba(pal.muted, a);
        ctx.fillText(txt, Math.max(84, Math.min(w - 84, pv.sx)), Math.max(46, Math.min(h - 54, pv.sy - 12)));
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

    const leftSide = [], rightSide = [];
    for (const c of candidates) (c.sx < cx ? leftSide : rightSide).push(c);

    const minY = isMobile ? 42 : 54;
    const maxY = isMobile ? h - 24 : h - 58;
    const rowGap = isMobile ? 38 : 46;

    function layoutSide(list, side) {
      list.sort((a, b) => a.sy - b.sy);
      const placed = [];
      for (const pv of list) {
        let ly = Math.max(minY, Math.min(maxY, pv.sy));
        for (const prev of placed) if (Math.abs(ly - prev.ly) < rowGap) ly = prev.ly + rowGap;
        placed.push({ pv, ly: Math.min(maxY, ly), side });
      }
      for (let i = placed.length - 2; i >= 0; i--) {
        if (placed[i + 1].ly - placed[i].ly < rowGap) placed[i].ly = Math.max(minY, placed[i + 1].ly - rowGap);
      }
      return placed;
    }

    ctx.save();
    for (const item of [...layoutSide(leftSide, 'left'), ...layoutSide(rightSide, 'right')]) {
      const { pv, ly, side } = item;
      const isFocus = pv.isSelected || pv.isHovered;
      const shortSchema = pv.q.schemaType.replace('SoftwareApplication', 'Software').replace('QuantitativeValue', 'Metric');
      const labelMain = state.mode === 'machine' ? `#${pv.q.id.replace('q-', '')}` : pv.q.shortLabel;
      const labelSub = state.mode === 'machine' ? `${isMobile ? shortSchema : pv.q.schemaType} · ${pv.q.source.date}` : `${pv.q.source.name} ${pv.q.source.date}`;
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
      ctx.moveTo(pv.sx, pv.sy); ctx.lineTo(elbowX, ly); ctx.lineTo(anchorX, ly);
      ctx.lineWidth = isFocus ? 1.4 : 0.85;
      ctx.strokeStyle = isFocus ? rgba(pal.cyan, 0.92 * qm) : rgba(pal.sky, 0.42 * qm);
      ctx.stroke();

      const rectX = side === 'right' ? anchorX : anchorX - boxW;
      const rectY = ly - boxH / 2;
      drawRoundedRect(ctx, rectX, rectY, boxW, boxH, 8);
      ctx.fillStyle = pal.pillBg; ctx.fill();
      ctx.strokeStyle = isFocus ? rgba(pal.cyan, 0.95) : pal.pillBorder;
      ctx.lineWidth = isFocus ? 1.4 : 1; ctx.stroke();

      ctx.fillStyle = rgba(pal.ink, isFocus ? 1 : 0.92);
      ctx.font = mainFont; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
      ctx.fillText(labelMain, rectX + 9, rectY + 4.5);
      ctx.fillStyle = isFocus ? rgba(pal.cyan, 0.95) : rgba(pal.sky, 0.88);
      ctx.font = `500 ${isMobile ? 8.5 : 9.2}px "JetBrains Mono", monospace`;
      ctx.fillText(labelSub, rectX + 9, rectY + (isMobile ? 17.5 : 19.5));
    }
    ctx.restore();
  }

  // =========================================================================
  // 2. LIVE MOTION CANVASES (NEGOTIATION & ON-DEVICE ACOUSTIC DSP)
  // =========================================================================
  function resizeSubCanvas(canvas) {
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 20 || rect.height < 20) return null;
    const w = Math.floor(rect.width), h = Math.floor(rect.height);
    if (canvas.width !== Math.floor(w * state.dpr) || canvas.height !== Math.floor(h * state.dpr)) {
      canvas.width = Math.floor(w * state.dpr);
      canvas.height = Math.floor(h * state.dpr);
    }
    return { w, h, ctx: canvas.getContext('2d') };
  }

  function drawNegotiationSim() {
    if (state.reelIdx !== 1 || !dom.negoCanvas) return;
    const info = resizeSubCanvas(dom.negoCanvas);
    if (!info) return;
    const { w, h, ctx: c } = info;
    c.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    if (!state.reducedMotion) {
      if (state.negoProgress < 1) state.negoProgress = Math.min(1, state.negoProgress + 0.0046);
      else if (++state.negoHoldTimer > 170) { state.negoProgress = 0; state.negoHoldTimer = 0; }
    } else {
      state.negoProgress = 1;
    }

    const padL = 46, padR = 24, padT = 28, padB = 32;
    const gw = w - padL - padR, gh = h - padT - padB;
    const supplierPts = [100.0, 98.2, 95.9, 94.2];
    const aiPts = [90.4, 92.3, 93.5, 94.2];
    const toX = (i) => padL + (i / 3) * gw;
    const toY = (v) => padT + ((101.5 - v) / 12.5) * gh;

    c.strokeStyle = 'rgba(96, 165, 250, 0.14)';
    c.lineWidth = 1;
    [100, 97, 94.2, 91].forEach((val) => {
      const y = toY(val);
      c.beginPath(); c.moveTo(padL, y); c.lineTo(w - padR, y); c.stroke();
      c.fillStyle = val === 94.2 ? '#34D399' : '#94A3B8';
      c.font = '600 9.5px "JetBrains Mono", monospace';
      c.textAlign = 'right'; c.textBaseline = 'middle';
      c.fillText(`${val.toFixed(1)}`, padL - 8, y);
    });

    c.fillStyle = 'rgba(16, 185, 129, 0.12)';
    c.fillRect(padL, toY(94.8), gw, toY(93.6) - toY(94.8));

    ['R1 견적수신', 'R2 전략역제안', 'R3 조건최적화', 'R4 합의완료'].forEach((lbl, i) => {
      c.fillStyle = '#94A3B8'; c.font = '600 10px "Pretendard Variable", sans-serif';
      c.textAlign = 'center'; c.fillText(lbl, toX(i), h - 13);
    });

    const segFloat = state.negoProgress * 3;
    const segIdx = Math.min(2, Math.floor(segFloat));
    const segT = segFloat - segIdx;
    const buildLine = (pts) => {
      const out = [{ x: toX(0), y: toY(pts[0]), v: pts[0] }];
      for (let i = 0; i <= segIdx; i++) {
        if (i < segIdx) out.push({ x: toX(i + 1), y: toY(pts[i + 1]), v: pts[i + 1] });
        else { const v = lerp(pts[i], pts[i + 1], segT); out.push({ x: lerp(toX(i), toX(i + 1), segT), y: toY(v), v }); }
      }
      return out;
    };

    const supLine = buildLine(supplierPts), aiLine = buildLine(aiPts);
    const supHead = supLine[supLine.length - 1], aiHead = aiLine[aiLine.length - 1];

    c.beginPath();
    supLine.forEach((p, i) => (i === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y)));
    for (let i = aiLine.length - 1; i >= 0; i--) c.lineTo(aiLine[i].x, aiLine[i].y);
    c.closePath();
    const gapGrad = c.createLinearGradient(padL, 0, w - padR, 0);
    gapGrad.addColorStop(0, 'rgba(37, 99, 235, 0.24)'); gapGrad.addColorStop(1, 'rgba(16, 185, 129, 0.24)');
    c.fillStyle = gapGrad; c.fill();

    c.beginPath(); supLine.forEach((p, i) => (i === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y)));
    c.strokeStyle = '#FB7185'; c.lineWidth = 2.4; c.stroke();

    const aiGrad = c.createLinearGradient(padL, 0, w - padR, 0);
    aiGrad.addColorStop(0, '#2563EB'); aiGrad.addColorStop(1, '#38BDF8');
    c.beginPath(); aiLine.forEach((p, i) => (i === 0 ? c.moveTo(p.x, p.y) : c.lineTo(p.x, p.y)));
    c.strokeStyle = aiGrad; c.lineWidth = 2.8; c.stroke();

    [{ p: supHead, col: '#FB7185', lbl: `공급사 ${supHead.v.toFixed(1)}` }, { p: aiHead, col: '#38BDF8', lbl: `AI 전략 ${aiHead.v.toFixed(1)}` }].forEach((n, idx) => {
      c.fillStyle = idx === 0 ? 'rgba(251,113,133,0.28)' : 'rgba(56,189,248,0.32)';
      c.beginPath(); c.arc(n.p.x, n.p.y, 7.5 + Math.sin(state.time * 5) * 2, 0, Math.PI * 2); c.fill();
      c.fillStyle = n.col; c.beginPath(); c.arc(n.p.x, n.p.y, 4, 0, Math.PI * 2); c.fill();
      if (state.negoProgress < 0.94) {
        c.font = '700 10px "Pretendard Variable", sans-serif';
        const tw = c.measureText(n.lbl).width + 12;
        const bx = Math.min(w - padR - tw, Math.max(padL, n.p.x - tw / 2));
        const by = idx === 0 ? n.p.y - 24 : n.p.y + 10;
        drawRoundedRect(c, bx, by, tw, 18, 5);
        c.fillStyle = 'rgba(11, 18, 32, 0.94)'; c.fill();
        c.strokeStyle = n.col; c.lineWidth = 1; c.stroke();
        c.fillStyle = '#F4F7FC'; c.textAlign = 'center'; c.textBaseline = 'middle';
        c.fillText(n.lbl, bx + tw / 2, by + 9.5);
      }
    });

    if (state.negoProgress >= 0.94) {
      const gx = toX(3), gy = toY(94.2);
      const bx = gx - 160, by = gy - 26;
      drawRoundedRect(c, bx, by, 146, 30, 8);
      c.fillStyle = '#0A1730'; c.fill(); c.strokeStyle = '#34D399'; c.lineWidth = 1.5; c.stroke();
      c.fillStyle = '#34D399'; c.font = '700 10.5px "JetBrains Mono", monospace';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('DEAL LOCKED · +5.8%', bx + 73, by + 15.5);
    }

    c.font = '600 10.5px "Pretendard Variable", sans-serif'; c.textAlign = 'left';
    c.fillStyle = '#FB7185'; c.fillText('● 공급사 제시가', padL + 6, 13);
    c.fillStyle = '#60A5FA'; c.fillText('● AIO2O AI 목표가 전략', padL + 104, 13);

    if (dom.negoReadout) {
      const round = Math.min(4, Math.floor(state.negoProgress * 3.99) + 1);
      dom.negoReadout.textContent = state.negoProgress >= 0.94
        ? '● ROUND 04 LOCKED · +5.8%'
        : `● ROUND 0${round} LIVE · +${(100 - supHead.v).toFixed(1)}%`;
    }
  }

  function drawAcousticDSP() {
    if (state.reelIdx !== 3 || !dom.acousticCanvas) return;
    const info = resizeSubCanvas(dom.acousticCanvas);
    if (!info) return;
    const { w, h, ctx: c } = info;
    c.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    const midX = w * 0.5, midY = h * 0.52, t = state.time * 3.2;
    c.strokeStyle = 'rgba(96, 165, 250, 0.16)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(12, midY); c.lineTo(w - 12, midY); c.stroke();

    c.beginPath();
    for (let x = 14; x < midX - 42; x += 2) {
      const env = Math.sin(((x - 14) / (midX - 56)) * Math.PI);
      const y = midY + (Math.sin(x * 0.14 - t * 1.9) * 26 + Math.sin(x * 0.37 + t * 3.1) * 15 + Math.cos(x * 0.61 - t * 2.4) * 10) * (0.42 + env * 0.58);
      if (x === 14) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.strokeStyle = '#FB7185'; c.lineWidth = 2; c.stroke();

    c.beginPath();
    for (let x = midX + 42; x < w - 14; x += 2) {
      const env = Math.sin(((x - (midX + 42)) / (w - midX - 56)) * Math.PI);
      const y = midY + Math.sin(x * 0.065 - t * 1.6) * 32 * (0.35 + env * 0.65);
      if (x === midX + 42) c.moveTo(x, y); else c.lineTo(x, y);
    }
    const cleanGrad = c.createLinearGradient(midX + 42, 0, w - 14, 0);
    cleanGrad.addColorStop(0, '#60A5FA'); cleanGrad.addColorStop(0.5, '#38BDF8'); cleanGrad.addColorStop(1, '#34D399');
    c.strokeStyle = cleanGrad; c.lineWidth = 2.8; c.stroke();

    const chipW = 84, chipH = 102, chipX = midX - 42, chipY = midY - 51;
    const glow = c.createRadialGradient(midX, midY, 8, midX, midY, 74);
    glow.addColorStop(0, 'rgba(37, 99, 235, 0.45)'); glow.addColorStop(1, 'rgba(37, 99, 235, 0)');
    c.fillStyle = glow; c.beginPath(); c.arc(midX, midY, 74, 0, Math.PI * 2); c.fill();

    drawRoundedRect(c, chipX, chipY, chipW, chipH, 12);
    c.fillStyle = '#0A1730'; c.fill(); c.strokeStyle = '#60A5FA'; c.lineWidth = 1.8; c.stroke();

    const scanY = chipY + 10 + ((Math.sin(state.time * 2.6) + 1) * 0.5) * (chipH - 20);
    c.strokeStyle = 'rgba(56, 189, 248, 0.65)'; c.lineWidth = 1.5;
    c.beginPath(); c.moveTo(chipX + 8, scanY); c.lineTo(chipX + chipW - 8, scanY); c.stroke();

    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillStyle = '#BFDBFE'; c.font = '700 10px "JetBrains Mono", monospace'; c.fillText('AIO2O', midX, midY - 14);
    c.fillStyle = '#FFFFFF'; c.font = '800 11.5px "JetBrains Mono", monospace'; c.fillText('NPU sLM', midX, midY + 4);
    c.fillStyle = '#34D399'; c.font = '600 8.5px "JetBrains Mono", monospace'; c.fillText('ECHO OFF', midX, midY + 22);

    c.font = '700 10.5px "Pretendard Variable", sans-serif';
    c.textAlign = 'left'; c.fillStyle = '#FB7185'; c.fillText('입력: 생활 잡음 + TV 에코', 16, 18);
    c.textAlign = 'right'; c.fillStyle = '#34D399'; c.fillText('출력: 서버 없는 기기 내 순수 음성 인식', w - 16, 18);
  }

  // =========================================================================
  // 3. SALESFORCE-STYLE 4-TAB AUTO-PROGRESS SPOTLIGHT REEL
  // =========================================================================
  function setReelTab(idx, restartAuto = true) {
    state.reelIdx = ((idx % 4) + 4) % 4;
    document.querySelectorAll('[data-reel-panel]').forEach((p) => {
      p.classList.toggle('is-active', Number(p.dataset.reelPanel) === state.reelIdx);
    });
    document.querySelectorAll('[data-reel-idx]').forEach((t) => {
      const active = Number(t.dataset.reelIdx) === state.reelIdx;
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', String(active));
      if (active) {
        // Force reflow so 6s progress bar smoothly restarts from 0%
        void t.offsetWidth;
        t.classList.add('is-active');
      }
    });
    if (state.reelIdx === 1) { state.negoProgress = 0; state.negoHoldTimer = 0; }
    if (restartAuto && !state.reelPaused && !state.reducedMotion) {
      clearTimeout(state.reelTimer);
      state.reelTimer = setTimeout(() => setReelTab(state.reelIdx + 1, true), 6000);
    }
  }

  // =========================================================================
  // 4. SALESFORCE-STYLE 3D PERSPECTIVE COVERFLOW CAROUSEL (5 CUSTOMER CASES)
  // =========================================================================
  function setCoverflow(idx, restartAuto = true) {
    const total = 5;
    state.cfIdx = ((idx % total) + total) % total;
    document.querySelectorAll('[data-cf-idx]').forEach((card) => {
      const i = Number(card.dataset.cfIdx);
      let diff = i - state.cfIdx;
      if (diff > 2) diff -= total;
      if (diff < -2) diff += total;
      card.setAttribute('data-pos', String(diff));
    });
    if (dom.cfCounter) dom.cfCounter.textContent = `${state.cfIdx + 1} of ${total}`;
    if (restartAuto && !state.cfPaused && !state.reducedMotion) {
      clearTimeout(state.cfTimer);
      state.cfTimer = setTimeout(() => setCoverflow(state.cfIdx + 1, true), 7000);
    }
  }

  // =========================================================================
  // MAIN 60FPS ANIMATION LOOP
  // =========================================================================
  function tick() {
    state.time += 0.016;
    const force = (state.quantTarget - state.quantMorph) * 0.085;
    state.quantVel = (state.quantVel + force) * 0.78;
    state.quantMorph += state.quantVel;
    if (Math.abs(state.quantTarget - state.quantMorph) < 0.001 && Math.abs(state.quantVel) < 0.001) {
      state.quantMorph = state.quantTarget; state.quantVel = 0;
    }

    if (!state.dragging) {
      if (state.targetRotY !== null && state.targetRotX !== null) {
        const dY = normalizeAngleDelta(state.targetRotY, state.rotY);
        const dX = state.targetRotX - state.rotX;
        state.rotY += dY * 0.085; state.rotX += dX * 0.085;
        if (Math.abs(dY) < 0.004 && Math.abs(dX) < 0.004) {
          state.targetRotY = null; state.targetRotX = null; state.velY = 0.0012;
        }
      } else if (!state.reducedMotion) {
        state.rotY += state.velY; state.rotX += state.velX;
        state.velY = lerp(state.velY, state.mode === 'entropy' ? 0.0012 : 0.0024, 0.03);
        state.velX *= 0.94; state.rotX = lerp(state.rotX, 0.22, 0.01);
      }
    }

    if (!state.reducedMotion) {
      for (const pulse of state.pulses) { pulse.t += pulse.speed; if (pulse.t >= 1) pulse.t = 0; }
    }

    drawHero3D();
    drawNegotiationSim();
    drawAcousticDSP();
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // DOSSIER, THEME, MODE, MODALS, Q&A & SCROLL CHOREOGRAPHY
  // =========================================================================
  function updateDossier() {
    if (!state.data) return;
    const isCore = state.selectedIdx < 0 || !state.data.quanta[state.selectedIdx];
    const item = isCore ? state.data.core : state.data.quanta[state.selectedIdx];
    const domainLabel = isCore ? 'AIO2O 공식' : (state.data.domains.find((d) => d.id === item.domain)?.label || item.domain);

    dom.dosDomain.textContent = domainLabel;
    dom.dosSource.textContent = `${item.source.name} (${item.source.date}) ↗`;
    dom.dosSource.href = item.source.url;
    dom.dosTitle.textContent = item.title;
    dom.dosMetric.textContent = item.metric;
    dom.dosSummary.textContent = item.summary;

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
    if (meta) meta.setAttribute('content', state.theme === 'light' ? '#F6F8FC' : '#040812');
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
    selectVertex(state.data.quanta.findIndex((q) => q.id === id));
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    requestAnimationFrame(() => el.classList.add('is-open'));
    if (id === 'video-modal' && dom.introVideo) dom.introVideo.play().catch(() => {});
    if (id === 'qa-drawer' && dom.qaInput) setTimeout(() => dom.qaInput.focus(), 120);
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.remove('is-open');
    if (id === 'video-modal' && dom.introVideo) dom.introVideo.pause();
    setTimeout(() => { if (!el.classList.contains('is-open')) el.hidden = true; }, 240);
  }

  function runGroundedQuery(rawQuery) {
    const query = rawQuery.trim();
    if (!query || !state.data) return;
    const preset = state.data.presets.find((p) => p.query === query || p.label === query);
    if (preset) {
      if (preset.focusNode && preset.focusNode !== 'core-aio2o') selectVertexById(preset.focusNode);
      else selectVertex(-1);
      renderQaResult(preset.query, preset.answer, preset.highlightNodes || []);
      return;
    }

    const tokens = query.toLowerCase().split(/[\s,?!·/]+/).filter((t) => t.length >= 2);
    const scoredQ = state.data.quanta
      .map((q) => {
        const hay = `${q.title} ${q.summary} ${q.metric} ${q.tags.join(' ')} ${q.source.name}`.toLowerCase();
        let score = 0;
        for (const tk of tokens) if (hay.includes(tk)) score += 3;
        if (hay.includes(query.toLowerCase())) score += 6;
        return { q, score };
      })
      .filter((x) => x.score > 0).sort((a, b) => b.score - a.score);

    const faqIndex = Array.from(document.querySelectorAll('#faq-grid .faq-item')).map((el) => ({
      q: el.querySelector('summary')?.textContent?.trim() || '',
      a: el.querySelector('.faq-answer')?.textContent?.trim() || ''
    }));
    const scoredF = faqIndex
      .map((f) => {
        const hay = `${f.q} ${f.a}`.toLowerCase();
        let score = 0;
        for (const tk of tokens) if (hay.includes(tk)) score += 2;
        if (hay.includes(query.toLowerCase())) score += 5;
        return { f, score };
      })
      .filter((x) => x.score > 0).sort((a, b) => b.score - a.score);

    if (!scoredQ.length && !scoredF.length) {
      renderQaResult(query, '직접 일치하는 공식 기록을 찾지 못했습니다. “KT커머스 협상”, “ADO2 금남시장”, “온디바이스 특허”, “비용”, “PoC” 등으로 질문해 보세요.', []);
      return;
    }

    const parts = [], nodeIds = [];
    if (scoredQ.length) {
      selectVertexById(scoredQ[0].q.id);
      scoredQ.slice(0, 2).forEach((item) => { parts.push(item.q.aiCitation); nodeIds.push(item.q.id); });
    }
    if (scoredF.length) parts.push(`[공식 FAQ] ${scoredF[0].f.a}`);
    renderQaResult(query, parts.join(' '), nodeIds);
  }

  function renderQaResult(question, answerText, nodeIds) {
    dom.qaOutput.innerHTML = '';
    const qEl = document.createElement('div'); qEl.className = 'qa-ans-q'; qEl.textContent = `Q. ${question}`;
    const aEl = document.createElement('p'); aEl.style.margin = '0'; aEl.textContent = answerText;
    dom.qaOutput.append(qEl, aEl);
    if (nodeIds.length && state.data) {
      const links = document.createElement('div'); links.className = 'qa-ans-links';
      nodeIds.forEach((id) => {
        const q = state.data.quanta.find((item) => item.id === id);
        if (!q) return;
        const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'qa-ans-link';
        btn.textContent = `↗ ${q.shortLabel} (${q.source.name})`;
        btn.addEventListener('click', () => { selectVertexById(q.id); closeModal('qa-drawer'); window.scrollTo({ top: 0, behavior: 'smooth' }); });
        links.appendChild(btn);
      });
      dom.qaOutput.appendChild(links);
    }
  }

  async function openCodePreview(target) {
    dom.codeModalTitle.textContent = target === 'schema-graph' ? 'Schema.org @graph (Inline JSON-LD)' : `/${target}`;
    dom.codeModalBody.textContent = '불러오는 중...';
    openModal('code-modal');
    if (target === 'schema-graph') {
      const s = document.getElementById('schema-graph');
      try { dom.codeModalBody.textContent = JSON.stringify(JSON.parse(s.textContent), null, 2); }
      catch (e) { dom.codeModalBody.textContent = s ? s.textContent : ''; }
      return;
    }
    try {
      const txt = await (await fetch(target)).text();
      dom.codeModalBody.textContent = target.endsWith('.json') ? JSON.stringify(JSON.parse(txt), null, 2) : txt;
    } catch (err) { dom.codeModalBody.textContent = `파일을 불러오지 못했습니다: ${target}`; }
  }

  function applyFaqFilter(cat) {
    document.querySelectorAll('[data-faq-cat]').forEach((b) => b.classList.toggle('is-active', b.dataset.faqCat === cat));
    document.querySelectorAll('#faq-grid .faq-item').forEach((item) => {
      const show = cat === 'all' ? true : (cat === 'key' ? item.dataset.key === '1' : item.dataset.cat === cat);
      item.classList.toggle('is-hidden', !show);
    });
  }

  function initScrollChoreography() {
    const progressEl = document.getElementById('scroll-progress');
    const aiFab = document.getElementById('open-qa-fab');
    const navLinks = Array.from(document.querySelectorAll('.topbar-nav a'));
    const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const animEls = Array.from(document.querySelectorAll('[data-anim]'));

    const onScroll = () => {
      const y = window.scrollY;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressEl) progressEl.style.width = `${Math.min(100, (y / max) * 100).toFixed(1)}%`;
      if (aiFab) aiFab.classList.toggle('is-visible', y > window.innerHeight * 0.65);

      let activeId = '';
      for (const sec of sections) if (sec.getBoundingClientRect().top <= 160) activeId = sec.id;
      navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${activeId}`));

      const vh = window.innerHeight;
      animEls.forEach((el) => { if (el.getBoundingClientRect().top < vh * 1.05) el.classList.add('is-in'); });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const countEls = document.querySelectorAll('[data-count]');
    if ('IntersectionObserver' in window && !state.reducedMotion) {
      const countIo = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const target = parseInt(el.dataset.count, 10);
          const prefix = el.dataset.prefix || '', suffix = el.dataset.suffix || '';
          if (Number.isNaN(target)) return;
          const start = performance.now();
          const step = (now) => {
            const p = Math.min(1, (now - start) / 1100);
            el.textContent = `${prefix}${Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString('ko-KR')}${suffix}`;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          countIo.unobserve(el);
        });
      }, { threshold: 0.25 });
      countEls.forEach((el) => countIo.observe(el));
    }
  }

  function bindCanvasInteractions() {
    const canvas = dom.canvas;
    const getHitVertex = (clientX, clientY) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left, y = clientY - rect.top;
      let best = -1, bestDist = 26;
      for (const pv of state.projectedVertices) {
        if (!pv.axisMatch) continue;
        const d = Math.hypot(pv.sx - x, pv.sy - y);
        if (d < bestDist) { bestDist = d; best = pv.idx; }
      }
      return best;
    };

    canvas.addEventListener('pointerdown', (e) => {
      state.dragging = true; state.dragMoved = false;
      state.lastPtrX = e.clientX; state.lastPtrY = e.clientY;
      state.targetRotY = null; state.targetRotX = null;
      canvas.setPointerCapture(e.pointerId);
    });
    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      state.mouseNdcX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      state.mouseNdcY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      if (state.dragging) {
        const dx = e.clientX - state.lastPtrX, dy = e.clientY - state.lastPtrY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) state.dragMoved = true;
        state.rotY += dx * 0.0075;
        state.rotX = Math.max(-1.05, Math.min(1.05, state.rotX + dy * 0.0065));
        state.velY = dx * 0.0009; state.velX = dy * 0.0005;
        state.lastPtrX = e.clientX; state.lastPtrY = e.clientY;
        return;
      }
      const hit = getHitVertex(e.clientX, e.clientY);
      state.hoveredIdx = hit;
      canvas.style.cursor = hit >= 0 ? 'pointer' : 'grab';
    });
    canvas.addEventListener('pointerup', (e) => {
      if (!state.dragMoved) {
        const hit = getHitVertex(e.clientX, e.clientY);
        if (hit >= 0) selectVertex(hit);
        else {
          const rect = canvas.getBoundingClientRect();
          const cx = rect.width * 0.5, cy = rect.width < 560 ? rect.height * 0.52 : rect.height * 0.49;
          if (Math.hypot(e.clientX - rect.left - cx, e.clientY - rect.top - cy) < 42) selectVertex(-1);
        }
      }
      state.dragging = false;
    });
    canvas.addEventListener('pointerleave', () => { state.hoveredIdx = -1; state.mouseNdcX = 0; state.mouseNdcY = 0; });
  }

  async function init() {
    dom.heroVisual = document.getElementById('hero-visual');
    dom.canvas = document.getElementById('quantum-canvas');
    dom.negoCanvas = document.getElementById('nego-canvas');
    dom.negoReadout = document.getElementById('nego-live-readout');
    dom.acousticCanvas = document.getElementById('acoustic-canvas');
    dom.dosDomain = document.getElementById('dos-domain');
    dom.dosSource = document.getElementById('dos-source');
    dom.dosTitle = document.getElementById('dos-title');
    dom.dosMetric = document.getElementById('dos-metric');
    dom.dosSummary = document.getElementById('dos-summary');
    dom.dosViewHuman = document.getElementById('dos-view-human');
    dom.dosViewEntropy = document.getElementById('dos-view-entropy');
    dom.dosViewMachine = document.getElementById('dos-view-machine');
    dom.stageHudStatus = document.getElementById('stage-hud-status');
    dom.themeToggle = document.getElementById('theme-toggle');
    dom.themeIcon = document.getElementById('theme-icon');
    dom.themeLabel = document.getElementById('theme-label');
    dom.cfCounter = document.getElementById('cf-counter');
    dom.qaPresets = document.getElementById('qa-presets');
    dom.qaOutput = document.getElementById('qa-output');
    dom.qaForm = document.getElementById('qa-form');
    dom.qaInput = document.getElementById('qa-input');
    dom.introVideo = document.getElementById('intro-video-el');
    dom.codeModalTitle = document.getElementById('code-modal-title');
    dom.codeModalBody = document.getElementById('code-modal-body');

    setTheme(state.theme);
    dom.themeToggle?.addEventListener('click', () => setTheme(state.theme === 'dark' ? 'light' : 'dark'));

    document.querySelectorAll('[data-mode]').forEach((btn) => btn.addEventListener('click', () => setMode(btn.dataset.mode)));
    document.querySelectorAll('[data-axis]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const axis = btn.dataset.axis;
        state.activeAxis = axis;
        document.querySelectorAll('[data-axis]').forEach((b) => b.classList.toggle('is-active', b.dataset.axis === axis));
        if (axis !== 'all') {
          const first = state.data.quanta.findIndex((q) => q.domain === axis);
          if (first >= 0) selectVertex(first);
        } else selectVertex(-1);
      });
    });
    document.querySelectorAll('[data-focus-node]').forEach((btn) => btn.addEventListener('click', () => selectVertexById(btn.dataset.focusNode)));

    document.getElementById('dos-prev')?.addEventListener('click', () => {
      if (!state.data) return;
      selectVertex(state.selectedIdx <= 0 ? state.data.quanta.length - 1 : state.selectedIdx - 1);
    });
    document.getElementById('dos-next')?.addEventListener('click', () => {
      if (!state.data) return;
      selectVertex(state.selectedIdx >= state.data.quanta.length - 1 ? 0 : state.selectedIdx + 1);
    });

    // 4-Tab Auto-Advancing Spotlight Reel
    const reelTabsWrap = document.getElementById('reel-tabs');
    const reelPauseBtn = document.getElementById('reel-pause-btn');
    document.querySelectorAll('[data-reel-idx]').forEach((tab) => {
      tab.addEventListener('click', () => setReelTab(Number(tab.dataset.reelIdx), true));
    });
    reelPauseBtn?.addEventListener('click', () => {
      state.reelPaused = !state.reelPaused;
      reelTabsWrap?.classList.toggle('is-paused', state.reelPaused);
      reelPauseBtn.setAttribute('aria-pressed', String(state.reelPaused));
      reelPauseBtn.textContent = state.reelPaused ? '▶' : '❚❚';
      if (state.reelPaused) clearTimeout(state.reelTimer);
      else setReelTab(state.reelIdx, true);
    });
    setReelTab(0, true);

    document.getElementById('nego-replay-btn')?.addEventListener('click', () => { state.negoProgress = 0; state.negoHoldTimer = 0; });

    // Zero-Friction Mid-Page 1-Field Diagnosis Form
    const diagForm = document.getElementById('diag-form');
    const diagInput = document.getElementById('diag-input');
    const diagResult = document.getElementById('diag-result');
    diagForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const val = diagInput.value.trim();
      if (!val) return;
      diagResult.hidden = false;
      diagResult.innerHTML = `
        <strong>✓ ‘${val.replace(/</g, '&lt;')}’ 무료 AI 진단 요청 준비 완료</strong><br />
        ① ChatGPT·Gemini·Claude 7대 엔진 인용 현황 실측 · ② 누락/경쟁사 출처 원인 분석 · ③ 15분 화상 브리핑 리포트를 준비해 드립니다.<br />
        <a href="#contact" id="diag-jump-btn" style="display:inline-block;margin-top:8px;color:var(--accent-2);font-weight:700;text-decoration:underline;">아래 상담 폼에서 회신 받을 이메일만 입력하기 ↓</a>
      `;
      const compEl = document.getElementById('inq-company');
      const msgEl = document.getElementById('inq-msg');
      const solEl = document.getElementById('inq-solution');
      if (compEl) compEl.value = val;
      if (solEl) solEl.value = 'AI 검색 최적화 (AEO 공식 웹)';
      if (msgEl && !msgEl.value.trim()) msgEl.value = `[무료 AI 진단 리포트 신청] 대상 기업/URL: ${val}\nAI 답변 노출 실측 진단 및 15분 브리핑을 요청합니다.`;
    });

    // 3D Coverflow Customer Cases Carousel
    document.getElementById('cf-prev')?.addEventListener('click', () => setCoverflow(state.cfIdx - 1, true));
    document.getElementById('cf-next')?.addEventListener('click', () => setCoverflow(state.cfIdx + 1, true));
    const cfPauseBtn = document.getElementById('cf-pause');
    cfPauseBtn?.addEventListener('click', () => {
      state.cfPaused = !state.cfPaused;
      cfPauseBtn.setAttribute('aria-pressed', String(state.cfPaused));
      cfPauseBtn.textContent = state.cfPaused ? '▶' : '❚❚';
      if (state.cfPaused) clearTimeout(state.cfTimer);
      else setCoverflow(state.cfIdx, true);
    });
    document.querySelectorAll('[data-cf-idx]').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = Number(card.dataset.cfIdx);
        if (idx !== state.cfIdx) setCoverflow(idx, true);
      });
    });
    setCoverflow(0, true);

    // Preset inquiry solution selector links
    document.querySelectorAll('[data-preset-sol]').forEach((link) => {
      link.addEventListener('click', () => {
        const s = document.getElementById('inq-solution');
        if (s) s.value = link.dataset.presetSol;
      });
    });

    // Partner marquee toggle
    const marqueeBox = document.getElementById('partner-marquee');
    const marqueeBtn = document.getElementById('marquee-toggle-btn');
    marqueeBtn?.addEventListener('click', () => {
      const paused = marqueeBox.classList.toggle('is-paused');
      marqueeBtn.setAttribute('aria-pressed', String(paused));
      marqueeBtn.textContent = paused ? '로고 흐름 재개' : '로고 흐름 멈춤';
    });

    // Objection-First 24-FAQ Filter (defaults to 'key' 6 items; all 24 in DOM!)
    document.querySelectorAll('[data-faq-cat]').forEach((btn) => {
      btn.addEventListener('click', () => applyFaqFilter(btn.dataset.faqCat));
    });
    applyFaqFilter('key');

    // Modals & Floating AI Assistant FAB
    ['open-qa-nav', 'open-qa-contact', 'open-qa-fab'].forEach((id) => {
      document.getElementById(id)?.addEventListener('click', () => openModal('qa-drawer'));
    });
    document.querySelectorAll('[data-open-video]').forEach((el) => {
      el.addEventListener('click', () => openModal('video-modal'));
      el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal('video-modal'); } });
    });
    document.querySelectorAll('[data-preview]').forEach((btn) => btn.addEventListener('click', () => openCodePreview(btn.dataset.preview)));
    document.querySelectorAll('[data-close-modal]').forEach((el) => el.addEventListener('click', () => closeModal(el.dataset.closeModal)));
    window.addEventListener('keydown', (e) => { if (e.key === 'Escape') ['qa-drawer', 'video-modal', 'code-modal'].forEach(closeModal); });

    dom.qaForm?.addEventListener('submit', (e) => { e.preventDefault(); runGroundedQuery(dom.qaInput.value); });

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
        inqFeedback.hidden = false; inqFeedback.style.color = 'var(--coral)';
        inqFeedback.textContent = '필수 항목(회사명, 담당자명, 이메일, 문의 내용, 개인정보 동의)을 모두 입력해 주세요.';
        return;
      }
      const subject = encodeURIComponent(`[AIO2O 도입문의] ${company} · ${solution}`);
      const body = encodeURIComponent(`회사·기관명: ${company}\n담당자명: ${name}\n이메일: ${email}\n연락처: ${phone || '-'}\n관심 솔루션: ${solution}\n\n문의 내용:\n${msg}`);
      inqFeedback.hidden = false; inqFeedback.style.color = 'var(--emerald)';
      inqFeedback.innerHTML = `✓ 문의 내용이 정리되었습니다. <a href="mailto:contact@o2o.kr?subject=${subject}&body=${body}" style="text-decoration:underline;color:var(--accent-3);">메일 앱으로 바로 발송(contact@o2o.kr)</a>하시거나 070-4260-8310으로 연락 주세요.`;
    });

    try {
      state.data = await (await fetch('data/knowledge-graph.json')).json();
    } catch (err) {
      console.error('Failed to load knowledge-graph.json', err);
      return;
    }

    if (dom.qaPresets && state.data.presets) {
      dom.qaPresets.innerHTML = '';
      state.data.presets.forEach((p) => {
        const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'qa-preset'; btn.textContent = p.label;
        btn.addEventListener('click', () => { dom.qaInput.value = p.query; runGroundedQuery(p.query); });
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
