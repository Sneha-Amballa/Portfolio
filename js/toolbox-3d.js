/**
 * TECHNICAL STACK & TOOLING — Grand Centered Interactive 3D Orbiting Tech Sphere
 * - Displays all 36 technologies on a spacious Fibonacci 3D sphere
 * - Smooth drag-to-spin, hover-to-pause, click any tag or layer pill to focus & read details
 * - Inner Three.js wireframe crystal core seamlessly echoing "What I Build." above
 * - Accessible Pause/Resume toggle, IntersectionObserver offscreen pause & live reduced-motion
 */
(function () {
  'use strict';

  const CAT_LABELS = {
    all: 'ALL LAYERS',
    languages: 'PROGRAMMING LANGUAGES',
    frontend: 'FRONTEND DEVELOPMENT',
    backend: 'BACKEND DEVELOPMENT',
    databases: 'DATABASES',
    aiml: 'AI / MACHINE LEARNING',
    data: 'DATA ENGINEERING',
    tools: 'DEVELOPER TOOLS & PLATFORMS'
  };

  const ORBIT_TECHS = [
    // Programming Languages (3)
    { label: 'Python', cat: 'languages' },
    { label: 'JavaScript', cat: 'languages' },
    { label: 'SQL', cat: 'languages' },
    // Frontend (3)
    { label: 'React', cat: 'frontend' },
    { label: 'HTML5', cat: 'frontend' },
    { label: 'CSS3', cat: 'frontend' },
    // Backend (4)
    { label: 'Node.js', cat: 'backend' },
    { label: 'Express', cat: 'backend' },
    { label: 'FastAPI', cat: 'backend' },
    { label: 'REST APIs', cat: 'backend' },
    // Databases (4)
    { label: 'PostgreSQL', cat: 'databases' },
    { label: 'MongoDB', cat: 'databases' },
    { label: 'MySQL', cat: 'databases' },
    { label: 'SQLite', cat: 'databases' },
    // AI / Machine Learning (8)
    { label: 'LLMs', cat: 'aiml' },
    { label: 'RAG', cat: 'aiml' },
    { label: 'FAISS', cat: 'aiml' },
    { label: 'BM25', cat: 'aiml' },
    { label: 'Scikit-learn', cat: 'aiml' },
    { label: 'XGBoost', cat: 'aiml' },
    { label: 'LightGBM', cat: 'aiml' },
    { label: 'SHAP', cat: 'aiml' },
    // Data Engineering (5)
    { label: 'Pandas', cat: 'data' },
    { label: 'NumPy', cat: 'data' },
    { label: 'SQLGlot', cat: 'data' },
    { label: 'Data Analysis', cat: 'data' },
    { label: 'Visualization', cat: 'data' },
    // Developer Tools & Platforms (8 + VS Code = 9? Keep exact existing 8: Git, GitHub, Postman, VS Code, Streamlit, Groq, Render, Vercel => 3+3+4+4+8+5+8 = 35? Check count!)
    { label: 'Git', cat: 'tools' },
    { label: 'GitHub', cat: 'tools' },
    { label: 'Postman', cat: 'tools' },
    { label: 'VS Code', cat: 'tools' },
    { label: 'Streamlit', cat: 'tools' },
    { label: 'Groq', cat: 'tools' },
    { label: 'Render', cat: 'tools' },
    { label: 'Vercel', cat: 'tools' }
  ];

  function initToolbox3D() {
    const section = document.getElementById('toolboxSection');
    const stage = document.getElementById('tbOrbitStage');
    const nodesHost = document.getElementById('tbOrbitNodes');
    if (!section || !stage || !nodesHost) return;

    const pauseBtn = document.getElementById('tbOrbitPauseBtn');
    const pauseLbl = document.getElementById('tbOrbitPauseLbl');
    const readout = document.getElementById('tbOrbitReadout');
    const filterPills = Array.from(section.querySelectorAll('.tb-filter-pill'));

    // Keep All pill count exact to ORBIT_TECHS.length
    const allPill = section.querySelector('.tb-filter-pill[data-tb-filter="all"]');
    if (allPill) allPill.textContent = `All (${ORBIT_TECHS.length})`;
    const orbitLbl = section.querySelector('.tb-orbit-label');
    if (orbitLbl) orbitLbl.innerHTML = `<i class="tb-orbit-dot" aria-hidden="true"></i>3D STACK ORBIT &middot; ${ORBIT_TECHS.length} TECHNOLOGIES`;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    let isPaused = reducedMotion;
    let isHovered = false;
    let isDragging = false;
    let isVisible = true;
    let activeCat = 'all';

    function updateReadout(cat) {
      if (!readout) return;
      const lbl = CAT_LABELS[cat] || 'ALL LAYERS';
      if (cat === 'all') {
        readout.innerHTML = `<span class="tb-readout-label">${lbl}</span><span class="tb-readout-items">Showing all ${ORBIT_TECHS.length} technologies &mdash; click a layer pill or orbiting tag to focus</span>`;
      } else {
        const list = ORBIT_TECHS.filter((t) => t.cat === cat).map((t) => t.label);
        readout.innerHTML = `<span class="tb-readout-label">${lbl} (${list.length})</span><span class="tb-readout-items">${list.join(' &middot; ')}</span>`;
      }
    }

    function setCategory(cat) {
      activeCat = cat;
      filterPills.forEach((pill) => {
        const match = (pill.getAttribute('data-tb-filter') || 'all') === cat;
        pill.classList.toggle('is-active', match);
        pill.setAttribute('aria-pressed', match ? 'true' : 'false');
      });
      nodeItems.forEach((item) => {
        const match = cat === 'all' || item.cat === cat;
        item.el.classList.toggle('is-matched', cat !== 'all' && item.cat === cat);
        item.el.classList.toggle('is-dim', !match);
      });
      updateReadout(cat);
    }

    // Build Fibonacci sphere coordinates
    const count = ORBIT_TECHS.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const nodeItems = ORBIT_TECHS.map((tech, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const radAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const el = document.createElement('button');
      el.type = 'button';
      el.className = 'tb-orbit-tag';
      el.textContent = tech.label;
      el.setAttribute('aria-label', `Highlight ${tech.label} (${CAT_LABELS[tech.cat] || tech.cat})`);
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        setCategory(activeCat === tech.cat ? 'all' : tech.cat);
      });
      nodesHost.appendChild(el);
      return {
        el,
        cat: tech.cat,
        bx: Math.cos(theta) * radAtY,
        by: y,
        bz: Math.sin(theta) * radAtY
      };
    });

    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        setCategory(pill.getAttribute('data-tb-filter') || 'all');
      });
    });

    updateReadout('all');

    function syncPauseUI() {
      if (!pauseBtn) return;
      pauseBtn.setAttribute('aria-pressed', isPaused ? 'true' : 'false');
      if (pauseLbl) pauseLbl.textContent = isPaused ? 'Play' : 'Pause';
    }
    syncPauseUI();
    if (pauseBtn) {
      pauseBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        isPaused = !isPaused;
        syncPauseUI();
      });
    }

    let angleY = 0.25;
    let angleX = 0.16;
    let velY = 0;
    let velX = 0;
    let lastX = 0;
    let lastY = 0;

    stage.addEventListener('pointerenter', () => { isHovered = true; });
    stage.addEventListener('pointerleave', () => { isHovered = false; isDragging = false; });
    stage.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      velX = velY = 0;
    });
    window.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      angleY += dx * 0.007;
      angleX = Math.max(-0.95, Math.min(0.95, angleX + dy * 0.0055));
      velY = dx * 0.0036;
      velX = dy * 0.0028;
    }, { passive: true });
    window.addEventListener('pointerup', () => { isDragging = false; });

    // Matching inner Three.js wireframe icosahedron crystal (echoes "What I Build." transition)
    let coreRenderer = null;
    let coreScene = null;
    let coreCamera = null;
    let outerCrystal = null;
    let innerCrystal = null;
    const coreCanvas = document.getElementById('tbOrbitCoreCanvas');
    if (coreCanvas && typeof window.THREE !== 'undefined') {
      try {
        coreRenderer = new THREE.WebGLRenderer({ canvas: coreCanvas, alpha: true, antialias: true, powerPreference: 'low-power' });
        coreRenderer.setClearColor(0x000000, 0);
        coreRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
        coreScene = new THREE.Scene();
        coreCamera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
        coreCamera.position.set(0, 0, 5.2);
        outerCrystal = new THREE.LineSegments(
          new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.72, 1)),
          new THREE.LineBasicMaterial({ color: 0x00e599, transparent: true, opacity: 0.18 })
        );
        innerCrystal = new THREE.LineSegments(
          new THREE.WireframeGeometry(new THREE.OctahedronGeometry(0.92, 0)),
          new THREE.LineBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.24 })
        );
        coreScene.add(outerCrystal);
        coreScene.add(innerCrystal);
      } catch {
        coreRenderer = null;
      }
    }

    function sizeCore() {
      if (!coreRenderer || !coreCamera) return;
      const w = Math.max(stage.clientWidth, 160);
      const h = Math.max(stage.clientHeight, 160);
      coreRenderer.setSize(w, h, false);
      coreCamera.aspect = w / h;
      coreCamera.updateProjectionMatrix();
    }
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(sizeCore).observe(stage);
    sizeCore();

    function layoutSphere() {
      const w = stage.clientWidth || 680;
      const h = stage.clientHeight || 420;
      const rx = Math.min(w * 0.41, 310);
      const ry = Math.min(h * 0.39, 168);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      for (let i = 0; i < nodeItems.length; i++) {
        const it = nodeItems[i];
        const x1 = it.bx * cosY - it.bz * sinY;
        const z1 = it.bx * sinY + it.bz * cosY;
        const y2 = it.by * cosX - z1 * sinX;
        const z2 = it.by * sinX + z1 * cosX;

        const depth = (z2 + 1) * 0.5;
        const scale = 0.72 + depth * 0.42;
        const opacity = 0.32 + depth * 0.68;
        const px = w / 2 + x1 * rx;
        const py = h / 2 + y2 * ry;

        it.el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        it.el.style.opacity = it.el.classList.contains('is-dim') ? (opacity * 0.22).toFixed(2) : opacity.toFixed(2);
        it.el.style.zIndex = String(Math.round(depth * 24) + 2);
      }

      if (coreRenderer && outerCrystal && innerCrystal) {
        outerCrystal.rotation.y = angleY * 0.85;
        outerCrystal.rotation.x = angleX * 0.85;
        innerCrystal.rotation.y = -angleY * 1.25;
        innerCrystal.rotation.z = angleX * 0.7;
        coreRenderer.render(coreScene, coreCamera);
      }
    }

    let animId = null;
    function tick() {
      if (!isVisible || document.hidden) { animId = null; return; }
      animId = requestAnimationFrame(tick);
      if (!isDragging) {
        if (!isPaused && !isHovered && !reducedMotion) {
          angleY += 0.0036;
        }
        angleY += velY;
        angleX = Math.max(-0.95, Math.min(0.95, angleX + velX));
        velY *= 0.92;
        velX *= 0.92;
      }
      layoutSphere();
    }

    function start() {
      layoutSphere();
      if (animId === null && isVisible && !document.hidden) {
        animId = requestAnimationFrame(tick);
      }
    }

    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver((entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) start();
      }, { threshold: 0.05 }).observe(section);
    }

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && isVisible) start();
    });

    const onMotion = (e) => {
      reducedMotion = e.matches;
      isPaused = reducedMotion;
      syncPauseUI();
      layoutSphere();
    };
    if (typeof motionQuery.addEventListener === 'function') motionQuery.addEventListener('change', onMotion);

    start();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToolbox3D);
  } else {
    initToolbox3D();
  }
})();
