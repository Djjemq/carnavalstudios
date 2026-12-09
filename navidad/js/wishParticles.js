/**
 * Shared Canvas 2D vector icon drawer for the 5 falling 2027 wish symbols:
 * - love       -> Heart
 * - projects   -> Star
 * - adventures -> Travel Suitcase
 * - peace      -> Happy Face
 * - surprise   -> Little Sun
 */

export function getWishIconColor(wish, isLight) {
  const palette = {
    love: isLight ? '#d65366' : '#f78896',
    projects: isLight ? '#cc9425' : '#f9da7c',
    adventures: isLight ? '#b8622c' : '#f0a66c',
    peace: isLight ? '#c98e27' : '#fae084',
    surprise: isLight ? '#d98c1c' : '#ffd261',
  };
  return palette[wish] || palette.projects;
}

export function drawWishIcon(ctx, wish, x, y, size, rotation = 0, isLight = false, alpha = 0.85) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = alpha;
  const color = getWishIconColor(wish, isLight);
  const s = size;

  if (wish === 'love') {
    // Soft vector heart
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.38);
    ctx.bezierCurveTo(-s * 0.1, s * 0.18, -s * 0.65, -s * 0.05, -s * 0.55, -s * 0.38);
    ctx.bezierCurveTo(-s * 0.48, -s * 0.68, -s * 0.08, -s * 0.62, 0, -s * 0.34);
    ctx.bezierCurveTo(s * 0.08, -s * 0.62, s * 0.48, -s * 0.68, s * 0.55, -s * 0.38);
    ctx.bezierCurveTo(s * 0.65, -s * 0.05, s * 0.1, s * 0.18, 0, s * 0.38);
    ctx.closePath();
    ctx.fill();
  } else if (wish === 'projects') {
    // 5-point shining star
    ctx.fillStyle = color;
    ctx.beginPath();
    const outer = s * 0.58;
    const inner = s * 0.25;
    for (let i = 0; i < 10; i += 1) {
      const r = i % 2 === 0 ? outer : inner;
      const angle = (Math.PI / 5) * i - Math.PI / 2;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
  } else if (wish === 'adventures') {
    // Mini travel suitcase
    const w = s * 1.05;
    const h = s * 0.78;
    const r = s * 0.14;
    // Handle
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1.2, s * 0.11);
    ctx.beginPath();
    ctx.moveTo(-w * 0.2, -h * 0.5);
    ctx.lineTo(-w * 0.2, -h * 0.72);
    ctx.lineTo(w * 0.2, -h * 0.72);
    ctx.lineTo(w * 0.2, -h * 0.5);
    ctx.stroke();

    // Body
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h / 2, w, h, r);
    ctx.fill();

    // Vertical luggage straps
    ctx.fillStyle = isLight ? 'rgba(255,250,240,0.68)' : 'rgba(15,20,30,0.45)';
    ctx.fillRect(-w * 0.27, -h / 2, w * 0.11, h);
    ctx.fillRect(w * 0.16, -h / 2, w * 0.11, h);
  } else if (wish === 'peace') {
    // Warm happy smiley face
    const rad = s * 0.52;
    ctx.strokeStyle = color;
    ctx.fillStyle = isLight ? 'rgba(250, 232, 175, 0.45)' : 'rgba(250, 224, 132, 0.2)';
    ctx.lineWidth = Math.max(1.3, s * 0.11);
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Eyes
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(-rad * 0.34, -rad * 0.18, Math.max(1, s * 0.08), 0, Math.PI * 2);
    ctx.arc(rad * 0.34, -rad * 0.18, Math.max(1, s * 0.08), 0, Math.PI * 2);
    ctx.fill();

    // Smile
    ctx.beginPath();
    ctx.arc(0, rad * 0.05, rad * 0.44, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  } else {
    // Little sun with rays ("Que me sorprenda la vida")
    const coreR = s * 0.28;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, coreR, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1.2, s * 0.1);
    ctx.lineCap = 'round';
    for (let i = 0; i < 8; i += 1) {
      const a = (Math.PI / 4) * i;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (coreR + s * 0.1), Math.sin(a) * (coreR + s * 0.1));
      ctx.lineTo(Math.cos(a) * (coreR + s * 0.28), Math.sin(a) * (coreR + s * 0.28));
      ctx.stroke();
    }
  }

  ctx.restore();
}
