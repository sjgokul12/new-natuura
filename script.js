(function () {
  /* hero slider */
  const track = document.getElementById('track'), slides = [...track.children], n = slides.length;
  const dots = [...document.querySelectorAll('#dots button')], hero = document.getElementById('hero');
  const DELAY = 7000;
  let i = 0, timer, startX = 0, dx = 0, drag = false;
  function go(k) {
    i = (k + n) % n;
    track.style.transition = '';
    track.style.transform = 'translateX(' + (-i * 100) + '%)';
    document.getElementById('cnt').textContent = String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
    slides.forEach((s, j) => { s.classList.toggle('on', j === i); s.setAttribute('aria-hidden', j !== i); });
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
    clearInterval(timer); timer = setInterval(() => go(i + 1), DELAY);
  }
  document.getElementById('next').onclick = () => go(i + 1);
  document.getElementById('prev').onclick = () => go(i - 1);
  dots.forEach((d, j) => d.onclick = () => go(j));
  document.addEventListener('keydown', e => {
    if (e.target.closest('input,textarea')) return;
    if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1);
  });
  hero.addEventListener('pointerdown', e => {
    if (e.target.closest('button,a')) return;
    drag = true; startX = e.clientX; dx = 0; track.style.transition = 'none'; clearInterval(timer);
  });
  addEventListener('pointermove', e => {
    if (!drag) return; dx = e.clientX - startX;
    track.style.transform = 'translateX(calc(' + (-i * 100) + '% + ' + dx + 'px))';
  });
  addEventListener('pointerup', () => {
    if (!drag) return; drag = false;
    const t = hero.clientWidth * 0.1; go(dx < -t ? i + 1 : dx > t ? i - 1 : i);
  });
  go(0);

  /* highlight the nav item for the section on screen */
  spy();

  /* contact form */
  const f = document.getElementById('cform');
  f.addEventListener('submit', e => { e.preventDefault(); document.getElementById('sent').hidden = false; f.reset(); });
})();
