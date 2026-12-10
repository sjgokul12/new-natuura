/* Product data – edit copy here. */
const NOTE='No added chemicals for preservation, taste and colour.';
const FAM={
 idiyappam:{
  name:'Instant Idiyappam',
  tag:'Soft, fluffy and easy to prepare.',
  desc:'Classic South Indian string hoppers made instant. Soft, fluffy strands ready in minutes, with no grinding or soaking.',
  img:PACK['idiyappam-white'],
  facts:[['grain','Pure rice & millet'],['star','Traditional recipe'],['clock','Ready in minutes']],
  prep:['Open the pack and take the quantity of flour and water given on it.','Add hot water, mix well and let it rest briefly.','Serve warm with coconut milk, kurma or sambar.'],
  v:[['white','White Rice','Made with white rice for a light, classic taste.'],['red','Red Rice','Made with red rice for an earthy, hearty bite.'],['ragi','Sprouted Ragi','Made with sprouted ragi for a rustic, nutty flavour.']]
 },
 flour:{
  name:'Idiyappa Flour',
  tag:'Pure flour for perfect idiyappam.',
  desc:'Pure flour for perfect idiyappam, kozhukattai, modhakam and puttu, made for a smooth dough every time.',
  img:PACK['flour-white'],
  facts:[['grain','Pure rice & millet'],['bowl','4-in-1 uses'],['leaf','Smooth, fine flour']],
  prep:['Mix the flour with hot water into a soft dough.','Press the dough through an idiyappam mould onto steamer plates.','Steam until cooked and serve hot.'],
  v:[['white','White Rice','White rice flour for classic idiyappam.'],['red','Red Rice','Red rice flour for a hearty, earthy idiyappam.'],['ragi','Sprouted Ragi','Sprouted ragi flour for a nutty, rustic idiyappam.']]
 },
 vathal:{
  name:'Vathal',
  tag:'Traditional taste, ready to fry.',
  desc:'Traditional vathal that is ready to fry and perfect with a South Indian meal.',
  img:'assets/packs/vathal.webp',
  facts:[['sun','Sun-dried'],['star','Traditional recipe'],['pan','Ready to fry']],
  prep:['Heat oil in a pan.','Fry a few pieces at a time until crisp.','Drain and enjoy with rice, rasam or curd rice.'],
  x:{
   /* ingredients per variant */
   ing:{onion:'Rice, Sago, Onion, Salt and Asafoetida',pirandai:'Rice, Sago, Pirandai, Salt and Asafoetida'},
   per:'Serving size 1 cup (100g)',
   nut:[['Calories','357 kcal'],['Fat','0.94 g'],['Trans Fat','0 g'],['Carbohydrates','78.81 g'],['Protein','8.21 g'],['Dietary Fiber','1.16 g'],['Sodium','866 mg'],['Calcium','78.2 mg'],['Potassium','343 mg']],
   store:'Store in a cool, dry place away from direct sunlight. Once opened, store the contents in an air-tight container for better quality.',
   gal:['assets/packs/vathal.webp','assets/vathal-info-web.png']
  },
  v:[['onion','Onion','Crunchy onion vathal with a savoury taste.'],['pirandai','Pirandai','Pirandai vathal, a traditional favourite.']]
 }
};
/* Product page colours, one per variant, from its pack / ingredient: [main, deep, light tint]. */
const SHADE={
 white:['#2f8a55','#0d3d22','#eef6ee'],        /* white rice – fresh pack green */
 red:['#b3412f','#5c1a12','#fbefeb'],          /* red rice – earthy red */
 ragi:['#8a5531','#3c2214','#f7efe7'],         /* sprouted ragi – the brown ragi pack */
 onion:['#a2457a','#4e1839','#faeef5'],        /* onion vathal – shallot purple */
 pirandai:['#5f8f2e','#26420f','#f2f7e9']      /* pirandai vathal – leafy green */
};
const P=[];
for(const c in FAM)FAM[c].v.forEach(([k,v,note])=>P.push({id:c+'-'+k,cat:c,fam:FAM[c].name,v,note,img:PACK[c+'-'+k]}));

/* packs marked "New" on the products grid */
const NEW=['idiyappam-white'];
const $=document.getElementById('app'),q=new URLSearchParams(location.search);

