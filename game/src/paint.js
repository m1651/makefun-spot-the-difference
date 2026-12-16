// paint.js — small canvas drawing helpers shared by every scene.
// All coordinates live in one picture's logical space: 560 x 420.

export const PANEL_W = 560;
export const PANEL_H = 420;

// Deterministic pseudo-random numbers, so both pictures (and every
// repaint) place their stars, grass and tiles in exactly the same spots.
export function seededRandom(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function skyGradient(ctx, top, middle, bottom) {
  const grad = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  grad.addColorStop(0, top);
  grad.addColorStop(0.55, middle);
  grad.addColorStop(1, bottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function circle(ctx, x, y, r, fill) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function ring(ctx, x, y, r, stroke, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width || 3;
  ctx.stroke();
}

export function ellipse(ctx, x, y, rx, ry, fill, rotation) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rotation || 0, 0, Math.PI * 2);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function roundRect(ctx, x, y, w, h, r, fill) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
}

export function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

export function line(ctx, x1, y1, x2, y2, stroke, width) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = width || 3;
  ctx.lineCap = 'round';
  ctx.stroke();
}

export function triangle(ctx, x1, y1, x2, y2, x3, y3, fill) {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.lineTo(x3, y3);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function poly(ctx, points, fill) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function star(ctx, x, y, r, fill, points) {
  const spikes = points || 5;
  ctx.beginPath();
  for (let i = 0; i < spikes * 2; i++) {
    const radius = i % 2 === 0 ? r : r * 0.45;
    const angle = (i / (spikes * 2)) * Math.PI * 2 - Math.PI / 2;
    const px = x + Math.cos(angle) * radius;
    const py = y + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
}

export function cloud(ctx, x, y, scale, fill) {
  const s = scale || 1;
  ctx.fillStyle = fill || 'rgba(255,255,255,0.92)';
  for (const [dx, dy, r] of [[-34, 6, 20], [-12, -6, 27], [16, -4, 24], [38, 7, 18], [2, 10, 26]]) {
    ctx.beginPath();
    ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    ctx.fill();
  }
  roundRect(ctx, x - 52 * s, y + 2 * s, 104 * s, 20 * s, 10 * s, fill || 'rgba(255,255,255,0.92)');
}

export function sunWithRays(ctx, x, y, r, rayCount, core, ray) {
  ctx.strokeStyle = ray;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  for (let i = 0; i < rayCount; i++) {
    const a = (i / rayCount) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x + Math.cos(a) * (r + 7), y + Math.sin(a) * (r + 7));
    ctx.lineTo(x + Math.cos(a) * (r + 20), y + Math.sin(a) * (r + 20));
    ctx.stroke();
  }
  circle(ctx, x, y, r, core);
  circle(ctx, x - r * 0.3, y - r * 0.3, r * 0.45, 'rgba(255,255,255,0.35)');
}

export function flower(ctx, x, y, petal, centre, size) {
  const s = size || 1;
  line(ctx, x, y + 16 * s, x, y + 34 * s, '#2e8b4f', 3.5 * s);
  ellipse(ctx, x - 7 * s, y + 26 * s, 8 * s, 3.6 * s, '#3aa65c', -0.6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * 8 * s, y + Math.sin(a) * 8 * s, 7.5 * s, 5 * s, petal, a);
  }
  circle(ctx, x, y, 5.5 * s, centre);
}

export function tulip(ctx, x, y, colour, size) {
  const s = size || 1;
  line(ctx, x, y + 12 * s, x, y + 38 * s, '#2e8b4f', 3.5 * s);
  ellipse(ctx, x + 8 * s, y + 28 * s, 9 * s, 3.6 * s, '#3aa65c', 0.55);
  poly(ctx, [
    [x - 9 * s, y - 12 * s], [x - 4 * s, y - 4 * s], [x, y - 14 * s],
    [x + 4 * s, y - 4 * s], [x + 9 * s, y - 12 * s], [x + 7 * s, y + 8 * s],
    [x - 7 * s, y + 8 * s],
  ], colour);
}

export function leafyTree(ctx, x, y, scale, trunk, leaves) {
  const s = scale || 1;
  poly(ctx, [
    [x - 9 * s, y], [x - 4 * s, y - 74 * s], [x + 5 * s, y - 74 * s], [x + 11 * s, y],
  ], trunk);
  line(ctx, x, y - 58 * s, x - 34 * s, y - 88 * s, trunk, 8 * s);
  line(ctx, x + 2 * s, y - 64 * s, x + 36 * s, y - 96 * s, trunk, 8 * s);
  const blobs = [[0, -118, 52], [-44, -92, 38], [44, -94, 40], [-18, -140, 40], [24, -138, 38]];
  for (const [dx, dy, r] of blobs) circle(ctx, x + dx * s, y + dy * s, r * s, leaves);
  for (const [dx, dy, r] of [[-26, -128, 20], [18, -150, 18], [40, -106, 16]]) {
    circle(ctx, x + dx * s, y + dy * s, r * s, 'rgba(255,255,255,0.14)');
  }
}

