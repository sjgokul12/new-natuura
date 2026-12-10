/* Shared nav, footer, icons and the product poster. Contact details live here. */
/* social links: put the real page addresses here */
const SOCIAL={facebook:'https://www.facebook.com/',instagram:'https://www.instagram.com/'};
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
<symbol id="i-heart" viewBox="0 0 32 32"><path style="fill:var(--hf,none)" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" d="M16 27C6 20 4 13 8 9.5a6 6 0 0 1 8 1.5 6 6 0 0 1 8-1.5C28 13 26 20 16 27z"/></symbol>
<symbol id="i-sun" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="16" cy="16" r="6"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3"/></g></symbol>
<symbol id="i-users" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="12" cy="11" r="4.5"/><path d="M4 26c0-5 3.5-8 8-8s8 3 8 8"/><circle cx="22.5" cy="12" r="3.5"/><path d="M21 18.5c4 0 7 2.5 7 7"/></g></symbol>
<symbol id="i-cloche" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M16 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/><path d="M5 22a11 11 0 0 1 22 0"/><path d="M3 22h26M6 26h20"/></g></symbol>
<symbol id="i-play" viewBox="0 0 32 32"><path fill="currentColor" d="M11 8.5l13 7.5-13 7.5z"/></symbol>
<symbol id="i-sprout" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 29V14"/><path d="M16 16C16 9 11 5 5 5c0 6 4 11 11 11z"/><path d="M16 14c0-6 4-10 11-10 0 6-4 10-11 10z"/></g></symbol>
<symbol id="i-info" viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="currentColor"/><path d="M16 14.5v8M16 9.6v.1" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></symbol>
<symbol id="i-pot" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13h22v8a6 6 0 0 1-6 6H11a6 6 0 0 1-6-6z"/><path d="M3 13h26M12 9h8M16 6v3"/></g></symbol>
<symbol id="i-flower" viewBox="0 0 32 32"><g fill="currentColor"><circle cx="16" cy="9" r="5"/><circle cx="23" cy="14" r="5"/><circle cx="20.5" cy="22" r="5"/><circle cx="11.5" cy="22" r="5"/><circle cx="9" cy="14" r="5"/></g><circle cx="16" cy="16.5" r="3.6" fill="#7a3d10"/></symbol>
<symbol id="i-bulb" viewBox="0 0 32 32"><path fill="currentColor" d="M16 3c1 4 9 8 9 16a9 9 0 0 1-18 0c0-8 8-12 9-16z"/><path d="M16 9v18" stroke="#fff" stroke-width="1.4" opacity=".6"/></symbol>
<symbol id="i-steps" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="6" y="4" width="20" height="24" rx="3"/><path d="M11 11h10M11 16h10M11 21h6"/></g></symbol>
<symbol id="i-bulbidea" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20a8 8 0 1 1 10 0c-1 1-1.5 2-1.5 3.5h-7C12.5 22 12 21 11 20z"/><path d="M13 27h6"/></g></symbol>
<symbol id="i-chef" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M9 18a5 5 0 1 1 2-9.6 6 6 0 0 1 10 0A5 5 0 1 1 23 18v8H9z"/><path d="M9 22h14"/></g></symbol>
<symbol id="i-grid" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="5" y="5" width="9" height="9" rx="2"/><rect x="18" y="5" width="9" height="9" rx="2"/><rect x="5" y="18" width="9" height="9" rx="2"/><rect x="18" y="18" width="9" height="9" rx="2"/></g></symbol>
<symbol id="i-rice" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 16h26c0 6.5-5.8 11-13 11S3 22.5 3 16z"/><path d="M6 16c0-5 4.5-8 10-8s10 3 10 8"/><path d="M11 12.5l1 .5M15 11l1 .6M19.5 12l.9.6M13 14.5l.9.4M18 14.5l.8.5"/></g></symbol>
<symbol id="i-gravy" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14h22c0 6-4.9 10.5-11 10.5S3 20 3 14z"/><path d="M25 16h2.5a2 2 0 0 0 0-4H25"/><path d="M8 10c-1.2-1.4 1.2-2.4 0-4M14 10c-1.2-1.4 1.2-2.4 0-4M20 10c-1.2-1.4 1.2-2.4 0-4"/></g></symbol>
<symbol id="i-leg" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M19 4c5 0 9 4 9 9 0 6-6 9-10 7l-5 5"/><path d="M19 4c-5 0-8 4-7 9l-1 1"/><path d="M11 14l-4 4a2.6 2.6 0 1 0 2.5 4.3 2.6 2.6 0 1 0 4.3 2.4L18 20"/></g></symbol>
<symbol id="i-home" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15L16 5l12 10"/><path d="M8 13v13h6v-7h4v7h6V13"/></g></symbol>
<symbol id="i-phone" viewBox="0 0 32 32"><path fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" d="M9 4h4l2 6-3 2c1.5 3.5 4.5 6.5 8 8l2-3 6 2v4c0 1.7-1.3 3-3 3C15 30 2 17 6 7c0-1.7 1.3-3 3-3z"/></symbol>
<symbol id="i-bag" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 10h20l-1.5 17h-17z"/><path d="M11 13V9a5 5 0 0 1 10 0v4"/></g></symbol>
<symbol id="i-fb" viewBox="0 0 24 24"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.6-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.6V21z"/></symbol>
<symbol id="i-ig" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-width="1.9"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/></g><circle cx="17.3" cy="6.8" r="1.2" fill="currentColor"/></symbol>
<symbol id="i-pin" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M16 29s9-8.5 9-16a9 9 0 0 0-18 0c0 7.5 9 16 9 16z"/><circle cx="16" cy="13" r="3.4"/></g></symbol>
<symbol id="i-mail" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="4" y="7" width="24" height="18" rx="3"/><path d="M5 9l11 8 11-8"/></g></symbol>
<symbol id="i-check" viewBox="0 0 32 32"><circle cx="16" cy="16" r="14" fill="currentColor"/><path d="M10 16.5l4 4 8-9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
</svg>`);

/* NAV */
document.getElementById('site-nav').outerHTML=`
<header class="nav solid" id="nav">
  <a href="index.html" class="logo" aria-label="Natuura home"><img src="assets/logo-nav.webp" alt="Natuura" width="110" height="38"></a>
  <nav id="menu" aria-label="Main">
    <a href="index.html#top" data-n="home">Home</a>
    <div class="has-sub"><a href="index.html#products" data-n="products">Our Products <i>+</i></a>
      <ul class="sub">
        <li><a href="products.html?id=idiyappam-white"><img src="assets/packs/idiyappam-white-sm.webp" alt="" loading="lazy">Instant Idiyappam</a></li>
        <li><a href="products.html?id=flour-white"><img src="assets/packs/flour-white-sm.webp" alt="" loading="lazy">Idiyappa Flour</a></li>
        <li><a href="products.html?id=vathal-onion"><img src="assets/packs/vathal-sm.webp" alt="" loading="lazy">Vathal</a></li>
      </ul></div>
    <a href="index.html#natuura-story" data-n="story">Our Story</a>
    <a href="recipes.html" data-n="recipes">Recipes</a>
    <a href="index.html#contact" data-n="contact">Contact Us</a>
    <div class="dr-foot">
      <small>Talk to us</small>
      <div class="dr-btns"><a class="dr-call" href="tel:${NATUURA.phone.replace(/\s/g,'')}"><svg><use href="#i-phone"/></svg>Call us</a><a class="dr-mail" href="mailto:${NATUURA.email}"><svg><use href="#i-mail"/></svg>Email</a></div>
      <div class="dr-social"><a href="${SOCIAL.facebook}" target="_blank" rel="noopener" aria-label="Facebook"><svg><use href="#i-fb"/></svg></a><a href="${SOCIAL.instagram}" target="_blank" rel="noopener" aria-label="Instagram"><svg><use href="#i-ig"/></svg></a></div>
    </div>
  </nav>
  <button class="burger" id="burger" aria-label="Menu" aria-expanded="false"><i></i><i></i></button>
