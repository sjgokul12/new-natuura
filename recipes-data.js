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
 {id:'lemon-idiyappam',title:'Lemon Idiyappam',group:'special',veg:true,time:'20 mins',serves:'4',level:'Easy',imgs:['lemon-1','lemon-2'],
  intro:'A bright, tangy lemon tempering with crunchy peanuts, ginger and curry leaves &mdash; a quick, refreshing idiyappam for about 4 people.',
  ing:['Oil &ndash; 3 tablespoons','Mustard seeds &ndash; 1 teaspoon','Ulundu (Urad dal) &ndash; 1 teaspoon','Kadalai paruppu (Chana dal) &ndash; 1 tablespoon','Dry red chilli &ndash; 2','Chopped ginger &ndash; 1 tablespoon','Sugar &ndash; &frac12; teaspoon (a pinch to balance taste)','Perungayam (Asafoetida) &ndash; &frac14; teaspoon','Vendhaya powder (Fenugreek powder) &ndash; a small pinch','Green chilli &ndash; 2, slit','Turmeric powder &ndash; &frac12; teaspoon','Curry leaves &ndash; 2 sprigs','Salt &ndash; as required','Verkadalai (Peanuts) &ndash; 3 tablespoons','Lemon &ndash; 2 medium','Natuura Instant Idiyappam &ndash; 4 pieces, soaked'],
  steps:[
   {t:'Heat oil and prepare tempering',s:['Heat oil in a kadai.','Add mustard seeds and allow them to splutter.','Add urad dal.','Add chana dal.','Fry until golden brown.']},
   {t:'Add peanuts',s:['Add peanuts.','Fry until crunchy and nicely roasted.','Keep the flame on medium.']},
   {t:'Add chillies, ginger and curry leaves',s:['Add dry red chillies.','Add green chillies.','Add chopped ginger.','Add curry leaves.','Saut&eacute; for 1&ndash;2 minutes.']},
   {t:'Add spices',s:['Add turmeric powder.','Add asafoetida.','Add a small pinch of fenugreek powder.','Add a pinch of sugar.','Add salt.','Mix well on low flame.']},
   {t:'Add lemon juice',s:['Switch off the flame.','Allow the mixture to cool slightly.','Squeeze fresh lemon juice into the tempering.','Mix gently.'],note:'Don&rsquo;t boil lemon juice for a long time, as it can develop a bitter taste.'},
   {t:'Add soaked idiyappam',s:['Take 4 pieces of idiyappam.','Add the soaked idiyappam to the lemon seasoning.','Mix gently until the yellow colour spreads evenly.']},
   {t:'Final taste and finish',s:['Check salt and lemon flavour.','Add extra lemon juice if required.','Mix gently.','Rest for 5&ndash;10 minutes so the idiyappam absorbs the flavour.']}
  ]},
 {id:'tomato-idiyappam',title:'Tomato Idiyappam',group:'special',veg:true,time:'30 mins',serves:'3',level:'Easy',imgs:['tomato'],
  intro:'A tangy South Indian tomato masala with crunchy peanuts, crushed garlic and a touch of ghee, tossed through soft idiyappam.',
  ing:['Oil &ndash; 3 tablespoons','Mustard seeds &ndash; 1 teaspoon','Ulundu (Urad dal) &ndash; 1 teaspoon','Kadalai paruppu (Chana dal) &ndash; 1 tablespoon','Roasted Verkadalai (Peanuts) &ndash; 2 tablespoons','Dry red chilli &ndash; 2','Green chilli &ndash; 2, slit','Idicha poondu (Crushed garlic) &ndash; 1 tablespoon','Onion &ndash; 2 medium, finely sliced','Turmeric powder &ndash; &frac12; teaspoon','Coriander powder &ndash; 1 teaspoon','Chilli powder &ndash; 1 teaspoon','Salt &ndash; as required','Tomato &ndash; 6 medium, finely grated (more than the onion quantity)','Perunjeeragam powder (Fennel powder) &ndash; &frac12; teaspoon','Soaked Natuura Idiyappam &ndash; 4 pieces','Ghee &ndash; 1 tablespoon','Coriander leaves &ndash; a handful, chopped'],
  steps:[
   {t:'Prepare the tempering',s:['Heat oil in a kadai.','Add mustard seeds and allow them to splutter.','Add urad dal and chana dal.','Fry until golden brown.','Add peanuts and fry until crunchy.']},
   {t:'Add chillies and garlic',s:['Add dry red chillies.','Add slit green chillies.','Add crushed garlic.','Fry until the raw garlic smell disappears.']},
   {t:'Cook the onion',s:['Add finely sliced onion.','Saut&eacute; until soft and light golden brown.','Do not burn the onion.']},
   {t:'Add tomato and masala',s:['Add the finely grated tomatoes.','Mix well with the onion.','Add turmeric powder.','Add coriander powder.','Add chilli powder.','Add salt as required.','Mix everything thoroughly.']},
   {t:'Cook the tomato masala',s:['Cook on medium flame.','Stir occasionally.','Allow the tomato mixture to cook until thick.','Oil should start separating from the masala.','Add fennel powder and mix well.'],note:'Make sure the raw tomato smell disappears before adding the idiyappam.'},
   {t:'Add soaked idiyappam',s:['Reduce the flame to low.','Add the soaked idiyappam to the tomato masala.','Mix gently until the masala coats every strand.','Check salt and spice. Adjust if needed.']},
   {t:'Final touch',s:['Add 1 tablespoon ghee.','Add chopped coriander leaves.','Mix gently.','Close the lid and keep on low flame for 2 minutes.','Switch off the stove and let it rest for 5 minutes.']}
  ]},
 {id:'fried-idiyappam',title:'Fried Idiyappam',group:'special',veg:true,time:'20 mins',serves:'2',level:'Easy',imgs:['fried','fried-1'],
  intro:'Idiyappam stir-fried on high heat with onion, beans, carrot and pepper &mdash; a quick street-style favourite.',
  ing:['2 cups prepared Natuura Instant Idiyappam','3 tbsp oil','1 onion, thinly sliced','&frac12; cup beans, finely chopped','1 carrot, finely chopped','1 green chilli, chopped','1 tsp ginger-garlic paste','&frac12; tsp pepper powder','Salt to taste','Coriander or mint leaves'],
  steps:['Prepare the idiyappam as directed on the pack, cool it and loosen the strands.','Heat oil in a wide pan and saut&eacute; the onion until golden, then add the ginger-garlic paste and green chilli.','Add the beans and carrot with a pinch of salt and cook until just tender.','Turn the heat up, add the idiyappam with pepper and salt and toss until lightly crisp at the edges.','Finish with coriander or mint and serve hot.']},
 {id:'idiyappam-biryani',title:'Vegetable Biryani-Style Idiyappam',group:'special',veg:true,time:'40 mins',serves:'4',level:'Medium',imgs:['biryani-1','biryani-2'],
  intro:'A delicious South Indian biryani-style idiyappam made with vegetables, curd, mint, coriander, fried onions, saffron, rose water and aromatic spices. It gives regular rice idiyappam a rich vegetable biryani flavour!',
  ing:['Oil &ndash; 3 tablespoons','Ghee &ndash; 2 tablespoons','Chilli powder &ndash; 1 teaspoon','Coriander powder &ndash; 1 teaspoon','Ginger garlic paste &ndash; 1 tablespoon','Carrot &ndash; 1, chopped','Potato &ndash; 1, chopped','Cauliflower &ndash; &frac12; cup','Beans &ndash; 10, chopped','Green peas &ndash; &frac12; cup','Pudina (Mint leaves) &ndash; &frac12; cup','Coriander leaves &ndash; &frac12; cup','Seeraga powder (Cumin powder) &ndash; &frac12; teaspoon','Garam masala &ndash; &frac12; teaspoon','Fried onion &ndash; &frac12; cup','Green chilli &ndash; 2, slit','Curd &ndash; &frac12; cup','Lemon juice &ndash; 1 tablespoon','Kungumapoo (Saffron) &ndash; a few strands','Rose water &ndash; &frac12; teaspoon','Soaked Natuura Instant Idiyappam &ndash; about 4 cups'],
  steps:[
   {t:'Heat oil and ghee',s:['Heat oil and ghee in a wide kadai.','Add green chillies.','Add ginger garlic paste.','Saut&eacute; until the raw smell disappears.']},
   {t:'Add vegetables',s:['Add carrot, potato and beans.','Add cauliflower and green peas.','Mix everything well.','Saut&eacute; for 3 minutes.']},
   {t:'Add pudina and coriander',s:['Add fresh mint leaves.','Add chopped coriander leaves.','Mix and cook until the leaves soften and release their aroma.']},
   {t:'Add spice powders',s:['Add chilli powder.','Add coriander powder.','Add cumin powder.','Add garam masala.','Mix well on low flame.']},
   {t:'Add curd',s:['Reduce the flame.','Add whisked curd slowly.','Mix continuously so it does not split.','Cook until the masala becomes thick and creamy.']},
   {t:'Add fried onion and lemon',s:['Add fried onions.','Add lemon juice.','Mix gently.','Cook until the vegetables are almost tender and the masala is well combined.']},
   {t:'Prepare the special biryani flavour',s:['Soak saffron strands in 2 tablespoons of warm milk or water.','Add the saffron liquid to the masala.','Add rose water.','Mix gently.']},
   {t:'Add soaked idiyappam',s:['Make sure the instant idiyappam is properly softened and drained.','Add it to the vegetable masala.','Gently mix using two spatulas.','Ensure the masala coats all the idiyappam strands.','Avoid breaking the strands.']},
   {t:'Final dum-style cooking',s:['Add a little ghee on top.','Sprinkle some fried onions and coriander leaves.','Close the kadai with a lid.','Keep on very low flame for 2&ndash;3 minutes.','Switch off and rest for 5 minutes. Ready to serve!']}
  ],
  tips:['<b>Curd:</b> Whisk before adding to prevent splitting.','<b>Vegetables:</b> Cook until almost tender before adding idiyappam.','<b>Idiyappam:</b> Drain excess water properly. Wet idiyappam can make the biryani mushy.','<b>Garam masala:</b> Don&rsquo;t add too much; it can overpower the mint and saffron.','<b>Saffron:</b> Soak before adding for better colour and aroma.','<b>Rose water:</b> Use only a few drops.','<b>Dum cooking:</b> Keep the flame very low to prevent burning.'],
  sides:['Onion raita','Vegetable kurma','Brinjal gravy','Cucumber raita','Boiled egg'],
  note:'The combination of fried onion, mint, curd, saffron, rose water and ghee gives this idiyappam a lovely biryani-style aroma without using regular biryani rice.'},
 {id:'idiyappam-pulao',title:'Idiyappam Pulao',group:'special',veg:true,time:'35 mins',serves:'4',level:'Medium',imgs:['pulao'],
  intro:'A hotel-style pulao with whole spices, mint, mixed vegetables and idiyappam soaked in coconut milk.',
  ing:['Oil &ndash; 2 tablespoons','Ghee &ndash; 2 tablespoons','Cinnamon (Pattai) &ndash; 2 small pieces','Cloves (Lavangam) &ndash; 4','Cumin seeds (Seeragam) &ndash; 1 teaspoon','Cardamom (Elakkai) &ndash; 3','Bay leaf (Biriyani leaf) &ndash; 1','Green chilli &ndash; 3, slit','Onion &ndash; 2 medium, thinly sliced','Ginger garlic paste &ndash; 1 tablespoon','Mint leaves (Pudina) &ndash; &frac12; cup','Carrot &ndash; 1, chopped','Beans &ndash; 10, chopped','Potato &ndash; 1, chopped','Green peas &ndash; &frac12; cup','Cauliflower &ndash; &frac12; cup','Sugar &ndash; &frac12; teaspoon','Salt &ndash; as required','Coconut milk &ndash; enough to soak the idiyappam','Water &ndash; as required','Rose water &ndash; &frac14; teaspoon','Cardamom powder &ndash; &frac14; teaspoon','Coriander leaves &ndash; a handful','Natuura Instant Idiyappam &ndash; 6 pieces'],
  steps:[
   {t:'Heat oil and ghee',s:['Heat oil and ghee in a pressure cooker or heavy-bottomed vessel.','Add cinnamon, cloves, cumin seeds, cardamom and bay leaf.','Allow the spices to release their aroma.']},
   {t:'Add green chilli and onion',s:['Add slit green chillies.','Add sliced onions.','Saut&eacute; until the onions become soft and light golden brown.']},
   {t:'Add ginger garlic paste and pudina',s:['Add the ginger garlic paste.','Saut&eacute; until the raw smell disappears.','Add fresh mint leaves.','Fry for a minute.']},
   {t:'Add vegetables',s:['Add carrot, beans and potato.','Add cauliflower and green peas.','Mix everything gently.','Saut&eacute; for 2&ndash;3 minutes.','Add salt.','Add &frac12; teaspoon sugar.','Mix well.']},
   {t:'Add soaked idiyappam',s:['Soak the idiyappam in coconut milk for 10 minutes.','Add the soaked idiyappam to the vegetable mixture.','Mix gently.']},
   {t:'Add the special flavour',s:['Add cardamom powder.','Add rose water.','Add chopped coriander leaves.','Mix gently.','Keep on low flame for 2 minutes until the liquid is absorbed.','Switch off the flame and let it rest.']}
  ],
  sides:['Onion raita','Vegetable kurma','Brinjal gravy','Potato fry','Boiled egg'],
  note:'The combination of coconut milk, mint, ghee and cardamom gives this pulao a lovely hotel-style aroma and flavour.'},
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
