/* ============================================================
   AI Superpowers — Presentation Engine
   ============================================================ */

(() => {
  'use strict';

  // --- State ---
  let current = 0;
  let transitioning = false;
  let notesVisible = false;
  const scenes = [];
  const TRANSITION_MS = 850;
  const SCENE_NOTES = [
    {
      title: 'Scene 1 — Hook',
      body: '<ul><li>Open with wonder.</li><li>Pause after “superpowers”.</li><li>Set up the whole story in one question.</li></ul>'
    },
    {
      title: 'Scene 2 — The Old World',
      body: '<ul><li>Describe manual work as fragmented and repetitive.</li><li>Keep it human, not technical.</li><li>Let the audience recognise themselves here.</li></ul>'
    },
    {
      title: 'Scene 3 — Individual Transformation',
      body: '<ul><li>This is the wow moment.</li><li>Stress leverage, not replacement.</li><li>“Judgment, creativity, strategy” is the key line.</li></ul>'
    },
    {
      title: 'Scene 4 — Org Transformation',
      body: '<ul><li>Zoom from one person to the whole system.</li><li>Say this is a work shift, not a tool shift.</li><li>Build momentum here.</li></ul>'
    },
    {
      title: 'Scene 5 — Shadow Side',
      body: '<ul><li>Slow down your delivery.</li><li>Introduce tension without sounding alarmist.</li><li>Land the phrase “new attack surface”.</li></ul>'
    },
    {
      title: 'Scene 6 — Attackers Have AI Too',
      body: '<ul><li>Make the threats feel intelligent and adaptive.</li><li>Give 2–3 crisp examples.</li><li>Transition naturally to why protection matters.</li></ul>'
    },
    {
      title: 'Scene 7 — Microsoft E7',
      body: '<ul><li>Position E7 as the confidence layer.</li><li>Don’t product-dump.</li><li>Use Protect / Detect / Respond / Govern as the story spine.</li></ul>'
    },
    {
      title: 'Scene 8 — Future State',
      body: '<ul><li>End optimistic and calm.</li><li>Pause after “Move fast. Stay trusted.”</li><li>Finish with confidence, not hype.</li></ul>'
    }
  ];

  // --- Boot ---
  document.addEventListener('DOMContentLoaded', () => {
    initScenes();
    initProgress();
    initAmbient();
    initNotes();
    activateScene(0, true);
    bindKeys();
    bindTouch();
    bindClick();
  });

  // --- Scene Management ---
  function initScenes() {
    document.querySelectorAll('.scene').forEach(el => scenes.push(el));
  }

  function activateScene(index, instant) {
    if (index < 0 || index >= scenes.length) return;
    if (!instant && transitioning) return;
    if (index === current && !instant) return;
    transitioning = true;

    const prev = scenes[current];
    const next = scenes[index];

    // Mark previous as exiting (shrink + fade)
    if (!instant && prev !== next) {
      prev.classList.add('exiting');
      prev.classList.remove('active');
    } else {
      scenes.forEach(s => {
        s.classList.remove('active', 'exiting');
      });
    }

    // Reset animations in target
    resetAnimations(next);

    // Small delay to let exit begin, then enter
    const enterDelay = instant ? 0 : 60;
    setTimeout(() => {
      next.classList.remove('exiting');
      next.classList.add('active');
      current = index;
      updateProgress();
      updateCounter();
      updateAmbientTheme(index);
      updateNotes(index);

      // Trigger staged entrance
      requestAnimationFrame(() => {
        setTimeout(() => triggerAnimations(next), instant ? 50 : 120);
      });
    }, enterDelay);

    // Clean up exiting state
    setTimeout(() => {
      scenes.forEach(s => { if (s !== next) s.classList.remove('exiting'); });
    }, TRANSITION_MS);

    setTimeout(() => { transitioning = false; }, TRANSITION_MS);
  }

  function resetAnimations(scene) {
    scene.querySelectorAll('.fade-up, .scale-in').forEach(el => {
      el.classList.remove('show');
    });
    if (scene.classList.contains('scene-old')) {
      scene.querySelectorAll('.grid-icon').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(16px)';
      });
    }
    if (scene.classList.contains('scene-individual')) {
      const badge = scene.querySelector('.mult-badge');
      const label = scene.querySelector('.mult-label');
      if (badge) { badge.style.opacity = '0'; badge.style.transform = 'scale(0.5)'; }
      if (label) { label.style.opacity = '0'; label.style.transform = 'translateX(20px)'; }
    }
    if (scene.classList.contains('scene-org')) {
      scene.querySelectorAll('.node').forEach(n => {
        n.style.opacity = '0';
        n.style.transform = n.classList.contains('center-node')
          ? 'translate(-50%, -50%) scale(0)'
          : 'scale(0)';
      });
      scene.querySelectorAll('.connection').forEach(c => {
        c.style.opacity = '0';
      });
    }
    if (scene.classList.contains('scene-attackers')) {
      scene.querySelectorAll('.threat-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(24px)';
      });
    }
    if (scene.classList.contains('scene-e7')) {
      scene.querySelectorAll('.pillar').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(14px)';
      });
    }
    if (scene.classList.contains('scene-future')) {
      const cta = scene.querySelector('.cta-bar');
      if (cta) { cta.style.opacity = '0'; cta.style.transform = 'translateY(20px)'; }
    }
  }

  function triggerAnimations(scene) {
    let delay = 0;
    scene.querySelectorAll('.fade-up, .scale-in').forEach(el => {
      setTimeout(() => el.classList.add('show'), delay);
      delay += 180;
    });

    if (scene.classList.contains('scene-old')) {
      scene.querySelectorAll('.grid-icon').forEach((el, i) => {
        setTimeout(() => {
          el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, 500 + i * 100);
      });
    }

    if (scene.classList.contains('scene-individual')) {
      const badge = scene.querySelector('.mult-badge');
      const label = scene.querySelector('.mult-label');
      setTimeout(() => {
        if (badge) {
          badge.style.transition = 'opacity 0.7s ease, transform 0.7s cubic-bezier(0.34,1.56,0.64,1)';
          badge.style.opacity = '1';
          badge.style.transform = 'scale(1)';
        }
      }, 550);
      setTimeout(() => {
        if (label) {
          label.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
          label.style.opacity = '1';
          label.style.transform = 'translateX(0)';
        }
      }, 850);
    }

    if (scene.classList.contains('scene-org')) {
      animateOrgNetwork(scene);
    }

    if (scene.classList.contains('scene-attackers')) {
      scene.querySelectorAll('.threat-card').forEach((el, i) => {
        setTimeout(() => {
          el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, 350 + i * 160);
      });
    }

    if (scene.classList.contains('scene-e7')) {
      scene.querySelectorAll('.pillar').forEach((el, i) => {
        setTimeout(() => {
          el.style.transition = 'opacity 0.45s ease, transform 0.45s ease';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, 900 + i * 130);
      });
    }

    if (scene.classList.contains('scene-future')) {
      const cta = scene.querySelector('.cta-bar');
      setTimeout(() => {
        if (cta) {
          cta.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
          cta.style.opacity = '1';
          cta.style.transform = 'translateY(0)';
        }
      }, 1000);
    }
  }

  function animateOrgNetwork(scene) {
    const nodes = scene.querySelectorAll('.node');
    const connections = scene.querySelectorAll('.connection');
    const center = scene.querySelector('.center-node');
    setTimeout(() => {
      if (center) {
        center.style.transition = 'opacity 0.5s ease, transform 0.5s cubic-bezier(0.34,1.56,0.64,1)';
        center.style.opacity = '1';
        center.style.transform = 'translate(-50%, -50%) scale(1)';
      }
    }, 250);
    nodes.forEach((n, i) => {
      if (n.classList.contains('center-node')) return;
      setTimeout(() => {
        n.style.transition = 'opacity 0.4s ease, transform 0.4s cubic-bezier(0.34,1.56,0.64,1)';
        n.style.opacity = '1';
        n.style.transform = 'scale(1)';
      }, 550 + i * 90);
    });
    connections.forEach((c, i) => {
      setTimeout(() => {
        c.style.transition = 'opacity 0.6s ease';
        c.style.opacity = '0.45';
      }, 900 + i * 70);
    });
  }

  // --- Progress Bar ---
  function initProgress() {
    const bar = document.getElementById('progress');
    if (bar) bar.style.width = '0%';
  }

  function updateProgress() {
    const bar = document.getElementById('progress');
    if (!bar) return;
    const pct = ((current + 1) / scenes.length) * 100;
    bar.style.width = pct + '%';
  }

  function updateCounter() {
    const el = document.getElementById('counter');
    if (!el) return;
    el.textContent = `${current + 1} / ${scenes.length}`;
  }

  // --- Presenter Notes ---
  function initNotes() {
    updateNotes(0);
  }

  function updateNotes(index) {
    const title = document.getElementById('notes-title');
    const body = document.getElementById('notes-body');
    const note = SCENE_NOTES[index];
    if (!title || !body || !note) return;
    title.textContent = note.title;
    body.innerHTML = note.body;
  }

  function toggleNotes() {
    const panel = document.getElementById('notes-panel');
    if (!panel) return;
    notesVisible = !notesVisible;
    panel.classList.toggle('show', notesVisible);
    panel.setAttribute('aria-hidden', String(!notesVisible));
  }

  // --- Keyboard Navigation ---
  function bindKeys() {
    document.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        activateScene(current + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp' || e.key === 'Backspace') {
        e.preventDefault();
        activateScene(current - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        activateScene(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        activateScene(scenes.length - 1);
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      } else if (e.key === 'n' || e.key === 'N') {
        e.preventDefault();
        toggleNotes();
      } else if (e.key === 'Escape') {
        if (document.fullscreenElement) document.exitFullscreen();
      }
    });
  }

  // --- Click to advance ---
  function bindClick() {
    document.addEventListener('click', e => {
      if (e.target.closest('a, button')) return;
      activateScene(current + 1);
    });
  }

  // --- Touch / Swipe ---
  function bindTouch() {
    let startX = 0;
    let startY = 0;
    document.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });
    document.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
        if (dx < 0) activateScene(current + 1);
        else activateScene(current - 1);
      }
    }, { passive: true });
  }

  // --- Fullscreen ---
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen();
    }
  }

  // --- Ambient Particle Canvas ---
  let ambientHue = 270; // purple default

  function updateAmbientTheme(sceneIndex) {
    // Shift particle color based on scene mood
    const hues = [270, 240, 280, 210, 0, 0, 145, 270];
    ambientHue = hues[sceneIndex] || 270;
  }

  function initAmbient() {
    const canvas = document.getElementById('ambient');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let W, H;
    const particles = [];
    const PARTICLE_COUNT = 50;

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * W;
        this.y = Math.random() * H;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.r = Math.random() * 1.2 + 0.4;
        this.alpha = Math.random() * 0.3 + 0.08;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > W) this.vx *= -1;
        if (this.y < 0 || this.y > H) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${ambientHue}, 70%, 60%, ${this.alpha})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

    function drawConnections() {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `hsla(${ambientHue}, 50%, 60%, ${0.06 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
    }

    function loop() {
      ctx.clearRect(0, 0, W, H);
      particles.forEach(p => { p.update(); p.draw(); });
      drawConnections();
      requestAnimationFrame(loop);
    }
    loop();
  }

})();
