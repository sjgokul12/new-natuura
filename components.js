/* Shared nav, footer, icons and the product poster. Contact details live here. */
const NATUURA={address:'Natura Food Products, No. 2, 1st Cross, Selva Nagar Extn., Uruvaiyar, Villianur Commune, Puducherry – 605 110',phone:'+91 88705 01234',email:'customercare@natuura.in'};
const PAGE=location.pathname.includes('products')?'products':location.pathname.includes('recipes')?'recipes':'home';

/* line icons (stroke = currentColor) */
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-leaf" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 26C6 13 14 6 27 5c0 13-7 21-19 21"/><path d="M6 26c5-7 10-11 15-14"/></g></symbol>
<symbol id="i-star" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M16 4l3.6 7.6 8.2 1-6 5.8 1.5 8.2L16 22.6 8.7 26.6l1.5-8.2-6-5.8 8.2-1z"/></g></symbol>
<symbol id="i-clock" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="16" cy="16" r="12"/><path d="M16 9v7l5 3"/></g></symbol>
<symbol id="i-grain" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 12v18"/><ellipse cx="16" cy="6.5" rx="2.6" ry="4.3"/><ellipse cx="11" cy="11.5" rx="2.6" ry="4.3" transform="rotate(-30 11 11.5)"/><ellipse cx="21" cy="11.5" rx="2.6" ry="4.3" transform="rotate(30 21 11.5)"/><ellipse cx="11" cy="19" rx="2.6" ry="4.3" transform="rotate(-30 11 19)"/><ellipse cx="21" cy="19" rx="2.6" ry="4.3" transform="rotate(30 21 19)"/></g></symbol>
<symbol id="i-bowl" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 11c-2-2 2-3 0-6M16 11c-2-2 2-3 0-6M21 11c-2-2 2-3 0-6"/><path d="M4 15h24c0 7-5 12-12 12S4 22 4 15z"/></g></symbol>
<symbol id="i-pan" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="14" cy="18" rx="11" ry="7"/><path d="M24 14l6-4M9 8l1-3M14 7V3M19 8l1-3"/></g></symbol>
<symbol id="i-heart" viewBox="0 0 32 32"><path fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M16 27C6 20 4 13 8 9.5a6 6 0 0 1 8 1.5 6 6 0 0 1 8-1.5C28 13 26 20 16 27z"/></symbol>
<symbol id="i-sun" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="16" cy="16" r="6"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3"/></g></symbol>
<symbol id="i-users" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="11" r="4.5"/><path d="M4 26c0-5 3.5-8 8-8s8 3 8 8"/><circle cx="22.5" cy="12" r="3.5"/><path d="M21 18.5c4 0 7 2.5 7 7"/></g></symbol>
</svg>`);

/* NAV */
document.getElementById('site-nav').outerHTML=`
<header class="nav${PAGE==='home'?'':' solid'}" id="nav">
  <a href="index.html" class="logo" aria-label="Natuura home"><img src="assets/logo-white.png" alt="Natuura"></a>
  <nav id="menu" aria-label="Main">
    <a href="index.html#top" data-n="home">Home</a>
    <div class="has-sub"><a href="index.html#products" data-n="products">Our Products <i>+</i></a>
      <ul class="sub">
        <li><a href="products.html?id=idiyappam-white">Instant Idiyappam</a></li>
        <li><a href="products.html?id=flour-white">Idiyappa Flour</a></li>
        <li><a href="products.html?id=vathal-onion">Vathal</a></li>
      </ul></div>
    <a href="index.html#natuura-story" data-n="story">Our Story</a>
    <a href="recipes.html" data-n="recipes">Recipes</a>
    <a href="index.html#contact" data-n="contact">Contact Us</a>
  </nav>
  <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
