/* Recipes page: grouped grid with filters, or one recipe when ?id= is set. Data lives in recipes-data.js. */
(function(){
const $=document.getElementById('app'),id=new URLSearchParams(location.search).get('id');
const r=RECIPES.find(x=>x.id===id);
const nVeg=RECIPES.filter(x=>x.veg).length;
/* big recipe photo: start with the card photo (already cached from the list) so it shows instantly,
   then swap in the sharp version as soon as it has downloaded */
const big=(im,cls='')=>`<img class="${cls} rd2-prog" src="${RECIPE_IMG}${im}-card.webp" data-im="${im}"`;
function sharpen(img,im){
  const hi=new Image();hi.decoding='async';
  hi.srcset=`${RECIPE_IMG}${im}-1x.webp 1x, ${RECIPE_IMG}${im}-2x.webp 2x`;hi.src=`${RECIPE_IMG}${im}-1x.webp`;
  const swap=()=>{if(img.dataset.im!==im)return;img.srcset=hi.srcset;img.src=hi.currentSrc||hi.src;img.classList.add('sharp')};
  if(hi.complete&&hi.naturalWidth)swap();else hi.onload=swap;
}

function grid(){
  document.title='Recipes – Natuura';
  document.body.classList.add('rpage');
  const cnt=f=>RECIPES.filter(x=>f==='all'||x.group===f||(x.veg?'veg':'nv')===f).length;
  /* filter: [key, label, icon, heading, accent word, subtitle] */
  const F=[
    ['all','All Recipes','grid','Idiyappam','Recipes',`From classic specials to rich gravies &mdash; ${RECIPES.length} ways to enjoy idiyappam.`],
    ['special','Idiyappam Specials','rice','Idiyappam','Specials',RECIPE_GROUPS.special[1]],
    ['gravy','With Gravies','gravy','With','Gravies',RECIPE_GROUPS.gravy[1]],
    ['veg','Veg','leaf','Veg','Recipes','Light, wholesome vegetarian ways to enjoy idiyappam.'],
    ['nv','Non-veg','leg','Non-veg','Recipes','Hearty egg, chicken, mutton and paya pairings for idiyappam.']
  ];
  $.innerHTML=`<section class="rx-head">
    <div class="rx-copy">
      <span class="rx-eyebrow">Recipes</span>
      <h1 id="rx-title">${F[0][3]} <em>${F[0][4]}</em></h1>
      <p id="rx-sub">${F[0][5]}</p>
    </div>
  </section>
  <div class="rx-filter" role="toolbar" aria-label="Filter recipes"><div>${F.map(([k,l,ic],i)=>`<button data-f="${k}" class="f-${k}${i?'':' on'}" aria-pressed="${!i}"><svg><use href="#i-${ic}"/></svg>${l}<small>${cnt(k)}</small></button>`).join('')}</div></div>
  <section class="rx-list"><div class="rgrid">${RECIPES.map(recipeCard).join('')}</div></section>`;
  const btns=[...$.querySelectorAll('.rx-filter button')],t=document.getElementById('rx-title'),sub=document.getElementById('rx-sub');
  btns.forEach((b,i)=>b.onclick=()=>{
    const f=b.dataset.f;
    btns.forEach(z=>{z.classList.toggle('on',z===b);z.setAttribute('aria-pressed',z===b)});
    t.innerHTML=`${F[i][3]} <em>${F[i][4]}</em>`;sub.innerHTML=F[i][5];
    $.querySelectorAll('.rcard').forEach(c=>c.hidden=!(f==='all'||c.dataset.group===f||c.dataset.veg===f));
  });
}

const TIPS={
  gravy:['Keep the gravy a little thinner than usual &ndash; idiyappam soaks it up.','Serve the idiyappam fresh and warm for the softest strands.','The gravy tastes even better the next day, so make a little extra.'],
  special:['Cool the prepared idiyappam before tossing so the strands stay separate.','Toss gently with a fork rather than a spoon.','Serve straight away while it is warm and fluffy.']
};
/* Method: plain steps, or titled step groups {t, s:[...], note} */
function methodHTML(steps){
  if(!steps.some(x=>typeof x==='object'))return `<ol class="rd2-steps">${steps.map(x=>`<li>${x}</li>`).join('')}</ol>`;
  return `<ol class="rd2-groups">${steps.map((g,i)=>typeof g==='string'?`<li><p>${g}</p></li>`:`<li><h3><span>Step ${i+1}</span>${g.t}</h3><ul>${g.s.map(x=>`<li>${x}</li>`).join('')}</ul>${g.note?`<p class="rd2-imp"><b>Important:</b> ${g.note}</p>`:''}</li>`).join('')}</ol>`;
}
function one(r){
  document.body.classList.add('rpage','rdpage');
  document.title=`${r.title} – Natuura Recipes`;
  const words=r.title.split(' '),last=words.pop(),ic=n=>`<svg><use href="#i-${n}"/></svg>`;
  const media=r.imgs.length
    ?`<div class="rd2-big">${big(r.imgs[0])} id="rbig" alt="${r.title}"></div>
      ${r.imgs.length>1?`<div class="rd-thumbs">${r.imgs.map((im,i)=>`<button class="${i?'':'on'}" data-im="${im}" aria-label="Photo ${i+1}"><img src="${RECIPE_IMG}${im}-t.webp" alt=""></button>`).join('')}</div>`:''}`
    :`<div class="rd2-big soon ${r.group}"><span class="rc-soon"><svg><use href="#i-bowl"/></svg><small>Photo coming soon</small></span></div>`;
  const half=Math.ceil(r.ing.length/2),col=a=>`<ul>${a.map(i=>`<li><label><input type="checkbox"><span>${i}</span></label></li>`).join('')}</ul>`;
  const prep=['Keep all the ingredients measured and ready before you start.','Prepare Natuura Instant Idiyappam as directed on the pack and keep it warm.'];
  const side=r.group==='gravy'?{img:'r1-sq.webp',badge:`Perfect with<br>${last}`}:{img:(r.imgs[1]||r.imgs[0]||'coconut-milk')+'-card.webp',badge:'Made with<br>Natuura'};
  $.innerHTML=`<section class="rd2">
    <div class="rd2-media">${media}</div>
    <div class="rd2-info">
      <p class="pd2-crumb"><a href="index.html">Home</a><span>›</span><a href="recipes.html">Recipes</a><span>›</span>${r.title}</p>
      <span class="rd2-chip">${ic(r.group==='gravy'?'gravy':'rice')}${RECIPE_GROUPS[r.group][0]}</span>
      <h1>${words.join(' ')} <em>${last}<svg viewBox="0 0 200 16" aria-hidden="true"><path d="M3 11C60 3 140 3 197 9" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></em></h1>
      <p class="rd2-intro">${r.intro}</p>
      <ul class="rd2-meta"><li>${ic('clock')}<span><small>Time</small>${r.time}</span></li><li>${ic('users')}<span><small>Serves</small>${r.serves}</span></li><li>${ic('star')}<span><small>Level</small>${r.level}</span></li></ul>
      <a class="rd2-made" href="products.html?id=idiyappam-white"><img src="assets/packs/idiyappam-white-sm.webp" alt=""><span><small>Made with</small>Natuura Instant Idiyappam</span><b>&rarr;</b></a>
    </div>
  </section>
  <section class="rd2-panel">
    <div class="rd2-body">
      <div class="rd2-tabs" role="tablist"><button class="on">${ic('bowl')}Ingredients</button><button>${ic('chef')}Preparation</button><button>${ic('steps')}Method</button><button>${ic('bulbidea')}Tips</button></div>
      <div class="rd2-pane on"><h2>Ingredients</h2><div class="rd2-cols">${col(r.ing.slice(0,half))}${col(r.ing.slice(half))}</div></div>
      <div class="rd2-pane"><h2>Preparation</h2><ol class="rd2-steps">${prep.map(x=>`<li>${x}</li>`).join('')}</ol></div>
      <div class="rd2-pane"><h2>Method</h2>${methodHTML(r.steps)}</div>
      <div class="rd2-pane"><h2>Tips</h2><ul class="rd2-tips">${(r.tips||TIPS[r.group]).map(x=>`<li>${x}</li>`).join('')}</ul>
        ${r.sides?`<h3 class="rd2-sub">Best side dishes</h3><ul class="rd2-sides">${r.sides.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}
        ${r.note?`<p class="rd2-note"><b>Special tip:</b> ${r.note}</p>`:''}</div>
    </div>
    <div class="rd2-side"><img src="${RECIPE_IMG}${side.img}" alt="" loading="lazy"><span class="rd2-badge">${side.badge}</span></div>
  </section>
  <section class="rec-more"><h2>See more <em>recipes</em></h2><div class="rgrid">${RECIPES.filter(x=>x.id!==r.id&&x.group===r.group).concat(RECIPES.filter(x=>x.group!==r.group)).slice(0,4).map(recipeCard).join('')}</div></section>`;
  const rb=document.getElementById('rbig');if(rb)sharpen(rb,rb.dataset.im);
  /* warm the other photos of this recipe and the 'see more' recipes */
  r.imgs.slice(1).forEach(k=>{const i=new Image();i.src=`${RECIPE_IMG}${k}-card.webp`});
  const tb=[...$.querySelectorAll('.rd2-tabs button')],pn=[...$.querySelectorAll('.rd2-pane')];
  tb.forEach((t,i)=>t.onclick=()=>tb.forEach((z,j)=>{z.classList.toggle('on',i===j);pn[j].classList.toggle('on',i===j)}));
  $.querySelectorAll('.rd-thumbs button').forEach(b=>b.onclick=()=>{
    $.querySelectorAll('.rd-thumbs button').forEach(z=>z.classList.toggle('on',z===b));
    const im=document.getElementById('rbig'),k=b.dataset.im;
    im.removeAttribute('srcset');im.classList.remove('sharp');im.dataset.im=k;im.src=`${RECIPE_IMG}${k}-card.webp`;sharpen(im,k);
  });
}
r?one(r):grid();
})();
