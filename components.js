/* Shared nav + footer. Contact details live here. */
const NATUURA={address:'Natura Food Products, No. 2, 1st Cross, Selva Nagar Extn., Uruvaiyar, Villianur Commune, Puducherry \u2013 605 110',phone:'+91 88705 01234',email:'customercare@natuura.in'};
document.body.insertAdjacentHTML('afterbegin','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="i-grain" viewBox="0 0 32 32"><g stroke="#10230f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M16 12v18"/><ellipse cx="16" cy="6.5" rx="2.8" ry="4.5" fill="#ffc22e"/><ellipse cx="11" cy="11" rx="2.8" ry="4.5" transform="rotate(-30 11 11)" fill="#ffc22e"/><ellipse cx="21" cy="11" rx="2.8" ry="4.5" transform="rotate(30 21 11)" fill="#ffc22e"/><ellipse cx="11" cy="18.5" rx="2.8" ry="4.5" transform="rotate(-30 11 18.5)" fill="#ffc22e"/><ellipse cx="21" cy="18.5" rx="2.8" ry="4.5" transform="rotate(30 21 18.5)" fill="#ffc22e"/></g></symbol><symbol id="i-pin" viewBox="0 0 32 32"><g stroke="#10230f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M16 29C9 21 6 16 6 11.5a10 10 0 0 1 20 0C26 16 23 21 16 29z" fill="#ee5a2b"/><circle cx="16" cy="11.5" r="3.5" fill="#fff3d2"/></g></symbol><symbol id="i-bowl" viewBox="0 0 32 32"><g stroke="#10230f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M11 11c-2-2 2-3 0-6M16 11c-2-2 2-3 0-6M21 11c-2-2 2-3 0-6"/><path d="M4 15h24c0 7-5 12-12 12S4 22 4 15z" fill="#fff3d2"/><path d="M11 29.500h10"/></g></symbol><symbol id="i-pan" viewBox="0 0 32 32"><g stroke="#10230f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><ellipse cx="14" cy="18" rx="11" ry="7" fill="#ffc22e"/><ellipse cx="14" cy="17" rx="7" ry="3.5" fill="#fff3d2"/><path d="M24 14l6-4"/><path d="M9 8l1-3M14 7V3M19 8l1-3"/></g></symbol><symbol id="i-sack" viewBox="0 0 32 32"><g stroke="#10230f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M10 8c0-3 12-3 12 0l3 17a3 3 0 0 1-3 4H10a3 3 0 0 1-3-4z" fill="#fff3d2"/><path d="M10 8c4 3 8 3 12 0"/><path d="M16 15v9M12.5 18l3.500 2.500 3.500-2.500"/></g></symbol><symbol id="i-clock" viewBox="0 0 32 32"><g stroke="#10230f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="16" cy="16" r="12" fill="#c9e85a"/><path d="M16 9v7l5 3"/></g></symbol><symbol id="i-heart" viewBox="0 0 32 32"><g stroke="#10230f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M16 28C5 20 4 13 8 9.5a6 6 0 0 1 8 1.5 6 6 0 0 1 8-1.5C28 13 27 20 16 28z" fill="#ee5a2b"/></g></symbol><symbol id="i-sun" viewBox="0 0 32 32"><g stroke="#10230f" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="16" cy="16" r="6" fill="#ffc22e"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3"/></g></symbol></svg>');
document.getElementById('site-nav').outerHTML=`
<div class="nav-wrap"><header class="nav">
  <a href="index.html" class="logo"><img src="assets/logo-white.png" alt="Natuura"></a>
  <nav id="menu">
    <a href="index.html" data-p="home">Home</a>
    <a href="index.html#natuura-story">Natuura Story</a>
    <div class="has-sub"><a href="products.html" data-p="products">Products &#9662;</a>
      <ul class="sub"><li><a href="products.html?cat=idiyappam">Instant Idiyappam</a></li><li><a href="products.html?cat=flour">Idiyappa Flour</a></li><li><a href="products.html?cat=vathal">Vathal</a></li></ul></div>
    <a href="index.html#contact">Touch with us</a>
  </nav>
  <a href="index.html#contact" class="btn shop">Shop <b>&rarr;</b></a>
  <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
</header></div>`;
document.querySelector(`#menu [data-p="${location.pathname.includes('products')?'products':'home'}"]`)?.classList.add('active');
document.getElementById('burger').onclick=function(){const o=document.body.classList.toggle('menu-open');this.setAttribute('aria-expanded',o)};
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));
const ft=document.getElementById('site-footer');
if(ft)ft.outerHTML=`
<footer class="foot">
  <div class="foot-cta"><h2>Hungry for <em>tradition?</em></h2><a class="btn" href="index.html#contact">Talk to us <b>&rarr;</b></a></div>
  <div class="foot-grid">
    <div><img src="assets/logo-white.png" alt="Natuura" class="foot-logo"><p>Wholesome South Indian favourites, crafted with care. Made in Puducherry, shared everywhere.</p>
      <div class="social"><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="Facebook">FB</a><a href="#" aria-label="YouTube">YT</a><a href="#" aria-label="WhatsApp">WA</a></div></div>
    <div><h4>Explore</h4><a href="index.html">Home</a><a href="index.html#natuura-story">Natuura Story</a><a href="products.html">All Products</a><a href="index.html#contact">Touch with us</a></div>
    <div><h4>Products</h4><a href="products.html?cat=idiyappam">Instant Idiyappam</a><a href="products.html?cat=flour">Idiyappa Flour</a><a href="products.html?cat=vathal">Vathal</a></div>
    <div><h4>Contact</h4><span>${NATUURA.address}</span><a href="tel:${NATUURA.phone.replace(/\s/g,'')}">${NATUURA.phone}</a><a href="mailto:${NATUURA.email}">${NATUURA.email}</a></div>
  </div>
  <div class="wordmark" aria-hidden="true">Natuura</div>
  <div class="foot-bar"><span>&copy; 2026 Natuura. All rights reserved.</span><span>FSSAI Lic. No. 23522002000467 &middot; www.natuura.in</span><a href="#" onclick="scrollTo({top:0,behavior:'smooth'});return false">Back to top &uarr;</a></div>
</footer>`;
document.querySelectorAll('[data-c]').forEach(e=>{const k=e.dataset.c,v=NATUURA[k];e.textContent=v;if(k==='phone')e.href='tel:'+v.replace(/\s/g,'');if(k==='email')e.href='mailto:'+v});
const SEAL='<svg viewBox="0 0 120 120"><defs><path id="cp" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs><text><textPath href="#cp" textLength="282">NO ADDED CHEMICALS \u2726 MADE IN PUDUCHERRY \u2726</textPath></text></svg><svg class="sl"><use href="#i-grain"/></svg>';
function fillSeals(){document.querySelectorAll('.seal').forEach(e=>e.innerHTML=SEAL)}
const mq=()=>'<div class="marquee"><div>'+Array(8).fill('<span>Tradition, made delicious</span><span>No added chemicals</span><span>Made in Puducherry</span>').join('')+'</div></div>';
document.querySelectorAll('.marquee-slot').forEach(e=>e.outerHTML=mq());
fillSeals();
