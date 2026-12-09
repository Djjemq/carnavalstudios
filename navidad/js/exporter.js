/**
 * High-resolution 1080x1350 PNG card renderer using Canvas 2D.
 * Includes the landscape + illustrated hobby & flavor props, falling snow + 2027 wish icons,
 * purposeful trilingual copy, and either "Familia Menendez" or Carnaval Studios PNG logo.
 */

import { PLACE_PALETTES, renderLandscapeSVG } from './scenes.js';
import { drawWishIcon } from './wishParticles.js';

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function exportCardToPNG({ state, copy, runtimeConfig }) {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  const isLight = state.theme === 'light';
  const pal = PLACE_PALETTES[state.place]?.[state.theme] || PLACE_PALETTES.ocean.dark;

  // 1. Base surface
  ctx.fillStyle = pal.surface;
  ctx.fillRect(0, 0, W, H);

  // 2. Render exact SVG landscape + Hobby & Flavor props on top section
  const sceneH = 530;
  const rawSvg = renderLandscapeSVG(state.place, state.theme, {
    hobby: state.hobby,
    flavor: state.flavor,
  }).replace('<svg ', `<svg width="${W}" height="${sceneH}" `);

  const svgUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(rawSvg)}`;
  try {
    const sceneImg = await loadImage(svgUrl);
    ctx.drawImage(sceneImg, 0, 0, W, sceneH);
  } catch {
    const fallbackGrad = ctx.createLinearGradient(0, 0, 0, sceneH);
    fallbackGrad.addColorStop(0, pal.skyTop);
    fallbackGrad.addColorStop(1, pal.surface);
    ctx.fillStyle = fallbackGrad;
    ctx.fillRect(0, 0, W, sceneH);
  }

  // Smooth fade from landscape into card surface
  const fadeGrad = ctx.createLinearGradient(0, sceneH - 110, 0, sceneH + 4);
  fadeGrad.addColorStop(0, 'rgba(0,0,0,0)');
  fadeGrad.addColorStop(1, pal.surface);
  ctx.fillStyle = fadeGrad;
  ctx.fillRect(0, sceneH - 110, W, 118);

  // 3. Snowflakes & falling 2027 wish icons around the card
  ctx.save();
  for (let i = 0; i < 42; i += 1) {
    const sx = ((i * 197) % (W - 80)) + 40;
    const sy = ((i * 311) % (H - 120)) + 40;
    const sr = 1.6 + (i % 4) * 0.9;
    ctx.globalAlpha = isLight ? 0.28 : 0.34;
    ctx.fillStyle = pal.particleColor;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const wishSpots = [
    [110, 140, 26, -0.22],
    [955, 165, 28, 0.25],
    [220, 290, 22, 0.14],
    [870, 310, 24, -0.18],
    [102, 650, 26, 0.2],
    [975, 690, 24, -0.25],
    [124, 920, 24, -0.15],
    [945, 960, 28, 0.18],
    [290, 125, 20, -0.1],
    [775, 130, 22, 0.16],
    [165, 1080, 22, 0.12],
    [910, 1090, 22, -0.14],
  ];
  wishSpots.forEach(([wx, wy, wsize, wrot]) => {
    drawWishIcon(ctx, state.wish, wx, wy, wsize, wrot, isLight, 0.65);
  });

  // 4. Editorial inner border frame
  ctx.save();
  drawRoundedRect(ctx, 28, 28, W - 56, H - 56, 32);
  ctx.strokeStyle = pal.cardBorder;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.restore();

  // 5. Season pill at top
  ctx.save();
  ctx.font = '700 18px "Plus Jakarta Sans", -apple-system, sans-serif';
  const seasonText = copy.cardHeaderSeason;
  const pillW = Math.min(W - 140, ctx.measureText(seasonText).width + 64);
  const pillX = (W - pillW) / 2;
  const pillY = 58;
  drawRoundedRect(ctx, pillX, pillY, pillW, 46, 23);
  ctx.fillStyle = isLight ? 'rgba(250, 246, 238, 0.86)' : 'rgba(10, 15, 26, 0.56)';
  ctx.fill();
  ctx.strokeStyle = isLight ? 'rgba(31, 36, 44, 0.16)' : 'rgba(255, 240, 204, 0.32)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = isLight ? '#2c313a' : '#fae8be';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(seasonText, W / 2, pillY + 24);
  ctx.restore();

  // 6. Recipient Heading
  const recipient = (state.name || '').trim() || copy.cardDefaultRecipient;
  let y = 598;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '600 22px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillStyle = pal.accent;
  ctx.fillText(copy.cardGreetingPrefix.toUpperCase(), W / 2, y);

  y += 80;
  const nameFontSize = recipient.length > 18 ? 68 : 88;
  ctx.font = `600 ${nameFontSize}px "Cormorant Garamond", Georgia, serif`;
  ctx.fillStyle = isLight ? '#1f242c' : '#f8f3e7';
  const nameLines = wrapText(ctx, recipient, W - 180).slice(0, 2);
  nameLines.forEach((line, idx) => {
    ctx.fillText(line, W / 2, y + idx * (nameFontSize * 1.05));
  });
  y += (nameLines.length - 1) * (nameFontSize * 1.05) + 64;

  // 7. Purpose-driven Personalized Message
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
    isClient: runtimeConfig.isClient,
  });

  // 1) Golden 2027 Wish first (festive Fraunces)
  ctx.font = '600 42px "Fraunces", Georgia, serif';
  ctx.fillStyle = isLight ? '#9a6c1c' : '#f3ce7e';
  const closingLines = wrapText(ctx, closing, W - 200);
  closingLines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += 54;
  });

  // 2) Full personalized message underneath
  y += 22;
  ctx.font = '400 28px "Plus Jakarta Sans", -apple-system, sans-serif';
  ctx.fillStyle = isLight ? 'rgba(31, 36, 44, 0.84)' : 'rgba(248, 243, 231, 0.9)';
  const openingLines = wrapText(ctx, opening, W - 200);
  openingLines.forEach((line) => {
    ctx.fillText(line, W / 2, y);
    y += 43;
  });

  // 8. Footer Divider + Signature or Client PNG Logo on the side
  const footerLineY = 1152;
  ctx.strokeStyle = pal.cardBorder;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(88, footerLineY);
  ctx.lineTo(W - 88, footerLineY);
  ctx.stroke();

  if (runtimeConfig.isClient) {
    ctx.textAlign = 'left';
    ctx.font = '500 22px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.fillStyle = isLight ? 'rgba(31, 36, 44, 0.74)' : 'rgba(248, 243, 231, 0.78)';
    ctx.fillText(copy.signoffClientPrefix, 88, footerLineY + 72);

    const logoSrc = isLight ? runtimeConfig.logos.lightBg : runtimeConfig.logos.darkBg;
    try {
      const logoImg = await loadImage(logoSrc);
      const maxLogoH = 68;
      const maxLogoW = 300;
      const ratio = Math.min(maxLogoW / logoImg.naturalWidth, maxLogoH / logoImg.naturalHeight);
      const lw = logoImg.naturalWidth * ratio;
      const lh = logoImg.naturalHeight * ratio;
      ctx.drawImage(logoImg, W - 88 - lw, footerLineY + 66 - lh / 2, lw, lh);
    } catch {
      ctx.textAlign = 'right';
      ctx.font = '600 32px "Plus Jakarta Sans", -apple-system, sans-serif';
      ctx.fillStyle = isLight ? '#1f242c' : '#f8f3e7';
      ctx.fillText(runtimeConfig.clientName, W - 88, footerLineY + 74);
    }
  } else {
    ctx.textAlign = 'center';
    ctx.font = '500 22px "Plus Jakarta Sans", -apple-system, sans-serif';
    ctx.fillStyle = isLight ? 'rgba(31, 36, 44, 0.72)' : 'rgba(248, 243, 231, 0.74)';
    ctx.fillText(copy.signoffPersonalPrefix, W / 2, footerLineY + 54);

    ctx.font = '600 46px "Cormorant Garamond", Georgia, serif';
    ctx.fillStyle = pal.accent;
    ctx.fillText(runtimeConfig.personalSignature, W / 2, footerLineY + 108);
  }

  // Trigger download
  const safeName =
    recipient
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || 'navidad';

  const link = document.createElement('a');
  link.download = `tarjeta-2027-${safeName}.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