/* pill icon per variant: [symbol, colour] */
const VICON={white:['leaf','#c8b24a'],red:['leaf','#c0392b'],ragi:['flower','#d9792a'],onion:['bulb','#a2457a'],pirandai:['leaf','#5f8f2e']};

function list(){
  document.title='Our Products – Natuura';document.body.classList.add('pl-page');
  $.innerHTML=`<section class="page-h"><p class="crumb"><a href="index.html">Home</a> / Our Products</p><h1>Our <em>products</em></h1><p>Wholesome South Indian favourites. Tap a pack to see the details.</p></section>
  ${showcaseHTML({id:'assortment'})}
  <section class="pgrid" aria-label="All products">
    <div class="m-head"><h2>All <em>products</em></h2><span>${P.length} packs</span></div>
    <div class="pg-list">${P.map(y=>{const [c1,c2,c3]=SHADE[y.id.split('-')[1]]||SHADE.white;return `<a class="pg-card" href="products.html?id=${y.id}" style="--c1:${c1};--c2:${c2};--c3:${c3}">
      ${NEW.includes(y.id)?'<i class="pg-new">New</i>':''}
      <span class="pg-art"><img src="${packSm(y.id)}" alt="${y.fam} ${y.v} pack" loading="lazy" decoding="async"></span>
      <small>${y.fam}</small><b>${y.v}</b><em>View <span>&rarr;</span></em></a>`}).join('')}</div>
  </section>
  ${posterHTML({id:'range',mode:'podiums'})}`;
}

function paint(p){
  const [c1,c2,c3]=SHADE[p.id.split('-')[1]]||SHADE.white,st=document.body.style;
  st.setProperty('--pc',c1);st.setProperty('--pc2',c2);st.setProperty('--pt',c3);
}

