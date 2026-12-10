/**
 * Main interactive application controller.
 */

import { resolveRuntimeConfig } from './config.js?v=2.3';
import { I18N, LANGUAGES, OPTION_KEYS, detectDefaultLanguage } from './i18n.js?v=2.3';
import { PLACE_PALETTES, renderLandscapeSVG, renderIcon } from './scenes.js?v=2.3';
import { audioEngine } from './audio.js?v=2.3';
import { drawWishIcon } from './wishParticles.js?v=2.3';
import { exportCardToPNG } from './exporter.js?v=2.3';

const runtime = resolveRuntimeConfig();
audioEngine.configure({ assetBase: runtime.assetBase });

function readInitialState() {
  const params = new URLSearchParams(window.location.search);
  const pick = (key, allowed, fallback) => {
    const val = (params.get(key) || '').toLowerCase();
    return allowed.includes(val) ? val : fallback;
  };

  const name = (params.get('n') || params.get('para') || params.get('name') || '').trim();
  const hasSharedChoices = Boolean(
    params.get('p') && params.get('mu') && params.get('h') && params.get('f') && params.get('w')
  );

  return {
    lang: detectDefaultLanguage(),
    name,
    music: pick('mu', OPTION_KEYS.music, 'jazz'),
    hasPickedMusic: hasSharedChoices || Boolean(params.get('mu')),
    hobby: pick('h', OPTION_KEYS.hobby, 'reading'),
    place: pick('p', OPTION_KEYS.place, 'ocean'),
    flavor: pick('f', OPTION_KEYS.flavor, 'chocolate'),
    wish: pick('w', OPTION_KEYS.wish, 'love'),
    theme: params.get('t') === 'dark' ? 'dark' : 'light',
    view: hasSharedChoices ? 'reveal' : 'builder',
    hasRevealedOnce: hasSharedChoices,
    justRevealed: hasSharedChoices,
    isSharedCard: hasSharedChoices,
    messageExpanded: false,
    soundOn: false,
    downloading: false,
    adminOpen: runtime.isAdmin,
  };
}

const state = readInitialState();
let toastTimer = null;
let snowController = null;
let gestureAutoStartBound = false;

function getActiveAudioTrack() {
  return state.hasPickedMusic ? state.music : 'intro';
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function trackEvent(path, title) {
  try {
    if (window.goatcounter && typeof window.goatcounter.count === 'function') {
      window.goatcounter.count({ path, title, event: true });
    }
  } catch {
    // ignore analytics errors
  }
}

function getCopy() {
  return I18N[state.lang] || I18N.es;
}

function showToast(message) {
  let el = document.getElementById('app-toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'app-toast';
    el.className = 'toast';
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add('visible');
  if (toastTimer) window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('visible'), 2900);
}

function updateSoundButtonUI() {
  const copy = getCopy();
  const label = `${state.soundOn ? '♫' : '♪'} ${state.soundOn ? copy.soundOn : copy.soundOff}`;
  ['sound-btn', 'topbar-sound-btn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.toggle('active', state.soundOn);
    btn.textContent = label;
  });
}

function maybeStartAmbientMusic(explicitTrack) {
  const track = explicitTrack || getActiveAudioTrack();
  if (audioEngine.tryAutoStart(track)) {
    state.soundOn = true;
    updateSoundButtonUI();
  }
}

function buildShareUrl({ overrideName, overrideMode, overrideLang, includeChoices = true } = {}) {
  const url = new URL(window.location.href);
  const targetMode = runtime.isStandalone ? runtime.mode : (overrideMode || runtime.mode);
  const finalLang = overrideLang || state.lang;

  // Normalize base path (strip trailing index.html or /fr/ /en/ subroutes)
  let basePath = url.pathname
    .replace(/\/index\.html$/, '/')
    .replace(/\/(fr|en)\/?$/, '/');
  if (!basePath.endsWith('/')) basePath += '/';

  if (!runtime.isStandalone && overrideMode) {
    const cleanPath = basePath.replace(/\/clientes\/?$/, '/');
    basePath = targetMode === 'client' ? `${cleanPath}clientes/` : cleanPath;
  }

  // On standalone deploys, route FR and EN share links through /fr/ and /en/
  // so WhatsApp shows French or English Open Graph title, description & preview image.
  if (runtime.isStandalone && (finalLang === 'fr' || finalLang === 'en')) {
    url.pathname = `${basePath}${finalLang}/`;
  } else {
    url.pathname = basePath;
  }

  url.search = '';
  const p = url.searchParams;

  if (!runtime.isStandalone && !url.pathname.includes('/clientes') && targetMode === 'client') {
    p.set('m', 'pro');
  }

  const finalName = overrideName !== undefined ? overrideName.trim() : state.name.trim();
  if (finalName) p.set('n', finalName);

  p.set('l', finalLang);

  if (includeChoices) {
    p.set('p', state.place);
    p.set('mu', state.music);
    p.set('h', state.hobby);
    p.set('f', state.flavor);
    p.set('w', state.wish);
    if (state.theme === 'dark') p.set('t', 'dark');
  }

  return url.toString();
}

