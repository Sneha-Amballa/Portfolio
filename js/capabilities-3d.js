/**
 * WHAT I BUILD — Interactive 3D Tilt & Flip Capabilities Stage + Subtle Three.js Wireframe Backdrop
 * - Smooth pointer-driven 3D tilt (desktop fine pointer only)
 * - Accessible click / Enter / Space / Escape card flip revealing deliverables & tech stack
 * - Quick-select bar to highlight & flip any capability effortlessly
 * - "See Projects" button jumps to #workSection and activates the matching project filter
 * - Lightweight Three.js polyhedron backdrop (paused offscreen, reduced-motion safe, silent CDN guard)
 */
(function () {
  'use strict';

  function initCapabilities3D() {
    const section = document.getElementById('capabilitiesSection');
    const grid = document.getElementById('capGrid3D');
    if (!section || !grid) return;

    const cards = Array.from(grid.querySelectorAll('.cap-card-3d'));
    const quickPills = Array.from(section.querySelectorAll('.cap-quick-pill'));
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let activeIdx = 0;

    function syncQuickPills() {
      quickPills.forEach((pill, i) => {
        const card = cards[i];
        const isFlipped = card && card.classList.contains('is-flipped');
        pill.classList.toggle('is-active', i === activeIdx);
        pill.setAttribute('aria-pressed', isFlipped ? 'true' : 'false');
      });
    }

    function setFlipped(card, flipped) {
      card.classList.toggle('is-flipped', flipped);
      const trigger = card.querySelector('.cap-flip-trigger');
      if (trigger) trigger.setAttribute('aria-expanded', flipped ? 'true' : 'false');
      // Clear tilt when flipped so back face stays flat and crisp to read
      if (flipped) {
        card.style.removeProperty('--cap-rx');
        card.style.removeProperty('--cap-ry');
      }
      if (flipped) {
        activeIdx = parseInt(card.getAttribute('data-cap-idx') || '0', 10);
      }
      syncQuickPills();
    }

    function highlightCard(idx) {
      activeIdx = idx;
      cards.forEach((c, i) => c.classList.toggle('is-highlighted', i === idx));
      syncQuickPills();
    }

    // Card click, flip button, back button, and project filter jump
    cards.forEach((card, idx) => {
      const trigger = card.querySelector('.cap-flip-trigger');
      const backBtn = card.querySelector('.cap-back-btn');
      const jumpBtn = card.querySelector('.cap-project-jump');

      card.addEventListener('click', (e) => {
        if (e.target.closest('.cap-project-jump')) return;
        if (e.target.closest('.cap-back-btn')) {
          e.stopPropagation();
          setFlipped(card, false);
          if (trigger) trigger.focus();
          return;
        }
        highlightCard(idx);
        const next = !card.classList.contains('is-flipped');
        setFlipped(card, next);
      });

      if (trigger) {
        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          highlightCard(idx);
          setFlipped(card, true);
          if (backBtn) backBtn.focus();
        });
      }

      if (backBtn) {
        backBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          setFlipped(card, false);
          if (trigger) trigger.focus();
        });
      }

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && card.classList.contains('is-flipped')) {
          e.stopPropagation();
          setFlipped(card, false);
          if (trigger) trigger.focus();
        }
      });

      if (jumpBtn) {
        jumpBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          const targetFilter = jumpBtn.getAttribute('data-filter-jump') || 'all';
          const filterBtn = document.querySelector(`.work-filter-pill[data-filter="${targetFilter}"]`);
          const workSection = document.getElementById('workSection');
          if (filterBtn) filterBtn.click();
          if (workSection) {
            workSection.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
          }
        });
      }

      // Smooth GPU 3D pointer tilt (front face only)
      if (finePointer) {
        card.addEventListener('pointerenter', () => {
          highlightCard(idx);
        });
        card.addEventListener('pointermove', (e) => {
          if (reducedMotion || card.classList.contains('is-flipped')) return;
          const rect = card.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width;
          const y = (e.clientY - rect.top) / rect.height;
          const rx = (0.5 - y) * 12; // max ±6deg
          const ry = (x - 0.5) * 14; // max ±7deg
          card.style.setProperty('--cap-rx', `${rx.toFixed(2)}deg`);
          card.style.setProperty('--cap-ry', `${ry.toFixed(2)}deg`);
          card.style.setProperty('--cap-gx', `${(x * 100).toFixed(1)}%`);
          card.style.setProperty('--cap-gy', `${(y * 100).toFixed(1)}%`);
        });
        card.addEventListener('pointerleave', () => {
          card.style.removeProperty('--cap-rx');
          card.style.removeProperty('--cap-ry');
        });
      }
    });

    // Quick-select pill bar: highlights & toggles flip for easy 1-click navigation
    quickPills.forEach((pill, idx) => {
      pill.addEventListener('click', () => {
        const card = cards[idx];
        if (!card) return;
        const alreadyFlipped = card.classList.contains('is-flipped');
        cards.forEach((c, i) => {
          if (i !== idx && c.classList.contains('is-flipped')) setFlipped(c, false);
        });
        highlightCard(idx);
        setFlipped(card, !alreadyFlipped);
      });
    });

    syncQuickPills();

    // Subtle Three.js floating wireframe prism backdrop responding to active card
    if (typeof window.THREE === 'undefined') return;
    const canvas = document.getElementById('capWebglCanvas');
    if (!canvas) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch {
      return;
    }
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    const group = new THREE.Group();
    scene.add(group);

    // Subtle wireframe icosahedron + inner octahedron core
    const outerGeo = new THREE.IcosahedronGeometry(3.2, 1);
    const outerWire = new THREE.LineSegments(
      new THREE.WireframeGeometry(outerGeo),
      new THREE.LineBasicMaterial({ color: 0x00e599, transparent: true, opacity: 0.085 })
    );
    group.add(outerWire);

    const innerGeo = new THREE.OctahedronGeometry(1.6, 0);
    const innerWire = new THREE.LineSegments(
      new THREE.WireframeGeometry(innerGeo),
      new THREE.LineBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.14 })
    );
    group.add(innerWire);

    // Ambient floating corner vertices
    const orbitCount = 18;
    const orbitPos = new Float32Array(orbitCount * 3);
    for (let i = 0; i < orbitCount; i++) {
      const a = (i / orbitCount) * Math.PI * 2;
      const rad = 4.6 + (i % 3) * 0.65;
      orbitPos[i * 3] = Math.cos(a) * rad;
      orbitPos[i * 3 + 1] = Math.sin(a * 1.5) * 1.8;
      orbitPos[i * 3 + 2] = Math.sin(a) * rad * 0.4;
    }
    const orbitGeo = new THREE.BufferGeometry();
    orbitGeo.setAttribute('position', new THREE.BufferAttribute(orbitPos, 3));
    group.add(new THREE.Points(orbitGeo, new THREE.PointsMaterial({
      color: 0x00e599, size: 0.12, transparent: true, opacity: 0.42
    })));

    const resize = () => {
      const w = section.clientWidth || 1;
      const h = section.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (reducedMotion) renderer.render(scene, camera);
    };
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(section);
    resize();

    let isVisible = false;
    let animId = null;

    const targetPositions = [-4.2, -1.4, 1.4, 4.2];
    let curX = 0;

    const render = () => {
      if (!isVisible || reducedMotion || document.hidden) { animId = null; return; }
      animId = requestAnimationFrame(render);
      const tx = targetPositions[activeIdx] || 0;
      curX += (tx - curX) * 0.035;
      group.position.x = curX;
      outerWire.rotation.y += 0.0022;
      outerWire.rotation.x += 0.0012;
      innerWire.rotation.y -= 0.004;
      innerWire.rotation.z += 0.002;
      renderer.render(scene, camera);
    };

    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver((entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible && !reducedMotion && animId === null) render();
      }, { threshold: 0.05 }).observe(section);
    }

    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion && animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
        renderer.render(scene, camera);
      } else if (isVisible && animId === null) {
        render();
      }
    };
    if (typeof motionQuery.addEventListener === 'function') motionQuery.addEventListener('change', onMotionChange);
    renderer.render(scene, camera);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCapabilities3D);
  } else {
    initCapabilities3D();
  }
})();
