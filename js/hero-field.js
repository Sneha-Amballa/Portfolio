/**
 * HERO NEURAL CONSTELLATION — Subtle Interactive Three.js Depth Field
 * - Transparent WebGL layer sized to container via ResizeObserver
 * - Pauses offscreen via IntersectionObserver
 * - Live-reactive prefers-reduced-motion support (renders static frame when reduced)
 * - Gentle mouse & touch parallax for subtle AI/ML spatial depth
 * - Fails silently if Three.js CDN is unavailable
 */
(function () {
  'use strict';

  function initHeroField() {
    if (typeof window.THREE === 'undefined') return;
    const canvas = document.getElementById('heroConstellationCanvas');
    const heroSection = document.getElementById('homeSection');
    if (!canvas || !heroSection) return;

    const container = canvas.parentElement;
    if (!container) return;

    // Live reduced-motion preference
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: 'low-power'
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 100);
    camera.position.set(0, 0, 18);

    const group = new THREE.Group();
    scene.add(group);

    // Responsive node count (lean on mobile)
    const isNarrow = window.innerWidth < 768;
    const NODE_COUNT = isNarrow ? 26 : 48;
    const MAX_DIST = isNarrow ? 4.4 : 4.2;

    const nodePositions = new Float32Array(NODE_COUNT * 3);
    const velocities = [];
    const baseData = [];

    for (let i = 0; i < NODE_COUNT; i++) {
      // Bias slightly toward center-right to frame the pipeline without obscuring left headline
      const x = (Math.random() - 0.36) * (isNarrow ? 14 : 26);
      const y = (Math.random() - 0.5) * 14;
      const z = (Math.random() - 0.5) * 8;
      nodePositions[i * 3] = x;
      nodePositions[i * 3 + 1] = y;
      nodePositions[i * 3 + 2] = z;

      velocities.push({
        x: (Math.random() - 0.5) * 0.0045,
        y: (Math.random() - 0.5) * 0.0045,
        z: (Math.random() - 0.5) * 0.0022
      });
      baseData.push({ x, y, z });
    }

    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));

    const pointsMat = new THREE.PointsMaterial({
      color: 0x00e599,
      size: isNarrow ? 0.16 : 0.19,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const pointsMesh = new THREE.Points(pointsGeo, pointsMat);
    group.add(pointsMesh);

    // Secondary soft ambient dust layer
    const DUST_COUNT = isNarrow ? 22 : 40;
    const dustPos = new Float32Array(DUST_COUNT * 3);
    for (let i = 0; i < DUST_COUNT; i++) {
      dustPos[i * 3] = (Math.random() - 0.5) * 30;
      dustPos[i * 3 + 1] = (Math.random() - 0.5) * 16;
      dustPos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    const dustMat = new THREE.PointsMaterial({
      color: 0x73f5c3,
      size: 0.08,
      transparent: true,
      opacity: 0.25,
      depthWrite: false
    });
    group.add(new THREE.Points(dustGeo, dustMat));

    // Dynamic connecting edges between nearby nodes
    const maxSegments = NODE_COUNT * NODE_COUNT;
    const linePositions = new Float32Array(maxSegments * 6);
    const lineColors = new Float32Array(maxSegments * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    lineGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));
    lineGeo.setDrawRange(0, 0);

    const lineMat = new THREE.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.28,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const lineSegments = new THREE.LineSegments(lineGeo, lineMat);
    group.add(lineSegments);

    // Subtle geometric orbital wireframe halo positioned behind the pipeline
    const ringGeo = new THREE.TorusGeometry(isNarrow ? 3.8 : 4.8, 0.015, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00e599,
      transparent: true,
      opacity: 0.09,
      depthWrite: false
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.position.set(isNarrow ? 0 : 4.2, 0.2, -2.5);
    ringMesh.rotation.x = 1.18;
    ringMesh.rotation.y = -0.35;
    group.add(ringMesh);

    const ringMesh2 = new THREE.Mesh(
      new THREE.TorusGeometry(isNarrow ? 5.2 : 6.6, 0.012, 8, 96),
      new THREE.MeshBasicMaterial({
        color: 0x00e599,
        transparent: true,
        opacity: 0.05,
        depthWrite: false
      })
    );
    ringMesh2.position.copy(ringMesh.position);
    ringMesh2.rotation.x = 1.42;
    ringMesh2.rotation.y = 0.28;
    group.add(ringMesh2);

    // Pointer parallax (normalized -1..1)
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };

    function updatePointer(clientX, clientY) {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.targetY = -(((clientY - rect.top) / rect.height) * 2 - 1);
    }

    heroSection.addEventListener('pointermove', (e) => {
      if (reducedMotion) return;
      updatePointer(e.clientX, e.clientY);
    }, { passive: true });

    heroSection.addEventListener('pointerleave', () => {
      pointer.targetX = 0;
      pointer.targetY = 0;
    }, { passive: true });

    // ResizeObserver scoped to container (UI UX Pro Max Three.js guideline)
    function resize() {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (reducedMotion) renderFrame(0, true);
    }

    const ro = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(resize)
      : null;
    if (ro) ro.observe(container);
    resize();

    // Update connections & positions
    function updateEdges() {
      let ptr = 0;
      let vertCount = 0;
      const maxD2 = MAX_DIST * MAX_DIST;

      for (let i = 0; i < NODE_COUNT; i++) {
        const ax = nodePositions[i * 3];
        const ay = nodePositions[i * 3 + 1];
        const az = nodePositions[i * 3 + 2];

        for (let j = i + 1; j < NODE_COUNT; j++) {
          const bx = nodePositions[j * 3];
          const by = nodePositions[j * 3 + 1];
          const bz = nodePositions[j * 3 + 2];
          const dx = ax - bx;
          const dy = ay - by;
          const dz = az - bz;
          const d2 = dx * dx + dy * dy + dz * dz;

          if (d2 < maxD2) {
            const strength = 1 - Math.sqrt(d2) / MAX_DIST;
            const r = 0.0;
            const g = 0.9 * strength;
            const b = 0.6 * strength;

            linePositions[ptr] = ax;
            linePositions[ptr + 1] = ay;
            linePositions[ptr + 2] = az;
            lineColors[ptr] = r;
            lineColors[ptr + 1] = g;
            lineColors[ptr + 2] = b;

            linePositions[ptr + 3] = bx;
            linePositions[ptr + 4] = by;
            linePositions[ptr + 5] = bz;
            lineColors[ptr + 3] = r;
            lineColors[ptr + 4] = g;
            lineColors[ptr + 5] = b;

            ptr += 6;
            vertCount += 2;
          }
        }
      }

      lineGeo.setDrawRange(0, vertCount);
      lineGeo.attributes.position.needsUpdate = true;
      lineGeo.attributes.color.needsUpdate = true;
    }

    function renderFrame(dt, staticOnly) {
      if (!staticOnly) {
        const boundsX = isNarrow ? 8.5 : 15.5;
        const boundsY = 8.2;
        const boundsZ = 4.6;

        for (let i = 0; i < NODE_COUNT; i++) {
          const v = velocities[i];
          const idx = i * 3;
          nodePositions[idx] += v.x * dt;
          nodePositions[idx + 1] += v.y * dt;
          nodePositions[idx + 2] += v.z * dt;

          if (nodePositions[idx] > boundsX || nodePositions[idx] < -boundsX) v.x *= -1;
          if (nodePositions[idx + 1] > boundsY || nodePositions[idx + 1] < -boundsY) v.y *= -1;
          if (nodePositions[idx + 2] > boundsZ || nodePositions[idx + 2] < -boundsZ) v.z *= -1;
        }
        pointsGeo.attributes.position.needsUpdate = true;

        pointer.x += (pointer.targetX - pointer.x) * 0.04;
        pointer.y += (pointer.targetY - pointer.y) * 0.04;

        group.rotation.y = pointer.x * 0.12;
        group.rotation.x = -pointer.y * 0.08;
        ringMesh.rotation.z += 0.00028 * dt;
        ringMesh2.rotation.z -= 0.00018 * dt;
      }

      updateEdges();
      renderer.render(scene, camera);
    }

    // Lifecycle loop paused when offscreen or under reduced motion
    let isVisible = true;
    let animId = null;
    let lastTime = performance.now();

    function stopLoop() {
      if (animId !== null) {
        cancelAnimationFrame(animId);
        animId = null;
      }
    }

    function tick(now) {
      if (!isVisible || reducedMotion || document.hidden) {
        stopLoop();
        return;
      }
      const dt = Math.min((now - lastTime) / 16.67, 2.5);
      lastTime = now;
      renderFrame(dt, false);
      animId = requestAnimationFrame(tick);
    }

    function startLoop() {
      if (reducedMotion) {
        renderFrame(0, true);
        return;
      }
      if (animId === null && isVisible && !document.hidden) {
        lastTime = performance.now();
        animId = requestAnimationFrame(tick);
      }
    }

    if (typeof IntersectionObserver !== 'undefined') {
      const io = new IntersectionObserver((entries) => {
        isVisible = entries.some((e) => e.isIntersecting);
        if (isVisible) startLoop();
        else stopLoop();
      }, { threshold: 0.05 });
      io.observe(heroSection);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });

    const onMotionChange = (e) => {
      reducedMotion = e.matches;
      if (reducedMotion) {
        stopLoop();
        pointer.x = pointer.y = pointer.targetX = pointer.targetY = 0;
        group.rotation.set(0, 0, 0);
        renderFrame(0, true);
      } else {
        startLoop();
      }
    };

    if (typeof motionQuery.addEventListener === 'function') {
      motionQuery.addEventListener('change', onMotionChange);
    } else if (typeof motionQuery.addListener === 'function') {
      motionQuery.addListener(onMotionChange);
    }

    startLoop();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroField);
  } else {
    initHeroField();
  }
})();
