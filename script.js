(function () {
  const STEAM='<svg class="steam" viewBox="0 0 100 60"><path d="M25 58c-8-10 8-16 0-26s8-16 0-26"/><path d="M50 58c-8-10 8-16 0-26s8-16 0-26"/><path d="M75 58c-8-10 8-16 0-26s8-16 0-26"/></svg>';
  document.querySelectorAll('.plate').forEach(e => e.insertAdjacentHTML('beforeend', STEAM));
  const track = document.getElementById('track'), slides = [...track.children], n = slides.length;
  const dots = [...document.querySelectorAll('#dots button')], hero = document.getElementById('hero');
  let i = 0, timer, startX = 0, dx = 0, drag = false;
  function go(k) {
    i = (k + n) % n;
    track.style.transition = '';
    track.style.transform = 'translateX(' + (-i * 100) + '%)';
    document.getElementById('cnt').textContent = String(i + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
    slides.forEach((s, j) => s.classList.toggle('on', j === i));
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
    clearInterval(timer); timer = setInterval(() => go(i + 1), 7000);
  }
  document.getElementById('next').onclick = () => go(i + 1);
  document.getElementById('prev').onclick = () => go(i - 1);
  dots.forEach((d, j) => d.onclick = () => go(j));
  document.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(i + 1); if (e.key === 'ArrowLeft') go(i - 1); });
  hero.addEventListener('pointerdown', e => {
    if (e.target.closest('button,a')) return;
    drag = true; startX = e.clientX; dx = 0; track.style.transition = 'none'; clearInterval(timer);
  });
  window.addEventListener('pointermove', e => {
    if (!drag) return; dx = e.clientX - startX;
    track.style.transform = 'translateX(calc(' + (-i * 100) + '% + ' + dx + 'px))';
  });
  window.addEventListener('pointerup', () => {
    if (!drag) return; drag = false;
    const t = hero.clientWidth * 0.1; go(dx < -t ? i + 1 : dx > t ? i - 1 : i);
  });
  go(0);
  const f = document.getElementById('cform');
  f.addEventListener('submit', e => { e.preventDefault(); document.getElementById('sent').hidden = false; f.reset(); });
})();
