/**
 * Bespoke SVG landscape artwork (4 places × Dark/Light themes)
 * with integrated illustrated Hobby & Flavor scene props,
 * plus curated UI icons for the builder controls.
 */

export const PLACE_PALETTES = {
  ocean: {
    dark: {
      skyTop: '#061a2b',
      skyMid: '#0d3b52',
      skyBot: '#18727e',
      accent: '#f5cf82',
      accentSoft: 'rgba(245, 207, 130, 0.22)',
      surface: '#081c2b',
      cardBorder: 'rgba(245, 207, 130, 0.34)',
      particleColor: '#faeac2',
      glow: '#2ec4b6',
    },
    light: {
      skyTop: '#bfe6eb',
      skyMid: '#e6f4ef',
      skyBot: '#fcedd4',
      accent: '#146878',
      accentSoft: 'rgba(20, 104, 120, 0.12)',
      surface: '#faf6ee',
      cardBorder: 'rgba(20, 104, 120, 0.22)',
      particleColor: '#c29243',
      glow: '#22a6b3',
    },
  },
  mountains: {
    dark: {
      skyTop: '#0a1124',
      skyMid: '#182848',
      skyBot: '#2f4568',
      accent: '#e9c882',
      accentSoft: 'rgba(233, 200, 130, 0.22)',
      surface: '#0e172c',
      cardBorder: 'rgba(233, 200, 130, 0.34)',
      particleColor: '#ffffff',
      glow: '#6bd4b1',
    },
    light: {
      skyTop: '#d7e2f0',
      skyMid: '#eaedf4',
      skyBot: '#f9f3e7',
      accent: '#2b476e',
      accentSoft: 'rgba(43, 71, 110, 0.12)',
      surface: '#faf6ee',
      cardBorder: 'rgba(43, 71, 110, 0.22)',
      particleColor: '#7b95b8',
      glow: '#4f7cac',
    },
  },
  forest: {
    dark: {
      skyTop: '#071713',
      skyMid: '#102d24',
      skyBot: '#1d4939',
      accent: '#f2ca78',
      accentSoft: 'rgba(242, 202, 120, 0.22)',
      surface: '#0a1d17',
      cardBorder: 'rgba(242, 202, 120, 0.34)',
      particleColor: '#f9e7b8',
      glow: '#e8b959',
    },
    light: {
      skyTop: '#d5e4da',
      skyMid: '#e8efe8',
      skyBot: '#f8f2e4',
      accent: '#1f543f',
      accentSoft: 'rgba(31, 84, 63, 0.12)',
      surface: '#faf6ee',
      cardBorder: 'rgba(31, 84, 63, 0.22)',
      particleColor: '#a38948',
      glow: '#3a7a5c',
    },
  },
  city: {
    dark: {
      skyTop: '#130e24',
      skyMid: '#261b3e',
      skyBot: '#462c52',
      accent: '#f4c977',
      accentSoft: 'rgba(244, 201, 119, 0.22)',
      surface: '#161126',
      cardBorder: 'rgba(244, 201, 119, 0.34)',
      particleColor: '#fae3b0',
      glow: '#e8985e',
    },
    light: {
      skyTop: '#dfd8ea',
      skyMid: '#efe8f0',
      skyBot: '#faf1e4',
      accent: '#59335c',
      accentSoft: 'rgba(89, 51, 92, 0.12)',
      surface: '#faf6ee',
      cardBorder: 'rgba(89, 51, 92, 0.22)',
      particleColor: '#b58a48',
      glow: '#9c5d78',
    },
  },
};

/* ==========================================================================
   Illustrated Hobby Props (centered around 0,0 in ~72x64 coordinate space)
   ========================================================================== */