</header>`;
const nav=document.getElementById('nav');
function setActive(k){document.querySelectorAll('#menu [data-n]').forEach(a=>a.classList.toggle('active',a.dataset.n===k))}
setActive(PAGE);
document.getElementById('burger').onclick=function(){const o=document.body.classList.toggle('menu-open');this.setAttribute('aria-expanded',o)};
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));
if(PAGE==='home'){
  const onScroll=()=>nav.classList.toggle('solid',scrollY>40);
  addEventListener('scroll',onScroll,{passive:true});onScroll();
}
/* scroll-spy: highlight the nav item for the section in view */
function spy(){
  const secs=[...document.querySelectorAll('[data-spy]')];if(!secs.length)return;
  const check=()=>{const line=innerHeight*.4;let cur=secs[0];
    for(const s of secs){if(s.getBoundingClientRect().top<=line)cur=s;else break}
    setActive(cur.dataset.spy)};
  addEventListener('scroll',check,{passive:true});
  addEventListener('resize',check);check();
}

/* FOOTER */
const ft=document.getElementById('site-footer');
if(ft)ft.outerHTML=`
<footer class="foot">
  <div class="foot-grid">
    <div><img src="assets/logo-white.png" alt="Natuura" class="foot-logo"><p>Wholesome South Indian favourites, crafted with care for everyday tables.</p>
      <div class="social"><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="Facebook">FB</a><a href="#" aria-label="YouTube">YT</a><a href="#" aria-label="WhatsApp">WA</a></div></div>
    <div><h4>Explore</h4><a href="index.html">Home</a><a href="index.html#products">Our Products</a><a href="index.html#natuura-story">Our Story</a><a href="recipes.html">Recipes</a><a href="index.html#contact">Contact Us</a></div>
    <div><h4>Products</h4><a href="products.html?id=idiyappam-white">Instant Idiyappam</a><a href="products.html?id=flour-white">Idiyappa Flour</a><a href="products.html?id=vathal-onion">Vathal</a></div>
    <div><h4>Contact</h4><span>${NATUURA.address}</span><a href="tel:${NATUURA.phone.replace(/\s/g,'')}">${NATUURA.phone}</a><a href="mailto:${NATUURA.email}">${NATUURA.email}</a></div>
  </div>
  <div class="foot-bar"><span>&copy; 2026 Natuura. All rights reserved.</span><span>FSSAI Lic. No. 23522002000467 &middot; www.natuura.in</span><a href="#" onclick="scrollTo({top:0,behavior:'smooth'});return false">Back to top &uarr;</a></div>