function detail(p){
  const f=FAM[p.cat],x=f.x,ic=n=>`<svg><use href="#i-${n}"/></svg>`,sib=P.filter(y=>y.cat===p.cat);
  /* "Cook with …": three favourites plus the biryani and chicken gravy – five cards */
  const MUST=['idiyappam-biryani','chicken-gravy-idiyappam'];
  const recs=typeof RECIPES!=='undefined'?(()=>{const all=RECIPES.filter(r=>r.product===p.cat),must=MUST.map(id=>all.find(r=>r.id===id)).filter(Boolean);
    return [...all.filter(r=>!MUST.includes(r.id)).sort((a,b)=>!a.imgs.length-!b.imgs.length).slice(0,5-must.length),...must]})():[];
  const ingOf=y=>x&&(typeof x.ing==='string'?x.ing:x.ing[y.id.split('-')[1]]);
  document.body.classList.add('pd-page');paint(p);
  $.innerHTML=`<section class="pd2">
  <div class="pd2-art">
    <span class="pd2-blob" aria-hidden="true"></span>
    <span class="pd2-board" aria-hidden="true"></span>
    <img id="big" class="pd2-pack" fetchpriority="high" src="${p.img}" alt="${p.fam} ${p.v} pack">
    <span class="pd2-grain g1" aria-hidden="true"></span><span class="pd2-grain g2" aria-hidden="true"></span>
    ${x?`<div class="gal"><button class="on" data-i="0">Front of pack</button><button data-i="1">Pack information</button></div>`:''}
  </div>
  <div class="pd2-info">
    <p class="pd2-crumb"><a href="index.html">Home</a><span>›</span><a href="products.html">Our Products</a><span>›</span>${p.fam}</p>
    <span class="pd2-eyebrow">${ic('sprout')}<i></i>${p.fam}<i></i></span>
    <h1>${p.fam}<em id="pd2-v"><span>${p.v}</span></em></h1>
    <p class="pd2-tag">${f.tag}</p>
    <div class="pd2-vars" role="group" aria-label="Choose a variant">${sib.map(y=>{const [i,c]=VICON[y.id.split('-')[1]];return `<a href="products.html?id=${y.id}" data-id="${y.id}" class="${y.id===p.id?'on':''}"><svg style="color:${c}"><use href="#i-${i}"/></svg>${y.v}</a>`}).join('')}</div>
    <div class="pd2-facts">${f.facts.map(([i,t])=>`<div>${ic(i)}<b>${t}</b></div>`).join('')}</div>
    <div class="pd2-tabs" role="tablist"><button class="on">${ic('info')}Overview</button><button>${ic('pot')}How to prepare</button>${x?`<button>${ic('leaf')}Nutrition &amp; storage</button>`:''}</div>
    <div class="pd2-panel on"><p>${f.desc}</p><p id="pd2-note">${p.note} ${NOTE}</p>${x?`<p><b>Ingredients:</b> <span class="js-ing">${ingOf(p)}</span></p>`:''}</div>
    <div class="pd2-panel"><ol>${f.prep.map(s=>`<li>${s}</li>`).join('')}</ol><small>Always follow the instructions printed on the pack.</small></div>
    ${x?`<div class="pd2-panel"><div class="nut"><h4>Nutrition Facts</h4><small>${x.per}</small>${x.nut.map(n=>`<div><span>${n[0]}</span><b>${n[1]}</b></div>`).join('')}</div><p><b>Storage:</b> ${x.store}</p></div>`:''}
    <div class="cta"><a class="btn pd2-btn" href="index.html#contact">Enquire to order <b>&rarr;</b></a>${recs.length?'<a class="btn ghost-dk" href="#cook">Recipes to try</a>':''}</div>
  </div></section>
  ${x?`<section class="pstrip"><div><small>Ingredients</small><b class="js-ing">${ingOf(p)}</b></div><div><small>Made by</small><b>Natura Food Products, Puducherry</b></div></section>`:''}
  ${recs.length?`<section class="rec-more" id="cook"><h2>Cook with <em>${p.fam}</em></h2><div class="rgrid">${recs.map(recipeCard).join('')}</div></section>`:''}
  ${posterHTML({id:'range',title:'Explore the range'})}
  <div class="stick"><span id="pd2-stick">${p.fam} &middot; ${p.v}</span><a class="btn" href="index.html#contact">Enquire</a></div>`;
  const setTitle=y=>document.title=`${y.fam} ${y.v} – Natuura`;setTitle(p);
  /* variant pills: switch in place – colours glide, pack does a little hop, text swaps */
  const pills=[...$.querySelectorAll('.pd2-vars a')],art=$.querySelector('.pd2-art');
  pills.forEach(a=>a.onclick=e=>{
    if(e.metaKey||e.ctrlKey)return;e.preventDefault();
    const y=P.find(z=>z.id===a.dataset.id);if(!y||a.classList.contains('on'))return;
    pills.forEach(z=>z.classList.toggle('on',z===a));
    paint(y);
    const big=document.getElementById('big');if(big.getAttribute('src')!==y.img){big.src=y.img;big.alt=`${y.fam} ${y.v} pack`}
    art.classList.remove('swap');void art.offsetWidth;art.classList.add('swap');
    const v=document.getElementById('pd2-v');v.classList.remove('swap');void v.offsetWidth;v.innerHTML=`<span>${y.v}</span>`;v.classList.add('swap');
    document.getElementById('pd2-note').textContent=`${y.note} ${NOTE}`;
    if(x)$.querySelectorAll('.js-ing').forEach(el=>el.textContent=ingOf(y));
    document.getElementById('pd2-stick').innerHTML=`${y.fam} &middot; ${y.v}`;
    setTitle(y);history.replaceState(null,'',`products.html?id=${y.id}`);
  });
  const b=[...$.querySelectorAll('.pd2-tabs button')],d=[...$.querySelectorAll('.pd2-panel')];
  b.forEach((y,i)=>y.onclick=()=>b.forEach((z,j)=>{z.classList.toggle('on',i===j);d[j].classList.toggle('on',i===j)}));
  if(x)$.querySelectorAll('.gal button').forEach(g=>g.onclick=()=>{$.querySelectorAll('.gal button').forEach(z=>z.classList.toggle('on',z===g));const im=document.getElementById('big');im.src=x.gal[g.dataset.i];im.classList.toggle('info',g.dataset.i==='1')});
}

/* ?id=… opens a product; ?cat=… opens that range's first product; nothing shows the poster */
const cat=q.get('cat'),cur=P.find(p=>p.id===q.get('id'))||(FAM[cat]&&P.find(p=>p.cat===cat));
cur?detail(cur):list();
posterDots();
