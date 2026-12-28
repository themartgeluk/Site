const products=[
{section:'popular',name:'Supergeconcentreerd waspoeder',key:'waspoeder',price:'€10,30',url:'https://vindocpuurnatuur.nl/la-droguerie-ecologique-supergeconcentreerd-waspoeder',img:'https://vindocpuurnatuur.nl/image/cache/data/ladroguerie/supergeconcentreerd-waspoeder-150x150-png.webp'},
{section:'popular',name:'Lavendelolie uit de Provence – 100% Puur',key:'lavendelolie',price:'€6,50',url:'https://vindocpuurnatuur.nl/lavendelolie-uit-de-provence'},
{section:'popular',name:'Eco cosmetics - Haarmousse met granaatappel en gojibessen extract',key:'haarmousse',price:'€9,50',url:'https://vindocpuurnatuur.nl/haarmouse-van-eco-cosmetics-met-granaatappel-en-gojibessen',img:'https://vindocpuurnatuur.nl/image/cache/data/eco-cosmetics/eco-cosmetics-haarschuim-150x150-jpg.webp'},
{section:'popular',name:'Maison du Laurier Aleppozeep 20% laurier',key:'aleppozeep',price:'€6,95',url:'https://vindocpuurnatuur.nl/aleppozeep-20-laurier',img:'https://vindocpuurnatuur.nl/image/cache/data/maison-du-laurier/aleppo_20_procent_laurier-1-150x150-jpg.webp'},
{section:'new',name:'Olive-elia Granaatappel Shampoo Bar voor Dun Haar – 80 gram',key:'olive-elia-shampoo-bar-dun-haar-granaatappel-80-gram',price:'€12,95',url:'https://vindocpuurnatuur.nl/olive-elia-shampoo-bar-dun-haar-granaatappel-80-gram',img:'https://media.s-bol.com/gXZQo2o9gMkZ/jqZoJP/550x480.jpg'},
{section:'new',name:'NatureBar Body Butter - Natuurlijk & Vegan',key:'naturebar-body-butter',price:'€12,50',url:'https://vindocpuurnatuur.nl/naturebar-body-butter',img:'https://www.naturebar.nl/cdn/shop/files/Bodybutter2.webp?v=1772901083'},
{section:'new',name:'Natuurlijke Geurstokjes Serene Bergamot voor een Kalme Sfeer',key:'natuurlijke-geurstokjes-serene-bergamot',price:'€22,75',url:'https://vindocpuurnatuur.nl/natuurlijke-geurstokjes-serene-bergamot',img:'https://www.naturebar.nl/cdn/shop/files/geurstokjes_-_bergamot_518eb584-6d43-4d15-9050-3c4de43dceca.jpg?v=1778760231&width=1200'},
{section:'new',name:'Naturebar Geurstokjes Uplifting Citrus',key:'naturebar-geurstokjes-uplifting-citrus',price:'€22,75',url:'https://vindocpuurnatuur.nl/naturebar-geurstokjes-uplifting-citrus',img:'https://www.naturebar.nl/cdn/shop/files/upliftingorange1.webp?v=1762109151'},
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
  return '<article class="product"><a href="'+href+'"><div class="product-img">'+image+'</div><h3>'+p.name+'</h3></a><div class="price">'+(p.old?'<s>'+p.old+'</s> &nbsp;':'')+p.price+'</div><a class="buy" href="'+href+'" >Bestel nu direct</a></article>';
 }).join('');
}
render(products.filter(p=>p.section==='popular'),'popular');
render(products.filter(p=>p.section==='new'),'new');
render(products.filter(p=>p.section==='sale'),'saleProducts');
document.getElementById('menuToggle')?.addEventListener('click',()=>{const button=document.getElementById('menuToggle'),nav=document.getElementById('nav');if(!button||!nav)return;const open=nav.classList.toggle('open');button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Menu sluiten':'Menu openen')});