</footer>`;
document.querySelectorAll('[data-c]').forEach(e=>{const k=e.dataset.c,v=NATUURA[k];e.textContent=v;if(k==='phone')e.href='tel:'+v.replace(/\s/g,'');if(k==='email')e.href='mailto:'+v});

/* PRODUCT POSTER – PureByNature 4K showcase card + range podiums for product pages. */
/* Temporary static showcase config – designed to be replaced dynamically via the admin panel backend later. */
const SHOWCASE_MEDIA={
  src:'assets/showcase-4k.jpg',
  srcset:'assets/showcase-hd.jpg 1920w, assets/showcase-4k.jpg 3840w',
  sizes:'(max-width: 960px) 94vw, min(1320px, 92vw)',
  alt:'Natura Traditional Foods Showcase – Instant Idiyappam, Idiyappa Flour and Vathal'
};
const RANGE=[
  {k:'idiyappam',name:'Instant Idiyappam',img:'assets/packs/instant-idiyappam.webp',v:[['white','White Rice'],['red','Red Rice'],['ragi','Ragi']]},
  {k:'flour',name:'Idiyappa Flour',img:'assets/packs/idiyappa-flour.webp',v:[['white','White Rice'],['red','Red Rice'],['ragi','Ragi']]},
  {k:'vathal',name:'Vathal',img:'assets/packs/vathal.webp',v:[['onion','Onion'],['pirandai','Pirandai']]}
];
/* #PureByNature renders the full 4K showcase card (admin-managed in future); product detail pages use 'Explore the range' podiums. */
function posterHTML(o={}){
  const isRange=o.mode==='podiums'||Boolean(o.title);
  if(isRange){
    return `<section class="poster" id="${o.id||'products'}" data-spy="products">
    <div class="po-top">
      <img class="po-logo" src="assets/logo-white.png" alt="Natuura">
      <div class="po-head">
        <h2>${o.title||'<span>#</span>PureByNature'}</h2>
        <ul class="po-feat">
          <li><svg><use href="#i-grain"/></svg>Pure grain</li>
          <li><svg><use href="#i-star"/></svg>Age-old taste</li>
          <li><svg><use href="#i-clock"/></svg>Quick to cook</li>
        </ul>
      </div>
    </div>
    <div class="po-stage">
      ${RANGE.map((r,i)=>`<div class="po-col c${i+1}">
        <h3>${r.name}</h3>
        <div class="po-packs n${r.v.length}">${r.v.map(([k,l])=>`<a class="pk" href="products.html?id=${r.k}-${k}" aria-label="${r.name} – ${l}"><img src="${r.img}" alt="Natuura ${r.name} ${l} pack" loading="lazy"><span>${l}</span></a>`).join('')}</div>
        <div class="podium"></div>
      </div>`).join('')}
    </div>
  </section>`;
  }
  return `<section class="poster poster-showcase" id="${o.id||'products'}" data-spy="products">
  <div class="po-top">
    <img class="po-logo" src="assets/logo-white.png" alt="Natuura">
    <div class="po-head">
      <h2><span>#</span>PureByNature</h2>
      <ul class="po-feat">
        <li><svg><use href="#i-grain"/></svg>Pure grain</li>
        <li><svg><use href="#i-star"/></svg>Age-old taste</li>
        <li><svg><use href="#i-clock"/></svg>Quick to cook</li>
      </ul>
    </div>
  </div>
  <div class="po-showcase" data-admin-slot="purebynature-showcase">
    <div class="po-showcase-frame">
      <img id="purebynature-showcase-img" src="${SHOWCASE_MEDIA.src}" srcset="${SHOWCASE_MEDIA.srcset}" sizes="${SHOWCASE_MEDIA.sizes}" alt="${SHOWCASE_MEDIA.alt}" loading="lazy">
    </div>
    <div class="po-links" aria-label="Explore Natuura products">
      ${RANGE.map(r=>`<a class="po-pill" href="products.html?cat=${r.k}"><span>${r.name}</span><b>&rarr;</b></a>`).join('')}
      <a class="po-pill primary" href="products.html"><span>Explore all products</span><b>&rarr;</b></a>
    </div>
  </div>
</section>`;
}
/* Helper hook for future admin panel backend integration */
window.setNatuuraShowcase=function(url,alt){
  const im=document.getElementById('purebynature-showcase-img');
  if(!im||!url)return;
  im.removeAttribute('srcset');im.src=url;if(alt)im.alt=alt;
};
document.querySelectorAll('.poster-slot').forEach(e=>e.outerHTML=posterHTML({id:e.dataset.id,title:e.dataset.title}));
/* on phones the three ranges become a swipe carousel – add page dots that follow the swipe */
function posterDots(){
  document.querySelectorAll('.po-stage').forEach(st=>{
    if(st.nextElementSibling?.classList.contains('po-dots'))return;
    const cols=[...st.children];
    st.insertAdjacentHTML('afterend',`<div class="po-dots" role="tablist">${cols.map((c,i)=>`<button aria-label="${c.querySelector('h3').textContent}"${i?'':' class="on"'}></button>`).join('')}</div>`);
    const dots=[...st.nextElementSibling.children];
    dots.forEach((d,i)=>d.onclick=()=>st.scrollTo({left:cols[i].offsetLeft-(st.clientWidth-cols[i].clientWidth)/2,behavior:'smooth'}));
    st.addEventListener('scroll',()=>{const mid=st.scrollLeft+st.clientWidth/2;let k=0,b=1e9;
      cols.forEach((c,i)=>{const d=Math.abs(c.offsetLeft+c.clientWidth/2-mid);if(d<b){b=d;k=i}});
      dots.forEach((d,i)=>d.classList.toggle('on',i===k))},{passive:true});
  });
}
posterDots();
