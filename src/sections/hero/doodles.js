// Small hand-drawn doodles that float around the name on the landing.
// Same pen style as the project sketches.
import { makeSketch, PINK, BLUE } from '../../ui/sketch.js';

const DOODLES = {
  // Rubik's cube (my hobby)
  cube(s) {
    s.poly([[60, 18], [102, 38], [60, 58], [18, 38]], { fill: BLUE, fillOpacity: 0.16 });
    s.poly([[18, 38], [60, 58], [60, 102], [18, 82]]);
    s.poly([[60, 58], [102, 38], [102, 82], [60, 102]]);
    s.line(32, 45, 32, 89, { width: 1.2 }); s.line(46, 51, 46, 95, { width: 1.2 });
    s.line(18, 53, 60, 73, { width: 1.2 }); s.line(18, 67, 60, 87, { width: 1.2 });
    s.line(74, 51, 74, 95, { width: 1.2 }); s.line(88, 45, 88, 89, { width: 1.2 });
    s.line(60, 73, 102, 53, { width: 1.2 }); s.line(60, 87, 102, 67, { width: 1.2 });
  },
  // soccer ball
  ball(s) {
    s.circle(60, 60, 78);
    s.poly([[60, 46], [73, 55], [68, 70], [52, 70], [47, 55]], { fill: '#111', fillOpacity: 0.9 });
    s.line(60, 46, 60, 23); s.line(73, 55, 94, 47); s.line(68, 70, 82, 88); s.line(52, 70, 38, 88); s.line(47, 55, 26, 47);
  },
  // git branch
  branch(s) {
    s.line(18, 70, 102, 70, { width: 2 });
    [24, 52, 80].forEach((x) => s.circle(x, 70, 13, { fill: '#fff', fillFront: true }));
    s.curve([[52, 70], [62, 40], [90, 36]], { stroke: PINK, width: 2 });
    s.circle(96, 36, 13, { stroke: PINK });
  },
  // terminal
  term(s) {
    s.rect(14, 26, 92, 68, { width: 2 });
    s.line(14, 40, 106, 40, { width: 1.2 });
    s.text(26, 66, '>', { size: 22, bold: true, anchor: 'start' });
    s.line(44, 66, 60, 66, { stroke: BLUE, width: 3 });
  },
};

export function mountDoodles(container) {
  Object.keys(DOODLES).forEach((name) => {
    const s = makeSketch(120, 120);
    s.svg.setAttribute('aria-hidden', 'true');
    DOODLES[name](s);
    const wrap = document.createElement('div');
    wrap.className = `hero-doodle hero-doodle-${name}`;
    wrap.appendChild(s.svg);
    container.appendChild(wrap);
  });
}
