// scenes.js — the five Twin Lanterns pictures.
// Each scene paints itself twice from the same code: once as the original
// (changed = false) and once with its listed differences applied
// (changed = true). The diff list is the ground truth the game checks
// clicks against, so every ring the player earns is a real change.

import {
  PANEL_W, PANEL_H, skyGradient, circle, ring, ellipse, roundRect, rect,
  line, triangle, poly, star, cloud, sunWithRays, flower, tulip, leafyTree,
  pineTree, bird, butterfly, cat, sparkleField, grassTufts, waveRow, label,
} from './paint.js';

/* ------------------------------------------------------------------ */
/* Scene 1 — Dawn Garden (7 differences, the gentle opener)            */
/* ------------------------------------------------------------------ */

function paintGarden(ctx, changed, t) {
  skyGradient(ctx, '#8fd8f2', '#c9f0e4', '#fdf3c9');
  // The sun: rayed and golden, or pale and rayless.
  if (changed) {
    circle(ctx, 88, 78, 34, '#ffe9a8');
    circle(ctx, 76, 66, 15, 'rgba(255,255,255,0.5)');
  } else {
    sunWithRays(ctx, 88, 78, 34, 12, '#ffd23f', '#ffb340');
  }
  cloud(ctx, 252, 54, 0.8);
  if (!changed) cloud(ctx, 438, 58, 1.0); // a whole cloud goes missing
  bird(ctx, 330, 96, 0.9, '#2c5f6e');
  bird(ctx, 372, 116, 0.65, '#2c5f6e');
  bird(ctx, 168, 118, 0.7, '#2c5f6e');

  // Rolling hills and lawn.
  ellipse(ctx, 90, 330, 300, 120, '#8fd07a');
  ellipse(ctx, 500, 322, 280, 116, '#7cc46a');
  rect(ctx, 0, 318, PANEL_W, PANEL_H - 318, '#69b857');
  ellipse(ctx, 280, 430, 340, 60, '#5cab4c');

  // Cottage on the right hill.
  rect(ctx, 404, 196, 116, 92, '#fff3d6');
  poly(ctx, [[392, 200], [462, 148], [532, 200]], '#c75146');
  rect(ctx, 496, 158, 16, 34, '#9c6b4f');
  roundRect(ctx, 448, 232, 30, 56, 12, '#7a4a2b');
  circle(ctx, 470, 262, 3.4, '#ffd23f');
  roundRect(ctx, 416, 216, 26, 26, 5, '#aee6f5');
  line(ctx, 429, 216, 429, 242, '#7a4a2b', 3);
  line(ctx, 416, 229, 442, 229, '#7a4a2b', 3);
  roundRect(ctx, 486, 216, 26, 26, 5, '#aee6f5');
  line(ctx, 499, 216, 499, 242, '#7a4a2b', 3);
  flower(ctx, 420, 292, '#ff8fab', '#ffd23f', 0.8);
  flower(ctx, 506, 294, '#b388ff', '#fff3c4', 0.8);

  // Picket fence across the middle distance.
  for (let x = 196; x <= 396; x += 25) {
    poly(ctx, [[x, 292], [x + 7, 280], [x + 14, 292], [x + 14, 322], [x, 322]], '#fff8ea');
  }
  rect(ctx, 192, 298, 218, 6, '#f3e5c8');
  rect(ctx, 192, 312, 218, 6, '#f3e5c8');

  // Apple tree on the left; one apple quietly changes colour.
  leafyTree(ctx, 118, 332, 1.05, '#7a4a2b', '#3f9e4d');
  const apples = [[66, 224], [104, 196], [150, 214], [128, 252], [84, 262], [168, 246]];
  apples.forEach(([x, y], i) => {
    const colour = changed && i === 1 ? '#8ee08a' : '#ef5d60';
    circle(ctx, x, y, 9, colour);
    circle(ctx, x - 3, y - 3, 3, 'rgba(255,255,255,0.65)');
    line(ctx, x, y - 8, x + 3, y - 14, '#5b3a22', 2.4);
  });
  // Swing hanging from a branch.
  line(ctx, 168, 238, 176, 292, '#8a6b45', 2.6);
  line(ctx, 196, 232, 200, 292, '#8a6b45', 2.6);
  roundRect(ctx, 168, 292, 40, 8, 3, '#b07a45');

  // Birdhouse on a pole, centre.
  rect(ctx, 306, 238, 7, 92, '#8a6b45');
  roundRect(ctx, 288, 196, 44, 46, 6, '#ffb340');
  poly(ctx, [[282, 200], [310, 176], [338, 200]], '#c75146');
  circle(ctx, 310, 216, 9, '#5b3a22');
  line(ctx, 300, 234, 320, 234, '#8a5410', 4);
  circle(ctx, 310, 206, 5, '#4a90d9');
  ellipse(ctx, 310, 214, 6, 7, '#7fd4e8');

  // Winding path.
  poly(ctx, [[238, 420], [268, 344], [300, 344], [348, 420]], '#f0dcb2');
  ellipse(ctx, 282, 392, 20, 7, '#e3c98f');
  ellipse(ctx, 296, 362, 15, 6, '#e3c98f');

  // The garden cat, whose collar bell may or may not be there.
  cat(ctx, 214, 348, '#f49c4a', '#d97b2b', !changed);

  // Watering can by the flower bed: teal, or coral.
  const can = changed ? '#ef5d60' : '#1fa8a0';
  roundRect(ctx, 368, 336, 48, 36, 8, can);
  poly(ctx, [[368, 344], [340, 326], [336, 336], [366, 358]], can);
  circle(ctx, 338, 330, 7, can);
  ctx.strokeStyle = can;
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(416, 352, 15, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  line(ctx, 380, 336, 404, 336, 'rgba(255,255,255,0.5)', 5);
  ellipse(ctx, 356, 382, 26, 6, 'rgba(23,48,58,0.16)');

  // Butterfly drifting over the fence: blue wings, or violet.
  butterfly(ctx, 330, 148, changed ? '#b388ff' : '#4a90d9', '#17303a', t * 6);

  // Flower beds along the bottom; one tulip is simply gone.
  const bed = [
    [36, 368, '#ff8fab'], [74, 386, '#ffd23f'], [112, 366, '#b388ff'],
    [150, 390, '#ff8fab'], [330, 392, '#ffd23f'], [452, 388, '#ff8fab'],
    [520, 368, '#7fd4e8'],
  ];
  for (const [x, y, colour] of bed) flower(ctx, x, y, colour, '#fff3c4', 1.05);
  tulip(ctx, 428, 356, '#ef5d60', 1.05);
  if (!changed) tulip(ctx, 472, 356, '#ffb340', 1.05);
  tulip(ctx, 512, 392, '#b388ff', 0.95);
  grassTufts(ctx, 41, 42, 336, 'rgba(38,110,52,0.55)');
  sparkleField(ctx, 7, 16, { x: 20, y: 330, w: 520, h: 76 }, 'rgba(255,255,255,0.5)', 1.8);
}

const gardenDiffs = [
  { x: 88, y: 78, r: 48, label: 'the sun lost its rays' },
  { x: 438, y: 58, r: 46, label: 'a cloud drifted away' },
  { x: 104, y: 196, r: 24, label: 'one apple turned green' },
  { x: 472, y: 352, r: 26, label: 'a tulip is missing' },
  { x: 330, y: 148, r: 30, label: 'the butterfly changed colour' },
  { x: 392, y: 352, r: 36, label: 'the watering can was repainted' },
  { x: 244, y: 352, r: 26, label: "the cat's bell vanished" },
];

/* ------------------------------------------------------------------ */
/* Scene 2 — Harbor at Dusk (8 differences)                            */
/* ------------------------------------------------------------------ */

function paintHarbor(ctx, changed, t) {
  skyGradient(ctx, '#3d4a8a', '#c65d7b', '#ffb37a');
  circle(ctx, 238, 238, 40, '#ffd98a');
  circle(ctx, 238, 238, 58, 'rgba(255,217,138,0.28)');
  sparkleField(ctx, 23, 42, { x: 8, y: 8, w: 544, h: 130 }, 'rgba(255,255,255,0.85)', 2);
  cloud(ctx, 120, 66, 0.75, 'rgba(255,183,165,0.85)');
  cloud(ctx, 356, 48, 0.65, 'rgba(255,183,165,0.8)');
  bird(ctx, 286, 92, 0.9, '#2c2c54');
  if (!changed) bird(ctx, 170, 80, 1.0, '#2c2c54'); // one gull fewer
  bird(ctx, 392, 118, 0.7, '#2c2c54');

  // Sea.
  const sea = ctx.createLinearGradient(0, 248, 0, PANEL_H);
  sea.addColorStop(0, '#e88ca0');
  sea.addColorStop(0.25, '#4a7fb5');
  sea.addColorStop(1, '#274b73');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 248, PANEL_W, PANEL_H - 248);
  ellipse(ctx, 238, 300, 34, 90, 'rgba(255,217,138,0.35)');
  for (let i = 0; i < 6; i++) {
    waveRow(ctx, 272 + i * 26, `rgba(255,255,255,${0.34 - i * 0.035})`, t * 22 + i * 47, 3.6);
  }

  // Quay houses on the left; one window goes dark.
  const houses = [
    [18, 186, 52, '#f2d5a0', '#8a4a5e'], [74, 172, 56, '#f7e3c0', '#5e6ba8'],
    [134, 190, 48, '#eec9a8', '#8a4a5e'],
  ];
  houses.forEach(([x, y, w, wall, roof], hi) => {
    rect(ctx, x, y, w, 268 - y, wall);
    poly(ctx, [[x - 5, y + 2], [x + w / 2, y - 30], [x + w + 5, y + 2]], roof);
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        const lit = !(changed && hi === 1 && r === 0 && c === 1);
        roundRect(ctx, x + 9 + c * (w / 2), y + 14 + r * 34, 15, 19, 3,
          lit ? '#ffd23f' : '#33415e');
      }
    }
  });
  rect(ctx, 0, 266, 196, 14, '#6b4a3a');
  for (let x = 8; x < 196; x += 24) rect(ctx, x, 280, 8, 26, '#54382c');
  // Lamp post on the quay.
  line(ctx, 188, 266, 188, 206, '#2c2c54', 5);
  circle(ctx, 188, 198, 10, '#ffe9a8');
  circle(ctx, 188, 198, 19, 'rgba(255,233,168,0.35)');

  // Crates and a barrel in the foreground; the crate mark changes.
  roundRect(ctx, 26, 344, 62, 56, 5, '#b07a45');
  line(ctx, 26, 344, 88, 400, '#8a5a30', 5);
  line(ctx, 88, 344, 26, 400, '#8a5a30', 5);
  if (changed) star(ctx, 57, 372, 13, '#fff3c4');
  else {
    ring(ctx, 57, 372, 11, '#fff3c4', 4);
    line(ctx, 57, 358, 57, 388, '#fff3c4', 4);
    line(ctx, 44, 380, 70, 380, '#fff3c4', 4);
  }
  roundRect(ctx, 98, 356, 40, 46, 9, '#8a5a30');
  line(ctx, 98, 370, 138, 370, '#5b3a22', 5);
  line(ctx, 98, 390, 138, 390, '#5b3a22', 5);

  // Small fishing boat, left of centre: flag and hull stripe may change.
  line(ctx, 118, 268, 118, 196, '#5b3a22', 5);
  triangle(ctx, 122, 202, 122, 258, 158, 258, '#fff6e3');
  triangle(ctx, 114, 210, 114, 258, 88, 258, '#f2d5a0');
  if (!changed) poly(ctx, [[118, 196], [142, 203], [118, 212]], '#ef5d60');
  poly(ctx, [[76, 266], [164, 266], [148, 292], [92, 292]], '#c75146');
  rect(ctx, 84, 272, 72, 7, changed ? '#37c978' : '#ffd23f');
  ellipse(ctx, 120, 300, 52, 7, 'rgba(255,255,255,0.3)');

  // Big sailboat centre stage; its mainsail changes colour.
  line(ctx, 272, 286, 272, 168, '#5b3a22', 6);
  triangle(ctx, 278, 176, 278, 278, 338, 278, changed ? '#ffd23f' : '#fff6e3');
  triangle(ctx, 266, 190, 266, 278, 218, 278, '#f7e3c0');
  poly(ctx, [[272, 168], [298, 176], [272, 186]], '#37c978');
  poly(ctx, [[210, 286], [342, 286], [318, 318], [234, 318]], '#274b73');
  rect(ctx, 222, 292, 108, 8, '#7fd4e8');
  circle(ctx, 262, 306, 6, '#ffd23f');
  circle(ctx, 288, 306, 6, '#ffd23f');
  ellipse(ctx, 276, 326, 72, 8, 'rgba(255,255,255,0.3)');

  // Buoy bobbing right of the sailboat: red, or green.
  const bob = Math.sin(t * 2.2) * 3;
  poly(ctx, [[352, 318 + bob], [376, 318 + bob], [368, 348 + bob], [360, 348 + bob]],
    changed ? '#37c978' : '#ef5d60');
  rect(ctx, 356, 330 + bob, 16, 7, '#fff6e3');
  circle(ctx, 364, 312 + bob, 6, '#ffd23f');
  ellipse(ctx, 364, 354 + bob, 24, 5, 'rgba(255,255,255,0.35)');

  // Lighthouse on its rocks; the middle stripe changes colour.
  poly(ctx, [[420, 420], [446, 336], [522, 336], [552, 420]], '#4a4a63');
  poly(ctx, [[446, 336], [522, 336], [540, 382], [428, 382]], '#5e5e7a');
  const stripeMid = changed ? '#1fa8a0' : '#ef5d60';
  poly(ctx, [[462, 336], [506, 336], [500, 292], [468, 292]], '#fff6e3');
  poly(ctx, [[468, 292], [500, 292], [496, 252], [472, 252]], stripeMid);
  poly(ctx, [[472, 252], [496, 252], [493, 214], [475, 214]], '#fff6e3');
  poly(ctx, [[475, 214], [493, 214], [491, 184], [477, 184]], '#ef5d60');
  roundRect(ctx, 468, 156, 32, 30, 5, '#33415e');
  circle(ctx, 484, 171, 10, '#ffe9a8');
  poly(ctx, [[462, 158], [484, 134], [506, 158]], '#c75146');
  poly(ctx, [[468, 164], [372, 128], [372, 196]], 'rgba(255,233,168,0.20)');
  roundRect(ctx, 478, 300, 13, 24, 6, '#5b3a22');
  roundRect(ctx, 479, 224, 11, 15, 5, '#ffd23f');
}