</header>`;
const nav=document.getElementById('nav');
function setActive(k){document.querySelectorAll('#menu [data-n]').forEach(a=>a.classList.toggle('active',a.dataset.n===k))}
setActive(PAGE);
document.getElementById('burger').onclick=function(){const o=document.body.classList.toggle('menu-open');this.setAttribute('aria-expanded',o)};
document.querySelectorAll('#menu a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu-open')));
document.addEventListener('click',e=>{if(document.body.classList.contains('menu-open')&&!e.target.closest('#menu,#burger')){document.body.classList.remove('menu-open');document.getElementById('burger').setAttribute('aria-expanded',false)}});
/* slightly slimmer bar once the page scrolls */
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>20),{passive:true});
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
    <div class="foot-brand"><img src="assets/logo-white.png" alt="Natuura" class="foot-logo"><p>Wholesome South Indian favourites, crafted with care for everyday tables.</p>
      <small class="foot-follow">Follow us</small>
      <div class="social">
        <a href="${SOCIAL.facebook}" target="_blank" rel="noopener" aria-label="Natuura on Facebook"><svg><use href="#i-fb"/></svg>Facebook</a>
        <a href="${SOCIAL.instagram}" target="_blank" rel="noopener" aria-label="Natuura on Instagram"><svg><use href="#i-ig"/></svg>Instagram</a>
      </div></div>
    <div class="foot-links"><h4>Explore</h4><a href="index.html">Home</a><a href="products.html">Our Products</a><a href="index.html#natuura-story">Our Story</a><a href="recipes.html">Recipes</a><a href="index.html#contact">Contact Us</a></div>
    <div class="foot-links"><h4>Products</h4><a href="products.html?id=idiyappam-white">Instant Idiyappam</a><a href="products.html?id=flour-white">Idiyappa Flour</a><a href="products.html?id=vathal-onion">Vathal</a></div>
    <div class="foot-contact"><h4>Contact</h4>
      <span class="fc"><svg><use href="#i-pin"/></svg><span>${NATUURA.address}</span></span>
      <a class="fc" href="tel:${NATUURA.phone.replace(/\s/g,'')}"><svg><use href="#i-phone"/></svg><span>${NATUURA.phone}</span></a>
      <a class="fc" href="mailto:${NATUURA.email}"><svg><use href="#i-mail"/></svg><span>${NATUURA.email}</span></a></div>
  </div>
  <div class="foot-bar"><span>&copy; 2026 Natuura. All rights reserved.</span><span>FSSAI Lic. No. 23522002000467 &middot; www.natuura.in</span><a href="#" onclick="scrollTo({top:0,behavior:'smooth'});return false">Back to top &uarr;</a></div>
</footer>`;
document.querySelectorAll('[data-c]').forEach(e=>{const k=e.dataset.c,v=NATUURA[k];e.textContent=v;if(k==='phone')e.href='tel:'+v.replace(/\s/g,'');if(k==='email')e.href='mailto:'+v});

