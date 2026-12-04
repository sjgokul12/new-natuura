/* Product data – edit copy here. */
const NOTE='No added chemicals for preservation, taste and colour.';
const FAM={
 idiyappam:{
  name:'Instant Idiyappam',
  tag:'Soft, fluffy and easy to prepare.',
  desc:'Classic South Indian string hoppers made instant. Soft, fluffy strands ready in minutes, with no grinding or soaking.',
  img:'assets/packs/instant-idiyappam.webp',
  facts:[['grain','Pure rice & millet'],['star','Traditional recipe'],['clock','Ready in minutes']],
  prep:['Open the pack and take the quantity of flour and water given on it.','Add hot water, mix well and let it rest briefly.','Serve warm with coconut milk, kurma or sambar.'],
  v:[['white','White Rice','Made with white rice for a light, classic taste.'],['red','Red Rice','Made with red rice for an earthy, hearty bite.'],['ragi','Ragi','Made with ragi for a rustic, nutty flavour.']]
 },
 flour:{
  name:'Idiyappa Flour',
  tag:'Pure flour for perfect idiyappam.',
  desc:'Pure flour for perfect idiyappam, kozhukattai, modhakam and puttu, made for a smooth dough every time.',
  img:'assets/packs/idiyappa-flour.webp',
  facts:[['grain','Pure rice & millet'],['bowl','4-in-1 uses'],['leaf','Smooth, fine flour']],
  prep:['Mix the flour with hot water into a soft dough.','Press the dough through an idiyappam mould onto steamer plates.','Steam until cooked and serve hot.'],
  v:[['white','White Rice','White rice flour for classic idiyappam.'],['red','Red Rice','Red rice flour for a hearty, earthy idiyappam.'],['ragi','Ragi','Ragi flour for a nutty, rustic idiyappam.']]
 },
 vathal:{
  name:'Vathal',
  tag:'Traditional taste, ready to fry.',
  desc:'Traditional vathal that is ready to fry and perfect with a South Indian meal.',
  img:'assets/packs/vathal.webp',
  facts:[['sun','Sun-dried'],['star','Traditional recipe'],['pan','Ready to fry']],
  prep:['Heat oil in a pan.','Fry a few pieces at a time until crisp.','Drain and enjoy with rice, rasam or curd rice.'],
  x:{
   ing:'Rice, Ginger, Sago, Salt and Asafoetida',
   per:'Serving size 1 cup (100g)',
   nut:[['Calories','357 kcal'],['Fat','0.94 g'],['Trans Fat','0 g'],['Carbohydrates','78.81 g'],['Protein','8.21 g'],['Dietary Fiber','1.16 g'],['Sodium','866 mg'],['Calcium','78.2 mg'],['Potassium','343 mg']],
   store:'Store in a cool, dry place away from direct sunlight. Once opened, store the contents in an air-tight container for better quality.',
   best:'6 months from packaging',
   fssai:'23522002000467',
   gal:['assets/packs/vathal.webp','assets/vathal-info.png']
  },
  v:[['onion','Onion','Crunchy onion vathal with a savoury taste.'],['pirandai','Pirandai','Pirandai vathal, a traditional favourite.']]
 }
};
const P=[];
for(const c in FAM)FAM[c].v.forEach(([k,v,note])=>P.push({id:c+'-'+k,cat:c,fam:FAM[c].name,v,note,img:FAM[c].img}));

const $=document.getElementById('app'),q=new URLSearchParams(location.search);

function list(){
  document.title='Our Products – Natuura';
  $.innerHTML=`<section class="page-h"><p class="crumb"><a href="index.html">Home</a> / Our Products</p><h1>Our <em>products</em></h1><p>Wholesome South Indian favourites. Tap a pack to see the details.</p></section>
  ${posterHTML({id:'range',mode:'podiums'})}`;
}