export function pineTree(ctx, x, y, scale, dark, light) {
  const s = scale || 1;
  rect(ctx, x - 5 * s, y - 26 * s, 10 * s, 28 * s, '#5b3a22');
  const tiers = [[46, -18], [38, -58], [29, -96], [19, -130]];
  tiers.forEach(([half, top], i) => {
    triangle(ctx, x - half * s, y + (top + 44) * s, x + half * s, y + (top + 44) * s,
      x, y + top * s, i % 2 ? light : dark);
  });
}

export function bird(ctx, x, y, scale, colour) {
  const s = scale || 1;
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - 11 * s, y, 12 * s, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 11 * s, y, 12 * s, Math.PI * 1.12, Math.PI * 1.88);
  ctx.stroke();
}

export function butterfly(ctx, x, y, wing, body, flap) {
  const lift = Math.sin(flap || 0) * 4;
  ellipse(ctx, x - 13, y - 7 - lift, 14, 9, wing, -0.55);
  ellipse(ctx, x + 13, y - 7 - lift, 14, 9, wing, 0.55);
  ellipse(ctx, x - 11, y + 8, 11, 7.5, wing, 0.5);
  ellipse(ctx, x + 11, y + 8, 11, 7.5, wing, -0.5);
  circle(ctx, x - 14, y - 8 - lift, 3.4, 'rgba(255,255,255,0.75)');
  circle(ctx, x + 14, y - 8 - lift, 3.4, 'rgba(255,255,255,0.75)');
  ellipse(ctx, x, y, 3.6, 13, body);
  line(ctx, x, y - 12, x - 8, y - 22, body, 2);
  line(ctx, x, y - 12, x + 8, y - 22, body, 2);
  circle(ctx, x - 9, y - 23, 2.6, body);
  circle(ctx, x + 9, y - 23, 2.6, body);
}

export function cat(ctx, x, y, fur, stripe, bell) {
  // Sitting cat, side-on: tail, body, head, ears, collar.
  ctx.strokeStyle = fur;
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 30, y + 26);
  ctx.quadraticCurveTo(x - 58, y + 22, x - 52, y - 14);
  ctx.stroke();
  if (stripe) {
    line(ctx, x - 54, y - 2, x - 46, y + 2, stripe, 6);
    line(ctx, x - 50, y + 12, x - 42, y + 15, stripe, 6);
  }
  ellipse(ctx, x, y + 8, 34, 30, fur);
  ellipse(ctx, x + 16, y + 30, 26, 10, fur);
  rect(ctx, x + 22, y + 2, 11, 34, fur);
  ellipse(ctx, x + 30, y + 37, 13, 6, fur);
  circle(ctx, x + 24, y - 26, 24, fur);
  triangle(ctx, x + 6, y - 40, x + 10, y - 62, x + 24, y - 46, fur);
  triangle(ctx, x + 30, y - 47, x + 44, y - 60, x + 46, y - 38, fur);
  triangle(ctx, x + 11, y - 44, x + 13, y - 55, x + 20, y - 46, '#ffb3c1');
  triangle(ctx, x + 35, y - 46, x + 42, y - 54, x + 43, y - 42, '#ffb3c1');
  if (stripe) {
    line(ctx, x - 14, y - 12, x - 6, y + 4, stripe, 6);
    line(ctx, x + 2, y - 16, x + 9, y + 0, stripe, 6);
  }
  circle(ctx, x + 34, y - 28, 3.4, '#17303a');
  circle(ctx, x + 47, y - 20, 3, '#ef5d60');
  line(ctx, x + 40, y - 12, x + 52, y - 15, 'rgba(23,48,58,0.55)', 1.8);
  line(ctx, x + 40, y - 9, x + 52, y - 6, 'rgba(23,48,58,0.55)', 1.8);
  ctx.strokeStyle = '#ef5d60';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(x + 24, y - 16, 21, Math.PI * 0.25, Math.PI * 0.85);
  ctx.stroke();
  if (bell) {
    circle(ctx, x + 30, y + 4, 6.5, '#ffd23f');
    circle(ctx, x + 28, y + 2, 2, '#fff3c4');
  }
}

export function sparkleField(ctx, seed, count, area, colour, maxR) {
  const rand = seededRandom(seed);
  for (let i = 0; i < count; i++) {
    const x = area.x + rand() * area.w;
    const y = area.y + rand() * area.h;
    const r = 1 + rand() * (maxR || 2.2);
    circle(ctx, x, y, r, colour);
  }
}

export function grassTufts(ctx, seed, count, baseY, colour) {
  const rand = seededRandom(seed);
  ctx.strokeStyle = colour;
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const x = 8 + rand() * (PANEL_W - 16);
    const y = baseY + rand() * (PANEL_H - baseY - 8);
    const h = 8 + rand() * 9;
    for (const lean of [-4, 0, 4]) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + lean, y - h * 0.6, x + lean * 1.7, y - h);
      ctx.stroke();
    }
  }
}

export function waveRow(ctx, y, colour, phase, amplitude) {
  ctx.strokeStyle = colour;
  ctx.lineWidth = 3.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (let x = -10; x <= PANEL_W + 10; x += 14) {
    const yy = y + Math.sin((x + phase) / 34) * (amplitude || 4);
    if (x === -10) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
  }
  ctx.stroke();
}

export function label(ctx, text, x, y, size, colour, align) {
  ctx.font = `700 ${size}px "Trebuchet MS", Verdana, sans-serif`;
  ctx.textAlign = align || 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = colour;
  ctx.fillText(text, x, y);
}