const harborDiffs = [
  { x: 484, y: 272, r: 34, label: 'the lighthouse stripe changed colour' },
  { x: 300, y: 232, r: 42, label: 'the big sail turned yellow' },
  { x: 128, y: 204, r: 24, label: "the little boat's flag is gone" },
  { x: 170, y: 80, r: 28, label: 'one gull flew away' },
  { x: 364, y: 332, r: 28, label: 'the buoy changed colour' },
  { x: 111, y: 196, r: 22, label: 'a harbour window went dark' },
  { x: 57, y: 372, r: 30, label: 'the crate mark changed' },
  { x: 120, y: 276, r: 30, label: 'the hull stripe changed colour' },
];

/* ------------------------------------------------------------------ */
/* Scene 3 — The Cozy Kitchen (9 differences)                          */
/* ------------------------------------------------------------------ */

function paintKitchen(ctx, changed, t) {
  rect(ctx, 0, 0, PANEL_W, PANEL_H, '#f7e8c9');
  // Checkerboard tile splashback.
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 14; col++) {
      if ((row + col) % 2 === 0) rect(ctx, col * 40, 196 + row * 22, 40, 22, '#f3dcb4');
    }
  }
  rect(ctx, 0, 306, PANEL_W, PANEL_H - 306, '#c98a5a');
  for (let x = 0; x < PANEL_W; x += 70) line(ctx, x, 306, x - 26, PANEL_H, 'rgba(120,72,38,0.35)', 3);

  // Window with curtains; the right curtain changes colour.
  roundRect(ctx, 34, 34, 156, 168, 10, '#8a5a30');
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(44, 44, 136, 148, 7);
  ctx.clip();
  rect(ctx, 44, 44, 136, 148, '#bfe8f5');
  circle(ctx, 82, 82, 20, '#ffd23f');
  cloud(ctx, 140, 74, 0.5);
  ellipse(ctx, 70, 196, 90, 34, '#8fd07a');
  ellipse(ctx, 176, 200, 80, 30, '#7cc46a');
  ctx.restore();
  line(ctx, 112, 44, 112, 192, '#8a5a30', 7);
  line(ctx, 44, 118, 180, 118, '#8a5a30', 7);
  const curtainR = changed ? '#1fa8a0' : '#ef5d60';
  poly(ctx, [[44, 44], [82, 44], [72, 150], [44, 168]], '#ef5d60');
  poly(ctx, [[180, 44], [142, 44], [152, 150], [180, 168]], curtainR);
  for (const x of [56, 68]) line(ctx, x, 52, x - 4, 158, 'rgba(255,255,255,0.45)', 4);
  for (const x of [156, 168]) line(ctx, x, 52, x + 4, 158, 'rgba(255,255,255,0.45)', 4);
  rect(ctx, 28, 200, 168, 10, '#8a5a30');
  // Herb pots on the sill.
  for (const x of [66, 112, 158]) {
    poly(ctx, [[x - 13, 178], [x + 13, 178], [x + 9, 200], [x - 9, 200]], '#c75146');
    for (const lean of [-12, 0, 12]) {
      ellipse(ctx, x + lean * 0.7, 166 - Math.abs(lean) * 0.3, 6, 13, '#3aa65c', lean / 28);
    }
  }

  // Wall clock; its hands tell a different time.
  circle(ctx, 282, 80, 40, '#fffaf0');
  ring(ctx, 282, 80, 40, '#8a5a30', 7);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, 282 + Math.cos(a) * 30, 80 + Math.sin(a) * 30, i % 3 === 0 ? 3.6 : 2, '#8a5a30');
  }
  line(ctx, 282, 80, 264, 62, '#17303a', 6); // hour hand, both pictures
  if (changed) line(ctx, 282, 80, 268, 104, '#ef5d60', 5);
  else line(ctx, 282, 80, 300, 62, '#ef5d60', 5);
  circle(ctx, 282, 80, 5, '#17303a');

  // Shelf of jars; one jar is missing.
  rect(ctx, 356, 122, 188, 10, '#8a5a30');
  line(ctx, 372, 132, 372, 150, '#8a5a30', 6);
  line(ctx, 528, 132, 528, 150, '#8a5a30', 6);
  const jars = [
    [382, '#ef5d60', 44], [424, '#ffb340', 56], [466, '#37c978', 40], [506, '#b388ff', 52],
  ];
  jars.forEach(([x, colour, h], i) => {
    if (changed && i === 2) return;
    roundRect(ctx, x - 17, 122 - h, 34, h, 7, 'rgba(255,255,255,0.75)');
    roundRect(ctx, x - 14, 122 - h + 12, 28, h - 15, 6, colour);
    rect(ctx, x - 18, 118 - h, 36, 9, '#8a5a30');
  });
  // Hanging pans under the shelf; one pan is missing.
  const pans = [[392, '#4a90d9'], [444, '#5e6ba8'], [496, '#4a90d9']];
  pans.forEach(([x, colour], i) => {
    if (changed && i === 0) return;
    line(ctx, x, 132, x, 152, '#5b3a22', 5);
    circle(ctx, x, 176, 25, colour);
    circle(ctx, x, 176, 17, 'rgba(255,255,255,0.28)');
  });
  line(ctx, 356, 132, 544, 132, 'rgba(91,58,34,0.4)', 3);

  // Fridge with magnets; the star magnet changes colour.
  roundRect(ctx, 452, 196, 92, 204, 12, '#aee6f5');
  line(ctx, 452, 262, 544, 262, '#6fb7cc', 5);
  line(ctx, 462, 216, 462, 246, '#6fb7cc', 6);
  line(ctx, 462, 282, 462, 330, '#6fb7cc', 6);
  roundRect(ctx, 486, 282, 44, 56, 4, '#fffaf0');
  label(ctx, 'milk', 508, 298, 13, '#5e6ba8');
  label(ctx, 'eggs', 508, 316, 13, '#5e6ba8');
  circle(ctx, 488, 226, 8, '#ef5d60');
  circle(ctx, 520, 240, 8, '#37c978');
  star(ctx, 504, 216, 11, changed ? '#ffb340' : '#ef5d60');
  circle(ctx, 478, 248, 7, '#b388ff');

  // Counter and cupboards.
  rect(ctx, 16, 300, 428, 16, '#8a5a30');
  rect(ctx, 16, 316, 428, 84, '#5e8f7b');
  for (let i = 0; i < 4; i++) {
    roundRect(ctx, 30 + i * 106, 328, 92, 60, 8, '#54826f');
    circle(ctx, 76 + i * 106, 338, 4.5, '#ffd23f');
  }

  // Stove kettle; its steam curls may be gone.
  roundRect(ctx, 96, 288, 108, 14, 5, '#33415e');
  circle(ctx, 124, 295, 11, '#1d2738');
  circle(ctx, 176, 295, 11, '#1d2738');
  poly(ctx, [[122, 288], [132, 246], [168, 246], [178, 288]], '#ef5d60');
  rect(ctx, 140, 236, 20, 12, '#c75146');
  circle(ctx, 150, 232, 6, '#33415e');
  poly(ctx, [[126, 256], [102, 238], [98, 248], [122, 272]], '#c75146');
  ctx.strokeStyle = '#33415e';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(150, 258, 24, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();
  if (!changed) {
    ctx.strokeStyle = 'rgba(255,255,255,0.9)';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    for (const dx of [-12, 4]) {
      ctx.beginPath();
      const wob = Math.sin(t * 3 + dx) * 3;
      ctx.moveTo(150 + dx, 224);
      ctx.quadraticCurveTo(142 + dx + wob, 206, 152 + dx, 190);
      ctx.quadraticCurveTo(160 + dx, 178, 150 + dx, 166);
      ctx.stroke();
    }
  }

  // Fruit bowl; one apple becomes an orange.
  poly(ctx, [[228, 282], [322, 282], [302, 306], [248, 306]], '#4a90d9');
  rect(ctx, 258, 304, 34, 6, '#2c5f8a');
  circle(ctx, 250, 272, 17, '#ef5d60');
  circle(ctx, 278, 262, 18, '#ffb340');
  circle(ctx, 304, 272, 17, changed ? '#ff8c42' : '#ef5d60');
  ellipse(ctx, 278, 242, 10, 5, '#3aa65c', -0.5);
  circle(ctx, 244, 266, 5, 'rgba(255,255,255,0.6)');
  circle(ctx, 298, 266, 5, 'rgba(255,255,255,0.6)');

  // Toaster; the toast pops up in one picture only.
  roundRect(ctx, 356, 262, 66, 40, 12, '#b8c4cc');
  rect(ctx, 368, 258, 42, 8, '#33415e');
  if (!changed) {
    roundRect(ctx, 372, 228, 34, 34, 9, '#f2c078');
    roundRect(ctx, 377, 233, 24, 24, 7, '#f7d9a0');
  }
  circle(ctx, 410, 282, 6, '#ef5d60');
  line(ctx, 364, 282, 392, 282, '#7a8a94', 5);

  // Rug on the floorboards; a stripe goes missing.
  ellipse(ctx, 226, 382, 168, 30, '#c75146');
  ellipse(ctx, 226, 382, 132, 22, '#e88ca0');
  if (!changed) ellipse(ctx, 226, 382, 92, 15, '#fff3d6');
  ellipse(ctx, 226, 382, 48, 9, '#c75146');

  // A mug and a sleepy cat under the counter edge.
  roundRect(ctx, 36, 268, 30, 32, 6, '#37c978');
  ctx.strokeStyle = '#37c978';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(70, 284, 11, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  star(ctx, 51, 284, 8, '#fff3c4');
}

const kitchenDiffs = [
  { x: 162, y: 104, r: 36, label: 'the right curtain changed colour' },
  { x: 282, y: 80, r: 44, label: 'the clock tells a different time' },
  { x: 466, y: 96, r: 28, label: 'a jar is missing from the shelf' },
  { x: 392, y: 172, r: 30, label: 'a hanging pan is missing' },
  { x: 504, y: 216, r: 22, label: 'the star magnet changed colour' },
  { x: 304, y: 272, r: 26, label: 'an apple became an orange' },
  { x: 150, y: 196, r: 34, label: "the kettle's steam vanished" },
  { x: 389, y: 246, r: 30, label: 'the toast popped down' },
  { x: 226, y: 382, r: 40, label: 'a rug stripe is missing' },
];

/* ------------------------------------------------------------------ */
/* Scene 4 — Moonlit Forest (10 differences)                           */
/* ------------------------------------------------------------------ */

function paintForest(ctx, changed, t) {
  skyGradient(ctx, '#141b3d', '#27406b', '#3d6b6e');
  sparkleField(ctx, 97, 90, { x: 6, y: 6, w: 548, h: 220 }, 'rgba(255,255,255,0.9)', 2);
  // A small constellation; one star is missing.
  const constellation = [[252, 52], [282, 70], [308, 56], [334, 82]];
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  constellation.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.stroke();
  constellation.forEach(([x, y], i) => {
    if (changed && i === 2) return;
    star(ctx, x, y, 7, '#fff3c4', 4);
  });
  // The moon: crescent, or full.
  circle(ctx, 478, 66, 34, '#f7ecc8');
  circle(ctx, 466, 56, 7, 'rgba(214,196,150,0.8)');
  circle(ctx, 490, 80, 5, 'rgba(214,196,150,0.8)');
  if (!changed) circle(ctx, 500, 52, 30, '#1d2c52');
  circle(ctx, 478, 66, 52, 'rgba(247,236,200,0.12)');

  // Far treeline and ground.
  for (let x = -10; x < PANEL_W + 20; x += 44) {
    pineTree(ctx, x, 308, 0.95, '#1d3a44', '#26505a');
  }
  rect(ctx, 0, 300, PANEL_W, PANEL_H - 300, '#1e4638');
  ellipse(ctx, 280, 432, 360, 66, '#26543f');
  ellipse(ctx, 120, 356, 130, 26, 'rgba(247,236,200,0.10)');

  // Big oak on the left with an owl on its branch — or without.
  poly(ctx, [[58, 420], [74, 240], [94, 240], [112, 420]], '#4a3220');
  line(ctx, 84, 268, 150, 214, '#4a3220', 15);
  line(ctx, 80, 300, 24, 250, '#4a3220', 12);
  for (const [x, y, r] of [[60, 196, 58], [118, 176, 52], [86, 140, 56], [140, 214, 40]]) {
    circle(ctx, x, y, r, '#26543f');
  }
  for (const [x, y, r] of [[70, 162, 26], [122, 148, 22]]) {
    circle(ctx, x, y, r, 'rgba(255,255,255,0.08)');
  }
  if (!changed) {
    ellipse(ctx, 128, 196, 19, 24, '#8a6b45');
    ellipse(ctx, 128, 204, 12, 15, '#d9bd8f');
    circle(ctx, 120, 186, 8.5, '#fffaf0');
    circle(ctx, 137, 186, 8.5, '#fffaf0');
    circle(ctx, 120, 186, 4, '#17303a');
    circle(ctx, 137, 186, 4, '#17303a');
    triangle(ctx, 124, 194, 133, 194, 128, 201, '#ffb340');
    triangle(ctx, 112, 176, 118, 162, 124, 176, '#8a6b45');
    triangle(ctx, 133, 176, 140, 162, 145, 176, '#8a6b45');
    line(ctx, 118, 220, 118, 226, '#ffb340', 3.4);
    line(ctx, 136, 220, 136, 226, '#ffb340', 3.4);
  }

  // Tent with a pennant whose colour changes.
  poly(ctx, [[196, 368], [262, 252], [328, 368]], '#e07b1f');
  poly(ctx, [[262, 252], [328, 368], [262, 368]], '#c9651a');
  poly(ctx, [[238, 368], [262, 306], [286, 368]], '#5b3413');
  poly(ctx, [[250, 368], [262, 322], [274, 368]], '#ffd98a');
  line(ctx, 262, 252, 262, 224, '#d9bd8f', 4);
  poly(ctx, [[262, 224], [292, 233], [262, 243]], changed ? '#37c978' : '#ef5d60');
  line(ctx, 210, 368, 188, 388, '#d9bd8f', 2.6);
  line(ctx, 314, 368, 336, 388, '#d9bd8f', 2.6);
  // Backpack by the tent flap: blue, or purple.
  roundRect(ctx, 322, 340, 34, 42, 11, changed ? '#b388ff' : '#4a90d9');
  roundRect(ctx, 330, 354, 18, 20, 6, 'rgba(255,255,255,0.35)');
  line(ctx, 328, 340, 328, 330, '#d9bd8f', 4);
  line(ctx, 350, 340, 350, 330, '#d9bd8f', 4);

  // Campfire with a kettle tripod, centre foreground.
  for (const [x, y, r, c] of [[0, 0, 30, '#6b6b7a'], [-34, 8, 16, '#7d7d8f'], [34, 8, 16, '#7d7d8f']]) {
    ellipse(ctx, 196 + x, 398 + y, r, r * 0.42, c);
  }
  line(ctx, 172, 402, 220, 388, '#5b3a22', 9);
  line(ctx, 220, 402, 172, 388, '#6b4429', 9);
  const flicker = Math.sin(t * 9) * 3;
  poly(ctx, [[178, 392], [196, 348 + flicker], [214, 392]], '#ff8c42');
  poly(ctx, [[186, 392], [196, 362 - flicker], [206, 392]], '#ffd23f');
  circle(ctx, 196, 384, 26, 'rgba(255,170,60,0.22)');

  // Lantern on a stump: warm amber glow, or cool mint.
  poly(ctx, [[300, 420], [306, 376], [342, 376], [348, 420]], '#6b4429');
  ellipse(ctx, 324, 376, 21, 7, '#a87c50');
  ring(ctx, 324, 376, 11, '#8a6238', 2.6);
  const glow = changed ? '#7fe8c9' : '#ffb340';
  circle(ctx, 324, 338, 34, changed ? 'rgba(127,232,201,0.20)' : 'rgba(255,179,64,0.24)');
  roundRect(ctx, 310, 318, 28, 40, 8, glow);
  rect(ctx, 306, 310, 36, 9, '#33415e');
  rect(ctx, 306, 356, 36, 8, '#33415e');
  line(ctx, 324, 310, 324, 300, '#33415e', 4);
  circle(ctx, 324, 338, 8, '#fff6e3');

  // Fox watching from the right; its white tail tip may be gone.
  ellipse(ctx, 428, 330, 44, 24, '#e07b1f');
  circle(ctx, 392, 312, 21, '#e07b1f');
  triangle(ctx, 378, 300, 382, 278, 394, 294, '#e07b1f');
  triangle(ctx, 396, 294, 408, 276, 410, 298, '#e07b1f');
  triangle(ctx, 382, 296, 384, 286, 390, 294, '#5b3413');
  poly(ctx, [[376, 318], [356, 330], [378, 334]], '#f7e3c0');
  circle(ctx, 358, 330, 4.5, '#17303a');
  circle(ctx, 390, 308, 3.6, '#17303a');
  rect(ctx, 402, 344, 10, 30, '#c9651a');
  rect(ctx, 446, 344, 10, 30, '#c9651a');
  ellipse(ctx, 407, 376, 11, 5, '#5b3413');
  ellipse(ctx, 451, 376, 11, 5, '#5b3413');
  ctx.strokeStyle = '#e07b1f';
  ctx.lineWidth = 19;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(466, 322);
  ctx.quadraticCurveTo(506, 306, 500, 272);
  ctx.stroke();
  if (!changed) {
    ctx.strokeStyle = '#fff6e3';
    ctx.lineWidth = 17;
    ctx.beginPath();
    ctx.moveTo(502, 284);
    ctx.quadraticCurveTo(501, 276, 500, 270);
    ctx.stroke();
  }

  // Mushrooms and a berry bush; one mushroom cap changes colour.
  const mushrooms = [[452, 388, 1], [486, 398, 0.8], [420, 402, 0.65]];
  mushrooms.forEach(([x, y, s], i) => {
    rect(ctx, x - 5 * s, y - 16 * s, 10 * s, 18 * s, '#f7e3c0');
    const cap = changed && i === 0 ? '#b388ff' : '#ef5d60';
    ctx.beginPath();
    ctx.arc(x, y - 14 * s, 19 * s, Math.PI, 0);
    ctx.closePath();
    ctx.fillStyle = cap;
    ctx.fill();
    circle(ctx, x - 8 * s, y - 24 * s, 3.4 * s, '#fff6e3');
    circle(ctx, x + 6 * s, y - 28 * s, 2.8 * s, '#fff6e3');
  });
  ellipse(ctx, 64, 384, 52, 30, '#26543f');
  ellipse(ctx, 40, 366, 34, 24, '#2f6b4c');
  const berries = [[36, 366], [62, 352], [88, 370], [50, 388], [78, 392]];
  berries.forEach(([x, y], i) => {
    circle(ctx, x, y, 6, changed && i === 1 ? '#7fd4e8' : '#b388ff');
    circle(ctx, x - 2, y - 2, 2, 'rgba(255,255,255,0.7)');
  });

  // Fireflies; one bright firefly is missing.
  const flies = [[238, 196], [368, 168], [452, 222], [176, 268], [512, 300]];
  flies.forEach(([x, y], i) => {
    const drift = Math.sin(t * 1.7 + i * 1.9) * 5;
    circle(ctx, x + drift, y, 9, 'rgba(255,240,160,0.25)');
    circle(ctx, x + drift, y, 3.2, '#fff0a0');
  });
  if (!changed) {
    circle(ctx, 300, 150, 13, 'rgba(255,240,160,0.3)');
    circle(ctx, 300, 150, 4.4, '#fff0a0');
  }
  grassTufts(ctx, 61, 36, 344, 'rgba(90,180,120,0.4)');
}

const forestDiffs = [
  { x: 478, y: 66, r: 44, label: 'the crescent moon filled in' },
  { x: 308, y: 56, r: 24, label: 'a constellation star is missing' },
  { x: 128, y: 196, r: 34, label: 'the owl flew off' },
  { x: 276, y: 234, r: 24, label: 'the tent pennant changed colour' },
  { x: 324, y: 338, r: 34, label: 'the lantern glow changed colour' },
  { x: 339, y: 360, r: 28, label: 'the backpack changed colour' },
  { x: 500, y: 278, r: 26, label: "the fox lost its white tail tip" },
  { x: 452, y: 372, r: 28, label: 'a mushroom cap changed colour' },
  { x: 62, y: 352, r: 24, label: 'one berry changed colour' },
  { x: 300, y: 150, r: 24, label: 'a firefly is missing' },
];

/* ------------------------------------------------------------------ */
/* Scene 5 — The Orbital Greenhouse (10 differences, the finale)       */
/* ------------------------------------------------------------------ */

function paintOrbit(ctx, changed, t) {
  // Cabin wall with riveted panels.
  rect(ctx, 0, 0, PANEL_W, PANEL_H, '#dfe9ee');
  for (let x = 0; x <= PANEL_W; x += 140) line(ctx, x, 0, x, PANEL_H, 'rgba(90,120,135,0.35)', 3);
  line(ctx, 0, 336, PANEL_W, 336, 'rgba(90,120,135,0.35)', 3);
  rect(ctx, 0, 336, PANEL_W, PANEL_H - 336, '#b9ccd4');
  for (let x = 24; x < PANEL_W; x += 140) {
    for (const y of [22, 318]) circle(ctx, x, y, 4, '#8fa9b5');
  }

  // Big round window onto space.
  circle(ctx, 176, 158, 118, '#8fa9b5');
  circle(ctx, 176, 158, 106, '#101a3d');
  ctx.save();
  ctx.beginPath();
  ctx.arc(176, 158, 106, 0, Math.PI * 2);
  ctx.clip();
  sparkleField(ctx, 131, 70, { x: 70, y: 52, w: 212, h: 212 }, 'rgba(255,255,255,0.9)', 2);
  // Ringed planet; its ring may be gone.
  if (!changed) {
    ctx.strokeStyle = '#f2c078';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(196, 178, 62, 17, -0.32, 0, Math.PI * 2);
    ctx.stroke();
  }
  circle(ctx, 196, 178, 38, '#7fb5d9');
  ellipse(ctx, 182, 164, 26, 11, '#a8d4ec', -0.4);
  ellipse(ctx, 212, 194, 20, 9, '#5e97bd', -0.3);
  circle(ctx, 184, 188, 8, '#8fd07a');
  circle(ctx, 214, 166, 6, '#8fd07a');
  if (!changed) {
    ctx.strokeStyle = 'rgba(242,192,120,0.9)';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.ellipse(196, 178, 62, 17, -0.32, Math.PI * 0.08, Math.PI * 0.92);
    ctx.stroke();
  }
  // Little satellite drifting past; it may be missing.
  if (!changed) {
    const sx = 104 + Math.sin(t * 0.7) * 4;
    roundRect(ctx, sx - 9, 84, 18, 14, 3, '#f2c078');
    rect(ctx, sx - 34, 86, 22, 10, '#4a90d9');
    rect(ctx, sx + 12, 86, 22, 10, '#4a90d9');
    line(ctx, sx, 84, sx, 72, '#dfe9ee', 2.6);
    circle(ctx, sx, 70, 3.4, '#ef5d60');
  }
  circle(ctx, 118, 224, 15, '#f7ecc8');
  circle(ctx, 112, 218, 4, 'rgba(214,196,150,0.9)');
  ctx.restore();
  ring(ctx, 176, 158, 118, '#6b8a99', 6);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.4;
    circle(ctx, 176 + Math.cos(a) * 118, 158 + Math.sin(a) * 118, 5, '#5e7d8c');
  }

  // Control panel, top right; one status light changes colour.
  roundRect(ctx, 452, 36, 92, 104, 12, '#33415e');
  roundRect(ctx, 464, 48, 68, 34, 6, '#7fe8c9');
  poly(ctx, [[470, 74], [486, 58], [500, 68], [516, 54], [526, 62], [526, 78], [470, 78]],
    'rgba(23,80,70,0.55)');
  const lights = ['#37c978', '#ffd23f', '#ef5d60', '#4a90d9'];
  lights.forEach((colour, i) => {
    const shown = changed && i === 1 ? '#b388ff' : colour;
    circle(ctx, 472 + i * 18, 102, 6.5, shown);
    circle(ctx, 470 + i * 18, 100, 2, 'rgba(255,255,255,0.7)');
  });
  for (let i = 0; i < 4; i++) roundRect(ctx, 464 + i * 18, 118, 13, 10, 3, '#5e6ba8');

  // Plant shelf under the panel; its flower changes colour.
  rect(ctx, 420, 196, 124, 9, '#8fa9b5');
  for (const x of [446, 492]) {
    poly(ctx, [[x - 15, 168], [x + 15, 168], [x + 11, 196], [x - 11, 196]], '#c75146');
    for (const lean of [-14, 0, 14]) {
      ellipse(ctx, x + lean * 0.75, 152 - Math.abs(lean) * 0.35, 7, 15, '#3aa65c', lean / 26);
    }
  }
  flower(ctx, 492, 140, changed ? '#7fd4e8' : '#ff8fab', '#ffd23f', 0.95);
  flower(ctx, 446, 146, '#ffd23f', '#e07b1f', 0.8);

  // Astronaut gardener floating right of the window; chest star changes.
  const bob = Math.sin(t * 1.4) * 5;
  const ax = 372;
  const ay = 196 + bob;
  line(ctx, ax - 30, ay + 26, ax - 58, ay + 58, '#eef4f7', 17);
  line(ctx, ax + 30, ay + 26, ax + 60, ay + 6, '#eef4f7', 17);
  circle(ctx, ax - 60, ay + 62, 11, '#ffb340');
  circle(ctx, ax + 64, ay + 2, 11, '#ffb340');
  line(ctx, ax - 16, ay + 66, ax - 30, ay + 104, '#eef4f7', 19);
  line(ctx, ax + 18, ay + 66, ax + 38, ay + 98, '#eef4f7', 19);
  ellipse(ctx, ax - 34, ay + 110, 15, 9, '#ef5d60', 0.4);
  ellipse(ctx, ax + 44, ay + 104, 15, 9, '#ef5d60', -0.4);
  roundRect(ctx, ax - 36, ay - 6, 72, 80, 24, '#f7fafc');
  ctx.beginPath();
  ctx.roundRect(ax - 36, ay - 6, 72, 80, 24);
  ctx.strokeStyle = '#b9ccd4';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  roundRect(ctx, ax - 36, ay + 44, 72, 12, 6, '#ffb340');
  star(ctx, ax, ay + 24, 13, changed ? '#37c978' : '#ef5d60');
  circle(ctx, ax - 20, ay + 24, 5, '#4a90d9');
  circle(ctx, ax + 20, ay + 24, 5, '#37c978');
  circle(ctx, ax, ay - 38, 37, '#f7fafc');
  ring(ctx, ax, ay - 38, 37, '#b9ccd4', 3.5);
  ellipse(ctx, ax, ay - 36, 27, 24, '#274b73');
  ellipse(ctx, ax - 9, ay - 46, 13, 8, 'rgba(174,230,245,0.85)', -0.5);
  circle(ctx, ax + 10, ay - 28, 5, 'rgba(174,230,245,0.55)');
  roundRect(ctx, ax + 30, ay - 62, 12, 30, 6, '#ffb340');

  // Floating wrench near the astronaut's hand; it may be gone.
  if (!changed) {
    ctx.save();
    ctx.translate(452, 128 + bob);
    ctx.rotate(0.7);
    rect(ctx, -5, -6, 10, 44, '#8fa9b5');
    ring(ctx, 0, -14, 11, '#8fa9b5', 8);
    ctx.restore();
  }
  // Floating watering bulb and seed packet.
  circle(ctx, 312, 96 + Math.sin(t * 1.1 + 2) * 4, 13, '#1fa8a0');
  poly(ctx, [[300, 88], [282, 76], [280, 86], [298, 100]], '#17857f');
  ctx.save();
  ctx.translate(330, 300 + Math.sin(t * 1.3 + 1) * 4);
  ctx.rotate(-0.25);
  roundRect(ctx, -16, -22, 32, 44, 4, '#ffd23f');
  flower(ctx, 0, -4, '#ff8fab', '#fff3c4', 0.7);
  ctx.restore();

  // Tomato plant in its grow-pod, centre bottom; a tomato is missing.
  poly(ctx, [[238, 420], [252, 356], [322, 356], [336, 420]], '#5e7d8c');
  rect(ctx, 246, 344, 82, 16, '#6b4a3a');
  line(ctx, 287, 344, 287, 272, '#2e8b4f', 6);
  for (const [x, y, lean] of [[258, 306, -0.8], [316, 300, 0.8], [266, 276, -0.7], [310, 268, 0.7]]) {
    ellipse(ctx, x, y, 22, 10, '#3aa65c', lean);
  }
  const tomatoes = [[262, 322], [312, 326], [287, 292]];
  tomatoes.forEach(([x, y], i) => {
    if (changed && i === 1) return;
    circle(ctx, x, y, 13, '#ef5d60');
    circle(ctx, x - 4, y - 4, 4, 'rgba(255,255,255,0.65)');
    star(ctx, x, y - 13, 6, '#2e8b4f', 5);
  });
  flower(ctx, 287, 258, '#ffd23f', '#e07b1f', 0.75);

  // Helper robot bottom left; its eye changes colour.
  ellipse(ctx, 104, 404, 44, 10, 'rgba(23,48,58,0.18)');
  roundRect(ctx, 66, 316, 76, 76, 20, '#f7fafc');
  roundRect(ctx, 78, 330, 52, 34, 12, '#33415e');
  circle(ctx, 104, 347, 12, changed ? '#ef5d60' : '#7fe8c9');
  circle(ctx, 100, 343, 4, '#ffffff');
  line(ctx, 104, 316, 104, 296, '#8fa9b5', 5);
  circle(ctx, 104, 292, 7, '#ffb340');
  ellipse(ctx, 58, 352, 11, 22, '#dfe9ee', 0.35);
  ellipse(ctx, 150, 352, 11, 22, '#dfe9ee', -0.35);
  heart(ctx, 104, 380, 11, '#ff8fab');
  rect(ctx, 82, 392, 44, 12, 6, '#8fa9b5');

  // Coolant hose snaking along the floor; one segment changes colour.
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#4a90d9';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.moveTo(150, 398);
  ctx.quadraticCurveTo(210, 376, 252, 398);
  ctx.stroke();
  ctx.strokeStyle = changed ? '#ffb340' : '#4a90d9';
  ctx.beginPath();
  ctx.moveTo(336, 398);
  ctx.quadraticCurveTo(400, 374, 452, 396);
  ctx.stroke();
  ctx.strokeStyle = '#4a90d9';
  ctx.beginPath();
  ctx.moveTo(452, 396);
  ctx.quadraticCurveTo(500, 412, 540, 398);
  ctx.stroke();

  // Direction sign on the right wall; its arrow flips.
  roundRect(ctx, 462, 252, 76, 44, 9, '#ffd23f');
  ctx.strokeStyle = '#8a5410';
  ctx.lineWidth = 4;
  ctx.strokeRect(462, 252, 76, 44);
  if (changed) {
    poly(ctx, [[522, 262], [492, 262], [492, 254], [472, 274], [492, 294], [492, 286], [522, 286]], '#5b3413');
  } else {
    poly(ctx, [[478, 262], [508, 262], [508, 254], [528, 274], [508, 294], [508, 286], [478, 286]], '#5b3413');
  }
  label(ctx, 'GARDEN', 500, 312, 12, '#5e7d8c');
}

