(function(){
const routeView=document.getElementById('routeView');
const params=new URLSearchParams(location.search);
const categoryKey=params.get('category');
const productKey=params.get('product');
const pageKey=params.get('page');
const categoryData={
'persoonlijke-verzorging':{title:'Persoonlijke Verzorging',intro:'Ontdek onze natuurlijke verzorgingsproducten voor gezicht, lichaam en handen. In deze categorie vind je duurzame en huidvriendelijke producten met natuurlijke ingrediënten, geschikt voor de dagelijkse verzorging van verschillende huidtypes.',subs:['Baby en Kinderen','Bruisballen','Gezicht','Handen en Voeten','Lichaam','Mond','Scheren en Baard','Scheren en Scrubben','Vloeibare bad en douchegel','Vloeibare handzeep','Zeep','Zonbescherming']},
'haarverzorging':{title:'Haarverzorging',intro:'Natuurlijke haarverzorging voor een bewuste dagelijkse routine. Ontdek shampoo bars, conditioner bars, vloeibare shampoo en stylingproducten.',subs:['Shampoo Bars','Conditioner Bars','Vloeibare conditioner','Vloeibare Shampoo','Styling producten','Verzorging']},
'natuurlijke-zeep':{title:'Natuurlijke zeep',intro:'Ontdek natuurlijke zepen uit verschillende tradities, met aandacht voor ingrediënten, herkomst en verzorging.',subs:['Olijfzeep','Franse Olijfzeep','Italiaanse olijfzeep','Aleppo zeep','Ezelinnenmelkzeep','Savon de Marseille','Vloeibare biologische zeep','Werfzeep','Marius Fabre','Zeezoutzeep']},
'no-plastic':{title:'No plastic',intro:'Bewuste alternatieven met minder plastic voor onderweg en thuis.',subs:['No Plastic','Onderweg','Verzorgingsproducten']},
'cadeaus':{title:'Cadeaus',intro:'Een bewust cadeau voor een ander, zorgvuldig geselecteerd.',subs:['Voor haar','Voor hem','Brievenbuspakketjes','Uit de streek']},
'in-huis':{title:'In Huis',intro:'Duurzame producten voor schoonmaken, wassen, keuken, badkamer en meer.',subs:['Schoonmaken','Toilet','Tuin','Wassen in huis','Badkamer accessoires','Etherische Oliën','Geur in huis','Kaarsen','Keuken','Afwassen','Huisdieren']},
'eten-drinken':{title:'Eten & Drinken',intro:'Ontdek bijzondere producten om te bewaren, mee te nemen en van te genieten.',subs:['Bewaren en meenemen','Cadeau','Flessen en Bekers','Olie, azijn en smaakmakers','Streekproducten','Thee','Zoethoudertjes']},
'zelfzorg':{title:'Zelfzorg',intro:'Een selectie producten voor kleine momenten van aandacht en verzorging.',subs:['Geur','Huid','Insectenbestrijding','Keelpijn/verkoudheid','Remedies van toen','Spieren','Zon']},
'diy':{title:'DIY',intro:'Zelf aan de slag met natuurlijke producten en creatieve sets.',subs:['Boeken','DIY producten','DIY sets','DIY Natural Heroes']},
'nieuw':{title:'Nieuw in ons assortiment',intro:'Bekijk de nieuwste producten in de webshop.',subs:[]},
'sale':{title:'Aanbiedingen',intro:'Natuurlijke producten met korting zolang de voorraad strekt.',subs:[]}
};
const catalog=[
{name:'Aluin Deodorant Roller – 100% Natuurlijk | 50 ml',price:'€13,90',cat:'persoonlijke-verzorging',img:'https://vindocpuurnatuur.nl/image/cache/data/savon-de-marseille/aluinroller-150x150-jpg.webp',url:'https://vindocpuurnatuur.nl/kaliumaluin-deodorant-roller-natuurlijk'},
{name:'Aluin stick deodorant 110 gram aan koord',price:'€10,90',cat:'persoonlijke-verzorging'},
{name:'Aromaesti - Face Bar Kamille (gevoelige huid)',price:'€8,95',cat:'persoonlijke-verzorging'},
{name:'Aromaesti - Face Bar Ocean (normale huid/dagelijks)',price:'€8,95',cat:'persoonlijke-verzorging'},
{name:'Dutch Soap Zeeuwsche Zoute - Zeezout Zeep in Blik',price:'€9,95',cat:'natuurlijke-zeep'},
{name:'Eco Cosmetics - Lippenbalsem',price:'€2,95',cat:'persoonlijke-verzorging'},
{name:'Eco cosmetics - zonnebrand lotion neutral SPF30',price:'€26,95',cat:'persoonlijke-verzorging'},
{name:'Eco Cosmetics zonlotion neutral SPF 50- 125 ml',price:'€29,95',cat:'persoonlijke-verzorging'},
{name:'Epsomzout Magnesiumsulfaat 1 kg',price:'€8,25',cat:'zelfzorg'},
{name:'Fushi - Organic Rosehip Oil 10ml',price:'€2,99',cat:'persoonlijke-verzorging'},
{name:'Fushi biologische frambozenzaadolie 50 ml',price:'€15,00',cat:'persoonlijke-verzorging',stock:false},
{name:'HappySoaps - Aloë Vera Shaving Bar',price:'€8,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Kokos Shaving Bar',price:'€8,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Lavendel Shaving Bar',price:'€8,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Munt Shaving Bar',price:'€8,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - zonnebrandstick factor 20',price:'€13,00',cat:'persoonlijke-verzorging'},
{name:'INCIA Droge Huid Crème 60 ml',price:'€14,95',cat:'persoonlijke-verzorging',url:'https://vindocpuurnatuur.nl/incia-droge-huid-creme-60-ml'},
{name:'Le Bon Sens - PALMYRE ZEEP',price:'€6,95',cat:'natuurlijke-zeep'},
{name:'Le Bon Sens - PARADIS DES AMANDES ZEEP',price:'€6,95',cat:'natuurlijke-zeep'},
{name:'Macrovita Olive-Elia - Meloen shampoo Bar voor kinderen',price:'€12,95',cat:'haarverzorging'},
{name:'Macrovita Olive-Elia Body Butter Aura Olive oil & Aloë Vera',price:'€15,95',cat:'persoonlijke-verzorging'},
{name:'Marius Fabre - zwarte zeep - liter fles',price:'€14,95',cat:'natuurlijke-zeep'},
{name:'Marius Fabre - Zwarte zeep in een handpomp',price:'€15,50',cat:'natuurlijke-zeep'},
{name:'Najel vloeibare Aleppozeep 20% laurierolie – pompfles 500 ml',price:'€12,99',cat:'natuurlijke-zeep',url:'https://vindocpuurnatuur.nl/najel-vloeibare-aleppozeep-20-laurier-500ml'},
...products.map(p=>({name:p.name,price:p.price,old:p.old,url:p.url,cat:p.section==='new'?'nieuw':p.section==='sale'?'sale':/waspoeder|wasmiddel|was.?machine|theelicht/i.test(p.name)?'in-huis':/lavendelolie|etherische olie/i.test(p.name)?'zelfzorg':/aleppozeep|aleppo zeep|zeep/i.test(p.name)?'natuurlijke-zeep':/haar|shampoo|mousse/i.test(p.name)?'haarverzorging':'in-huis',img:p.img}))
];
const details={
'olive-elia-granaatappel-shampoo-bar-voor-dun-haar-80-gram':{name:'Olive-elia Granaatappel Shampoo Bar voor Dun Haar – 80 gram',price:'€12,95',model:'BASE-PB5H',brand:'Macrovita Olive-elia',delivery:'1-2 werkdagen',points:'13',url:'https://vindocpuurnatuur.nl/olive-elia-shampoo-bar-dun-haar-granaatappel-80-gram',desc:'Een vaste shampoo van 80 gram met granaatappelextract en olijfolie, ontwikkeld voor dun en futloos haar. De bar reinigt het haar en is een compact alternatief voor vloeibare shampoo.',sub:'Met granaatappelextract, olijfolie en een compacte vaste formule. Volgens de productinformatie is de bar vrij van SLS, parabenen en siliconen.',usage:'Maak het haar nat, wrijf de shampoo bar tussen de handen of rechtstreeks over het haar en masseer het schuim in. Spoel zorgvuldig uit.'},
'waspoeder':{name:'Supergeconcentreerd waspoeder',price:'€10,30',model:'800 gr',brand:'La Droguerie Ecologique',delivery:'1-2 werkdagen',points:'10',url:'https://vindocpuurnatuur.nl/la-droguerie-ecologique-supergeconcentreerd-waspoeder',img:'https://vindocpuurnatuur.nl/image/cache/data/ladroguerie/supergeconcentreerd-waspoeder-150x150-png.webp',desc:'Met dit ultrageconcentreerde waspoeder krijgt je was grondig schoon — zelfs op lage temperatuur — terwijl je huid, kleding en het milieu zo min mogelijk belast worden. De minimale formule van zeep en soda verwijdert hardnekkige vlekken effectief, zonder parfum, allergenen of optische witmakers.',sub:'Slechts twee basisingrediënten: zeep en soda. Parfumvrij en hypoallergeen. Vrij van optische witmakers, fosfonaten en allergenen. Geschikt voor alle temperaturen en textielsoorten, ook voor handwas. Palmolievrij.',usage:'Gebruik 10 gram (ongeveer 1 eetlepel) waspoeder voor een volle wasbeurt. Tot wel 80 wasbeurten per zak.'},
'lavendelolie':{name:'Lavendelolie uit de Provence – 100% Puur',price:'€6,50',model:'10 ml',brand:'Savon de Marseille',delivery:'1-2 werkdagen',points:'6',url:'https://vindocpuurnatuur.nl/lavendelolie-uit-de-provence',desc:'Pure lavendelolie uit de Provence. Een etherische olie met een herkenbare, frisse lavendelgeur.',sub:'100% pure etherische olie.',usage:'Gebruik etherische olie zorgvuldig en volg de aanwijzingen op de verpakking.'},
'aleppozeep':{name:'Maison du Laurier Aleppozeep 20% laurier',price:'€6,95',model:'',brand:'Maison du Laurier',delivery:'1-2 werkdagen',points:'6',url:'https://vindocpuurnatuur.nl/aleppozeep-20-laurier',desc:'Traditionele Aleppozeep op basis van olijfolie en laurierolie.',sub:'Een klassieke zeep volgens de traditionele Aleppo-methode.',usage:'Maak de zeep nat, laat schuimen en spoel af.'},
'haarmousse':{name:'Eco cosmetics - Haarmousse met granaatappel en gojibessen extract',price:'€9,50',model:'',brand:'Eco Cosmetics',delivery:'1-2 werkdagen',points:'9',url:'https://vindocpuurnatuur.nl/haarmouse-van-eco-cosmetics-met-granaatappel-en-gojibessen',desc:'Haarmousse van Eco Cosmetics met granaatappel en gojibessenextract.',sub:'Voor het stylen en verzorgen van het haar.',usage:'Volg de gebruiksaanwijzing op de verpakking.'},
'sonett':{name:'Sonett vloeibaar wasmiddel Color – 1,5 liter voor de bonte was',price:'€8,99',model:'1,5 liter',brand:'Sonett',delivery:'1-2 werkdagen',points:'9',url:'https://vindocpuurnatuur.nl/sonett-wasmiddel-color-1-5-liter',desc:'Vloeibaar wasmiddel voor de bonte was.',sub:'Een praktische keuze voor het wassen van gekleurde kleding.',usage:'Volg de dosering op de verpakking.'},
'najel':{name:'Najel vloeibare Aleppozeep 20% laurierolie – pompfles 500 ml',price:'€12,99',model:'500 ml',brand:'Najel',delivery:'1-2 werkdagen',points:'13',url:'https://vindocpuurnatuur.nl/najel-vloeibare-aleppozeep-20-laurier-500ml',desc:'Vloeibare Aleppozeep met 20% laurierolie in een handige pompfles.',sub:'Op basis van traditionele Aleppozeep.',usage:'Gebruik naar behoefte en spoel af.'},
'inciacreme':{name:'INCIA Droge Huid Crème 60 ml',price:'€14,95',model:'60 ml',brand:'INCIA',delivery:'1-2 werkdagen',points:'15',url:'https://vindocpuurnatuur.nl/incia-droge-huid-creme-60-ml',desc:'Verzorgende crème voor de droge huid.',sub:'Een compacte verpakking van 60 ml.',usage:'Breng aan volgens de aanwijzingen op de verpakking.'},
'theelicht':{name:'Glazen theelichtjeshouder ø 5 cm',price:'€0,85',model:'ø 5 cm',brand:'',delivery:'1-2 werkdagen',points:'1',url:'https://vindocpuurnatuur.nl/glazen-theelichtjeshouder-5-cm',desc:'Glazen houder voor een theelichtje.',sub:'Diameter circa 5 cm.',usage:'Plaats op een stabiele, hittebestendige ondergrond.'}
};
const homeProducts=[['Supergeconcentreerd waspoeder','10,30','waspoeder'],['Lavendelolie uit de Provence – 100% Puur','6,50','lavendelolie'],['Maison du Laurier Aleppozeep 20% laurier','6,95','aleppozeep'],['Eco cosmetics - Haarmousse met granaatappel en gojibessen extract','9,50','haarmousse'],['Sonett vloeibaar wasmiddel Color – 1,5 liter voor de bonte was','8,99','sonett'],['Najel vloeibare Aleppozeep 20% laurierolie – pompfles 500 ml','12,99','najel'],['INCIA Droge Huid Crème 60 ml','14,95','inciacreme'],['Glazen theelichtjeshouder ø 5 cm','0,85','theelicht']];
details['aluin-deodorant-roller-100-natuurlijk-50-ml']={name:'Aluin Deodorant Roller – 100% Natuurlijk | 50 ml',price:'€13,90',model:'50 ml',brand:'Savon de Marseille',delivery:'1-2 werkdagen',points:'14',url:'https://vindocpuurnatuur.nl/kaliumaluin-deodorant-roller-natuurlijk',img:'https://vindocpuurnatuur.nl/image/cache/data/savon-de-marseille/aluinroller-150x150-jpg.webp',desc:'Zweet zelf ruikt nergens naar — de onaangename geur ontstaat door bacteriën die zich vermenigvuldigen in de okselzone. Aluin verlaagt de pH-waarde van de huid, waardoor bacteriën zich minder makkelijk kunnen ontwikkelen. Het helpt geurtjes te verminderen zonder de zweetafvoer te blokkeren.',sub:'Remt bacteriegroei op natuurlijke wijze. Zonder alcohol, parabenen of synthetisch parfum. Zuinig in gebruik.',usage:'Maak de rollerhuid nat en breng aan volgens de aanwijzingen op de verpakking.',ingredients:'Water, 100% kaliumaluin'};

details.lavendelolie={...details.lavendelolie,desc:'Lavendelolie uit de Provence is een van de meest veelzijdige etherische oliën. De geur is rustgevend en fris tegelijk, heerlijk in de slaapkamer, in bad of in de verdamper. 100% puur en geconcentreerd, in een handig flesje van 10 ml.',sub:'Lavendelolie heeft een frisse, bloemige geur en wordt vaak gebruikt in een diffuser of als onderdeel van een ontspannen verzorgingsmoment.',usage:'Gebruik druppelsgewijs. Verdun altijd met een basisolie voordat je de olie op de huid gebruikt. Vermijd contact met de ogen en houd buiten bereik van kinderen. Vraag bij zwangerschap of een gevoelige huid eerst advies.'};
details.aleppozeep={...details.aleppozeep,model:'aleppo zeep 20% laurier',desc:'Traditionele natuurlijke Aleppozeep, voor dagelijks gebruik door het hele gezin. Geschikt voor handen, gezicht, lichaam en haar. Met 20% laurierbesolie, traditioneel gebruikt bij de verzorging van de gevoelige huid.',sub:'Olijfolie staat bekend om de verzorgende eigenschappen. Laurierbesolie geeft de zeep zijn karakteristieke geur en is een traditioneel ingrediënt van Aleppozeep.',usage:'Maak de zeep nat, laat schuimen en spoel af. Laat de zeep na gebruik goed drogen.'};
details.haarmousse={...details.haarmousse,model:'Haarmousse met granaatappel en gojibessen',desc:'Haarmousse met biologische granaatappel en biologische gojibessen, voor ieder haartype. Het ECO-haarschuim geeft het haar glans, natuurlijke hold en volume. Gojibessenextract maakt het haar soepel en helpt pluis te verminderen. Geschikt voor ieder haartype en dagelijks gebruik.',sub:'Met biologische plantenextracten en gehydrolyseerd tarweproteïne voor meer textuur en elasticiteit.',usage:'Volg de gebruiksaanwijzing op de verpakking.'};
details.sonett={...details.sonett,model:'Sonett wasmiddel Color 1,5 liter',desc:'Je bonte kleding wil je schoon hebben, maar de kleuren moeten wel mooi blijven. Sonett wasmiddel Color is een plantaardig vloeibaar wasmiddel voor gekleurd textiel van katoen, linnen, hennep en gemengde weefsels, te gebruiken van 30 tot 60 °C.',sub:'De waskracht komt uit zeep van biologische raap- en zonnebloemolie, aangevuld met suikertensiden en kokosvetalcoholsulfaat.',usage:'Volg de dosering op de verpakking en stem deze af op de hoeveelheid was en de waterhardheid.'};
details.najel={...details.najel,model:'Najel vloeibare Aleppozeep 500 ml',desc:'Aleppozeep is een van de oudste zeepsoorten ter wereld: een eenvoudige combinatie van olijfolie en laurierolie. Najel giet die traditie in een vloeibare vorm, in een handige pompfles van 500 ml. Zo heb je de milde reiniging van Aleppozeep altijd binnen handbereik.',sub:'Gemaakt op basis van biologische olijfolie, aangevuld met 20% laurierolie. Plantaardige glycerine helpt de huid om vocht vast te houden.',usage:'Gebruik naar behoefte als vloeibare zeep en spoel af.'};
details.inciacreme={...details.inciacreme,model:'droge huid crème 60 ml',desc:'De INCIA Droge Huid Crème is een rijkere tegenhanger van de Droge Huid Gel. De crème is gemaakt voor de vochtarme en gevoelige huid, ook van baby’s, en voedt de huid met sheaboter en natuurlijke oliën.',sub:'Hypoallergeen en dermatologisch getest. Geschikt voor de droge en gevoelige huid. Gemaakt met 100% natuurlijke ingrediënten en dierproefvrij.',usage:'Breng een kleine hoeveelheid aan op de huid volgens de aanwijzingen op de verpakking.'};
details.theelicht={...details.theelicht,brand:'Dipam',desc:'Eenvoudige glazen houder waar een standaard theelichtje precies in past. Het heldere glas laat het licht van het vlammetje mooi doorschijnen en zorgt dat je theelichtje stabiel staat.',sub:'Helder glas, diameter 5 cm. Geschikt voor standaard theelichtjes, met of zonder cupje. Herbruikbaar en makkelijk schoon te maken.',usage:'Plaats op een stabiele, hittebestendige ondergrond.'};

function slug(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}
function productHref(name){const found=homeProducts.find(x=>x[0]===name);return found?'?product='+found[2]:'?product='+slug(name)}
function escapeHTML(value){return String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));}
function card(p){
 const href=productHref(p.name),name=escapeHTML(p.name),price=escapeHTML(p.price),old=escapeHTML(p.old||'');
 const image=p.img?'<img loading="lazy" src="'+escapeHTML(p.img)+'" alt="'+name+'" onerror=\'this.outerHTML="<div class=&quot;placeholder&quot;>VIN D’OC<br>PUUR NATUUR</div>"\'>':'<div class="placeholder">VIN D’OC<br>PUUR NATUUR</div>';
 return '<article class="product"><a href="'+href+'"><div class="product-img">'+image+'</div><h3>'+name+'</h3></a><div class="price">'+(old?'<s>'+old+'</s> &nbsp;':'')+price+'</div>'+(p.stock===false?'<span class="buy">NIET OP VOORRAAD</span>':'<a class="buy" href="'+href+'">BEKIJK PRODUCT</a>')+'</article>';
}
function showCategory(key){const c=categoryData[key]||{title:key, intro:'Bekijk ons assortiment.',subs:[]};let list=catalog.filter(p=>p.cat===key);
const subcategoryMatch={
'shampoo-bars':p=>/shampoo bar|shampoobar|shampoo-bar|rhassoul/i.test(p.name),
'conditioner-bars':p=>/conditioner bar/i.test(p.name),
'vloeibare-shampoo':p=>/shampoo/i.test(p.name)&&!/bar/i.test(p.name),
'vloeibare-conditioner':p=>/conditioner/i.test(p.name)&&!/bar/i.test(p.name),
'styling-producten':p=>/mousse|styling|leave-in/i.test(p.name),
'haarverzorging-verzorging':p=>/olie|rhassoul|verzorging/i.test(p.name),
'lichaam':p=>/body|deodorant|aluin|olie|epsomzout|zeezout/i.test(p.name),
'deodorant':p=>/deodorant|aluin/i.test(p.name),
'gezicht':p=>/face|gezicht|rosehip|rozen|lippenbalsem/i.test(p.name),
'handen-en-voeten':p=>/hand|voet|zeep/i.test(p.name),
'mond':p=>/tand|mond|lippenbalsem/i.test(p.name),
'baby-en-kinderen':p=>/baby|kind|kids|meloen/i.test(p.name),
'zeep':p=>/zeep|soap|aleppo/i.test(p.name)
};
if(subcategoryMatch[key])list=catalog.filter(subcategoryMatch[key]);
if(!list.length && key==='nieuw')list=catalog.filter(p=>p.cat==='nieuw');
if(!list.length && key==='sale')list=catalog.filter(p=>p.cat==='sale');const pageSize=24;const page=Math.max(1,Number(params.get('page'))||1);const pageCount=Math.max(1,Math.ceil(list.length/pageSize));const pageItems=list.slice((page-1)*pageSize,page*pageSize);routeView.innerHTML='<div class="crumb"><a href="./">Home</a> &gt; '+c.title+'</div><h1>'+c.title+'</h1><p class="route-intro">'+c.intro+'</p>'+(c.subs.length?'<div class="feature-grid">'+c.subs.map(s=>'<a class="feature" href="?category='+slug(s)+'"><h3>'+s+'</h3><span>Bekijk →</span></a>').join('')+'</div>':'')+(key==='persoonlijke-verzorging'?'<section class="category-editorial"><h2>Natuurlijke persoonlijke verzorging — van hoofd tot teen</h2><p>Persoonlijke verzorging is iets wat je elke dag doet, vaak op de automatische piloot. Tandenpoetsen, douchen, huid insmeren, scheren — het zijn kleine routines die samen bepalen waarmee je lichaam dagelijks in contact komt. En dat is precies de reden waarom de keuze voor de juiste producten er toe doet.</p><p>Bij Vin d\'Oc Puur Natuur is dat de basis van ons assortiment: producten die goed werken, gemaakt zijn van eerlijke ingrediënten en geen onnodige rommel bevatten. Van gezichtsverzorging en lichaamsverzorging tot mondverzorging, handen en voeten, scheren, scrubben en zonbescherming.</p><h3>Wat maakt onze producten anders?</h3><p>De merken die we voeren — zoals Aphrodite, Eco Cosmetics, HappySoaps, FairSquared, Aromaesti, Fushi, Twinkel Naturals, Ben &amp; Anna, Smyle en The Humble Co. — delen de overtuiging dat verzorgingsproducten goed moeten werken en bewust gemaakt moeten zijn. Veel producten hebben minder plastic, navulbare verpakkingen of biologisch afbreekbare ingrediënten.</p><h3>Een compleet aanbod voor elke routine</h3><p>Voor je gezicht vind je reinigingsbars, gezichtsoliën, dag- en nachtcrèmes en make-upreinigers. Voor je lichaam zijn er bodylotions, body butters, lichaamsoliën, bodybars en deodorants. Ook vind je producten voor mondverzorging, handen en voeten, scheren en zonbescherming.</p><h3>Ook voor baby’s en kinderen</h3><p>Een aparte subcategorie is gewijd aan baby’s en jonge kinderen, met producten voor de extra gevoelige huid: zachte shampoos, milde wasgels, bodylotions en zonbescherming.</p><h3>Minder verpakkingsafval</h3><p>Een rode draad door ons assortiment is de keuze voor vaste producten — shampoo bars, conditioner bars, bodybars, shaving bars en tandpastatabletten. Vaste producten bevatten geen water, waardoor de verpakking kleiner en lichter kan zijn.</p><h3>Veelgestelde vragen</h3><details><summary>Zijn natuurlijke producten geschikt voor een gevoelige huid?</summary><p>Lees altijd de ingrediëntenlijst. Ook plantaardige ingrediënten kunnen allergenen bevatten. Test bij twijfel eerst een kleine hoeveelheid.</p></details><details><summary>Zijn alle producten biologisch gecertificeerd?</summary><p>Nee, niet allemaal. Een deel is gecertificeerd biologisch; bij andere producten ligt de nadruk op natuurlijke ingrediënten. De productpagina geeft hierover meer informatie.</p></details><details><summary>Zijn vaste producten moeilijker in gebruik?</summary><p>Na een korte gewenningsperiode zijn shampoo bars, bodybars en shaving bars eenvoudig te gebruiken. Je hebt vaak minder product per wasbeurt nodig.</p></details><details><summary>Leveren jullie in heel Nederland?</summary><p>Ja, we verzenden door heel Nederland. Afhalen in Sint Philipsland of Tholen is ook mogelijk. Bekijk de verzendpagina voor de actuele voorwaarden.</p></details></section>':'')+'<div class="category-layout"><aside class="filters"><h3>Filter</h3>'+[['Haartype','Gevoelig','Roos','Gekleurd haar','Alle haartypes'],['Vorm','Bar','Vloeibaar'],['Toepassing verzorging','Gezicht','Lichaam','Mond','Handen en voeten','Scheren','Zonbescherming','Baby & kinderen','Bruisballen'],['Huidtype','Droog','Vet','Gevoelig','Alle huidtypen'],['Zeepsoort','Aleppo zeep','Ezelinnenmelkzeep','Savon de Marseille','Olijfzeep','Zeezoutzeep','Scrubzeep','Scheerzeep'],['Toepassing huishouden','Wassen','Afwassen','Schoonmaken'],['Type (eten & drinken)','Streekproducten'],['Kenmerken','Plasticvrij'],['Merk','6 sensi','AW Earth','Agnes en Cat','Amazinc','Anae','Aphrodite','Aromaesti','Attitude','Beauty Made Easy','Bell Argan','Ben&Anna','Benecos','Biobrush','Bon Sens','Cadeau','Calendula Care','Chinchilla','Croll & Denecke','Denttabs','Dutch Soap Company','Eco cosmetics','EcoSavers','El Melaki','Fair Squared','Funky Soap Shop','Fushi','Green Goose','HappySoaps','INCIA','Imse Vimse','Jean Carol','Kaerel','La Florentina','Lamazuna','Loofco','Macrovita Olive-elia','Maison du Laurier','Marcels Greensoap','Marius Fabre','Memo','Moulin des Senteurs','Mythos Aloe','Najel','Naturaequa','Nature Bar','Naïf care','Noox City Kids','Oceonics','Oecolife','Oliveway','Ooh de zeê','PHB Ethical beauty','Pure Naturals','Rebel Care','Saules Fabrika','Savon de Marseille','Skoon','Smyle','Speick','Tadé','The Eco Gang','The Humble Co.','Werfzeep','Zeep en geur boetiek','nuud','van Toen']].map(g=>'<div class="filter-group"><strong>'+g[0]+'</strong>'+g.slice(1).map(v=>'<label><input type="checkbox"> '+v+'</label>').join('')+'</div>').join('')+'<button onclick="document.querySelectorAll(\'.filters input\').forEach(x=>x.checked=false)" style="border:0;background:none;text-decoration:underline;font-size:12px;cursor:pointer">Reset</button></aside><div><div class="listing-top"><span>'+list.length+' producten</span><select id="sort"><option>Standaard</option><option>Nieuwste eerst</option><option>Oudste eerst</option><option>Naam A - Z</option><option>Naam Z - A</option><option>Prijs Laag &gt; Hoog</option><option>Prijs Hoog &lt; Laag</option><option>Hoogste beoordeling</option><option>Laagste beoordeling</option><option>Model A - Z</option></select></div><div class="route-products" id="routeProducts">'+pageItems.map(card).join('')+'</div>'+(pageCount>1?'<nav class="pagination" aria-label="Productpagina’s">'+Array.from({length:pageCount},(_,i)=>'<a '+(i+1===page?'aria-current="page"':'')+' href="?category='+key+'&page='+(i+1)+'">'+(i+1)+'</a>').join('')+'</nav>':'')+(list.length?'':'<p class="no-results">Er staan momenteel geen producten in deze categorie.</p>')+'</div></div>';routeView.classList.add('active');document.querySelectorAll('main>section,main>.banner,main>.trust').forEach(x=>x.style.display='none');document.getElementById('sort').addEventListener('change',e=>{let sorted=[...list];const v=e.target.value;if(v==='Naam A - Z')sorted.sort((a,b)=>a.name.localeCompare(b.name));else if(v==='Prijs Laag > Hoog')sorted.sort((a,b)=>parseFloat(a.price.replace('€','').replace(',','.'))-parseFloat(b.price.replace('€','').replace(',','.')));else if(v==='Prijs Hoog < Laag')sorted.sort((a,b)=>parseFloat(b.price.replace('€','').replace(',','.'))-parseFloat(a.price.replace('€','').replace(',','.')));routeView.querySelector('#routeProducts').innerHTML=sorted.slice((page-1)*pageSize,page*pageSize).map(card).join('')});
function applyCategoryFilters(){
 const groups=[...routeView.querySelectorAll('.filter-group')];
 let filtered=list.filter(product=>{
  const name=product.name.toLowerCase();
  return groups.every(group=>{
   const values=[...group.querySelectorAll('input:checked')].map(x=>x.parentElement.textContent.trim().toLowerCase());
   if(!values.length)return true;
   return values.some(value=>{
    if(value==='bar')return name.includes('bar')||name.includes('tablet');
    if(value==='vloeibaar')return name.includes('vloeibaar')||name.includes('liquid');
    if(value==='plasticvrij')return name.includes('plasticvrij')||name.includes('plastic-vrij')||name.includes('navul')||name.includes('bamboe')||name.includes('bar')||name.includes('tablet');
    if(value==='gezicht')return name.includes('face')||name.includes('gezicht')||name.includes('reiniger')||name.includes('lippen');
    if(value==='lichaam')return name.includes('body')||name.includes('deodorant')||name.includes('olie')||name.includes('zeep')||name.includes('douche');
    if(value==='mond')return name.includes('tand')||name.includes('mond');
    if(value==='handen en voeten')return name.includes('hand')||name.includes('voet');
    if(value==='scheren')return name.includes('shav')||name.includes('scheer');
    if(value==='zonbescherming')return name.includes('zon')||name.includes('spf')||name.includes('sun');
    if(value==='baby & kinderen')return name.includes('baby')||name.includes('kind')||name.includes('kids');
    if(value==='wassen')return name.includes('was')||name.includes('wasmiddel');
    if(value==='afwassen')return name.includes('afwas')||name.includes('vaat');
    if(value==='schoonmaken')return name.includes('schoon')||name.includes('reiniger');
    if(value==='streekproducten')return name.includes('zeeuw')||name.includes('streek');
    return name.includes(value);
   });
  });
 });
 const mode=routeView.querySelector('#sort').value;
 const priceOf=p=>Number((p.price||'').replace(/[^0-9,]/g,'').replace(',','.'))||0;
 if(mode==='Naam A - Z')filtered.sort((a,b)=>a.name.localeCompare(b.name,'nl'));
 if(mode==='Naam Z - A')filtered.sort((a,b)=>b.name.localeCompare(a.name,'nl'));
 if(mode==='Prijs Laag > Hoog')filtered.sort((a,b)=>priceOf(a)-priceOf(b));
 if(mode==='Prijs Hoog < Laag')filtered.sort((a,b)=>priceOf(b)-priceOf(a));
 const grid=routeView.querySelector('#routeProducts');
 grid.innerHTML=filtered.slice(0,pageSize).map(card).join('');
 routeView.querySelector('.listing-top span').textContent=filtered.length+' producten';
 let pager=routeView.querySelector('.pagination');
 if(!pager){pager=document.createElement('nav');pager.className='pagination';pager.setAttribute('aria-label','Productpagina’s');grid.after(pager);}
 const pages=Math.ceil(filtered.length/pageSize);
 pager.innerHTML=pages>1?Array.from({length:pages},(_,i)=>'<a href="?category='+key+'&page='+(i+1)+'">'+(i+1)+'</a>').join(''):'';
 pager.style.display=pages>1?'flex':'none';
 let empty=routeView.querySelector('.no-results');
 if(filtered.length===0&&!empty){empty=document.createElement('p');empty.className='no-results';empty.textContent='Geen producten gevonden met deze filters.';grid.after(empty);}
 if(empty)empty.style.display=filtered.length?'none':'block';
}
routeView.querySelectorAll('.filters input').forEach(input=>input.addEventListener('change',applyCategoryFilters));
routeView.querySelector('#sort').addEventListener('change',applyCategoryFilters);
}
Object.assign(details,{
'olive-elia-granaatappel-shampoo-bar-voor-dun-haar-80-gram':{
name:'Olive-elia Granaatappel Shampoo Bar voor Dun Haar – 80 gram',price:'€12,95',model:'BASE-PB5H',brand:'Macrovita Olive-elia',delivery:'1-2 werkdagen',points:'13',url:'https://vindocpuurnatuur.nl/olive-elia-shampoo-bar-dun-haar-granaatappel-80-gram',
desc:'Een vaste shampoo van 80 gram voor dun en futloos haar. De formule combineert granaatappelextract met reinigende ingrediënten en is bedoeld om het haar mild te wassen en meer volume en glans te geven.',
sub:'Een plasticarm alternatief voor shampoo uit een fles, met een compacte vaste vorm en een formule gericht op fijn haar.',
usage:'Maak het haar nat, wrijf de bar tussen natte handen of over het haar en masseer het schuim zachtjes in. Spoel daarna goed uit.'
},
'cadeaupakket-bath-time-savon-de-provence-of-marseille-met-loofah-hartje':{
name:'Cadeaupakket Bath time - Savon de Provence of Marseille met loofah hartje',price:'€15,95',model:'Bath time',brand:"Vin d'Oc Puur Natuur",delivery:'1-2 werkdagen',points:'16',url:'https://vindocpuurnatuur.nl/bath-time-cadeaupakket',
desc:'Een cadeaupakket met een fles vloeibare Savon de Provence van Naturado en een hartvormig sponsje van loofah. De zeep is verkrijgbaar in lavendel, verveine of orange.',
sub:'De vloeibare zeep wordt traditioneel in Frankrijk gemaakt en heeft een Cosmos Organic-keurmerk. Het sponsje is gemaakt van de loofahplant en vormt een natuurlijk alternatief voor een kunststof spons.',
usage:'Kies de gewenste geurvariant. Maak het loofahsponsje nat, gebruik een beetje zeep en spoel het sponsje na gebruik goed uit. Laat het aan de lucht drogen.'
},
'attitude-badkamer-en-wc-reiniger-anti-kalk':{
name:'Attitude - Badkamer en WC reiniger anti kalk',price:'€5,00',model:'800 ml',brand:'Attitude',delivery:'1-2 werkdagen',points:'5',url:'https://vindocpuurnatuur.nl/attitude-badkamer-en-wc-reiniger-anti-kalk',
desc:'Een badkamer- en toiletreiniger voor het verwijderen van kalk en dagelijks vuil. De formule is parfumvrij en hypoallergeen en is bedoeld voor douche- en toiletruimtes.',
sub:'Geschikt voor verschillende tegeloppervlakken. De productinformatie vermeldt onder meer een formule zonder chloor en fosfaten en zonder strepen op het oppervlak.',
usage:'Gebruik volgens de aanwijzingen op de verpakking. Test bij twijfel eerst op een onopvallende plek en meng schoonmaakmiddelen nooit met elkaar.'
},
'epsomzout-magnesiumsulfaat-1-kg':{
name:'Epsomzout Magnesiumsulfaat 1 kg',price:'€8,25',model:'1 kg bus',brand:'Anae',delivery:'1-2 werkdagen',points:'7',url:'https://vindocpuurnatuur.nl/epsomzout-magnesiumsulfaat-1-kg',
desc:'Epsomzout is magnesiumsulfaat, ook bekend als Engels zout of bitterzout. Het mineraal wordt onder meer gebruikt als badzout, voor een voetenbad, als scrub en voor toepassingen in huis en tuin.',
sub:'Een veelzijdig mineraalproduct in een bus van 1 kilogram.',
usage:'Uitsluitend voor uitwendig gebruik en voor huis en tuin. Niet innemen. Volg de aanwijzingen op de verpakking.'
},
'bodyfarm-ezelinnenmelk-zeep-110-gram':{
name:'Bodyfarm Ezelinnenmelk Zeep 110 gram',price:'€7,50',model:'BASE-9JMT',brand:'Bodyfarm',delivery:'1-2 werkdagen',points:'7',url:'https://vindocpuurnatuur.nl/bodyfarm-ezelinnenmelk-zeep-110-gram',
desc:'Een zeepblok van 110 gram met ezelinnenmelk, bedoeld voor de dagelijkse reiniging van de huid.',
sub:'Een verzorgende zeep in vaste vorm.',
usage:'Maak de zeep nat, laat schuimen op de handen of een washandje en spoel de huid na het wassen af.'
}
});
function showProduct(key){
 let p=details[key];
 if(!p){
  const found=catalog.find(x=>slug(x.name)===key);
  p=found?{name:found.name,price:found.price,brand:'',model:'',delivery:'1-2 werkdagen',points:'',desc:found.name+'.',sub:'Bekijk de productinformatie.',usage:'Volg de aanwijzingen op de verpakking.',url:'#',img:found.img}:null;
 }
 if(!p){showCategory('persoonlijke-verzorging');return;}
 const safe=(value)=>escapeHTML(value);
 const name=safe(p.name),brand=safe(p.brand),model=safe(p.model),price=safe(p.price),delivery=safe(p.delivery||'1-2 werkdagen'),points=safe(p.points||'');
 const photo=p.img?'<img src="'+safe(p.img)+'" alt="'+name+'" onerror="this.outerHTML=\'<div class=&quot;placeholder&quot;>VIN D’OC<br>PUUR NATUUR</div>\'">':'<div class="placeholder">VIN D’OC<br>PUUR NATUUR</div>';
 routeView.innerHTML='<div class="crumb"><a href="./">Home</a> &gt; <a href="?category=persoonlijke-verzorging">Webshop</a> &gt; '+name+'</div><div class="detail-layout"><div class="detail-photo">'+photo+'</div><div class="detail-info"><h1>'+name+'</h1><div class="detail-meta">'+(model?'Model: '+model+' &nbsp; | &nbsp; ':'')+(brand?'Merk: '+brand:'')+'</div><div class="detail-price">'+price+'</div><div class="detail-note">Puur natuur, puur eerlijk. Handgeselecteerd. Zonder gedoe.</div><div class="detail-buy"><input type="number" min="1" value="1" aria-label="Aantal"><button type="button" id="addCart">Bestel nu direct</button></div><div class="detail-benefits">✓ Levertijd: '+delivery+'<br>✓ Veilig betalen<br>✓ Elke bestelling met zorg ingepakt<br>✓ '+(points?'Aantal Puur Punten: '+points:'Spaar Puur Punten bij elke aankoop')+'<br>✓ Vragen? info@vindocpuurnatuur.nl</div></div></div><div class="detail-tabs"><h2>Omschrijving</h2><p>'+safe(p.desc)+'</p><h3>Waarom kiezen voor dit product?</h3><p>'+safe(p.sub)+'</p><h3>Gebruik</h3><p>'+safe(p.usage)+'</p><h3>Verzending</h3><p>Gratis verzending vanaf € 55. Levertijd: '+delivery+'.</p></div>';
 routeView.classList.add('active');
 document.querySelectorAll('main>section,main>.banner,main>.trust').forEach(x=>x.style.display='none');
}
Object.assign(categoryData,{
'bruisballen':{title:'Bruisballen',intro:'Ontdek onze selectie bruisballen binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'scheren-en-scrubben':{title:'Scheren en Scrubben',intro:'Ontdek onze selectie scheren en scrubben binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'zonbescherming':{title:'Zonbescherming',intro:'Ontdek onze selectie zonbescherming binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'olijfzeep':{title:'Olijfzeep',intro:'Ontdek onze selectie olijfzeep binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'aleppo-zeep':{title:'Aleppo zeep',intro:'Ontdek onze selectie aleppo zeep binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'ezelinnenmelkzeep':{title:'Ezelinnenmelkzeep',intro:'Ontdek onze selectie ezelinnenmelkzeep binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'savon-de-marseille':{title:'Savon de Marseille',intro:'Ontdek onze selectie savon de marseille binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'onderweg':{title:'Onderweg',intro:'Ontdek onze selectie onderweg binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'verzorgingsproducten':{title:'Verzorgingsproducten',intro:'Ontdek onze selectie verzorgingsproducten binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'voor-haar':{title:'Voor haar',intro:'Ontdek onze selectie voor haar binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'voor-hem':{title:'Voor hem',intro:'Ontdek onze selectie voor hem binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'brievenbuspakketjes':{title:'Brievenbuspakketjes',intro:'Ontdek onze selectie brievenbuspakketjes binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'uit-de-streek':{title:'Uit de streek',intro:'Ontdek onze selectie uit de streek binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'schoonmaken':{title:'Schoonmaken',intro:'Ontdek onze selectie schoonmaken binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'toilet':{title:'Toilet',intro:'Ontdek onze selectie toilet binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'tuin':{title:'Tuin',intro:'Ontdek onze selectie tuin binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'wassen-in-huis':{title:'Wassen in huis',intro:'Ontdek onze selectie wassen in huis binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'badkamer-accessoires':{title:'Badkamer accessoires',intro:'Ontdek onze selectie badkamer accessoires binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'etherische-olien':{title:'Etherische Oliën',intro:'Ontdek onze selectie etherische oliën binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'geur-in-huis':{title:'Geur in huis',intro:'Ontdek onze selectie geur in huis binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'kaarsen':{title:'Kaarsen',intro:'Ontdek onze selectie kaarsen binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'keuken':{title:'Keuken',intro:'Ontdek onze selectie keuken binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'afwassen':{title:'Afwassen',intro:'Ontdek onze selectie afwassen binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'huisdieren':{title:'Huisdieren',intro:'Ontdek onze selectie huisdieren binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'bewaren-en-meenemen':{title:'Bewaren en meenemen',intro:'Ontdek onze selectie bewaren en meenemen binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'cadeau':{title:'Cadeau',intro:'Ontdek onze selectie cadeau binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'flessen-en-bekers':{title:'Flessen en Bekers',intro:'Ontdek onze selectie flessen en bekers binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'olie-azijn-en-smaakmakers':{title:'Olie, azijn en smaakmakers',intro:'Ontdek onze selectie olie, azijn en smaakmakers binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'streekproducten':{title:'Streekproducten',intro:'Ontdek onze selectie streekproducten binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'thee':{title:'Thee',intro:'Ontdek onze selectie thee binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'zoethoudertjes':{title:'Zoethoudertjes',intro:'Ontdek onze selectie zoethoudertjes binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'geur':{title:'Geur',intro:'Ontdek onze selectie geur binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'huid':{title:'Huid',intro:'Ontdek onze selectie huid binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'insectenbestrijding':{title:'Insectenbestrijding',intro:'Ontdek onze selectie insectenbestrijding binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'keelpijn-verkoudheid':{title:'Keelpijn/verkoudheid',intro:'Ontdek onze selectie keelpijn/verkoudheid binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'remedies-van-toen':{title:'Remedies van toen',intro:'Ontdek onze selectie remedies van toen binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'spieren':{title:'Spieren',intro:'Ontdek onze selectie spieren binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'zon':{title:'Zon',intro:'Ontdek onze selectie zon binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'blog':{title:'Blog',intro:'Ontdek onze selectie blog binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'informatie':{title:'Informatie',intro:'Ontdek onze selectie informatie binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'merken':{title:'Merken',intro:'Ontdek onze selectie merken binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'cadeaubon':{title:'Cadeaubon',intro:'Ontdek onze selectie cadeaubon binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'aanbiedingen':{title:'Aanbiedingen',intro:'Ontdek onze selectie aanbiedingen binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'fairs-en-markten':{title:'Fairs en markten',intro:'Ontdek onze selectie fairs en markten binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'natuurlijke-verzorging-voor-beginners':{title:'Natuurlijke verzorging voor beginners',intro:'Ontdek onze selectie natuurlijke verzorging voor beginners binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'puur-punten':{title:'Puur Punten',intro:'Ontdek onze selectie puur punten binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'retourneren':{title:'Retourneren',intro:'Ontdek onze selectie retourneren binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]},
'sitemap':{title:'Sitemap',intro:'Ontdek onze selectie sitemap binnen het assortiment van Vin d’OC Puur Natuur.',subs:[]}
});

catalog.push(
{name:'Aphrodite - Handcrème Avocado Kamille (voor de Gevoelige Huid)',price:'€7,95',cat:'persoonlijke-verzorging',stock:false},
{name:'Aphrodite - Handcrème Granaatappel & Argan (droge/rijpe huid)',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'Aphrodite - Handcrème Mango en Papaya (elk huidtype)',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'Aphrodite - Olijfoliezeep met Kamille & Calendula (ook voor baby’s en kinderen)',price:'€2,95',cat:'natuurlijke-zeep'},
{name:'Aphrodite - Pure Olijfolie Scrubzeep Shea Butter en Havermout',price:'€2,50',cat:'natuurlijke-zeep'},
{name:'Aphrodite - Pure Olijfoliezeep Aloë Vera',price:'€2,95',cat:'natuurlijke-zeep'},
{name:'Aphrodite - Voetcrème voor de Droge en Ruwe Huid',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'Aphrodite - Voetdeodorant Salie Lavendel',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'Aphrodite Bodylotion Argan & Granaatappel (droge/rijpe huid)',price:'€11,95',cat:'persoonlijke-verzorging'},
{name:'Aphrodite Ezelinnenmelk Bodylotion (voor gevoelige huid)',price:'€14,95',cat:'persoonlijke-verzorging'},
{name:'Aromaesti - Handgemaakte Body Butter Ezelinnenmelk',price:'€15,95',cat:'persoonlijke-verzorging'},
{name:'Aromaesti - Handgemaakte Bodyscrub Ezelinnenmelk',price:'€15,95',cat:'persoonlijke-verzorging'},
{name:'Aromaesti - handgemaakte douchegel met ezelinnenmelk',price:'€8,95',cat:'persoonlijke-verzorging'},
{name:'Aromaesti handgemaakte Body Yoghurt Ezelinnenmelk',price:'€15,95',cat:'persoonlijke-verzorging'},
{name:'Attitude - 2 in 1 Shampoo Bodywash Baby Pear Nectar',price:'€10,25',cat:'persoonlijke-verzorging'},
{name:'Attitude - 2 in 1 Shampoo en Body Wash - Geurvrij',price:'€10,95',cat:'persoonlijke-verzorging'},
{name:'Attitude - Anti-klit spray voor kids',price:'€10,40',cat:'persoonlijke-verzorging'},
{name:'Attitude - Baby Badschuim Pear Nectar',price:'€10,99',cat:'persoonlijke-verzorging'},
{name:'Attitude - Baby body Lotion pear nectar',price:'€10,99',cat:'persoonlijke-verzorging'},
{name:'Attitude - Handzeep Vanille en Peer',price:'€5,99',cat:'persoonlijke-verzorging'},
{name:'Attitude - Handzeep Watermeloen Kokos',price:'€5,99',cat:'persoonlijke-verzorging'},
{name:'Attitude - Natuurlijke Handzeep Super Leaves Orange Leaves',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'Baard borstel',price:'€6,95',cat:'persoonlijke-verzorging'},
{name:'Beauty made Easy - Tinted Lip Balm - PEONY',price:'€5,00',cat:'persoonlijke-verzorging'},
{name:'Beauty made Easy - Tinted Lip Balm - ROSE',price:'€5,00',cat:'persoonlijke-verzorging'},
{name:'Beauty Made Easy Lipbalm Cube Aardbei',price:'€5,00',cat:'persoonlijke-verzorging'},
{name:'Ben & Anna - Deodorant - Green Fusion 40 gram',price:'€6,80',cat:'persoonlijke-verzorging'},
{name:'BEN & ANNA cherry blossom sensitive Deodorant',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'Ben & Anna Deostick Coco Mania',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'Ben & Anna Highland Breeze Sensitive Deodorant',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'BEN & ANNA Persian Lime Deodorant',price:'€7,50',cat:'persoonlijke-verzorging'},
{name:'Ben & Anna Pink Grapefruit Deodorant',price:'€7,50',cat:'persoonlijke-verzorging'},
{name:'Benecos - Lipbalm Raspberry vegan',price:'€3,00',cat:'persoonlijke-verzorging'},
{name:'Benecos - Miniset Foam up your life douche gel',price:'€9,00',cat:'persoonlijke-verzorging'},
{name:'Benecos - Nagelakremover vegan',price:'€6,50',cat:'persoonlijke-verzorging'},
{name:'Biobrush - Tandenborstel Charcoal (Biologisch afbreekbaar)',price:'€4,00',cat:'persoonlijke-verzorging'},
{name:'Blok Marseillezeep olijf',price:'€6,65',cat:'natuurlijke-zeep'},
{name:'Bruisbal Aloë Vera - Aloasis',price:'€5,50',cat:'persoonlijke-verzorging'},
{name:'Bruisbal Cleopatra’s Secret',price:'€5,50',cat:'persoonlijke-verzorging'},
{name:'Calendula Care - Body Balsem Bergamot en Marjolein',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'Calendula Care - Body Balsem Calendula en Sinaasappel',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'Camelina olie - organisch & koudgeperst 100 ml',price:'€4,50',cat:'persoonlijke-verzorging'},
{name:'Chinchilla - Make-up verwijderingspads van sponsdoek',price:'€13,50',cat:'persoonlijke-verzorging'},
{name:'Cuddle Chamomille en Calendula Zeep',price:'€7,95',cat:'natuurlijke-zeep'},
{name:'DentTabs - Tandpasta Tabletten Met Fluor (Mint) - Denttabs',price:'€5,99',cat:'persoonlijke-verzorging'},
{name:'Douche- en Badspons',price:'€3,75',cat:'persoonlijke-verzorging',stock:false},
{name:'Dutch soap - Amandel Body Butter',price:'€15,95',cat:'persoonlijke-verzorging'},
{name:'Dutch Soap - Coconut Body Butter',price:'€15,95',cat:'persoonlijke-verzorging',stock:false},
{name:'Anae Rhassoul Klei Poeder - 500g',price:'€6,90',cat:'haarverzorging'},
{name:'Aphrodite - Bodylotion Aloë Vera (voor droge vochtarme huid)',price:'€11,95',cat:'persoonlijke-verzorging'},
{name:'Aphrodite - Bodylotion met avocado en kamille (gevoelige huid)',price:'€11,95',cat:'persoonlijke-verzorging'}
);


function showInfo(key){
 const pages={
 'over-ons':{title:'Over ons',body:'<h2>Natuurlijke verzorgingsproducten en duurzame huishoudartikelen</h2><p>Vin d’Oc Puur Natuur is ontstaan uit een simpele overtuiging: wat je op je huid en in je huis gebruikt, mag zowel effectief als eerlijk zijn. Daarom selecteren we zelf elk merk en elk product dat we verkopen — van Franse olijfzeep en Aleppozeep tot natuurlijke shampoo bars, bodylotion bars en plasticvrije alternatieven voor in huis. Geen greenwashing, geen onnodige toevoegingen, wél producten waar we zelf ook al jarenlang plezier van hebben.</p><p>Onze producten komen vaak van kleine, ambachtelijke merken uit onder andere Frankrijk en Duitsland, en worden met liefde en zo min mogelijk verpakking naar je toe gestuurd. Vanuit Sint Philipsland en Tholen bedienen we klanten door heel Nederland en zijn we regelmatig te vinden op lokale markten en fairs in Zeeland.</p>'},
 'verzending':{title:'Verzending',body:'<h2>Snelle levering van jouw natuurlijke producten</h2><p>Zodra je jouw bestelling hebt geplaatst, doen wij ons best om deze zo snel mogelijk bij je te bezorgen. Veel producten zijn op voorraad en worden binnen 1–2 werkdagen geleverd. Andere producten worden rechtstreeks door onze leverancier verzonden en kunnen een langere levertijd hebben. Bij ieder product staat een indicatie vermeld, mits het product bij de leverancier op voorraad is.</p><p>We verzenden in gerecycled verpakkingsmateriaal om onze ecologische voetafdruk zo klein mogelijk te houden.</p><h3>Verzendkosten</h3><p>Voor verzending binnen Nederland rekenen we € 6,95. Bij bestellingen boven € 55 verzenden we gratis. De levering verloopt via DHL.</p><h3>Verzendbevestiging</h3><p>Zodra je pakket is overhandigd aan de pakketdienst, ontvang je een e-mail met een Track &amp; Trace-code.</p>'},
 'afhalen':{title:'Afhalen',body:'<h2>Afhalen in Zeeland</h2><p>Afhalen is mogelijk in Sint Philipsland of Tholen. Neem vooraf contact op via info@vindocpuurnatuur.nl of +31 6 23825610 om af te stemmen waar en wanneer je bestelling kan worden opgehaald.</p>'},
 'contact':{title:'Neem contact met ons op',body:'<h2>We helpen je graag</h2><p>Heb je een vraag over een product, je bestelling of wil je persoonlijk advies? Neem gerust contact met ons op.</p><p><strong>Telefoon</strong><br><a href="tel:+31623825610">+31 6 23825610</a></p><p><strong>E-mail</strong><br><a href="mailto:info@vindocpuurnatuur.nl">info@vindocpuurnatuur.nl</a></p><p><strong>Adres</strong><br>Zijpestraat 18<br>4675 CV Sint Philipsland</p><p><a class="text-link" href="https://wa.me/31623825610">Contact via WhatsApp</a></p>'},
 'retourneren':{title:'Retourneren',body:'<h2>14 dagen retour</h2><p>Je hebt 14 dagen retourrecht. Wil je iets retourneren of heb je een vraag over een bestelling? Neem dan eerst contact op via info@vindocpuurnatuur.nl. We helpen je verder met de retourprocedure en de toepasselijke voorwaarden.</p>'},
 'merken':{title:'Onze merken',body:'<h2>Met zorg geselecteerd</h2><p>We selecteren merken op ingrediënten, werking, herkomst en aandacht voor mens, dier en natuur.</p><div class="brand-strip"><span>HappySoaps</span><span>Eco Cosmetics</span><span>Maison du Laurier</span><span>La Droguerie Ecologique</span><span>Najel</span><span>Sonett</span><span>Werfzeep</span><span>Fushi</span><span>Aphrodite</span><span>Attitude</span><span>Ben &amp; Anna</span><span>Macrovita Olive-Elia</span></div>'},
 'puur-punten':{title:'Puur Punten',body:'<h2>Spaar bij je bestelling</h2><p>Bij veel producten ontvang je Puur Punten. Het aantal punten staat vermeld op de productpagina. Zo spaar je bij je aankopen voor extra voordeel en gratis producten.</p>'},
 'fairs-en-markten':{title:'Fairs en markten',body:'<h2>Ontmoet ons in Zeeland</h2><p>Vin d’Oc Puur Natuur is regelmatig te vinden op lokale markten en fairs in Zeeland. Houd onze informatiekanalen in de gaten voor aankomende momenten.</p>'},
 'algemene-voorwaarden':{title:'Algemene voorwaarden',body:'<h2>Bestellen en overeenkomsten</h2><p>De algemene voorwaarden zijn van toepassing op aanbiedingen, bestellingen en overeenkomsten op afstand. Controleer vóór het plaatsen van een bestelling de productomschrijving, prijs, verzendkosten en leveringsinformatie.</p><h3>Identiteit van de ondernemer</h3><p>Vin d\'Oc Puur Natuur<br>Zijpestraat 18, 4675 CV Sint Philipsland<br>KvK-nummer 57891818<br>info@vindocpuurnatuur.nl · +31 6 23825610</p><h3>Onderwerpen in de voorwaarden</h3><p>De originele voorwaarden behandelen onder meer het aanbod, de overeenkomst, bedenktijd en herroeping, prijzen, garantie, levering, betaling, klachten en geschillen. Raadpleeg de volledige voorwaarden van de oorspronkelijke webshop voor de complete juridische tekst.</p>'},
 'privacy-verklaring':{title:'Privacy verklaring',body:'<h2>Bescherming van persoonsgegevens</h2><p>Vin d\'Oc Puur Natuur verwerkt persoonsgegevens voor websitebezoek, bestellingen, klantaccounts, nieuwsbrieven en klantenservice. Voorbeelden zijn contactgegevens, bezorg- en factuurgegevens, bestelgeschiedenis en accountgegevens.</p><h3>Waarom worden gegevens verwerkt?</h3><p>Gegevens worden gebruikt om bestellingen uit te voeren, accounts te beheren, te voldoen aan wettelijke bewaarplichten, nieuwsbrieven te versturen na aanmelding, de website te analyseren en vragen af te handelen.</p><h3>Delen en bewaren</h3><p>De privacyverklaring beschrijft onder andere webshopbeheer, betaaldiensten, bezorgdiensten, e-mailmarketing en analytics als categorieën van dienstverleners. Bewaartermijnen verschillen per soort gegevens.</p><h3>Jouw rechten</h3><p>Je kunt verzoeken om inzage, correctie, verwijdering, beperking, dataportabiliteit of bezwaar. Neem hiervoor contact op via info@vindocpuurnatuur.nl.</p><p>Dit is een beknopte samenvatting; raadpleeg de volledige privacyverklaring van de oorspronkelijke webshop voor alle details.</p>'},
 'cookieverklaring':{title:'Cookieverklaring',body:'<h2>Cookies op de website</h2><p>De oorspronkelijke privacyinformatie onderscheidt functionele cookies die nodig zijn voor de werking van de webshop, analytische cookies voor geanonimiseerde statistieken en marketingcookies. Daarin staat dat er geen marketing- of advertentietrackingcookies worden geplaatst.</p><p>Via de cookiebanner kun je je voorkeuren instellen. Deze zelfstandige nabouw heeft geen koppeling met de oorspronkelijke cookie-instellingen.</p>'},
 'cadeaubon':{title:'Cadeaubon',body:'<h2>Geef een bewust cadeau</h2><p>Een cadeaubon van Vin d’Oc Puur Natuur is een cadeau waarmee de ontvanger zelf iets uit het assortiment kan kiezen. De oorspronkelijke cadeaubonverwerking is niet gekoppeld aan deze nabouw.</p>'},
 'inloggen':{title:'Inloggen',body:'<h2>Mijn account</h2><p>Inloggen, bestelhistorie, verlanglijst en nieuwsbriefbeheer zijn accountfuncties van de oorspronkelijke webshop. De accountomgeving is niet verbonden met deze zelfstandige nabouw.</p>'},
 'bestelhistorie':{title:'Bestelhistorie',body:'<h2>Bestelhistorie</h2><p>Je bestellingen zijn alleen zichtbaar via een account in de oorspronkelijke webshop. Deze nabouw heeft geen toegang tot klantaccounts of bestelgegevens.</p>'},
 'verlanglijst':{title:'Verlanglijst',body:'<h2>Verlanglijst</h2><p>De oorspronkelijke verlanglijstfunctie vereist een klantaccount en is niet gekoppeld aan deze zelfstandige nabouw.</p>'},
 'nieuwsbrief':{title:'Nieuwsbrief',body:'<h2>Nieuwsbrief</h2><p>De nieuwsbriefinschrijving van de oorspronkelijke webshop is niet gekoppeld aan deze nabouw. Neem contact op via info@vindocpuurnatuur.nl voor informatie.</p>'},
 'veelgestelde-vragen':{title:'Veelgestelde vragen',body:'<h2>Verzending en bestellen</h2><details><summary>Wat zijn de verzendkosten?</summary><p>Voor verzending binnen Nederland rekenen we € 6,95. Bestellingen boven € 55 worden gratis verzonden.</p></details><details><summary>Hoe snel wordt mijn bestelling geleverd?</summary><p>Veel producten worden binnen 1–2 werkdagen geleverd. Bij producten van leveranciers kan de levertijd langer zijn.</p></details><details><summary>Kan ik mijn bestelling afhalen?</summary><p>Afhalen is mogelijk in Sint Philipsland of Tholen. Neem vooraf contact op om dit af te stemmen.</p></details><details><summary>Hoe neem ik contact op?</summary><p>Mail naar info@vindocpuurnatuur.nl of bel +31 6 23825610.</p></details>'}
 };
 const p=pages[key]||{title:key,body:'<p>Deze informatiepagina wordt nog verder aangevuld.</p>'};
 routeView.innerHTML='<div class="crumb"><a href="./">Home</a> &gt; '+p.title+'</div><article class="info-page"><h1>'+p.title+'</h1>'+p.body+'</article>';
 routeView.classList.add('active');
 document.querySelectorAll('main>section,main>.banner,main>.trust').forEach(x=>x.style.display='none');
}


catalog.push(
{name:'Dutch soap - vloeibare Noord Zee Zeewier zeep',price:'€12,00',cat:'natuurlijke-zeep'},
{name:'Dutch Soap Company Salty Sealand Samphire Zeep',price:'€7,95',cat:'natuurlijke-zeep'},
{name:'Dutch Soap – Gastenzeepje in knop Blik (duindoorn)',price:'€3,95',cat:'natuurlijke-zeep'},
{name:'Eco Cosmetics - Baby en kids shampoo-douchegel',price:'€10,50',cat:'persoonlijke-verzorging'},
{name:'Eco cosmetics - Baby en Kids Zonnecrème SPF 50',price:'€23,95',cat:'persoonlijke-verzorging'},
{name:'Eco Cosmetics - Deo roller granaatappel, gojibes',price:'€5,95',cat:'persoonlijke-verzorging'},
{name:'Eco cosmetics - Naturals dagcrème voor elk huidtype',price:'€10,25',cat:'persoonlijke-verzorging'},
{name:'Eco cosmetics - Naturals intensieve gezichtscreme',price:'€12,90',cat:'persoonlijke-verzorging'},
{name:'Eco Cosmetics - Verzorgende Bodylotion met Olijfblad & Granaatappel',price:'€9,25',cat:'persoonlijke-verzorging'},
{name:'Eco cosmetics - zonnelotion/crème SPF20, zonder parfum en alcohol, 100ml',price:'€18,95',cat:'persoonlijke-verzorging'},
{name:'Eco Cosmetics handcrème met Echinacea & Druivenpitolie',price:'€5,95',cat:'persoonlijke-verzorging'},
{name:'Elderflower (vlierbloesem) & lavendel zomerzeep',price:'€8,45',cat:'natuurlijke-zeep'},
{name:'Ezelinnenmelkzeep Aloe vera',price:'€5,50',cat:'natuurlijke-zeep'},
{name:'Ezelinnenmelkzeep Arganolie',price:'€6,50',cat:'natuurlijke-zeep'},
{name:'Fair Squared - Apricot Make-up remover 100 ml',price:'€14,95',cat:'persoonlijke-verzorging'},
{name:'Fair squared - Arganolie 100 ML',price:'€14,70',cat:'persoonlijke-verzorging'},
{name:'Fair Squared - Baard zeep koffie',price:'€8,95',cat:'natuurlijke-zeep'},
{name:'Fair Squared - Handcrème Olijf',price:'€6,95',cat:'persoonlijke-verzorging'},
{name:'Fair Squared Argan Facial Mask voor droge huid',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'FairSquared - Apricot scheerolie - 30 ML',price:'€17,95',cat:'persoonlijke-verzorging'},
{name:'FairSquared - Argan aftershave Balm',price:'€11,95',cat:'persoonlijke-verzorging'},
{name:'Faith in Nature Drakenfruit Handzeep',price:'€5,25',cat:'persoonlijke-verzorging'},
{name:'Franse olijfzeep ezelinnenmelk - 250 gram',price:'€4,95',cat:'natuurlijke-zeep'},
{name:'Franse olijfzeep kamperfoelie - 250 gr',price:'€4,95',cat:'natuurlijke-zeep'},
{name:'Franse olijfzeep lavendel - 250 gr',price:'€4,95',cat:'natuurlijke-zeep',stock:false},
{name:'Franse olijfzeep lelietje-van-dalen - 250gr',price:'€4,95',cat:'natuurlijke-zeep'},
{name:'Franse olijfzeep Linde - 250 gr',price:'€4,95',cat:'natuurlijke-zeep'},
{name:'Franse olijfzeep met monoi olie - 250 gr',price:'€4,95',cat:'natuurlijke-zeep'},
{name:'Franse olijfzeep met olijfolie - 250 gr',price:'€4,95',cat:'natuurlijke-zeep'},
{name:'Franse olijfzeep rozenzeep - 250 gr',price:'€4,95',cat:'natuurlijke-zeep',stock:false},
{name:'Franse Olijfzeep Verbena - 250 gr',price:'€4,95',cat:'natuurlijke-zeep'},
{name:'Franse olijfzeep voor mannen - 250 gr',price:'€4,95',cat:'natuurlijke-zeep'},
{name:'Franse olijfzeep zachte amandelolie - 250 gr',price:'€4,95',cat:'natuurlijke-zeep'},
{name:'Fruttalabbra framboos Lippenbalsem met kleur',price:'€7,00',cat:'persoonlijke-verzorging'},
{name:'Fruttalabbra rose, Lippenbalsem met kleur',price:'€7,00',cat:'persoonlijke-verzorging'},
{name:'Fushi Biologische Calendulaolie 100 ml',price:'€22,00',cat:'persoonlijke-verzorging'},
{name:'Fushi biologische Castorolie',price:'€8,00',cat:'persoonlijke-verzorging'},
{name:'Fushi Zoete amandelolie BIO',price:'€15,00',cat:'persoonlijke-verzorging',stock:false},
{name:'Gastenzeepje met olijfolie',price:'€1,00',cat:'natuurlijke-zeep'},
{name:'Gezichtsreiniging lotion - green tea - 500 ml',price:'€29,95',cat:'persoonlijke-verzorging'},
{name:'Gezichtsscrub - abrikoos - 50 ml',price:'€6,69',cat:'persoonlijke-verzorging'},
{name:'Green Goose - Bamboe Tandenborstels 4 Stuks Medium',price:'€6,25',cat:'persoonlijke-verzorging'},
{name:'Hand Cream Daily Care',price:'€4,95',cat:'persoonlijke-verzorging'},
{name:'Hand Cream Intensive Care',price:'€4,95',cat:'persoonlijke-verzorging'},
{name:'Handcrème voor intensieve hydratatie 75ml',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - 3-in-1 Travel Wash Bar - Beach Breeze',price:'€6,99',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Arganolie en Rozemarijn body wash bar',price:'€6,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Baby Shampoo en Body Wash Bar (Aloë Vera)',price:'€8,95',cat:'persoonlijke-verzorging'}
);


catalog.push(
{name:'HappySoaps - Baby Shampoo en Body Wash Bar (Little sunshine)',price:'€8,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Body Lotion Bar - Aloë You Vera Much',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Body Lotion Bar - Exotic Ylang Ylang',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Body Lotion Bar - Fresh Bergamot',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Body Lotion Bar - Secret Sandalwood',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Body Lotion Bar- Fruitfull Passion',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Body oil bar - Aloë You Vera Much - baby en kids',price:'€9,99',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Body oil bar - Little sunshine - baby en kids',price:'€9,99',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Body Oil Bar – Exotic Ylang Ylang',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Body Oil Bar – Wonderful Fig',price:'€6,99',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Body Wash Bar - Aloë You Vera Much',price:'€6,99',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Body Wash Bar - Cinnamon Roll',price:'€6,99',cat:'persoonlijke-verzorging',stock:false},
{name:'HappySoaps - Body Wash Bar - Cozy Vanilla',price:'€6,99',cat:'persoonlijke-verzorging',stock:false},
{name:'HappySoaps - Body Wash Bar - In Need of Vitamin Sea',price:'€6,99',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Gezichtsreiniger Bar Lavendel',price:'€8,99',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Gezichtsreiniger Bar – Charming Charcoal',price:'€8,99',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Hand en Voetcrème Bar Aloë You Vera Much',price:'€7,99',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Hand en Voetcrème Bar Fruitful Passion',price:'€7,99',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Hand en Voetcrème Bar Soft Argan',price:'€7,99',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Konjac 100% natuurlijke Spons – (Alle huidtypen)',price:'€7,50',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Konjac 100% natuurlijke Spons – (Gevoelige huid)',price:'€7,50',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Konjac 100% natuurlijke Spons – (Vette huid)',price:'€7,50',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Kruidnagel en Salie body bar',price:'€6,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - La Vie en Rose Body Wash Bar',price:'€6,99',cat:'persoonlijke-verzorging'}
);


catalog.push(
{name:'HappySoaps - Shaving bar Apple Cinnamon Spice (Limited Edition)',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Shaving Bar Powerful Ginger',price:'€8,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps - Tea Tree en Pepermunt body bar',price:'€6,95',cat:'persoonlijke-verzorging',stock:false},
{name:'HappySoaps natuurlijke Deodorant – Sinaasappel',price:'€8,95',cat:'persoonlijke-verzorging'},
{name:'HappySoaps Wierook en Bergamot body bar',price:'€6,95',cat:'persoonlijke-verzorging'},
{name:'Incia natuurlijke deodorant: zacht en effectief voor gevoelige huid',price:'€8,99',cat:'persoonlijke-verzorging'},
{name:'INCIA preventieve en natuurlijke luieruitslag gel',price:'€14,95',cat:'persoonlijke-verzorging',stock:false},
{name:'INCIA Schuimende Gezichtsreiniger',price:'€16,95',cat:'persoonlijke-verzorging'},
{name:'Kaerel 100 % natuurlijke scheercrème',price:'€11,00',cat:'persoonlijke-verzorging'},
{name:'Kaerel deodorant',price:'€9,99',cat:'persoonlijke-verzorging'},
{name:'Kaerel Shampoo en Douchegel',price:'€9,00',cat:'persoonlijke-verzorging'},
{name:'Koffie en sinaasappel lichaams- en gezichtsscrub',price:'€12,00',cat:'persoonlijke-verzorging'},
{name:'Kokosnoot en Limoen body bar',price:'€6,95',cat:'persoonlijke-verzorging',stock:false},
{name:'La Florentina granaatappel-rode druif olijfzeep',price:'€4,25',cat:'natuurlijke-zeep'},
{name:'La Florentina, sinaasappel-wilde venkel olijfzeep',price:'€4,25',cat:'natuurlijke-zeep'},
{name:'Lamazuna - Tandenborstel Navulling Medium - 3st',price:'€7,90',cat:'persoonlijke-verzorging'},
{name:'Lamazuna - Tandenborstel Rood Soft verwisselbare kop',price:'€5,90',cat:'persoonlijke-verzorging'},
{name:'Le Bon Sens Marseille Zeep Fleur d’Oranger | Authentieke Franse Zeep',price:'€12,85',cat:'natuurlijke-zeep'},
{name:'Lip Gloss Tea Rose 100% Pure Organic',price:'€17,00',cat:'persoonlijke-verzorging'},
{name:'Loofco - Rug scrubber loofah',price:'€5,99',cat:'persoonlijke-verzorging'},
{name:'Luiercreme Naif miniverpakking',price:'€1,00',cat:'persoonlijke-verzorging'},
{name:'Macrovita Olive-Elia - Hydro-active cream',price:'€25,95',cat:'persoonlijke-verzorging'},
{name:'Macrovita Olive-Elia - Verstevigende Ooggel',price:'€24,95',cat:'persoonlijke-verzorging'},
{name:'Macrovita Olive-elia Body Butter met Kokosolie',price:'€15,95',cat:'persoonlijke-verzorging'}
);


catalog.push(
{name:'Macrovita Olive-elia Cracked Skin Cream (ureum crème) voor droge plekken',price:'€12,95',cat:'persoonlijke-verzorging'},
{name:'Macrovita Olive-elia Cracked Skin Cream 50ml',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'Macrovita Olive-elia Body butter natural olijfolie',price:'€16,95',cat:'persoonlijke-verzorging'},
{name:'Maison du Laurier - Aleppozeep 35% laurier',price:'€8,50',cat:'natuurlijke-zeep'},
{name:'Maison du Laurier Aleppozeep 20% laurier',price:'€6,95',cat:'natuurlijke-zeep'},
{name:'Maison du Laurier Aleppozeep 55% Laurierbesolie',price:'€11,50',cat:'natuurlijke-zeep'},
{name:'Maison du Laurier, Aleppozeep met 40 % laurierbesolie',price:'€9,75',cat:'natuurlijke-zeep'},
{name:'Make-up pads wasbaar 10st in box',price:'€12,75',cat:'persoonlijke-verzorging'},
{name:'Make-up verwijder pads 10st.',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'Marcels Greensoap - Deodorant Argan en Oudh',price:'€5,99',cat:'persoonlijke-verzorging'},
{name:'Marcels Greensoap - Deodorant Tonka en Muguet',price:'€6,75',cat:'persoonlijke-verzorging',stock:false},
{name:'Marcels Greensoap - Deodorant Vanille en Kersenbloesem',price:'€6,75',cat:'persoonlijke-verzorging'},
{name:'Marcels Greensoap - Handzeep Argan & Oudh',price:'€5,00',cat:'persoonlijke-verzorging'},
{name:'Marcels Greensoap - Handzeep Argan en Oudh navulling',price:'€4,95',cat:'persoonlijke-verzorging'},
{name:'Marcels Greensoap - Handzeep Lavendel en Rozemarijn',price:'€5,00',cat:'persoonlijke-verzorging',stock:false},
{name:'Marcels Greensoap - Handzeep Patchouli en Cranberry navul',price:'€4,50',cat:'persoonlijke-verzorging'},
{name:'Marcels Greensoap - Handzeep Sandelhout en Kardemom 500 ml Navulzak',price:'€4,95',cat:'persoonlijke-verzorging'},
{name:'Marcels Greensoap - Handzeep sinaasappel en Jasmijn navul',price:'€4,95',cat:'persoonlijke-verzorging'},
{name:'Marcels Greensoap - Handzeep Tonka en Muguet navul',price:'€4,50',cat:'persoonlijke-verzorging'},
{name:'Marius Fabre - Gastenzeepje Eglantine 20 gr',price:'€1,50',cat:'natuurlijke-zeep'},
{name:'Marius Fabre - Gastenzeepje Lavande 20 gr',price:'€1,50',cat:'natuurlijke-zeep'},
{name:'Marius Fabre - Gastenzeepje Miel 20 gr',price:'€1,50',cat:'natuurlijke-zeep'},
{name:'Marius Fabre - Gastenzeepje Verveine 20 gr',price:'€1,50',cat:'natuurlijke-zeep'},
{name:'Marius Fabre - Savon de Marseille met olijfolie - ovaal',price:'€7,95',cat:'natuurlijke-zeep'}
);


catalog.push(
{name:'Marseillezeep aan touw (150gr) (72 procent Plantaardige oliën)',price:'€5,90',cat:'natuurlijke-zeep'},
{name:'Marseillezeep aan touw 150 gr (72% plantaardige oliën)',price:'€5,90',cat:'natuurlijke-zeep',stock:false},
{name:'Memo - Tissues Recycled Extra Soft 100st.',price:'€4,15',cat:'persoonlijke-verzorging',stock:false},
{name:'Mesjes voor Safety Razor - 5 stuks',price:'€2,00',cat:'persoonlijke-verzorging'},
{name:'Mythos Aloë handcrème',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'Nagelborstel met Puimsteen',price:'€4,95',cat:'persoonlijke-verzorging'},
{name:'Naif - Softening body lotion mini verpakking',price:'€1,00',cat:'persoonlijke-verzorging'},
{name:'Naif Shower Foam Linen',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'Naturado en Provence Biologische Voetcrème: Intensief Voedend & Herstellend 40ml',price:'€7,80',cat:'persoonlijke-verzorging'},
{name:'NatureBar Body Butter - Natuurlijk & Vegan',price:'€12,50',cat:'persoonlijke-verzorging'},
{name:'Naturiderm au Soufre (met zwavel)',price:'€4,25',cat:'persoonlijke-verzorging'},
{name:'Natuurlijke Deodorant – Eucalyptus en Lemongrass',price:'€8,95',cat:'persoonlijke-verzorging'},
{name:'Natuurlijke voetenbalsem',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'Navul scheermesjes - 5st.',price:'€2,55',cat:'persoonlijke-verzorging'},
{name:'Nourishing into the Deep body bar 2 in 1',price:'€7,95',cat:'persoonlijke-verzorging'},
{name:'Olive Elia Body Butter met Ezelinnenmelk – Intense Hydratatie voor Gevoelige Huid',price:'€16,95',cat:'persoonlijke-verzorging'},
{name:'Oliveway - Hydraterende en Verzorgende Bodylotion voor de gevoelige huid',price:'€15,50',cat:'persoonlijke-verzorging'},
{name:'Oorstokjes Oriculi',price:'€4,50',cat:'persoonlijke-verzorging'},
{name:'Puimsteen in voetvorm',price:'€3,50',cat:'persoonlijke-verzorging'},
{name:'Rebel Care - Deodorant party in my pits navul 30 ml',price:'€6,50',cat:'persoonlijke-verzorging',stock:false},
{name:'Rebel Care - Deodorant Party in My Pits Refill 75 ml',price:'€13,75',cat:'persoonlijke-verzorging',stock:false},
{name:'Rebel Care - Zensei Power deodorant navulling',price:'€6,50',cat:'persoonlijke-verzorging',stock:false},
{name:'Romper hello World, 3 tot 6 mnd (62-68)',price:'€14,95',cat:'persoonlijke-verzorging'},
{name:'Rozenbottel Herfstzeep',price:'€8,45',cat:'natuurlijke-zeep'}
);


catalog.push(
{name:'Saules - Natuurlijke scrub zeep cranberry',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon d’Alep Royal Extra vloeibaar',price:'€8,00',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - 100gr biologische arganolie - Elle',price:'€3,40',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - 100gr biologische arganolie - PAPI',price:'€3,40',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Aloe Vera met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Amande Douce met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Ambre Boisée met biologische shea boter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Beurre de Karité met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Bois de Santal (sandalwood) met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Cerise met biologische shea boter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Chevrefeuille met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Citron met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Citron Vert (Limoen) met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Crushed lavendel met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Crushed Romarin (rozemarijn) met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de marseille - Douchezeep lait d’Anesse',price:'€9,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Eglantine met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Eucalyptus met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep',stock:false},
{name:'Savon de Marseille - Fleur de Cerisier met biologische Sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Fleur de Coton met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep',stock:false},
{name:'Savon de Marseille - Fleur de Lotus met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Fleur de Pommier met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Fraise des bois met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'},
{name:'Savon de Marseille - Framboise met biologische sheaboter',price:'€3,50',cat:'natuurlijke-zeep'}
);

catalog.push(
{name:'Natuurlijke Geurstokjes Relaxing Forest',price:'€22,75',cat:'nieuw'},
{name:'Vloeibare zeep biologisch eucalyptus zwarte zeep 500 ml – Ecocert Cosmebio',price:'€9,95',old:'€10,60',cat:'nieuw'},
{name:'Bruisballen duo: kies 2 voor € 10',price:'€10,00',old:'€11,00',cat:'nieuw'},
{name:'Cadeaupakket Cleopatra – ezelinnenmelk douchegel, body butter, handcrème en spons',price:'€42,95',cat:'nieuw'},
{name:'Hartzeepje lavendel – Franse zeep',price:'€1,50',cat:'nieuw',stock:false},
{name:'Hartzeepje rozen – Franse zeep',price:'€1,50',cat:'nieuw'},
{name:'Hartzeepje wit – lelietjes van dalen',price:'€1,50',cat:'nieuw'},
{name:'Cadeaupakket Zo lief – hartjeszeep met luffa zeepbakje',price:'€5,25',cat:'nieuw'},
{name:'Cadeaupakket Natuurlijke luxe – aloë vera bodylotion en avocadozeep',price:'€21,35',cat:'nieuw'},
{name:'Cadeaupakket Zijdezacht – ezelinnenmelk body butter en handcrème',price:'€25,95',cat:'nieuw'},
{name:'Cadeaupakket Winter verwennerij – lippenbalsem en handcrème',price:'€4,95',cat:'nieuw'},
{name:'Cadeaupakket Voeten verwennerij – voetcrème en puimsteen',price:'€13,50',cat:'nieuw'},
{name:'Cadeaupakket Blije Bij – bijenwaskaarsen, honing en Marseillezeep',price:'€12,50',cat:'nieuw'},
{name:'Cadeaupakket Bath time - Savon de Provence of Marseille met loofah hartje',price:'€15,95',cat:'nieuw'},
{name:'Sonett vloeibaar wasmiddel Lavendel – 5 liter Natuurlijk Fris en Zacht voor je Was',price:'€24,95',cat:'nieuw'},
{name:'Zeepstang navulling 270gr Argan',price:'€9,25',cat:'nieuw'},
{name:'Doos met 7 bijenwaskaarsen + glazen houder (188 g)',price:'€9,30',cat:'nieuw'},
{name:'Dubbeltandige kam van Europees beukenhout, behandeld met bijenwas',price:'€14,95',cat:'nieuw'},
{name:'Citroenzuur - La droguerie ecologique 500gr',price:'€5,50',cat:'nieuw'},
{name:'Organische Ontkalkingsgel Toilet met Azijn',price:'€4,95',old:'€5,20',cat:'nieuw'},
{name:'Incia: natuurlijke deodorant voor mannen | Fris & zelfverzekerd',price:'€8,99',cat:'nieuw'},
{name:'Macrovita Olive Elia Body Butter Zonder Parfum – Intensieve Hydratatie',price:'€16,95',cat:'nieuw'},
{name:'Maison du Laurier Aleppozeep 12% laurierbesolie',price:'€5,50',cat:'nieuw'},
{name:'Proefzakje La Droquerie Super Geconcentreerd Waspoeder',price:'€0,95',cat:'nieuw'}
);

/* Verified current catalogue additions from live category listings */
const liveAdditions=[
["Eco Cosmetics Hair leave-in spray","€9,50","haarverzorging"],
["Faith in Nature Conditioner Aloe Vera","€6,99","haarverzorging"],
["Le Bon Sens - Balade en Foret shampoo bar (droog haar)","€9,95","haarverzorging"],
["Le Bon Sens - Fete d'Hiver shampoo bar (elk haartype)","€9,95","haarverzorging"],
["Le Bon Sens - Jardin des Herbes - shampoo bar (vet haar)","€9,95","haarverzorging"],
["Le Bon Sens - Soleil du Matin shampoo bar (normaal haar)","€9,95","haarverzorging"],
["Macrovita Olive-Elia - Argan Shampoo bar (voor gekleurd haar)","€12,95","haarverzorging"],
["Macrovita Olive-Elia - Curly shampoo bar","€12,95","haarverzorging"],
["Macrovita Olive-Elia - Meloen shampoo Bar voor kinderen","€12,95","haarverzorging"],
["Macrovita Olive-Elia - Natuurlijke Shampoo Bar tegen Gespleten Haarpunten (Kokos) – 80 g","€12,95","haarverzorging"],
["Macrovita Olive-elia - Natuurlijke Shampoo Bar voor Grijs en / of Futloos Haar (Lavendel) – 80 g","€12,95","haarverzorging"],
["Macrovita Olive-elia - No aroma Shampoo Bar bij gevoelige huid, eczeem, psoriasis – 80 g","€12,95","haarverzorging"],
["Macrovita Olive-Elia - Ocean shampoo bar (dagelijks gebruik)","€10,95","haarverzorging"],
["Macrovita Olive-Elia - Shampoo Bar Gevoelige Hoofdhuid","€12,95","haarverzorging"],
["Macrovita Olive-Elia - shampoobar Rosemary voor vet haar","€12,95","haarverzorging"],
["Olive-elia Granaatappel Shampoo Bar voor Dun Haar – 80 gram","€12,95","haarverzorging"],
["Pure Naturals BIO Arganolie 30 ml","€10,50","haarverzorging"],
["Pure Naturals BIO Arganolie 50 ml","€18,00","haarverzorging"],
["Anae Rhassoul Klei Poeder - 500g","€6,90","haarverzorging"],
["Aromaesti - Argan conditioner (Gekleurd Haar)","€10,95","haarverzorging"],
["Bodyfarm Ezelinnenmelk Zeep 110 gram","€7,50","natuurlijke-zeep"],
["Dutch Soap Zeeuwsche Zoute - Zeezout Zeep in Blik","€9,95","natuurlijke-zeep"],
["Marius Fabre - zwarte zeep - liter fles","€14,95","natuurlijke-zeep"],
["Marius Fabre - Zwarte zeep in een handpomp","€15,50","natuurlijke-zeep"],
["Najel vloeibare Aleppozeep 20% laurierolie – pompfles 500 ml","€12,99","natuurlijke-zeep"],
["Vlekkenzeep Savon Détachant","€7,50","natuurlijke-zeep"],
["Werfzeep Ceder & Laurier","€7,45","natuurlijke-zeep"],
["Werfzeep Mirte & Papyrus","€7,45","natuurlijke-zeep"],
["Zeepboek - de keuken van Werfzeep","€39,95","cadeaus"],
["Zeeuwsche Zoute - Zeezout Zeep","€7,95","natuurlijke-zeep",false],
["6sensi zeep met Olijfolie en Citroen","€2,95","natuurlijke-zeep"],
["Aphrodite - Olijfoliezeep met Kamille & Calendula (ook voor baby's en kinderen)","€2,95","natuurlijke-zeep"],
["Aphrodite - Pure Olijfoliezeep Aloë Vera","€2,95","natuurlijke-zeep"],
["Aromaesti - handgemaakte douchegel met ezelinnenmelk","€8,95","natuurlijke-zeep"],
["Blok Marseillezeep olijf","€6,65","natuurlijke-zeep"],
["Cuddle Chamomille en Calendula Zeep","€7,95","natuurlijke-zeep"],
["Dutch Soap Company Salty Sealand Samphire Zeep","€7,95","natuurlijke-zeep"],
["Dutch Soap – Gastenzeepje in knop Blik (duindoorn)","€3,95","natuurlijke-zeep"],
["Elderflower (vlierbloesem) & lavendel zomerzeep","€8,45","natuurlijke-zeep"],
["Ezelinnenmelkzeep Aloe vera","€5,50","natuurlijke-zeep"],
["Ezelinnenmelkzeep Arganolie","€6,50","natuurlijke-zeep"],
["Franse olijfzeep - 3 voor € 14,25 - 250 gr","€14,25","natuurlijke-zeep"],
["Franse olijfzeep ezelinnenmelk - 250 gram","€4,95","natuurlijke-zeep"],
["Franse olijfzeep kamperfoelie - 250 gr","€4,95","natuurlijke-zeep"],
["Cadeaupakket Bath time - Savon de Provence of Marseille met loofah hartje","€15,95","cadeaus"],
["Cadeaupakket Blije Bij – bijenwaskaarsen, honing en Marseillezeep","€12,50","cadeaus"],
["Cadeaupakket Natuurlijke luxe – aloë vera bodylotion en avocadozeep","€21,35","cadeaus"],
["Cadeaupakket Voeten verwennerij – voetcrème en puimsteen","€13,50","cadeaus"],
["Cadeaupakket Winter verwennerij – lippenbalsem en handcrème","€4,95","cadeaus"],
["Cadeaupakket Zijdezacht – ezelinnenmelk body butter en handcrème","€25,95","cadeaus"],
["Cadeaupakket Zo lief – hartjeszeep met luffa zeepbakje","€5,25","cadeaus"],
["Huski travel cup Obsidian","€14,95","cadeaus"],
["Attitude - Badkamer en WC reiniger anti kalk","€5,00","in-huis"],
["Attitude - Douche reiniger parfumvrij en hypoallergeen","€4,85","in-huis"],
["Attitude - keukenreinigerspray","€4,60","in-huis"],
["Attitude - Speelgoed en oppervlakte reiniger","€6,00","in-huis"],
["Avocado Hugger","€8,49","in-huis"],
["Badkamer beker - Terracotta","€9,55","in-huis"],
["Bijenwas Theelichtjes set van 7 st. in alu cupje","€6,75","in-huis"],
["Bizz-bizz Bijenwasdoeken Rond - Set van 3 (Patchwork)","€16,50","in-huis"],
["Bizz-bizz Mini Bijenwasdoeken Rond - Set van 6 (Bio Katoen)","€6,25","in-huis"],
["Chinchilla Drogerballen 100 % Wol 6 stuks","€15,50","in-huis"],
["Citroentje vlekkenverwijderaar","€1,95","in-huis"],
["Dipam - Bijenwas Theelichtjes","€14,75","in-huis"],
["Epsomzout Magnesiumsulfaat 1 kg","€8,25","zelfzorg"],
["Fushi biologische frambozenzaadolie 50 ml","€15,00","zelfzorg",false],
["Pure Naturals Bio Arganolie - 100 ml","€29,95","zelfzorg"],
["Pure Naturals BIO Arganolie 30 ml","€10,50","zelfzorg"],
["Pure Naturals BIO Arganolie 50 ml","€18,00","zelfzorg"],
["Van Toen Remedies - Lipbalm Lip Service","€10,50","zelfzorg"],
["Apipharma - Honing Propolis pastilles","€3,75","zelfzorg"],
["Apipharma - pastilles honing","€3,75","zelfzorg"],
["Aromaesti handgemaakte Body Yoghurt Ezelinnenmelk","€15,95","zelfzorg"],
["Aromedica Kalknagelolie 30 ml – Natuurlijke Schimmelbehandeling","€17,50","zelfzorg"],
["BIO Pure Naturals Aloë Vera Gel 125 ml - Kalmerende Huidverzorging","€9,25","zelfzorg"],
["Dode Zee Zout","€5,95","zelfzorg"],
["Feelgluck geurcompositie","€4,95","zelfzorg"],
["Feelkraft (feel kracht) geurcompositie","€4,95","zelfzorg"],
["Feelruhe (feelcalm) geurcompositie","€4,95","zelfzorg"],
["Fushi Biologische Calendulaolie 100 ml","€22,00","zelfzorg"],
["Fushi biologische Castorolie","€8,00","zelfzorg"],
["Fushi Zoete amandelolie BIO","€15,00","zelfzorg",false],
["Happy Soaps anti-Insect Bar - Citronella en Krachtige Munt","€8,99","zelfzorg"],
["Honing - Heldere Fluplandse honing van de Henriëtte hoeve","€6,95","zelfzorg"],
["Kaneelschors etherische olie","€13,99","zelfzorg",false],
["Lavendelolie uit de Provence – 100% Puur","€6,50","zelfzorg"],
["Le Bon Sens Biologische Frambozenzalf 100 ml | Intensieve Huidverzorging","€16,95","zelfzorg"],
["Le Bon Sens Biologische Frambozenzalf 15 ml | Intensieve Huidverzorging","€4,95","zelfzorg"]
];
let liveAdded=0;
liveAdditions.forEach(([name,price,cat,stock])=>{
 if(!catalog.some(p=>p.name.toLowerCase()===name.toLowerCase())){
  catalog.push({name,price,cat,stock:stock!==false});
  liveAdded++;
 }
});

/* Additional products and category copy checked against the current live shop */
const moreLiveProducts=[
["Aromaesti - Argan shampoo bar (Gekleurd Haar)","€10,00","haarverzorging"],
["Aromaesti - Green Tea conditioner (vet haar)","€10,95","haarverzorging"],
["Aromaesti - Honey Honing shampoo bar (gespleten haarpunten)","€10,00","haarverzorging"],
["Aromaesti - Ocean shampoo bar (dagelijks gebruik)","€10,00","haarverzorging"],
["Aromaesti - Olive shampoo bar (normaal haar)","€10,00","haarverzorging"],
["Aromaesti - Orange Sinaasappel shampoo bar (Futloos Haar)","€10,00","haarverzorging"],
["Aromaesti - Pomegranate - Granaatappel shampoo (Dunner Haar)","€10,00","haarverzorging"],
["Aromaesti - Rozen shampoo bar (Droog haar)","€10,00","haarverzorging"],
["HappySoaps - 3-in-1 Travel Wash Bar - Beach Breeze","€6,99","haarverzorging"],
["HappySoaps - Aloe you vera much Shampoo bar (Beschadigd, normaal en vet haar)","€8,99","haarverzorging"],
["Cadeaupakket Cleopatra – ezelinnenmelk douchegel, body butter, handcrème en spons","€42,95","cadeaus"],
["HappySoaps - Aloë Vera Shaving Bar","€8,95","cadeaus"],
["HappySoaps - Munt Shaving Bar","€8,95","cadeaus"],
["Theelichtjes van Bijenwas in keramiek 4 st.","€8,95","cadeaus"],
["Baard borstel","€6,95","cadeaus"],
["Benecos - Miniset Foam up your life douche gel","€9,00","cadeaus"],
["Bloemenkaart Hoera een Kleine","€3,95","cadeaus"],
["Brievenbuspakketje baby blauw met verzorgingsproducten baby","€7,95","cadeaus"],
["Brievenbuspakketje baby blauw met sokjes en zeep voor baby en ouders","€21,95","cadeaus"],
["Brievenbuspakketje baby roze met sokjes en zeep voor baby en ouders","€21,95","cadeaus"],
["Brievenbuspakketje baby roze met verzorgingsproducten baby","€7,95","cadeaus"],
["Buurtje Hart Rammelaar | 100% Merino Wol & Beukenhout","€18,95","cadeaus"],
["DIPAM Bijenwas Dompelkaars (F) ø 4.5 cm 30 cm.","€19,95","in-huis"],
["DIY mini-set natuurlijke kaarsen maken","€5,50","in-huis"],
["DIY waxinelichtjes maken met 3 mini-weckpotjes","€9,75","in-huis"],
["DIY waxinelichtjes maken met 6 mini-weckpotjes","€12,95","in-huis"],
["DIY-set natuurlijke kaarsen maken","€8,95","in-huis"],
["dr. Beckmann Ossengalzeep","€2,45","in-huis"],
["Ecodoo 3-in-1 Geconcentreerde Vaatwastabletten XL Bio","€14,95","in-huis",false],
["Ecodoo Vaatwasmachine Tabletten - Krachtig & Ecologisch Schoon","€6,95","in-huis"],
["Ecodoo Vaatwastabletten 3-in-1 Eco Geconcentreerd","€7,95","in-huis"],
["Foodhuggers Fresh Greens set van 5 voedsel afdekkers","€19,25","in-huis"],
["Pure Naturals BIO Arganolie 30 ml","€10,50","zelfzorg"],
["Pure Naturals BIO Arganolie 50 ml","€18,00","zelfzorg"],
["Feelruhe (feelcalm) geurcompositie","€4,95","zelfzorg"],
["Fushi Biologische Calendulaolie 100 ml","€22,00","zelfzorg"],
["Fushi biologische Castorolie","€8,00","zelfzorg"],
["Happy Soaps anti-Insect Bar - Citronella en Krachtige Munt","€8,99","zelfzorg"],
["Honing - Heldere Fluplandse honing van de Henriëtte hoeve","€6,95","zelfzorg"],
["Kaneelschors etherische olie","€13,99","zelfzorg",false]
];
let addedMore=0;
moreLiveProducts.forEach(([name,price,cat,stock])=>{
 if(!catalog.some(p=>p.name.toLowerCase()===name.toLowerCase())){
  catalog.push({name,price,cat,stock:stock!==false});
  addedMore++;
 }
});
Object.assign(categoryData,{
'haarverzorging':{title:'Haarverzorging',intro:'Ontdek natuurlijke haarverzorging voor gezond, sterk en stralend haar. In deze categorie vind je zorgvuldig geselecteerde producten voor de dagelijkse verzorging van verschillende haartypes, met aandacht voor duurzaamheid en huidvriendelijke ingrediënten. Kies voor milde shampoos, voedende conditioners en effectieve haarverzorging zonder onnodige toevoegingen. Puur, bewust en passend bij een natuurlijke levensstijl.',subs:['Shampoo Bars','Conditioner Bars','Vloeibare Shampoo','Vloeibare conditioner','Styling producten','Verzorging']},
'natuurlijke-zeep':{title:'Natuurlijke zeep',intro:'Ontdek onze natuurlijke zepen voor lichaam en handen. Hier vind je zorgvuldig geselecteerde producten die de huid op milde wijze reinigen en verzorgen. De collectie bestaat uit kwalitatieve zepen die passen binnen een bewuste en duurzame verzorgingsroutine, geschikt voor dagelijks gebruik.',subs:['Olijfzeep','Aleppozeep','Ezelinnenmelkzeep','Savon de Marseille','Werfzeep','Marius Fabre','Zeezoutzeep','Biologische vloeibare zeep']},
'cadeaus':{title:'Cadeaus',intro:'Op zoek naar een duurzaam en origineel cadeau? In onze categorie Cadeaus vind je een zorgvuldig geselecteerd assortiment bewuste geschenken voor hem en haar, evenals compacte brievenbuscadeaus en producten uit de streek. Alle items zijn gekozen met aandacht voor kwaliteit, beleving en duurzaamheid. Ideaal voor wie een persoonlijk cadeau wil geven met een verhaal.',subs:['Voor haar','Voor hem','Brievenbuspakketjes','Uit de streek']},
'in-huis':{title:'In Huis',intro:'Ontdek onze categorie In Huis met duurzame en eco-vriendelijke producten voor een bewuste leefomgeving. Hier vind je milieuvriendelijke oplossingen voor schoonmaken, wassen en het creëren van een prettige sfeer in huis. Alle producten zijn zorgvuldig geselecteerd met aandacht voor kwaliteit, functionaliteit en een lagere impact op het milieu. Zo maak je jouw huis schoner, duurzamer en aangenamer — op een natuurlijke manier.',subs:['Schoonmaken','Toilet','Tuin','Wassen in huis','Badkamer accessoires','Etherische Oliën','Geur in huis','Kaarsen','Keuken','Afwassen','Huisdieren']},
'zelfzorg':{title:'Zelfzorg',intro:'Onze categorie Zelfzorg bestaat uit natuurlijke producten voor verzorging, ontspanning en dagelijkse ondersteuning. Van huidverzorging tot aromatische oliën en aanvullende verzorgingsproducten: alles is geselecteerd met oog voor kwaliteit, duurzaamheid en bewuste keuzes. Een complete collectie voor wie zelfzorg ziet als een essentieel onderdeel van een gezonde, evenwichtige levensstijl.',subs:['Geur','Huid','Insecten','Keelpijn/verkoudheid','Remedies van Toen','Spieren','Zon']}
});
const navMap={'Persoonlijke Verzorging':'persoonlijke-verzorging','Haarverzorging':'haarverzorging','Natuurlijke zeep':'natuurlijke-zeep','No plastic':'no-plastic','Cadeaus':'cadeaus','In Huis':'in-huis','Eten & Drinken':'eten-drinken','Zelfzorg':'zelfzorg','DIY':'diy','Nieuw':'nieuw','Sale':'sale'};
document.querySelectorAll('.nav a').forEach(a=>{const key=navMap[a.textContent.trim()];if(key)a.href='?category='+key});
document.querySelectorAll('.feature-grid a').forEach(a=>{const t=a.querySelector('h3')?.textContent.trim();if(t&&navMap[t])a.href='?category='+navMap[t]});
document.querySelectorAll('.product a').forEach(a=>{const name=a.querySelector('h3')?.textContent.trim();if(name)a.href=productHref(name)});
document.querySelectorAll('.product .buy').forEach(a=>{const name=a.closest('.product')?.querySelector('h3')?.textContent.trim();if(name)a.href=productHref(name)});

/* Expanded source-based catalogue and subcategory routes */
catalog.push(
{name:'Bon Sens - Balade en Foret shampoo bar (droog haar)',price:'€9,95',cat:'haarverzorging'},
{name:"Bon Sens - Fete d'Hiver shampoo bar (elk haartype)",price:'€9,95',cat:'haarverzorging'},
{name:'Bon Sens - Jardin des Herbes - shampoo bar (vet haar)',price:'€9,95',cat:'haarverzorging'},
{name:'Bon Sens - Soleil du Matin shampoo bar (normaal haar)',price:'€9,95',cat:'haarverzorging'},
{name:'Macrovita Olive-Elia - Argan Shampoo bar (voor gekleurd haar)',price:'€12,95',cat:'haarverzorging'},
{name:'Macrovita Olive-Elia - Curly shampoo bar',price:'€12,95',cat:'haarverzorging'},
{name:'Macrovita Olive-elia - Natuurlijke Shampoo Bar bij gevoelige huid, eczeem, psoriasis – 80 g',price:'€12,95',cat:'haarverzorging'},
{name:'Macrovita Olive-Elia - Natuurlijke Shampoo Bar tegen Gespleten Haarpunten (Kokos) – 80 g',price:'€12,95',cat:'haarverzorging'},
{name:'Macrovita Olive-elia - Natuurlijke Shampoo Bar voor Grijs & Futloos Haar (Lavendel) – 80 g',price:'€12,95',cat:'haarverzorging'},
{name:'Macrovita Olive-Elia - Ocean shampoo bar (dagelijks gebruik)',price:'€10,95',cat:'haarverzorging'},
{name:'Macrovita Olive-Elia - Shampoo Bar Gevoelige Hoofdhuid',price:'€12,95',cat:'haarverzorging'},
{name:'Macrovita Olive-Elia - shampoobar Rosemary voor vet haar',price:'€12,95',cat:'haarverzorging'},
{name:'Macrovita Olive-Elia Shampoo Bar tegen Haaruitval met Witte Thee',price:'€12,95',cat:'haarverzorging'},
{name:'Macrovita Olive-elia Shampoobar voor Droge Hoofdhuid & Haar (honing)',price:'€12,95',cat:'haarverzorging'},
{name:'Anae Rhassoul Klei Poeder - 500g',price:'€6,90',cat:'haarverzorging'},
{name:'Aromaesti - Honey Honing shampoo bar (gespleten haarpunten)',price:'€10,00',cat:'haarverzorging'},
{name:'Aromaesti - Ocean shampoo bar (dagelijks gebruik)',price:'€10,00',cat:'haarverzorging'},
{name:'Aromaesti - Olive shampoo bar (normaal haar)',price:'€10,00',cat:'haarverzorging'},
{name:'Aromaesti - Orange Sinaasappel shampoo bar (Futloos Haar)',price:'€10,00',cat:'haarverzorging'},
{name:'Aromaesti - Pomegranate - Granaatappel shampoo (Dunner Haar)',price:'€10,00',cat:'haarverzorging'},
{name:'Aromaesti - Rozen shampoo bar (Droog haar)',price:'€10,00',cat:'haarverzorging'},
{name:'HappySoaps - 3-in-1 Travel Wash Bar - Beach Breeze',price:'€6,99',cat:'haarverzorging'},
{name:'HappySoaps - Aloe you vera much Shampoo bar (Beschadigd, normaal en vet haar)',price:'€8,99',cat:'haarverzorging'},
{name:'Eco Cosmetics Hair leave-in spray',price:'€9,50',cat:'haarverzorging'},
{name:'Faith in Nature Conditioner Aloe Vera',price:'€6,99',cat:'haarverzorging'},
{name:'Le Bon Sens - PALMYRE ZEEP',price:'€6,95',cat:'natuurlijke-zeep'},
{name:'Le Bon Sens - PARADIS DES AMANDES ZEEP',price:'€6,95',cat:'natuurlijke-zeep'},
{name:'Aphrodite Body Butter Amandel & Honing',price:'€15,95',cat:'persoonlijke-verzorging'},
{name:'Aphrodite Body Butter Argan & Granaatappel',price:'€15,95',cat:'persoonlijke-verzorging'},
{name:'Aphrodite Body Butter Mango & Papaya',price:'€15,95',cat:'persoonlijke-verzorging'},
{name:'Aluin blokje',price:'€6,50',cat:'persoonlijke-verzorging'},
{name:'Aphrodite - Bodylotion Aloë Vera (voor droge vochtarme huid)',price:'€11,95',cat:'persoonlijke-verzorging'},
{name:'Aphrodite - Bodylotion met avocado en kamille (gevoelige huid)',price:'€11,95',cat:'persoonlijke-verzorging'}
);

catalog.push(
{name:'Ooh de Zeêpe vloeibare zeep / doucheschuim',price:'€12,50',cat:'persoonlijke-verzorging'},
{name:'Pure Naturals Bio Arganolie - 100 ml',price:'€29,95',cat:'persoonlijke-verzorging'},
{name:'Pure Naturals BIO Arganolie 30 ml',price:'€10,50',cat:'persoonlijke-verzorging'},
{name:'Pure Naturals BIO Arganolie 50 ml',price:'€18,00',cat:'persoonlijke-verzorging'},
{name:'Rebel.Care Handcrème',price:'€7,99',cat:'persoonlijke-verzorging'},
{name:'Tadé - Aleppo scheerzeep in blikje',price:'€14,95',cat:'persoonlijke-verzorging'},
{name:'Tadé Aleppo Scheerzeep navulling',price:'€10,50',cat:'persoonlijke-verzorging'},
{name:'The Humble Co. Interdental borsteltje 6 st - oranje - 0.45 mm',price:'€3,99',cat:'persoonlijke-verzorging'},
{name:'Van Toen Remedies - Lipbalm Lip Service',price:'€10,50',cat:'persoonlijke-verzorging'},
{name:'Vlekkenzeep Savon Détachant',price:'€7,50',cat:'natuurlijke-zeep'},
{name:'Voetenverwenpakket met voetencrème',price:'€14,95',cat:'persoonlijke-verzorging'},
{name:'Werfzeep Ceder & Laurier',price:'€7,45',cat:'natuurlijke-zeep'},
{name:'Werfzeep Mirte & Papyrus',price:'€7,45',cat:'natuurlijke-zeep'},
{name:'Zeepboek - de keuken van Werfzeep',price:'€39,95',cat:'cadeaus'},
{name:'Zeeuwsche Zoute - Zeezout Zeep',price:'€7,95',cat:'natuurlijke-zeep',stock:false},
{name:'6sensi zeep met Olijfolie en Citroen',price:'€2,95',cat:'natuurlijke-zeep'},
{name:'Amazinc! - Minerale zonnebrandcrème spf 30',price:'€18,95',cat:'persoonlijke-verzorging'},
{name:'Anae - Wasbare make-up schijfjes - Bio-Katoen - 5st',price:'€5,99',cat:'persoonlijke-verzorging'},
{name:'Aphrodite - Ezelinnenmelk Voetcrème (droge huid)',price:'€9,95',cat:'persoonlijke-verzorging'},
{name:'Aphrodite - Handcrème Aloë Vera (voor de Droge en Schrale Huid)',price:'€7,95',cat:'persoonlijke-verzorging'}
);

Object.assign(categoryData,{
'shampoo-bars':{title:'Shampoo Bars',intro:'Shampoo bars zijn een duurzaam alternatief voor vloeibare shampoo — zonder plastic fles, zonder onnodige toevoegingen en effectief voor elk haartype. De collectie bevat bars van onder andere Le Bon Sens, Macrovita Olive-Elia, Aromaesti en HappySoaps.',subs:[]},
'conditioner-bars':{title:'Conditioner Bars',intro:'Vaste conditioner voor zachter en makkelijker doorkambaar haar, zonder plastic fles.',subs:[]},
'vloeibare-shampoo':{title:'Vloeibare Shampoo',intro:'Natuurlijke vloeibare shampoos voor verschillende haartypes.',subs:[]},
'vloeibare-conditioner':{title:'Vloeibare conditioner',intro:'Conditioners om het haar te verzorgen en makkelijker doorkambaar te maken.',subs:[]},
'styling-producten':{title:'Styling producten',intro:'Natuurlijke styling en verzorging voor je haar.',subs:[]},
'haarverzorging-verzorging':{title:'Verzorging',intro:'Extra verzorging voor haar en hoofdhuid.',subs:[]},
'lichaam':{title:'Lichaam',intro:'Natuurlijke verzorging voor je lichaam, met onder meer body butters, bodylotions, oliën en deodorants.',subs:['Deodorant','Bodylotion','Olie','Parfums','Persoonlijke hygiëne','Bodywash bars']},
'deodorant':{title:'Deodorant',intro:'Natuurlijke, duurzame en effectieve deodorants voor dagelijks gebruik. De collectie bevat verschillende vormen, zoals stick, crème, spray, roller en aluin.',subs:[]},
'gezicht':{title:'Gezicht',intro:'Natuurlijke producten voor het reinigen en verzorgen van je gezicht.',subs:['Make-up reiniging','Olie','Oren','Reiniging','Verzorgend']},
'handen-en-voeten':{title:'Handen en Voeten',intro:'Verzorgingsproducten voor handen en voeten.',subs:['Handen','Voeten']},
'mond':{title:'Mond',intro:'Bewuste producten voor dagelijkse mondverzorging.',subs:['Lippenbalsem','Tandenborstel','Tandpasta']},
'baby-en-kinderen':{title:'Baby & Kinderen',intro:'Zachte, natuurlijke verzorgingsproducten voor baby’s en kinderen.',subs:['Haartjes','Handjes wassen','Huid verzorging','Rompertjes','Tandjes','Wassen','Zonbescherming']},
'in-huis-schoonmaken':{title:'Schoonmaken',intro:'Duurzame schoonmaakproducten voor een schoon huis.',subs:[]},
'zeep':{title:'Zeep',intro:'Natuurlijke zepen voor dagelijkse verzorging.',subs:['Olijfzeep','Franse Olijfzeep','Italiaanse olijfzeep','Aleppo zeep','Ezelinnenmelkzeep','Savon de Marseille']},
'eten-drinken':{title:'Eten & Drinken',intro:'Bewuste producten voor in de keuken en onderweg.',subs:['Bewaren en meenemen','Flessen en Bekers','Olie, azijn en smaakmakers','Streekproducten','Thee','Zoethoudertjes']}
});

Object.assign(categoryData,{
'haartjes':{title:'Haartjes',intro:'Milde verzorging voor het haar van baby’s en kinderen.',subs:[]},
'handjes-wassen':{title:'Handjes wassen',intro:'Producten voor het wassen van kleine handjes.',subs:[]},
'huid-verzorging':{title:'Huid verzorging',intro:'Zachte verzorging voor de huid van baby’s en kinderen.',subs:[]},
'rompertjes':{title:'Rompertjes',intro:'Praktische producten voor de allerkleinsten.',subs:[]},
'tandjes':{title:'Tandjes',intro:'Bewuste producten voor de mondverzorging van kinderen.',subs:[]},
'wassen':{title:'Wassen',intro:'Milde producten voor het wassen van baby’s en kinderen.',subs:[]},
'make-up-reiniging':{title:'Make-up reiniging',intro:'Producten om make-up op een milde manier te verwijderen.',subs:[]},
'olie':{title:'Olie',intro:'Natuurlijke oliën voor verzorging en dagelijks gebruik.',subs:[]},
'oren':{title:'Oren',intro:'Producten voor de verzorging van de oren.',subs:[]},
'reiniging':{title:'Reiniging',intro:'Reinigingsproducten voor een frisse, verzorgde huid.',subs:[]},
'verzorgend':{title:'Verzorgend',intro:'Verzorgende producten voor de dagelijkse gezichtsverzorging.',subs:[]},
'handen':{title:'Handen',intro:'Verzorging voor droge en belaste handen.',subs:[]},
'voeten':{title:'Voeten',intro:'Verzorgingsproducten voor voeten.',subs:[]},
'bodylotion-butter-bars':{title:'Bodylotion, Butter & Bars',intro:'Verzorgende bodylotions, body butters en vaste verzorgingsbars.',subs:[]},
'parfums':{title:'Parfums',intro:'Geurproducten voor dagelijks gebruik.',subs:[]},
'persoonlijke-hygiene':{title:'Persoonlijke hygiëne',intro:'Producten voor bewuste dagelijkse hygiëne.',subs:[]},
'bodywash-bars':{title:'Bodywash bars',intro:'Vaste reinigingsbars voor onder de douche.',subs:[]},
'lippenbalsem':{title:'Lippenbalsem',intro:'Verzorging voor droge lippen.',subs:[]},
'tandenborstel':{title:'Tandenborstel',intro:'Bewuste keuzes voor dagelijkse mondverzorging.',subs:[]},
'tandpasta':{title:'Tandpasta',intro:'Tandpasta en alternatieven voor dagelijkse mondverzorging.',subs:[]},
'scheren-en-baard':{title:'Scheren en baard',intro:'Producten voor scheren en baardverzorging.',subs:[]},
'scheren':{title:'Scheren',intro:'Scheerproducten voor een comfortabele routine.',subs:[]},
'scrubben':{title:'Scrubben',intro:'Producten om de huid te scrubben en te verzorgen.',subs:[]},
'vloeibare-bad-en-douchegel':{title:'Vloeibare bad- en douchegel',intro:'Vloeibare reiniging voor bad en douche.',subs:[]},
'vloeibare-handzeep':{title:'Vloeibare handzeep',intro:'Handzeep voor dagelijks gebruik.',subs:[]},
'franse-olijfzeep':{title:'Franse olijfzeep',intro:'Traditionele Franse olijfzepen.',subs:[]},
'italiaanse-olijfzeep':{title:'Italiaanse olijfzeep',intro:'Olijfzeep uit Italië.',subs:[]},
'classic':{title:'Classic',intro:'Klassieke Savon de Marseille-producten.',subs:[]},
'sheabutter-olijfolie':{title:'Sheabutter / olijfolie',intro:'Zeepvarianten met sheabutter en olijfolie.',subs:[]},
'vloeibare-biologische-zeep':{title:'Vloeibare biologische zeep',intro:'Vloeibare zeep met biologische ingrediënten.',subs:[]},
'werfzeep':{title:'Werfzeep',intro:'Ambachtelijke zepen van Werfzeep.',subs:[]},
'marius-fabre':{title:'Marius Fabre',intro:'Traditionele zepen van Marius Fabre.',subs:[]},
'zeezoutzeep':{title:'Zeezoutzeep',intro:'Zepen met zeezout.',subs:[]},
'boeken':{title:'Boeken',intro:'Boeken over natuurlijke verzorging en bewust leven.',subs:[]},
'diy-producten':{title:'DIY producten',intro:'Ingrediënten en benodigdheden om zelf producten te maken.',subs:[]},
'diy-sets':{title:'DIY sets',intro:'Complete sets om zelf aan de slag te gaan.',subs:[]},
'diy-natural-heroes':{title:'DIY Natural Heroes',intro:'DIY-producten en ingrediënten van Natural Heroes.',subs:[]}
});

const hairSubs=['shampoo-bars','conditioner-bars','vloeibare-shampoo','vloeibare-conditioner','styling-producten','haarverzorging-verzorging'];
hairSubs.forEach(k=>{const el=categoryData[k];if(el)el.title=el.title});
const allSort=document.getElementById('sort');

if(categoryKey)showCategory(categoryKey);else if(productKey)showProduct(productKey);else if(pageKey)showInfo(pageKey);
})();
