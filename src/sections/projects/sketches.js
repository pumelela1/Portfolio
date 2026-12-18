// One hand-sketched picture per project: what goes in → what I built → the result.
// Keyed by the project "id" in src/data/projects.json.
import { makeSketch, PINK, BLUE, INK } from '../../ui/sketch.js';

const SKETCHES = {
  // 1. Soccer: a pitch, the predicted ball path, the result
  soccer(s) {
    s.rect(18, 22, 230, 160, { rough: 1.2 });
    s.line(133, 22, 133, 182, { rough: 1 });
    s.circle(133, 102, 44);
    s.rect(18, 72, 22, 60); s.rect(226, 72, 22, 60);
    [[58, 60], [58, 145], [98, 102], [168, 70], [196, 140]].forEach(([x, y]) => s.dot(x, y, 13));
    s.dot(222, 92, 11, PINK);
    s.curve([[168, 70], [195, 62], [218, 86]], { stroke: PINK, width: 1.8, dash: '5 5' });
    s.text(196, 52, 'predict the ball', { size: 15, fill: PINK });
    s.highlight(283, 70, 74, { height: 26 });
    s.text(320, 80, '14th', { size: 34, bold: true });
    s.text(320, 104, 'of 269 agents', { size: 18 });
    s.text(320, 134, '80% wins', { size: 22, bold: true });
    s.note(316, 196, 'v194, yes really', [270, 190, 236, 168], { bend: [0, 6] });
  },

  // 2. Short Order: orders → my scheduler → cooks, 100%
  'short-order'(s) {
    ['order 1', 'order 2', 'order 3'].forEach((t, i) => { s.rect(16, 34 + i * 48, 70, 32, { rotate: (i - 1) * 3 }); s.text(51, 55 + i * 48, t, { size: 17 }); });
    s.arrow(94, 98, 134, 98);
    s.ellipse(192, 98, 108, 74, { stroke: BLUE, width: 2.4, fill: BLUE, fillOpacity: 0.1 });
    s.text(192, 94, 'my', { size: 20, bold: true });
    s.text(192, 114, 'scheduler', { size: 20, bold: true });
    s.arrow(250, 98, 286, 78); s.arrow(250, 98, 286, 124);
    s.circle(310, 70, 38); s.text(310, 76, 'cook', { size: 16 });
    s.circle(310, 130, 38); s.text(310, 136, 'cook', { size: 16 });
    s.highlight(335, 190, 48, { height: 24 });
    s.text(360, 199, '100%', { size: 28, bold: true });
    s.note(170, 196, 'beat every textbook algorithm', null, { rotate: -2 });
  },

  // 3. ARL Mission Console: lab services → one console, safety gate
  arl(s) {
    s.ellipse(52, 48, 50, 26); s.line(52, 60, 52, 80); s.line(40, 80, 64, 80); s.text(52, 98, 'telescope', { size: 15 });
    s.curve([[24, 135], [36, 122], [52, 126], [62, 118], [78, 132], [70, 142], [30, 142], [24, 135]]); s.text(52, 162, 'weather', { size: 15 });
    s.curve([[52, 180], [42, 198], [52, 210], [62, 198], [52, 180]]); s.text(90, 205, 'water', { size: 15 });
    s.arrow(92, 70, 150, 98); s.arrow(92, 135, 150, 115); s.arrow(78, 195, 150, 132);
    s.rect(156, 62, 150, 100, { width: 2.2 });
    s.line(168, 85, 226, 85); s.line(168, 103, 210, 103); s.line(168, 121, 240, 121);
    s.circle(274, 92, 22, { stroke: PINK, fill: PINK, fillOpacity: 0.25 }); s.text(274, 98, '!', { size: 18, bold: true, fill: PINK });
    s.rect(262, 120, 34, 26, { stroke: PINK }); s.dot(279, 133, 10, PINK);
    s.note(322, 204, 'risky? confirm first', [318, 190, 290, 150], { bend: [8, -4], size: 16 });
    s.highlight(172, 190, 62, { height: 18 });
    s.text(202, 196, '239 tests', { size: 20, bold: true });
  },

  // 4. Adamas2Aurum: campus map pin + card battle
  adamas2aurum(s) {
    s.curve([[20, 150], [80, 128], [150, 140], [210, 120], [250, 132]]);
    s.curve([[30, 196], [100, 180], [180, 192], [250, 176]]);
    s.rect(42, 92, 34, 30); s.rect(160, 82, 44, 38); s.text(181, 106, 'MSL', { size: 13 });
    s.curve([[110, 120], [98, 92], [110, 76], [124, 76], [134, 92], [122, 120], [116, 132]], { stroke: PINK, width: 2.2 });
    s.circle(117, 92, 12, { stroke: PINK });
    s.text(120, 28, 'answer trivia at real spots', { size: 17 });
    s.rect(270, 58, 52, 74, { rotate: -12 }); s.text(296, 100, '?', { size: 30, bold: true });
    s.rect(322, 64, 52, 74, { rotate: 10, stroke: BLUE }); s.text(348, 106, '⚡', { size: 22, fill: BLUE });
    s.text(322, 170, 'card battle!', { size: 22, bold: true });
    s.highlight(276, 165, 92, { height: 16 });
    s.note(300, 205, 'live, over websockets', null, { rotate: -2 });
  },

  // 5. Stokvel: friends + money jar → app with chart
  stokvel(s) {
    [[40, 60], [40, 150], [130, 40], [130, 170]].forEach(([x, y]) => { s.circle(x, y, 22); s.line(x, y + 11, x, y + 26); });
    s.rect(72, 78, 44, 56); s.ellipse(94, 78, 44, 10); s.text(94, 112, 'R', { size: 22, bold: true });
    s.arrow(130, 108, 196, 108, { stroke: PINK });
    s.rect(206, 30, 82, 156, { width: 2.2 });
    s.line(218, 160, 218, 120); s.line(236, 160, 236, 100); s.line(254, 160, 254, 84); s.line(272, 160, 272, 66, { stroke: BLUE, width: 3 });
    s.line(214, 162, 280, 162);
    s.text(247, 52, 'savings', { size: 15 });
    s.highlight(316, 76, 70, { height: 18 });
    s.text(350, 82, 'live site', { size: 20, bold: true });
    s.text(350, 110, 'contributions', { size: 15 });
    s.text(350, 128, '+ payouts', { size: 15 });
    s.note(110, 212, 'no more paper books', null, { rotate: -3 });
  },

  // 6. GENESIS: office → lab → chase
  genesis(s) {
    const lv = [['office', 22], ['lab', 150], ['chase', 278]];
    lv.forEach(([t, x], i) => {
      s.rect(x, 70, 100, 80, { stroke: i === 2 ? PINK : INK, width: i === 2 ? 2.6 : 1.8 });
      s.text(x + 50, 168, `level ${i + 1}: ${t}`, { size: 16, bold: i === 2 });
      if (i < 2) s.arrow(x + 106, 110, x + 124, 110);
    });
    s.circle(62, 104, 26); s.line(72, 114, 88, 132, { width: 3 });
    s.rect(176, 92, 20, 36); s.rect(204, 100, 20, 28);
    s.curve([[290, 132], [312, 112], [334, 124], [356, 98], [370, 104]], { stroke: BLUE, dash: '5 4' });
    s.dot(370, 102, 9);
    s.note(328, 36, 'I built this one', [322, 44, 326, 66], { bend: [-6, 0] });
    s.text(130, 36, 'a 3D murder mystery', { size: 18 });
  },

  // 7. Wearable ML: signals → features → activity
  'wearable-ml'(s) {
    for (let k = 0; k < 3; k++) {
      const y = 60 + k * 45, pts = [];
      for (let i = 0; i <= 10; i++) pts.push([18 + i * 10, y + Math.sin(i * 1.3 + k) * (8 + k * 3)]);
      s.curve(pts);
    }
    s.text(68, 200, '14 sensors', { size: 16 });
    s.arrow(130, 105, 160, 105);
    s.rect(166, 66, 106, 80, { stroke: BLUE, width: 2.4, fill: BLUE, fillOpacity: 0.07 });
    s.text(219, 98, 'features', { size: 20, bold: true });
    s.text(219, 122, 'FFT · PCA', { size: 15 });
    s.arrow(278, 105, 304, 105);
    ['walk', 'run', 'sit'].forEach((t, i) => { s.rect(312, 64 + i * 30, 66, 24); s.text(345, 81 + i * 30, t, { size: 16 }); });
    s.highlight(300, 190, 84, { height: 20 });
    s.text(342, 197, '0.801 Kaggle', { size: 19, bold: true });
    s.note(206, 40, 'my part: the features', [206, 46, 210, 62], { bend: [6, 0] });
  },

  // 8. Wits Snake: grid, obstacles, A* path
  snake(s) {
    for (let i = 0; i <= 6; i++) { s.line(30 + i * 32, 22, 30 + i * 32, 214, { rough: 0.5, width: 0.8 }); s.line(30, 22 + i * 32, 222, 22 + i * 32, { rough: 0.5, width: 0.8 }); }
    [[3, 2], [3, 3], [3, 4], [3, 5], [1, 3], [2, 3]].forEach(([c, r]) => s.rect(32 + c * 32, 24 + r * 32, 28, 28, { fill: INK, fillOpacity: 0.85 }));
    s.curve([[46, 166], [46, 118], [46, 70], [126, 70], [206, 70], [206, 118], [206, 166]], { stroke: PINK, dash: '6 5', width: 2.2 });
    s.dot(46, 166, 14); s.dot(206, 166, 13, PINK);
    s.text(310, 82, 'A* search', { size: 26, bold: true });
    s.highlight(262, 76, 98, { height: 18 });
    s.text(310, 112, 'finds the safe path', { size: 17 });
    s.text(310, 134, 'and re-plans every move', { size: 17 });
    s.note(300, 190, "don't hit the walls", [262, 186, 220, 170], { bend: [0, 6] });
  },

  // 9. Todo app: checklist on your own laptop
  todo(s) {
    s.rect(60, 30, 150, 170, { width: 2.2 });
    ['plan', 'build', 'test', 'ship'].forEach((t, i) => {
      const y = 62 + i * 36;
      s.rect(76, y - 12, 18, 18);
      if (i < 3) s.curve([[78, y - 3], [84, y + 3], [96, y - 14]], { stroke: PINK, width: 2.4 });
      s.text(140, y + 3, t, { size: 19, anchor: 'start' });
    });
    s.rect(250, 82, 110, 70); s.line(240, 156, 370, 156, { width: 2.2 });
    s.text(305, 124, 'my laptop', { size: 17 });
    s.highlight(252, 186, 108, { height: 18 });
    s.text(306, 193, 'no accounts', { size: 19, bold: true });
    s.note(300, 48, 'local-first', [300, 56, 300, 76], { bend: [4, 0] });
  },

  // 10. AI Racing: track, racing line, lap times
  racing(s) {
    s.ellipse(120, 112, 200, 150, { width: 2 });
    s.ellipse(120, 112, 130, 82);
    s.curve([[40, 112], [52, 62], [120, 46], [190, 64], [204, 112], [186, 160], [120, 176], [54, 160], [40, 112]], { stroke: BLUE, dash: '6 5', width: 2 });
    s.rect(30, 96, 22, 13, { fill: INK, fillOpacity: 0.85 });
    s.text(308, 72, '1:40', { size: 26 }); s.line(282, 66, 334, 64, { stroke: PINK, width: 2 });
    s.arrow(308, 82, 308, 108);
    s.highlight(276, 128, 64, { height: 26 });
    s.text(308, 138, '1:12', { size: 34, bold: true });
    s.text(308, 164, '0 damage · 284 km/h', { size: 15 });
    s.note(120, 214, 'planned every metre', [110, 204, 90, 180], { bend: [-8, 0] });
  },

  // 11. RAT: git history → who changed what
  rat(s) {
    s.line(30, 112, 200, 112, { width: 2.2 });
    [40, 80, 120, 160, 196].forEach((x) => s.circle(x, 112, 12, { fill: '#fff', fillFront: true }));
    s.curve([[80, 112], [100, 70], [140, 70]]); s.circle(140, 70, 12);
    s.curve([[120, 112], [140, 158], [176, 158]]); s.circle(176, 158, 12);
    s.text(110, 40, 'any git repo', { size: 17 });
    s.arrow(214, 112, 244, 112);
    s.text(312, 52, 'who changed what', { size: 17, bold: true });
    [['src/', 92], ['api/', 60], ['tests/', 34]].forEach(([t, w], i) => {
      const y = 76 + i * 30;
      s.text(268, y + 13, t, { size: 15, anchor: 'end' });
      s.rect(274, y, w, 18, { stroke: i === 0 ? BLUE : INK, fill: i === 0 ? BLUE : 'none', fillOpacity: 0.22 });
    });
    s.note(314, 190, 'every single commit', null, { rotate: -2, size: 16 });
  },

  // 12. Hlehle Cooks: dish on laptop + phone
  hlehle(s) {
    s.rect(40, 50, 190, 120, { width: 2.2 }); s.line(24, 176, 246, 176, { width: 2.4 });
    s.ellipse(135, 120, 110, 40); s.ellipse(135, 116, 60, 18, { stroke: PINK });
    s.curve([[118, 96], [112, 84], [120, 72], [114, 60]], { width: 1.4 });
    s.curve([[138, 94], [132, 82], [140, 70], [134, 58]], { width: 1.4 });
    s.rect(280, 64, 66, 118, { width: 2.2 });
    s.ellipse(313, 130, 46, 18); s.ellipse(313, 127, 24, 9, { stroke: PINK });
    s.text(135, 36, "a chef's website", { size: 19, bold: true });
    s.highlight(268, 206, 90, { height: 16 });
    s.note(313, 212, 'phones too', [300, 198, 306, 186], { rotate: -3, bend: [-6, 0] });
  },
};

export function hasSketch(id) { return id in SKETCHES; }

export function drawSketch(id, title) {
  const s = makeSketch();
  s.svg.setAttribute('aria-label', `Sketch explaining ${title}`);
  SKETCHES[id](s);
  return s.svg;
}
