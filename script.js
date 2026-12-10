(function () {
  /* hero: crossfading banners with arrows, progress bars, swipe and autoplay */
  const hero = document.getElementById('hero'), slides = [...hero.querySelectorAll('.slide')], n = slides.length;
  const dots = [...document.querySelectorAll('#dots button')], cnt = document.getElementById('cnt');
  const DELAY = 2000, still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let i = 0, timer, x0 = null;
  function go(k) {
    i = (k + n) % n;
    slides.forEach((s, j) => { s.classList.toggle('on', j === i); s.setAttribute('aria-hidden', j !== i); s.inert = j !== i; });
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
    cnt.textContent = String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
    clearTimeout(timer); if (!still) timer = setTimeout(() => go(i + 1), DELAY);
  }
  document.getElementById('next').onclick = () => go(i + 1);
  document.getElementById('prev').onclick = () => go(i - 1);
  dots.forEach((d, j) => d.onclick = () => go(j));
  hero.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  hero.addEventListener('touchend', e => {
    if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) go(dx < 0 ? i + 1 : i - 1);
  });
  document.addEventListener('visibilitychange', () => document.hidden ? clearTimeout(timer) : go(i));
  go(0);

  /* highlight the nav item for the section on screen */
  spy();

  /* phones: popular recipes rail */
  const rail = document.getElementById('home-rail');
  if (rail && typeof RECIPES !== 'undefined') {
    RECIPE_EAGER = 0;
    const pick = ['idiyappam-biryani', 'lemon-idiyappam', 'chicken-gravy-idiyappam', 'tomato-idiyappam', 'coconut-milk-idiyappam', 'idiyappam-pulao'];
    rail.innerHTML = pick.map(id => RECIPES.find(r => r.id === id)).filter(Boolean).map(recipeCard).join('');
  }

  /* contact form */
  const f = document.getElementById('cform');
  if (f) f.addEventListener('submit', e => { e.preventDefault(); document.getElementById('sent').hidden = false; f.reset(); });
})();
