const products=[
{section:'popular',name:'Supergeconcentreerd waspoeder',key:'waspoeder',price:'€10,30',url:'https://vindocpuurnatuur.nl/la-droguerie-ecologique-supergeconcentreerd-waspoeder',img:'https://vindocpuurnatuur.nl/image/cache/data/ladroguerie/supergeconcentreerd-waspoeder-150x150-png.webp'},
{section:'popular',name:'Lavendelolie uit de Provence – 100% Puur',key:'lavendelolie',price:'€6,50',url:'https://vindocpuurnatuur.nl/lavendelolie-uit-de-provence'},
{section:'popular',name:'Eco cosmetics - Haarmousse met granaatappel en gojibessen extract',key:'haarmousse',price:'€9,50',url:'https://vindocpuurnatuur.nl/haarmouse-van-eco-cosmetics-met-granaatappel-en-gojibessen',img:'https://vindocpuurnatuur.nl/image/cache/data/eco-cosmetics/eco-cosmetics-haarschuim-150x150-jpg.webp'},
{section:'popular',name:'Maison du Laurier Aleppozeep 20% laurier',key:'aleppozeep',price:'€6,95',url:'https://vindocpuurnatuur.nl/aleppozeep-20-laurier',img:'https://vindocpuurnatuur.nl/image/cache/data/maison-du-laurier/aleppo_20_procent_laurier-1-150x150-jpg.webp'},
{section:'new',name:'Sonett vloeibaar wasmiddel Color – 1,5 liter voor de bonte was',key:'sonett',price:'€8,99',url:'https://vindocpuurnatuur.nl/sonett-wasmiddel-color-1-5-liter',img:'https://bo.nice-cdn.com/upload/image/product/large/default/26658_c11c4541.512x512.png'},
{section:'new',name:'Najel vloeibare Aleppozeep 20% laurierolie – pompfles 500 ml',key:'najel',price:'€12,99',url:'https://vindocpuurnatuur.nl/najel-vloeibare-aleppozeep-20-laurier-500ml',img:'https://ec.nice-cdn.com/upload/image/product/large/default/41502_6b7ed44b.1024x1024.jpg'},
{section:'new',name:'INCIA Droge Huid Crème 60 ml',key:'inciacreme',price:'€14,95',url:'https://vindocpuurnatuur.nl/incia-droge-huid-creme-60-ml',img:'https://www.superfoodstore.nl/cdn/shop/files/8681511091286_0.jpg?v=1770657666&width=1620'},
{section:'new',name:'Glazen theelichtjeshouder ø 5 cm',key:'theelicht',price:'€0,85',url:'https://vindocpuurnatuur.nl/glazen-theelichtjeshouder-5-cm',img:'https://www.greenjump.nl/Foto/3065/7373/Original/Glazen-houder-voor-Dipam-theelichtjes-en-waxinelichtjes-Dipam.jpg'},
{section:'sale',name:'Savon de Marseille Vloeibare Zeep Lavendel AOP Bio Ecocert',price:'€9,95',old:'€10,60',url:'https://vindocpuurnatuur.nl/marseille-vloeibare-zeep-lavendel-aop-bio-ecocert-naturado-de-provence',img:'https://img.ankorstore.com/products/images/1252128-47dfbc863f77e6.jpg?auto=compress&dpr=2&fit=min&fm=pjpg&force_format=webp&w=1600'},
{section:'sale',name:'Vloeibare zeep Karitéboter en Surgras BIO Ecocert',price:'€11,95',old:'€12,60',url:'https://vindocpuurnatuur.nl/naturado-provence-ecocert-bio-zeep-kariteboter-surgras-500ml',img:'https://provence-argile.com/img/p/8/1/2/812.jpg'},
{section:'sale',name:'Vloeibare Zeep Orange Argan BIO Ecocert',price:'€9,95',old:'€10,60',url:'https://vindocpuurnatuur.nl/naturado-riad-orange-argan-biologische-vloeibare-zeep-500ml'},
{section:'sale',name:'Vloeibare Zeep Provence Verveine (Verbena) BIO Ecocert',price:'€9,95',old:'€10,60',url:'https://vindocpuurnatuur.nl/naturado-ecocert-biologische-vloeibare-zeep-provence-verbena-500ml'}
];
function productSlug(name){return name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g);}
function render(list,target){
 const el=document.getElementById(target);if(!el)return;
 el.innerHTML=list.map(p=>{
  const href='?product='+encodeURIComponent(p.key||productSlug(p.name));
  const image=p.img?'<img loading="lazy" src="'+p.img+'" alt="'+p.name+'">':'<div class="placeholder">VIN D’OC<br>PUUR NATUUR</div>';
  return '<article class="product"><a class="product-visual-link" href="'+href+'"><div class="product-img">'+image+'</div><span class="product-favorite" aria-hidden="true">♡</span><h3>'+p.name+'</h3></a><div class="product-rating" aria-label="Nog geen beoordelingen">★★★★★</div><div class="price">'+(p.old?'<s>'+p.old+'</s> &nbsp;':'')+p.price+'</div><a class="buy" href="'+href+'">Bestel nu direct</a></article>';
 }).join('');
}
render(products.filter(p=>p.section==='popular'),'popular');
render(products.filter(p=>p.section==='new'),'new');
render(products.filter(p=>p.section==='sale'),'saleProducts');
document.getElementById('menuToggle')?.addEventListener('click',()=>{const button=document.getElementById('menuToggle'),nav=document.getElementById('nav');if(!button||!nav)return;const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Menu sluiten':'Menu openen')});