function detail(p){
  const f=FAM[p.cat],x=f.x,ic=n=>`<svg><use href="#i-${n}"/></svg>`;
  document.title=`${p.fam} ${p.v} – Natuura`;
  const recs=typeof RECIPES!=='undefined'?RECIPES.filter(r=>r.product===p.cat).sort((a,b)=>!a.imgs.length-!b.imgs.length).slice(0,3):[];
  $.innerHTML=`<section class="pd">
  <div class="pd-media">
    <div class="pd-stage"><img id="big" src="${p.img}" alt="${p.fam} ${p.v} pack"><div class="podium"></div></div>
    ${x?`<div class="gal"><button class="on" data-i="0">Front of pack</button><button data-i="1">Pack information</button></div>`:''}
  </div>
  <div class="pd-info">
    <p class="crumb"><a href="index.html">Home</a> / <a href="index.html#products">Our Products</a> / ${p.fam}</p>
    <span class="eyebrow">${p.fam}</span>
    <h1>${p.fam} <em>${p.v}</em></h1>
    <p class="pd-tag">${f.tag}</p>
    <div class="vpick" role="group" aria-label="Choose a variant">${P.filter(y=>y.cat===p.cat).map(y=>`<a href="products.html?id=${y.id}" class="${y.id===p.id?'on':''}">${y.v}</a>`).join('')}</div>
    <div class="facts">${f.facts.map(([i,t])=>`<div>${ic(i)}<b>${t}</b></div>`).join('')}</div>
    <div class="dt" role="tablist"><button class="on">Overview</button><button>How to prepare</button>${x?'<button>Nutrition &amp; storage</button>':''}</div>
    <div class="dp on"><p>${f.desc}</p><p>${p.note} ${NOTE}</p>${x?`<p><b>Ingredients:</b> ${x.ing}</p>`:''}</div>
    <div class="dp"><ol>${f.prep.map(s=>`<li>${s}</li>`).join('')}</ol><small>Always follow the instructions printed on the pack.</small></div>
    ${x?`<div class="dp"><div class="nut"><h4>Nutrition Facts</h4><small>${x.per}</small>${x.nut.map(n=>`<div><span>${n[0]}</span><b>${n[1]}</b></div>`).join('')}</div><p><b>Storage:</b> ${x.store}</p></div>`:''}
    <div class="cta"><a class="btn" href="index.html#contact">Enquire to order <b>&rarr;</b></a>${recs.length?'<a class="btn ghost-dk" href="#cook">Recipes to try</a>':''}</div>
  </div></section>
  ${x?`<section class="pstrip"><div><small>Ingredients</small><b>${x.ing}</b></div><div><small>Best before</small><b>${x.best}</b></div><div><small>FSSAI Lic. No.</small><b>${x.fssai}</b></div><div><small>Made by</small><b>Natura Food Products, Puducherry</b></div></section>`:''}
  ${recs.length?`<section class="rec-more" id="cook"><h2>Cook with <em>${p.fam}</em></h2><div class="rgrid">${recs.map(recipeCard).join('')}</div></section>`:''}
  ${posterHTML({id:'range',title:'Explore the range'})}
  <div class="stick"><span>${p.fam} &middot; ${p.v}</span><a class="btn" href="index.html#contact">Enquire</a></div>`;
  const b=[...$.querySelectorAll('.dt button')],d=[...$.querySelectorAll('.dp')];
  b.forEach((y,i)=>y.onclick=()=>b.forEach((z,j)=>{z.classList.toggle('on',i===j);d[j].classList.toggle('on',i===j)}));
  if(x)$.querySelectorAll('.gal button').forEach(g=>g.onclick=()=>{$.querySelectorAll('.gal button').forEach(z=>z.classList.toggle('on',z===g));const im=document.getElementById('big');im.src=x.gal[g.dataset.i];im.classList.toggle('info',g.dataset.i==='1')});
}

/* ?id=… opens a product; ?cat=… opens that range's first product; nothing shows the poster */
const cat=q.get('cat'),cur=P.find(p=>p.id===q.get('id'))||(FAM[cat]&&P.find(p=>p.cat===cat));
cur?detail(cur):list();
posterDots();