function renderHobbyProp(hobby) {
  switch (hobby) {
    case 'reading':
      // Open storybook with glowing pages & crimson-gold ribbon bookmark
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="24" rx="34" ry="7" fill="rgba(0,0,0,0.32)"/>
          <!-- Book covers -->
          <path d="M-32 18 L-2 22 L32 18 L28 -4 L0 1 L-28 -4 Z" fill="#8f2d3b" stroke="#f2ca78" stroke-width="1.2"/>
          <!-- Left & right pages -->
          <path d="M-28 14 Q-15 10 -1 16 L-1 -8 Q-14 -14 -26 -10 Z" fill="#fdf6e6"/>
          <path d="M28 14 Q15 10 1 16 L1 -8 Q14 -14 26 -10 Z" fill="#f5ead1"/>
          <!-- Page text lines -->
          <g stroke="#b8a488" stroke-width="1.2" stroke-linecap="round">
            <line x1="-22" y1="-4" x2="-7" y2="-2"/>
            <line x1="-22" y1="1" x2="-7" y2="3"/>
            <line x1="-21" y1="6" x2="-9" y2="8"/>
            <line x1="7" y1="-2" x2="21" y2="-4"/>
            <line x1="7" y1="3" x2="21" y2="1"/>
            <line x1="8" y1="8" x2="19" y2="6"/>
          </g>
          <!-- Golden ribbon bookmark -->
          <path d="M2 -7 L8 -7 L8 22 L5 18 L2 22 Z" fill="#ebc264"/>
          <!-- Tiny sparkle -->
          <path d="M-14 -19 L-12.8 -16 L-9.8 -14.8 L-12.8 -13.6 L-14 -10.6 L-15.2 -13.6 L-18.2 -14.8 L-15.2 -16 Z" fill="#ffe49e"/>
        </g>`;

    case 'travel':
      // Vintage travel suitcase with leather straps, brass clasps & colorful destination stickers
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="25" rx="32" ry="6.5" fill="rgba(0,0,0,0.34)"/>
          <!-- Handle -->
          <path d="M-9 -18 L-9 -24 Q0 -28 9 -24 L9 -18" fill="none" stroke="#6b3e26" stroke-width="3.2" stroke-linecap="round"/>
          <!-- Suitcase body -->
          <rect x="-28" y="-18" width="56" height="40" rx="7" fill="#c77743" stroke="#7a3e1d" stroke-width="1.5"/>
          <!-- Corner guards -->
          <path d="M-28 -11 Q-28 -18 -21 -18 L-18 -18 L-28 -8 Z" fill="#6b3e26"/>
          <path d="M28 -11 Q28 -18 21 -18 L18 -18 L28 -8 Z" fill="#6b3e26"/>
          <path d="M-28 15 Q-28 22 -21 22 L-18 22 L-28 12 Z" fill="#6b3e26"/>
          <path d="M28 15 Q28 22 21 22 L18 22 L28 12 Z" fill="#6b3e26"/>
          <!-- Straps -->
          <rect x="-17" y="-18" width="6" height="40" fill="#6b3e26"/>
          <rect x="11" y="-18" width="6" height="40" fill="#6b3e26"/>
          <!-- Brass buckles -->
          <rect x="-18" y="-2" width="8" height="7" rx="1.5" fill="#f3cd74"/>
          <rect x="10" y="-2" width="8" height="7" rx="1.5" fill="#f3cd74"/>
          <!-- Travel stickers -->
          <circle cx="-2" cy="-6" r="6" fill="#2a9d8f" stroke="#fdf6e6" stroke-width="1"/>
          <rect x="-6" y="5" width="12" height="8" rx="1.5" transform="rotate(-10 0 9)" fill="#e76f51" stroke="#fdf6e6" stroke-width="0.9"/>
          <!-- Luggage tag -->
          <path d="M10 -18 L22 -24 L27 -17 L15 -11 Z" fill="#fae5b0"/>
        </g>`;

    case 'art':
      // Vintage camera & artist brush
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="24" rx="32" ry="6.5" fill="rgba(0,0,0,0.34)"/>
          <!-- Camera body -->
          <rect x="-26" y="-12" width="52" height="33" rx="6" fill="#2c3442" stroke="#d9c6a3" stroke-width="1.3"/>
          <rect x="-26" y="-12" width="52" height="10" rx="4" fill="#d9c6a3"/>
          <!-- Viewfinder bump & shutter -->
          <rect x="-10" y="-19" width="20" height="8" rx="3" fill="#d9c6a3"/>
          <rect x="13" y="-16" width="7" height="4" rx="1.5" fill="#e76f51"/>
          <!-- Lens -->
          <circle cx="0" cy="6" r="12.5" fill="#181f29" stroke="#e8d7b7" stroke-width="2"/>
          <circle cx="0" cy="6" r="8" fill="#224a63"/>
          <circle cx="-3" cy="3" r="2.6" fill="#9de0f0" opacity="0.85"/>
          <!-- Flash -->
          <rect x="-21" y="-9" width="7" height="4" rx="1" fill="#fff4c4"/>
          <!-- Artist paintbrush angled -->
          <line x1="18" y1="22" x2="31" y2="-16" stroke="#b57444" stroke-width="3" stroke-linecap="round"/>
          <path d="M31 -16 Q35 -23 29 -25 Q26 -21 29 -15 Z" fill="#f4b95a"/>
        </g>`;

    case 'cinema':
      // Classic cinema clapperboard & film star
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="25" rx="32" ry="6.5" fill="rgba(0,0,0,0.34)"/>
          <!-- Clapper base -->
          <rect x="-26" y="-6" width="52" height="28" rx="4" fill="#1e2430" stroke="#ebc87e" stroke-width="1.3"/>
          <!-- Top hinged slate -->
          <g transform="rotate(-14 -24 -6)">
            <rect x="-26" y="-16" width="52" height="10" rx="2.5" fill="#f7f2e6"/>
            <polygon points="-18,-16 -10,-16 -14,-6 -22,-6" fill="#1e2430"/>
            <polygon points="-2,-16 6,-16 2,-6 -6,-6" fill="#1e2430"/>
            <polygon points="14,-16 22,-16 18,-6 10,-6" fill="#1e2430"/>
          </g>
          <!-- Slate details -->
          <line x1="-20" y1="4" x2="20" y2="4" stroke="rgba(255,255,255,0.28)" stroke-width="1.2"/>
          <line x1="-20" y1="12" x2="6" y2="12" stroke="rgba(255,255,255,0.24)" stroke-width="1.2"/>
          <path d="M16 9 L17.6 12.6 L21.4 13 L18.5 15.5 L19.3 19.3 L16 17.3 L12.7 19.3 L13.5 15.5 L10.6 13 L14.4 12.6 Z" fill="#f2ca78"/>
        </g>`;

    case 'sports':
      // Stylish vintage bicycle
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="24" rx="34" ry="6" fill="rgba(0,0,0,0.32)"/>
          <!-- Wheels -->
          <circle cx="-18" cy="11" r="12" fill="none" stroke="#f5efe2" stroke-width="2.4"/>
          <circle cx="-18" cy="11" r="2.2" fill="#f2ca78"/>
          <circle cx="18" cy="11" r="12" fill="none" stroke="#f5efe2" stroke-width="2.4"/>
          <circle cx="18" cy="11" r="2.2" fill="#f2ca78"/>
          <!-- Frame -->
          <path d="M-18 11 L-3 11 L8 -7 L-10 -7 Z" fill="none" stroke="#e05a4f" stroke-width="2.6" stroke-linejoin="round"/>
          <line x1="-3" y1="11" x2="-11" y2="-13" stroke="#e05a4f" stroke-width="2.5" stroke-linecap="round"/>
          <line x1="18" y1="11" x2="9" y2="-14" stroke="#e05a4f" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Seat & Handlebars -->
          <line x1="-16" y1="-13" x2="-7" y2="-13" stroke="#6b3e26" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M6 -14 L13 -14 Q17 -14 17 -10" fill="none" stroke="#f2ca78" stroke-width="2.4" stroke-linecap="round"/>
          <!-- Tiny front basket -->
          <rect x="14" y="-11" width="11" height="9" rx="2" fill="#d49b54"/>
        </g>`;

    case 'nature':
      // Terracotta pot with lush botanical leaves & tiny golden bloom
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="25" rx="26" ry="6" fill="rgba(0,0,0,0.32)"/>
          <!-- Leaves -->
          <path d="M0 4 Q-20 -4 -22 -18 Q-6 -18 0 0 Z" fill="#3a8f65"/>
          <path d="M0 4 Q20 -4 22 -18 Q6 -18 0 0 Z" fill="#49a878"/>
          <path d="M0 2 Q-12 -18 -4 -28 Q8 -18 2 2 Z" fill="#5fc08e"/>
          <path d="M0 4 Q12 -15 16 -24 Q4 -20 0 0 Z" fill="#2e7350"/>
          <!-- Golden blossom -->
          <circle cx="-4" cy="-21" r="4.2" fill="#f6d178"/>
          <circle cx="-4" cy="-21" r="1.8" fill="#d97742"/>
          <!-- Terracotta pot -->
          <polygon points="-15,4 15,4 11,23 -11,23" fill="#c96a47"/>
          <rect x="-18" y="0" width="36" height="6" rx="2.5" fill="#de7f5b"/>
          <line x1="-11" y1="13" x2="11" y2="13" stroke="#f2ca78" stroke-width="1.3" opacity="0.75"/>
        </g>`;

    case 'tech':
    default:
      // Sleek luminous game controller
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="24" rx="32" ry="6" fill="rgba(0,0,0,0.34)"/>
          <!-- Controller silhouette -->
          <path d="M-24 -6 Q-28 12 -21 20 Q-16 24 -10 14 L10 14 Q16 24 21 20 Q28 12 24 -6 Q21 -14 10 -13 L-10 -13 Q-21 -14 -24 -6 Z" fill="#242c3e" stroke="#8ad8e8" stroke-width="1.5"/>
          <!-- D-pad -->
          <path d="M-14 -4 V4 M-18 0 H-10" stroke="#f5efe2" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Action buttons -->
          <circle cx="14" cy="-4" r="2.2" fill="#f2ca78"/>
          <circle cx="18" cy="0" r="2.2" fill="#5cd6b3"/>
          <circle cx="14" cy="4" r="2.2" fill="#f27d72"/>
          <circle cx="10" cy="0" r="2.2" fill="#7ec8f2"/>
          <!-- Center glow bar -->
          <rect x="-4" y="-6" width="8" height="2.6" rx="1.3" fill="#7ee8fa"/>
        </g>`;
  }
}

/* ==========================================================================
   Illustrated Flavor Props (centered around 0,0 in ~72x64 coordinate space)
   ========================================================================== */
function renderFlavorProp(flavor) {
  switch (flavor) {
    case 'chocolate':
      // Steaming mug of hot chocolate with marshmallows & cinnamon stick
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="24" rx="28" ry="6" fill="rgba(0,0,0,0.34)"/>
          <!-- Steam wisps -->
          <path d="M-7 -18 Q-11 -25 -6 -31" fill="none" stroke="#fff4dc" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
          <path d="M4 -20 Q0 -27 5 -33" fill="none" stroke="#fff4dc" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
          <!-- Cinnamon stick -->
          <line x1="6" y1="-8" x2="18" y2="-22" stroke="#9e522b" stroke-width="4.2" stroke-linecap="round"/>
          <!-- Mug handle -->
          <path d="M16 -4 Q27 -4 27 5 Q27 14 15 14" fill="none" stroke="#b83b43" stroke-width="4.2" stroke-linecap="round"/>
          <!-- Mug body -->
          <path d="M-18 -8 H17 V12 Q17 22 7 22 H-8 Q-18 22 -18 12 Z" fill="#c9434b"/>
          <ellipse cx="-0.5" cy="-8" rx="17.5" ry="5" fill="#4f2819"/>
          <!-- Marshmallows -->
          <rect x="-11" y="-12" width="8" height="6" rx="2.5" fill="#fffaf0"/>
          <rect x="-1" y="-13" width="8" height="6" rx="2.5" fill="#fff3dc"/>
          <rect x="5" y="-10" width="7" height="5" rx="2" fill="#fffaf0"/>
          <!-- Snowflake accent on mug -->
          <circle cx="-1" cy="7" r="4" fill="none" stroke="#f7d894" stroke-width="1.3" stroke-dasharray="2 2"/>
        </g>`;

    case 'coffee':
      // Specialty coffee cup on saucer with latte art & aroma
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="24" rx="30" ry="6" fill="rgba(0,0,0,0.32)"/>
          <!-- Aroma -->
          <path d="M-4 -18 Q-8 -25 -3 -31" fill="none" stroke="#fff3db" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
          <path d="M5 -19 Q2 -25 6 -31" fill="none" stroke="#fff3db" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
          <!-- Saucer -->
          <ellipse cx="0" cy="20" rx="26" ry="5.5" fill="#efe6d5"/>
          <ellipse cx="0" cy="19" rx="18" ry="3.2" fill="#d9ccb4"/>
          <!-- Handle -->
          <path d="M15 -2 Q25 -2 25 6 Q25 13 14 13" fill="none" stroke="#faf5ea" stroke-width="3.8" stroke-linecap="round"/>
          <!-- Cup -->
          <path d="M-17 -7 H17 L14 13 Q12 20 0 20 Q-12 20 -14 13 Z" fill="#faf5ea"/>
          <!-- Espresso & Latte heart -->
          <ellipse cx="0" cy="-7" rx="17" ry="5" fill="#704224"/>
          <path d="M0 -4 C-5 -7 -5 -10 0 -8 C5 -10 5 -7 0 -4 Z" fill="#f7ead4"/>
          <!-- Coffee beans beside saucer -->
          <ellipse cx="-22" cy="22" rx="4.5" ry="3" transform="rotate(-25 -22 22)" fill="#4a2a17"/>
        </g>`;

    case 'wine':
      // Festive sparkling champagne / wine glass with golden bubbles
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="25" rx="22" ry="5.5" fill="rgba(0,0,0,0.32)"/>
          <!-- Stem & base -->
          <ellipse cx="0" cy="22" rx="13" ry="3.5" fill="#d9e5ed" stroke="#7d90a0" stroke-width="1"/>
          <line x1="0" y1="4" x2="0" y2="22" stroke="#9fb1bf" stroke-width="2.6"/>
          <!-- Glass bowl -->
          <path d="M-13 -22 H13 L11 -5 Q10 6 0 6 Q-10 6 -11 -5 Z" fill="rgba(255,255,255,0.34)" stroke="#8fa3b3" stroke-width="1.6"/>
          <!-- Golden bubbly wine -->
          <path d="M-11 -11 H11 L10 -5 Q9 4 0 4 Q-9 4 -10 -5 Z" fill="#e6a938" opacity="0.94"/>
          <ellipse cx="0" cy="-11" rx="11" ry="2.6" fill="#ffdf82"/>
          <!-- Rising sparkles & bubbles -->
          <circle cx="-3" cy="-5" r="1.4" fill="#fff9e2"/>
          <circle cx="3" cy="-8" r="1.6" fill="#fff9e2"/>
          <circle cx="0" cy="-17" r="1.5" fill="#f5bd42"/>
          <path d="M16 -22 L17.4 -19 L20.4 -17.6 L17.4 -16.2 L16 -13.2 L14.6 -16.2 L11.6 -17.6 L14.6 -19 Z" fill="#f5bd42"/>
        </g>`;

    case 'pastry':
      // Plate with festive gingerbread star & holiday cookies
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="24" rx="33" ry="6.5" fill="rgba(0,0,0,0.32)"/>
          <!-- Porcelain plate -->
          <ellipse cx="0" cy="18" rx="31" ry="9" fill="#faf5ea" stroke="#d9c6a3" stroke-width="1.3"/>
          <ellipse cx="0" cy="17" rx="22" ry="5.5" fill="#efe6d5"/>
          <!-- Star cookie -->
          <path d="M-12 -6 L-8 2 L0 3 L-6 9 L-5 17 L-12 13 L-19 17 L-18 9 L-24 3 L-16 2 Z" fill="#c67d3d" stroke="#fff7e6" stroke-width="1.3"/>
          <!-- Round glazed holiday cookie -->
          <circle cx="11" cy="8" r="11" fill="#b86b35"/>
          <circle cx="11" cy="8" r="8" fill="#fff9ed"/>
          <circle cx="8" cy="6" r="1.5" fill="#d14949"/>
          <circle cx="14" cy="7" r="1.5" fill="#3a8f65"/>
          <circle cx="11" cy="11" r="1.5" fill="#e8b959"/>
          <!-- Holly accent -->
          <circle cx="2" cy="-3" r="2.2" fill="#d14949"/>
          <circle cx="6" cy="-1" r="2" fill="#d14949"/>
        </g>`;

    case 'tea':
      // Cozy spiced winter tea cup with tea tag & star anise
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="24" rx="28" ry="6" fill="rgba(0,0,0,0.32)"/>
          <path d="M-3 -17 Q-7 -24 -2 -30" fill="none" stroke="#fff4dc" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
          <path d="M6 -18 Q2 -24 7 -30" fill="none" stroke="#fff4dc" stroke-width="1.5" stroke-linecap="round" opacity="0.65"/>
          <!-- Handle -->
          <path d="M16 -2 Q25 -2 25 6 Q25 14 14 14" fill="none" stroke="#3c7a62" stroke-width="3.8" stroke-linecap="round"/>
          <!-- Cup -->
          <path d="M-18 -6 H17 V10 Q17 21 0 21 Q-18 21 -18 10 Z" fill="#468c70"/>
          <ellipse cx="-0.5" cy="-6" rx="17.5" ry="4.8" fill="#d4883b"/>
          <!-- Hanging tea bag string & tag -->
          <path d="M-8 -6 L-12 7" stroke="#f7ead4" stroke-width="1.2"/>
          <rect x="-16" y="6" width="8" height="9" rx="1.5" fill="#f7d894"/>
          <!-- Cinnamon / lemon slice -->
          <path d="M2 -6 A7 7 0 0 1 14 -6 Z" fill="#f7c85c"/>
        </g>`;

    case 'gourmet':
      // Festive silver cloche & gourmet serving platter
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="24" rx="34" ry="6.5" fill="rgba(0,0,0,0.34)"/>
          <!-- Platter -->
          <ellipse cx="0" cy="18" rx="32" ry="6.5" fill="#e5d5b3"/>
          <!-- Cloche dome -->
          <path d="M-24 16 A24 23 0 0 1 24 16 Z" fill="#d6dce3" stroke="#f7f9fb" stroke-width="1.4"/>
          <!-- Shine highlight -->
          <path d="M-15 6 A16 15 0 0 1 -3 -3" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
          <!-- Gold knob -->
          <circle cx="0" cy="-10" r="4.2" fill="#f0c669"/>
          <!-- Rosemary sprig beside platter -->
          <path d="M-28 21 Q-20 17 -14 22" fill="none" stroke="#3d8a60" stroke-width="2.2" stroke-linecap="round"/>
          <circle cx="-22" cy="19" r="2" fill="#c9434b"/>
        </g>`;

    case 'fresh':
    default:
      // Refreshing chilled tropical fruit & citrus parfait glass
      return `
        <g class="scene-prop">
          <ellipse cx="0" cy="25" rx="24" ry="5.5" fill="rgba(0,0,0,0.32)"/>
          <!-- Citrus wheel on rim -->
          <circle cx="13" cy="-12" r="9" fill="#f7a83b" stroke="#ffe599" stroke-width="1.5"/>
          <line x1="13" y1="-20" x2="13" y2="-4" stroke="#fff6d6" stroke-width="1"/>
          <line x1="5" y1="-12" x2="21" y2="-12" stroke="#fff6d6" stroke-width="1"/>
          <!-- Mint leaf -->
          <path d="M-6 -14 Q-15 -22 -4 -26 Q2 -20 -4 -12 Z" fill="#46b078"/>
          <!-- Glass stem & bowl -->
          <ellipse cx="0" cy="22" rx="12" ry="3.2" fill="#eef6f9" opacity="0.9"/>
          <line x1="0" y1="8" x2="0" y2="22" stroke="#eef6f9" stroke-width="2.8"/>
          <path d="M-16 -12 H16 L12 4 Q9 11 0 11 Q-9 11 -12 4 Z" fill="rgba(255,255,255,0.28)" stroke="#ffffff" stroke-width="1.5"/>
          <!-- Sorbet / berry layers -->
          <path d="M-13 -4 H13 L11 4 Q8 9 0 9 Q-8 9 -11 4 Z" fill="#f27970"/>
          <circle cx="-4" cy="-9" r="5.5" fill="#ffe18c"/>
          <circle cx="4" cy="-8" r="5" fill="#f59a8c"/>
          <circle cx="0" cy="-13" r="3" fill="#c9364e"/>
        </g>`;
  }
}

export function renderLandscapeSVG(place, theme = 'dark', props = {}) {
  const isLight = theme === 'light';
  const pal = PLACE_PALETTES[place]?.[theme] || PLACE_PALETTES.mountains.dark;
  const uid = `sc-${place}-${theme}`;
  const { hobby, flavor } = props;

  const propsLayer = `
    <g class="scene-props-layer">
      ${
        hobby
          ? `
        <g transform="translate(76, 204) scale(0.98)">
          ${renderHobbyProp(hobby)}
        </g>`
          : ''
      }
      ${
        flavor
          ? `
        <g transform="translate(444, 204) scale(0.98)">
          ${renderFlavorProp(flavor)}
        </g>`
          : ''
      }
    </g>
  `;

  const stars = isLight
    ? `
      <g opacity="0.52" fill="#b89347">
        <circle cx="52" cy="36" r="1.4"/><circle cx="112" cy="24" r="1.8"/><circle cx="185" cy="42" r="1.3"/>
        <circle cx="268" cy="26" r="1.7"/><circle cx="332" cy="48" r="1.4"/><circle cx="408" cy="30" r="1.8"/>
        <circle cx="460" cy="56" r="1.3"/>
      </g>`
    : `
      <g class="scene-stars" fill="#fff7df">
        <circle cx="42" cy="30" r="1.4" opacity="0.85"/><circle cx="94" cy="18" r="1.9" opacity="0.9"/>
        <circle cx="148" cy="44" r="1.1" opacity="0.7"/><circle cx="204" cy="22" r="1.6" opacity="0.85"/>
        <circle cx="262" cy="36" r="1.2" opacity="0.75"/><circle cx="318" cy="19" r="2" opacity="0.95"/>
        <circle cx="378" cy="42" r="1.3" opacity="0.8"/><circle cx="436" cy="25" r="1.7" opacity="0.9"/>
        <circle cx="478" cy="52" r="1.2" opacity="0.7"/><circle cx="72" cy="64" r="1.1" opacity="0.6"/>
        <path d="M164 26 L166 31 L171 33 L166 35 L164 40 L162 35 L157 33 L162 31 Z" fill="#f7dda0" opacity="0.9"/>
        <path d="M358 24 L359.5 28 L363.5 29.5 L359.5 31 L358 35 L356.5 31 L352.5 29.5 L356.5 28 Z" fill="#f7dda0" opacity="0.85"/>
      </g>`;

  // ========================================================================
  // 1. PARADISE BEACH (Mar — Playa paradisíaca)
  // ========================================================================
  if (place === 'ocean') {
    const seaFar = isLight ? '#2da5b5' : '#0f5c6e';
    const seaMid = isLight ? '#48c3c9' : '#168391';
    const seaShore = isLight ? '#8de0db' : '#26a9b0';
    const sandBack = isLight ? '#f4d9a6' : '#c79e65';
    const sandFront = isLight ? '#edd097' : '#a8814f';
    const palmDark = isLight ? '#236b4f' : '#0e3d30';
    const palmMid = isLight ? '#2f8562' : '#185442';
    const trunk = isLight ? '#8a5d3b' : '#4a2e1d';
    const orb = isLight ? '#ffd67d' : '#fff0be';

    return `
    <svg class="landscape-svg" viewBox="0 0 520 255" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${pal.skyTop}"/>
          <stop offset="56%" stop-color="${pal.skyMid}"/>
          <stop offset="100%" stop-color="${pal.skyBot}"/>
        </linearGradient>
        <radialGradient id="${uid}-orb" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="${orb}" stop-opacity="0.7"/>
          <stop offset="100%" stop-color="${orb}" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="520" height="255" fill="url(#${uid}-sky)"/>
      ${stars}

      <!-- Tropical sun / glowing full moon over horizon -->
      <circle cx="260" cy="112" r="68" fill="url(#${uid}-orb)"/>
      <circle cx="260" cy="112" r="24" fill="${orb}"/>

      <!-- Distant paradise islet -->
      <path d="M320 134 Q368 112 418 134 Z" fill="${isLight ? '#5ca8a4' : '#0f4454'}" opacity="0.72"/>

      <!-- Crystal turquoise ocean layers -->
      <rect x="0" y="132" width="520" height="62" fill="${seaFar}"/>
      <path d="M0 150 Q130 140 260 150 T520 148 L520 205 L0 205 Z" fill="${seaMid}"/>
      <path d="M0 168 Q130 156 260 168 T520 164 L520 212 L0 212 Z" fill="${seaShore}"/>

      <!-- Shimmering golden reflection on turquoise water -->
      <g fill="${orb}" opacity="0.62">
        <rect x="230" y="138" width="60" height="2.6" rx="1.3"/>
        <rect x="240" y="146" width="40" height="2.2" rx="1.1"/>
        <rect x="224" y="155" width="72" height="2.4" rx="1.2"/>
        <rect x="244" y="164" width="34" height="2" rx="1"/>
      </g>

      <!-- Gentle white sea foam & golden paradise sand beach -->
      <path d="M0 184 Q145 168 265 182 T520 176 L520 255 L0 255 Z" fill="#fffaf0" opacity="0.82"/>
      <path d="M0 190 Q145 174 265 188 T520 182 L520 255 L0 255 Z" fill="${sandBack}"/>
      <path d="M0 212 Q180 198 340 212 T520 206 L520 255 L0 255 Z" fill="${sandFront}"/>

      <!-- Starfish resting on warm sand -->
      <path d="M256 210 L259 216 L266 217 L261 221 L262 228 L256 224 L250 228 L251 221 L246 217 L253 216 Z" fill="#e76f51" opacity="0.88"/>

      <!-- Left paradise palm tree leaning gently toward the water -->
      <g>
        <path d="M22 216 Q38 148 92 84" fill="none" stroke="${trunk}" stroke-width="11" stroke-linecap="round"/>
        <path d="M22 216 Q38 148 92 84" fill="none" stroke="#c28e5d" stroke-width="2" stroke-dasharray="4 7" opacity="0.45"/>
        <!-- Palm fronds -->
        <path d="M92 84 Q50 62 12 88 Q52 80 92 84 Z" fill="${palmDark}"/>
        <path d="M92 84 Q42 92 16 122 Q54 102 92 84 Z" fill="${palmMid}"/>
        <path d="M92 84 Q88 42 54 32 Q78 58 92 84 Z" fill="${palmMid}"/>
        <path d="M92 84 Q124 44 162 56 Q124 64 92 84 Z" fill="${palmDark}"/>
        <path d="M92 84 Q138 74 168 104 Q130 90 92 84 Z" fill="${palmMid}"/>
        <path d="M92 84 Q112 104 128 134 Q108 112 92 84 Z" fill="${palmDark}"/>
        <!-- Subtle holiday fairy lights on palm -->
        <g fill="#ffe694">
          <circle cx="52" cy="76" r="2.2"/><circle cx="72" cy="78" r="2"/><circle cx="122" cy="64" r="2.2"/>
          <circle cx="136" cy="84" r="2.2"/><circle cx="110" cy="108" r="2"/>
        </g>
      </g>

      <!-- Right paradise palm tree -->
      <g>
        <path d="M498 214 Q478 152 426 94" fill="none" stroke="${trunk}" stroke-width="10" stroke-linecap="round"/>
        <path d="M426 94 Q468 72 508 98 Q466 90 426 94 Z" fill="${palmDark}"/>
        <path d="M426 94 Q476 104 502 132 Q466 112 426 94 Z" fill="${palmMid}"/>
        <path d="M426 94 Q432 52 466 44 Q442 68 426 94 Z" fill="${palmMid}"/>
        <path d="M426 94 Q394 56 356 68 Q396 76 426 94 Z" fill="${palmDark}"/>
        <path d="M426 94 Q380 86 352 114 Q390 100 426 94 Z" fill="${palmMid}"/>
        <g fill="#ffe694">
          <circle cx="388" cy="74" r="2.2"/><circle cx="378" cy="96" r="2"/><circle cx="464" cy="86" r="2.2"/>
        </g>
      </g>

      ${propsLayer}
    </svg>`;
  }

  // ========================================================================
  // 2. MOUNTAINS
  // ========================================================================
  if (place === 'mountains') {
    const peakBack = isLight ? '#9eb2c9' : '#1b2c4a';
    const peakMid = isLight ? '#6e89a8' : '#14223b';
    const peakFront = isLight ? '#3c5878' : '#0e192d';
    const snow = isLight ? '#ffffff' : '#dbe7f5';
    const cabin = isLight ? '#5c3b28' : '#2c1e18';

    return `
    <svg class="landscape-svg" viewBox="0 0 520 255" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${pal.skyTop}"/>
          <stop offset="55%" stop-color="${pal.skyMid}"/>
          <stop offset="100%" stop-color="${pal.skyBot}"/>
        </linearGradient>
        <linearGradient id="${uid}-aurora" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0%" stop-color="#69d2b0" stop-opacity="0"/>
          <stop offset="35%" stop-color="#7be0c3" stop-opacity="${isLight ? '0.2' : '0.32'}"/>
          <stop offset="70%" stop-color="#f0d28b" stop-opacity="${isLight ? '0.18' : '0.24'}"/>
          <stop offset="100%" stop-color="#7be0c3" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <rect width="520" height="255" fill="url(#${uid}-sky)"/>
      ${stars}
      <path d="M20 74 Q145 20 265 56 T505 38 L505 76 Q375 96 255 76 T20 98 Z" fill="url(#${uid}-aurora)"/>

      <polygon points="-10,205 92,84 190,205" fill="${peakBack}"/>
      <polygon points="120,205 256,64 388,205" fill="${peakBack}"/>
      <polygon points="310,205 438,88 540,205" fill="${peakBack}"/>

      <polygon points="92,84 68,111 82,107 92,115 104,106 116,112" fill="${snow}" opacity="0.88"/>
      <polygon points="256,64 224,99 242,94 256,105 270,94 288,100" fill="${snow}" opacity="0.92"/>
      <polygon points="438,88 414,113 428,110 438,118 450,109 462,114" fill="${snow}" opacity="0.88"/>

      <polygon points="-20,220 154,116 318,220" fill="${peakMid}"/>
      <polygon points="225,220 382,118 540,220" fill="${peakMid}"/>

      <path d="M0 186 Q130 166 260 188 T520 180 L520 255 L0 255 Z" fill="${peakFront}"/>
      <path d="M0 202 Q140 184 280 204 T520 198 L520 255 L0 255 Z" fill="${snow}" opacity="${isLight ? '0.88' : '0.16'}"/>

      <!-- Cozy A-frame alpine chalet -->
      <g transform="translate(232, 144)">
        <path d="M44 10 Q48 2 44 -5 Q40 -12 47 -18" fill="none" stroke="${snow}" stroke-width="2" stroke-linecap="round" opacity="0.45"/>
        <rect x="40" y="10" width="7" height="16" fill="${cabin}"/>
        <polygon points="28,2 56,48 0,48" fill="${cabin}"/>
        <polygon points="28,0 59,48 53,48 28,8 3,48 -3,48" fill="${snow}" opacity="0.9"/>
        <polygon points="28,16 39,34 17,34" fill="#ffd97d"/>
        <rect x="21" y="36" width="14" height="12" rx="1" fill="#ffbe55"/>
        <line x1="28" y1="16" x2="28" y2="48" stroke="${cabin}" stroke-width="1.6"/>
        <line x1="17" y1="34" x2="39" y2="34" stroke="${cabin}" stroke-width="1.6"/>
      </g>

      <g fill="${isLight ? '#2b475c' : '#0b1526'}">
        <polygon points="132,194 144,158 156,194"/>
        <polygon points="362,194 374,156 386,194"/>
      </g>

      ${propsLayer}
    </svg>`;
  }

  // ========================================================================
  // 3. FOREST
  // ========================================================================
  if (place === 'forest') {
    const backTree = isLight ? '#6f9c82' : '#12362a';
    const midTree = isLight ? '#487a60' : '#0d291f';
    const frontTree = isLight ? '#28523d' : '#081b15';
    const ground = isLight ? '#eef3ea' : '#0e281f';

    return `
    <svg class="landscape-svg" viewBox="0 0 520 255" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${pal.skyTop}"/>
          <stop offset="55%" stop-color="${pal.skyMid}"/>
          <stop offset="100%" stop-color="${pal.skyBot}"/>
        </linearGradient>
        <radialGradient id="${uid}-glow" cx="50%" cy="62%" r="42%">
          <stop offset="0%" stop-color="#f6ca6f" stop-opacity="${isLight ? '0.32' : '0.42'}"/>
          <stop offset="100%" stop-color="#f6ca6f" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="520" height="255" fill="url(#${uid}-sky)"/>
      ${stars}
      <circle cx="260" cy="148" r="120" fill="url(#${uid}-glow)"/>

      <g fill="${backTree}">
        <polygon points="10,196 46,96 82,196"/><polygon points="94,196 128,88 162,196"/>
        <polygon points="190,196 224,100 258,196"/><polygon points="274,196 312,92 350,196"/>
        <polygon points="366,196 404,98 442,196"/><polygon points="444,196 486,86 526,196"/>
      </g>

      <g fill="${midTree}">
        <polygon points="-15,208 30,104 75,208"/><polygon points="120,208 166,112 212,208"/>
        <polygon points="310,208 358,108 406,208"/><polygon points="424,208 470,118 516,208"/>
      </g>

      <path d="M34 136 Q100 166 166 138 Q260 176 358 136 Q418 162 474 142" fill="none" stroke="#e9c472" stroke-width="1.2" opacity="0.72"/>
      <g fill="#ffe294">
        <circle cx="66" cy="148" r="2.6"/><circle cx="100" cy="153" r="3"/><circle cx="136" cy="148" r="2.5"/>
        <circle cx="206" cy="152" r="2.8"/><circle cx="260" cy="158" r="3.4"/><circle cx="314" cy="151" r="2.8"/>
        <circle cx="394" cy="147" r="2.5"/><circle cx="434" cy="150" r="2.8"/>
      </g>

      <g transform="translate(260, 88)">
        <polygon points="0,0 22,38 -22,38" fill="${frontTree}"/>
        <polygon points="0,22 30,68 -30,68" fill="${frontTree}"/>
        <polygon points="0,48 38,104 -38,104" fill="${frontTree}"/>
        <path d="M0 -8 L2.5 -1 L9.5 -1 L3.8 3.5 L6 10.5 L0 6.2 L-6 10.5 L-3.8 3.5 L-9.5 -1 L-2.5 -1 Z" fill="#ffd97d"/>
        <circle cx="-8" cy="30" r="2.4" fill="#ffe49e"/><circle cx="10" cy="40" r="2.2" fill="#ff9f7f"/>
        <circle cx="-14" cy="58" r="2.5" fill="#ffe49e"/><circle cx="6" cy="64" r="2.5" fill="#ffe49e"/>
        <circle cx="-20" cy="84" r="2.6" fill="#ff9f7f"/><circle cx="16" cy="82" r="2.6" fill="#ffe49e"/>
        <circle cx="0" cy="88" r="2.4" fill="#ffe49e"/>
      </g>

      <path d="M0 194 Q135 182 260 196 T520 190 L520 255 L0 255 Z" fill="${ground}"/>

      ${propsLayer}
    </svg>`;
  }

  // ========================================================================
  // 4. CITY
  // ========================================================================
  const bBack = isLight ? '#9d8fb0' : '#201836';
  const bFront = isLight ? '#5c4b70' : '#130e24';
  const win = isLight ? '#fff1bd' : '#ffda85';
  const ground = isLight ? '#ede5ec' : '#0e0a1b';

  return `
  <svg class="landscape-svg" viewBox="0 0 520 255" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
      <linearGradient id="${uid}-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${pal.skyTop}"/>
        <stop offset="56%" stop-color="${pal.skyMid}"/>
        <stop offset="100%" stop-color="${pal.skyBot}"/>
      </linearGradient>
      <radialGradient id="${uid}-cityglow" cx="50%" cy="85%" r="55%">
        <stop offset="0%" stop-color="#f2b96d" stop-opacity="${isLight ? '0.28' : '0.35'}"/>
        <stop offset="100%" stop-color="#f2b96d" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="520" height="255" fill="url(#${uid}-sky)"/>
    ${stars}
    <rect width="520" height="255" fill="url(#${uid}-cityglow)"/>

    <g fill="${bBack}">
      <rect x="18" y="102" width="44" height="106"/>
      <rect x="86" y="76" width="54" height="132"/>
      <polygon points="113,52 126,76 100,76"/>
      <rect x="172" y="92" width="48" height="116"/>
      <rect x="296" y="72" width="58" height="136"/>
      <rect x="378" y="96" width="46" height="112"/>
      <rect x="444" y="82" width="56" height="126"/>
    </g>

    <g fill="${bFront}">
      <rect x="0" y="124" width="58" height="88"/>
      <rect x="52" y="108" width="60" height="104"/>
      <rect x="132" y="116" width="66" height="96"/>
      <rect x="322" y="112" width="68" height="100"/>
      <rect x="404" y="122" width="58" height="90"/>
      <rect x="466" y="106" width="54" height="106"/>
    </g>

    <g fill="${win}" opacity="0.88">
      <rect x="14" y="136" width="6" height="8" rx="1"/><rect x="28" y="136" width="6" height="8" rx="1"/>
      <rect x="14" y="152" width="6" height="8" rx="1"/><rect x="40" y="152" width="6" height="8" rx="1"/>
      <rect x="64" y="120" width="7" height="9" rx="1"/><rect x="80" y="120" width="7" height="9" rx="1"/>
      <rect x="96" y="138" width="7" height="9" rx="1"/><rect x="64" y="154" width="7" height="9" rx="1"/>
      <rect x="146" y="130" width="8" height="8" rx="1"/><rect x="164" y="130" width="8" height="8" rx="1"/>
      <rect x="146" y="148" width="8" height="8" rx="1"/><rect x="180" y="148" width="8" height="8" rx="1"/>
      <rect x="336" y="126" width="7" height="9" rx="1"/><rect x="352" y="126" width="7" height="9" rx="1"/>
      <rect x="368" y="144" width="7" height="9" rx="1"/><rect x="336" y="160" width="7" height="9" rx="1"/>
      <rect x="418" y="136" width="7" height="8" rx="1"/><rect x="434" y="152" width="7" height="8" rx="1"/>
      <rect x="480" y="120" width="7" height="9" rx="1"/><rect x="496" y="138" width="7" height="9" rx="1"/>
    </g>

    <g transform="translate(260, 120)">
      <polygon points="0,0 24,78 -24,78" fill="${isLight ? '#2e6149' : '#143c2e'}"/>
      <path d="M0 -8 L2.2 -1.5 L8.8 -1.5 L3.5 2.5 L5.5 9 L0 5 L-5.5 9 L-3.5 2.5 L-8.8 -1.5 L-2.2 -1.5 Z" fill="#ffe184"/>
      <circle cx="-6" cy="24" r="2.2" fill="#ffe599"/><circle cx="8" cy="34" r="2.2" fill="#ff9f87"/>
      <circle cx="-11" cy="48" r="2.4" fill="#ffe599"/><circle cx="10" cy="54" r="2.4" fill="#ffe599"/>
      <circle cx="0" cy="64" r="2.5" fill="#ff9f87"/>
    </g>

    <rect x="0" y="198" width="520" height="57" fill="${ground}"/>
    <g fill="#ffd97d" opacity="0.55">
      <circle cx="152" cy="196" r="4"/><circle cx="368" cy="196" r="4"/>
    </g>

    ${propsLayer}
  </svg>`;
}

const ICONS = {
  // Music
  jazz: '<path d="M15 4v11.5a3.5 3.5 0 1 1-2-3.15V6.5l-6 1.5v9.5a3.5 3.5 0 1 1-2-3.15V6l10-2Z"/>',
  rock: '<path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z"/>',
  pop: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/><path d="M12 4v2.5M12 17.5V20"/>',
  classical: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v8M11 5v8M15 5v8M9 13v6M15 13v6"/>',
  latin: '<path d="M12 3a6 6 0 0 0-6 6c0 4 4 7 6 12 2-5 6-8 6-12a6 6 0 0 0-6-6Z"/><circle cx="12" cy="9" r="2"/>',
  lofi: '<path d="M4 14v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/>',
  acoustic: '<path d="M16.5 3.5 20.5 7.5 14 14a4.5 4.5 0 1 1-4-4l6.5-6.5Z"/><circle cx="9.5" cy="14.5" r="1.5"/>',

  // Hobbies
  reading: '<path d="M4 6.5A2.5 2.5 0 0 1 6.5 4H12v15H6.5A2.5 2.5 0 0 0 4 21V6.5Z"/><path d="M20 6.5A2.5 2.5 0 0 0 17.5 4H12v15h5.5a2.5 2.5 0 0 1 2.5 2V6.5Z"/>',
  travel: '<rect x="5" y="7" width="14" height="13" rx="2.5"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M9 7v13M15 7v13"/>',
  art: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><circle cx="12" cy="12.5" r="3.5"/><path d="M8.5 6 10 4h4l1.5 2"/>',
  cinema: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9.5h4M3 14.5h4M17 9.5h4M17 14.5h4"/>',
  sports: '<circle cx="6.5" cy="16.5" r="3.5"/><circle cx="17.5" cy="16.5" r="3.5"/><path d="M6.5 16.5 11 9h4l2.5 7.5M11 9l-1-3h3"/>',
  nature: '<path d="M12 20V11"/><path d="M12 13c-5 0-7-3.5-7-8 4.5 0 7 2.5 7 8Z"/><path d="M12 11c5 0 7-3 7-7-4.5 0-7 2-7 7Z"/>',
  tech: '<rect x="3" y="7" width="18" height="10" rx="4"/><path d="M8 10v4M6 12h4"/><circle cx="15.5" cy="11" r="1" fill="currentColor"/><circle cx="17.5" cy="13" r="1" fill="currentColor"/>',

  // Places
  ocean: '<path d="M2 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M9 15c0-4 2-7 5-9"/><path d="M14 6c-3-1-6 0-7 2M14 6c3-1 5 0 6 2M14 6c2 1 3 3 3 5"/>',
  mountains: '<path d="M2 19 9 7l5 8 3-4 5 8H2Z"/><path d="M6.6 11 9 12.5 11.2 10.7"/>',
  forest: '<path d="M12 3 6.5 11h3L5 17h14l-4.5-6h3L12 3Z"/><path d="M12 17v4"/>',
  city: '<path d="M4 20V9l5-3v14M9 20V4h6v16M15 20v-9l5 2v7M2 20h20"/>',

  // Flavors
  chocolate: '<path d="M5 10h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5v-5Z"/><path d="M16 11h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M8 6c0-1 1-1.5 1-2.5M12 6c0-1 1-1.5 1-2.5"/>',
  coffee: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M4 21h14"/>',
  wine: '<path d="M8 3h8l-1 6a4 4 0 0 1-6 0L8 3Z"/><path d="M12 13v7M8.5 20h7"/>',
  pastry: '<circle cx="12" cy="12" r="8"/><circle cx="9.5" cy="9.5" r="1" fill="currentColor"/><circle cx="14.5" cy="10.5" r="1" fill="currentColor"/><circle cx="11" cy="14.5" r="1" fill="currentColor"/><circle cx="14.5" cy="14.5" r="0.8" fill="currentColor"/>',
  tea: '<path d="M5 10h12v4a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5v-4Z"/><path d="M17 11h1.5a2 2 0 0 1 0 4H17"/><path d="M11 10V6l3-2"/>',
  gourmet: '<path d="M4 16h16"/><path d="M5 16a7 7 0 0 1 14 0"/><path d="M12 9V7"/><circle cx="12" cy="6" r="1"/>',
  fresh: '<circle cx="12" cy="13" r="6.5"/><path d="M12 6.5c0-2 1.5-3.5 3.5-3.5"/><path d="M12 13V9M12 13l3 2.5M12 13l-3 2.5"/>',

  // Wishes
  love: '<path d="M12 20s-7-4.5-8.5-9A4.8 4.8 0 0 1 12 6.8 4.8 4.8 0 0 1 20.5 11C19 15.5 12 20 12 20Z"/>',
  projects: '<path d="M12 3 14.5 9.5 21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/>',
  adventures: '<rect x="5" y="7" width="14" height="13" rx="2.5"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M9 7v13M15 7v13"/>',
  peace: '<circle cx="12" cy="12" r="8"/><path d="M8.5 13.5c1.2 1.8 5.8 1.8 7 0"/><circle cx="9.5" cy="10" r="0.8" fill="currentColor"/><circle cx="14.5" cy="10" r="0.8" fill="currentColor"/>',
  surprise: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
};

export function renderIcon(key, className = 'icon') {
  const path = ICONS[key] || ICONS.projects;
  return `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
}
