/* Recipes – edit copy here. Photos come from assets/Recipes (web copies in assets/recipes-web).
   product: which Natuura range the recipe uses (idiyappam | flour). */
const RECIPES=[
 {id:'classic-idiyappam',title:'Classic Idiyappam with Coconut Milk',product:'idiyappam',time:'10 mins',serves:'2',level:'Easy',
  imgs:['r1'],
  intro:'The way grandmother served it: soft, snowy idiyappam with a pour of sweet, cardamom-scented coconut milk.',
  ing:['1 cup Natuura Instant Idiyappam','Hot water, as given on the pack','1 cup thick coconut milk','2 tbsp sugar or grated jaggery','A pinch of cardamom powder'],
  steps:['Prepare the idiyappam as directed on the pack and keep it warm.','Warm the coconut milk on a low flame with the sugar and cardamom. Stir until the sugar dissolves &mdash; do not let it boil.','Arrange the idiyappam on a plate, pour the coconut milk over it and serve straight away.']},
 {id:'kozhukattai-modhakam',title:'Kozhukattai & Modhakam',product:'flour',time:'40 mins',serves:'4',level:'Medium',
  imgs:['r10'],
  intro:'Steamed rice dumplings with a sweet coconut-jaggery filling, served with coconut milk for festive mornings.',
  ing:['1 cup Natuura Idiyappa Flour','1&frac14; cups hot water','A pinch of salt','1 tsp oil or ghee','1 cup grated coconut','&frac34; cup grated jaggery','&frac14; tsp cardamom powder'],
  steps:['Melt the jaggery with a splash of water, strain, then cook with the coconut until thick and glossy. Add cardamom and let it cool.','Add salt and oil to the flour, pour in the hot water and mix into a soft, smooth dough. Cover and rest for 5 minutes.','Pinch off small balls, press each into a thin cup, add a spoon of filling and pleat into modhakam or fold into kozhukattai.','Steam for 10&ndash;12 minutes until the outer layer turns glossy. Serve warm.']},
 {id:'lemon-idiyappam',title:'Lemon Idiyappam',product:'idiyappam',time:'15 mins',serves:'2',level:'Easy',
  imgs:['r11','r12'],
  intro:'A bright, tangy tempering of mustard, curry leaves and cashews tossed through soft idiyappam strands.',
  ing:['2 cups prepared Natuura Instant Idiyappam','2 tbsp oil','1 tsp mustard seeds','1 tsp urad dal','1 tsp chana dal','8&ndash;10 cashews','2 dried red chillies','1 green chilli, slit','A sprig of curry leaves','&frac14; tsp turmeric','Juice of 1 lemon','Salt to taste','Coriander leaves to garnish'],
  steps:['Prepare the idiyappam as directed on the pack, let it cool and loosen the strands.','Heat oil, splutter the mustard seeds, then fry the dals and cashews until golden.','Add the red chillies, green chilli, curry leaves and turmeric.','Add the idiyappam and salt, toss gently, then switch off the flame and squeeze in the lemon juice.','Garnish with coriander and serve warm.']},
 {id:'vegetable-idiyappam',title:'Vegetable Idiyappam',product:'idiyappam',time:'20 mins',serves:'2',level:'Easy',
  imgs:['r13','r14'],
  intro:'A quick, colourful stir-fry of beans, carrot and greens with soft idiyappam &mdash; a full meal in one bowl.',
  ing:['2 cups prepared Natuura Instant Idiyappam','2 tbsp oil','1 onion, thinly sliced','&frac12; cup beans, finely chopped','1 carrot, finely chopped','1 green chilli, chopped','1 tsp ginger-garlic paste','&frac12; tsp pepper powder','Salt to taste','Coriander or mint leaves'],
  steps:['Prepare the idiyappam as directed on the pack and loosen the strands.','Heat oil and saut&eacute; the onion until soft, then add the ginger-garlic paste and green chilli.','Add the beans and carrot with a pinch of salt and cook until just tender.','Toss in the idiyappam with pepper and salt and mix gently over a high flame.','Finish with fresh coriander or mint and serve hot.']},
 {id:'tomato-idiyappam',title:'Tomato Masala Idiyappam',product:'idiyappam',time:'25 mins',serves:'3',level:'Medium',
  imgs:['r15','r16'],
  intro:'Whole spices, ripe tomatoes and green peas give plain idiyappam a rich, biryani-style makeover.',
  ing:['2 cups prepared Natuura Instant Idiyappam','2 tbsp oil or ghee','1 star anise, 1 bay leaf, 2 cloves','1 onion, sliced','2 tomatoes, chopped','&frac14; cup green peas','1 tsp ginger-garlic paste','1 tsp chilli powder','&frac12; tsp garam masala','Salt to taste','Mint and coriander leaves'],
  steps:['Prepare the idiyappam as directed on the pack and loosen the strands.','Heat oil and fry the whole spices, then add the onion and cook until golden.','Add the ginger-garlic paste, tomatoes, peas and spice powders. Cook until the tomatoes turn soft and jammy.','Add the idiyappam and salt and toss until every strand is coated.','Garnish with mint and coriander and serve with raita.']},
 {id:'sweet-coconut-idiyappam',title:'Sweet Coconut Idiyappam',product:'idiyappam',time:'15 mins',serves:'2',level:'Easy',
  imgs:['r17','r18'],
  intro:'Crumbled idiyappam tossed with fresh coconut, ghee-roasted cashews and a hint of cardamom &mdash; a simple sweet treat.',
  ing:['2 cups prepared Natuura Instant Idiyappam','&frac12; cup freshly grated coconut','3 tbsp sugar','1 tbsp ghee','8&ndash;10 cashews','A pinch of cardamom powder'],
  steps:['Prepare the idiyappam as directed on the pack, cool it and crumble it lightly.','Roast the cashews in ghee until golden.','Add the idiyappam, coconut, sugar and cardamom and toss gently on a low flame for a minute.','Serve warm, topped with the roasted cashews.']}
];
const RECIPE_PRODUCT={idiyappam:'Instant Idiyappam',flour:'Idiyappa Flour'};
/* photo card: image fills the card, title + meta sit on a dark fade; second photo shows on hover */
const recipeCard=r=>`<a class="rcard" href="recipes.html?id=${r.id}">
  <img src="assets/recipes-web/${r.imgs[0]}.jpg" alt="${r.title}" loading="lazy">${r.imgs[1]?`<img class="alt" src="assets/recipes-web/${r.imgs[1]}.jpg" alt="" loading="lazy">`:''}
  <span class="rc-tag">${RECIPE_PRODUCT[r.product]}</span>
  <div class="rc-body"><h3>${r.title}</h3><p class="rc-intro">${r.intro}</p>
    <div class="rc-meta"><span><svg><use href="#i-clock"/></svg>${r.time}</span><span><svg><use href="#i-users"/></svg>Serves ${r.serves}</span></div></div>
  <span class="rc-go" aria-hidden="true">&rarr;</span></a>`;
