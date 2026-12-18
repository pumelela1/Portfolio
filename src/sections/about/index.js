// ABOUT + SKILLS. Text comes from src/data/site.json
import './about.css';
import site from '../../data/site.json';

export function mountAbout(el) {
  el.classList.add('section', 'about');
  el.innerHTML = `
    <p class="section-label">About</p>
    <h2>About <em>me</em></h2>
    <div class="about-grid">
      <p class="about-lead">${site.aboutLead}</p>
      <div class="about-body">
        ${site.about.map((p) => `<p>${p}</p>`).join('')}
      </div>
    </div>

    <h3 class="about-sub">Skills</h3>
    <dl class="about-skills">
      ${Object.entries(site.skills).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}
    </dl>
  `;
}
