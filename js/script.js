/**
 * SNEHA AMBALLA — ASYMMETRIC EDITORIAL ORCHESTRATION
 * Features:
 * 1. Shutter boot veil & quantum handshake timeline
 * 2. GPU-Accelerated Fluid Holographic Particle Field
 * 3. Curtain-mask editorial typography entrance
 * 4. Word-by-word statement deblur reveal
 * 5. Synthesized Web Audio API soundscape & feedback (zero audio asset dependencies)
 * 6. Live world clock (Hyderabad, IN)
 * 7. Lenis smooth scroll & 3D camera fly-through
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Fluid Holographic Field & global reduced-motion preference
  const field = (typeof window.FluidHolographicField === 'function' && document.getElementById('webgl-canvas')) ? new window.FluidHolographicField('webgl-canvas') : { reveal() {}, scatter() {}, setScrollProgress() {} };
  const gsapAvailable = typeof window.gsap !== 'undefined';
  const globalReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 2. Initialize Lenis Smooth Scroll (disabled automatically for reduced-motion)
  let lenis = null;
  if (typeof Lenis !== 'undefined' && !globalReducedMotion) {
    lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // Split statement into animated word spans
  const statementTextEl = document.getElementById('statementText');
  if (statementTextEl) {
    const rawWords = statementTextEl.innerText.trim().split(/\s+/);
    statementTextEl.innerHTML = rawWords
      .map(word => `<span class="word">${word}</span>`)
      .join(' ');
  }

  // Cache DOM elements
  const bootVeil = document.getElementById('bootVeil');
  const bootStatus = document.getElementById('bootStatus');
  const bootCounter = document.getElementById('bootCounter');
  const progressBar = document.getElementById('progressBar');
  const tagAI = document.getElementById('tagAI');
  const tagData = document.getElementById('tagData');
  const tagSoftware = document.getElementById('tagSoftware');
  const editorialFrame = document.getElementById('editorialFrame');
  const identityBadge = document.getElementById('identityBadge');
  const nameSnehaChars = document.querySelectorAll('#nameSneha .char');
  const nameAmballaChars = document.querySelectorAll('#nameAmballa .char');
  const verticalAccentLine = document.querySelector('.vertical-accent-line');
  const statementWords = document.querySelectorAll('#statementText .word');
  const heroActions = document.getElementById('heroActions');
  const exploreBtn = document.getElementById('exploreBtn');
  const heroLayout = document.getElementById('heroLayout');
  const skipBtn = document.getElementById('skipBtn');
  const replayBtn = document.getElementById('replayBtn');
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const clockTime = document.getElementById('clockTime');
  const soundToggle = document.getElementById('soundToggle');
  const soundLabel = document.getElementById('soundLabel');
  const scrollCurrent = document.getElementById('scrollCurrent');

  // ==========================================================================
  // LIVE WORLD CLOCK (Hyderabad, IN)
  // ==========================================================================
  function updateWorldClock() {
    if (!clockTime) return;
    const now = new Date();
    // Format to Asia/Kolkata
    const options = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    };
    try {
      const timeStr = new Intl.DateTimeFormat('en-GB', options).format(now);
      clockTime.textContent = timeStr;
    } catch {
      const pad = (n) => String(n).padStart(2, '0');
      clockTime.textContent = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
    }
  }
  // Only run world clock interval if element exists in DOM
  if (clockTime) {
    updateWorldClock();
    setInterval(updateWorldClock, 1000);
  }

  // ==========================================================================
  // SYNTHESIZED WEB AUDIO API SOUNDSCAPE
  // Generates studio-grade ambient drone & cyber feedback with zero external files
  // ==========================================================================
  let audioCtx = null;
  let isSoundEnabled = false;
  let ambientDroneGain = null;

  function initAudioEngine() {
    if (audioCtx) return;
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;

    audioCtx = new AudioContextClass();

    // Create Ambient Sub-Bass Drone (55Hz / 110Hz Sine with Lowpass Filter)
    const masterDroneGain = audioCtx.createGain();
    masterDroneGain.gain.setValueAtTime(0, audioCtx.currentTime);

    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(140, audioCtx.currentTime);

    const osc1 = audioCtx.createOscillator();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(55, audioCtx.currentTime); // A1 note

    const osc2 = audioCtx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(110.5, audioCtx.currentTime); // subtle beat frequency

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(masterDroneGain);
    masterDroneGain.connect(audioCtx.destination);

    osc1.start();
    osc2.start();

    ambientDroneGain = masterDroneGain;
  }

  function toggleSound() {
    if (!audioCtx) initAudioEngine();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    isSoundEnabled = !isSoundEnabled;

    if (isSoundEnabled) {
      soundToggle.classList.add('active');
      soundLabel.textContent = "SOUND [ON]";
      if (ambientDroneGain) {
        ambientDroneGain.gain.setTargetAtTime(0.045, audioCtx.currentTime, 0.4);
      }
      if (soundToggle) soundToggle.classList.add('active');
      if (soundLabel) soundLabel.textContent = "SOUND [ON]";
      if (soundToggleBtn) {
        soundToggleBtn.classList.add('active');
        const lbl = soundToggleBtn.querySelector('.sound-label');
        if (lbl) lbl.textContent = "AUDIO: ON";
      }
      if (ambientDroneGain) {
        ambientDroneGain.gain.setTargetAtTime(0.015, audioCtx.currentTime, 0.4);
      }
      playSyntheticClick(440, 0.05, 'triangle');
    } else {
      if (soundToggle) soundToggle.classList.remove('active');
      if (soundLabel) soundLabel.textContent = "SOUND [OFF]";
      if (soundToggleBtn) {
        soundToggleBtn.classList.remove('active');
        const lbl = soundToggleBtn.querySelector('.sound-label');
        if (lbl) lbl.textContent = "AUDIO: OFF";
      }
      if (ambientDroneGain) {
        ambientDroneGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.3);
      }
    }
  }

  const soundToggleBtn = document.getElementById('soundToggleBtn');
  if (soundToggle) soundToggle.addEventListener('click', toggleSound);
  if (soundToggleBtn) soundToggleBtn.addEventListener('click', toggleSound);

  // Initialize audio on first user interaction
  window.addEventListener('pointerdown', () => {
    if (!audioCtx) initAudioEngine();
  }, { once: true });

  function playSyntheticClick(freq = 600, duration = 0.04, type = 'sine') {
    if (!isSoundEnabled || !audioCtx) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {}
  }

  // ==========================================================================
  // GSAP CINEMATIC SHUTTER BOOT TIMELINE
  // ==========================================================================
  let masterTl = gsapAvailable ? gsap.timeline() : null;
  let introCompleted = false;

  function buildCinematicTimeline() {
    if (!masterTl || !gsapAvailable) return;
    masterTl.clear();
    masterTl = gsap.timeline({
      onComplete: () => {
        introCompleted = true;
        enableUserInteractivity();
        document.body.classList.remove('loading');
        const siteHeader = document.getElementById('siteHeader');
        if (siteHeader) siteHeader.classList.add('visible');
      }
    });

    // Initial state setup
    if (bootVeil) bootVeil.classList.remove('open', 'completed');
    if (editorialFrame) editorialFrame.classList.remove('visible');
    gsap.set(progressBar, { width: '0%' });
    gsap.set(bootCounter, { textContent: '00%' });
    gsap.set([tagAI, tagData, tagSoftware], { className: '-=active' });

    // Elements for Section 01 // HOME
    const homeCatTag = document.getElementById('homeCategoryTag');
    const homeHeadline = document.getElementById('homeHeadline');
    const homeStatement = document.getElementById('homeStatement');
    const homeSkillPills = document.querySelectorAll('#homeSkillPills .skill-pill');
    const homeCtaGroup = document.getElementById('homeCtaGroup');
    const homeScrollInd = document.getElementById('homeScrollIndicator');
    const thinkingPipeline = document.getElementById('thinkingPipeline');
    const pipelineTiers = document.querySelectorAll('.pipeline-tier');
    const thinkingSparkles = document.querySelectorAll('.thinking-sparkle');

    if (homeCatTag) gsap.set(homeCatTag, { opacity: 0, y: 15 });
    if (homeHeadline) gsap.set(homeHeadline, { opacity: 0, y: 25 });
    if (homeStatement) gsap.set(homeStatement, { opacity: 0, y: 18 });
    if (homeSkillPills.length) gsap.set(homeSkillPills, { opacity: 0, y: 12 });
    if (homeCtaGroup) gsap.set(homeCtaGroup, { opacity: 0, y: 18 });
    if (homeScrollInd) gsap.set(homeScrollInd, { opacity: 0, y: 12 });
    if (thinkingPipeline) gsap.set(thinkingPipeline, { opacity: 0, scale: 0.95 });
    if (pipelineTiers.length) gsap.set(pipelineTiers, { opacity: 0, x: 20, yPercent: -50 });
    if (thinkingSparkles.length) gsap.set(thinkingSparkles, { opacity: 0, scale: 0.6 });

    // 0.2s: Laser bar begins moving
    masterTl.call(() => {
      if (bootStatus) bootStatus.textContent = "ESTABLISHING QUANTUM LINK...";
    }, null, 0.2);

    masterTl.to(progressBar, {
      width: "100%",
      duration: 0.85,
      ease: "power2.inOut",
      onUpdate: function() {
        const p = Math.round(this.progress() * 100);
        const pad = p < 10 ? '0' + p : '' + p;
        if (bootCounter) bootCounter.textContent = pad + '%';
      }
    }, 0.2);

    // 0.45s: NEURAL_AI tag activates
    masterTl.call(() => {
      if (bootStatus) bootStatus.textContent = "NEURAL AI INITIALIZED";
      if (tagAI) tagAI.classList.add('active');
      playSyntheticClick(520, 0.05);
    }, null, 0.45);

    // 0.65s: DATA_FABRIC tag activates
    masterTl.call(() => {
      if (bootStatus) bootStatus.textContent = "DATA FABRIC MAPPED";
      if (tagData) tagData.classList.add('active');
      playSyntheticClick(660, 0.05);
    }, null, 0.65);

    // 0.85s: FULLSTACK_WEB tag activates
    masterTl.call(() => {
      if (bootStatus) bootStatus.textContent = "WEB + AI SYSTEMS ONLINE";
      if (tagSoftware) tagSoftware.classList.add('active');
      playSyntheticClick(820, 0.06);
    }, null, 0.85);

    // 1.05s: SHUTTER REVEAL! Shutter splits, particle field awakens
    masterTl.call(() => {
      bootVeil.classList.add('open');
      field.reveal(1.2);
      if (editorialFrame) editorialFrame.classList.add('visible');
      playSyntheticClick(330, 0.12, 'sawtooth');
    }, null, 1.05);

    masterTl.call(() => {
      bootVeil.classList.add('completed');
    }, null, 1.4);

    // 1.15s: Home Section Elements Entrance (Snappy, professional timing)
    if (homeCatTag) {
      masterTl.to(homeCatTag, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 1.15);
    }
    if (homeHeadline) {
      masterTl.to(homeHeadline, { opacity: 1, y: 0, duration: 0.8, ease: "power4.out" }, 1.25);
    }
    if (thinkingPipeline) {
      masterTl.to(thinkingPipeline, { opacity: 1, scale: 1, duration: 0.85, ease: "power3.out" }, 1.2);
    }
    if (pipelineTiers.length) {
      masterTl.to(pipelineTiers, { opacity: 1, x: 0, yPercent: -50, duration: 0.6, stagger: 0.06, ease: "power3.out" }, 1.3);
    }
    if (thinkingSparkles.length) {
      masterTl.to(thinkingSparkles, { opacity: 1, scale: 1, duration: 0.6, stagger: 0.05, ease: "back.out(1.4)" }, 1.35);
    }
    if (homeStatement) {
      masterTl.to(homeStatement, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out" }, 1.45);
    }
    if (homeSkillPills.length) {
      masterTl.to(homeSkillPills, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out" }, 1.55);
    }
    if (homeCtaGroup) {
      masterTl.to(homeCtaGroup, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" }, 1.65);
    }
    if (homeScrollInd) {
      masterTl.to(homeScrollInd, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 1.75);
    }
  }

  function skipIntro() {
    if (introCompleted) return;
    if (masterTl) masterTl.progress(1);
    if (bootVeil) bootVeil.classList.add('open', 'completed');
    if (editorialFrame) editorialFrame.classList.add('visible');
    field.reveal(0.3);
    introCompleted = true;
    enableUserInteractivity();
    document.body.classList.remove('loading');
    const siteHeader = document.getElementById('siteHeader');
    if (siteHeader) siteHeader.classList.add('visible');

    const homeCatTag = document.getElementById('homeCategoryTag');
    const homeHeadline = document.getElementById('homeHeadline');
    const thinkingPipeline = document.getElementById('thinkingPipeline');
    const homeStatement = document.getElementById('homeStatement');
    const homeSkillPills = document.querySelectorAll('#homeSkillPills .skill-pill');
    const homeCtaGroup = document.getElementById('homeCtaGroup');
    const homeScrollInd = document.getElementById('homeScrollIndicator');
    const pipelineTiers = document.querySelectorAll('.pipeline-tier');
    const thinkingSparkles = document.querySelectorAll('.thinking-sparkle');

    if (gsapAvailable) {
      if (homeCatTag) gsap.set(homeCatTag, { opacity: 1, y: 0 });
      if (homeHeadline) gsap.set(homeHeadline, { opacity: 1, y: 0 });
      if (thinkingPipeline) gsap.set(thinkingPipeline, { opacity: 1, scale: 1 });
      if (pipelineTiers.length) gsap.set(pipelineTiers, { opacity: 1, x: 0, yPercent: -50 });
      if (thinkingSparkles.length) gsap.set(thinkingSparkles, { opacity: 1, scale: 1 });
      if (homeStatement) gsap.set(homeStatement, { opacity: 1, y: 0 });
      if (homeSkillPills.length) gsap.set(homeSkillPills, { opacity: 1, y: 0 });
      if (homeCtaGroup) gsap.set(homeCtaGroup, { opacity: 1, y: 0 });
      if (homeScrollInd) gsap.set(homeScrollInd, { opacity: 1, y: 0 });
    }
    try { sessionStorage.setItem('sneha_boot_done', 'true'); } catch (e) {}
  }

  // Check if returning visitor in same session
  // Immediately reveal hero content with no shutter preloader
  introCompleted = true;
  document.body.classList.remove('loading');
  const initialHeader = document.getElementById('siteHeader');
  if (initialHeader) initialHeader.classList.add('visible');
  enableUserInteractivity();

  const bootSkipBtn = document.getElementById('bootSkipBtn');
  if (bootSkipBtn) bootSkipBtn.addEventListener('click', skipIntro);
  if (skipBtn) skipBtn.addEventListener('click', skipIntro);
  if (bootVeil) {
    bootVeil.addEventListener('click', () => {
      if (!introCompleted) skipIntro();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (!introCompleted && (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter')) {
      skipIntro();
    }
  });

  // Replay Intro
  if (replayBtn) {
    replayBtn.addEventListener('click', () => {
      introCompleted = false;
      window.scrollTo({ top: 0, behavior: 'smooth' });
      buildCinematicTimeline();
    });
  }

  // ==========================================================================
  // CUSTOM CURSOR & MAGNETIC BEHAVIOR (Desktop fine pointer + motion allowed)
  // ==========================================================================
  const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
  let mouseX = -100;
  let mouseY = -100;
  let cursorX = -100;
  let cursorY = -100;
  let cursorActivated = false;

  if (hasFinePointer && !globalReducedMotion && cursorDot && cursorRing) {
    window.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!cursorActivated) {
        cursorActivated = true;
        cursorX = mouseX;
        cursorY = mouseY;
        document.body.classList.add('cursor-active');
      }
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-active');
    });

    function renderCursor() {
      if (cursorActivated) {
        cursorX += (mouseX - cursorX) * 0.16;
        cursorY += (mouseY - cursorY) * 0.16;
        cursorRing.style.left = `${cursorX}px`;
        cursorRing.style.top = `${cursorY}px`;
      }
      requestAnimationFrame(renderCursor);
    }
    requestAnimationFrame(renderCursor);
  }

  // Hover states for cursor expansion
  const interactiveTargets = document.querySelectorAll('button, a, .char, .spec-card');
  interactiveTargets.forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  // Character hover sound feedback
  document.querySelectorAll('.char').forEach((charEl, idx) => {
    charEl.addEventListener('mouseenter', () => {
      playSyntheticClick(350 + idx * 45, 0.04);
    });
  });

  function enableUserInteractivity() {
    // 1. Explore button hover: dynamically scatters the fluid holographic particle field!
    if (exploreBtn) {
      exploreBtn.addEventListener('mouseenter', () => {
        field.scatter(1.15);
        playSyntheticClick(580, 0.07, 'triangle');
      });

      // Magnetic pull on button
      exploreBtn.addEventListener('mousemove', (e) => {
        if (!gsapAvailable) return;
        const rect = exploreBtn.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - btnCenterX) * 0.35;
        const deltaY = (e.clientY - btnCenterY) * 0.35;

        gsap.to(exploreBtn, {
          x: deltaX,
          y: deltaY,
          duration: 0.25,
          ease: "power2.out"
        });
      });

      exploreBtn.addEventListener('mouseleave', () => {
        if (gsapAvailable) gsap.to(exploreBtn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      });
    }

    // 2. Subtle 3D Asymmetric Perspective tilt on mousemove
    window.addEventListener('mousemove', (e) => {
      if (!gsapAvailable || !introCompleted || !heroLayout) return;
      const xPct = (e.clientX / window.innerWidth - 0.5) * 2;
      const yPct = (e.clientY / window.innerHeight - 0.5) * 2;

      gsap.to(heroLayout, {
        rotationY: xPct * 3.5,
        rotationX: -yPct * 3.5,
        duration: 0.8,
        ease: "power2.out"
      });
    });
  }

  // ==========================================================================
  // SCROLL-DRIVEN 3D FLY-THROUGH CHOREOGRAPHY
  // ==========================================================================
  // ==========================================================================
  // RESILIENT GSAP/SCROLLTRIGGER FALLBACK SHIM
  // Ensures filters, modals, focus trapping & form validation work even if CDN is blocked
  // ==========================================================================
  if (!gsapAvailable || typeof window.ScrollTrigger === 'undefined') {
    const chain = () => tlShim;
    const tlShim = {
      from: chain, fromTo: chain, to: chain, set: chain, add: chain,
      call: (fn) => { if (typeof fn === 'function') fn(); return tlShim; },
      kill: () => {}
    };
    if (!window.gsap) {
      window.gsap = {
        registerPlugin: () => {},
        timeline: () => tlShim,
        from: () => tlShim,
        fromTo: () => tlShim,
        to: (el, vars) => {
          if (vars && typeof vars.onComplete === 'function') vars.onComplete();
          return tlShim;
        },
        set: () => tlShim,
        quickTo: () => () => {}
      };
    }
    if (typeof window.ScrollTrigger === 'undefined') {
      window.ScrollTrigger = {
        create: (cfg) => {
          if (cfg && typeof cfg.onEnter === 'function') cfg.onEnter();
          return { kill: () => {} };
        },
        refresh: () => {},
        update: () => {}
      };
    }
  }

  {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);
    if (lenis) {
      lenis.on('scroll', ScrollTrigger.update);
    }

    // ==========================================================================
    // SECTION 01 & 02: HOME & THINKING PIPELINE ORCHESTRATION
    // ==========================================================================
    const homeSection = document.getElementById('homeSection');
    const homeExploreBtn = document.getElementById('homeExploreBtn');
    const homeConnectBtn = document.getElementById('homeConnectBtn');
    const pipelineTiers = document.querySelectorAll('.pipeline-tier');

    // Smooth ScrollTrigger depth handoff as Home exits and Projects enters
    const homeReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (homeSection && !homeReducedMotion) {
      const homeLeftCol = homeSection.querySelector('.home-left-col');
      const homeRightCol = document.getElementById('thinkingPipeline');
      const homeGlows = homeSection.querySelectorAll('.home-ambient-glow');

      ScrollTrigger.create({
        trigger: '#homeSection',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.85,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (field) field.setScrollProgress(p);

          const fadeLeft = Math.max(0, 1 - Math.pow(p / 0.72, 1.35));
          const fadeRight = Math.max(0, 1 - Math.pow(p / 0.78, 1.25));

          if (homeLeftCol) {
            gsap.set(homeLeftCol, {
              y: p * -54,
              opacity: fadeLeft,
              scale: 1 - p * 0.04
            });
          }
          if (homeRightCol) {
            gsap.set(homeRightCol, {
              y: p * -34,
              opacity: fadeRight,
              scale: 1 - p * 0.032
            });
          }
          if (homeGlows.length > 0) {
            gsap.set(homeGlows, {
              y: p * -24,
              opacity: Math.max(0, 1 - p * 1.15)
            });
          }
        }
      });
    }

    // Magnetic pull and micro-interactions for Explore button
    if (homeExploreBtn) {
      homeExploreBtn.addEventListener('mouseenter', () => {
        if (field) field.scatter(1.15);
        playSyntheticClick(580, 0.06, 'triangle');
      });

      homeExploreBtn.addEventListener('mousemove', (e) => {
        const rect = homeExploreBtn.getBoundingClientRect();
        const btnCenterX = rect.left + rect.width / 2;
        const btnCenterY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - btnCenterX) * 0.32;
        const deltaY = (e.clientY - btnCenterY) * 0.32;

        gsap.to(homeExploreBtn, {
          x: deltaX,
          y: deltaY,
          duration: 0.25,
          ease: "power2.out"
        });
      });

      homeExploreBtn.addEventListener('mouseleave', () => {
        if (gsapAvailable) gsap.to(homeExploreBtn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.4)" });
      });

      homeExploreBtn.addEventListener('click', (e) => {
        e.preventDefault();
        playSyntheticClick(640, 0.08, 'sine');
        const workSec = document.getElementById('workSection');
        if (workSec) {
          if (lenis) {
            lenis.scrollTo(workSec, { duration: 1.1, offset: -6 });
          } else {
            workSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }

    // Connect button audio & smooth navigation
    if (homeConnectBtn) {
      homeConnectBtn.addEventListener('mouseenter', () => {
        playSyntheticClick(500, 0.05, 'triangle');
      });

      homeConnectBtn.addEventListener('click', (e) => {
        e.preventDefault();
        playSyntheticClick(680, 0.08, 'sine');
        const contactSec = document.getElementById('contactSection');
        if (contactSec) {
          if (lenis) {
            lenis.scrollTo(contactSec, { duration: 1.4 });
          } else {
            contactSec.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    }

    // Pipeline Stage Nodes Hover Feedback
    pipelineTiers.forEach((tier, idx) => {
      tier.addEventListener('mouseenter', () => {
        playSyntheticClick(480 + idx * 60, 0.05, 'triangle');
      });

      tier.addEventListener('click', () => {
        playSyntheticClick(520 + idx * 80, 0.08, 'sine');
      });
    });

    // Interactive Movable Sparkles around Thinking Pipeline
    const thinkingSparklesContainer = document.getElementById('thinkingSparkles');
    if (thinkingSparklesContainer) {
      const sparkles = thinkingSparklesContainer.querySelectorAll('.thinking-sparkle');
      const homeSec = document.getElementById('homeSection');
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Click & hover audio on individual sparkles
      sparkles.forEach((sparkle, idx) => {
        sparkle.addEventListener('mouseenter', () => {
          playSyntheticClick(840 + idx * 65, 0.04, 'triangle');
        });
        sparkle.addEventListener('click', () => {
          playSyntheticClick(1020 + idx * 80, 0.08, 'sine');
          if (gsapAvailable) gsap.fromTo(sparkle,
            { scale: 1.6, filter: 'drop-shadow(0 0 12px #00ffa3) drop-shadow(0 0 20px #ffffff)' }, 
            { scale: 1, filter: 'drop-shadow(0 0 4px rgba(0, 255, 163, 0.55))', duration: 0.6, ease: "elastic.out(1, 0.4)" }
          );
        });
      });

      // Cursor-reactive dynamic floating motion ("Movable")
      if (!prefersReducedMotion && sparkles.length > 0) {
        let mouseX = 0;
        let mouseY = 0;
        let targetX = 0;
        let targetY = 0;

        const handleSparkleMouseMove = (e) => {
          const rect = thinkingSparklesContainer.getBoundingClientRect();
          const centerX = rect.left + rect.width / 2;
          const centerY = rect.top + rect.height / 2;
          targetX = (e.clientX - centerX) / (window.innerWidth * 0.45);
          targetY = (e.clientY - centerY) / (window.innerHeight * 0.45);
        };

        if (homeSec) {
          homeSec.addEventListener('mousemove', handleSparkleMouseMove, { passive: true });
          homeSec.addEventListener('mouseleave', () => {
            targetX = 0;
            targetY = 0;
          }, { passive: true });
        }

        const animateMovableSparkles = () => {
          mouseX += (targetX - mouseX) * 0.055;
          mouseY += (targetY - mouseY) * 0.055;

          sparkles.forEach((sparkle) => {
            const depth = parseFloat(sparkle.getAttribute('data-depth')) || 0.05;
            const shiftX = mouseX * depth * 260;
            const shiftY = mouseY * depth * 260;
            sparkle.style.transform = `translate3d(calc(-50% + ${shiftX.toFixed(2)}px), calc(-50% + ${shiftY.toFixed(2)}px), 0)`;
          });

          requestAnimationFrame(animateMovableSparkles);
        };
        requestAnimationFrame(animateMovableSparkles);
      }
    }

    // Navbar Links Smooth Scrolling
    const headerNavLinks = document.querySelectorAll('.site-header .nav-link');
    headerNavLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
          e.preventDefault();
          playSyntheticClick(540, 0.05, 'triangle');
          
          if (targetId === '#thinkingPipeline') {
            const pipe = document.getElementById('thinkingPipeline');
            if (pipe) {
              if (window.innerWidth <= 1024) {
                if (lenis) lenis.scrollTo(pipe, { duration: 1.2, offset: -80 });
                else pipe.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
              gsap.fromTo(pipe, { scale: 0.98 }, { scale: 1.02, duration: 0.35, yoyo: true, repeat: 1, ease: "power2.out" });
            }
          } else {
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
              const headerEl = document.getElementById('siteHeader');
              const scrollOffset = targetId === '#contactSection'
                ? 0
                : -(headerEl ? Math.min(headerEl.offsetHeight + 12, 84) : 72);
              if (lenis) {
                if (typeof lenis.resize === 'function') lenis.resize();
                lenis.scrollTo(targetEl, { duration: 1.05, offset: scrollOffset });
              } else {
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }
            }
          }

          headerNavLinks.forEach(l => l.classList.remove('active'));
          link.classList.add('active');
        }
      });
    });

    // Mobile Navigation Menu Toggle
    const navMobileToggle = document.getElementById('navMobileToggle');
    const navLinksEl = document.getElementById('navLinks');
    if (navMobileToggle && navLinksEl) {
      const closeMobileNav = () => {
        navLinksEl.classList.remove('open');
        navMobileToggle.classList.remove('open');
        navMobileToggle.setAttribute('aria-expanded', 'false');
      };
      navMobileToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = navLinksEl.classList.toggle('open');
        navMobileToggle.classList.toggle('open', isOpen);
        navMobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });
      headerNavLinks.forEach(l => l.addEventListener('click', closeMobileNav));
      document.addEventListener('click', (e) => {
        if (!navLinksEl.contains(e.target) && !navMobileToggle.contains(e.target)) closeMobileNav();
      });
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMobileNav();
      });
    }

    // What I Build Section Reveal
    const capHeaderLine = document.getElementById('capHeaderLine');
    const capCards = document.querySelectorAll('.cap-card');
    const capReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (capHeaderLine) {
      if (capReducedMotion) {
        capHeaderLine.style.width = '100%';
      } else {
        ScrollTrigger.create({
          trigger: '#capabilitiesSection',
          start: 'top 85%',
          once: true,
          onEnter: () => { capHeaderLine.style.width = '100%'; }
        });
      }
    }
    if (!capReducedMotion) {
      const capPill = document.querySelector('#capabilitiesSection .cap-pill');
      const capHeadline = document.querySelector('#capabilitiesSection .cap-headline');
      const capSubtitle = document.querySelector('#capabilitiesSection .cap-subtitle');
      const capTl = gsap.timeline({
        scrollTrigger: { trigger: '#capabilitiesSection', start: 'top 84%', once: true }
      });
      if (capPill) {
        capTl.from(capPill, {
          y: 12,
          opacity: 0,
          duration: 0.42,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      }
      if (capHeadline) {
        capTl.from(capHeadline, {
          y: 16,
          opacity: 0,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }, capPill ? '-=0.22' : 0);
      }
      if (capSubtitle) {
        capTl.from(capSubtitle, {
          y: 12,
          opacity: 0,
          duration: 0.46,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }, '-=0.28');
      }
      if (capCards.length) {
        capTl.from(capCards, {
          y: 22,
          opacity: 0,
          duration: 0.56,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }, '-=0.22');
      }
    }

    // Unified Scroll-Spy lives below (single rAF-throttled listener with sliding emerald indicator)


    // ==========================================================================
    // SECTION 03: PROFESSIONAL EXPERIENCE (CHOREOGRAPHED ANIMATIONS)
    // ==========================================================================
    const experienceHeaderLine = document.getElementById('experienceHeaderLine');
    const expCard = document.getElementById('expCardJmi');
    const jmiLiveWebsiteBtn = document.getElementById('jmiLiveWebsiteBtn');
    const expReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (experienceHeaderLine) {
      if (expReducedMotion) {
        experienceHeaderLine.style.width = "100%";
      } else {
        ScrollTrigger.create({
          trigger: "#experienceSection",
          start: "top 85%",
          once: true,
          onEnter: () => { experienceHeaderLine.style.width = "100%"; }
        });
      }
    }

    if (expCard) {
      if (expReducedMotion) {
        expCard.classList.add('is-revealed');
      } else {
        const expMetaEls = expCard.querySelectorAll('.exp-type-badge, .exp-role, .exp-org, .exp-timeline-row, .exp-context, .exp-cta-group');
        const expDetailsHead = expCard.querySelector('.exp-details-head');
        const expItems = expCard.querySelectorAll('.exp-list-item');
        const expIcons = expCard.querySelectorAll('.exp-contribution-icon');

        const expTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#experienceSection",
            start: "top 80%",
            once: true
          },
          onStart: () => {
            expCard.classList.add('is-revealed');
          }
        });

        const expIntro = document.querySelector('#experienceSection .exp-intro');
        if (expIntro) {
          expTl.from(expIntro, {
            y: 16,
            opacity: 0,
            duration: 0.52,
            ease: "power2.out",
            clearProps: "transform,opacity"
          });
        }

        expTl.from(expCard, {
          y: 22,
          opacity: 0,
          duration: 0.68,
          ease: "power3.out",
          clearProps: "transform,opacity"
        }, expIntro ? "-=0.28" : 0);

        if (expMetaEls.length) {
          expTl.from(expMetaEls, {
            y: 14,
            opacity: 0,
            duration: 0.5,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }, "-=0.45");
        }

        if (expDetailsHead) {
          expTl.from(expDetailsHead, {
            y: 10,
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
            clearProps: "transform,opacity"
          }, "-=0.45");
        }

        if (expItems.length) {
          expTl.from(expItems, {
            x: 16,
            opacity: 0,
            duration: 0.52,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity"
          }, "-=0.35");
        }

        if (expIcons.length) {
          expTl.from(expIcons, {
            scale: 0.85,
            duration: 0.45,
            stagger: 0.1,
            ease: "back.out(1.6)",
            clearProps: "transform"
          }, "-=0.55");
        }

        // Smooth cursor-tracking ambient spotlight inside card
        expCard.addEventListener('mousemove', (e) => {
          const rect = expCard.getBoundingClientRect();
          const xPct = ((e.clientX - rect.left) / rect.width) * 100;
          const yPct = ((e.clientY - rect.top) / rect.height) * 100;
          expCard.style.setProperty('--exp-mx', `${xPct.toFixed(1)}%`);
          expCard.style.setProperty('--exp-my', `${yPct.toFixed(1)}%`);
        }, { passive: true });
      }
    }

    if (jmiLiveWebsiteBtn) {
      const moveX = (!expReducedMotion && gsap.quickTo) ? gsap.quickTo(jmiLiveWebsiteBtn, 'x', { duration: 0.3, ease: 'power3.out' }) : null;
      const moveY = (!expReducedMotion && gsap.quickTo) ? gsap.quickTo(jmiLiveWebsiteBtn, 'y', { duration: 0.3, ease: 'power3.out' }) : null;

      jmiLiveWebsiteBtn.addEventListener('mouseenter', () => {
        document.body.classList.add('cursor-hover');
        if (typeof playSyntheticClick === 'function') playSyntheticClick(640, 0.04, 'triangle');
      });

      if (moveX && moveY) {
        jmiLiveWebsiteBtn.addEventListener('mousemove', (e) => {
          const rect = jmiLiveWebsiteBtn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
          moveX(dx);
          moveY(dy);
        });
      }

      jmiLiveWebsiteBtn.addEventListener('mouseleave', () => {
        document.body.classList.remove('cursor-hover');
        if (moveX && moveY) {
          moveX(0);
          moveY(0);
        }
      });

      jmiLiveWebsiteBtn.addEventListener('click', () => {
        if (typeof playSyntheticClick === 'function') playSyntheticClick(820, 0.07, 'sine');
      });
    }

    // ==========================================================================
    // SECTION 02: SELECTED WORK GRID & SIMPLE FILTER CONTROLLER
    // ==========================================================================
    const workHeaderLine = document.getElementById('workHeaderLine');
    const workSection = document.getElementById('workSection');
    const projectShowcaseTrack = document.getElementById('projectShowcaseTrack');
    const projectCards = document.querySelectorAll('.project-card');
    const workAmbientGlow = document.getElementById('workAmbientGlow');
    const projectFilterPills = document.querySelectorAll('#workCategoryFilters .work-filter-pill');
    const systemArchModal = document.getElementById('systemArchModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalBackdrop = document.getElementById('modalBackdrop');
    const blueprintLightboxModal = document.getElementById('blueprintLightboxModal');
    const blueprintLightboxBackdrop = document.getElementById('blueprintLightboxBackdrop');
    const blueprintLightboxCloseBtn = document.getElementById('blueprintLightboxCloseBtn');
    const blSystemCode = document.getElementById('blSystemCode');
    const blSystemTitle = document.getElementById('blSystemTitle');
    const blModalImg = document.getElementById('blModalImg');
    const blGithubLink = document.getElementById('blGithubLink');
    const blSwitchBtns = document.querySelectorAll('.bl-switch-btn');

    const workReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (workReducedMotion && workHeaderLine) {
      workHeaderLine.style.transform = 'scaleX(1)';
      workHeaderLine.style.width = '100%';
    }
    if (workSection && projectCards.length > 0 && !workReducedMotion &&
        typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      const workHeaderBar = workSection.querySelector('.work-header');
      const workHeadline = workSection.querySelector('.work-headline');
      const workSubheadline = workSection.querySelector('.work-subheadline');
      const workGridWrap = workSection.querySelector('.project-grid-wrap');

      // Subtle scrubbed parallax as Projects glides into view from below
      if (workAmbientGlow) {
        gsap.fromTo(workAmbientGlow,
          { y: 48, opacity: 0.4 },
          {
            y: 0,
            opacity: 0.9,
            ease: 'none',
            scrollTrigger: {
              trigger: workSection,
              start: 'top 98%',
              end: 'top 24%',
              scrub: 0.7,
              invalidateOnRefresh: true
            }
          }
        );
      }

      if (workGridWrap) {
        gsap.fromTo(workGridWrap,
          { y: 26 },
          {
            y: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: workSection,
              start: 'top 95%',
              end: 'top 30%',
              scrub: 0.65,
              invalidateOnRefresh: true
            }
          }
        );
      }

      // Skip pre-hiding if user already scrolled past Projects (prevents flash on reload/anchor jump)
      const workRect = workSection.getBoundingClientRect();
      const alreadyPassed = workRect.top < window.innerHeight * 0.28;

      if (!alreadyPassed) {
        workSection.classList.add('work-motion-ready');
        gsap.set(projectCards, {
          autoAlpha: 0,
          y: 22,
          scale: 0.985,
          transformOrigin: 'center center'
        });

        let revealCompleted = false;
        const finishWorkReveal = () => {
          if (revealCompleted) return;
          revealCompleted = true;
          workSection.classList.add('work-motion-complete');
          gsap.set(
            [workHeaderBar, workHeadline, workSubheadline, ...projectFilterPills, ...projectCards].filter(Boolean),
            { clearProps: 'transform,opacity,visibility' }
          );
          if (workHeaderLine) {
            gsap.set(workHeaderLine, { scaleX: 1, transformOrigin: 'left center' });
          }
        };

        ScrollTrigger.create({
          trigger: workSection,
          start: 'top 84%',
          once: true,
          onEnter: () => {
            const timeline = gsap.timeline({ onComplete: finishWorkReveal });
            const spotlightEl = workSection.querySelector('.project-card.is-spotlight');
            const gridEls = Array.from(projectCards).filter(c => c !== spotlightEl);

            if (workHeaderLine) {
              timeline.fromTo(workHeaderLine,
                { scaleX: 0, transformOrigin: 'left center' },
                { scaleX: 1, duration: 0.7, ease: 'power2.inOut' },
                0
              );
            }

            if (workHeaderBar) {
              timeline.fromTo(workHeaderBar,
                { y: 12, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' },
                0.02
              );
            }

            if (workHeadline) {
              timeline.fromTo(workHeadline,
                { y: 16, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.52, ease: 'power3.out' },
                0.06
              );
            }

            if (workSubheadline) {
              timeline.fromTo(workSubheadline,
                { y: 12, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.46, ease: 'power3.out' },
                0.1
              );
            }

            if (projectFilterPills.length > 0) {
              timeline.fromTo(projectFilterPills,
                { y: 10, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.36, stagger: 0.04, ease: 'power2.out' },
                0.12
              );
            }

            if (spotlightEl) {
              timeline.to(spotlightEl, {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.58,
                ease: 'power3.out'
              }, 0.16);
            }

            if (gridEls.length > 0) {
              timeline.to(gridEls, {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.52,
                stagger: 0.06,
                ease: 'power3.out'
              }, 0.22);
            }
          }
        });

        // Safety fallback if user jumps past trigger rapidly
        ScrollTrigger.create({
          trigger: workSection,
          start: 'top 25%',
          once: true,
          onEnter: finishWorkReveal
        });
      } else if (workHeaderLine) {
        gsap.set(workHeaderLine, { scaleX: 1, transformOrigin: 'left center' });
      }
    }

    const glowThemes = [
      { bg: 'radial-gradient(circle, rgba(0, 229, 153, 0.14) 0%, rgba(0, 229, 153, 0.03) 50%, transparent 75%)', x: '-16%' },
      { bg: 'radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, rgba(168, 85, 247, 0.025) 50%, transparent 75%)', x: '-8%' },
      { bg: 'radial-gradient(circle, rgba(6, 182, 212, 0.13) 0%, rgba(6, 182, 212, 0.025) 50%, transparent 75%)', x: '0%' },
      { bg: 'radial-gradient(circle, rgba(234, 179, 8, 0.12) 0%, rgba(234, 179, 8, 0.025) 50%, transparent 75%)', x: '8%' },
      { bg: 'radial-gradient(circle, rgba(99, 102, 241, 0.12) 0%, rgba(99, 102, 241, 0.025) 50%, transparent 75%)', x: '16%' }
    ];

    function updateAmbientGlow(index) {
      if (!workAmbientGlow) return;
      const theme = glowThemes[index] || glowThemes[0];
      workAmbientGlow.style.background = theme.bg;
      workAmbientGlow.style.transform = `translate(calc(-50% + ${theme.x}), -50%)`;
    }

    const projectOrder = Array.from(projectCards);
    let activeFilter = 'all';
    let spotlightCard = document.querySelector('.project-card.is-spotlight') || projectOrder[0] || null;
    let activeFlipAnimations = [];
    const projectActionSelector = 'a, button, input, select, textarea, [role="button"]';
    const SPOTLIGHT_SPRING_EASE = 'cubic-bezier(0.22, 1.04, 0.36, 1)';
    const SPOTLIGHT_CARD_DURATION = 520;
    const SPOTLIGHT_LAPTOP_DURATION = 540;
    const SPOTLIGHT_SHIFT_DURATION = 480;

    function cancelFlipAnimations() {
      if (activeFlipAnimations.length > 0) {
        activeFlipAnimations.forEach(anim => {
          try { anim.cancel(); } catch (_) {}
        });
        activeFlipAnimations = [];
      }
      projectOrder.forEach(card => {
        card.classList.remove('is-flip-entering', 'is-flip-leaving', 'is-flip-shifting');
      });
    }

    function cardMatchesFilter(card, filter) {
      if (!filter || filter === 'all') return true;
      const categories = (card.getAttribute('data-category') || '').split(/\s+/);
      return categories.includes(filter);
    }

    function syncSpotlightBadgeText() {
      projectOrder.forEach(card => {
        const indicator = card.querySelector('.project-selected-indicator');
        if (indicator) indicator.textContent = 'SPOTLIGHT';
        const isCurrent = card === spotlightCard;
        card.classList.toggle('is-spotlight', isCurrent);
        if (isCurrent) {
          card.setAttribute('aria-current', 'true');
        } else {
          card.removeAttribute('aria-current');
        }
      });
    }

    function updateGridMetadata(filter, visibleCards) {
      if (!projectShowcaseTrack) return;
      const gridCount = Math.max(0, visibleCards.length - 1);
      projectShowcaseTrack.dataset.gridCount = String(gridCount);
      projectShowcaseTrack.classList.toggle('is-filtered', filter !== 'all');
    }

    function setSpotlightProject(targetCard, options = {}) {
      if (!projectShowcaseTrack || projectOrder.length === 0) return;
      const nextFilter = options.filter !== undefined ? options.filter : activeFilter;
      const filterChanged = nextFilter !== activeFilter;
      const matchingCards = projectOrder.filter(card => cardMatchesFilter(card, nextFilter));
      if (matchingCards.length === 0) return;

      let nextSpotlight = targetCard && matchingCards.includes(targetCard)
        ? targetCard
        : (spotlightCard && matchingCards.includes(spotlightCard) ? spotlightCard : matchingCards[0]);

      if (!filterChanged && nextSpotlight === spotlightCard && !options.force) return;

      const prevSpotlight = spotlightCard;
      const shouldAnimate = !workReducedMotion && typeof Element.prototype.animate === 'function' && !options.instant;

      // Cancel any in-flight animations after capturing live rects on mid-flight retarget
      const firstCardRects = new Map();
      const wasVisible = new Set();

      if (shouldAnimate) {
        projectOrder.forEach(card => {
          if (card.hidden || card.style.display === 'none') return;
          wasVisible.add(card);
          firstCardRects.set(card, card.getBoundingClientRect());
        });
      }

      cancelFlipAnimations();

      // Update state & commit single synchronous DOM reorder:
      // [spotlightCard, ...remainingVisibleInOriginalOrder, ...hiddenInOriginalOrder]
      activeFilter = nextFilter;
      spotlightCard = nextSpotlight;

      const remainingMatching = matchingCards.filter(card => card !== spotlightCard);
      const hiddenCards = projectOrder.filter(card => !matchingCards.includes(card));
      const newDomOrder = [spotlightCard, ...remainingMatching, ...hiddenCards];

      const frag = document.createDocumentFragment();
      newDomOrder.forEach(card => {
        const visible = matchingCards.includes(card);
        card.hidden = !visible;
        card.style.display = visible ? '' : 'none';
        frag.appendChild(card);
      });
      projectShowcaseTrack.appendChild(frag);

      syncSpotlightBadgeText();
      updateGridMetadata(activeFilter, matchingCards);

      // Update ambient glow to match newly spotlighted project
      const nextIdx = parseInt(spotlightCard.getAttribute('data-project-idx') || '0', 10);
      updateAmbientGlow(Number.isNaN(nextIdx) ? 0 : nextIdx);

      // Clean any lingering hover tilt on the newly spotlighted card
      spotlightCard.style.removeProperty('--card-tilt-x');
      spotlightCard.style.removeProperty('--card-tilt-y');

      if (!shouldAnimate) {
        if (options.scrollIntoView) ensureSpotlightVisible(spotlightCard);
        return;
      }

      // Force single layout read (LAST) after reorder
      const animations = [];
      const finishClassCleanup = (card, cls) => (anim) => {
        const cleanup = () => {
          card.classList.remove(cls);
        };
        anim.addEventListener('finish', cleanup, { once: true });
        anim.addEventListener('cancel', cleanup, { once: true });
      };

      matchingCards.forEach(card => {
        const lastCardRect = card.getBoundingClientRect();
        const firstCardRect = firstCardRects.get(card);
        const laptop = card.querySelector('.laptop-mockup');
        const img = card.querySelector('.laptop-screen .project-flow-img');

        if (!wasVisible.has(card) || !firstCardRect) {
          // Newly revealed card after filter change
          card.classList.add('is-flip-entering');
          const enterAnim = card.animate(
            [
              { opacity: 0, transform: 'translate3d(0, 14px, 0) scale(0.97)' },
              { opacity: 1, transform: 'translate3d(0, 0, 0) scale(1)' }
            ],
            { duration: 440, easing: SPOTLIGHT_SPRING_EASE, fill: 'both' }
          );
          finishClassCleanup(card, 'is-flip-entering')(enterAnim);
          animations.push(enterAnim);
          return;
        }

        const firstCenterX = firstCardRect.left + firstCardRect.width / 2;
        const firstCenterY = firstCardRect.top + firstCardRect.height / 2;
        const lastCenterX = lastCardRect.left + lastCardRect.width / 2;
        const lastCenterY = lastCardRect.top + lastCardRect.height / 2;
        const dx = firstCenterX - lastCenterX;
        const dy = firstCenterY - lastCenterY;

        if (card === spotlightCard && card !== prevSpotlight) {
          // Newly promoted horizontal spotlight card (centered inside its frame, zero clipping!)
          card.classList.add('is-flip-entering');
          const cardAnim = card.animate(
            [
              { transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(0.96)`, opacity: 0.9 },
              { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 }
            ],
            { duration: SPOTLIGHT_CARD_DURATION, easing: SPOTLIGHT_SPRING_EASE }
          );
          finishClassCleanup(card, 'is-flip-entering')(cardAnim);
          animations.push(cardAnim);

          // Centered laptop scale-up (never leaves its canvas bezel)
          if (laptop) {
            const laptopAnim = laptop.animate(
              [
                { transformOrigin: 'center center', transform: 'scale(0.84)', opacity: 0.92 },
                { transformOrigin: 'center center', transform: 'scale(1)', opacity: 1 }
              ],
              { duration: SPOTLIGHT_LAPTOP_DURATION, easing: SPOTLIGHT_SPRING_EASE }
            );
            animations.push(laptopAnim);
          }

          if (img) {
            const imgAnim = img.animate(
              [
                { filter: 'brightness(0.92)' },
                { filter: 'brightness(1)' }
              ],
              { duration: 480, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
            );
            animations.push(imgAnim);
          }
        } else if (card === prevSpotlight && prevSpotlight !== spotlightCard) {
          // Outgoing featured card smoothly returning into the grid
          card.classList.add('is-flip-leaving');
          const outAnim = card.animate(
            [
              { transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0) scale(1.02)`, opacity: 0.96 },
              { transform: 'translate3d(0, 0, 0) scale(1)', opacity: 1 }
            ],
            { duration: 500, easing: SPOTLIGHT_SPRING_EASE }
          );
          finishClassCleanup(card, 'is-flip-leaving')(outAnim);
          animations.push(outAnim);

          if (laptop) {
            const laptopAnim = laptop.animate(
              [
                { transformOrigin: 'center center', transform: 'scale(1.08)', opacity: 0.96 },
                { transformOrigin: 'center center', transform: 'scale(1)', opacity: 1 }
              ],
              { duration: 500, easing: SPOTLIGHT_SPRING_EASE }
            );
            animations.push(laptopAnim);
          }
        } else if (Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5) {
          // Remaining grid cards smoothly sliding to close the gap
          card.classList.add('is-flip-shifting');
          const shiftAnim = card.animate(
            [
              { transform: `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)` },
              { transform: 'translate3d(0, 0, 0)' }
            ],
            { duration: SPOTLIGHT_SHIFT_DURATION, easing: SPOTLIGHT_SPRING_EASE }
          );
          finishClassCleanup(card, 'is-flip-shifting')(shiftAnim);
          animations.push(shiftAnim);
        }
      });

      activeFlipAnimations = animations;

      if (options.scrollIntoView) ensureSpotlightVisible(spotlightCard);
      playSyntheticClick(580, 0.05, 'triangle');
    }

    function ensureSpotlightVisible(card) {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      if (rect.top < 78) {
        const targetY = Math.max(0, window.scrollY + rect.top - 92);
        if (lenis) {
          lenis.scrollTo(targetY, { duration: 0.65 });
        } else {
          window.scrollTo({ top: targetY, behavior: workReducedMotion ? 'auto' : 'smooth' });
        }
      }
    }

    // Initialize badges, default spotlight metadata, and click/keyboard handlers
    projectOrder.forEach(card => {
      const title = card.querySelector('.project-title-large')?.textContent.trim();
      if (!card.querySelector('.project-selected-indicator')) {
        const indicator = document.createElement('span');
        indicator.className = 'project-selected-indicator';
        indicator.setAttribute('aria-hidden', 'true');
        indicator.textContent = 'SPOTLIGHT';
        const badges = card.querySelector('.project-meta-badges');
        if (badges) badges.appendChild(indicator);
      }

      card.tabIndex = 0;
      if (title) card.setAttribute('aria-label', `Spotlight project: ${title}`);

      card.addEventListener('click', event => {
        if (!(event.target instanceof Element) || event.target.closest(projectActionSelector)) return;
        if (card === spotlightCard) return;
        setSpotlightProject(card, { scrollIntoView: true });
      });

      card.addEventListener('keydown', event => {
        if (event.target !== card || (event.key !== 'Enter' && event.key !== ' ')) return;
        event.preventDefault();
        if (card === spotlightCard) return;
        setSpotlightProject(card, { scrollIntoView: true });
      });
    });

    // Apply initial spotlight state synchronously with zero motion
    setSpotlightProject(spotlightCard, { filter: 'all', instant: true, force: true });

    // Project category filters with smooth shared-layout spotlight update + arrow-key tablist nav
    projectFilterPills.forEach((pill, pillIdx) => {
      pill.addEventListener('click', () => {
        const filter = pill.getAttribute('data-filter') || 'all';
        projectFilterPills.forEach(p => {
          const isActive = p === pill;
          p.classList.toggle('active', isActive);
          p.setAttribute('aria-selected', isActive ? 'true' : 'false');
          p.tabIndex = isActive ? 0 : -1;
        });
        setSpotlightProject(spotlightCard, { filter });
        playSyntheticClick(540, 0.04, 'triangle');
      });

      pill.addEventListener('keydown', (e) => {
        let targetIdx = null;
        if (e.key === 'ArrowRight') targetIdx = (pillIdx + 1) % projectFilterPills.length;
        else if (e.key === 'ArrowLeft') targetIdx = (pillIdx - 1 + projectFilterPills.length) % projectFilterPills.length;
        else if (e.key === 'Home') targetIdx = 0;
        else if (e.key === 'End') targetIdx = projectFilterPills.length - 1;
        if (targetIdx !== null) {
          e.preventDefault();
          const targetPill = projectFilterPills[targetIdx];
          targetPill.focus();
          targetPill.click();
        }
      });
    });

    // Card Hover Spotlight & Subtle 3D Tilt (grid cards only)
    projectCards.forEach((card, index) => {
      card.addEventListener('mouseenter', () => {
        if (projectShowcaseTrack) projectShowcaseTrack.classList.add('has-card-hover');
        updateAmbientGlow(index);
      });
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
      });
      card.addEventListener('mouseleave', () => {
        if (projectShowcaseTrack) projectShowcaseTrack.classList.remove('has-card-hover');
        const activeIdx = spotlightCard ? parseInt(spotlightCard.getAttribute('data-project-idx') || '0', 10) : 0;
        updateAmbientGlow(Number.isNaN(activeIdx) ? 0 : activeIdx);
      });
    });

    // ==========================================================================
    // SYSTEM ARCHITECTURE DEEP-DIVE MODAL CONTROLLER
    // ==========================================================================
    const projectModalData = {
      project1: {
        index: "SYS-01",
        tag: "CIVIC PLATFORM",
        title: "AI-Powered Civic Issue Management Platform",
        subtitle: "A full-stack platform for reporting and managing civic issues, featuring role-based workflows and AI-powered issue categorization and spam screening.",
        github: "https://github.com/Sneha-Amballa/smart-civic-issue-reporting",
        image: "assets/images/cropped-Civic Issue Reporting System Flow.webp",
        topology: `
          <div class="topology-flow">
            <div class="top-step highlight-cyan"><span class="top-lbl">01</span><span class="top-val">CITIZEN LOG</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step"><span class="top-lbl">02</span><span class="top-val">ISSUE PAYLOAD</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-cyan"><span class="top-lbl">03</span><span class="top-val">AI ROUTING</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step"><span class="top-lbl">04</span><span class="top-val">OFFICER DISPATCH</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-cyan"><span class="top-lbl">05</span><span class="top-val">VERIFIED RESOLUTION</span></div>
          </div>
        `,
        highlights: [
          "Built a full-stack civic issue management platform with React.js, Node.js, Express.js, and PostgreSQL, implementing JWT + OTP authentication and role workflows.",
          "Integrated Sentence Transformers for automated AI department matching, directing municipal complaints to appropriate department officers.",
          "Incorporated document and image attachments, OCR verification for field officers, and real-time incident lifecycle tracking."
        ],
        benchmarks: [
          { val: "AI Routing", lbl: "DEPARTMENT MATCHING & SPAM SCREENING" },
          { val: "PostgreSQL", lbl: "ACID RELATIONAL PERSISTENCE" },
          { val: "3 Roles", lbl: "CITIZEN • OFFICER • ADMIN RBAC" },
          { val: "FastAPI", lbl: "MODULAR AI BACKEND SERVICES" }
        ]
      },
      project2: {
        index: "SYS-02",
        tag: "MULTI-PDF RAG",
        title: "DocuMind — Multi-PDF RAG Assistant",
        subtitle: "An AI research assistant that answers questions from multiple PDFs using hybrid semantic and keyword retrieval for relevant, grounded responses.",
        github: "https://github.com/Sneha-Amballa/DocuMind",
        image: "assets/images/cropped-DocuMind.webp",
        topology: `
          <div class="topology-flow">
            <div class="top-step highlight-violet"><span class="top-lbl">01</span><span class="top-val">PDF DOCS</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step"><span class="top-lbl">02</span><span class="top-val">EXTRACTION</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step"><span class="top-lbl">03</span><span class="top-val">CHUNKING</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-violet"><span class="top-lbl">04</span><span class="top-val">FAISS + BM25</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-violet"><span class="top-lbl">05</span><span class="top-val">RRF FUSION</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step"><span class="top-lbl">06</span><span class="top-val">LLM SYNTHESIS</span></div>
          </div>
        `,
        highlights: [
          "Built a multi-document RAG assistant that extracts, chunks, embeds, and retrieves relevant research literature passages to answer queries contextually.",
          "Implemented hybrid retrieval fusing dense semantic embeddings (FAISS) with sparse lexical frequency (BM25) to avoid vector search blindspots.",
          "Engineered Reciprocal Rank Fusion (RRF) re-ranking algorithms and conversational memory to synthesize multi-document insights with grounded citations.",
          "Streamlit UI with conversational history, citation grounding, and ultra low-latency response generation using Groq LLMs."
        ],
        benchmarks: [
          { val: "Dual Index", lbl: "FAISS VECTOR + BM25 LEXICAL" },
          { val: "RRF Fusion", lbl: "RECIPROCAL RANK RE-RANKING" },
          { val: "Streamlit", lbl: "REACTIVE SCIENTIFIC UI" },
          { val: "Groq", lbl: "ULTRA LOW-LATENCY INFERENCE" }
        ]
      },
      project3: {
        index: "SYS-03",
        tag: "AI TEXT-TO-SQL",
        title: "Natural Language to SQL Agent",
        subtitle: "An AI-powered application that converts natural-language questions into SQL queries, validates them for safety, and displays database results with visualizations.",
        github: "https://github.com/Sneha-Amballa/Natural_Language_to_SQL",
        image: "assets/images/cropped-project-nl2sql-flow.webp",
        topology: `
          <div class="topology-flow">
            <div class="top-step highlight-lime"><span class="top-lbl">01</span><span class="top-val">NL INPUT</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step"><span class="top-lbl">02</span><span class="top-val">LLM AGENT</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step"><span class="top-lbl">03</span><span class="top-val">RAW SQL</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-lime"><span class="top-lbl">04</span><span class="top-val">AST PARSER</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-lime"><span class="top-lbl">05</span><span class="top-val">SQLITE ISOLATION</span></div>
          </div>
        `,
        highlights: [
          "Built an AI Text-to-SQL compiler converting complex questions into executable SQL, executing against SQLite with dynamic tabular and chart visualizations.",
          "Abstract Syntax Tree (AST) validation layer using SQLGlot inspects query syntax nodes, guaranteeing only read-only SELECT statements run and blocking destructive queries.",
          "Designed modular agent, tool, and database components with Streamlit UI, retry-based self-healing agent correction, and automated query execution."
        ],
        benchmarks: [
          { val: "AST Check", lbl: "SYNTAX SAFETY COMPILER" },
          { val: "SQLGlot", lbl: "PARSE TREE SANITIZATION" },
          { val: "Read-Only", lbl: "SQLITE QUERY ISOLATION" },
          { val: "Groq", lbl: "ACCELERATED INFERENCE" }
        ]
      },
      project4: {
        index: "SYS-04",
        tag: "AI RETENTION ECONOMICS",
        title: "Customer Churn Intelligence & Retention Optimization",
        subtitle: "An enterprise ML decision engine combining leak-free gradient boosting, SHAP explainability, and a cost-benefit optimization framework yielding a +146% profit boost.",
        github: "https://github.com/Sneha-Amballa/Customer-Churn-Prediction",
        image: "assets/images/cropped-Neon Customer Churn Intelligence Pipeline.webp",
        topology: `
          <div class="topology-flow">
            <div class="top-step highlight-amber"><span class="top-lbl">01</span><span class="top-val">TELCO DATA</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step"><span class="top-lbl">02</span><span class="top-val">PREPROCESSING</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-amber"><span class="top-lbl">03</span><span class="top-val">XGB + LGBM</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-amber"><span class="top-lbl">04</span><span class="top-val">SHAP ATTRIBUTION</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-amber"><span class="top-lbl">05</span><span class="top-val">ROI OPTIMIZER</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step"><span class="top-lbl">06</span><span class="top-val">RETENTION ACTIONS</span></div>
          </div>
        `,
        highlights: [
          "Engineered an enterprise-grade churn intelligence system on IBM Telco data, mitigating class imbalance and leakage to achieve 0.8452 ROC-AUC and 0.81 Recall.",
          "Employed SHAP TreeExplainer with strict positive-class probability additivity to isolate actionable churn drivers and behavioral risk factors per customer.",
          "Formulated expected net financial impact E[ΔΠ] = r · V · p - c, demonstrating that optimizing the decision threshold to p* = 0.65 delivers +$4,550 (+146% profit boost) over standard 0.50 threshold.",
          "Delivered interactive Streamlit analytics suite featuring cohort diagnostics, individual customer SHAP waterfalls, dynamic P&L scenario simulations, and targeted action shortlists."
        ],
        benchmarks: [
          { val: "0.8452", lbl: "ROC-AUC DISCRIMINATION" },
          { val: "0.81", lbl: "CHURN RECALL SENSITIVITY" },
          { val: "+146%", lbl: "RETENTION PROFIT BOOST" },
          { val: "SHAP", lbl: "EXPLAINABLE ML INFERENCE" }
        ]
      },
      project5: {
        index: "SYS-05",
        tag: "EDTECH SAAS PLATFORM",
        title: "EduMentor",
        subtitle: "A comprehensive educational SaaS connecting students with expert mentors and courses, featuring dual RBAC dashboards, real-time messaging, and certificate generation.",
        github: "https://github.com/Sneha-Amballa/edtech-saas",
        image: "assets/images/cropped-EduMentor Neon Architecture Blueprint.webp",
        topology: `
          <div class="topology-flow">
            <div class="top-step highlight-indigo"><span class="top-lbl">01</span><span class="top-val">REACT CLIENT</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-indigo"><span class="top-lbl">02</span><span class="top-val">JWT RBAC AUTH</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step"><span class="top-lbl">03</span><span class="top-val">EXPRESS REST API</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-indigo"><span class="top-lbl">04</span><span class="top-val">MONGODB ATLAS</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step"><span class="top-lbl">05</span><span class="top-val">MESSAGING & LMS</span></div>
            <div class="top-arr" aria-hidden="true">&rarr;</div>
            <div class="top-step highlight-indigo"><span class="top-lbl">06</span><span class="top-val">CERT ENGINE</span></div>
          </div>
        `,
        highlights: [
          "Architected a multi-role educational SaaS platform connecting students with vetted mentors and structured course catalogs with end-to-end enrollment workflows.",
          "Engineered secure authentication and role-based access control (RBAC) separating student and mentor workspaces, analytical dashboards, and direct messaging channels.",
          "Built modular REST API services using Node.js and Express connected to MongoDB Atlas for persistence, course metrics, and user profiles.",
          "Designed a responsive React SPA frontend with custom modular CSS styling across 16 views, deployed live to production on Render."
        ],
        benchmarks: [
          { val: "MongoDB", lbl: "SCHEMALESS RESILIENT DATA" },
          { val: "Dual RBAC", lbl: "STUDENT & MENTOR ROLES" },
          { val: "Render", lbl: "PRODUCTION CLOUD HOSTED" },
          { val: "JWT Auth", lbl: "SECURE SESSION TOKENS" }
        ]
      }
    };

    // Shared accessible modal focus trap & restoration helper
    let lastModalTrigger = null;
    function getFocusableElements(container) {
      return Array.from(container.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )).filter(el => el.offsetParent !== null);
    }

    function trapFocusInModal(e, modalEl) {
      if (e.key !== 'Tab' || !modalEl || !modalEl.classList.contains('active')) return;
      const focusable = getFocusableElements(modalEl);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    function restoreTriggerFocus() {
      if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
        lastModalTrigger.focus();
      }
      lastModalTrigger = null;
    }

    function openProjectModal(projectId) {
      const data = projectModalData[projectId];
      if (!data || !systemArchModal) return;
      lastModalTrigger = document.activeElement;

      const modalTag = document.getElementById('modalTag');
      const modalIndex = document.getElementById('modalIndex');
      const modalTitle = document.getElementById('modalTitle');
      const modalSubtitle = document.getElementById('modalSubtitle');
      const modalTopology = document.getElementById('modalTopology');
      const modalHighlights = document.getElementById('modalHighlights');
      const modalBenchmarks = document.getElementById('modalBenchmarks');
      const modalGithubLink = document.getElementById('modalGithubLink');
      const modalDiagramImg = document.getElementById('modalDiagramImg');

      if (modalTag) modalTag.textContent = data.tag;
      if (modalIndex) modalIndex.textContent = data.index;
      if (modalTitle) modalTitle.textContent = data.title;
      if (modalSubtitle) modalSubtitle.textContent = data.subtitle;
      if (modalTopology) modalTopology.innerHTML = data.topology;
      if (modalDiagramImg && data.image) modalDiagramImg.src = data.image;

      if (modalHighlights) {
        modalHighlights.innerHTML = data.highlights.map(h => `<li>${h}</li>`).join('');
      }

      if (modalBenchmarks) {
        modalBenchmarks.innerHTML = data.benchmarks.map(b => `
          <div class="bench-card">
            <span class="bench-val">${b.val}</span>
            <span class="bench-lbl">${b.lbl}</span>
          </div>
        `).join('');
      }

      if (modalGithubLink) {
        modalGithubLink.href = data.github;
      }

      systemArchModal.classList.add('active');
      systemArchModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (modalCloseBtn) modalCloseBtn.focus();
      playSyntheticClick(640, 0.08, 'triangle');
    }

    function closeProjectModal() {
      if (!systemArchModal || !systemArchModal.classList.contains('active')) return;
      systemArchModal.classList.remove('active');
      systemArchModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      restoreTriggerFocus();
      playSyntheticClick(420, 0.05, 'sine');
    }

    // Inspect buttons click listeners
    document.querySelectorAll('.project-inspect-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const projId = btn.getAttribute('data-project-id');
        openProjectModal(projId);
      });
    });

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

    window.addEventListener('keydown', (e) => {
      if (!systemArchModal || !systemArchModal.classList.contains('active')) return;
      if (e.key === 'Escape') closeProjectModal();
      else trapFocusInModal(e, systemArchModal);
    });

    // ==========================================================================
    // HIGH-RESOLUTION ARCHITECTURE BLUEPRINT LIGHTBOX CONTROLLER
    // ==========================================================================
    const blueprintData = {
      project1: {
        code: "SYS-01 // MUNICIPAL PLATFORM",
        title: "AI-Powered Civic Issue Management Platform Architecture Blueprint",
        image: "assets/images/cropped-Civic Issue Reporting System Flow.webp",
        github: "https://github.com/Sneha-Amballa/smart-civic-issue-reporting"
      },
      project2: {
        code: "SYS-02 // DUAL-INDEX RETRIEVAL",
        title: "DocuMind — Multi-PDF RAG Assistant Architecture Blueprint",
        image: "assets/images/cropped-DocuMind.webp",
        github: "https://github.com/Sneha-Amballa/DocuMind"
      },
      project3: {
        code: "SYS-03 // COMPILER BLUEPRINT",
        title: "Natural Language to SQL Agent Architecture Blueprint",
        image: "assets/images/cropped-project-nl2sql-flow.webp",
        github: "https://github.com/Sneha-Amballa/Natural_Language_to_SQL"
      },
      project4: {
        code: "SYS-04 // RETENTION ECONOMICS",
        title: "Customer Churn Intelligence & Retention Optimization Architecture Blueprint",
        image: "assets/images/cropped-Neon Customer Churn Intelligence Pipeline.webp",
        github: "https://github.com/Sneha-Amballa/Customer-Churn-Prediction"
      },
      project5: {
        code: "SYS-05 // SAAS ECOSYSTEM",
        title: "EduMentor Educational SaaS Architecture Blueprint",
        image: "assets/images/cropped-EduMentor Neon Architecture Blueprint.webp",
        github: "https://github.com/Sneha-Amballa/edtech-saas"
      }
    };

    function openBlueprintLightbox(projId) {
      if (!blueprintLightboxModal) return;
      if (!blueprintLightboxModal.classList.contains('active')) {
        lastModalTrigger = document.activeElement;
      }
      const data = blueprintData[projId] || blueprintData.project1;

      if (blSystemCode) blSystemCode.textContent = data.code;
      if (blSystemTitle) blSystemTitle.textContent = data.title;
      if (blModalImg) blModalImg.src = data.image;
      if (blGithubLink) blGithubLink.href = data.github;

      blSwitchBtns.forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-switch') === projId);
      });

      blueprintLightboxModal.classList.add('active');
      blueprintLightboxModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (blueprintLightboxCloseBtn) blueprintLightboxCloseBtn.focus();
      playSyntheticClick(720, 0.05, 'triangle');
    }

    function closeBlueprintLightbox() {
      if (!blueprintLightboxModal || !blueprintLightboxModal.classList.contains('active')) return;
      blueprintLightboxModal.classList.remove('active');
      blueprintLightboxModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      restoreTriggerFocus();
      playSyntheticClick(400, 0.04, 'sine');
    }

    document.querySelectorAll('.open-blueprint-lightbox-btn').forEach(trigger => {
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const projId = trigger.getAttribute('data-project-id') || 'project1';
        openBlueprintLightbox(projId);
      });
    });

    blSwitchBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-switch');
        openBlueprintLightbox(targetId);
      });
    });

    if (blueprintLightboxCloseBtn) blueprintLightboxCloseBtn.addEventListener('click', closeBlueprintLightbox);
    if (blueprintLightboxBackdrop) blueprintLightboxBackdrop.addEventListener('click', closeBlueprintLightbox);

    window.addEventListener('keydown', (e) => {
      if (!blueprintLightboxModal || !blueprintLightboxModal.classList.contains('active')) return;
      if (e.key === 'Escape') closeBlueprintLightbox();
      else trapFocusInModal(e, blueprintLightboxModal);
    });

    // ==========================================================================
    // UNIFIED READING PROGRESS, SCROLL-SPY, SLIDING NAV INDICATOR & PARALLAX
    // ==========================================================================
    const siteHeaderEl = document.getElementById('siteHeader');
    const scrollProgressLine = document.getElementById('scrollProgressLine');
    const navLinksWrap = document.getElementById('navLinks');
    const navLinks = document.querySelectorAll('.site-header .nav-link');
    let navIndicator = navLinksWrap ? navLinksWrap.querySelector('.nav-active-indicator') : null;

    if (navLinksWrap && !navIndicator) {
      navIndicator = document.createElement('span');
      navIndicator.className = 'nav-active-indicator';
      navIndicator.setAttribute('aria-hidden', 'true');
      navLinksWrap.appendChild(navIndicator);
    }

    const sectionDefs = [
      { id: 'homeSection', el: document.getElementById('homeSection') },
      { id: 'workSection', el: document.getElementById('workSection') },
      { id: 'experienceSection', el: document.getElementById('experienceSection') },
      { id: 'capabilitiesSection', el: document.getElementById('capabilitiesSection') },
      { id: 'toolboxSection', el: document.getElementById('toolboxSection') },
      { id: 'achievementsSection', el: document.getElementById('achievementsSection') },
      { id: 'contactSection', el: document.getElementById('contactSection') }
    ];

    let lastActiveSectionId = '';
    let spyTicking = false;

    function updateNavIndicator(activeLink) {
      if (!navIndicator || !navLinksWrap || !activeLink) return;
      if (window.innerWidth <= 900 || !activeLink.offsetWidth) {
        navIndicator.style.opacity = '0';
        return;
      }
      const x = activeLink.offsetLeft;
      const w = activeLink.offsetWidth;
      navIndicator.style.opacity = '1';
      navIndicator.style.width = `${w}px`;
      navIndicator.style.transform = `translate3d(${x}px, 0, 0)`;
    }

    function applyActiveNav(targetId) {
      if (targetId === lastActiveSectionId) return;
      lastActiveSectionId = targetId;
      let activeLink = null;
      navLinks.forEach(link => {
        const isMatch = link.getAttribute('data-target') === targetId;
        link.classList.toggle('active', isMatch);
        if (isMatch) activeLink = link;
      });
      if (activeLink) updateNavIndicator(activeLink);
    }

    function updateScrollSpy() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollHeight > 0 ? Math.min(1, Math.max(0, scrollTop / scrollHeight)) : 0;

      if (scrollProgressLine) {
        scrollProgressLine.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }

      if (siteHeaderEl) {
        siteHeaderEl.classList.toggle('is-scrolled', scrollTop > 36);
      }

      const probeY = window.innerHeight * 0.38;
      let currentId = 'homeSection';
      for (let i = 0; i < sectionDefs.length; i++) {
        const sec = sectionDefs[i];
        if (!sec.el) continue;
        const rect = sec.el.getBoundingClientRect();
        if (rect.top <= probeY) {
          currentId = sec.id;
        }
      }
      applyActiveNav(currentId);
    }

    const onScrollSpy = () => {
      if (spyTicking) return;
      spyTicking = true;
      requestAnimationFrame(() => {
        updateScrollSpy();
        spyTicking = false;
      });
    };

    window.addEventListener('scroll', onScrollSpy, { passive: true });
    if (lenis) lenis.on('scroll', onScrollSpy);
    window.addEventListener('resize', () => {
      const activeLink = document.querySelector('.site-header .nav-link.active');
      if (activeLink) updateNavIndicator(activeLink);
    }, { passive: true });

    // Sync sliding indicator on manual nav link clicks
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        const tid = link.getAttribute('data-target');
        if (tid) applyActiveNav(tid);
      });
    });

    updateScrollSpy();
    requestAnimationFrame(() => {
      const activeLink = document.querySelector('.site-header .nav-link.active');
      if (activeLink) updateNavIndicator(activeLink);
    });

    // Subtle GPU-only parallax on decorative section corner arcs
    if (!globalReducedMotion) {
      const arcParallaxItems = [
        { sel: '.cap-bg-arc--tr', trigger: '#capabilitiesSection', y: -22 },
        { sel: '.cap-bg-arc--bl', trigger: '#capabilitiesSection', y: 18 },
        { sel: '.tb-bg-arc--tr', trigger: '#toolboxSection', y: -20 },
        { sel: '.tb-bg-arc--bl', trigger: '#toolboxSection', y: 16 }
      ];
      arcParallaxItems.forEach(({ sel, trigger, y }) => {
        const el = document.querySelector(sel);
        if (!el) return;
        gsap.fromTo(el,
          { y: -y },
          {
            y,
            ease: 'none',
            scrollTrigger: {
              trigger,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
              invalidateOnRefresh: true
            }
          }
        );
      });
    }

    // ========================================================================
    // Section 05: TOOLBOX // High-Precision Neo-Cyber Ecosystem Controller
    // ========================================================================
    const toolboxSection = document.getElementById('toolboxSection');
    const toolboxHeaderLine = document.getElementById('toolboxHeaderLine');
    const toolboxCards = document.querySelectorAll('.toolbox-card');
    const filterBtns = document.querySelectorAll('.toolbox-filter-btn');
    const pedestals = document.querySelectorAll('.pedestal-group');
    const conduits = document.querySelectorAll('.conduit-line');
    const orbitalEcosystem = document.getElementById('orbitalEcosystem');
    const orbitalSvg = document.getElementById('orbitalSvg');
    const orbitalStatusTxt = document.getElementById('orbitalStatusTxt');
    const snehaCoreGlobe = document.getElementById('snehaCoreGlobe');
    const coreShockwave = document.getElementById('coreShockwave');
    const techHoverHud = document.getElementById('techHoverHud');
    const hudTechName = document.getElementById('hudTechName');
    const hudTechBadge = document.getElementById('hudTechBadge');
    const hudTechDesc = document.getElementById('hudTechDesc');
    const techItems = document.querySelectorAll('.tech-item');

    // Domain to Node / Conduit Mappings
    const domainMapping = {
      'languages': {
        cardId: 'cardLanguages',
        pedestalSel: '.node-languages',
        conduitId: 'conduitLanguages',
        label: 'DOMAIN 01 // CORE PROGRAMMING LANGUAGES & PARADIGMS',
        soundFreq: 520
      },
      'aiml': {
        cardId: 'cardAIML',
        pedestalSel: '.node-aiml',
        conduitId: 'conduitAIML',
        label: 'DOMAIN 02 // NEURAL ARCHITECTURES, LLMs & STATISTICAL ML',
        soundFreq: 580
      },
      'development': {
        cardId: 'cardDevelopment',
        pedestalSel: '.node-development',
        conduitId: 'conduitDev',
        label: 'DOMAIN 03 // FRONTEND, BACKEND & FULL-STACK WEB',
        soundFreq: 640
      },
      'databases': {
        cardId: 'cardDatabases',
        pedestalSel: '.node-databases',
        conduitId: 'conduitDatabases',
        label: 'DOMAIN 04 // PERSISTENCE, ACID SCHEMAS & DOCUMENT STORES',
        soundFreq: 700
      },
      'tools': {
        cardId: 'cardTools',
        pedestalSel: '.node-tools',
        conduitId: 'conduitTools',
        label: 'DOMAIN 05 // DEVOPS, CONTAINERIZATION & WORKFLOW ENGINES',
        soundFreq: 760
      }
    };

    // 1. Interactive Domain Filter System
    let currentFilter = 'all';

    function setDomainFilter(filterKey, playAudio = true) {
      currentFilter = filterKey;

      // Update Filter Button States
      filterBtns.forEach(btn => {
        const match = btn.getAttribute('data-filter') === filterKey;
        btn.classList.toggle('active', match);
        btn.setAttribute('aria-selected', match ? 'true' : 'false');
      });

      // Update Cards
      toolboxCards.forEach(card => {
        const domain = card.getAttribute('data-domain');
        if (filterKey === 'all') {
          card.classList.remove('card-dimmed', 'card-focused');
        } else if (domain === filterKey) {
          card.classList.remove('card-dimmed');
          card.classList.add('card-focused');
        } else {
          card.classList.remove('card-focused');
          card.classList.add('card-dimmed');
        }
      });

      // Update Orbital Pedestals & Conduits
      pedestals.forEach(p => p.classList.remove('pedestal-active'));
      conduits.forEach(c => c.classList.remove('active'));

      if (filterKey === 'all') {
        if (orbitalStatusTxt) {
          orbitalStatusTxt.textContent = 'ECOSYSTEM: ALL 24 NODES ONLINE';
        }
      } else {
        const info = domainMapping[filterKey];
        if (info) {
          document.querySelectorAll(info.pedestalSel).forEach(p => p.classList.add('pedestal-active'));
          const conduitEl = document.getElementById(info.conduitId);
          if (conduitEl) conduitEl.classList.add('active');
          if (orbitalStatusTxt) {
            orbitalStatusTxt.textContent = info.label;
          }
          if (playAudio && typeof playSyntheticClick === 'function') {
            playSyntheticClick(info.soundFreq, 0.05, 'triangle');
          }
        }
      }
    }

    filterBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const filterKey = btn.getAttribute('data-filter');
        setDomainFilter(filterKey, true);
        if (typeof playSyntheticClick === 'function') {
          playSyntheticClick(460 + idx * 55, 0.04, 'triangle');
        }
      });
    });

    // 2. Pedestals Interactivity (Click & Hover)
    pedestals.forEach(ped => {
      const domain = ped.getAttribute('data-domain');

      ped.addEventListener('click', () => {
        if (domain) {
          setDomainFilter(domain, true);
          // On mobile/tablet, smoothly scroll to target card if stacked
          if (window.innerWidth < 1280) {
            const targetCardId = ped.getAttribute('data-target-card');
            const targetCard = document.getElementById(targetCardId);
            if (targetCard) {
              targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
          }
        }
      });

      ped.addEventListener('mouseenter', () => {
        const targetCardId = ped.getAttribute('data-target-card');
        if (targetCardId) {
          const targetCard = document.getElementById(targetCardId);
          if (targetCard) targetCard.classList.add('card-active');
        }
        ped.classList.add('pedestal-active');
        if (domain && domainMapping[domain]) {
          const conduitEl = document.getElementById(domainMapping[domain].conduitId);
          if (conduitEl) conduitEl.classList.add('active');
        }
        if (typeof playSyntheticClick === 'function') {
          playSyntheticClick(580, 0.035, 'sine');
        }
      });

      ped.addEventListener('mouseleave', () => {
        const targetCardId = ped.getAttribute('data-target-card');
        if (targetCardId) {
          const targetCard = document.getElementById(targetCardId);
          if (targetCard) targetCard.classList.remove('card-active');
        }
        if (currentFilter !== domain) {
          ped.classList.remove('pedestal-active');
          if (domain && domainMapping[domain]) {
            const conduitEl = document.getElementById(domainMapping[domain].conduitId);
            if (conduitEl) conduitEl.classList.remove('active');
          }
        }
      });
    });

    // 3. Card Hover Highlights Corresponding Pedestal & Conduit
    toolboxCards.forEach(card => {
      const domain = card.getAttribute('data-domain');

      card.addEventListener('mouseenter', () => {
        const info = domainMapping[domain];
        if (info) {
          document.querySelectorAll(info.pedestalSel).forEach(p => p.classList.add('pedestal-active'));
          const conduitEl = document.getElementById(info.conduitId);
          if (conduitEl) conduitEl.classList.add('active');
        }
      });

      card.addEventListener('mouseleave', () => {
        const info = domainMapping[domain];
        if (info && currentFilter !== domain) {
          document.querySelectorAll(info.pedestalSel).forEach(p => p.classList.remove('pedestal-active'));
          const conduitEl = document.getElementById(info.conduitId);
          if (conduitEl) conduitEl.classList.remove('active');
        }
      });

      // Mousemove dynamic spotlight tracking & subtle 3D perspective tilt
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--spotlight-x', `${x}px`);
        card.style.setProperty('--spotlight-y', `${y}px`);

        const tiltX = ((x / rect.width) - 0.5) * 5;
        const tiltY = ((y / rect.height) - 0.5) * -5;
        const baseTrans = card.classList.contains('card-focused') ? 'translateY(-4px) scale(1.01) ' : 'translateY(-3px) ';
        card.style.transform = `${baseTrans}perspective(750px) rotateX(${tiltY}deg) rotateY(${tiltX}deg)`;
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });

    // 4. Central Sneha Globe Shockwave Harmonic Pulse
    if (snehaCoreGlobe && coreShockwave) {
      snehaCoreGlobe.addEventListener('click', () => {
        coreShockwave.classList.remove('rippling');
        void coreShockwave.offsetWidth; // force reflow
        coreShockwave.classList.add('rippling');

        // Cascade all 5 conduits in rapid succession
        conduits.forEach((c, idx) => {
          setTimeout(() => c.classList.add('active'), idx * 70);
        });
        setTimeout(() => {
          if (currentFilter === 'all') {
            conduits.forEach(c => c.classList.remove('active'));
          } else {
            conduits.forEach(c => {
              if (c.id !== domainMapping[currentFilter]?.conduitId) {
                c.classList.remove('active');
              }
            });
          }
        }, 1500);

        if (orbitalStatusTxt) {
          orbitalStatusTxt.textContent = 'HARMONIC SYNC // ALL 24 SYSTEMS PULSING';
          setTimeout(() => {
            if (currentFilter === 'all') {
              orbitalStatusTxt.textContent = 'ECOSYSTEM: ALL 24 NODES ONLINE';
            } else {
              orbitalStatusTxt.textContent = domainMapping[currentFilter]?.label || 'ECOSYSTEM: ALL 24 NODES ONLINE';
            }
          }, 2000);
        }

        if (typeof playSyntheticClick === 'function') {
          playSyntheticClick(440, 0.08, 'sine');
          setTimeout(() => playSyntheticClick(660, 0.08, 'sine'), 90);
          setTimeout(() => playSyntheticClick(880, 0.08, 'triangle'), 180);
        }
      });
    }

    // 5. Rich Tech Item Hover Telemetry HUD
    techItems.forEach(item => {
      const techName = item.getAttribute('data-tech') || 'TECHNOLOGY';
      const category = item.getAttribute('data-category') || 'CORE TECH';
      const desc = item.getAttribute('data-desc') || 'Engineered for production reliability';
      const accent = item.getAttribute('data-accent') || '#00e599';

      item.style.setProperty('--tech-accent', accent);

      item.addEventListener('mouseenter', () => {
        if (techHoverHud && hudTechName && hudTechBadge && hudTechDesc) {
          hudTechName.textContent = techName.toUpperCase();
          hudTechBadge.textContent = category.toUpperCase();
          hudTechDesc.textContent = desc;

          const rect = item.getBoundingClientRect();
          const hudX = rect.left + rect.width / 2;
          const hudY = rect.top - 10;

          techHoverHud.style.left = `${hudX}px`;
          techHoverHud.style.top = `${hudY}px`;
          techHoverHud.classList.add('visible');
        }

        // Illuminate parent card's conduit on the orbit
        const parentCard = item.closest('.toolbox-card');
        if (parentCard) {
          const domain = parentCard.getAttribute('data-domain');
          const info = domainMapping[domain];
          if (info) {
            const conduitEl = document.getElementById(info.conduitId);
            if (conduitEl) conduitEl.classList.add('active');
          }
        }

        if (typeof playSyntheticClick === 'function') {
          playSyntheticClick(720, 0.03, 'sine');
        }
      });

      item.addEventListener('mouseleave', () => {
        if (techHoverHud) {
          techHoverHud.classList.remove('visible');
        }

        const parentCard = item.closest('.toolbox-card');
        if (parentCard) {
          const domain = parentCard.getAttribute('data-domain');
          const info = domainMapping[domain];
          if (info && currentFilter !== domain) {
            const conduitEl = document.getElementById(info.conduitId);
            if (conduitEl) conduitEl.classList.remove('active');
          }
        }
      });
    });

    // 6. 3D Parallax Tilt for Orbital SVG
    if (orbitalEcosystem && orbitalSvg) {
      orbitalEcosystem.addEventListener('mousemove', (e) => {
        const rect = orbitalEcosystem.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        orbitalSvg.style.transform = `perspective(1000px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg) scale3d(1.025, 1.025, 1.025)`;
      });

      orbitalEcosystem.addEventListener('mouseleave', () => {
        orbitalSvg.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    }

    // 7. Smooth staggered fade-up reveal for the Toolbox section
    const toolboxStage = document.getElementById('toolboxStackStage');
    const toolboxCategoryCards = toolboxStage ? toolboxStage.querySelectorAll('[data-category-card]') : [];
    const toolboxReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (toolboxSection && toolboxCategoryCards.length > 0) {
      if (toolboxReducedMotion || typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        if (toolboxHeaderLine) gsap && gsap.set ? gsap.set(toolboxHeaderLine, { scaleX: 1 }) : (toolboxHeaderLine.style.transform = 'scaleX(1)');
      } else {
        const tbHeadline = toolboxSection.querySelector('.toolbox-headline');
        const tbSubheadline = toolboxSection.querySelector('.toolbox-subheadline');
        const tbRect = toolboxSection.getBoundingClientRect();
        const tbAlreadyPassed = tbRect.top < window.innerHeight * 0.25;

        if (!tbAlreadyPassed) {
          const finishToolboxReveal = () => {
            gsap.set([tbHeadline, tbSubheadline, ...toolboxCategoryCards].filter(Boolean), {
              clearProps: 'transform,opacity,visibility'
            });
            if (toolboxHeaderLine) gsap.set(toolboxHeaderLine, { scaleX: 1, transformOrigin: 'left center' });
          };

          const tbTl = gsap.timeline({
            scrollTrigger: {
              trigger: toolboxSection,
              start: 'top 84%',
              once: true
            },
            onComplete: finishToolboxReveal
          });

          if (toolboxHeaderLine) {
            tbTl.fromTo(toolboxHeaderLine,
              { scaleX: 0, transformOrigin: 'left center' },
              { scaleX: 1, duration: 0.72, ease: 'power2.inOut' },
              0
            );
          }

          if (tbHeadline) {
            tbTl.from(tbHeadline, {
              y: 16,
              opacity: 0,
              duration: 0.48,
              ease: 'power3.out'
            }, 0.05);
          }

          if (tbSubheadline) {
            tbTl.from(tbSubheadline, {
              y: 12,
              opacity: 0,
              duration: 0.44,
              ease: 'power3.out'
            }, 0.1);
          }

          tbTl.from(toolboxCategoryCards, {
            y: 22,
            opacity: 0,
            duration: 0.52,
            stagger: 0.065,
            ease: 'power3.out'
          }, 0.14);

          ScrollTrigger.create({
            trigger: toolboxSection,
            start: 'top 20%',
            once: true,
            onEnter: finishToolboxReveal
          });
        }
      }
    }

    // ========================================================================
    // Section 06: Achievements & Certifications Interactions
    // ========================================================================
    
    const achReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Header Line Reveal Triggers
    const achievementsHeaderLine = document.getElementById('achievementsHeaderLine');
    if (achievementsHeaderLine) {
      if (achReducedMotion) {
        achievementsHeaderLine.style.width = "100%";
      } else {
        ScrollTrigger.create({
          trigger: "#achievementsSection",
          start: "top 84%",
          once: true,
          onEnter: () => {
            achievementsHeaderLine.style.width = "100%";
          }
        });
      }
    }

    const certsHeaderLine = document.getElementById('certsHeaderLine');
    if (certsHeaderLine) {
      if (achReducedMotion) {
        certsHeaderLine.style.width = "100%";
      } else {
        ScrollTrigger.create({
          trigger: ".certifications-container",
          start: "top 86%",
          once: true,
          onEnter: () => {
            certsHeaderLine.style.width = "100%";
          }
        });
      }
    }

    // Terrain Nodes <-> Milestone Cards Cross-Highlighting (single source of truth)
    const terrainNodes = document.querySelectorAll('#achievementsSection .terrain-node');
    const milestoneCards = document.querySelectorAll('#achievementsSection .milestone-card');

    const setMilestoneHighlight = (nodeNum, active) => {
      const card = document.getElementById(`mCard${nodeNum}`);
      const node = document.querySelector(`#achievementsSection .tn-${nodeNum}`);
      const beacon = document.querySelector(`#achievementsSection .bl-${nodeNum}`);
      const cap = document.querySelector(`#achievementsSection .bc-${nodeNum}`);
      if (card) card.classList.toggle('card-active', active);
      if (node) node.classList.toggle('node-active', active);
      if (beacon) beacon.classList.toggle('beacon-active', active);
      if (cap) cap.classList.toggle('beacon-active', active);
    };

    terrainNodes.forEach(node => {
      const targetCardId = node.getAttribute('data-target-card') || '';
      const nodeNum = targetCardId.replace('mCard', '');
      if (!nodeNum) return;

      node.addEventListener('mouseenter', () => {
        setMilestoneHighlight(nodeNum, true);
        if (typeof playSyntheticClick === 'function') {
          playSyntheticClick(680, 0.04, 'triangle');
        }
      });

      node.addEventListener('mouseleave', () => {
        setMilestoneHighlight(nodeNum, false);
      });
    });

    milestoneCards.forEach(card => {
      const nodeNum = card.getAttribute('data-node');
      if (!nodeNum) return;

      card.addEventListener('mouseenter', () => {
        setMilestoneHighlight(nodeNum, true);
        if (typeof playSyntheticClick === 'function') {
          playSyntheticClick(720, 0.03, 'sine');
        }
      });

      card.addEventListener('mouseleave', () => {
        setMilestoneHighlight(nodeNum, false);
      });
    });

    // Section 06 GSAP Entrance & Stats Odometers Animation
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined' && !achReducedMotion) {
      const achievementsTimeline = gsap.timeline({
        scrollTrigger: {
          trigger: "#achievementsSection",
          start: "top 80%",
          once: true
        }
      });

      achievementsTimeline
        .from('#achievementsSection .achievements-headline', {
          y: 18,
          opacity: 0,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform,opacity"
        })
        .fromTo('#achievementsSection .ridge-main-path',
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.5, ease: "power2.out" },
          "-=0.2"
        )
        .from('#achievementsSection .terrain-node', {
          scale: 0,
          opacity: 0,
          stagger: 0.08,
          duration: 0.48,
          ease: "back.out(1.5)",
          clearProps: "transform,opacity"
        }, "-=1.1")
        .from('#achievementsSection .milestone-card', {
          opacity: 0,
          y: 20,
          stagger: 0.07,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform,opacity"
        }, "-=0.9");

      // Separate scroll trigger for Certifications strip so cards reveal when in view
      const certRevealCards = document.querySelectorAll('.cert-pdf-card');
      if (certRevealCards.length) {
        gsap.from(certRevealCards, {
          opacity: 0,
          y: 20,
          stagger: 0.08,
          duration: 0.55,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".certifications-container",
            start: "top 84%",
            once: true
          }
        });
      }

      // Stats odometer count up
      ScrollTrigger.create({
        trigger: ".achievements-stats-strip",
        start: "top 86%",
        once: true,
        onEnter: () => {
          const odometers = document.querySelectorAll('.achieve-odometer');
          odometers.forEach(el => {
            const targetVal = parseInt(el.getAttribute('data-target'), 10) || 0;
            const obj = { val: 0 };
            gsap.to(obj, {
              val: targetVal,
              duration: 1.8,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = Math.round(obj.val);
              }
            });
          });
        }
      });
    }

    // ========================================================================
    // Section 06: Certifications 2x2 Showcase Staggered Entrance
    // ========================================================================
    const certificationsContainer = document.getElementById('certificationsContainer');
    const certificationsGrid = document.getElementById('certificationsGrid');

    if (certificationsContainer && certificationsGrid) {
      const certCards = Array.from(certificationsGrid.querySelectorAll('.cert-pdf-card'));
      const certsHeaderLineEl = document.getElementById('certsHeaderLine');
      const certsHeadlineEl = certificationsContainer.querySelector('.certs-headline');
      const certsSubtitleEl = certificationsContainer.querySelector('.certs-subtitle');
      const certsReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (!certsReducedMotion && typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        const rect = certificationsContainer.getBoundingClientRect();
        if (rect.top >= window.innerHeight * 0.25) {
          const finishCertsReveal = () => {
            gsap.set([certsHeadlineEl, certsSubtitleEl, ...certCards].filter(Boolean), {
              clearProps: 'transform,opacity,visibility'
            });
            if (certsHeaderLineEl) gsap.set(certsHeaderLineEl, { scaleX: 1, transformOrigin: 'left center' });
          };

          const certsTl = gsap.timeline({
            scrollTrigger: {
              trigger: certificationsContainer,
              start: 'top 86%',
              once: true
            },
            onComplete: finishCertsReveal
          });

          if (certsHeaderLineEl) {
            certsTl.fromTo(certsHeaderLineEl,
              { scaleX: 0, transformOrigin: 'left center' },
              { scaleX: 1, duration: 0.72, ease: 'power2.inOut' },
              0
            );
          }

          if (certsHeadlineEl) {
            certsTl.from(certsHeadlineEl, {
              y: 16,
              opacity: 0,
              duration: 0.48,
              ease: 'power3.out'
            }, 0.05);
          }

          if (certsSubtitleEl) {
            certsTl.from(certsSubtitleEl, {
              y: 12,
              opacity: 0,
              duration: 0.44,
              ease: 'power3.out'
            }, 0.1);
          }

          certsTl.from(certCards, {
            y: 22,
            opacity: 0,
            duration: 0.54,
            stagger: 0.08,
            ease: 'power3.out'
          }, 0.16);

          ScrollTrigger.create({
            trigger: certificationsContainer,
            start: 'top 20%',
            once: true,
            onEnter: finishCertsReveal
          });
        }
      }
    }

    // ========================================================================
    // Authentic PDF Certificate Viewer System
    // Order matches the 2x2 Certifications grid (01–04)
    // ========================================================================
    const pdfCertificates = [
      {
        id: 1,
        title: "HackerRank – Python & Problem Solving",
        issuer: "HackerRank Official Assessment",
        pdfPath: "assets/certificates/python basic hackerrank.pdf",
        fileName: "python_basic_hackerrank.pdf"
      },
      {
        id: 2,
        type: "image",
        title: "Vishlesan i-Hub IIT Patna & Masai – AI & ML",
        issuer: "Certificate Program in AI & ML (Jan 26 – Aug 26)",
        pdfPath: "assets/certificates/IIT_Patna_AI_ML_Certificate.webp",
        downloadPath: "assets/certificates/IIT_Patna_AI_ML_Certificate.png",
        fileName: "IIT_Patna_AI_ML_Certificate.png"
      },
      {
        id: 3,
        title: "NPTEL – Machine Learning (Elite Credential)",
        issuer: "IIT Kharagpur & Swayam (Ministry of Education)",
        pdfPath: "assets/certificates/NPTEL_Machine_Learning.pdf",
        fileName: "NPTEL_Machine_Learning.pdf"
      },
      {
        id: 4,
        title: "Postman – API Fundamentals Student Expert",
        issuer: "Postman Official Student Expert",
        pdfPath: "assets/certificates/Postman_Challenge.pdf",
        fileName: "Postman_Challenge.pdf"
      }
    ];

    let currentPdfIndex = 0;
    const pdfModal = document.getElementById('pdfViewerModal');
    const pdfModalBackdrop = document.getElementById('pdfModalBackdrop');
    const pdfModalCloseBtn = document.getElementById('pdfModalCloseBtn');
    const pdfViewerIframe = document.getElementById('pdfViewerIframe');
    const pdfViewerImage = document.getElementById('pdfViewerImage');
    const pdfModalTypeTag = document.getElementById('pdfModalTypeTag');
    const pdfModalDocTitle = document.getElementById('pdfModalDocTitle');
    const pdfModalPathDisplay = document.getElementById('pdfModalPathDisplay');
    const pdfOpenExternalBtn = document.getElementById('pdfOpenExternalBtn');
    const pdfDownloadDirectBtn = document.getElementById('pdfDownloadDirectBtn');
    const pdfFallbackNotice = document.getElementById('pdfFallbackNotice');
    const fallbackFilePathDisplay = document.getElementById('fallbackFilePathDisplay');
    const pdfModalTabs = document.querySelectorAll('.pdf-tab-btn');

    function loadPdf(index) {
      if (index < 0 || index >= pdfCertificates.length) return;
      currentPdfIndex = index;
      const cert = pdfCertificates[currentPdfIndex];

      if (pdfModalDocTitle) pdfModalDocTitle.textContent = cert.title;
      if (pdfModalPathDisplay) pdfModalPathDisplay.textContent = cert.pdfPath;
      if (fallbackFilePathDisplay) fallbackFilePathDisplay.textContent = cert.pdfPath;

      const downloadTarget = cert.downloadPath || cert.pdfPath;
      if (pdfOpenExternalBtn) {
        pdfOpenExternalBtn.href = downloadTarget;
      }
      if (pdfDownloadDirectBtn) {
        pdfDownloadDirectBtn.href = downloadTarget;
        pdfDownloadDirectBtn.setAttribute('download', cert.fileName);
      }
      if (pdfModalTypeTag) {
        pdfModalTypeTag.textContent = cert.type === 'image' ? 'CERT' : 'PDF';
      }

      // Update tabs state
      pdfModalTabs.forEach((btn, idx) => {
        btn.classList.toggle('active', idx === currentPdfIndex);
      });

      // Switch between image preview and embedded PDF frame
      if (cert.type === 'image') {
        if (pdfViewerIframe) {
          pdfViewerIframe.style.display = 'none';
          pdfViewerIframe.src = 'about:blank';
        }
        if (pdfViewerImage) {
          pdfViewerImage.src = cert.pdfPath;
          pdfViewerImage.alt = cert.title;
          pdfViewerImage.style.display = 'block';
        }
      } else {
        if (pdfViewerImage) {
          pdfViewerImage.style.display = 'none';
          pdfViewerImage.removeAttribute('src');
        }
        if (pdfViewerIframe) {
          pdfViewerIframe.style.display = 'block';
          pdfViewerIframe.src = cert.pdfPath + '#toolbar=1&navpanes=0';
        }
      }
      if (pdfFallbackNotice) {
        pdfFallbackNotice.style.display = 'none';
      }
    }

    function openPdfModal(index) {
      if (!pdfModal) return;
      lastModalTrigger = document.activeElement;
      loadPdf(index);

      pdfModal.classList.add('active');
      pdfModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';

      if (typeof playSyntheticClick === 'function') {
        playSyntheticClick(880, 0.05, 'triangle');
      }

      if (pdfModalCloseBtn) {
        pdfModalCloseBtn.focus();
      }
    }

    function closePdfModal() {
      if (!pdfModal || !pdfModal.classList.contains('active')) return;
      pdfModal.classList.remove('active');
      pdfModal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';

      if (pdfViewerIframe) {
        pdfViewerIframe.src = 'about:blank';
      }
      if (pdfViewerImage) {
        pdfViewerImage.removeAttribute('src');
        pdfViewerImage.style.display = 'none';
      }

      restoreTriggerFocus();

      if (typeof playSyntheticClick === 'function') {
        playSyntheticClick(440, 0.04, 'sine');
      }
    }

    function nextPdf() {
      const nextIndex = (currentPdfIndex + 1) % pdfCertificates.length;
      loadPdf(nextIndex);
      if (typeof playSyntheticClick === 'function') {
        playSyntheticClick(760, 0.03, 'sine');
      }
    }

    function prevPdf() {
      const prevIndex = (currentPdfIndex - 1 + pdfCertificates.length) % pdfCertificates.length;
      loadPdf(prevIndex);
      if (typeof playSyntheticClick === 'function') {
        playSyntheticClick(680, 0.03, 'sine');
      }
    }

    // Attach click events to Certificate PDF Cards
    const certPdfCards = document.querySelectorAll('.cert-pdf-card');
    certPdfCards.forEach((card, idx) => {
      card.addEventListener('click', (e) => {
        // Do not trigger modal if user clicked directly on the download link
        if (e.target.closest('.cert-btn-dl')) return;
        openPdfModal(idx);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openPdfModal(idx);
        }
      });

      card.addEventListener('mouseenter', () => {
        if (typeof playSyntheticClick === 'function') {
          playSyntheticClick(640, 0.03, 'sine');
        }
      });
    });

    // Subtle GPU-composited 3D Perspective Tilt & Glass Glare for Certifications
    const certTiltEnabled =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (certTiltEnabled && certPdfCards.length) {
      const MAX_TILT_X = 5.2;
      const MAX_TILT_Y = 6.0;
      const LIFT_Y = -5;

      certPdfCards.forEach((card) => {
        let rafId = null;
        let curRx = 0;
        let curRy = 0;
        let curTy = 0;
        let targetRx = 0;
        let targetRy = 0;
        let targetTy = 0;
        let active = false;

        const renderTilt = () => {
          curRx += (targetRx - curRx) * 0.16;
          curRy += (targetRy - curRy) * 0.16;
          curTy += (targetTy - curTy) * 0.16;

          card.style.setProperty('--cert-rx', `${curRx.toFixed(3)}deg`);
          card.style.setProperty('--cert-ry', `${curRy.toFixed(3)}deg`);
          card.style.setProperty('--cert-ty', `${curTy.toFixed(3)}px`);

          const stillMoving =
            Math.abs(targetRx - curRx) > 0.02 ||
            Math.abs(targetRy - curRy) > 0.02 ||
            Math.abs(targetTy - curTy) > 0.05;

          if (active || stillMoving) {
            rafId = requestAnimationFrame(renderTilt);
          } else {
            card.style.removeProperty('--cert-rx');
            card.style.removeProperty('--cert-ry');
            card.style.removeProperty('--cert-ty');
            card.classList.remove('is-tilting');
            rafId = null;
          }
        };

        const kickLoop = () => {
          if (!rafId) rafId = requestAnimationFrame(renderTilt);
        };

        card.addEventListener('pointerenter', () => {
          active = true;
          card.classList.add('is-tilting');
          targetTy = LIFT_Y;
          kickLoop();
        });

        card.addEventListener('pointermove', (e) => {
          const rect = card.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          targetRy = (px - 0.5) * 2 * MAX_TILT_Y;
          targetRx = (0.5 - py) * 2 * MAX_TILT_X;
          targetTy = LIFT_Y;
          card.style.setProperty('--cert-gx', `${(px * 100).toFixed(1)}%`);
          card.style.setProperty('--cert-gy', `${(py * 100).toFixed(1)}%`);
          kickLoop();
        });

        card.addEventListener('pointerleave', () => {
          active = false;
          targetRx = 0;
          targetRy = 0;
          targetTy = 0;
          kickLoop();
        });
      });
    }

    // Tab switcher in PDF Modal
    pdfModalTabs.forEach(btn => {
      btn.addEventListener('click', () => {
        const switchIdx = parseInt(btn.getAttribute('data-switch-cert'), 10) - 1;
        if (!isNaN(switchIdx)) {
          loadPdf(switchIdx);
          if (typeof playSyntheticClick === 'function') {
            playSyntheticClick(720, 0.03, 'sine');
          }
        }
      });
    });

    // Close button & backdrop handlers
    if (pdfModalCloseBtn) pdfModalCloseBtn.addEventListener('click', closePdfModal);
    if (pdfModalBackdrop) pdfModalBackdrop.addEventListener('click', closePdfModal);

    // Keyboard Shortcuts (ESC, ArrowLeft, ArrowRight, Tab focus trap)
    window.addEventListener('keydown', (e) => {
      if (!pdfModal || !pdfModal.classList.contains('active')) return;

      if (e.key === 'Escape') {
        closePdfModal();
      } else if (e.key === 'ArrowRight') {
        nextPdf();
      } else if (e.key === 'ArrowLeft') {
        prevPdf();
      } else {
        trapFocusInModal(e, pdfModal);
      }
    });

    // Section 07: Contact Form & Globe Reveal Interactions
    const contactReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const contactHeaderLine = document.getElementById('contactHeaderLine');
    if (contactHeaderLine) {
      if (contactReducedMotion) {
        contactHeaderLine.style.width = "100%";
      } else {
        ScrollTrigger.create({
          trigger: "#contactSection",
          start: "top 84%",
          once: true,
          onEnter: () => {
            contactHeaderLine.style.width = "100%";
          }
        });
      }
    }

    if (!contactReducedMotion) {
      const contactTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#contactSection",
          start: "top 80%",
          once: true
        }
      });

      const contactIntroEls = document.querySelectorAll('#contactSection .contact-hero-headline, #contactSection .contact-hero-sub');
      const contactChannels = document.querySelectorAll('#contactSection .channel-card');
      const contactFormCard = document.getElementById('contactFormCard');
      const contactRightCol = document.querySelector('#contactSection .contact-right-col');

      if (contactIntroEls.length) {
        contactTl.from(contactIntroEls, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        });
      }
      if (contactChannels.length) {
        contactTl.from(contactChannels, {
          y: 14,
          opacity: 0,
          duration: 0.48,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }, '-=0.25');
      }
      if (contactFormCard) {
        contactTl.from(contactFormCard, {
          y: 18,
          opacity: 0,
          duration: 0.55,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }, '-=0.28');
      }
      if (contactRightCol) {
        contactTl.from(contactRightCol, {
          y: 20,
          opacity: 0,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform,opacity'
        }, '-=0.5');
      }
    }

    // Refresh ScrollTrigger & Lenis measurements once layout, fonts, and images finish loading
    window.addEventListener('load', () => {
      if (lenis && typeof lenis.resize === 'function') lenis.resize();
      if (typeof ScrollTrigger !== 'undefined') ScrollTrigger.refresh();
    }, { once: true });
    window.addEventListener('resize', () => {
      if (lenis && typeof lenis.resize === 'function') lenis.resize();
    }, { passive: true });


    // Interactive Channel Cards Audio Feedback
    const channelCards = document.querySelectorAll('.channel-card');
    channelCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        if (typeof playSyntheticClick === 'function') {
          playSyntheticClick(680, 0.03, 'sine');
        }
      });
    });

    // Contact Form Interactive Submission (Web3Forms / Formspree / custom JSON endpoint with clean mailto fallback)
    const portfolioContactForm = document.getElementById('portfolioContactForm');
    const contactSubmitBtn = document.getElementById('contactSubmitBtn');
    const formFeedbackNotice = document.getElementById('formFeedbackNotice');
    let feedbackClearTimeout = null;

    if (portfolioContactForm && contactSubmitBtn) {
      const recipientEmail = (
        portfolioContactForm.dataset.recipientEmail ||
        'sneha.amballa0804@gmail.com'
      ).trim();

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const formFields = [
        {
          input: document.getElementById('contactName'),
          error: document.getElementById('contactNameError'),
          validate: (v) => v.length >= 2 ? '' : 'Enter at least 2 characters.'
        },
        {
          input: document.getElementById('contactEmail'),
          error: document.getElementById('contactEmailError'),
          validate: (v) => emailRegex.test(v) ? '' : 'Enter a valid email address.'
        },
        {
          input: document.getElementById('contactSubject'),
          error: document.getElementById('contactSubjectError'),
          validate: (v) => v.length >= 2 ? '' : 'Enter a subject (at least 2 characters).'
        },
        {
          input: document.getElementById('contactMessage'),
          error: document.getElementById('contactMessageError'),
          validate: (v) => v.length >= 5 ? '' : 'Enter a short message (at least 5 characters).'
        }
      ];

      function validateField(field) {
        if (!field.input) return true;
        const msg = field.validate(field.input.value.trim());
        if (msg) {
          field.input.setAttribute('aria-invalid', 'true');
          if (field.error) field.error.textContent = msg;
          return false;
        }
        field.input.removeAttribute('aria-invalid');
        if (field.error) field.error.textContent = '';
        return true;
      }

      formFields.forEach((field) => {
        if (!field.input) return;
        field.input.addEventListener('blur', () => validateField(field));
        field.input.addEventListener('input', () => {
          if (field.input.getAttribute('aria-invalid') === 'true') {
            validateField(field);
          }
        });
      });

      function buildMailtoLink(nameVal, emailVal, subjectVal, messageVal) {
        const mailtoParams = new URLSearchParams({
          subject: `Portfolio Message from ${nameVal}: ${subjectVal}`,
          body: `From: ${nameVal} <${emailVal}>\n\n${messageVal}`
        });
        const fallbackLink = document.createElement('a');
        fallbackLink.href = `mailto:${recipientEmail}?${mailtoParams.toString()}`;
        fallbackLink.textContent = 'OPEN YOUR EMAIL APP TO SEND THIS MESSAGE';
        fallbackLink.className = 'form-email-fallback';
        return fallbackLink;
      }

      portfolioContactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('contactName');
        const emailInput = document.getElementById('contactEmail');
        const subjectInput = document.getElementById('contactSubject');
        const messageInput = document.getElementById('contactMessage');
        const hiddenFormSubject = document.getElementById('hiddenFormSubject');
        const accessKeyInput = document.getElementById('web3formsAccessKey');
        const botcheckInput = portfolioContactForm.querySelector('input[name="botcheck"]');

        const nameVal = nameInput ? nameInput.value.trim() : '';
        const emailVal = emailInput ? emailInput.value.trim() : '';
        const subjectVal = subjectInput ? subjectInput.value.trim() : '';
        const messageVal = messageInput ? messageInput.value.trim() : '';

        function showFeedback(msg, type) {
          if (feedbackClearTimeout) {
            clearTimeout(feedbackClearTimeout);
            feedbackClearTimeout = null;
          }
          if (formFeedbackNotice) {
            formFeedbackNotice.textContent = msg;
            formFeedbackNotice.className = type ? `form-feedback-notice ${type}` : 'form-feedback-notice';
          }
          if (type === 'error' && typeof playSyntheticClick === 'function') {
            playSyntheticClick(280, 0.08, 'sawtooth');
          }
        }

        // Inline + accessible validation across all fields
        let firstInvalid = null;
        formFields.forEach((field) => {
          const ok = validateField(field);
          if (!ok && !firstInvalid) firstInvalid = field.input;
        });
        if (firstInvalid) {
          showFeedback('PLEASE FIX THE HIGHLIGHTED FIELDS ABOVE.', 'error');
          firstInvalid.focus();
          return;
        }

        // Honeypot check (bot silently succeeds without network request)
        if (botcheckInput && botcheckInput.checked) {
          portfolioContactForm.reset();
          showFeedback('✓ MESSAGE SENT // SNEHA WILL RESPOND SHORTLY', 'success');
          return;
        }

        const actionUrl = (portfolioContactForm.getAttribute('action') || '').trim();
        const isWeb3Forms = actionUrl.includes('api.web3forms.com');
        const isFormspree = actionUrl.includes('formspree.io');
        const isFormSubmit = actionUrl.includes('formsubmit.co');
        const accessKey = (
          accessKeyInput ? accessKeyInput.value : ''
        ).trim();

        // Require a configured Web3Forms access key before calling the API
        if (!actionUrl || (isWeb3Forms && !accessKey)) {
          showFeedback('CONTACT FORM SETUP PENDING: ADD YOUR WEB3FORMS ACCESS KEY // ', 'error');
          if (formFeedbackNotice) {
            formFeedbackNotice.append(buildMailtoLink(nameVal, emailVal, subjectVal, messageVal));
          }
          return;
        }

        // Submitting state
        contactSubmitBtn.disabled = true;
        contactSubmitBtn.style.opacity = '0.75';
        const originalBtnHtml = contactSubmitBtn.innerHTML;
        contactSubmitBtn.innerHTML = '<span>Transmitting Message...</span>';
        showFeedback('TRANSMITTING TO SNEHA...', '');
        if (typeof playSyntheticClick === 'function') {
          playSyntheticClick(600, 0.05, 'sine');
        }

        const fullSubject = `New Portfolio Message from ${nameVal}: ${subjectVal}`;
        if (hiddenFormSubject) hiddenFormSubject.value = fullSubject;

        let submissionHref = actionUrl;
        let payload;

        if (isWeb3Forms) {
          payload = {
            access_key: accessKey,
            name: nameVal,
            email: emailVal,
            replyto: emailVal,
            from_name: 'Sneha Amballa Portfolio',
            subject: fullSubject,
            inquiry_subject: subjectVal,
            message: messageVal,
            botcheck: false
          };
        } else if (isFormSubmit) {
          const parsed = new URL(actionUrl);
          parsed.pathname = parsed.pathname.startsWith('/ajax/') ? parsed.pathname : `/ajax${parsed.pathname}`;
          submissionHref = parsed.href;
          payload = {
            name: nameVal,
            email: emailVal,
            _replyto: emailVal,
            _subject: fullSubject,
            subject: `[Portfolio Inquiry] ${subjectVal}`,
            message: messageVal,
            _template: 'table',
            _captcha: 'false'
          };
        } else {
          // Formspree or any custom JSON endpoint
          payload = {
            name: nameVal,
            email: emailVal,
            _replyto: emailVal,
            _subject: fullSubject,
            subject: subjectVal,
            message: messageVal
          };
        }

        const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
        const timeoutId = controller ? setTimeout(() => controller.abort(), 12000) : null;

        try {
          const response = await fetch(submissionHref, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Accept': 'application/json'
            },
            body: JSON.stringify(payload),
            signal: controller ? controller.signal : undefined
          });

          let data = null;
          try {
            data = await response.json();
          } catch {
            throw new Error(`Email service returned an unreadable response (HTTP ${response.status}).`);
          }

          const delivered = isFormspree
            ? Boolean(data && (data.ok === true || response.ok))
            : Boolean(data && (data.success === true || data.success === 'true'));

          if (!response.ok || !delivered) {
            const serviceMessage = data && typeof data.message === 'string'
              ? data.message
              : (data && typeof data.error === 'string'
                ? data.error
                : `Email service rejected the message (HTTP ${response.status}).`);
            throw new Error(serviceMessage);
          }

          portfolioContactForm.reset();
          showFeedback('✓ MESSAGE SENT // SNEHA WILL RESPOND SHORTLY', 'success');
          if (typeof playSyntheticClick === 'function') {
            playSyntheticClick(880, 0.12, 'triangle');
            setTimeout(() => playSyntheticClick(1100, 0.15, 'sine'), 100);
          }
          feedbackClearTimeout = setTimeout(() => {
            if (formFeedbackNotice) {
              formFeedbackNotice.textContent = '';
              formFeedbackNotice.className = 'form-feedback-notice';
            }
            feedbackClearTimeout = null;
          }, 7000);
        } catch (err) {
          console.error('Email transmission failed:', err);
          const reason = err && err.name === 'AbortError'
            ? 'EMAIL SERVICE TIMED OUT // '
            : 'EMAIL SERVICE UNAVAILABLE // ';
          showFeedback(reason, 'error');
          if (formFeedbackNotice) {
            formFeedbackNotice.append(buildMailtoLink(nameVal, emailVal, subjectVal, messageVal));
          }
        } finally {
          if (timeoutId) clearTimeout(timeoutId);
          contactSubmitBtn.disabled = false;
          contactSubmitBtn.style.opacity = '1';
          contactSubmitBtn.innerHTML = originalBtnHtml;
        }
      });
    }

    // One-click Copy Email micro-interaction
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    const copyEmailLabel = document.getElementById('copyEmailLabel');
    if (copyEmailBtn) {
      let copyResetTimer = null;
      copyEmailBtn.addEventListener('click', async () => {
        const email = copyEmailBtn.getAttribute('data-email') || '';
        if (!email) return;
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(email);
          } else {
            const ta = document.createElement('textarea');
            ta.value = email;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          copyEmailBtn.classList.add('copied');
          if (copyEmailLabel) copyEmailLabel.textContent = 'Copied!';
          if (typeof playSyntheticClick === 'function') playSyntheticClick(860, 0.04, 'triangle');
          clearTimeout(copyResetTimer);
          copyResetTimer = setTimeout(() => {
            copyEmailBtn.classList.remove('copied');
            if (copyEmailLabel) copyEmailLabel.textContent = 'Copy';
          }, 2200);
        } catch {
          if (copyEmailLabel) copyEmailLabel.textContent = 'Use mail';
        }
      });
    }

    // Unified V3 delegated spotlight hover tracking (single listener, GPU CSS vars only)
    const v3ReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!v3ReducedMotion && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let spotlightRaf = null;
      let lastSpotlightTarget = null;
      let lastPointerEv = null;
      document.addEventListener('pointermove', (e) => {
        const card = e.target.closest('.cap-card, .tb-cat-card, .milestone-card, .cert-pdf-card, .exp-card');
        if (!card) return;
        lastSpotlightTarget = card;
        lastPointerEv = e;
        if (spotlightRaf) return;
        spotlightRaf = requestAnimationFrame(() => {
          spotlightRaf = null;
          if (!lastSpotlightTarget || !lastPointerEv) return;
          const rect = lastSpotlightTarget.getBoundingClientRect();
          lastSpotlightTarget.style.setProperty('--mx', `${lastPointerEv.clientX - rect.left}px`);
          lastSpotlightTarget.style.setProperty('--my', `${lastPointerEv.clientY - rect.top}px`);
        });
      }, { passive: true });
    }

    // Unified V3 section hairline reveal observer (works with or without GSAP CDN)
    const revealSections = document.querySelectorAll(
      '#workSection, #experienceSection, #capabilitiesSection, #toolboxSection, #achievementsSection, #certificationsContainer, #contactSection'
    );
    if (revealSections.length) {
      if (v3ReducedMotion || typeof IntersectionObserver === 'undefined') {
        revealSections.forEach((s) => s.classList.add('is-in-view'));
      } else {
        const sectionIO = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in-view');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.12 });
        revealSections.forEach((s) => sectionIO.observe(s));
      }
    }

    // V7 Seamless Cinematic Projects -> Experience ScrollTrigger Handoff (scrubbed, zero pinning)
    if (!v3ReducedMotion && gsapAvailable && typeof window.ScrollTrigger !== 'undefined') {
      const workGridWrap = document.querySelector('#workSection .project-grid-wrap');
      const expSecEl = document.getElementById('experienceSection');
      const expCardEl = document.getElementById('expCardJmi');
      const expPreviewEl = expSecEl ? expSecEl.querySelector('.exp-preview') : null;

      if (expSecEl && workGridWrap) {
        gsap.fromTo(workGridWrap,
          { scale: 1, y: 0, opacity: 1 },
          {
            scale: 0.978,
            y: -18,
            opacity: 0.82,
            ease: 'none',
            scrollTrigger: {
              trigger: expSecEl,
              start: 'top 96%',
              end: 'top 28%',
              scrub: 0.7
            }
          }
        );
      }

      if (expSecEl && expCardEl) {
        gsap.fromTo(expCardEl,
          { y: 34, scale: 0.972, opacity: 0.76 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: expSecEl,
              start: 'top 92%',
              end: 'top 28%',
              scrub: 0.7
            }
          }
        );
      }

      if (expSecEl && expPreviewEl) {
        gsap.fromTo(expPreviewEl,
          { yPercent: 6 },
          {
            yPercent: -3,
            ease: 'none',
            scrollTrigger: {
              trigger: expSecEl,
              start: 'top 90%',
              end: 'bottom 25%',
              scrub: 0.65
            }
          }
        );
      }

      // V8.1 Seamless Orbit Transition: "What I Build." wireframe -> big centered "Technical Stack & Tooling" orbit
      const capCanvasEl = document.getElementById('capWebglCanvas');
      const tbSecEl = document.getElementById('toolboxSection');
      const tbOrbitCardEl = document.getElementById('tbOrbitCard');

      if (capCanvasEl && tbSecEl) {
        gsap.fromTo(capCanvasEl,
          { y: 0, scale: 1, opacity: 0.9 },
          {
            y: 120,
            scale: 0.76,
            opacity: 0.14,
            ease: 'none',
            scrollTrigger: {
              trigger: tbSecEl,
              start: 'top 98%',
              end: 'top 25%',
              scrub: 0.7
            }
          }
        );
      }

      if (tbSecEl && tbOrbitCardEl) {
        gsap.fromTo(tbOrbitCardEl,
          { y: -42, scale: 0.88, rotateX: 8, transformPerspective: 1200, opacity: 0.45 },
          {
            y: 0,
            scale: 1,
            rotateX: 0,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: tbSecEl,
              start: 'top 95%',
              end: 'top 22%',
              scrub: 0.7
            }
          }
        );
      }

      // V12 Unified Site-Wide Cinematic Section Transitions (continuous scrub, zero pinning)
      // Covers every remaining section seam without altering HTML structure or fighting card hovers
      const v12Transitions = [
        {
          el: '#experienceSection .exp-content-wrap',
          trigger: '#experienceSection',
          from: { y: 24, scale: 0.982, rotateX: 2.5, transformPerspective: 1200, opacity: 0.84 },
          to: { y: 0, scale: 1, rotateX: 0, opacity: 1 },
          start: 'top 96%',
          end: 'top 30%'
        },
        {
          el: '#capabilitiesSection .cap-content-wrap',
          trigger: '#capabilitiesSection',
          from: { y: 28, scale: 0.974, rotateX: 3.5, transformPerspective: 1200, opacity: 0.8 },
          to: { y: 0, scale: 1, rotateX: 0, opacity: 1 },
          start: 'top 96%',
          end: 'top 28%'
        },
        {
          el: '#achievementsSection .mountain-stage-container',
          trigger: '#achievementsSection',
          from: { y: 28, scale: 0.978, rotateX: 3, transformPerspective: 1200, opacity: 0.78 },
          to: { y: 0, scale: 1, rotateX: 0, opacity: 1 },
          start: 'top 96%',
          end: 'top 28%'
        },
        {
          el: '#certificationsContainer',
          trigger: '#certificationsContainer',
          from: { y: 26, scale: 0.982, rotateX: 2.5, transformPerspective: 1200, opacity: 0.82 },
          to: { y: 0, scale: 1, rotateX: 0, opacity: 1 },
          start: 'top 96%',
          end: 'top 32%'
        },
        {
          el: '#contactSection .contact-stage-grid',
          trigger: '#contactSection',
          from: { y: 30, scale: 0.976, rotateX: 2.5, transformPerspective: 1200, opacity: 0.8 },
          to: { y: 0, scale: 1, rotateX: 0, opacity: 1 },
          start: 'top 96%',
          end: 'top 30%'
        }
      ];

      v12Transitions.forEach((cfg) => {
        const target = document.querySelector(cfg.el);
        const trig = document.querySelector(cfg.trigger);
        if (!target || !trig) return;
        gsap.fromTo(target, cfg.from, {
          ...cfg.to,
          ease: 'none',
          scrollTrigger: {
            trigger: trig,
            start: cfg.start,
            end: cfg.end,
            scrub: 0.65,
            invalidateOnRefresh: true
          }
        });
      });

      // Gentle reciprocal exit depth for Toolbox sphere entering Achievements
      const achSecEl = document.getElementById('achievementsSection');
      if (tbOrbitCardEl && achSecEl) {
        gsap.fromTo(tbOrbitCardEl,
          { y: 0, scale: 1 },
          {
            y: -26,
            scale: 0.96,
            immediateRender: false,
            ease: 'none',
            scrollTrigger: {
              trigger: achSecEl,
              start: 'top 98%',
              end: 'top 32%',
              scrub: 0.65
            }
          }
        );
      }

      // Gentle depth parallax on the Contact Globe while scrolling into footer
      const contactGlobeWrap = document.getElementById('contactGlobeWrapper');
      const contactSecEl = document.getElementById('contactSection');
      if (contactGlobeWrap && contactSecEl) {
        gsap.fromTo(contactGlobeWrap,
          { y: 24, scale: 0.94 },
          {
            y: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: contactSecEl,
              start: 'top 94%',
              end: 'top 30%',
              scrub: 0.7
            }
          }
        );
      }
    }

    const backToTopBtn = document.getElementById('backToTopBtn');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        if (lenis) {
          lenis.scrollTo(0, { duration: 1.3 });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        if (typeof playSyntheticClick === 'function') {
          playSyntheticClick(720, 0.07, 'triangle');
        }
      });
    }
  }
});


