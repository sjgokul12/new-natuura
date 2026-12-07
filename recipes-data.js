/* Recipes – edit copy here.
   imgs: photo names in assets/recipes-web (card: NAME-card.webp, page: NAME-1x/-2x.webp, thumb: NAME-t.webp – rebuilt from the originals).
   Leave imgs empty to show the "photo coming soon" plate until a photo is added.
   group: special | gravy      veg: true | false */
const RECIPE_GROUPS={special:['Idiyappam Specials','Classic and festive ways to enjoy idiyappam on its own.'],gravy:['With Gravies','Soft idiyappam paired with rich, slow-cooked gravies.']};
const RECIPES=[
 {id:'coconut-milk-idiyappam',title:'Idiyappam with Coconut Milk',group:'special',veg:true,time:'10 mins',serves:'2',level:'Easy',imgs:['coconut-milk','coconut-milk-1'],
  intro:'The way grandmother served it: soft, snowy idiyappam with a pour of sweet, cardamom-scented coconut milk.',
  ing:['1 cup Natuura Instant Idiyappam','Hot water, as given on the pack','1 cup thick coconut milk','2 tbsp sugar or grated jaggery','A pinch of cardamom powder'],
  steps:['Prepare the idiyappam as directed on the pack and keep it warm.','Warm the coconut milk on a low flame with the sugar and cardamom. Stir until the sugar dissolves &mdash; do not let it boil.','Arrange the idiyappam on a plate, pour the coconut milk over it and serve straight away.']},
 {id:'lemon-idiyappam',title:'Lemon Idiyappam',group:'special',veg:true,time:'15 mins',serves:'2',level:'Easy',imgs:['lemon-1','lemon-2'],
  intro:'A bright, tangy tempering of mustard, curry leaves and cashews tossed through soft idiyappam strands.',
  ing:['2 cups prepared Natuura Instant Idiyappam','2 tbsp oil','1 tsp mustard seeds','1 tsp urad dal','1 tsp chana dal','8&ndash;10 cashews','2 dried red chillies','1 green chilli, slit','A sprig of curry leaves','&frac14; tsp turmeric','Juice of 1 lemon','Salt to taste','Coriander leaves to garnish'],
  steps:['Prepare the idiyappam as directed on the pack, let it cool and loosen the strands.','Heat oil, splutter the mustard seeds, then fry the dals and cashews until golden.','Add the red chillies, green chilli, curry leaves and turmeric.','Add the idiyappam and salt, toss gently, then switch off the flame and squeeze in the lemon juice.','Garnish with coriander and serve warm.']},
 {id:'tomato-idiyappam',title:'Tomato Idiyappam',group:'special',veg:true,time:'20 mins',serves:'2',level:'Easy',imgs:['tomato'],
  intro:'Juicy tomatoes, onion and a little spice turn plain idiyappam into a tangy, comforting meal.',
  ing:['2 cups prepared Natuura Instant Idiyappam','2 tbsp oil','&frac12; tsp mustard seeds','1 onion, finely chopped','3 ripe tomatoes, chopped','1 green chilli, slit','A sprig of curry leaves','&frac14; tsp turmeric','1 tsp chilli powder','Salt to taste','Coriander leaves'],
  steps:['Prepare the idiyappam as directed on the pack and loosen the strands.','Heat oil, splutter the mustard seeds, then add curry leaves, green chilli and onion. Saut&eacute; until soft.','Add the tomatoes, turmeric, chilli powder and salt. Cook until the tomatoes break down into a thick masala.','Add the idiyappam and toss gently until every strand is coated.','Finish with coriander and serve hot.']},
 {id:'fried-idiyappam',title:'Fried Idiyappam',group:'special',veg:true,time:'20 mins',serves:'2',level:'Easy',imgs:['fried','fried-1'],
  intro:'Idiyappam stir-fried on high heat with onion, beans, carrot and pepper &mdash; a quick street-style favourite.',
  ing:['2 cups prepared Natuura Instant Idiyappam','3 tbsp oil','1 onion, thinly sliced','&frac12; cup beans, finely chopped','1 carrot, finely chopped','1 green chilli, chopped','1 tsp ginger-garlic paste','&frac12; tsp pepper powder','Salt to taste','Coriander or mint leaves'],
  steps:['Prepare the idiyappam as directed on the pack, cool it and loosen the strands.','Heat oil in a wide pan and saut&eacute; the onion until golden, then add the ginger-garlic paste and green chilli.','Add the beans and carrot with a pinch of salt and cook until just tender.','Turn the heat up, add the idiyappam with pepper and salt and toss until lightly crisp at the edges.','Finish with coriander or mint and serve hot.']},
 {id:'idiyappam-biryani',title:'Idiyappam Biryani',group:'special',veg:true,time:'25 mins',serves:'3',level:'Medium',imgs:['biryani-1','biryani-2'],
  intro:'Whole spices, ripe tomatoes and green peas give idiyappam a rich, biryani-style makeover.',
  ing:['2 cups prepared Natuura Instant Idiyappam','2 tbsp oil or ghee','1 star anise, 1 bay leaf, 2 cloves, 1 small cinnamon stick','1 onion, sliced','2 tomatoes, chopped','&frac14; cup green peas','1 tsp ginger-garlic paste','1 tsp chilli powder','&frac12; tsp garam masala','Salt to taste','Mint and coriander leaves'],
  steps:['Prepare the idiyappam as directed on the pack and loosen the strands.','Heat oil and fry the whole spices, then add the onion and cook until golden.','Add the ginger-garlic paste, tomatoes, peas and spice powders. Cook until the tomatoes turn soft and jammy.','Add the idiyappam and salt and toss until every strand is coated.','Garnish with mint and coriander and serve with raita.']},
 {id:'idiyappam-pulao',title:'Idiyappam Pulao',group:'special',veg:true,time:'20 mins',serves:'3',level:'Easy',imgs:['pulao'],
  intro:'A mild, fragrant pulao of whole spices, mixed vegetables and ghee &mdash; perfect for lunch boxes.',
  ing:['2 cups prepared Natuura Instant Idiyappam','2 tbsp ghee','1 bay leaf, 2 cloves, 2 cardamom, 1 small cinnamon stick','1 onion, sliced','1 cup mixed vegetables (beans, carrot, peas)','1 green chilli, slit','1 tsp ginger-garlic paste','Salt to taste','Mint leaves and fried cashews'],
  steps:['Prepare the idiyappam as directed on the pack and loosen the strands.','Heat ghee and fry the whole spices until fragrant, then add the onion and green chilli.','Add the ginger-garlic paste and vegetables with salt; cover and cook until tender.','Fold in the idiyappam gently and warm through.','Top with mint and fried cashews and serve with raita.']},
 {id:'coconut-idiyappam',title:'Coconut Idiyappam',group:'special',veg:true,time:'15 mins',serves:'2',level:'Easy',imgs:['coconut-1','coconut-2'],
  intro:'Crumbled idiyappam tossed with fresh coconut, ghee-roasted cashews and a hint of cardamom &mdash; a simple sweet treat.',
  ing:['2 cups prepared Natuura Instant Idiyappam','&frac12; cup freshly grated coconut','3 tbsp sugar','1 tbsp ghee','8&ndash;10 cashews','A pinch of cardamom powder'],
  steps:['Prepare the idiyappam as directed on the pack, cool it and crumble it lightly.','Roast the cashews in ghee until golden.','Add the idiyappam, coconut, sugar and cardamom and toss gently on a low flame for a minute.','Serve warm, topped with the roasted cashews.']},

 {id:'idiyappam-paya',title:'Idiyappam with Paya',group:'gravy',veg:false,time:'2 hrs',serves:'4',level:'Medium',imgs:['paya'],
  intro:'A Tamil Nadu breakfast classic: silky, peppery goat trotter soup ladled over soft idiyappam.',
  ing:['Natuura Instant Idiyappam, prepared, to serve','4 goat trotters (paya), cleaned and cut','2 tbsp oil','2 onions, sliced','2 tomatoes, chopped','1 tbsp ginger-garlic paste','&frac12; tsp turmeric','2 tsp coriander powder','1 tsp chilli powder','1 tsp pepper powder','&frac12; cup coconut paste','Salt, curry leaves and coriander'],
  steps:['Pressure-cook the paya with turmeric, salt and 5 cups of water for 8&ndash;10 whistles until very tender.','Heat oil, add curry leaves and onion, and cook until golden. Add ginger-garlic paste and tomatoes.','Add the spice powders, then the cooked paya with its stock. Simmer for 15 minutes.','Stir in the coconut paste and simmer for 5 more minutes. Finish with pepper and coriander.','Prepare the idiyappam as directed on the pack and serve with hot paya.']},
 {id:'paneer-gravy-idiyappam',title:'Paneer Gravy with Idiyappam',group:'gravy',veg:true,time:'30 mins',serves:'3',level:'Easy',imgs:['paneer'],
  intro:'Soft paneer cubes in a creamy tomato-cashew gravy &mdash; a rich partner for light idiyappam.',
  ing:['Natuura Instant Idiyappam, prepared, to serve','200 g paneer, cubed','2 tbsp oil or butter','1 onion, chopped','3 tomatoes, pur&eacute;ed','10 cashews, soaked and ground','1 tsp ginger-garlic paste','1 tsp chilli powder','&frac12; tsp garam masala','1 tsp kasuri methi','Salt to taste','2 tbsp cream (optional)'],
  steps:['Heat oil and saut&eacute; the onion until golden, then add the ginger-garlic paste.','Add the tomato pur&eacute;e, chilli powder and salt. Cook until the oil separates.','Stir in the cashew paste with a little water and simmer for 5 minutes.','Add the paneer, garam masala and kasuri methi; simmer for 3 minutes and finish with cream.','Prepare the idiyappam as directed on the pack and serve with the hot gravy.']},
 {id:'mushroom-gravy-idiyappam',title:'Mushroom Gravy with Idiyappam',group:'gravy',veg:true,time:'30 mins',serves:'3',level:'Easy',imgs:['mushroom'],
  intro:'Earthy mushrooms simmered in a Chettinad-style coconut masala, made for mopping up with idiyappam.',
  ing:['Natuura Instant Idiyappam, prepared, to serve','200 g button mushrooms, sliced','2 tbsp oil','1 onion, chopped','2 tomatoes, chopped','1 tsp ginger-garlic paste','&frac14; cup grated coconut, 1 tsp fennel, 1 tsp pepper, 2 dried red chillies (roasted and ground)','&frac14; tsp turmeric','Salt, curry leaves and coriander'],
  steps:['Heat oil, add curry leaves and onion and saut&eacute; until golden. Add the ginger-garlic paste.','Add the tomatoes, turmeric and salt and cook until soft.','Add the ground coconut masala with a cup of water and bring to a simmer.','Add the mushrooms and cook for 8&ndash;10 minutes until the gravy thickens.','Prepare the idiyappam as directed on the pack and serve with the gravy.']},
 {id:'egg-gravy-idiyappam',title:'Egg Gravy with Idiyappam',group:'gravy',veg:false,time:'25 mins',serves:'3',level:'Easy',imgs:['egg'],
  intro:'Boiled eggs in a spicy onion-tomato masala &mdash; a quick, protein-packed idiyappam combo.',
  ing:['Natuura Instant Idiyappam, prepared, to serve','4 eggs, boiled and peeled','2 tbsp oil','1 tsp fennel seeds','2 onions, chopped','2 tomatoes, chopped','1 tsp ginger-garlic paste','&frac14; tsp turmeric','1&frac12; tsp chilli powder','1 tsp coriander powder','&frac14; cup coconut milk','Salt, curry leaves and coriander'],
  steps:['Make shallow slits in the boiled eggs so they soak up the gravy.','Heat oil, add fennel and curry leaves, then the onion. Cook until golden and add the ginger-garlic paste.','Add the tomatoes and spice powders with salt; cook until the oil separates.','Add a cup of water and the coconut milk, then the eggs. Simmer for 5&ndash;7 minutes.','Prepare the idiyappam as directed on the pack and serve with the egg gravy.']},
 {id:'chicken-gravy-idiyappam',title:'Chicken Gravy with Idiyappam',group:'gravy',veg:false,time:'45 mins',serves:'4',level:'Medium',imgs:['chicken'],
  intro:'A homestyle South Indian chicken curry with coconut and whole spices &mdash; Sunday breakfast at its best.',
  ing:['Natuura Instant Idiyappam, prepared, to serve','500 g chicken, curry cut','3 tbsp oil','2 cloves, 1 cinnamon stick, 1 tsp fennel','2 onions, sliced','2 tomatoes, chopped','1 tbsp ginger-garlic paste','&frac12; tsp turmeric','1&frac12; tsp chilli powder','2 tsp coriander powder','&frac12; cup coconut paste','Salt, curry leaves and coriander'],
  steps:['Heat oil, fry the whole spices and curry leaves, then add the onion and cook until golden.','Add the ginger-garlic paste and tomatoes and cook until soft.','Add the spice powders and salt, then the chicken. Saut&eacute; for 5 minutes.','Add the coconut paste and a cup of water; cover and simmer for 20&ndash;25 minutes until the chicken is cooked.','Prepare the idiyappam as directed on the pack and serve with the hot gravy.']},
 {id:'mutton-gravy-idiyappam',title:'Mutton Gravy with Idiyappam',group:'gravy',veg:false,time:'1 hr',serves:'4',level:'Medium',imgs:['mutton'],
  intro:'Tender mutton slow-cooked in a peppery Chettinad masala &mdash; rich, bold and made for soft idiyappam.',
  ing:['Natuura Instant Idiyappam, prepared, to serve','500 g mutton, cut into pieces','3 tbsp oil','1 tsp fennel, 2 cloves, 1 cinnamon stick','2 onions, chopped','2 tomatoes, chopped','1 tbsp ginger-garlic paste','&frac12; tsp turmeric','2 tsp chilli powder','2 tsp coriander powder','1 tsp pepper powder','&frac12; cup coconut paste','Salt, curry leaves and coriander'],
  steps:['Pressure-cook the mutton with turmeric, salt and 2 cups of water for 6&ndash;7 whistles.','Heat oil, fry the whole spices and curry leaves, then add the onion and cook until deep golden.','Add the ginger-garlic paste, tomatoes and spice powders; cook until the oil separates.','Add the cooked mutton with its stock and the coconut paste. Simmer for 10&ndash;15 minutes until thick, then add pepper.','Prepare the idiyappam as directed on the pack and serve with the mutton gravy.']}
];
RECIPES.forEach(r=>r.product='idiyappam');