function syncAmbientBackdrop() {
  const pal = PLACE_PALETTES[state.place]?.dark || PLACE_PALETTES.ocean.dark;
  document.documentElement.style.setProperty('--accent-glow', `${pal.glow}30`);
  document.documentElement.lang = state.lang;
  const copy = getCopy();
  document.title = runtime.isClient
    ? `${copy.badgeClient} — ${runtime.clientName}`
    : `${copy.badgePersonal} — ${runtime.personalSignature}`;
}

/* ==========================================================================
   Falling Snow + 2027 Wish Icons Interactive Canvas
   ========================================================================== */
class SnowAndWishEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.snowflakes = [];
    this.wishParticles = [];
    this.burstParticles = [];
    this.raf = null;
    this.snowColor = '#ffffff';
    this.wish = state.wish;
    this.isLight = state.theme === 'light';
    this.initParticles();
    this.resize();
    this.loop();
  }

  initParticles() {
    this.snowflakes = Array.from({ length: 38 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 1.1 + Math.random() * 2.2,
      speedY: 0.0005 + Math.random() * 0.0012,
      drift: (Math.random() - 0.5) * 0.0008,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    this.wishParticles = Array.from({ length: 16 }, () => ({
      x: Math.random(),
      y: Math.random(),
      size: 11 + Math.random() * 7,
      speedY: 0.00045 + Math.random() * 0.00095,
      drift: (Math.random() - 0.5) * 0.0007,
      rot: (Math.random() - 0.5) * 0.7,
      rotSpeed: (Math.random() - 0.5) * 0.015,
      alpha: 0.46 + Math.random() * 0.36,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  configure({ snowColor, wish, isLight }) {
    this.snowColor = snowColor;
    this.wish = wish;
    this.isLight = isLight;
  }

  resize() {
    if (!this.canvas) return;
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.canvas.width = Math.max(1, Math.floor(rect.width * dpr));
    this.canvas.height = Math.max(1, Math.floor(rect.height * dpr));
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.w = rect.width;
    this.h = rect.height;
  }

  burst() {
    const colors = ['#ffe799', '#f3c65f', '#ffffff', '#ff9f87', '#7ee8d2'];
    this.burstParticles = [];
    // 48 sparkling golden confetti bits exploding radially from bow center
    for (let i = 0; i < 48; i += 1) {
      const angle = (Math.PI * 2 * i) / 48 + (Math.random() - 0.5) * 0.25;
      const speed = 3.2 + Math.random() * 6.8;
      this.burstParticles.push({
        kind: 'confetti',
        x: (this.w || 480) * 0.5,
        y: (this.h || 620) * 0.44,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.2,
        size: 3.5 + Math.random() * 5,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.25,
        color: colors[i % colors.length],
        life: 1,
        decay: 0.011 + Math.random() * 0.009,
      });
    }
    // 14 celebratory 2027 wish icons bursting outward from the gift
    for (let i = 0; i < 14; i += 1) {
      const angle = (Math.PI * 2 * i) / 14 + (Math.random() - 0.5) * 0.2;
      const speed = 2.6 + Math.random() * 5.2;
      this.burstParticles.push({
        kind: 'wish',
        x: (this.w || 480) * 0.5,
        y: (this.h || 620) * 0.44,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        size: 16 + Math.random() * 9,
        rot: (Math.random() - 0.5) * 0.6,
        rotSpeed: (Math.random() - 0.5) * 0.09,
        life: 1,
        decay: 0.01 + Math.random() * 0.007,
      });
    }
  }

  shake() {
    this.snowflakes.forEach((p) => {
      p.speedY = 0.002 + Math.random() * 0.0032;
      p.drift = (Math.random() - 0.5) * 0.004;
    });
    this.wishParticles.forEach((p) => {
      p.speedY = 0.0018 + Math.random() * 0.0026;
      p.drift = (Math.random() - 0.5) * 0.0035;
      p.rotSpeed = (Math.random() - 0.5) * 0.07;
    });
    window.setTimeout(() => {
      this.snowflakes.forEach((p) => {
        p.speedY = 0.0005 + Math.random() * 0.0012;
        p.drift = (Math.random() - 0.5) * 0.0008;
      });
      this.wishParticles.forEach((p) => {
        p.speedY = 0.00045 + Math.random() * 0.00095;
        p.drift = (Math.random() - 0.5) * 0.0007;
        p.rotSpeed = (Math.random() - 0.5) * 0.015;
      });
    }, 1150);
  }

  loop() {
    this.raf = window.requestAnimationFrame(() => this.loop());
    if (!this.w || !this.h) return;
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.w, this.h);

    // 1. Snowflakes
    ctx.fillStyle = this.snowColor;
    for (const p of this.snowflakes) {
      p.phase += 0.014;
      p.y += p.speedY;
      p.x += p.drift + Math.sin(p.phase) * 0.0003;
      if (p.y > 1.04) {
        p.y = -0.04;
        p.x = Math.random();
      }
      if (p.x > 1.04) p.x = -0.04;
      if (p.x < -0.04) p.x = 1.04;

      ctx.globalAlpha = p.alpha;
      ctx.beginPath();
      ctx.arc(p.x * this.w, p.y * this.h, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 2. Falling 2027 wish icons (hearts / stars / suitcases / smiley faces / suns)
    for (const wp of this.wishParticles) {
      wp.phase += 0.018;
      wp.y += wp.speedY;
      wp.x += wp.drift + Math.sin(wp.phase) * 0.00045;
      wp.rot += wp.rotSpeed;
      if (wp.y > 1.06) {
        wp.y = -0.06;
        wp.x = Math.random();
      }
      if (wp.x > 1.06) wp.x = -0.06;
      if (wp.x < -0.06) wp.x = 1.06;

      // Gently soften icons in the central text band so reading remains crisp
      const inTextZone = wp.y > 0.44 && wp.y < 0.84 && wp.x > 0.16 && wp.x < 0.84;
      const effectiveAlpha = inTextZone ? wp.alpha * 0.45 : wp.alpha;
      drawWishIcon(ctx, this.wish, wp.x * this.w, wp.y * this.h, wp.size, wp.rot, this.isLight, effectiveAlpha);
    }

    // 3. Celebratory radial gift-unwrap burst particles
    if (this.burstParticles.length > 0) {
      for (let i = this.burstParticles.length - 1; i >= 0; i -= 1) {
        const b = this.burstParticles[i];
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.975;
        b.vy = b.vy * 0.975 + 0.14; // gentle gravity
        b.rot += b.rotSpeed;
        b.life -= b.decay;

        if (b.life <= 0) {
          this.burstParticles.splice(i, 1);
          continue;
        }

        if (b.kind === 'wish') {
          drawWishIcon(ctx, this.wish, b.x, b.y, b.size, b.rot, this.isLight, Math.min(1, b.life * 1.2));
        } else {
          ctx.save();
          ctx.translate(b.x, b.y);
          ctx.rotate(b.rot);
          ctx.globalAlpha = Math.min(1, b.life * 1.25);
          ctx.fillStyle = b.color;
          ctx.fillRect(-b.size * 0.6, -b.size * 0.35, b.size * 1.2, b.size * 0.7);
          ctx.restore();
        }
      }
    }
  }

  destroy() {
    if (this.raf) window.cancelAnimationFrame(this.raf);
  }
}

/* ==========================================================================
   Rendering
   ========================================================================== */
function renderGiftWrapHTML(copy, recipient) {
  return `
    <div class="gift-wrap-overlay" aria-hidden="true">
      <div class="gift-door gift-door-left"></div>
      <div class="gift-door gift-door-right"></div>
      <div class="gift-ribbon-h"></div>
      <div class="gift-ribbon-v"></div>
      <div class="gift-light-flash"></div>
      <div class="gift-bow-center">
        <svg class="gift-bow-svg" viewBox="0 0 160 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bowGold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#fff0bc"/>
              <stop offset="45%" stop-color="#eab956"/>
              <stop offset="100%" stop-color="#9e6d1c"/>
            </linearGradient>
            <linearGradient id="bowGoldDeep" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stop-color="#8f5f14"/>
              <stop offset="55%" stop-color="#dfa944"/>
              <stop offset="100%" stop-color="#ffebb0"/>
            </linearGradient>
          </defs>
          <!-- Hanging ribbon tails -->
          <path d="M72 62 L44 112 L58 104 L68 114 L78 66 Z" fill="url(#bowGoldDeep)"/>
          <path d="M88 62 L116 112 L102 104 L92 114 L82 66 Z" fill="url(#bowGoldDeep)"/>
          <!-- Left & right satin loops -->
          <path d="M78 56 C46 14, 6 24, 14 54 C20 76, 52 74, 78 60 Z" fill="url(#bowGold)" stroke="#fff3c9" stroke-width="1.4"/>
          <path d="M82 56 C114 14, 154 24, 146 54 C140 76, 108 74, 82 60 Z" fill="url(#bowGold)" stroke="#fff3c9" stroke-width="1.4"/>
          <!-- Inner loop shadows -->
          <path d="M74 57 C52 34, 28 38, 30 53 C32 63, 52 63, 74 58 Z" fill="rgba(122,74,10,0.34)"/>
          <path d="M86 57 C108 34, 132 38, 130 53 C128 63, 108 63, 86 58 Z" fill="rgba(122,74,10,0.34)"/>
          <!-- Center knot -->
          <rect x="68" y="45" width="24" height="24" rx="8" fill="url(#bowGold)" stroke="#fff5d4" stroke-width="1.5"/>
          <!-- Sparkles around bow -->
          <path d="M26 22 L28 28 L34 30 L28 32 L26 38 L24 32 L18 30 L24 28 Z" fill="#fff2c2"/>
          <path d="M134 20 L135.8 25 L140.8 26.8 L135.8 28.6 L134 33.6 L132.2 28.6 L127.2 26.8 L132.2 25 Z" fill="#fff2c2"/>
        </svg>
        <div class="gift-tag-pill">✦ ${escapeHtml(copy.cardGreetingPrefix)} ${escapeHtml(recipient)} ✦</div>
      </div>
    </div>
  `;
}

function renderCardHTML(copy) {
  const pal = PLACE_PALETTES[state.place]?.[state.theme] || PLACE_PALETTES.ocean.dark;
  const isLight = state.theme === 'light';
  const recipient = state.name.trim() || copy.cardDefaultRecipient;

  const placeObj = copy.place[state.place];
  const musicObj = copy.music[state.music];
  const hobbyObj = copy.hobby[state.hobby];
  const flavorObj = copy.flavor[state.flavor];
  const wishObj = copy.wish[state.wish];

  const { opening, closing } = copy.composeMessage({
    name: recipient,
    place: placeObj,
    music: musicObj,
    hobby: hobbyObj,
    flavor: flavorObj,
    wish: wishObj,
    isClient: runtime.isClient,
  });

  const logoSrc = isLight ? runtime.logos.lightBg : runtime.logos.darkBg;

  return `
    <div
      id="holiday-card"
      class="holiday-card ${isLight ? 'theme-light' : 'theme-dark'} ${state.justRevealed ? 'is-revealing' : ''}"
      style="
        --card-surface: ${pal.surface};
        --card-accent: ${pal.accent};
        --card-accent-soft: ${pal.accentSoft};
        --card-border: ${pal.cardBorder};
      "
    >
      ${state.justRevealed ? renderGiftWrapHTML(copy, recipient) : ''}
      ${state.justRevealed ? '<div class="card-reveal-shimmer" aria-hidden="true"></div>' : ''}
      <canvas id="snow-canvas" class="snow-canvas" aria-hidden="true"></canvas>

      <div class="card-scene">
        <div class="card-season-tag">${escapeHtml(copy.cardHeaderSeason)}</div>
        ${renderLandscapeSVG(state.place, state.theme, {
          hobby: state.hobby,
          flavor: state.flavor,
        })}
        <div class="scene-fade"></div>
      </div>

      <div class="card-body">
        <div class="card-recipient-block">
          <span class="card-for-label">${escapeHtml(copy.cardGreetingPrefix)}</span>
          <h2 class="card-recipient-name">${escapeHtml(recipient)}</h2>
        </div>

        <div class="card-message">
          <p class="card-closing">${escapeHtml(closing)}</p>
          <div class="card-expand-wrap">
            <button
              type="button"
              id="toggle-message-btn"
              class="card-expand-btn ${state.messageExpanded ? 'expanded' : ''}"
              aria-expanded="${state.messageExpanded ? 'true' : 'false'}"
            >
              <span>${escapeHtml(state.messageExpanded ? copy.hideFullMsgBtn : copy.showFullMsgBtn)}</span>
              <span class="expand-chevron" aria-hidden="true">${state.messageExpanded ? '▴' : '▾'}</span>
            </button>
          </div>
          ${
            state.messageExpanded
              ? `<p class="card-opening-expanded">${escapeHtml(opening)}</p>`
              : ''
          }
        </div>

        <div class="card-footer ${runtime.isClient ? 'is-client' : 'is-personal'}">
          ${
            runtime.isClient
              ? `
            <div class="card-signoff">
              <span class="card-signoff-prefix">${escapeHtml(copy.signoffClientPrefix)}</span>
            </div>
            <img class="card-client-logo" src="${escapeHtml(logoSrc)}" alt="${escapeHtml(runtime.clientName)}" />
          `
              : `
            <div class="card-signoff">
              <span class="card-signoff-prefix">${escapeHtml(copy.signoffPersonalPrefix)}</span>
              <span class="card-signoff-name">${escapeHtml(runtime.personalSignature)}</span>
            </div>
          `
          }
        </div>
      </div>
    </div>
  `;
}

function renderOptionChips(groupKey, copy) {
  const keys = OPTION_KEYS[groupKey];
  if (groupKey === 'place') {
    return `
      <div class="place-grid">
        ${keys
          .map((k) => {
            const item = copy.place[k];
            const selected = state.place === k ? 'selected' : '';
            return `
              <button type="button" class="option-chip place-chip ${selected}" data-group="place" data-value="${k}">
                <span class="place-chip-head">
                  ${renderIcon(k)}
                  <span>${escapeHtml(item.label)}</span>
                </span>
                <span class="place-chip-sub">${escapeHtml(item.subtitle)}</span>
              </button>`;
          })
          .join('')}
      </div>`;
  }

  return `
    <div class="chip-grid">
      ${keys
        .map((k) => {
          const item = copy[groupKey][k];
          const isMusicUnpicked = groupKey === 'music' && !state.hasPickedMusic;
          const selected = !isMusicUnpicked && state[groupKey] === k ? 'selected' : '';
          return `
            <button type="button" class="option-chip ${selected}" data-group="${groupKey}" data-value="${k}">
              ${renderIcon(k)}
              <span>${escapeHtml(item.label)}</span>
            </button>`;
        })
        .join('')}
    </div>`;
}

function renderAdminModal(copy) {
  if (!state.adminOpen) return '';
  const previewUrl = buildShareUrl({
    overrideName: state.adminName || '',
    overrideMode: state.adminMode || runtime.mode,
    overrideLang: state.adminLang || state.lang,
    includeChoices: false,
  });

  return `
    <div class="modal-backdrop open" id="admin-modal">
      <div class="modal-card">
        <h3>${escapeHtml(copy.adminTitle)}</h3>
        <p>${escapeHtml(copy.adminDesc)}</p>

        <div class="modal-field">
          <label for="admin-name">${escapeHtml(copy.adminRecipient)}</label>
          <input id="admin-name" class="name-input" type="text" value="${escapeHtml(state.adminName || '')}" placeholder="Ej. Sofía" />
        </div>

        ${
          runtime.isStandalone
            ? ''
            : `
        <div class="modal-field">
          <label for="admin-mode">${escapeHtml(copy.adminMode)}</label>
          <select id="admin-mode" class="modal-select">
            <option value="personal" ${(state.adminMode || runtime.mode) === 'personal' ? 'selected' : ''}>${escapeHtml(copy.adminModePersonal)}</option>
            <option value="client" ${(state.adminMode || runtime.mode) === 'client' ? 'selected' : ''}>${escapeHtml(copy.adminModeClient)}</option>
          </select>
        </div>`
        }

        <div class="modal-field">
          <label for="admin-lang">${escapeHtml(copy.adminLang)}</label>
          <select id="admin-lang" class="modal-select">
            ${LANGUAGES.map((l) => `<option value="${l}" ${(state.adminLang || state.lang) === l ? 'selected' : ''}>${escapeHtml(I18N[l].langName)}</option>`).join('')}
          </select>
        </div>

        <div class="modal-url-preview" id="admin-url-preview">${escapeHtml(previewUrl)}</div>

        <div class="modal-actions">
          <button type="button" class="btn btn-secondary" id="admin-close-btn">${escapeHtml(copy.adminClose)}</button>
          <button type="button" class="btn btn-primary" id="admin-copy-btn">${escapeHtml(copy.adminCopy)}</button>
        </div>
      </div>
    </div>
  `;
}

function renderApp() {
  syncAmbientBackdrop();
  const copy = getCopy();
  const app = document.getElementById('app');

  const isReveal = state.view === 'reveal';
  const isOnboarding = state.view === 'builder' && !state.hasRevealedOnce;
  const workspaceClass = isReveal ? 'is-reveal' : isOnboarding ? 'is-onboarding' : '';

  if (snowController) {
    snowController.destroy();
    snowController = null;
  }

  app.innerHTML = `
    <header class="topbar">
      <div class="brand-mark">
        ${
          runtime.isClient
            ? `<img class="brand-logo-img" src="${escapeHtml(runtime.logos.darkBg)}" alt="${escapeHtml(runtime.clientName)}" />`
            : `<span class="brand-personal-pill"><span class="brand-star">✦</span> ${escapeHtml(runtime.personalSignature)}</span>`
        }
      </div>

      <div class="topbar-controls">
        ${
          isOnboarding
            ? `<button type="button" id="topbar-sound-btn" class="btn btn-ghost ${state.soundOn ? 'active' : ''}">
                ${state.soundOn ? '♫' : '♪'} ${escapeHtml(state.soundOn ? copy.soundOn : copy.soundOff)}
              </button>`
            : ''
        }
        <div class="lang-switcher" role="group" aria-label="Language">
          ${LANGUAGES.map(
            (l) => `
            <button type="button" class="lang-btn ${state.lang === l ? 'active' : ''}" data-lang="${l}">
              ${l.toUpperCase()}
            </button>`
          ).join('')}
        </div>
      </div>
    </header>

    <main class="workspace ${workspaceClass}">
      <section class="builder-panel" aria-label="Personalizar tarjeta">
        <div class="hero-eyebrow">✦ ${escapeHtml(runtime.isClient ? copy.badgeClient : copy.badgePersonal)}</div>
        <h1 class="hero-title">${escapeHtml(copy.heroTitle)}</h1>
        <p class="hero-subtitle">${escapeHtml(runtime.isClient ? copy.heroSubtitleClient : copy.heroSubtitlePersonal)}</p>

        <div class="field-group">
          <label class="field-label" for="name-input">${escapeHtml(copy.step1Label)}</label>
          <input
            id="name-input"
            class="name-input"
            type="text"
            maxlength="40"
            autocomplete="given-name"
            placeholder="${escapeHtml(copy.namePlaceholder)}"
            value="${escapeHtml(state.name)}"
          />
        </div>

        <div class="field-group">
          <div class="field-label">${escapeHtml(copy.step2Label)}</div>
          ${renderOptionChips('music', copy)}
        </div>

        <div class="field-group">
          <div class="field-label">${escapeHtml(copy.step3Label)}</div>
          ${renderOptionChips('hobby', copy)}
        </div>

        <div class="field-group">
          <div class="field-label">${escapeHtml(copy.step4Label)}</div>
          ${renderOptionChips('place', copy)}
        </div>

        <div class="field-group">
          <div class="field-label">${escapeHtml(copy.step5Label)}</div>
          ${renderOptionChips('flavor', copy)}
        </div>

        <div class="field-group">
          <div class="field-label">${escapeHtml(copy.step6Label)}</div>
          ${renderOptionChips('wish', copy)}
        </div>

        <div class="builder-cta-row">
          <button type="button" id="reveal-btn" class="btn btn-primary btn-full">
            ✦ ${escapeHtml(isOnboarding ? copy.revealBtnFirst : copy.revealBtn)}
          </button>
        </div>
      </section>

      ${
        isOnboarding
          ? ''
          : `
      <section class="stage-column" aria-label="${escapeHtml(copy.previewLabel)}">
        <div class="shared-banner ${isReveal && state.isSharedCard ? 'visible' : ''}">
          ✦ ${escapeHtml(copy.sharedBanner)}
        </div>

        <div class="stage-toolbar">
          <div class="stage-toolbar-group">
            <button type="button" id="sound-btn" class="btn btn-ghost ${state.soundOn ? 'active' : ''}">
              ${state.soundOn ? '♫' : '♪'} ${escapeHtml(state.soundOn ? copy.soundOn : copy.soundOff)}
            </button>
            <button type="button" id="shake-btn" class="btn btn-ghost">
              ❄ ${escapeHtml(copy.shakeSnow)}
            </button>
          </div>

          <div class="theme-toggle" role="group" aria-label="Card Edition">
            <button type="button" class="theme-btn ${state.theme === 'light' ? 'active' : ''}" data-theme="light">
              ${escapeHtml(copy.themeLight)}
            </button>
            <button type="button" class="theme-btn ${state.theme === 'dark' ? 'active' : ''}" data-theme="dark">
              ${escapeHtml(copy.themeDark)}
            </button>
          </div>
        </div>

        <div class="card-perspective" id="card-perspective">
          ${renderCardHTML(copy)}
        </div>

        <div class="stage-actions">
          <button type="button" id="download-btn" class="btn btn-primary" ${state.downloading ? 'disabled' : ''}>
            ↓ ${escapeHtml(state.downloading ? copy.downloadingBtn : copy.downloadBtn)}
          </button>
          <button type="button" id="share-btn" class="btn btn-secondary">
            ↗ ${escapeHtml(copy.shareBtn)}
          </button>
          ${
            isReveal
              ? `<button type="button" id="edit-btn" class="btn btn-ghost">
                  ✎ ${escapeHtml(state.isSharedCard ? copy.createOwnBtn : copy.editBtn)}
                </button>`
              : ''
          }
        </div>
      </section>`
      }
    </main>

    ${renderAdminModal(copy)}
  `;

  bindEvents();
  bindCardInternalEvents();
  if (!isOnboarding) {
    mountSnowAndTilt();
    if (state.justRevealed) {
      // Fire radial confetti & 2027 wish icon explosion right when the golden bow unties
      window.setTimeout(() => {
        if (snowController) {
          snowController.burst();
          snowController.shake();
        }
      }, 620);

      window.setTimeout(() => {
        state.justRevealed = false;
        const card = document.getElementById('holiday-card');
        if (card) card.classList.remove('is-revealing');
        document.querySelector('.gift-wrap-overlay')?.remove();
        document.querySelector('.card-reveal-shimmer')?.remove();
      }, 2050);
    }
  }
}

function updateCardOnly() {
  const copy = getCopy();
  const wrapper = document.getElementById('card-perspective');
  if (!wrapper) {
    syncAmbientBackdrop();
    return;
  }

  if (snowController) {
    snowController.destroy();
    snowController = null;
  }

  wrapper.innerHTML = renderCardHTML(copy);
  syncAmbientBackdrop();
  bindCardInternalEvents();
  mountSnowAndTilt();
}

function bindCardInternalEvents() {
  const toggleBtn = document.getElementById('toggle-message-btn');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      state.messageExpanded = !state.messageExpanded;
      updateCardOnly();
    });
  }
}

function mountSnowAndTilt() {
  const canvas = document.getElementById('snow-canvas');
  const card = document.getElementById('holiday-card');
  if (!canvas || !card) return;

  const pal = PLACE_PALETTES[state.place]?.[state.theme] || PLACE_PALETTES.ocean.dark;
  snowController = new SnowAndWishEngine(canvas);
  snowController.configure({
    snowColor: pal.particleColor,
    wish: state.wish,
    isLight: state.theme === 'light',
  });

  const isTouch = window.matchMedia('(pointer: coarse)').matches;
  if (!isTouch) {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `rotateY(${(nx * 6).toFixed(2)}deg) rotateX(${(-ny * 5).toFixed(2)}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateY(0deg) rotateX(0deg)';
    });
  }
}

function bindFirstGestureIntroAudio() {
  if (gestureAutoStartBound) return;
  gestureAutoStartBound = true;

  const kickOff = (e) => {
    // Do not auto-start if the user's very first click is the mute/sound button itself
    if (e.target && e.target.closest && e.target.closest('#sound-btn, #topbar-sound-btn')) return;
    // If clicking a music option directly, that handler will play the genre track
    if (e.target && e.target.closest && e.target.closest('[data-group="music"]')) return;
    maybeStartAmbientMusic(getActiveAudioTrack());
  };

  window.addEventListener('pointerdown', kickOff, { once: true });
}

function bindEvents() {
  bindFirstGestureIntroAudio();

  // Language switch
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      renderApp();
    });
  });

  // Name input
  const nameInput = document.getElementById('name-input');
  if (nameInput) {
    nameInput.addEventListener('focus', () => {
      maybeStartAmbientMusic(getActiveAudioTrack());
    });
    nameInput.addEventListener('input', (e) => {
      state.name = e.target.value;
      const nameHeading = document.querySelector('.card-recipient-name');
      if (nameHeading) {
        nameHeading.textContent = state.name.trim() || getCopy().cardDefaultRecipient;
      }
    });
  }

  // Option chips
  document.querySelectorAll('[data-group]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const group = btn.dataset.group;
      const value = btn.dataset.value;
      state[group] = value;

      if (group === 'music') {
        state.hasPickedMusic = true;
        if (state.soundOn) {
          audioEngine.setTrack(value);
        } else {
          maybeStartAmbientMusic(value);
        }
      } else {
        maybeStartAmbientMusic(getActiveAudioTrack());
      }

      document.querySelectorAll(`[data-group="${group}"]`).forEach((el) => {
        el.classList.toggle('selected', el.dataset.value === value);
      });

      updateCardOnly();
    });
  });

  // Theme switch (Night / Ivory)
  document.querySelectorAll('[data-theme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.theme = btn.dataset.theme;
      document.querySelectorAll('[data-theme]').forEach((el) => {
        el.classList.toggle('active', el.dataset.theme === state.theme);
      });
      updateCardOnly();
    });
  });

  // Sound toggle (both topbar onboarding button and card toolbar button)
  ['sound-btn', 'topbar-sound-btn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.addEventListener('click', () => {
      state.soundOn = audioEngine.toggle(getActiveAudioTrack());
      updateSoundButtonUI();
    });
  });

  // Shake magic button
  const shakeBtn = document.getElementById('shake-btn');
  if (shakeBtn) {
    shakeBtn.addEventListener('click', () => {
      if (snowController) snowController.shake();
      audioEngine.playChime();
    });
  }

  // Reveal full card
  const revealBtn = document.getElementById('reveal-btn');
  if (revealBtn) {
    revealBtn.addEventListener('click', () => {
      if (!state.name.trim()) {
        showToast(getCopy().nameRequiredToast);
        document.getElementById('name-input')?.focus();
        return;
      }
      state.hasRevealedOnce = true;
      state.justRevealed = true;
      state.view = 'reveal';
      state.isSharedCard = false;
      state.messageExpanded = false;
      trackEvent('evento/descubrir-tarjeta', 'Tarjeta descubierta');
      if (typeof audioEngine.playRevealFanfare === 'function') {
        audioEngine.playRevealFanfare();
      } else {
        audioEngine.playChime();
      }
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Edit / Create own
  const editBtn = document.getElementById('edit-btn');
  if (editBtn) {
    editBtn.addEventListener('click', () => {
      if (state.isSharedCard) {
        state.name = '';
        state.isSharedCard = false;
        state.hasPickedMusic = false;
        if (state.soundOn) audioEngine.setTrack('intro');
      }
      state.view = 'builder';
      state.messageExpanded = false;
      renderApp();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Download PNG
  const downloadBtn = document.getElementById('download-btn');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', async () => {
      if (state.downloading) return;
      state.downloading = true;
      const copy = getCopy();
      downloadBtn.disabled = true;
      downloadBtn.textContent = `↓ ${copy.downloadingBtn}`;
      try {
        await exportCardToPNG({ state, copy, runtimeConfig: runtime });
        trackEvent('evento/descargar-png', 'PNG descargado');
        showToast(copy.downloadedToast);
      } catch (err) {
        console.error('PNG export failed:', err);
      } finally {
        state.downloading = false;
        downloadBtn.disabled = false;
        downloadBtn.textContent = `↓ ${copy.downloadBtn}`;
      }
    });
  }

  // Share link
  const shareBtn = document.getElementById('share-btn');
  if (shareBtn) {
    shareBtn.addEventListener('click', async () => {
      const copy = getCopy();
      const shareUrl = buildShareUrl({ includeChoices: true });
      trackEvent('evento/compartir-enlace', 'Enlace compartido');
      if (navigator.share) {
        try {
          await navigator.share({
            title: document.title,
            text: `${copy.cardHeaderSeason}`,
            url: shareUrl,
          });
          return;
        } catch {
          // fallback to clipboard
        }
      }
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast(copy.copiedToast);
      } catch {
        window.prompt('Link:', shareUrl);
      }
    });
  }

  // Admin modal controls (?admin=1)
  const adminModal = document.getElementById('admin-modal');
  if (adminModal) {
    const updateAdminPreview = () => {
      const preview = document.getElementById('admin-url-preview');
      if (preview) {
        preview.textContent = buildShareUrl({
          overrideName: state.adminName || '',
          overrideMode: state.adminMode || runtime.mode,
          overrideLang: state.adminLang || state.lang,
          includeChoices: false,
        });
      }
    };

    document.getElementById('admin-name')?.addEventListener('input', (e) => {
      state.adminName = e.target.value;
      updateAdminPreview();
    });
    document.getElementById('admin-mode')?.addEventListener('change', (e) => {
      state.adminMode = e.target.value;
      updateAdminPreview();
    });
    document.getElementById('admin-lang')?.addEventListener('change', (e) => {
      state.adminLang = e.target.value;
      updateAdminPreview();
    });
    document.getElementById('admin-close-btn')?.addEventListener('click', () => {
      state.adminOpen = false;
      renderApp();
    });
    document.getElementById('admin-copy-btn')?.addEventListener('click', async () => {
      const url = document.getElementById('admin-url-preview')?.textContent || '';
      try {
        await navigator.clipboard.writeText(url);
        showToast(getCopy().copiedToast);
      } catch {
        window.prompt('Link:', url);
      }
    });
  }
}

window.addEventListener('resize', () => {
  if (snowController) snowController.resize();
});

renderApp();
