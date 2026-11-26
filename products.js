/* Product data – edit copy here. */
const NOTE='No added chemicals for preservation, taste and colour.';
const FAM={
 idiyappam:{
  name:'Instant Idiyappam',
  c:'#ffc22e',
  tag:'Soft, fluffy and easy to prepare.',
  desc:'Classic South Indian string hoppers made instant. Soft, fluffy strands ready in minutes, with no grinding or soaking.',
  img:'assets/Instant Idiyappam.jpeg',
  prep:['Open the pack and take the quantity of flour and water given on it.','Add hot water, mix well and let it rest briefly.','Serve warm with coconut milk, kurma or sambar.'],
  v:[['white','White Rice','Made with white rice for a light, classic taste.'],['red','Red Rice','Made with red rice for an earthy, hearty bite.'],['ragi','Ragi','Made with ragi for a rustic, nutty flavour.']]
 },
 flour:{
  name:'Idiyappa Flour',
  c:'#c9e85a',
  tag:'Pure flour for perfect idiyappam.',
  desc:'Pure flour for perfect idiyappam, kozhukattai, modhakam and puttu, made for a smooth dough every time.',
  img:'assets/flour-photo.jpg',
  prep:['Mix the flour with hot water into a soft dough.','Press the dough through an idiyappam mould onto steamer plates.','Steam until cooked and serve hot.'],
  v:[['white','White Rice','White rice flour for classic idiyappam.'],['red','Red Rice','Red rice flour for a hearty, earthy idiyappam.'],['ragi','Ragi','Ragi flour for a nutty, rustic idiyappam.']]
 },
 vathal:{
  name:'Vathal',
  c:'#ff9a5c',
  tag:'Traditional taste, ready to fry.',
  desc:'Traditional vathal that is ready to fry and perfect with a South Indian meal.',
  img:'assets/vathal-front.png',
  prep:['Heat oil in a pan.','Fry a few pieces at a time until crisp.','Drain and enjoy with rice, rasam or curd rice.'],
  x:{
   ing:'Rice, Ginger, Sago, Salt and Asafoetida',
   per:'Serving size 1 cup (100g)',
   nut:[['Calories','357 kcal'],['Fat','0.94 g'],['Trans Fat','0 g'],['Carbohydrates','78.81 g'],['Protein','8.21 g'],['Dietary Fiber','1.16 g'],['Sodium','866 mg'],['Calcium','78.2 mg'],['Potassium','343 mg']],
   store:'Store in a cool, dry place away from direct sunlight. Once opened, store the contents in an air-tight container for better quality.',
   best:'6 months from packaging',
   fssai:'23522002000467',
   gal:['assets/vathal-front.png','assets/vathal-info.png']
  },
  v:[['onion','Onion','Crunchy onion vathal with a savoury taste.'],['pirandai','Pirandai','Pirandai vathal, a traditional favourite.']]
 }
};
const TAG={idiyappam:'Instant',flour:'Pure flour',vathal:'Ready to fry'};
const P=[];
for(const c in FAM){
  FAM[c].v.forEach(([k,v,note])=>P.push({
    id:c+'-'+k,
    cat:c,
    fam:FAM[c].name,
    v,
    note,
    img:FAM[c].img
  }));
}
const $=document.getElementById('app'),q=new URLSearchParams(location.search);
const card=p=>`<a class="pc" href="products.html?id=${p.id}" style="--bg:${FAM[p.cat].c}"><div class="pc-img"><img src="${p.img}" alt="${p.fam} ${p.v}"><span class="pc-var">${p.v}</span></div><div class="pc-b"><small>${p.fam}</small><h3>${p.v}</h3><p>${p.note}</p><span class="pc-go">View details <b>&rarr;</b></span></div></a>`;
function list(){
  const cat=FAM[q.get('cat')]?q.get('cat'):'all';document.title='Products \u2013 Natuura';
  $.innerHTML=`<section class="ph"><div class="ph-in"><p class="crumb"><a href="index.html">Home</a> / Products</p><h1>Our <em>products</em></h1><p class="ph-s">Wholesome South Indian favourites. ${NOTE}</p></div><div class="seal"></div></section>
  <div class="mq-slot marquee-slot"></div>
  <div class="tabbar"><div class="tabs">${['all',...Object.keys(FAM)].map(k=>`<a href="products.html${k==='all'?'':'?cat='+k}" class="${k===cat?'on':''}">${k==='all'?'All':FAM[k].name}</a>`).join('')}</div></div>
  <section class="pg">${Object.keys(FAM).filter(k=>cat==='all'||k===cat).map(k=>`<div class="fam"><div class="fam-h"><h2>${FAM[k].name}</h2><p>${FAM[k].tag}</p></div><div class="grid">${P.filter(p=>p.cat===k).map(card).join('')}</div></div>`).join('')}</section>`;
}
function detail(p){
  const f=FAM[p.cat],x=f.x,ic=n=>`<svg><use href="#i-${n}"/></svg>`;document.title=`${p.fam} ${p.v} \u2013 Natuura`;
  $.innerHTML=`<section class="pd" style="--bg:${f.c}">
  <div class="pd-art"><span class="wm">${p.v}</span><div class="frame"><img id="big" src="${p.img}" alt="${p.fam} ${p.v}"></div><div class="stk a">${p.v}</div><div class="seal"></div>
    ${x?`<div class="gal"><button class="on" data-i="0">Front of pack</button><button data-i="1">Pack information</button></div>`:''}
    <div class="thumbs">${P.filter(y=>y.cat===p.cat).map(y=>`<a href="products.html?id=${y.id}" class="${y.id===p.id?'on':''}">${y.v}</a>`).join('')}</div></div>
  <div class="pd-info"><p class="crumb"><a href="index.html">Home</a> / <a href="products.html">Products</a> / <a href="products.html?cat=${p.cat}">${p.fam}</a></p>
    <span class="chip">${TAG[p.cat]}</span><h1>${p.fam}<em>${p.v}</em></h1><p class="pd-tag">${f.tag}</p>
    <div class="facts"><div>${ic('grain')}<b>No added chemicals</b></div><div>${ic('pin')}<b>Made in Puducherry</b></div><div>${ic(p.cat==='vathal'?'pan':p.cat==='idiyappam'?'bowl':'sack')}<b>${p.cat==='vathal'?'Ready to fry':p.cat==='idiyappam'?'Ready in minutes':'Smooth, fine flour'}</b></div></div>
    <div class="dt"><button class="on">Overview</button><button>How to prepare</button>${x?'<button>Nutrition &amp; storage</button>':''}</div>
    <div class="dp on"><p>${f.desc}</p><p>${p.note} ${NOTE}</p>${x?`<p><b>Ingredients:</b> ${x.ing}</p>`:''}</div>
    <div class="dp"><ol>${f.prep.map(s=>`<li>${s}</li>`).join('')}</ol><small>Always follow the instructions printed on the pack.</small></div>
    ${x?`<div class="dp"><div class="nut"><h4>Nutrition Facts</h4><small>${x.per}</small>${x.nut.map(n=>`<div><span>${n[0]}</span><b>${n[1]}</b></div>`).join('')}</div><p><b>Storage:</b> ${x.store}</p></div>`:''}
    <div class="cta"><a class="btn" href="index.html#contact">Enquire to order <b>&rarr;</b></a><a class="btn alt" href="products.html?cat=${p.cat}">All ${p.fam}</a></div></div></section>
  ${x?`<section class="pstrip"><div><small>Ingredients</small><b>${x.ing}</b></div><div><small>Best before</small><b>${x.best}</b></div><div><small>FSSAI Lic. No.</small><b>${x.fssai}</b></div><div><small>Made by</small><b>Natura Food Products, Puducherry</b></div></section>`:''}
  <section class="pg more-p"><div class="fam"><div class="fam-h"><h2>You may also like</h2></div><div class="grid">${P.filter(y=>y.id!==p.id).sort((a,b)=>(a.cat===p.cat)-(b.cat===p.cat)).slice(0,3).map(card).join('')}</div></div></section>
  <div class="stick"><span>${p.fam} &middot; ${p.v}</span><a class="btn" href="index.html#contact">Enquire</a></div>`;
  const b=[...$.querySelectorAll('.dt button')],d=[...$.querySelectorAll('.dp')];
  b.forEach((y,i)=>y.onclick=()=>b.forEach((z,j)=>{z.classList.toggle('on',i===j);d[j].classList.toggle('on',i===j)}));
  if(x)$.querySelectorAll('.gal button').forEach(g=>g.onclick=()=>{$.querySelectorAll('.gal button').forEach(z=>z.classList.toggle('on',z===g));const im=document.getElementById('big');im.src=x.gal[g.dataset.i];im.classList.toggle('info',g.dataset.i==='1')});
}
const cur=P.find(p=>p.id===q.get('id'));cur?detail(cur):list();
document.querySelectorAll('.marquee-slot').forEach(e=>e.outerHTML=mq());fillSeals();