const RECIPE_IMG='assets/recipes-web/';
/* Recipe card (matches the Recipes page design): one photo – no hover swap or rotation –
   a wavy edge with a gold curve, a save-heart, category, time, serves and a View Recipe button. */
const vegMark=r=>`<svg class="vg-ok ${r.veg?'veg':'nv'}" role="img" aria-label="${r.veg?'Vegetarian':'Non-vegetarian'}"><use href="#i-check"/></svg>`;
const RC_WAVE='<svg class="rc-wave" viewBox="0 0 400 70" preserveAspectRatio="none" aria-hidden="true"><path d="M0 46C70 30 150 26 230 44S360 58 400 22V70H0Z" fill="currentColor"/><path d="M232 46C300 60 360 52 400 20" fill="none" stroke="#e9b03a" stroke-width="5" stroke-linecap="round"/></svg>';
/* the first cards on a page load straight away; the rest as you scroll */
let RECIPE_EAGER=8;
const recipeFavs=()=>{try{return JSON.parse(localStorage.getItem('natuura-favs')||'[]')}catch(e){return[]}};
const recipeCard=r=>{const fav=recipeFavs().includes(r.id);return `<article class="rcard" data-group="${r.group}" data-veg="${r.veg?'veg':'nv'}">
  <div class="rc-photo">${r.imgs.length?`<img src="${RECIPE_IMG}${r.imgs[0]}-card.webp" alt="${r.title}" loading="${RECIPE_EAGER>0&&RECIPE_EAGER--?'eager':'lazy'}" decoding="async" width="640" height="560">`:`<span class="rc-soon"><svg><use href="#i-bowl"/></svg><small>Photo coming soon</small></span>`}${RC_WAVE}</div>
  <button class="rc-fav${fav?' on':''}" type="button" data-fav="${r.id}" aria-pressed="${fav}" aria-label="Save ${r.title}"><svg><use href="#i-heart"/></svg></button>
  <div class="rc-info">
    <div class="rc-top">${vegMark(r)}<span>${RECIPE_GROUPS[r.group][0]}</span></div>
    <h3><a href="recipes.html?id=${r.id}">${r.title}</a></h3>
    <div class="rc-meta"><span><svg><use href="#i-clock"/></svg>${r.time}</span><span><svg><use href="#i-users"/></svg>Serves ${r.serves}</span></div>
    <a class="rc-btn" href="recipes.html?id=${r.id}" tabindex="-1" aria-hidden="true">View Recipe <b>&rarr;</b></a>
  </div></article>`};
/* save-heart: remembered on this device */
document.addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(!b)return;
  const id=b.dataset.fav,f=recipeFavs(),on=!f.includes(id),next=on?[...f,id]:f.filter(x=>x!==id);
  try{localStorage.setItem('natuura-favs',JSON.stringify(next))}catch(err){}
  document.querySelectorAll(`[data-fav="${id}"]`).forEach(x=>{x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)})});
