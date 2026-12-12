/* ==========================================================================
   AIO2O Corporate Flagship — Interactive 3D & Salesforce Motion Engine (v6)
   Works seamlessly across Homepage + All Dedicated Subpages
   ========================================================================== */
(() => {
  'use strict';

  /* ---------- 1. Theme Persistence (Dark <-> Light across all pages) ---------- */
  const THEME_KEY = 'aio2o_theme';
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'light') {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }
    try { localStorage.setItem(THEME_KEY, theme); } catch (_) {}
  }

  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light') root.setAttribute('data-theme', 'light');
  } catch (_) {}

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const isLight = root.getAttribute('data-theme') === 'light';
        applyTheme(isLight ? 'dark' : 'light');
      });
    });

    initScrollUI();
    initMegaMenu();
    initMobileDrawer();
    initRevealAnimations();
    initCountUps();
    initQuantumSphere();
    initWorkbench();
    initNegoCanvases();
    initAcousticCanvases();
    initSalesforceStackDeck();
    initCinemaChapters();
    initStoriesCarousel();
    initHubTabs();
    initFilterSearch();
    initContactForm();
    initAIConcierge();
  });

  /* ---------- 2. Scroll Progress, Header Depth & Fold-Safe AI FAB ---------- */
  function initScrollUI() {
    const progressEl = document.querySelector('.scroll-progress');
    const header = document.querySelector('.site-header');
    const fab = document.getElementById('ai-fab');
    const isHome = document.body.dataset.page === 'home';

    let ticking = false;
    function update() {
      ticking = false;
      const y = window.scrollY || 0;
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      if (progressEl) progressEl.style.width = Math.min(100, (y / docH) * 100) + '%';
      if (header) header.classList.toggle('is-scrolled', y > 16);
      if (fab && isHome) {
        fab.classList.toggle('is-hidden-fold', y < window.innerHeight * 0.65);
      }
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ---------- 3. Salesforce-Style Two-Column Interactive Mega-Menu ---------- */
  function initMegaMenu() {
    const triggers = document.querySelectorAll('[data-mega-trigger]');
    const panels = document.querySelectorAll('[data-mega-panel]');
    const backdrop = document.getElementById('mega-backdrop');
    if (!triggers.length || !panels.length) return;

    let activeId = null;

    function closeAll() {
      activeId = null;
      triggers.forEach((t) => {
        t.setAttribute('aria-expanded', 'false');
        t.closest('.nav-item')?.classList.remove('is-open');
      });
      panels.forEach((p) => p.classList.remove('is-open'));
      backdrop?.classList.remove('is-open');
    }

    function openPanel(id) {
      if (activeId === id) { closeAll(); return; }
      closeAll();
      const panel = document.querySelector(`[data-mega-panel="${id}"]`);
      const trigger = document.querySelector(`[data-mega-trigger="${id}"]`);
      if (!panel || !trigger) return;
      activeId = id;
      trigger.setAttribute('aria-expanded', 'true');
      trigger.closest('.nav-item')?.classList.add('is-open');
      panel.classList.add('is-open');
      backdrop?.classList.add('is-open');
    }

    triggers.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        openPanel(btn.dataset.megaTrigger);
      });
    });

    backdrop?.addEventListener('click', closeAll);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAll();
    });

    // Live-swap right preview column on hover inside each mega-menu
    panels.forEach((panel) => {
      const items = panel.querySelectorAll('[data-mega-preview]');
      const badgeEl = panel.querySelector('[data-mp-badge]');
      const titleEl = panel.querySelector('[data-mp-title]');
      const descEl = panel.querySelector('[data-mp-desc]');
      const statValEl = panel.querySelector('[data-mp-stat-val]');
      const statLabelEl = panel.querySelector('[data-mp-stat-label]');
      const imgEl = panel.querySelector('[data-mp-img]');
      const ctaEl = panel.querySelector('[data-mp-cta]');

      items.forEach((item) => {
        item.addEventListener('mouseenter', () => {
          items.forEach((x) => x.classList.remove('is-active'));
          item.classList.add('is-active');
          if (badgeEl && item.dataset.badge) badgeEl.textContent = item.dataset.badge;
          if (titleEl && item.dataset.title) titleEl.textContent = item.dataset.title;
          if (descEl && item.dataset.desc) descEl.textContent = item.dataset.desc;
          if (statValEl && item.dataset.statVal) statValEl.textContent = item.dataset.statVal;
          if (statLabelEl && item.dataset.statLabel) statLabelEl.textContent = item.dataset.statLabel;
          if (imgEl && item.dataset.img) {
            imgEl.src = item.dataset.img;
            imgEl.alt = item.dataset.title || 'AIO2O 미리보기';
          }
          if (ctaEl && item.getAttribute('href')) {
            ctaEl.setAttribute('href', item.getAttribute('href'));
          }
        });
      });
    });
  }

  /* ---------- 4. Mobile Navigation Drawer ---------- */
  function initMobileDrawer() {
    const toggle = document.getElementById('mobile-toggle');
    const drawer = document.getElementById('mobile-drawer');
    if (!toggle || !drawer) return;

    toggle.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });

    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---------- 5. Scroll Reveal Animations ---------- */
  function initRevealAnimations() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- 6. Animated KPI Count-Ups ---------- */
  function initCountUps() {
    const els = document.querySelectorAll('[data-count]');
    if (!els.length || !('IntersectionObserver' in window)) return;

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        io.unobserve(el);
        const target = parseFloat(el.dataset.count);
        const decimals = parseInt(el.dataset.decimals || '0', 10);
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const dur = 1100;
        const start = performance.now();

        function tick(now) {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = target * eased;
          const formatted = decimals > 0
            ? val.toFixed(decimals)
            : Math.round(val).toLocaleString('ko-KR');
          el.textContent = prefix + formatted + suffix;
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.35 });

    els.forEach((el) => io.observe(el));
  }

  /* ---------- 7. Cinema-Grade Full-Bleed 3D Holographic Knowledge Core ---------- */
  function initQuantumSphere() {
    const canvas = document.getElementById('quantum-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const wrap = canvas.parentElement;

    const NODES = [
      { id: 'n1', axis: 'negotiation', label: '연 2.8만건 AI 협상', sub: 'KT커머스 상용 · 한국경제', cat: 'AI 협상 · KT커머스', title: 'KT커머스 통합구매 상용 운영', desc: '공급사와 24시간 대화형 협상, 연간 28,000건+ 자동화 (한국경제 2025.09.02)', href: '/cases/kt-commerce/' },
      { id: 'n2', axis: 'negotiation', label: '영업이익률 +6.15%', sub: 'NEGOTIUM · 5분 합의', cat: 'AI 협상 · NEGOTIUM', title: '대기업 현장 영업이익률 +6.15% 개선', desc: '도입 전 -3.2%에서 도입 후 +2.23%, 협상 시간 0.5~1일 → 5분 단축', href: '/solutions/negotiation/' },
      { id: 'n3', axis: 'negotiation', label: '제조 B2B AI 협상', sub: '포토닉스코리아 2025', cat: 'AI 협상 · 제조업', title: '제조업 원자재 B2B AI 협상 진출', desc: '포토닉스코리아 2025 시연 및 정밀 부품·원자재 가격 협상 자동화', href: '/solutions/negotiation/' },
      { id: 'n4', axis: 'marketing', label: 'ADO2 · MWC 2026', sub: 'KT 상생협력관 글로벌 공개', cat: 'AI 마케팅 · KT 공동개발', title: 'MWC 2026 KT 상생협력관 글로벌 공개', desc: 'URL 하나로 이미지·영상·노래 생성부터 멀티채널 배포·성과 관리까지 자동화', href: '/cases/kt/' },
      { id: 'n5', axis: 'marketing', label: '금남시장 135점포', sub: 'ADO2 전통시장 상생 MOU', cat: 'AI 마케팅 · 전통시장', title: '성동구 금남시장 135개 점포 상생 협력', desc: '소상공인 전주기 홍보 영상 제작과 채널 운영 자동화 MOU (뉴스와이어 2026.07.15)', href: '/cases/geumnam-market/' },
      { id: 'n6', axis: 'marketing', label: '강남미인 K-뷰티', sub: '글로벌 AI 마케팅·협상', cat: 'AI 마케팅 · 글로벌', title: '포디움앤컴퍼니 · 강남미인 글로벌 진출', desc: 'AI 마케팅·협상 플랫폼 사업확산 MOU, K-뷰티 해외 마케팅 자동화 적용', href: '/cases/podium/' },
      { id: 'n7', axis: 'marketing', label: 'INFINITH · 뷰성형외과', sub: '메디컬 AI 전략 · 9+/10', cat: '메디컬 AX · INFINITH', title: '의료 클리닉 AI 마케팅 전략 플래너', desc: '뷰성형외과 도입, 의료법 심의·AI 검색 가시성·전략 리포트 자동화', href: '/solutions/infinith/' },
      { id: 'n8', axis: 'marketing', label: '새로세로 · 모두의창업', sub: '창업진흥원 공급기업', cat: '멀티모달 AI', title: '창업진흥원 「모두의 창업」 공급기업 선정', desc: '문서·포스터·이미지를 멀티모달 숏폼으로 자동 전환하는 새로세로·무빙포스터', href: '/solutions/marketing/' },
      { id: 'n9', axis: 'on-device', label: '온디바이스 20+년', sub: 'SoC 경량 음성·에코제거', cat: '온디바이스 AI', title: 'AI 칩·경량 SW 기반 셋톱박스 음성 AI', desc: '클라우드 없이 기기 안에서 TV 에코·생활 소음을 실시간 제거하는 음성 AI', href: '/solutions/on-device/' },
      { id: 'n10', axis: 'on-device', label: '마르시스 베트남', sub: 'APAC Pay-TV 멀티모달', cat: '글로벌 Pay-TV', title: '마르시스 베트남 AI 멀티모달 개발 계약', desc: 'APAC TV Summit 참가 및 글로벌 방송·통신사 콘텐츠 자동화 플랫폼 공급', href: '/cases/marusys/' },
      { id: 'n11', axis: 'on-device', label: 'KT스카이라이프', sub: 'AI 음성 리모컨 · VOD', cat: '방송·통신 AI', title: 'AI 음성인식 리모컨 및 VOD 메타 추천', desc: '방송·통신 셋톱박스 음성 제어와 AI 콘텐츠 추천 상용 적용', href: '/solutions/on-device/' },
      { id: 'n12', axis: 'awards', label: 'UN ITU 2025 수상', sub: '320팀 중 Finance 수상', cat: 'UN 산하 국제수상', title: 'UN ITU AI for Good 2025 Finance 부문 수상', desc: '전 세계 320개 팀 경쟁 뚫고 AI 가격 협상 솔루션으로 글로벌 혁신성 인정', href: '/company/#awards' },
      { id: 'n13', axis: 'awards', label: '대한민국 AI 혁신대상', sub: '제1회 국회 체험관 시상', cat: '국회 시상 · 2025', title: '제1회 대한민국 인공지능 혁신대상 수상', desc: 'AI 협상과 마케팅 자동화의 산업 현장 실용성과 기술 혁신성 인정', href: '/company/#awards' },
      { id: 'n14', axis: 'awards', label: '국가품질혁신 수상', sub: '산업부·표준협회 317팀', cat: '산업부·표준협회', title: '제51회 국가품질혁신경진대회 상생협력 수상', desc: '전국 317개 팀 참가 대회에서 대기업-중소기업 AI 상생협력 성과 입증', href: '/company/#awards' },
      { id: 'n15', axis: 'partners', label: 'KAIST · 고려대 HI-AI', sub: '우수 기업부설연구소 R&D', cat: '산학 R&D', title: '고려대 HI-AI 연구원 협상 알고리즘 공동 연구', desc: '과기정통부 지정 우수 기업부설연구소 기반 원천 협상·멀티모달 알고리즘 고도화', href: '/company/#partners' },
      { id: 'n16', axis: 'partners', label: 'KT · DB손보 · 13+ 파트너', sub: '엔터프라이즈 생태계', cat: '엔터프라이즈 파트너', title: '통신·금융·공공 13+ 핵심 파트너 생태계', desc: 'KT, KT커머스, KT스카이라이프, DB손해보험, 부산관광공사, 한국전력 등 협력', href: '/company/#partners' },
      { id: 'n17', axis: 'company', label: '4년 연속 매출 100억+', sub: '영업흑자 · 신한투자증권', cat: '재무·IPO 준비', title: '최근 4년 연속 매출 100억+ 흑자 · 신한투자증권', desc: '2017년 설립, 신한투자증권 상장 대표주관 계약 및 대구 고성장기업 단독 선정', href: '/company/' },
      { id: 'n18', axis: 'company', label: '대구 · 판교 · 하노이', sub: '글로벌 3대 AX 거점', cat: '글로벌 3대 거점', title: '대구 본사 · 판교 R&D 연구소 · 하노이 지사', desc: '국내 본사·연구 거점과 베트남 하노이 지사를 잇는 글로벌 AX 실행 네트워크', href: '/company/#locations' }
    ];

    const AXIS_COLORS = {
      negotiation: '#3b82f6',
      marketing: '#38bdf8',
      'on-device': '#14b8a6',
      awards: '#60a5fa',
      partners: '#93c5fd',
      company: '#22d3ee'
    };

    const golden = Math.PI * (3 - Math.sqrt(5));

    // 18 primary verified nodes distributed on a Fibonacci sphere
    const pts = NODES.map((n, i) => {
      const y = 1 - (i / (NODES.length - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = golden * i;
      return {
        ...n,
        sx: Math.cos(theta) * r * 0.96,
        sy: y * 0.86,
        sz: Math.sin(theta) * r * 0.96,
        rx: (Math.random() - 0.5) * 3.1,
        ry: (Math.random() - 0.5) * 1.9,
        rz: (Math.random() - 0.5) * 2.1,
        px: 0, py: 0, pz: 0, scale: 1
      };
    });

    // 140 luminous micro-quanta forming the holographic Fibonacci sphere shell
    const shellPts = Array.from({ length: 140 }, (_, i) => {
      const y = 1 - (i / 139) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const a = golden * i * 1.002;
      return {
        sx: Math.cos(a) * r,
        sy: y,
        sz: Math.sin(a) * r,
        rx: (Math.random() - 0.5) * 3.8,
        ry: (Math.random() - 0.5) * 2.2,
        rz: (Math.random() - 0.5) * 2.4,
        s: 0.9 + (i % 4) * 0.42
      };
    });

    // 70 deep-field drifting stardust particles across full viewport
    const deepStars = Array.from({ length: 70 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.3 + Math.random() * 0.9,
      s: 0.7 + (i % 3) * 0.55,
      tw: Math.random() * Math.PI * 2
    }));

    // 32 live travelling data photons racing between central AIO2O core and nodes
    const photons = Array.from({ length: 32 }, (_, i) => ({
      nodeIdx: i % pts.length,
      t: Math.random(),
      speed: 0.0055 + Math.random() * 0.0065,
      outward: i % 2 === 0
    }));

    // 3 true-3D inclined orbital rings
    const ORBITS = [
      { tiltX: 0.48, tiltZ: 0.22, r: 1.13, speed: 0.25, color: 'rgba(56, 189, 248, 0.34)' },
      { tiltX: -0.62, tiltZ: -0.45, r: 1.05, speed: -0.18, color: 'rgba(96, 165, 250, 0.26)' },
      { tiltX: 1.12, tiltZ: 0.65, r: 0.98, speed: 0.14, color: 'rgba(20, 184, 166, 0.22)' }
    ];

    let mode = 1; // 0: unstructured web, 1: quantized holographic core, 2: AI citation radar
    let activeAxis = 'all';
    let selected = null;
    let hovered = null;
    let rotY = 0.52;
    let rotX = 0.16;
    let targetRotY = rotY;
    let targetRotX = rotX;
    let velY = 0;
    let velX = 0;
    let parallaxX = 0;
    let parallaxY = 0;
    let dragging = false;
    let lastX = 0, lastY = 0;
    let downX = 0, downY = 0;
    let morph = 1;
    let W = 1280, H = 800;

    // Pre-tint official AIO2O vector wordmark to pure gleaming white on offscreen canvas
    let whiteLogoCanvas = null;
    const rawLogo = new Image();
    rawLogo.src = '/assets/aio2o-wordmark.svg';
    rawLogo.onload = () => {
      const oc = document.createElement('canvas');
      oc.width = 436;
      oc.height = 72;
      const octx = oc.getContext('2d');
      octx.drawImage(rawLogo, 0, 0, 436, 72);
      octx.globalCompositeOperation = 'source-in';
      octx.fillStyle = '#ffffff';
      octx.fillRect(0, 0, 436, 72);
      whiteLogoCanvas = oc;
    };

    function resize() {
      const rect = wrap.getBoundingClientRect();
      W = Math.max(300, rect.width);
      H = Math.max(360, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr;
      canvas.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener('resize', resize);

    const inspector = document.getElementById('stage-inspector');
    const insCat = document.getElementById('ins-cat');
    const insTitle = document.getElementById('ins-title');
    const insDesc = document.getElementById('ins-desc');
    const insCta = document.getElementById('ins-cta');
    const insClose = document.getElementById('ins-close');
    const stageBadge = document.getElementById('stage-badge');

    function showNode(node) {
      selected = node;
      if (!inspector) return;
      if (!node) {
        inspector.hidden = true;
        return;
      }
      insCat.textContent = node.cat;
      insTitle.textContent = node.title;
      insDesc.textContent = node.desc;
      insCta.setAttribute('href', node.href);
      inspector.hidden = false;
    }

    insClose?.addEventListener('click', () => showNode(null));

    document.querySelectorAll('[data-sphere-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = parseInt(btn.dataset.sphereMode, 10);
        document.querySelectorAll('[data-sphere-mode]').forEach((b) => b.classList.toggle('is-active', b === btn));
        if (stageBadge) {
          const labels = [
            'STATE 00 · UNSTRUCTURED WEB NOISE · DRAG 3D',
            'STATE 01 · 18 VERIFIED QUANTA · DRAG 3D',
            'STATE 02 · AI CITATION RADAR LOCK-ON'
          ];
          stageBadge.textContent = labels[mode] || labels[1];
        }
      });
    });

    document.querySelectorAll('[data-axis-filter]').forEach((pill) => {
      pill.addEventListener('click', () => {
        activeAxis = pill.dataset.axisFilter;
        document.querySelectorAll('[data-axis-filter]').forEach((p) => p.classList.toggle('is-active', p === pill));
        if (activeAxis !== 'all') {
          const first = pts.find((p) => p.axis === activeAxis);
          if (first) showNode(first);
        } else {
          showNode(null);
        }
      });
    });

    canvas.addEventListener('pointerdown', (e) => {
      dragging = true;
      lastX = downX = e.clientX;
      lastY = downY = e.clientY;
      velX = velY = 0;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      const rect = canvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      parallaxX = ((mx / W) - 0.5) * 18;
      parallaxY = ((my / H) - 0.5) * 12;

      if (dragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        velY = dx * 0.0075;
        velX = dy * 0.0055;
        targetRotY += velY;
        targetRotX = Math.max(-1.05, Math.min(1.05, targetRotX + velX));
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }

      // Hover hit-detection for magnetic highlight
      let hit = null, best = 28;
      for (const p of pts) {
        const d = Math.hypot(p.px - mx, p.py - my);
        if (d < best) { best = d; hit = p; }
      }
      hovered = hit;
      canvas.style.cursor = hit ? 'pointer' : 'grab';
    });

    canvas.addEventListener('pointerup', (e) => {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      dragging = false;
      if (moved < 8) {
        const rect = canvas.getBoundingClientRect();
        const mx = e.clientX - rect.left;
        const my = e.clientY - rect.top;
        let hit = null, best = 30;
        for (const p of pts) {
          const d = Math.hypot(p.px - mx, p.py - my);
          if (d < best) { best = d; hit = p; }
        }
        if (hit) showNode(hit);
      }
    });

    function project3D(x, y, z, cx, cy, radius) {
      const cY = Math.cos(rotY), sY = Math.sin(rotY);
      const cX = Math.cos(rotX), sX = Math.sin(rotX);
      const x1 = x * cY - z * sY;
      const z1 = x * sY + z * cY;
      const y2 = y * cX - z1 * sX;
      const z2 = y * sX + z1 * cX;
      const fov = 3.45;
      const scale = fov / (fov - z2);
      return {
        px: cx + x1 * radius * scale,
        py: cy + y2 * radius * scale,
        pz: z2,
        scale
      };
    }

    function drawPerspectiveFloor(cx, H, W) {
      const horizonY = H * 0.68;
      const bottomY = H;
      ctx.save();
      const grad = ctx.createLinearGradient(0, horizonY, 0, bottomY);
      grad.addColorStop(0, 'rgba(37, 99, 235, 0)');
      grad.addColorStop(0.45, 'rgba(37, 99, 235, 0.11)');
      grad.addColorStop(1, 'rgba(56, 189, 248, 0.18)');
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1;

      // Radial floor spokes from vanishing point
      const spokes = W < 680 ? 9 : 17;
      for (let i = -spokes; i <= spokes; i++) {
        const spread = i * (W * 0.12);
        ctx.beginPath();
        ctx.moveTo(cx + spread * 0.08, horizonY);
        ctx.lineTo(cx + spread * 1.45, bottomY);
        ctx.stroke();
      }
      // Horizontal receding depth lines
      for (let j = 1; j <= 6; j++) {
        const t = Math.pow(j / 6, 1.85);
        const y = horizonY + (bottomY - horizonY) * t;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawCoreNucleus(cx, cy, coreR, time) {
      // Multi-layered Fresnel volumetric plasma bloom
      const outerBloom = ctx.createRadialGradient(cx, cy, coreR * 0.2, cx, cy, coreR * 2.55);
      outerBloom.addColorStop(0, 'rgba(56, 189, 248, 0.38)');
      outerBloom.addColorStop(0.35, 'rgba(37, 99, 235, 0.24)');
      outerBloom.addColorStop(0.7, 'rgba(6, 30, 92, 0.08)');
      outerBloom.addColorStop(1, 'rgba(4, 10, 28, 0)');
      ctx.fillStyle = outerBloom;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 2.55, 0, Math.PI * 2);
      ctx.fill();

      // Rotating outer micro-ring around core
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.45);
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(0, 0, coreR + 8, 0, Math.PI * 0.72);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 0, coreR + 8, Math.PI, Math.PI * 1.68);
      ctx.stroke();
      ctx.restore();

      // Counter-rotating dashed halo
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-time * 0.3);
      ctx.setLineDash([2, 6]);
      ctx.strokeStyle = 'rgba(147, 197, 253, 0.42)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, coreR + 15, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      // Glossy dark-sapphire obsidian glass orb
      const orbGrad = ctx.createRadialGradient(cx - coreR * 0.32, cy - coreR * 0.34, coreR * 0.1, cx, cy, coreR);
      orbGrad.addColorStop(0, '#174299');
      orbGrad.addColorStop(0.55, '#071b47');
      orbGrad.addColorStop(1, '#02091b');
      ctx.fillStyle = orbGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.fill();

      // Fresnel edge highlight
      ctx.strokeStyle = 'rgba(125, 211, 252, 0.82)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR, 0, Math.PI * 2);
      ctx.stroke();

      // Top glossy glass specular crescent
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, coreR - 2, 0, Math.PI * 2);
      ctx.clip();
      const spec = ctx.createRadialGradient(cx, cy - coreR * 0.72, 2, cx, cy - coreR * 0.45, coreR * 0.9);
      spec.addColorStop(0, 'rgba(255, 255, 255, 0.26)');
      spec.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = spec;
      ctx.fillRect(cx - coreR, cy - coreR, coreR * 2, coreR);
      ctx.restore();

      // Razor-sharp PURE WHITE official AIO2O vector wordmark
      if (whiteLogoCanvas) {
        const lw = coreR * 1.44;
        const lh = lw * (72 / 436);
        ctx.drawImage(whiteLogoCanvas, cx - lw / 2, cy - lh / 2 - 6, lw, lh);
      } else {
        ctx.fillStyle = '#ffffff';
        ctx.font = `800 ${Math.round(coreR * 0.34)}px "Plus Jakarta Sans", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('AIO2O', cx, cy + 1);
      }
      ctx.fillStyle = '#7dd3fc';
      ctx.font = `700 ${Math.max(8, Math.round(coreR * 0.165))}px "JetBrains Mono", monospace`;
      ctx.textAlign = 'center';
      ctx.fillText('18 QUANTA', cx, cy + coreR * 0.34);
    }

    let time = 0;
    function frame() {
      time += 0.015;
      if (!dragging) {
        velY *= 0.94;
        velX *= 0.94;
        targetRotY += 0.0028 + velY;
        targetRotX = Math.max(-1.05, Math.min(1.05, targetRotX + velX));
      }
      rotY += (targetRotY - rotY) * 0.09;
      rotX += (targetRotX - rotX) * 0.09;
      const goalMorph = mode === 0 ? 0.04 : 1;
      morph += (goalMorph - morph) * 0.065;

      ctx.clearRect(0, 0, W, H);

      const isMobile = W < 680;
      const isTablet = W < 1100;
      const cx = (isTablet ? W * 0.5 : W * 0.56) + parallaxX * 0.65;
      const cy = (isMobile ? H * 0.545 : H * 0.505) + parallaxY * 0.65;
      const radius = isMobile
        ? Math.min(W * 0.38, H * 0.215)
        : Math.min(W * 0.285, H * 0.355);

      // 1. Subtle 3D perspective telemetry floor grid
      drawPerspectiveFloor(cx, H, W);

      // 2. Deep-space ambient drifting stars across full 100vw x 100dvh
      for (const s of deepStars) {
        const sx = (s.x * W + parallaxX * s.z * 1.4 + W) % W;
        const sy = (s.y * H + parallaxY * s.z * 1.4 + H) % H;
        const tw = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(time * 1.8 + s.tw));
        ctx.fillStyle = `rgba(186, 224, 255, ${(tw * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.s, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Giant Ambient Volumetric Sapphire Halo behind Sphere
      const bgGlow = ctx.createRadialGradient(cx, cy, radius * 0.15, cx, cy, radius * 1.72);
      bgGlow.addColorStop(0, mode === 2 ? 'rgba(20, 184, 166, 0.22)' : 'rgba(37, 99, 235, 0.24)');
      bgGlow.addColorStop(0.5, 'rgba(6, 40, 118, 0.12)');
      bgGlow.addColorStop(1, 'rgba(2, 6, 18, 0)');
      ctx.fillStyle = bgGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.72, 0, Math.PI * 2);
      ctx.fill();

      // 4. Calibrated Precision Astrolabe Outer Compass Ring (when structured)
      if (morph > 0.25) {
        ctx.save();
        ctx.globalAlpha = morph;
        const astroR = radius * 1.24;

        // Hairline outer compass circle
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, astroR, 0, Math.PI * 2);
        ctx.stroke();

        // 72 precision compass degree tick marks
        for (let k = 0; k < 72; k++) {
          const ang = (k / 72) * Math.PI * 2 + time * 0.04;
          const major = k % 6 === 0;
          const rIn = astroR - (major ? 9 : 4);
          const rOut = astroR + (major ? 4 : 0);
          ctx.strokeStyle = major ? 'rgba(125, 211, 252, 0.45)' : 'rgba(96, 165, 250, 0.18)';
          ctx.lineWidth = major ? 1.3 : 0.8;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(ang) * rIn, cy + Math.sin(ang) * rIn);
          ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
          ctx.stroke();
        }

        // Twin glowing counter-rotating telemetry arcs
        ctx.strokeStyle = mode === 2 ? 'rgba(45, 212, 191, 0.72)' : 'rgba(56, 189, 248, 0.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(cx, cy, astroR + 10, time * 0.35, time * 0.35 + Math.PI * 0.32);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx, cy, astroR + 10, time * 0.35 + Math.PI, time * 0.35 + Math.PI * 1.28);
        ctx.stroke();

        // Mode 02: Volumetric Sweeping AI Citation Radar Wedge
        if (mode === 2) {
          const sweep = time * 1.15;
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(sweep);
          const wedge = ctx.createRadialGradient(0, 0, 12, 0, 0, astroR);
          wedge.addColorStop(0, 'rgba(45, 212, 191, 0.32)');
          wedge.addColorStop(0.7, 'rgba(56, 189, 248, 0.14)');
          wedge.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.fillStyle = wedge;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, astroR, -0.45, 0);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = 'rgba(94, 234, 212, 0.85)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(astroR, 0);
          ctx.stroke();
          ctx.restore();
        }
        ctx.restore();
      }

      // 5. Three True 3D-Projected Orbital Gimbal Rings
      if (morph > 0.3) {
        ctx.save();
        ctx.globalAlpha = morph;
        for (const orb of ORBITS) {
          const segs = 72;
          ctx.beginPath();
          for (let s = 0; s <= segs; s++) {
            const a = (s / segs) * Math.PI * 2 + time * orb.speed;
            let x = Math.cos(a) * orb.r;
            let y = 0;
            let z = Math.sin(a) * orb.r;
            // Tilt X
            const y1 = y * Math.cos(orb.tiltX) - z * Math.sin(orb.tiltX);
            const z1 = y * Math.sin(orb.tiltX) + z * Math.cos(orb.tiltX);
            // Tilt Z
            const x2 = x * Math.cos(orb.tiltZ) - y1 * Math.sin(orb.tiltZ);
            const y2 = x * Math.sin(orb.tiltZ) + y1 * Math.cos(orb.tiltZ);
            const pr = project3D(x2, y2, z1, cx, cy, radius);
            if (s === 0) ctx.moveTo(pr.px, pr.py);
            else ctx.lineTo(pr.px, pr.py);
          }
          ctx.strokeStyle = orb.color;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
        ctx.restore();
      }

      // 6. 140-Particle Luminous Holographic Fibonacci Shell
      for (const sp of shellPts) {
        const x = sp.rx + (sp.sx - sp.rx) * morph;
        const y = sp.ry + (sp.sy - sp.ry) * morph;
        const z = sp.rz + (sp.sz - sp.rz) * morph;
        const pr = project3D(x, y, z, cx, cy, radius);
        const depth = Math.max(0.06, Math.min(0.85, (pr.pz + 1.2) * 0.34));
        ctx.fillStyle = mode === 2
          ? `rgba(94, 234, 212, ${(depth * 0.72).toFixed(3)})`
          : `rgba(147, 197, 253, ${(depth * 0.68).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pr.px, pr.py, sp.s * pr.scale * 0.78, 0, Math.PI * 2);
        ctx.fill();
      }

      // 7. Project 18 Verified AIO2O Quanta Nodes
      for (const p of pts) {
        const x = p.rx + (p.sx - p.rx) * morph;
        const y = p.ry + (p.sy - p.ry) * morph;
        const z = p.rz + (p.sz - p.rz) * morph;
        const pr = project3D(x, y, z, cx, cy, radius);
        p.px = pr.px;
        p.py = pr.py;
        p.pz = pr.pz;
        p.scale = pr.scale;
      }

      // 8. Geodesic Constellation Mesh between nearby quanta
      if (morph > 0.32) {
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            const a = pts[i], b = pts[j];
            const dist3 = Math.hypot(a.sx - b.sx, a.sy - b.sy, a.sz - b.sz);
            if (dist3 < 1.05) {
              const isHoverEdge = hovered && (hovered.id === a.id || hovered.id === b.id);
              const isAxisMatch = activeAxis === 'all' || a.axis === activeAxis || b.axis === activeAxis;
              const baseAlpha = isHoverEdge ? 0.65 : isAxisMatch ? 0.24 : 0.04;
              ctx.strokeStyle = isHoverEdge
                ? `rgba(125, 211, 252, ${baseAlpha})`
                : mode === 2
                  ? `rgba(45, 212, 191, ${(baseAlpha * 1.25 * morph).toFixed(3)})`
                  : `rgba(96, 165, 250, ${(baseAlpha * morph).toFixed(3)})`;
              ctx.lineWidth = isHoverEdge ? 1.6 : 0.85;
              ctx.beginPath();
              ctx.moveTo(a.px, a.py);
              ctx.lineTo(b.px, b.py);
              ctx.stroke();
            }
          }
        }
      }

      // 9. Mode 2 AI Citation Laser Beams + Live Travelling Data Photons (Modes 1 & 2)
      if (morph > 0.4) {
        if (mode === 2) {
          for (const p of pts) {
            if (activeAxis !== 'all' && p.axis !== activeAxis) continue;
            const grad = ctx.createLinearGradient(cx, cy, p.px, p.py);
            grad.addColorStop(0, 'rgba(45, 212, 191, 0.55)');
            grad.addColorStop(1, 'rgba(56, 189, 248, 0.14)');
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(p.px, p.py);
            ctx.stroke();
          }
        }

        // Travelling luminous photons along rays
        for (const ph of photons) {
          ph.t += ph.speed;
          if (ph.t > 1) {
            ph.t = 0;
            ph.nodeIdx = Math.floor(Math.random() * pts.length);
          }
          const target = pts[ph.nodeIdx];
          if (activeAxis !== 'all' && target.axis !== activeAxis) continue;
          const u = ph.outward ? ph.t : 1 - ph.t;
          const px = cx + (target.px - cx) * u;
          const py = cy + (target.py - cy) * u;
          const tx = cx + (target.px - cx) * Math.max(0, u - (ph.outward ? 0.08 : -0.08));
          const ty = cy + (target.py - cy) * Math.max(0, u - (ph.outward ? 0.08 : -0.08));

          const trail = ctx.createLinearGradient(tx, ty, px, py);
          trail.addColorStop(0, 'rgba(56, 189, 248, 0)');
          trail.addColorStop(1, mode === 2 ? 'rgba(94, 234, 212, 0.95)' : 'rgba(125, 211, 252, 0.92)');
          ctx.strokeStyle = trail;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(px, py);
          ctx.stroke();

          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(px, py, 2.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 10. Depth-Sorted Rendering: Back Nodes -> Central AIO2O Core -> Front Nodes
      const sorted = [...pts].sort((a, b) => a.pz - b.pz);
      const coreR = isMobile
        ? Math.max(34, Math.min(44, radius * 0.34))
        : Math.max(48, Math.min(66, radius * 0.26));

      function drawNodeDot(p) {
        const isMatch = activeAxis === 'all' || p.axis === activeAxis;
        const isSel = selected && selected.id === p.id;
        const isHov = hovered && hovered.id === p.id;
        // Fade front nodes slightly if passing directly over central AIO2O wordmark aperture
        const distToCore = Math.hypot(p.px - cx, p.py - cy);
        const overCore = p.pz > 0 && distToCore < coreR + 10;
        const depthAlpha = Math.max(0.22, Math.min(1, (p.pz + 1.15) / 1.85)) * (overCore ? 0.25 : 1);
        const r = (isSel || isHov ? 7.2 : isMatch ? 4.8 : 2.8) * p.scale;
        const col = AXIS_COLORS[p.axis] || '#60a5fa';

        ctx.save();
        ctx.globalAlpha = isMatch ? depthAlpha : 0.14;
        if (isSel || isHov || (isMatch && p.pz > 0.28)) {
          ctx.beginPath();
          ctx.arc(p.px, p.py, r * 2.4, 0, Math.PI * 2);
          ctx.fillStyle = isSel || isHov ? 'rgba(56, 189, 248, 0.38)' : 'rgba(56, 189, 248, 0.2)';
          ctx.fill();
        }
        // Mode 2 AI target reticle brackets around front verified nodes
        if (mode === 2 && isMatch && p.pz > 0.15 && !overCore) {
          const b = r + 6;
          ctx.strokeStyle = 'rgba(94, 234, 212, 0.85)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(p.px - b, p.py - b + 4); ctx.lineTo(p.px - b, p.py - b); ctx.lineTo(p.px - b + 4, p.py - b);
          ctx.moveTo(p.px + b - 4, p.py - b); ctx.lineTo(p.px + b, p.py - b); ctx.lineTo(p.px + b, p.py - b + 4);
          ctx.moveTo(p.px - b, p.py + b - 4); ctx.lineTo(p.px - b, p.py + b); ctx.lineTo(p.px - b + 4, p.py + b);
          ctx.moveTo(p.px + b - 4, p.py + b); ctx.lineTo(p.px + b, p.py + b); ctx.lineTo(p.px + b, p.py + b - 4);
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.px, p.py, r, 0, Math.PI * 2);
        ctx.fillStyle = isSel || isHov ? '#ffffff' : col;
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = isSel || isHov ? 2.2 : 1.1;
        ctx.stroke();
        ctx.restore();
      }

      // Draw back hemisphere nodes
      for (const p of sorted) {
        if (p.pz <= 0) drawNodeDot(p);
      }

      // Draw gleaming central AIO2O holographic nucleus
      drawCoreNucleus(cx, cy, coreR, time);

      // Draw front hemisphere nodes
      for (const p of sorted) {
        if (p.pz > 0) drawNodeDot(p);
      }

      // 11. Precision Elbowed Laser Callout HUD Cards (Safe-Zone Protected)
      if (mode !== 0 && morph > 0.55) {
        const cardW = isMobile ? 132 : 176;
        const cardH = isMobile ? 28 : 42;
        const maxLabels = isMobile ? 3 : 6;
        const placed = [];
        let shown = 0;

        // Prioritize hovered, selected, then front-most well-spaced nodes
        const candidates = [...pts].sort((a, b) => {
          const sa = (selected?.id === a.id ? 10 : 0) + (hovered?.id === a.id ? 8 : 0) + a.pz;
          const sb = (selected?.id === b.id ? 10 : 0) + (hovered?.id === b.id ? 8 : 0) + b.pz;
          return sb - sa;
        });

        function inForbiddenZone(lx, ly) {
          // Top nav bar & bottom command dock
          if (ly < (isMobile ? 285 : 88) || ly + cardH > H - (isMobile ? 136 : 108)) return true;
          // Desktop top-left editorial headline + CTA buttons safe zone
          if (!isTablet && lx < 555 && ly < 425) return true;
          // Desktop top-right 3-mode switcher & dossier safe zone
          const rightSafeH = inspector && !inspector.hidden ? 430 : 210;
          if (!isTablet && lx + cardW > W - 395 && ly < rightSafeH) return true;
          // Central AIO2O core safe aperture
          const midX = lx + cardW * 0.5;
          const midY = ly + cardH * 0.5;
          if (Math.hypot(midX - cx, midY - cy) < coreR + (isMobile ? 48 : 84)) return true;
          return false;
        }

        for (const p of candidates) {
          if (shown >= maxLabels) break;
          const isMatch = activeAxis === 'all' || p.axis === activeAxis;
          const isPri = (selected && selected.id === p.id) || (hovered && hovered.id === p.id);
          if (!isPri && (!isMatch || p.pz < 0.12)) continue;
          if (Math.hypot(p.px - cx, p.py - cy) < coreR + 14) continue;

          const isRight = p.px >= cx;
          const kneeX = p.px + (isRight ? 20 : -20);
          const kneeY = p.py + (p.py < cy ? -14 : 14);
          let lx = isRight ? kneeX + 12 : kneeX - 12 - cardW;
          let ly = kneeY - cardH * 0.5;
          lx = Math.max(14, Math.min(W - cardW - 14, lx));
          ly = Math.max(88, Math.min(H - cardH - 104, ly));

          if (!isPri && inForbiddenZone(lx, ly)) continue;
          const collides = placed.some((b) => Math.abs(b.x - lx) < cardW + 14 && Math.abs(b.y - ly) < cardH + 12);
          if (collides && !isPri) continue;

          placed.push({ x: lx, y: ly });
          shown++;

          const col = AXIS_COLORS[p.axis] || '#60a5fa';
          ctx.save();
          // Elbowed precision laser leader line
          ctx.strokeStyle = isPri ? '#7dd3fc' : 'rgba(147, 197, 253, 0.52)';
          ctx.lineWidth = isPri ? 1.5 : 1;
          ctx.beginPath();
          ctx.moveTo(p.px, p.py);
          ctx.lineTo(kneeX, kneeY);
          ctx.lineTo(isRight ? lx : lx + cardW, kneeY);
          ctx.stroke();

          // Glass HUD card
          ctx.fillStyle = isPri ? 'rgba(15, 42, 108, 0.92)' : 'rgba(5, 15, 38, 0.84)';
          ctx.strokeStyle = isPri ? '#7dd3fc' : 'rgba(96, 165, 250, 0.36)';
          ctx.lineWidth = isPri ? 1.4 : 1;
          ctx.beginPath();
          ctx.roundRect(lx, ly, cardW, cardH, 10);
          ctx.fill();
          ctx.stroke();

          // Colored status dot
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.arc(lx + 11, ly + (isMobile ? 14 : 15), 3.2, 0, Math.PI * 2);
          ctx.fill();

          // Bold Korean title
          ctx.fillStyle = '#f8fafc';
          ctx.font = `700 ${isMobile ? 10 : 11.5}px "Pretendard", sans-serif`;
          ctx.textAlign = 'left';
          ctx.fillText(p.label, lx + 20, ly + (isMobile ? 17.5 : 18.5));

          // Verified subtitle on Desktop
          if (!isMobile) {
            ctx.fillStyle = '#93c5fd';
            ctx.font = '500 9.5px "Pretendard", sans-serif';
            ctx.fillText(p.sub, lx + 20, ly + 33);
          }
          ctx.restore();
        }
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  /* ---------- 8. Salesforce-Style Interactive Tabbed Product Workbench ---------- */
  function initWorkbench() {
    const tabs = Array.from(document.querySelectorAll('[data-wb-tab]'));
    const panels = Array.from(document.querySelectorAll('[data-wb-panel]'));
    const fill = document.getElementById('wb-progress');
    const prevBtn = document.getElementById('wb-prev');
    const nextBtn = document.getElementById('wb-next');
    const pauseBtn = document.getElementById('wb-pause');
    if (!tabs.length || !panels.length) return;

    let idx = 0;
    let paused = false;
    let startTs = performance.now();
    const DURATION = 6800;

    function activate(nextIdx) {
      idx = (nextIdx + tabs.length) % tabs.length;
      tabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      panels.forEach((p, i) => {
        p.hidden = i !== idx;
      });
      startTs = performance.now();
      window.dispatchEvent(new Event('resize'));
    }

    tabs.forEach((t, i) => t.addEventListener('click', () => activate(i)));
    prevBtn?.addEventListener('click', () => activate(idx - 1));
    nextBtn?.addEventListener('click', () => activate(idx + 1));
    pauseBtn?.addEventListener('click', () => {
      paused = !paused;
      pauseBtn.setAttribute('aria-label', paused ? '자동 전환 재생' : '자동 전환 일시정지');
      pauseBtn.textContent = paused ? '▶' : '❚❚';
      startTs = performance.now();
    });

    function tick(now) {
      if (!paused) {
        const pct = Math.min(100, ((now - startTs) / DURATION) * 100);
        if (fill) fill.style.width = pct + '%';
        if (pct >= 100) activate(idx + 1);
      }
      requestAnimationFrame(tick);
    }
    activate(0);
    requestAnimationFrame(tick);
  }

  /* ---------- 9. 60fps AI Negotiation Price-Convergence Canvas ---------- */
  function initNegoCanvases() {
    document.querySelectorAll('[data-canvas="nego"]').forEach((canvas) => {
      const ctx = canvas.getContext('2d');
      let W = 480, H = 240;

      function resize() {
        const rect = canvas.getBoundingClientRect();
        if (rect.width < 10) return;
        W = rect.width;
        H = rect.height || 240;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window.addEventListener('resize', resize);

      const supplierPts = [0.86, 0.78, 0.67, 0.56, 0.49, 0.45];
      const aiPts = [0.28, 0.34, 0.39, 0.42, 0.44, 0.45];
      let t = 0;

      function draw() {
        if (canvas.offsetParent === null) { requestAnimationFrame(draw); return; }
        if (W < 20) resize();
        t = (t + 0.008) % 1.35;
        const prog = Math.min(1, t);

        ctx.clearRect(0, 0, W, H);
        const padL = 36, padR = 24, padT = 26, padB = 34;
        const gw = W - padL - padR;
        const gh = H - padT - padB;

        // Grid lines
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.12)';
        ctx.lineWidth = 1;
        for (let i = 0; i <= 4; i++) {
          const y = padT + (gh / 4) * i;
          ctx.beginPath();
          ctx.moveTo(padL, y);
          ctx.lineTo(W - padR, y);
          ctx.stroke();
        }

        // Target Equilibrium Band
        const eqY = padT + gh * (1 - 0.45);
        ctx.fillStyle = 'rgba(20, 184, 166, 0.14)';
        ctx.fillRect(padL, eqY - 12, gw, 24);
        ctx.strokeStyle = 'rgba(45, 212, 191, 0.55)';
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ctx.moveTo(padL, eqY);
        ctx.lineTo(W - padR, eqY);
        ctx.stroke();
        ctx.setLineDash([]);

        function drawCurve(arr, color, label, labelOffset) {
          const maxSeg = (arr.length - 1) * prog;
          ctx.strokeStyle = color;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let i = 0; i < arr.length; i++) {
            const x = padL + (gw / (arr.length - 1)) * i;
            const y = padT + gh * (1 - arr[i]);
            if (i === 0) ctx.moveTo(x, y);
            else if (i <= maxSeg) ctx.lineTo(x, y);
            else {
              const prevX = padL + (gw / (arr.length - 1)) * (i - 1);
              const prevY = padT + gh * (1 - arr[i - 1]);
              const frac = Math.max(0, maxSeg - (i - 1));
              ctx.lineTo(prevX + (x - prevX) * frac, prevY + (y - prevY) * frac);
              break;
            }
          }
          ctx.stroke();

          // Round nodes
          for (let i = 0; i < arr.length && i <= maxSeg + 0.05; i++) {
            const x = padL + (gw / (arr.length - 1)) * i;
            const y = padT + gh * (1 - arr[i]);
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.fillStyle = color;
          ctx.font = '700 11px "Pretendard", sans-serif';
          ctx.fillText(label, padL + 6, padT + gh * (1 - arr[0]) + labelOffset);
        }

        drawCurve(supplierPts, '#94a3b8', '공급사 최초 견적', -10);
        drawCurve(aiPts, '#38bdf8', 'NEGOTIUM AI 목표가 전략', 18);

        // Convergence badge at end
        if (prog > 0.92) {
          const ex = W - padR;
          ctx.fillStyle = '#14b8a6';
          ctx.beginPath();
          ctx.arc(ex, eqY, 6, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ccfbf1';
          ctx.font = '700 11px "JetBrains Mono", monospace';
          ctx.textAlign = 'right';
          ctx.fillText('합의 완료 · +6.15% Margin', ex - 10, eqY - 10);
          ctx.textAlign = 'left';
        }

        // X-axis rounds
        ctx.fillStyle = 'rgba(186, 212, 245, 0.7)';
        ctx.font = '600 10px "JetBrains Mono", monospace';
        for (let i = 0; i < 6; i++) {
          const x = padL + (gw / 5) * i;
          ctx.fillText('R' + (i + 1), x - 6, H - 10);
        }

        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    });
  }

  /* ---------- 10. 60fps On-Device Acoustic DSP Waveform Canvas ---------- */
  function initAcousticCanvases() {
    document.querySelectorAll('[data-canvas="acoustic"]').forEach((canvas) => {
      const ctx = canvas.getContext('2d');
      let W = 480, H = 240;

      function resize() {
        const rect = canvas.getBoundingClientRect();
        if (rect.width < 10) return;
        W = rect.width;
        H = rect.height || 240;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = W * dpr;
        canvas.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();
      window.addEventListener('resize', resize);

      let phase = 0;
      function draw() {
        if (canvas.offsetParent === null) { requestAnimationFrame(draw); return; }
        if (W < 20) resize();
        phase += 0.055;
        ctx.clearRect(0, 0, W, H);
        const mid = H * 0.52;
        const splitX = W * 0.46;

        // Divider gate (On-Device DSP Chip)
        ctx.fillStyle = 'rgba(37, 99, 235, 0.12)';
        ctx.fillRect(splitX, 0, W - splitX, H);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(splitX, 16);
        ctx.lineTo(splitX, H - 16);
        ctx.stroke();

        // Raw noisy ambient + TV echo wave (left half)
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.72)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let x = 14; x <= splitX; x += 2) {
          const n = Math.sin(x * 0.06 + phase) * 26
            + Math.sin(x * 0.21 - phase * 1.9) * 18
            + Math.cos(x * 0.44 + phase * 3.1) * 11;
          if (x === 14) ctx.moveTo(x, mid + n);
          else ctx.lineTo(x, mid + n);
        }
        ctx.stroke();

        // Denoised pure voice wave (right half)
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        for (let x = splitX; x <= W - 14; x += 2) {
          const env = Math.sin(((x - splitX) / (W - splitX - 14)) * Math.PI);
          const clean = Math.sin(x * 0.055 + phase) * 32 * (0.35 + env * 0.75);
          if (x === splitX) ctx.moveTo(x, mid + clean);
          else ctx.lineTo(x, mid + clean);
        }
        ctx.stroke();

        ctx.fillStyle = '#94a3b8';
        ctx.font = '700 11px "Pretendard", sans-serif';
        ctx.fillText('TV 에코 + 생활 소음 입력', 18, 26);

        ctx.fillStyle = '#38bdf8';
        ctx.fillText('On-Device DSP 잡음 제거 · 순수 음성 추출', splitX + 12, 26);

        requestAnimationFrame(draw);
      }
      requestAnimationFrame(draw);
    });
  }

  /* ---------- 11. SIGNATURE SALESFORCE STICKY SCROLL-STACKING CARD DECK ---------- */
  function initSalesforceStackDeck() {
    const cards = Array.from(document.querySelectorAll('.sf-card'));
    const railBtns = Array.from(document.querySelectorAll('.sf-rail-btn'));
    if (!cards.length) return;

    // Click rail icon -> smooth scroll to exact card position
    railBtns.forEach((btn, i) => {
      btn.addEventListener('click', () => {
        const targetCard = cards[i];
        if (!targetCard) return;
        const navOffset = 94;
        // Temporarily measure natural document offset by stepping up siblings
        const parentTop = targetCard.parentElement.getBoundingClientRect().top + window.scrollY;
        const approxGap = 596; // card min-height 540 + gap 56
        const dest = parentTop + i * approxGap - navOffset;
        window.scrollTo({ top: Math.max(0, dest), behavior: 'smooth' });
      });
    });

    let rafId = null;
    function updateStack() {
      rafId = null;
      const isDesktop = window.innerWidth >= 1120;
      const vh = window.innerHeight;
      let activeIdx = 0;

      cards.forEach((card, i) => {
        const rect = card.getBoundingClientRect();
        // Determine which card is foreground-active
        if (rect.top <= vh * 0.48) activeIdx = i;

        if (!isDesktop) {
          card.style.transform = '';
          card.style.filter = '';
          return;
        }

        // Measure how many subsequent cards have pinned / risen over this card
        let scale = 1;
        let bright = 1;
        for (let j = i + 1; j < cards.length; j++) {
          const nextRect = cards[j].getBoundingClientRect();
          const pinTop = 90 + j * 46;
          const dist = nextRect.top - pinTop;
          if (dist < 420) {
            const p = Math.max(0, Math.min(1, 1 - dist / 420));
            scale -= p * 0.034;
            bright -= p * 0.042;
          }
        }
        scale = Math.max(0.85, scale);
        bright = Math.max(0.76, bright);
        card.style.transform = `scale(${scale.toFixed(4)})`;
        card.style.filter = `brightness(${bright.toFixed(3)})`;
      });

      railBtns.forEach((btn, i) => {
        btn.classList.toggle('is-active', i === activeIdx);
      });
    }

    function schedule() {
      if (!rafId) rafId = requestAnimationFrame(updateStack);
    }

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    updateStack();
  }

  /* ---------- 12. Cinema Film Chapter Jumpers ---------- */
  function initCinemaChapters() {
    const video = document.getElementById('intro-film');
    if (!video) return;
    document.querySelectorAll('[data-seek]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sec = parseFloat(btn.dataset.seek || '0');
        video.currentTime = sec;
        video.play().catch(() => {});
      });
    });
  }

  /* ---------- 13. Salesforce-Style Customer Stories Carousel ---------- */
  function initStoriesCarousel() {
    const track = document.getElementById('stories-track');
    const prev = document.getElementById('stories-prev');
    const next = document.getElementById('stories-next');
    const pause = document.getElementById('stories-pause');
    if (!track) return;

    let paused = false;
    const step = () => (window.innerWidth < 680 ? 320 : 402);

    prev?.addEventListener('click', () => {
      track.scrollBy({ left: -step(), behavior: 'smooth' });
    });
    next?.addEventListener('click', () => {
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 20) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: step(), behavior: 'smooth' });
      }
    });
    pause?.addEventListener('click', () => {
      paused = !paused;
      pause.textContent = paused ? '▶' : '❚❚';
    });

    setInterval(() => {
      if (paused || track.matches(':hover')) return;
      if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 20) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: step(), behavior: 'smooth' });
      }
    }, 5200);
  }

  /* ---------- 14. Salesforce Trailhead-Style 3-Tab Knowledge Hub ---------- */
  function initHubTabs() {
    const tabs = document.querySelectorAll('[data-hub-tab]');
    const panels = document.querySelectorAll('[data-hub-panel]');
    if (!tabs.length) return;

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const key = tab.dataset.hubTab;
        tabs.forEach((t) => {
          t.classList.toggle('is-active', t === tab);
          t.setAttribute('aria-selected', String(t === tab));
        });
        panels.forEach((p) => {
          p.hidden = p.dataset.hubPanel !== key;
        });
      });
    });
  }

  /* ---------- 15. Reusable Category Filter & Live Search (Cases / News / FAQ) ---------- */
  function initFilterSearch() {
    document.querySelectorAll('[data-filter-root]').forEach((rootEl) => {
      const pills = rootEl.querySelectorAll('[data-filter-cat]');
      const search = rootEl.querySelector('[data-filter-search]');
      const items = rootEl.querySelectorAll('[data-filter-item]');
      const countEl = rootEl.querySelector('[data-filter-count]');
      let cat = 'all';

      function apply() {
        const q = (search?.value || '').trim().toLowerCase();
        let visible = 0;
        items.forEach((item) => {
          const itemCat = item.dataset.category || '';
          const text = (item.dataset.searchText || item.textContent || '').toLowerCase();
          const okCat = cat === 'all' || itemCat === cat || itemCat.split(',').includes(cat);
          const okQ = !q || text.includes(q);
          item.hidden = !(okCat && okQ);
          if (okCat && okQ) visible++;
        });
        if (countEl) countEl.textContent = `${visible}건 표시 중`;
      }

      pills.forEach((p) => {
        p.addEventListener('click', () => {
          cat = p.dataset.filterCat;
          pills.forEach((x) => x.classList.toggle('is-active', x === p));
          apply();
        });
      });

      search?.addEventListener('input', apply);
      apply();
    });
  }

  /* ---------- 16. Interactive Consultation Intake Builder (/contact/) ---------- */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const result = document.getElementById('contact-result');
    if (!form || !result) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const solution = fd.get('solution') || '솔루션 도입 상담';
      const company = fd.get('company') || '';
      const name = fd.get('name') || '';
      const email = fd.get('email') || '';
      const phone = fd.get('phone') || '';
      const detail = fd.get('detail') || '';

      const subject = `[AIO2O 도입 문의] ${solution} - ${company || name}`;
      const body = [
        `관심 솔루션: ${solution}`,
        `회사/기관명: ${company}`,
        `담당자명: ${name}`,
        `이메일: ${email}`,
        `연락처: ${phone}`,
        '',
        '문의 내용:',
        detail
      ].join('\n');

      const mailto = `mailto:contact@o2o.kr?cc=sales@o2o.kr&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      result.hidden = false;
      result.innerHTML = `
        <div style="padding:20px;border-radius:16px;background:rgba(20,184,166,0.14);border:1px solid rgba(45,212,191,0.45);">
          <strong style="display:block;font-size:1rem;margin-bottom:8px;">상담 브리프가 생성되었습니다.</strong>
          <p style="font-size:0.9rem;color:var(--text-2);margin-bottom:14px;">아래 버튼으로 담당자 메일(<code>contact@o2o.kr</code>)로 바로 발송하거나 내용을 복사해 전달하실 수 있습니다.</p>
          <div style="display:flex;flex-wrap:wrap;gap:10px;">
            <a class="btn btn-primary btn-sm" href="${mailto}">메일 앱으로 바로 보내기 →</a>
            <button type="button" class="btn btn-secondary btn-sm" id="copy-brief-btn">문의 내용 복사</button>
          </div>
        </div>
      `;

      document.getElementById('copy-brief-btn')?.addEventListener('click', () => {
        navigator.clipboard?.writeText(body).then(() => {
          const btn = document.getElementById('copy-brief-btn');
          if (btn) btn.textContent = '복사 완료 ✓';
        });
      });
    });
  }

  /* ---------- 17. Contextual Floating AI Concierge Drawer ---------- */
  function initAIConcierge() {
    const fab = document.getElementById('ai-fab');
    const drawer = document.getElementById('ai-drawer');
    const closeBtn = document.getElementById('ai-close');
    const log = document.getElementById('ai-log');
    const form = document.getElementById('ai-form');
    const input = document.getElementById('ai-input');
    if (!fab || !drawer || !log) return;

    const KB = [
      { keys: ['협상', 'negotium', '네고', '구매', 'kt커머스'], answer: 'AIO2O의 AI 협상 솔루션(NEGOTIUM · NEGO WIZ)은 B2B 구매 가격 협상을 AI 에이전트가 24시간 수행합니다. KT커머스 통합구매에 상용 적용되어 연 28,000건+ 협상을 자동화했고, 대기업 현장 영업이익률 +6.15%(평균 5~6%) 개선과 ITU AI for Good 2025 Finance 부문 수상을 기록했습니다.', link: '/solutions/negotiation/', linkLabel: 'AI 협상 솔루션 보기 →' },
      { keys: ['마케팅', 'ado2', '무빙포스터', '새로세로', '금남시장', 'mwc'], answer: 'AI 마케팅 자동화 플랫폼 ADO2는 URL·업체명 하나로 매장 정보를 분석해 이미지·영상·노래를 생성하고 멀티채널 배포·성과 관리까지 자동화합니다. KT와 공동 개발해 MWC 2026에 공개했고, 성동구 금남시장 135개 점포 상생 협약을 체결했습니다.', link: '/solutions/marketing/', linkLabel: 'AI 마케팅 자동화 보기 →' },
      { keys: ['인피니스', 'infinith', '병원', '클리닉', '뷰성형외과', '의료'], answer: 'INFINITH(인피니스)는 의료 클리닉 및 전문 기업을 위한 AI 마케팅 전략 플래너입니다. 뷰성형외과에 도입되어 AI 검색 노출 진단, 콘텐츠 기획 및 성과 리포트를 자동화하고 있습니다.', link: '/solutions/infinith/', linkLabel: 'INFINITH 자세히 보기 →' },
      { keys: ['온디바이스', '셋톱박스', '음성', '기가지니', '마르시스', '스카이라이프'], answer: 'AIO2O는 20년 이상 방송·통신 셋톱박스 및 SoC 음성 AI 납품 경험을 보유하고 있습니다. 클라우드 의존 없이 기기 내부에서 TV 에코와 생활 소음을 실시간 제거하는 경량 음성 AI를 공급합니다.', link: '/solutions/on-device/', linkLabel: '온디바이스 AI 보기 →' },
      { keys: ['수상', 'itu', '인증', '연혁', '회사', '거점', '본사', '연구소', '하노이'], answer: '(주)에이아이오투오는 2017년 설립(대표 안성민)된 에이전틱 AI 전문기업으로, 대구 본사·판교 우수 기업부설연구소·베트남 하노이 지사를 운영합니다. UN ITU AI for Good 2025 수상, 제1회 대한민국 AI 혁신대상, 제51회 국가품질혁신경진대회 수상 및 최근 4년 연속 매출 100억 원+ 흑자를 기록했습니다.', link: '/company/', linkLabel: '회사 소개 전체 보기 →' },
      { keys: ['문의', '도입', '상담', '가격', '비용', '연락처', '전화'], answer: '도입 상담은 전화(070-4260-8310 / 010-2755-6463) 또는 이메일(contact@o2o.kr / sales@o2o.kr)로 접수하실 수 있습니다. 도입 문의 페이지에서 관심 솔루션별 준비자료 체크리스트와 즉시 브리프 작성을 지원합니다.', link: '/contact/', linkLabel: '도입 문의 바로가기 →' }
    ];

    function appendMsg(text, isUser, link, linkLabel) {
      const div = document.createElement('div');
      div.className = `ai-msg ${isUser ? 'ai-msg--user' : 'ai-msg--bot'}`;
      div.textContent = text;
      if (!isUser && link) {
        const a = document.createElement('a');
        a.href = link;
        a.textContent = linkLabel || '자세히 보기 →';
        a.style.cssText = 'display:inline-block;margin-top:8px;color:var(--blue-soft);font-weight:700;';
        div.appendChild(document.createElement('br'));
        div.appendChild(a);
      }
      log.appendChild(div);
      log.scrollTop = log.scrollHeight;
    }

    function answerQuestion(q) {
      appendMsg(q, true);
      const lower = q.toLowerCase();
      const hit = KB.find((item) => item.keys.some((k) => lower.includes(k)));
      setTimeout(() => {
        if (hit) {
          appendMsg(hit.answer, false, hit.link, hit.linkLabel);
        } else {
          appendMsg('AIO2O의 AI 협상(NEGOTIUM), AI 마케팅 자동화(ADO2·무빙포스터·새로세로), INFINITH, 온디바이스 AI, 고객 사례 또는 도입 절차에 대해 궁금한 키워드를 입력해 주세요.', false, '/faq/', '전체 FAQ 24선 보기 →');
        }
      }, 220);
    }

    fab.addEventListener('click', () => {
      drawer.hidden = !drawer.hidden;
    });
    closeBtn?.addEventListener('click', () => {
      drawer.hidden = true;
    });

    document.querySelectorAll('[data-ai-prompt]').forEach((btn) => {
      btn.addEventListener('click', () => answerQuestion(btn.dataset.aiPrompt));
    });

    form?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = (input?.value || '').trim();
      if (!q) return;
      input.value = '';
      answerQuestion(q);
    });
  }
})();