/* PRODUCT POSTER – Full-screen 4K showcase banner on home + range podiums on product pages. */
/* Temporary static showcase config – designed to be replaced dynamically via the admin panel backend later. */
const SHOWCASE_MEDIA={
  src:'assets/showcase8-1920.webp',
  srcset:'assets/showcase8-1280.webp 1280w, assets/showcase8-1920.webp 1920w, assets/showcase8-3840.webp 3840w',
  sizes:'100vw',
  alt:'Natuura Idiyappam assortment – White Rice, Sprouted Ragi and Red Rice Instant Idiyappam, Vathal, and Idiyappam & Puttu flours'
};
/* pack photo for every product (assets/packs) */
const PACK={
  'idiyappam-white':'assets/packs/idiyappam-white.webp','idiyappam-red':'assets/packs/idiyappam-red.webp','idiyappam-ragi':'assets/packs/idiyappam-ragi.webp',
  'flour-white':'assets/packs/flour-white.webp','flour-red':'assets/packs/flour-red.webp','flour-ragi':'assets/packs/flour-ragi.webp',
  'vathal-onion':'assets/packs/vathal.webp','vathal-pirandai':'assets/packs/vathal.webp'
};
const packSm=id=>PACK[id].replace('.webp','-sm.webp');
const RANGE=[
  {k:'idiyappam',name:'Instant Idiyappam',v:[['white','White Rice'],['red','Red Rice'],['ragi','Sprouted Ragi']]},
  {k:'flour',name:'Idiyappa Flour',v:[['white','White Rice'],['red','Red Rice'],['ragi','Sprouted Ragi']]},
  {k:'vathal',name:'Vathal',v:[['onion','Onion'],['pirandai','Pirandai']]}
];
/* Home showcase renders only the full-screen 4K image (no card, logo or #PureByNature text); product pages use podiums. */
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
        <div class="po-packs n${r.v.length}">${r.v.map(([k,l])=>`<a class="pk" href="products.html?id=${r.k}-${k}" aria-label="${r.name} – ${l}"><img src="${packSm(r.k+'-'+k)}" alt="Natuura ${r.name} ${l} pack" loading="lazy" decoding="async"><span>${l}</span></a>`).join('')}</div>
        <div class="podium"></div>
      </div>`).join('')}
    </div>
  </section>`;
  }
  return showcaseHTML(o);
}
/* Assortment showcase: the whole image, each pack a link that lifts and glows on hover/touch.
   Pack positions are % of the image; tapping anywhere else opens the products page. */
