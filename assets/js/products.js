const products=[
{section:'popular',name:'Supergeconcentreerd waspoeder',price:'€10,30',url:'https://vindocpuurnatuur.nl/la-droguerie-ecologique-supergeconcentreerd-waspoeder',img:'https://vindocpuurnatuur.nl/image/cache/data/ladroguerie/supergeconcentreerd-waspoeder-150x150-png.webp'},
{section:'popular',name:'Lavendelolie uit de Provence – 100% Puur',price:'€6,50',url:'https://vindocpuurnatuur.nl/lavendelolie-uit-de-provence'},
{section:'popular',name:'Eco cosmetics - Haarmousse met granaatappel en gojibessen extract',price:'€9,50',url:'https://vindocpuurnatuur.nl/haarmouse-van-eco-cosmetics-met-granaatappel-en-gojibessen',img:'https://vindocpuurnatuur.nl/image/cache/data/eco-cosmetics/eco-cosmetics-haarschuim-150x150-jpg.webp'},
{section:'popular',name:'Maison du Laurier Aleppozeep 20% laurier',price:'€6,95',url:'https://vindocpuurnatuur.nl/aleppozeep-20-laurier',img:'https://vindocpuurnatuur.nl/image/cache/data/maison-du-laurier/aleppo_20_procent_laurier-1-150x150-jpg.webp'},
{section:'new',name:'Olive-elia Granaatappel Shampoo Bar voor Dun Haar – 80 gram',price:'€12,95',url:'https://vindocpuurnatuur.nl/olive-elia-shampoo-bar-dun-haar-granaatappel-80-gram'},
{section:'new',name:'NatureBar Body Butter - Natuurlijk & Vegan',price:'€12,50',url:'https://vindocpuurnatuur.nl/nature-bar'},
{section:'new',name:'Natuurlijke Geurstokjes Serene Bergamot voor een Kalme Sfeer',price:'€22,75',url:'https://vindocpuurnatuur.nl/nature-bar'},
{section:'new',name:'Naturebar Geurstokjes Uplifting Citrus',price:'€22,75',url:'https://vindocpuurnatuur.nl/nature-bar'},
{section:'sale',name:'Savon de Marseille Vloeibare Zeep Lavendel AOP Bio Ecocert',price:'€9,95',old:'€10,60',url:'#'},
{section:'sale',name:'Vloeibare zeep Karitéboter en Surgras BIO Ecocert',price:'€11,95',old:'€12,60',url:'#'},
{section:'sale',name:'Vloeibare Zeep Orange Argan BIO Ecocert',price:'€9,95',old:'€10,60',url:'#'},
{section:'sale',name:'Vloeibare Zeep Provence Verveine (Verbena) BIO Ecocert',price:'€9,95',old:'€10,60',url:'#'}
];
function render(list,target){document.getElementById(target).innerHTML=list.map(p=>'<article class="product"><a href="'+p.url+'"><div class="product-img">'+(p.img?'<img loading="lazy" src="'+p.img+'" alt="'+p.name+'">':'<div class="placeholder">Vin d\'Oc<br>PUUR NATUUR</div>')+'</div><h3>'+p.name+'</h3></a><div class="price">'+(p.old?'<s>'+p.old+'</s> &nbsp;':'')+p.price+'</div><a class="buy" href="'+p.url+'">BEKIJK PRODUCT</a></article>').join('')}
render(products.filter(p=>p.section==='popular'),'popular');render(products.filter(p=>p.section==='new'),'new');render(products.filter(p=>p.section==='sale'),'saleProducts');
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
