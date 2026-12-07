/* ============================================
   GRACE MIDEX (G MIDEX) — Studio Script
   ============================================ */

(() => {
  const WHATSAPP_NUMBER = '447533979613';
  const EMAIL_ADDRESS = 'graceadex68@gmail.com';
  const CONSULTATION_FEE = 5;
  const STORAGE_KEY = 'gm_selected_services_v1';

  // ---- 1. Preloader Sequence ----
  const preloader = document.getElementById('preloader');
  const preloaderBar = document.getElementById('preloader-bar');
  const preloaderPct = document.getElementById('preloader-pct');
  const preloaderModule = document.getElementById('preloader-module');
  const modules = [
    '[01/05] G MIDEX CORE',
    '[02/05] GLOBE VIDEO ENGINE',
    '[03/05] SERVICE CALCULATOR',
    '[04/05] NICHE PORTFOLIO',
    '[05/05] READY TO LAUNCH'
  ];

  if (preloader) {
    let pct = 0;
    const loaderTimer = setInterval(() => {
      pct = Math.min(100, pct + Math.floor(Math.random() * 16) + 10);
      if (preloaderBar) preloaderBar.style.width = `${pct}%`;
      if (preloaderPct) preloaderPct.textContent = String(pct);
      const modIdx = Math.min(modules.length - 1, Math.floor((pct / 100) * modules.length));
      if (preloaderModule) preloaderModule.textContent = modules[modIdx];

      if (pct >= 100) {
        clearInterval(loaderTimer);
        setTimeout(() => {
          preloader.classList.add('is-done');
          document.body.classList.remove('is-loading');
        }, 200);
      }
    }, 45);
  } else {
    document.body.classList.remove('is-loading');
  }

  // ---- 2. Generated Hero Video Engine with Razor-Sharp 3D Rotating World/Globe ----
  const canvas = document.getElementById('hero-canvas');
  const heroVideo = document.getElementById('hero-video');
  if (canvas) {
    // High-resolution crisp backing store for sharp lines on all displays
    canvas.width = 1920;
    canvas.height = 1080;
    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    const particles = Array.from({ length: 70 }, (_, i) => ({
      x: ((Math.sin(i * 12.9898) * 0.5 + 0.5) * W),
      y: ((Math.cos(i * 78.233) * 0.5 + 0.5) * H),
      r: (i % 3) + 1.4,
      lime: i % 3 === 0
    }));

    // Dense globe landmass/network nodes for recognizable crisp World sphere
    const globeNodes = [];
    for (let lat = -60; lat <= 60; lat += 15) {
      for (let lon = 0; lon < 360; lon += 20) {
        const pattern = Math.sin(lat * 0.14) * Math.cos(lon * 0.08) + Math.sin((lat + lon) * 0.07);
        if (pattern > 0.15) {
          globeNodes.push({ lat, lon, bright: pattern > 0.65 });
        }
      }
    }

    let mouseX = 0.5;
    let mouseY = 0.5;
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX / window.innerWidth;
      mouseY = e.clientY / window.innerHeight;
    }, { passive: true });

    let t = 0;
    function renderHeroFrame() {
      t += 0.0065;
      ctx.fillStyle = '#080808';
      ctx.fillRect(0, 0, W, H);

      // Ambient green glow tracking cursor subtly
      const gx = W * (0.35 + mouseX * 0.3) + Math.cos(t * 1.3) * 75;
      const gy = H * (0.35 + mouseY * 0.3) + Math.sin(t * 1.1) * 55;
      const grad = ctx.createRadialGradient(gx, gy, 30, gx, gy, 760);
      grad.addColorStop(0, 'rgba(182, 244, 25, 0.24)');
      grad.addColorStop(0.5, 'rgba(182, 244, 25, 0.07)');
      grad.addColorStop(1, 'rgba(8, 8, 8, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      ctx.save();
      ctx.translate(W / 2, H / 2);

      // Rotating 3D-projected orbital rings
      for (let ring = 0; ring < 3; ring++) {
        ctx.save();
        ctx.rotate(t * (ring % 2 === 0 ? 0.55 : -0.42) + ring * 0.85);
        ctx.scale(1.45, 0.52 + ring * 0.14);
        ctx.beginPath();
        ctx.arc(0, 0, 290 + ring * 115, 0, Math.PI * 2);
        ctx.strokeStyle = ring === 1 ? 'rgba(182, 244, 25, 0.42)' : 'rgba(255, 255, 255, 0.11)';
        ctx.lineWidth = ring === 1 ? 2.4 : 1.3;
        ctx.setLineDash(ring === 2 ? [14, 18] : []);
        ctx.stroke();
        ctx.restore();
      }

      // ---- Razor-Sharp 3D Wireframe World / Globe ----
      const R = 245;
      const rotY = t * 1.15 + (mouseX - 0.5) * 0.9;
      const tiltX = 0.24 + (mouseY - 0.5) * 0.25;

      // Inner sphere depth fill + subtle outer rim glow
      const globeGlow = ctx.createRadialGradient(-R * 0.2, -R * 0.2, R * 0.1, 0, 0, R * 1.28);
      globeGlow.addColorStop(0, 'rgba(182, 244, 25, 0.22)');
      globeGlow.addColorStop(0.65, 'rgba(182, 244, 25, 0.06)');
      globeGlow.addColorStop(1, 'rgba(8, 8, 8, 0)');
      ctx.fillStyle = globeGlow;
      ctx.beginPath();
      ctx.arc(0, 0, R * 1.28, 0, Math.PI * 2);
      ctx.fill();

      // Sharp HUD compass tick ring around the globe
      for (let deg = 0; deg < 360; deg += 10) {
        const rad = (deg * Math.PI) / 180 + t * 0.2;
        const inner = R + 12;
        const outer = deg % 30 === 0 ? R + 24 : R + 17;
        ctx.beginPath();
        ctx.moveTo(Math.cos(rad) * inner, Math.sin(rad) * inner);
        ctx.lineTo(Math.cos(rad) * outer, Math.sin(rad) * outer);
        ctx.strokeStyle = deg % 30 === 0 ? 'rgba(182, 244, 25, 0.65)' : 'rgba(255, 255, 255, 0.18)';
        ctx.lineWidth = deg % 30 === 0 ? 2.2 : 1.2;
        ctx.stroke();
      }

      // Crisp outer globe rim
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(182, 244, 25, 0.85)';
      ctx.lineWidth = 3;
      ctx.stroke();

      function project(latDeg, lonDeg) {
        const lat = (latDeg * Math.PI) / 180;
        const lon = (lonDeg * Math.PI) / 180 + rotY;
        const x0 = R * Math.cos(lat) * Math.sin(lon);
        const y0 = R * Math.sin(lat);
        const z0 = R * Math.cos(lat) * Math.cos(lon);
        const y1 = y0 * Math.cos(tiltX) - z0 * Math.sin(tiltX);
        const z1 = y0 * Math.sin(tiltX) + z0 * Math.cos(tiltX);
        return { x: x0, y: -y1, z: z1 };
      }

      // Latitude parallels with front/back depth clarity
      for (let lat = -67.5; lat <= 67.5; lat += 22.5) {
        for (let lon = 0; lon < 360; lon += 6) {
          const p1 = project(lat, lon);
          const p2 = project(lat, lon + 6);
          const front = p1.z >= 0 || p2.z >= 0;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          if (lat === 0) {
            ctx.strokeStyle = front ? 'rgba(182, 244, 25, 0.92)' : 'rgba(182, 244, 25, 0.18)';
            ctx.lineWidth = front ? 2.6 : 1.1;
          } else {
            ctx.strokeStyle = front ? 'rgba(182, 244, 25, 0.42)' : 'rgba(182, 244, 25, 0.08)';
            ctx.lineWidth = front ? 1.6 : 0.8;
          }
          ctx.stroke();
        }
      }

      // Longitude meridians with front/back depth clarity
      for (let lon = 0; lon < 180; lon += 20) {
        for (let lat = -90; lat < 90; lat += 6) {
          const p1 = project(lat, lon);
          const p2 = project(lat + 6, lon);
          const front = p1.z >= 0 || p2.z >= 0;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = front ? 'rgba(255, 255, 255, 0.36)' : 'rgba(255, 255, 255, 0.07)';
          ctx.lineWidth = front ? 1.5 : 0.8;
          ctx.stroke();
        }
      }

      // Crisp continent/network dots on front hemisphere
      globeNodes.forEach((n) => {
        const p = project(n.lat, n.lon);
        if (p.z > 0) {
          const depth = p.z / R;
          ctx.beginPath();
          ctx.arc(p.x, p.y, n.bright ? 3.8 : 2.6, 0, Math.PI * 2);
          ctx.fillStyle = n.bright
            ? `rgba(182, 244, 25, ${0.55 + depth * 0.45})`
            : `rgba(255, 255, 255, ${0.4 + depth * 0.5})`;
          ctx.fill();
        }
      });

      // Orbiting satellite pulse dot
      const satAngle = t * 2.1;
      const satX = Math.cos(satAngle) * (R + 36);
      const satY = Math.sin(satAngle) * (R + 36) * 0.42;
      ctx.beginPath();
      ctx.arc(satX, satY, 5.5, 0, Math.PI * 2);
      ctx.fillStyle = '#b6f419';
      ctx.fill();

      ctx.restore();

      // Kinetic energy waves
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        for (let x = 0; x <= W; x += 24) {
          const y = H * 0.6 +
            Math.sin((x / W) * Math.PI * 3 + t * 2.1 + w) * (46 + w * 18) +
            Math.cos((x / W) * Math.PI * 5 - t * 1.6) * 18;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = w === 0 ? 'rgba(182, 244, 25, 0.34)' : `rgba(255, 255, 255, ${0.065 - w * 0.015})`;
        ctx.lineWidth = w === 0 ? 2.2 : 1.2;
        ctx.stroke();
      }

      // Connected particle constellation
      const pts = particles.map((p, idx) => ({
        ...p,
        px: (p.x + Math.sin(t * 1.4 + idx) * 34 + W) % W,
        py: (p.y + Math.cos(t * 1.1 + idx * 0.7) * 26 + H) % H
      }));

      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dist = Math.hypot(pts[i].px - pts[j].px, pts[i].py - pts[j].py);
          if (dist < 175) {
            const alpha = (1 - dist / 175) * 0.22;
            ctx.strokeStyle = (pts[i].lime || pts[j].lime)
              ? `rgba(182, 244, 25, ${alpha * 1.35})`
              : `rgba(255, 255, 255, ${alpha * 0.55})`;
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(pts[i].px, pts[i].py);
            ctx.lineTo(pts[j].px, pts[j].py);
            ctx.stroke();
          }
        }
      }

      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.lime ? '#b6f419' : 'rgba(250, 250, 250, 0.5)';
        ctx.fill();
      });

      requestAnimationFrame(renderHeroFrame);
    }

    renderHeroFrame();

    if (heroVideo && typeof canvas.captureStream === 'function') {
      try {
        heroVideo.srcObject = canvas.captureStream(30);
        heroVideo.play().catch(() => {});
      } catch (_) {
        // Canvas layer remains visible underneath seamlessly
      }
    }
  }

  // ---- 3. Custom Magnetic Cursor + Spotlight + 3D Tilt ----
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  let rx = 0, ry = 0, cx = 0, cy = 0;

  window.addEventListener('mousemove', (e) => {
    cx = e.clientX;
    cy = e.clientY;
    if (dot) {
      dot.style.left = `${cx}px`;
      dot.style.top = `${cy}px`;
    }
  }, { passive: true });

  function animateCursor() {
    rx += (cx - rx) * 0.18;
    ry += (cy - ry) * 0.18;
    if (ring) {
      ring.style.left = `${rx}px`;
      ring.style.top = `${ry}px`;
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.querySelectorAll('a, button, input, select, textarea, label').forEach((el) => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });

  document.querySelectorAll('.spotlight-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      if (card.classList.contains('tilt-card')) {
        const rotateY = ((x / rect.width) - 0.5) * 4;
        const rotateX = ((y / rect.height) - 0.5) * -4;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-2px)`;
      }
    });
    card.addEventListener('mouseleave', () => {
      if (card.classList.contains('tilt-card')) {
        card.style.transform = '';
      }
    });
  });

  document.querySelectorAll('[data-magnetic]').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });

  // ---- 4. Header Scroll State & Menu Overlay ----
  const header = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 30);
  }, { passive: true });

  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const menuOverlay = document.getElementById('menu-overlay');
  function setMenu(open) {
    menuOverlay?.classList.toggle('open', open);
    menuOverlay?.setAttribute('aria-hidden', String(!open));
    menuToggle?.setAttribute('aria-expanded', String(open));
  }
  menuToggle?.addEventListener('click', () => setMenu(true));
  menuClose?.addEventListener('click', () => setMenu(false));
  document.querySelectorAll('.menu-item').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
  });

  // ---- 5. Scroll Reveal + Count-Up Animations ----
  const countUps = new Set();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        entry.target.querySelectorAll('.count-up').forEach((el) => {
          if (countUps.has(el)) return;
          countUps.add(el);
          const target = Number(el.getAttribute('data-target') || 0);
          const duration = 1200;
          const start = performance.now();
          function tick(now) {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            el.textContent = String(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          }
          requestAnimationFrame(tick);
        });
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // ---- 6. Live Countdown Timer ----
  const counttimeEl = document.getElementById('counttime-display');
  if (counttimeEl) {
    let remainingSeconds = (2 * 86400) + (14 * 3600) + (36 * 60) + 45;
    setInterval(() => {
      remainingSeconds = remainingSeconds > 0 ? remainingSeconds - 1 : 3 * 86400;
      const d = Math.floor(remainingSeconds / 86400);
      const h = Math.floor((remainingSeconds % 86400) / 3600);
      const m = Math.floor((remainingSeconds % 3600) / 60);
      const s = remainingSeconds % 60;
      const pad = (n) => String(n).padStart(2, '0');
      counttimeEl.textContent = `${pad(d)}d : ${pad(h)}h : ${pad(m)}m : ${pad(s)}s`;
    }, 1000);
  }

  // ---- 7. About Comparison Toggle ----
  const compareTitle = document.getElementById('compare-title');
  const compareList = document.getElementById('compare-list');
  const compareData = {
    grace: {
      title: 'Full-Stack Growth Execution',
      items: [
        'Transparent pricing starting at <strong>£100</strong> per service & platform',
        'Website, email, booking &amp; automation connected seamlessly',
        'Mobile-first, fast-loading, conversion-engineered UI',
        'Direct WhatsApp (+44 7533 979613) &amp; email support with fast turnaround'
      ],
      icon: '✓'
    },
    others: {
      title: 'Fragmented & Slow Delivery',
      items: [
        'Hidden fees and unclear hourly billing surprises',
        'Website built without email capture, booking, or CRM sync',
        'Generic templates with slow load times and weak mobile UX',
        'Slow replies and zero post-launch automation support'
      ],
      icon: '✕'
    }
  };
  document.querySelectorAll('.toggle-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.toggle-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const key = btn.getAttribute('data-compare');
      const data = compareData[key];
      if (compareTitle && compareList && data) {
        compareTitle.textContent = data.title;
        compareList.innerHTML = data.items
          .map((item) => `<li><span class="check ${key === 'grace' ? 'accent' : 'muted'}">${data.icon}</span> ${item}</li>`)
          .join('');
      }
    });
  });

  // ---- 8. Service & Portfolio Filters ----
  document.querySelectorAll('.filter-bar').forEach((bar) => {
    const targetSelector = bar.getAttribute('data-target') || '.service-card';
    const buttons = bar.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll(targetSelector);
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        buttons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const cat = btn.getAttribute('data-filter');
        items.forEach((item) => {
          const match = cat === 'all' || item.getAttribute('data-category') === cat;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });
  });

  // ---- 9. Toast Helper ----
  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
  }
  window.showToast = showToast;

  // ---- 10. Interactive Service Calculator + Floating Popup + Modal ----
  function loadSelection() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }
  function saveSelection(arr) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
    } catch (_) {}
  }

  let selectedServices = loadSelection();

  const floatingPopup = document.getElementById('calc-floating-popup');
  const popupCountEl = document.getElementById('calc-popup-count');
  const popupTotalEl = document.getElementById('calc-popup-total');
  const inlineTotalEl = document.getElementById('inline-calc-total');
  const inlineCountEl = document.getElementById('inline-calc-count');

  const calcModal = document.getElementById('quote-modal');
  const modalClose = document.getElementById('modal-close');
  const calcBreakdown = document.getElementById('calc-breakdown-box');
  const calcGrandTotal = document.getElementById('calc-grand-total');

  function getTotals() {
    const servicesSum = selectedServices.reduce((sum, s) => sum + Number(s.price || 100), 0);
    const grandTotal = servicesSum + CONSULTATION_FEE;
    return { servicesSum, grandTotal };
  }

  function syncUI() {
    // Sync selectable chips
    document.querySelectorAll('.platform-chip[data-service-id]').forEach((chip) => {
      const id = chip.getAttribute('data-service-id');
      const isSelected = selectedServices.some((s) => s.id === id);
      chip.classList.toggle('selected', isSelected);
      const checkBox = chip.querySelector('.chip-check');
      if (checkBox) checkBox.textContent = isSelected ? '✓' : '';
    });

    const { servicesSum, grandTotal } = getTotals();

    // Show inline calculator ONLY after visitor picks >= 1 service
    document.querySelectorAll('.calc-banner-card.calc-dynamic').forEach((card) => {
      card.classList.toggle('is-active', selectedServices.length > 0);
    });

    // Update inline calculator banner
    if (inlineTotalEl) {
      inlineTotalEl.textContent = selectedServices.length ? `£${grandTotal}` : '£5';
    }
    if (inlineCountEl) {
      inlineCountEl.textContent = selectedServices.length
        ? `${selectedServices.map((s) => `${s.label} (£${s.price})`).join(' • ')} + £${CONSULTATION_FEE} mandatory consultation`
        : `Select services above • £${CONSULTATION_FEE} mandatory consultation included`;
    }

    // Update floating bottom-left popup
    if (floatingPopup) {
      floatingPopup.classList.toggle('visible', selectedServices.length > 0);
      if (popupCountEl) {
        popupCountEl.textContent = `${selectedServices.length} SERVICE${selectedServices.length > 1 ? 'S' : ''} PICKED`;
      }
      if (popupTotalEl) {
        popupTotalEl.textContent = `£${grandTotal} TOTAL`;
      }
    }

    // Update modal breakdown
    if (calcBreakdown) {
      calcBreakdown.innerHTML = '';
      if (selectedServices.length === 0) {
        calcBreakdown.innerHTML = `<div class="calc-line"><span class="muted">No services picked yet — select any service from £100</span><span>£0</span></div>`;
      } else {
        selectedServices.forEach((s) => {
          const row = document.createElement('div');
          row.className = 'calc-line';
          row.innerHTML = `
            <span>${s.label}</span>
            <span>
              <strong>£${s.price}</strong>
              <button type="button" class="calc-line-remove" data-remove-id="${s.id}" title="Remove">✕</button>
            </span>
          `;
          calcBreakdown.appendChild(row);
        });
      }
      // Mandatory £5 consultation line
      const consultRow = document.createElement('div');
      consultRow.className = 'calc-line consult-row';
      consultRow.innerHTML = `
        <span>Mandatory Strategy Consultation</span>
        <span>£${CONSULTATION_FEE}</span>
      `;
      calcBreakdown.appendChild(consultRow);

      // Attach remove handlers
      calcBreakdown.querySelectorAll('.calc-line-remove').forEach((btn) => {
        btn.addEventListener('click', () => {
          const rid = btn.getAttribute('data-remove-id');
          selectedServices = selectedServices.filter((s) => s.id !== rid);
          saveSelection(selectedServices);
          syncUI();
        });
      });
    }

    if (calcGrandTotal) {
      calcGrandTotal.textContent = `£${grandTotal}`;
    }

    // Sync contact page service checkboxes if present
    document.querySelectorAll('.svc-check-input').forEach((cb) => {
      const id = cb.getAttribute('data-service-id');
      cb.checked = selectedServices.some((s) => s.id === id);
    });
    updateContactFormTotal();
  }

  // Toggle service chip
  document.querySelectorAll('.platform-chip[data-service-id]').forEach((chip) => {
    chip.addEventListener('click', () => {
      const id = chip.getAttribute('data-service-id');
      const label = chip.getAttribute('data-label') || id;
      const price = Number(chip.getAttribute('data-price') || 100);
      const exists = selectedServices.find((s) => s.id === id);

      if (exists) {
        selectedServices = selectedServices.filter((s) => s.id !== id);
        showToast(`Removed: ${label}`);
      } else {
        selectedServices.push({ id, label, price });
        showToast(`Added: ${label} (£${price})`);
      }
      saveSelection(selectedServices);
      syncUI();
    });
  });

  // Sync contact page checkboxes back into selection
  document.querySelectorAll('.svc-check-input').forEach((cb) => {
    cb.addEventListener('change', () => {
      const id = cb.getAttribute('data-service-id');
      const label = cb.getAttribute('data-label') || id;
      const price = Number(cb.getAttribute('data-price') || 100);
      if (cb.checked) {
        if (!selectedServices.some((s) => s.id === id)) {
          selectedServices.push({ id, label, price });
        }
      } else {
        selectedServices = selectedServices.filter((s) => s.id !== id);
      }
      saveSelection(selectedServices);
      syncUI();
    });
  });

  function updateContactFormTotal() {
    const el = document.getElementById('form-total-amount');
    const detailEl = document.getElementById('form-total-detail');
    if (!el) return;
    const { servicesSum, grandTotal } = getTotals();
    el.textContent = `£${grandTotal}`;
    if (detailEl) {
      detailEl.textContent = selectedServices.length
        ? `${selectedServices.length} service(s) (£${servicesSum}) + £${CONSULTATION_FEE} mandatory consultation`
        : `Compulsory £${CONSULTATION_FEE} consultation fee (pick services above to add to quote)`;
    }
  }

  function openCalcModal() {
    syncUI();
    calcModal?.classList.add('open');
    calcModal?.setAttribute('aria-hidden', 'false');
  }
  function closeCalcModal() {
    calcModal?.classList.remove('open');
    calcModal?.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', openCalcModal);
  });
  modalClose?.addEventListener('click', closeCalcModal);
  calcModal?.addEventListener('click', (e) => {
    if (e.target === calcModal) closeCalcModal();
  });

  document.getElementById('clear-calc-btn')?.addEventListener('click', () => {
    selectedServices = [];
    saveSelection(selectedServices);
    syncUI();
    showToast('Calculator cleared');
  });

  function launchWhatsApp(text) {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  }
  function launchEmail(subject, body) {
    window.location.href = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function buildModalMessage() {
    const email = document.getElementById('m-email')?.value.trim() || '';
    const phone = document.getElementById('m-phone')?.value.trim() || '';
    const notes = document.getElementById('m-details')?.value.trim() || '';

    if (!email || !phone) {
      showToast('Please enter your Email & Phone Number');
      return null;
    }

    const { grandTotal } = getTotals();
    const lines = selectedServices.length
      ? selectedServices.map((s) => `• ${s.label} — £${s.price}`).join('\n')
      : '• General Project Consultation';

    return `Hello Grace Midex (G MIDEX)!\n\nClient Email: ${email}\nClient Phone: ${phone}\n\nSelected Services:\n${lines}\n• Compulsory Consultation Fee — £${CONSULTATION_FEE}\n\nTotal Estimated Amount: £${grandTotal}\n\nProject Notes:\n${notes || 'N/A'}`;
  }

  document.getElementById('modal-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = buildModalMessage();
    if (!msg) return;
    launchWhatsApp(msg);
    showToast('Opening WhatsApp with your quote...');
    closeCalcModal();
  });

  document.getElementById('modal-email-btn')?.addEventListener('click', () => {
    const msg = buildModalMessage();
    if (!msg) return;
    const { grandTotal } = getTotals();
    launchEmail(`Grace Midex Quote & £5 Consultation (£${grandTotal} Total)`, msg);
    showToast('Opening email client...');
    closeCalcModal();
  });

  // ---- 11. Main Contact / Consultation Form ----
  function buildMainFormPayload() {
    const name = document.getElementById('c-name')?.value.trim() || '';
    const email = document.getElementById('c-email')?.value.trim() || '';
    const phone = document.getElementById('c-phone')?.value.trim() || '';
    const platform = document.getElementById('c-platform')?.value.trim() || 'Flexible';
    const message = document.getElementById('c-message')?.value.trim() || '';
    const consultCheck = document.getElementById('c-consult-confirm');

    if (!name || !email || !phone) {
      showToast('Please fill in Name, Email & Phone Number');
      return null;
    }
    if (consultCheck && !consultCheck.checked) {
      showToast('Please confirm the compulsory £5 consultation');
      return null;
    }

    const { grandTotal } = getTotals();
    const fallbackSelect = document.getElementById('c-service')?.value;
    const serviceText = selectedServices.length
      ? selectedServices.map((s) => `• ${s.label} (£${s.price})`).join('\n')
      : `• ${fallbackSelect || 'Website Design (£100+)'}`;

    const text = `New Booking Request — Grace Midex (G MIDEX)\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nTarget Platform(s): ${platform}\n\nServices Needed:\n${serviceText}\n• Compulsory Consultation Fee: £${CONSULTATION_FEE}\n\nEstimated Total: £${grandTotal}\n\nProject Details:\n${message || 'N/A'}`;
    return { name, email, phone, text, grandTotal };
  }

  const mainForm = document.getElementById('main-contact-form');
  const formFeedback = document.getElementById('form-feedback');

  mainForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = buildMainFormPayload();
    if (!payload) return;
    launchWhatsApp(payload.text);
    if (formFeedback) formFeedback.textContent = 'Opening WhatsApp (+44 7533 979613) with your project brief...';
    showToast('Opening WhatsApp...');
  });

  document.getElementById('send-email-btn')?.addEventListener('click', () => {
    const payload = buildMainFormPayload();
    if (!payload) return;
    launchEmail(`New Consultation & Project Brief — ${payload.name} (£${payload.grandTotal})`, payload.text);
    if (formFeedback) formFeedback.textContent = `Opening email to ${EMAIL_ADDRESS}...`;
    showToast('Opening email client...');
  });

  // ---- 12. Custom Platform & Price Negotiation Form (White Section) ----
  const cpBudgetInput = document.getElementById('cp-budget');
  document.querySelectorAll('.budget-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.budget-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const val = chip.getAttribute('data-budget') || '';
      if (cpBudgetInput) cpBudgetInput.value = val;
    });
  });

  function buildCustomPlatformPayload() {
    const platform = document.getElementById('cp-platform')?.value.trim() || '';
    const service = document.getElementById('cp-service')?.value || 'Website Design';
    const budget = document.getElementById('cp-budget')?.value.trim() || '';
    const email = document.getElementById('cp-email')?.value.trim() || '';
    const phone = document.getElementById('cp-phone')?.value.trim() || '';
    const notes = document.getElementById('cp-notes')?.value.trim() || '';

    if (!platform || !budget || !email || !phone) {
      showToast('Please enter Platform, Budget, Email & Phone');
      return null;
    }

    const text = `Custom Platform & Price Negotiation — Grace Midex (G MIDEX)\n\nRequested Platform: ${platform}\nService Needed: ${service}\nProposed Budget (Negotiable): ${budget}\nCompulsory Consultation Fee: £${CONSULTATION_FEE}\nClient Email: ${email}\nClient Phone: ${phone}\n\nNotes:\n${notes || 'N/A'}`;
    return { platform, budget, text };
  }

  const cpForm = document.getElementById('custom-platform-form');
  const cpFeedback = document.getElementById('cp-feedback');
  cpForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const payload = buildCustomPlatformPayload();
    if (!payload) return;
    launchWhatsApp(payload.text);
    if (cpFeedback) cpFeedback.textContent = `Opening WhatsApp with your ${payload.platform} request & budget (${payload.budget})...`;
    showToast('Opening WhatsApp...');
  });

  document.getElementById('cp-email-btn')?.addEventListener('click', () => {
    const payload = buildCustomPlatformPayload();
    if (!payload) return;
    launchEmail(`Custom Platform Inquiry: ${payload.platform} (Budget: ${payload.budget})`, payload.text);
    if (cpFeedback) cpFeedback.textContent = `Opening email to ${EMAIL_ADDRESS}...`;
    showToast('Opening email client...');
  });

  // ---- 13. Copy Buttons ----
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const val = btn.getAttribute('data-copy');
      if (!val) return;
      try {
        await navigator.clipboard.writeText(val);
        showToast(`Copied: ${val}`);
      } catch (_) {
        showToast(val);
      }
    });
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Initialize UI on load
  syncUI();
})();
