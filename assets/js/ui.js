(function(){
 const $=(s,r=document)=>r.querySelector(s), all=(s,r=document)=>[...r.querySelectorAll(s)];
 const euro=n=>'€'+Number(n||0).toFixed(2).replace('.',',');
 const parsePrice=t=>Number(String(t||'').replace(/[^0-9,]/g,'').replace(',','.'))||0;
 let cart=[];try{cart=JSON.parse(localStorage.getItem('vindoc-cart')||'[]')}catch(e){}
 const drawer=$('#cartDrawer'),backdrop=$('#cartBackdrop'),items=$('#cartItems');
 function persist(){try{localStorage.setItem('vindoc-cart',JSON.stringify(cart))}catch(e){}}
 function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2100)}
 function openCart(){drawer.classList.add('open');backdrop.classList.add('open');document.body.style.overflow='hidden'}
 function closeCart(){drawer.classList.remove('open');backdrop.classList.remove('open');document.body.style.overflow=''}
 function esc(v){return String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
 function renderCart(){
  const count=cart.reduce((n,p)=>n+p.qty,0),total=cart.reduce((n,p)=>n+p.price*p.qty,0);
  $('#cartAmount').textContent=euro(total);$('#cartCount').textContent=count?'('+count+')':'';
  $('#cartTotal').textContent=euro(total);
  $('#cartShipping').textContent=total>=55?'Je bestelling komt in aanmerking voor gratis verzending':'Nog '+euro(55-total)+' tot gratis verzending';
  items.innerHTML=cart.length?cart.map((p,i)=>'<div class="cart-line"><div><strong>'+esc(p.name)+'</strong><small>'+euro(p.price)+' per stuk</small><div class="cart-line-actions"><button data-cart-minus="'+i+'" aria-label="Minder">−</button><span>'+p.qty+'</span><button data-cart-plus="'+i+'" aria-label="Meer">+</button><button class="remove" data-cart-remove="'+i+'">Verwijderen</button></div></div><b>'+euro(p.price*p.qty)+'</b></div>').join(''):'<div class="cart-empty">Je winkelwagen is nog leeg<br><small>Ontdek onze natuurlijke producten</small></div>';
 }
 function add(name,price,qty=1){if(!name||!price){toast('Productinformatie ontbreekt');return}const old=cart.find(p=>p.name===name);if(old)old.qty+=qty;else cart.push({name,price,qty});persist();renderCart();toast(name+' toegevoegd aan je winkelwagen')}
 $('#cartOpen').addEventListener('click',openCart);$('#cartClose').addEventListener('click',closeCart);backdrop.addEventListener('click',closeCart);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCart()});
 items.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;let i=Number(b.dataset.cartMinus??b.dataset.cartPlus??b.dataset.cartRemove);if(!Number.isInteger(i)||!cart[i])return;if(b.dataset.cartRemove!==undefined)cart.splice(i,1);else if(b.dataset.cartMinus!==undefined)cart[i].qty=Math.max(1,cart[i].qty-1);else cart[i].qty++;persist();renderCart()});
 document.addEventListener('click',e=>{const b=e.target.closest('#addCart');if(!b)return;const name=$('.detail-info h1')?.textContent?.trim();const price=parsePrice($('.detail-price')?.textContent);const qty=Math.max(1,Number($('.detail-buy input')?.value)||1);if(name&&price){add(name,price,qty);openCart()}});
 $('#checkoutDemo').addEventListener('click',()=>toast('Afrekenen is nog niet gekoppeld aan de originele webshop'));
 renderCart();
 const input=$('#search'),searchWrap=$('.search');
 if(input&&searchWrap){
  const results=document.createElement('div');results.className='search-results';results.id='searchResults';searchWrap.appendChild(results);
  function collect(){const map=new Map();catalog.forEach(p=>{if(!p.name)return;map.set(p.name,{name:p.name,price:parsePrice(p.price),href:'?product='+slug(p.name)})});return [...map.values()]}
  function update(){const q=input.value.trim().toLocaleLowerCase('nl');if(q.length<2){results.classList.remove('open');return}const found=collect().filter(p=>p.name.toLocaleLowerCase('nl').includes(q)).slice(0,9);results.innerHTML=found.length?found.map(p=>'<a class="search-result" href="'+esc(p.href)+'"><span>'+esc(p.name)+'</span><small>'+euro(p.price)+'</small></a>').join(''):'<div class="search-result">Geen producten gevonden in deze selectie</div>';results.classList.add('open')}
  input.addEventListener('input',update);input.addEventListener('focus',update);document.addEventListener('click',e=>{if(!searchWrap.contains(e.target))results.classList.remove('open')});
  input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();update();const first=$('.search-result[href]',results);if(first)location.href=first.href}});
 }
 function applyFilters(){
  const panel=$('.filters');if(!panel)return;
  const selected=all('.filter-group',panel).map(group=>({values:all('input:checked',group).map(x=>x.parentElement.textContent.trim())})).filter(g=>g.values.length);
  const cards=all('.route-products .product');let visible=0;
  cards.forEach(card=>{const text=card.textContent.toLocaleLowerCase('nl');const matches=selected.every(group=>group.values.some(v=>text.includes(v.toLocaleLowerCase('nl'))));card.style.display=matches?'':'none';if(matches)visible++});
  const count=$('.listing-top span');if(count)count.textContent=visible+' producten';
  let empty=$('.route-products .no-results');if(!visible&&!empty){empty=document.createElement('div');empty.className='no-results';empty.textContent='Geen producten gevonden met deze filters';$('.route-products')?.appendChild(empty)}else if(visible&&empty)empty.remove();
 }
 document.addEventListener('change',e=>{if(e.target.matches('.filters input[type=checkbox]'))applyFilters()});
 document.addEventListener('click',e=>{if(e.target.closest('.filters button'))setTimeout(applyFilters,0)});
 document.addEventListener('change',e=>{
  if(!e.target.matches('#sort'))return;const grid=$('#routeProducts');if(!grid)return;
  const cards=all('.product',grid),mode=e.target.value;
  cards.sort((a,b)=>{const an=$('h3',a)?.textContent||'',bn=$('h3',b)?.textContent||'',ap=parsePrice($('.price',a)?.textContent),bp=parsePrice($('.price',b)?.textContent);if(mode==='Naam A - Z')return an.localeCompare(bn,'nl');if(mode==='Naam Z - A')return bn.localeCompare(an,'nl');if(mode==='Prijs Laag > Hoog')return ap-bp;if(mode==='Prijs Hoog < Laag')return bp-ap;return 0});
  cards.forEach(c=>grid.appendChild(c));applyFilters();
 });
 const menu=$('#menuToggle'),nav=$('#nav');if(menu&&nav){nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.textContent='☰';menu.setAttribute('aria-expanded','false')}})}
})();
