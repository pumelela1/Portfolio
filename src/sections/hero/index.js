// HERO (landing). Full screen: a typed greeting with your name. Nothing else.
import './hero.css';
import site from '../../data/site.json';

const [FIRST, ...REST] = site.name.split(' ');
const LAST = REST.join(' ');

// Types the greeting, then the first name, then the surname, one letter at a time.
function typeIntro(el) {
  const parts = [
    [el.querySelector('.hero-greet'), site.heroGreeting || "Hi, I'm"],
    [el.querySelector('.hero-first'), FIRST],
    [el.querySelector('.hero-last'), LAST],
  ];
  const caret = el.querySelector('.hero-caret');

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    parts.forEach(([node, text]) => { node.textContent = text; });
    el.querySelector('.hero-name').appendChild(caret);
    el.classList.add('hero-typed-done');
    return;
  }

  let part = 0, i = 0;
  function step() {
    const [node, text] = parts[part];
    node.textContent = text.slice(0, ++i);
    node.appendChild(caret);              // caret follows the text being typed
    if (i >= text.length) { part++; i = 0; }
    if (part >= parts.length) { el.classList.add('hero-typed-done'); return; }
    setTimeout(step, i === 0 ? 350 : 70 + Math.random() * 60); // small pause between parts
  }
  setTimeout(step, 500);
}

export function mountHero(el) {
  el.classList.add('hero');
  el.innerHTML = `
    <div class="hero-text">
      <p class="hero-greet"></p>
      <h1 class="hero-name"><span class="hero-first"></span> <em class="hero-last"></em><span class="hero-caret" aria-hidden="true"></span></h1>
      <p class="hero-line">${site.heroLine}</p>
    </div>
    <span class="sr-only">${site.heroGreeting || "Hi, I'm"} ${site.name}</span>
    <a class="hero-scroll" href="#about">scroll ↓</a>
  `;
  typeIntro(el);
}
