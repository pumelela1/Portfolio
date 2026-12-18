// PROJECTS: Coursework, Off the syllabus, Certificates.
// All text/links/images come from src/data/projects.json and certificates.json
import './projects.css';
import data from '../../data/projects.json';
import certData from '../../data/certificates.json';
import { hasSketch, drawSketch } from './sketches.js';

const BASE = import.meta.env.BASE_URL; // "/Portfolio/"
const LINK_LABELS = { report: 'Read the report', github: 'GitHub', docs: 'Documentation', youtube: 'YouTube', live: 'Live site', certificate: 'Certificate' };

function imageSlot(p) {
  // Hand-drawn sketch if this project has one, otherwise a picture if there is one
  if (hasSketch(p.id)) return `<div class="proj-img proj-sketch" data-sketch="${p.id}"></div>`;
  if (!p.image) return '';
  return `<img class="proj-img" src="${BASE}images/projects/${p.image}" alt="${p.imageAlt || p.title}" loading="lazy">`;
}

function links(p) {
  // Only show links that exist
  const html = Object.entries(p.links)
    .filter(([, url]) => url)
    .map(([k, url]) => `<a href="${url}" target="_blank" rel="noopener">${LINK_LABELS[k] || k}</a>`)
    .join('');
  return html ? `<div class="proj-links">${html}</div>` : '';
}

function card(p) {
  return `
    <article class="proj-card" id="project-${p.id}">
      ${imageSlot(p)}
      <h4>${p.title}</h4>
      <p class="proj-meta">${p.meta}</p>
      <p class="proj-desc">${p.description}</p>
      <p><b>What:</b> ${p.what}</p>
      <p><b>How:</b> ${p.how}</p>
      ${p.result ? `<p><b>Result:</b> ${p.result}</p>` : ''}
      ${p.certificates ? `<p class="proj-meta"><b>Certificates:</b> ${p.certificates.join(' · ')}</p>` : ''}
      ${links(p)}
    </article>`;
}

export function mountProjects(el) {
  const course = data.projects.filter((p) => p.group === 'coursework');
  const off = data.projects.filter((p) => p.group === 'offsyllabus');

  el.classList.add('section', 'projects');
  el.innerHTML = `
    <p class="section-label">Projects</p>
    <h2>Projects</h2>

    <h3 class="proj-group">Coursework</h3>
    <div class="proj-grid">${course.map(card).join('')}</div>

    <h3 class="proj-group">Off the <em>syllabus</em></h3>
    <div class="proj-grid">${off.map(card).join('')}</div>

    <h3 class="proj-group">Certificates</h3>
    <ul class="proj-certs">
      ${certData.certificates.map((c) => `
        <li>${c.title} <span class="proj-meta">· ${c.issuer}</span>
          ${c.images.length ? `<button class="proj-cert-view" type="button" data-imgs="${c.images.map((f) => BASE + 'certificates/' + f).join('|')}" data-title="${c.title}">View${c.images.length > 1 ? ` (${c.images.length})` : ''}</button>` : ''}
          ${c.verify ? `<a href="${c.verify}" target="_blank" rel="noopener">${c.images.length ? 'Verify' : 'View'}</a>` : ''}
        </li>`).join('')}
    </ul>

    <dialog class="proj-dialog">
      <img alt="">
      <div class="proj-dialog-bar">
        <button class="proj-dialog-prev" type="button" aria-label="Previous">←</button>
        <span class="proj-dialog-count"></span>
        <button class="proj-dialog-next" type="button" aria-label="Next">→</button>
        <button class="proj-dialog-close" type="button">Close</button>
      </div>
    </dialog>
  `;

  // certificate pop-up: shows the image(s) on the page, nothing downloads
  const dlg = el.querySelector('.proj-dialog');
  const img = dlg.querySelector('img');
  let list = [], idx = 0, title = '';
  function show() {
    img.src = list[idx]; img.alt = `${title} certificate ${idx + 1}`;
    const many = list.length > 1;
    dlg.querySelector('.proj-dialog-count').textContent = many ? `${idx + 1} of ${list.length}` : '';
    dlg.querySelectorAll('.proj-dialog-prev, .proj-dialog-next').forEach((b) => { b.hidden = !many; });
  }
  el.querySelectorAll('.proj-cert-view').forEach((b) => b.addEventListener('click', () => {
    list = b.dataset.imgs.split('|'); idx = 0; title = b.dataset.title;
    show(); dlg.showModal();
  }));
  dlg.querySelector('.proj-dialog-prev').addEventListener('click', () => { idx = (idx - 1 + list.length) % list.length; show(); });
  dlg.querySelector('.proj-dialog-next').addEventListener('click', () => { idx = (idx + 1) % list.length; show(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') dlg.querySelector('.proj-dialog-next').click();
    if (e.key === 'ArrowLeft') dlg.querySelector('.proj-dialog-prev').click();
  });
  dlg.querySelector('.proj-dialog-close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // click outside closes

  // draw the sketches into their slots
  el.querySelectorAll('.proj-sketch').forEach((slot) => {
    const p = data.projects.find((x) => x.id === slot.dataset.sketch);
    slot.appendChild(drawSketch(p.id, p.title));
  });
}
