/* Recipes page: grouped grid with filters, or one recipe when ?id= is set. Data lives in recipes-data.js. */
(function(){
const $=document.getElementById('app'),id=new URLSearchParams(location.search).get('id');
const r=RECIPES.find(x=>x.id===id);
const nVeg=RECIPES.filter(x=>x.veg).length;
const big=(im,cls='')=>`<img class="${cls}" src="${RECIPE_IMG}${im}.jpg" srcset="${RECIPE_IMG}${im}.jpg 1800w, ${RECIPE_IMG}${im}-4k.jpg 3840w" sizes="(max-width:960px) 100vw, 60vw"`;

function grid(){
  document.title='Recipes – Natuura';
  const filters=[['all','All',RECIPES.length],['special','Idiyappam Specials',RECIPES.filter(x=>x.group==='special').length],['gravy','With Gravies',RECIPES.filter(x=>x.group==='gravy').length],['veg','Veg',nVeg],['nv','Non-veg',RECIPES.length-nVeg]];
  $.innerHTML=`<section class="rh">
    <div class="rh-copy">
      <p class="crumb"><a href="index.html">Home</a> / Recipes</p>
      <span class="eyebrow">Natuura kitchen</span>
      <h1>Recipes <em>made easy</em></h1>
      <p class="rh-lead">From a sweet coconut-milk breakfast to a Sunday mutton gravy &mdash; ${RECIPES.length} ways to enjoy idiyappam.</p>
      <ul class="rh-stats"><li><b>${RECIPES.length}</b>Recipes</li><li><b>${nVeg}</b>Vegetarian</li><li><b>10</b>Min. starts from</li></ul>
    </div>
    <div class="rh-art" aria-hidden="true">
      <span class="rh-ring"></span>
      <div class="rh-plate main"><img src="${RECIPE_IMG}biryani-1-c.jpg" alt=""></div>
      <div class="rh-plate s1"><img src="${RECIPE_IMG}lemon-1-c.jpg" alt=""></div>
      <div class="rh-plate s2"><img src="${RECIPE_IMG}coconut-1-c.jpg" alt=""></div>
    </div>
  </section>
  <div class="rfilter" role="toolbar" aria-label="Filter recipes"><div>${filters.map(([k,l,n],i)=>`<button data-f="${k}" class="${i?'':'on'}" aria-pressed="${!i}">${k==='veg'||k==='nv'?`<span class="vg ${k}"></span>`:''}${l}<small>${n}</small></button>`).join('')}</div></div>
  ${Object.entries(RECIPE_GROUPS).map(([g,[t,s]])=>`<section class="rsec" data-sec="${g}">
    <div class="rsec-h"><h2>${t.replace(/(\S+)$/,'<em>$1</em>')}</h2><p>${s}</p></div>
    <div class="rgrid">${RECIPES.filter(x=>x.group===g).map(recipeCard).join('')}</div>
  </section>`).join('')}`;
  const btns=[...$.querySelectorAll('.rfilter button')];
  btns.forEach(b=>b.onclick=()=>{
    const f=b.dataset.f;
    btns.forEach(z=>{z.classList.toggle('on',z===b);z.setAttribute('aria-pressed',z===b)});
    $.querySelectorAll('.rcard').forEach(c=>c.hidden=!(f==='all'||c.dataset.group===f||c.dataset.veg===f));
    $.querySelectorAll('.rsec').forEach(s=>s.hidden=!s.querySelector('.rcard:not([hidden])'));
  });
}

function one(r){
  document.title=`${r.title} – Natuura Recipes`;
  const media=r.imgs.length
    ?`<div class="rd-big">${big(r.imgs[0])} id="rbig" alt="${r.title}"></div>
      ${r.imgs.length>1?`<div class="rd-thumbs">${r.imgs.map((im,i)=>`<button class="${i?'':'on'}" data-im="${im}" aria-label="Photo ${i+1}"><img src="${RECIPE_IMG}${im}-c.jpg" alt=""></button>`).join('')}</div>`:''}`
    :`<div class="rd-big soon ${r.group}"><span class="rc-soon"><svg><use href="#i-bowl"/></svg><small>Photo coming soon</small></span></div>`;
  $.innerHTML=`<section class="rd">
    <div class="rd-media">${media}</div>
    <div class="rd-info">
      <p class="crumb"><a href="index.html">Home</a> / <a href="recipes.html">Recipes</a> / ${r.title}</p>
      <div class="rc-top">${vegMark(r)}<span>${RECIPE_GROUPS[r.group][0]}</span></div>
      <h1>${r.title}</h1>
      <p class="rd-intro">${r.intro}</p>
      <ul class="rd-meta"><li><svg><use href="#i-clock"/></svg><span><small>Time</small>${r.time}</span></li><li><svg><use href="#i-users"/></svg><span><small>Serves</small>${r.serves}</span></li><li><svg><use href="#i-star"/></svg><span><small>Level</small>${r.level}</span></li></ul>
      <a class="made-with" href="products.html?id=idiyappam-white"><img src="assets/packs/instant-idiyappam.webp" alt=""><span><small>Made with</small>Natuura Instant Idiyappam</span><b>&rarr;</b></a>
    </div>
  </section>
  <section class="rd-body">
    <div class="rd-ing"><h2>Ingredients</h2><ul>${r.ing.map(i=>`<li>${i}</li>`).join('')}</ul></div>
    <div class="rd-steps"><h2>Method</h2><ol>${r.steps.map(s=>`<li>${s}</li>`).join('')}</ol></div>
  </section>
  <section class="rec-more"><h2>See more <em>recipes</em></h2><div class="rgrid">${RECIPES.filter(x=>x.id!==r.id&&x.group===r.group).concat(RECIPES.filter(x=>x.group!==r.group)).slice(0,4).map(recipeCard).join('')}</div></section>`;
  $.querySelectorAll('.rd-thumbs button').forEach(b=>b.onclick=()=>{
    $.querySelectorAll('.rd-thumbs button').forEach(z=>z.classList.toggle('on',z===b));
    const im=document.getElementById('rbig'),k=b.dataset.im;
    im.srcset=`${RECIPE_IMG}${k}.jpg 1800w, ${RECIPE_IMG}${k}-4k.jpg 3840w`;im.src=`${RECIPE_IMG}${k}.jpg`;
  });
}
r?one(r):grid();
})();
