// Tiny "hand-drawn" SVG helper: wobbly lines, shapes, arrows, highlighter and handwriting.
// Every draw is slightly different, like real pen strokes.
const NS = 'http://www.w3.org/2000/svg';
export const INK = '#111111';
export const PINK = '#ff2e7e';
export const BLUE = '#2f6bff';

const j = (r) => (Math.random() - 0.5) * 2 * r; // jitter

export function makeSketch(width = 400, height = 225) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
  svg.setAttribute('role', 'img');
  const layer = (name) => { const g = document.createElementNS(NS, 'g'); g.setAttribute('class', name); svg.appendChild(g); return g; };
  const back = layer('sk-back');   // highlighter goes behind everything
  const front = layer('sk-front');

  function el(tag, attrs, parent = front) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  }

  // one wobbly stroke between two points (drawn twice, like a quick pen)
  function strokePath(x1, y1, x2, y2, r) {
    const mx = (x1 + x2) / 2 + j(r * 1.5), my = (y1 + y2) / 2 + j(r * 1.5);
    return `M${x1 + j(r)},${y1 + j(r)} Q${mx},${my} ${x2 + j(r)},${y2 + j(r)}`;
  }
  function line(x1, y1, x2, y2, o = {}) {
    const r = o.rough ?? 1.4;
    const d = strokePath(x1, y1, x2, y2, r) + ' ' + strokePath(x1, y1, x2, y2, r * 0.8);
    return el('path', { d, fill: 'none', stroke: o.stroke || INK, 'stroke-width': o.width || 1.8, 'stroke-linecap': 'round', 'stroke-dasharray': o.dash || 'none' }, o.parent);
  }
  function poly(pts, o = {}) {
    for (let i = 0; i < pts.length - (o.open ? 1 : 0); i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length];
      line(a[0], a[1], b[0], b[1], o);
    }
    if (o.fill) el('polygon', { points: pts.map((p) => p.join(',')).join(' '), fill: o.fill, opacity: o.fillOpacity ?? 1, stroke: 'none' }, back);
  }
  function rect(x, y, w, h, o = {}) {
    if (o.rotate) {
      const cx = x + w / 2, cy = y + h / 2, a = (o.rotate * Math.PI) / 180;
      const rot = ([px, py]) => [cx + (px - cx) * Math.cos(a) - (py - cy) * Math.sin(a), cy + (px - cx) * Math.sin(a) + (py - cy) * Math.cos(a)];
      return poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]].map(rot), o);
    }
    poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], o);
  }
  function ellipse(cx, cy, w, h, o = {}) {
    const n = 22, pts = [];
    const start = Math.random() * Math.PI * 2;
    for (let pass = 0; pass < 2; pass++) {
      let d = '';
      for (let i = 0; i <= n + 2; i++) {            // overshoot a little, like a hand-drawn circle
        const t = start + (i / n) * Math.PI * 2;
        const rx = w / 2 + j(w * 0.025), ry = h / 2 + j(h * 0.025);
        const px = cx + rx * Math.cos(t), py = cy + ry * Math.sin(t);
        d += (i ? ' L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1);
        if (pass === 0) pts.push([px, py]);
      }
      el('path', { d, fill: 'none', stroke: o.stroke || INK, 'stroke-width': o.width || 1.8, 'stroke-linejoin': 'round' }, o.parent);
    }
    if (o.fill) el('ellipse', { cx, cy, rx: w / 2 - 1, ry: h / 2 - 1, fill: o.fill, opacity: o.fillOpacity ?? 1 }, o.fillFront ? front : back);
  }
  const circle = (cx, cy, d, o) => ellipse(cx, cy, d, d, o);
  function dot(cx, cy, d, color = INK) { el('ellipse', { cx: cx + j(0.6), cy: cy + j(0.6), rx: d / 2, ry: d / 2 * (0.9 + Math.random() * 0.15), fill: color }); }

  function curve(pts, o = {}) {
    let d = `M${pts[0][0] + j(1)},${pts[0][1] + j(1)}`;
    for (let i = 1; i < pts.length; i++) {
      const p0 = pts[i - 1], p1 = pts[i];
      const cx = (p0[0] + p1[0]) / 2 + j(3), cy = (p0[1] + p1[1]) / 2 + j(3);
      d += ` Q${cx},${cy} ${p1[0] + j(1)},${p1[1] + j(1)}`;
    }
    return el('path', { d, fill: 'none', stroke: o.stroke || INK, 'stroke-width': o.width || 1.8, 'stroke-linecap': 'round', 'stroke-dasharray': o.dash || 'none' }, o.parent);
  }
  function arrow(x1, y1, x2, y2, o = {}) {
    if (o.bend) {
      const mx = (x1 + x2) / 2 + o.bend[0], my = (y1 + y2) / 2 + o.bend[1];
      curve([[x1, y1], [mx, my], [x2, y2]], o);
      x1 = mx; y1 = my;
    } else line(x1, y1, x2, y2, o);
    const a = Math.atan2(y2 - y1, x2 - x1), h = o.head || 10;
    line(x2, y2, x2 - h * Math.cos(a - 0.45), y2 - h * Math.sin(a - 0.45), { ...o, dash: 'none' });
    line(x2, y2, x2 - h * Math.cos(a + 0.45), y2 - h * Math.sin(a + 0.45), { ...o, dash: 'none' });
  }

  // handwriting / labels
  function text(x, y, str, o = {}) {
    const t = el('text', {
      x, y, 'text-anchor': o.anchor || 'middle',
      'font-family': o.mono ? 'var(--font-mono), monospace' : '"Caveat", "Segoe Print", cursive',
      'font-size': o.size || 18, 'font-weight': o.bold ? 700 : 500, fill: o.fill || INK,
    });
    if (o.rotate) t.setAttribute('transform', `rotate(${o.rotate} ${x} ${y})`);
    t.textContent = str;
    return t;
  }
  // pink highlighter stroke behind a word / number
  function highlight(x, y, w, o = {}) {
    const h = o.height || 14;
    el('path', {
      d: `M${x + j(2)},${y + j(1.5)} L${x + w + j(2)},${y + j(2.5)}`,
      stroke: o.color || BLUE, 'stroke-width': h, 'stroke-linecap': 'round', opacity: o.opacity ?? 0.3, fill: 'none',
    }, back);
  }
  // handwritten side note with a little arrow pointing at something
  function note(x, y, str, to, o = {}) {
    text(x, y, str, { size: o.size || 17, fill: PINK, anchor: o.anchor || 'middle', rotate: o.rotate ?? -4 });
    if (to) arrow(to[0], to[1], to[2], to[3], { stroke: PINK, width: 1.5, rough: 1, head: 7, bend: o.bend || [0, -8] });
  }

  return { svg, line, poly, rect, ellipse, circle, dot, curve, arrow, text, highlight, note };
}