const SHOWCASE_PACKS=[
  ['idiyappam-white','White Rice Instant Idiyappam',18.2,8.9,15.1,35.2],
  ['idiyappam-ragi','Sprouted Ragi Instant Idiyappam',34.2,8.9,15.9,35.2],
  ['idiyappam-red','Red Rice Instant Idiyappam',51.1,8.9,15.3,35.2],
  ['vathal-onion','Vathal',67.3,8.9,14.5,35.2],
  ['flour-ragi','Sprouted Ragi Idiyappam & Puttu Flour',19.2,46,19.6,43],
  ['flour-red','Red Rice Idiyappam & Puttu Flour',39.6,46,20.2,43],
  ['flour-white','Idiyappam & Puttu Flour',61,46,19.4,43]
];
function showcaseHTML(o={}){
  return `<section class="poster poster-showcase" id="${o.id||'products'}" data-spy="products" data-admin-slot="purebynature-showcase">
  <div class="sc-wrap" role="link" tabindex="0" aria-label="See all Natuura products" onclick="if(!event.target.closest('a'))location.href='products.html'" onkeydown="if(event.key==='Enter')location.href='products.html'">
    <img id="purebynature-showcase-img" class="po-full" src="${SHOWCASE_MEDIA.src}" srcset="${SHOWCASE_MEDIA.srcset}" sizes="${SHOWCASE_MEDIA.sizes}" alt="${SHOWCASE_MEDIA.alt}" loading="lazy" decoding="async">
    ${SHOWCASE_PACKS.map(([id,l,x,y,w,h])=>`<a class="sc-hot" href="products.html?id=${id}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;--sc-img:url(assets/showcase8-1280.webp);--bs:${(1e4/w).toFixed(2)}% ${(1e4/h).toFixed(2)}%;--bp:${(x/(100-w)*100).toFixed(2)}% ${(y/(100-h)*100).toFixed(2)}%" aria-label="${l}"><span>${l} <b>&rarr;</b></span></a>`).join('')}
    <span class="sc-cta">Explore all products <b>&rarr;</b></span>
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

/* SPEED: warm up the next page before it is opened.
   On hover / touch of an internal link we prefetch the page and its main image
   (product pack or recipe photo), so the next screen shows instantly. */
(function(){
  const done=new Set();
  const warm=url=>{if(done.has(url))return;done.add(url);const l=document.createElement('link');l.rel='prefetch';l.href=url;document.head.appendChild(l)};
  const img=src=>{if(!src||done.has(src))return;done.add(src);const i=new Image();i.decoding='async';i.src=src};
  function ahead(a){
    if(!a||a.origin!==location.origin||a.target||a.hasAttribute('download'))return;
    const u=new URL(a.href);if(u.pathname===location.pathname&&u.search===location.search)return;
    warm(u.pathname+u.search);
    const id=u.searchParams.get('id');
    if(u.pathname.endsWith('products.html')){warm('products.js');if(id&&typeof PACK!=='undefined')img(PACK[id])}
    if(u.pathname.endsWith('recipes.html')){warm('recipes.js');warm('recipes-data.js');warm('assets/recipes-bg.jpg');
      if(id&&typeof RECIPES!=='undefined'){const r=RECIPES.find(x=>x.id===id);if(r&&r.imgs[0]){img(`assets/recipes-web/${r.imgs[0]}-card.webp`);img(`assets/recipes-web/${r.imgs[0]}-1x.webp`)}}}
  }
  const on=e=>ahead(e.target.closest&&e.target.closest('a[href]'));
  document.addEventListener('pointerover',on,{passive:true});
  document.addEventListener('touchstart',on,{passive:true});
  document.addEventListener('focusin',on);
  /* when idle, quietly fetch the other main pages */
  const idle=()=>['index.html','products.html','recipes.html'].forEach(p=>{if(!location.pathname.endsWith(p))warm(p)});
  window.requestIdleCallback?requestIdleCallback(idle,{timeout:3000}):setTimeout(idle,1500);
})();
