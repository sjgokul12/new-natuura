/* Recipes page: grid of recipes, or one recipe when ?id= is set. Data lives in recipes-data.js. */
(function(){
const $=document.getElementById('app'),id=new URLSearchParams(location.search).get('id');
const r=RECIPES.find(x=>x.id===id);
const PROD={idiyappam:['Instant Idiyappam','idiyappam-white'],flour:['Idiyappa Flour','flour-white']};

function grid(){
  document.title='Recipes – Natuura';
  $.innerHTML=`<section class="page-h"><p class="crumb"><a href="index.html">Home</a> / Recipes</p><h1>Recipes <em>made easy</em></h1><p>Simple, delicious ways to cook with Natuura. Tap a recipe to see how it&rsquo;s made.</p></section>
  <section class="rec-list"><div class="rgrid">${RECIPES.map(recipeCard).join('')}</div></section>`;
}

function one(r){
  const [pname,pid]=PROD[r.product];
  document.title=`${r.title} – Natuura Recipes`;
  $.innerHTML=`<section class="rd">
    <div class="rd-media">
      <div class="rd-big"><img id="rbig" src="assets/recipes-web/${r.imgs[0]}.jpg" alt="${r.title}"></div>
      ${r.imgs.length>1?`<div class="rd-thumbs">${r.imgs.map((im,i)=>`<button class="${i?'':'on'}" data-src="assets/recipes-web/${im}.jpg" aria-label="Photo ${i+1}"><img src="assets/recipes-web/${im}-sq.jpg" alt=""></button>`).join('')}</div>`:''}
    </div>
    <div class="rd-info">
      <p class="crumb"><a href="index.html">Home</a> / <a href="recipes.html">Recipes</a> / ${r.title}</p>
      <span class="eyebrow">Natuura recipe</span>
      <h1>${r.title}</h1>
      <p class="rd-intro">${r.intro}</p>
      <ul class="rd-meta"><li><svg><use href="#i-clock"/></svg><span><small>Time</small>${r.time}</span></li><li><svg><use href="#i-users"/></svg><span><small>Serves</small>${r.serves}</span></li><li><svg><use href="#i-star"/></svg><span><small>Level</small>${r.level}</span></li></ul>
      <a class="made-with" href="products.html?id=${pid}"><img src="${r.product==='flour'?'assets/packs/idiyappa-flour.webp':'assets/packs/instant-idiyappam.webp'}" alt=""><span><small>Made with</small>Natuura ${pname}</span><b>&rarr;</b></a>
    </div>
  </section>
  <section class="rd-body">
    <div class="rd-ing"><h2>Ingredients</h2><ul>${r.ing.map(i=>`<li>${i}</li>`).join('')}</ul></div>
    <div class="rd-steps"><h2>Method</h2><ol>${r.steps.map(s=>`<li>${s}</li>`).join('')}</ol></div>
  </section>
  <section class="rec-more"><h2>See more <em>recipes</em></h2><div class="rgrid">${RECIPES.filter(x=>x.id!==r.id).slice(0,4).map(recipeCard).join('')}</div></section>`;
  $.querySelectorAll('.rd-thumbs button').forEach(b=>b.onclick=()=>{
    $.querySelectorAll('.rd-thumbs button').forEach(z=>z.classList.toggle('on',z===b));
    document.getElementById('rbig').src=b.dataset.src;
  });
}
r?one(r):grid();
})();