function heart(ctx, x, y, s, fill) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.9);
  ctx.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.8, y - s * 1.2, x, y - s * 0.45);
  ctx.bezierCurveTo(x + s * 0.8, y - s * 1.2, x + s * 1.5, y - s * 0.1, x, y + s * 0.9);
  ctx.fillStyle = fill;
  ctx.fill();
}

const orbitDiffs = [
  { x: 196, y: 178, r: 58, label: "the planet lost its ring" },
  { x: 104, y: 88, r: 40, label: 'the satellite drifted away' },
  { x: 490, y: 102, r: 24, label: 'a status light changed colour' },
  { x: 492, y: 140, r: 26, label: 'the shelf flower changed colour' },
  { x: 372, y: 220, r: 30, label: "the astronaut's star changed colour" },
  { x: 452, y: 128, r: 30, label: 'the floating wrench is gone' },
  { x: 312, y: 326, r: 26, label: 'a tomato is missing' },
  { x: 104, y: 347, r: 26, label: "the robot's eye changed colour" },
  { x: 396, y: 390, r: 36, label: 'a hose segment changed colour' },
  { x: 500, y: 274, r: 34, label: 'the sign arrow flipped' },
];

/* ------------------------------------------------------------------ */
/* The scene catalogue, easiest first.                                 */
/* ------------------------------------------------------------------ */

export const SCENES = [
  {
    id: 'garden', name: 'Dawn Garden', seconds: 180,
    tagline: 'A cottage garden at first light — warm up those eyes.',
    paint: paintGarden, diffs: gardenDiffs,
  },
  {
    id: 'harbor', name: 'Harbor at Dusk', seconds: 200,
    tagline: 'Sails, gulls and a lighthouse beam over the evening tide.',
    paint: paintHarbor, diffs: harborDiffs,
  },
  {
    id: 'kitchen', name: 'The Cozy Kitchen', seconds: 220,
    tagline: 'Steam, toast and a clock that cannot make up its mind.',
    paint: paintKitchen, diffs: kitchenDiffs,
  },
  {
    id: 'forest', name: 'Moonlit Forest', seconds: 240,
    tagline: 'An owl, a fox and fireflies under a crescent moon.',
    paint: paintForest, diffs: forestDiffs,
  },
  {
    id: 'orbit', name: 'Orbital Greenhouse', seconds: 260,
    tagline: 'Tomatoes in zero gravity, one ringed planet out the window.',
    paint: paintOrbit, diffs: orbitDiffs,
  },
];

export { PANEL_W, PANEL_H };
