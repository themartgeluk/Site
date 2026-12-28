/* Additional catalogue entries transcribed from the live Vin d'Oc category listings.
   Kept separate so catalogue data can be updated without touching storefront rendering. */
(function(){
 const additions=[
  // DIY — exact current listing names and prices
  ['Dispenser voor fles van 500ml','€1,40','diy'],
  ['Fair squared - Arganolie 100 ML','€14,70','diy'],
  ['Feelgluck geurcompositie','€4,95','diy'],
  ['Feelkraft (feel kracht) geurcompositie','€4,95','diy'],
  ['Feelruhe (feelcalm) geurcompositie','€4,95','diy'],
  ['Gele Klei Poeder','€9,95','diy'],
  ['Glazen Fles met Dop - 100 ml','€2,46','diy'],
  ['Glazen fles met dop 500 ml','€3,25','diy'],
  ['Glazen potje met deksel 30 ml','€1,95','diy'],
  ['Glazen potje met deksel 60 ml','€1,95','diy',false],
  ['La Droguerie Ecologique zeepvlokken zonder kleurstof en parfum','€11,95','diy'],
  ['Natural Heroes - Kruidnagel Etherische Olie','€8,00','diy'],
  ['Natuurlijke Lekker Slapen olie intensief (5ml)','€7,95','diy'],
  // No plastic / onderweg
  ['Huski travel cup Duck Egg Blue','€14,95','no-plastic'],
  ['Huski travel cup Obsidian','€14,95','no-plastic'],
  ['Noten / havermelkzakjes - voor DIY notenmelk - 2 stuks','€8,45','no-plastic'],
  ['Retulp Urban Waterfles - Champagne Pink - 500 ml','€21,95','no-plastic'],
  ['Retulp Urban Waterfles - Forest Green - 500 ml','€21,95','no-plastic'],
  ['Retulp Urban Waterfles - Night Black - 500 ml','€21,95','no-plastic'],
  ['Aanmaakblokjes hout en was - 128 st.','€4,75','no-plastic',false],
  ['Bijenwasdoeken - Do-It-Yourself Kit','€14,90','no-plastic',false],
  ['Happy Soaps anti-Insect Bar - Citronella en Krachtige Munt','€8,99','no-plastic'],
  ['Maja de Bijenwasdoek','€6,95','no-plastic'],
  ['Memo - Tissues Recycled Extra Soft 100st.','€4,15','no-plastic',false],
  ['Oceanics - Bamboe Tandenborstelkoker','€5,50','no-plastic'],
  ['Retulp losse sportcap','€2,99','no-plastic'],
  ['Retulp Urban waterfles - Grannies Grey - 500 ml','€21,95','no-plastic'],
  ['Retulp Urban Waterfles - Night Black - 750ml','€23,95','no-plastic'],
  ['Tandenborstel case vloeibaar hout','€3,50','no-plastic'],
  ['The Eco Gang - Tandenstokers met flosdraad - Aloë Vera','€1,99','no-plastic'],
  ['Toilettas ongebleekt Katoen','€4,95','no-plastic'],
  // In Huis — exact names and prices from the current category listing
  ['Attitude - Douche reiniger parfumvrij en hypoallergeen','€4,85','in-huis'],
  ['Attitude - keukenreinigerspray','€4,60','in-huis'],
  ['Attitude - Speelgoed en oppervlakte reiniger','€6,00','in-huis'],
  ['Avocado Hugger','€8,49','in-huis'],
  ['Badkamer beker - Terracotta','€9,55','in-huis'],
  ['Bijenwas Theelichtjes set van 7 st. in alu cupje','€6,75','in-huis'],
  ['Bizz-bizz Bijenwasdoeken Rond - Set van 3 (Patchwork)','€16,50','in-huis'],
  ['Bizz-bizz Mini Bijenwasdoeken Rond - Set van 6 (Bio Katoen)','€6,25','in-huis'],
  ['Chinchilla Drogerballen 100 % Wol 6 stuks','€15,50','in-huis'],
  ['Citroentje vlekkenverwijderaar','€1,95','in-huis'],
  ['Dipam - Bijenwas Theelichtjes','€14,75','in-huis'],
  ['DIPAM Bijenwas Dompelkaars (F) ø 4.5 cm 30 cm.','€19,95','in-huis'],
  ['DIY mini-set natuurlijke kaarsen maken.','€5,50','in-huis'],
  ['DIY waxinelichtjes maken met 3 mini-weckpotjes.','€9,75','in-huis'],
  ['DIY waxinelichtjes maken met 6 mini-weckpotjes','€12,95','in-huis'],
  ['DIY-set natuurlijke kaarsen maken','€8,95','in-huis'],
  ['Doos met 7 bijenwaskaarsen + glazen houder (188 g)','€9,30','in-huis'],
  ['dr. Beckmann Ossengalzeep','€2,45','in-huis'],
  ['Ecodoo 3-in-1 Geconcentreerde Vaatwastabletten XL Bio','€14,95','in-huis',false],
  ['Ecodoo Vaatwasmachine Tabletten - Krachtig & Ecologisch Schoon','€6,95','in-huis'],
  ['Ecodoo Vaatwastabletten 3-in-1 Eco Geconcentreerd','€7,95','in-huis'],
  ['Foodhuggers Fresh Greens set van 5 voedsel afdekkers','€19,25','in-huis']
 ];
 let added=0;
 for(const [name,price,cat,stock] of additions){
  const found=catalog.find(p=>p.name.toLocaleLowerCase('nl')===name.toLocaleLowerCase('nl'));
  if(found){if(stock===false)found.stock=false;continue;}
  catalog.push({name,price,cat,stock:stock!==false});
  added++;
 }
 // Use the original category names and descriptions for the newly covered branches.
 Object.assign(categoryData,{
  'diy':{title:'DIY',intro:'Producten voor al je doe-het-zelf projecten met een natuurlijke en duurzame glans.',subs:['Boeken','DIY producten','DIY sets','DIY Natural Heroes']},
  'no-plastic':{title:'No plastic',intro:'Onze collectie biedt duurzame, volledig plasticvrije oplossingen voor onderweg en thuis. De producten zijn geselecteerd op kwaliteit, functionaliteit en bewuste materialen.',subs:['No Plastic','Onderweg','Verzorgingsproducten']},
  'in-huis':{title:'In Huis',intro:'Ontdek onze categorie In Huis met duurzame en eco-vriendelijke producten voor een bewuste leefomgeving. Hier vind je milieuvriendelijke oplossingen voor schoonmaken, wassen en het creëren van een prettige sfeer in huis.',subs:['Sale','Schoonmaken','Toilet','Tuin','Wassen in huis','Badkamer accessoires','Etherische Oliën','Geur in huis','Kaarsen','Keuken','Afwassen','Huisdieren']},
  'eten-drinken':{title:'Eten & Drinken',intro:'Ontdek producten om te bewaren, mee te nemen en van te genieten, met aandacht voor bewuste materialen en bijzondere streekproducten.',subs:['Bewaren en meenemen','Cadeau','Flessen en Bekers','Olie, azijn en smaakmakers','Streekproducten','Thee','Zoethoudertjes']}
 });
 Object.assign(subcategoryMatch,{
  'diy-producten':p=>/dispenser|dode zee zout|arganolie|geurcompositie|klei poeder|glazen fles|glazen potje|zeepvlokken|etherische olie|lekker slapen olie/i.test(p.name),
  'diy-sets':p=>/do-it-yourself|diy|zelf maken|set/i.test(p.name),
  'onderweg':p=>/huski|noten \/ havermelkzakjes|retulp|aanmaakblokjes|bijenwasdoeken|anti-insect bar|memo - tissues|oceanics|sportcap|tandenborstel case|tandenstokers|toilettas/i.test(p.name),
  'bewaren-en-meenemen':p=>/huggers|bijenwasdoek|noten \/ havermelkzakjes|tissues|bewaren/i.test(p.name),
  'flessen-en-bekers':p=>/huski|retulp|waterfles|sportcap|beker/i.test(p.name),
  'schoonmaken':p=>/attitude|reiniger|vlekkenverwijderaar|ossengalzeep/i.test(p.name),
  'wassen-in-huis':p=>/drogerballen|waspoeder|wasmiddel|ossengalzeep|vlekkenverwijderaar/i.test(p.name),
  'badkamer-accessoires':p=>/badkamer beker|dispenser/i.test(p.name),
  'kaarsen':p=>/bijenwas|kaars|waxinelicht/i.test(p.name),
  'keuken':p=>/avocado hugger|foodhuggers|bijenwasdoek|noten \/ havermelkzakjes/i.test(p.name),
  'afwassen':p=>/ecodoo.*vaatwas|vaatwastabletten/i.test(p.name),
  'geur-in-huis':p=>/geurcompositie|lekker slapen olie|etherische olie/i.test(p.name)
 });
 // Fill detail pages with specific, non-generic product information where source wording supports it.
 const detailCopy={
  'dispenser-voor-fles-van-500ml':['Een losse dispenserpomp voor een fles van 500 ml. Handig om vloeibare zeep, shampoo of een zelfgemaakte verzorgingsmix eenvoudig te doseren.','Geschikt als accessoire voor een hervulbare fles van 500 ml.','Plaats de pomp op een passende fles en reinig deze regelmatig.'],
  'fair-squared-arganolie-100-ml':['Arganolie van Fair Squared in een verpakking van 100 ml. Een veelzijdige plantaardige olie voor zelfgemaakte verzorgingsproducten en huid- of haarverzorging.','Een ingrediënt voor DIY-recepten en persoonlijke verzorging.','Gebruik volgens de aanwijzingen op de verpakking of het recept.'],
  'feelgluck-geurcompositie':['Een geurcompositie voor gebruik in DIY-projecten en geurtoepassingen.','Onderdeel van de Feel-serie geurcomposities.','Gebruik volgens de productinformatie en de aanwijzingen van de fabrikant.'],
  'feelkraft-feel-kracht-geurcompositie':['Een geurcompositie uit de Feel-serie voor creatieve DIY-toepassingen.','Geurcompositie Feelkraft.','Gebruik volgens de productinformatie en de aanwijzingen van de fabrikant.'],
  'feelruhe-feelcalm-geurcompositie':['Een geurcompositie uit de Feel-serie voor geurtoepassingen en DIY-projecten.','Geurcompositie Feelruhe.','Gebruik volgens de productinformatie en de aanwijzingen van de fabrikant.'],
  'gele-klei-poeder':['Gele klei in poedervorm, geschikt als ingrediënt voor zelfgemaakte verzorgingsproducten.','Een DIY-grondstof om te verwerken in een eigen recept.','Volg de verhoudingen en veiligheidsaanwijzingen van het gekozen recept.'],
  'glazen-fles-met-dop-100-ml':['Glazen fles van 100 ml met dop, voor het bewaren van zelfgemaakte vloeibare producten.','Een herbruikbare glazen verpakking voor DIY-projecten.','Reinig de fles voor het eerste gebruik en laat volledig drogen.'],
  'glazen-fles-met-dop-500-ml':['Glazen fles van 500 ml met dop, voor het bewaren van zelfgemaakte vloeibare producten.','Een herbruikbare glazen verpakking voor DIY-projecten.','Reinig de fles voor het eerste gebruik en laat volledig drogen.'],
  'glazen-potje-met-deksel-30-ml':['Glazen potje van 30 ml met deksel. Geschikt voor het bewaren van kleine hoeveelheden zelfgemaakte balsem of crème.','Compacte herbruikbare verpakking voor DIY-projecten.','Reinig het potje voor gebruik en laat volledig drogen.'],
  'glazen-potje-met-deksel-60-ml':['Glazen potje van 60 ml met deksel. Geschikt voor het bewaren van kleine hoeveelheden zelfgemaakte verzorgingsproducten.','Herbruikbare glazen verpakking.','Reinig het potje voor gebruik en laat volledig drogen.'],
  'la-droguerie-ecologique-zeepvlokken-zonder-kleurstof-en-parfum':['Zeepvlokken van La Droguerie Ecologique, zonder kleurstof en parfum. Een basisproduct voor verschillende huishoudelijke DIY-toepassingen.','Zeepvlokken zonder toegevoegde kleurstof of parfum.','Volg de aanwijzingen op de verpakking voor de gewenste toepassing.'],
  'natural-heroes-kruidnagel-etherische-olie':['Etherische kruidnagelolie van Natural Heroes. Een ingrediënt voor geur- en DIY-toepassingen.','Etherische olie van Natural Heroes.','Gebruik uitsluitend volgens de aanwijzingen van de fabrikant.'],
  'natuurlijke-lekker-slapen-olie-intensief-5ml':['Een intensieve oliecompositie in een flesje van 5 ml, bedoeld voor geurtoepassingen.','Klein formaat voor een geurproduct uit het assortiment.','Gebruik volgens de aanwijzingen op de verpakking.'],
  'huski-travel-cup-duck-egg-blue':['De Huski travel cup in Duck Egg Blue is een herbruikbare beker voor onderweg.','Verkrijgbaar in de kleur Duck Egg Blue.','Reinig voor en na gebruik volgens de aanwijzingen van de fabrikant.'],
  'huski-travel-cup-obsidian':['De Huski travel cup in Obsidian is een herbruikbare beker voor onderweg.','Verkrijgbaar in de kleur Obsidian.','Reinig voor en na gebruik volgens de aanwijzingen van de fabrikant.'],
  'noten-havermelkzakjes-voor-diy-notenmelk-2-stuks':['Set van twee zakjes om zelf notenmelk of havermelk te maken.','Herbruikbare zakjes voor een DIY-keukenproject.','Reinig na gebruik volgens de productinstructies.'],
  'retulp-urban-waterfles-champagne-pink-500-ml':['Retulp Urban waterfles van 500 ml in Champagne Pink.','Herbruikbare waterfles voor dagelijks gebruik.','Reinig volgens de aanwijzingen van de fabrikant.'],
  'retulp-urban-waterfles-forest-green-500-ml':['Retulp Urban waterfles van 500 ml in Forest Green.','Herbruikbare waterfles voor dagelijks gebruik.','Reinig volgens de aanwijzingen van de fabrikant.'],
  'retulp-urban-waterfles-night-black-500-ml':['Retulp Urban waterfles van 500 ml in Night Black.','Herbruikbare waterfles voor dagelijks gebruik.','Reinig volgens de aanwijzingen van de fabrikant.'],
  'avocado-hugger':['Een herbruikbare avocado-bewaarhulp om een aangesneden avocado af te dekken.','Een praktisch alternatief voor wegwerpfolie.','Reinig na gebruik volgens de aanwijzingen van de fabrikant.'],
  'badkamer-beker-terracotta':['Badkamerbeker in de kleur Terracotta. Een praktisch accessoire voor de wastafel of badkamer.','Badkameraccessoire in terracottakleur.','Reinig met een zachte doek.'],
  'chinchilla-drogerballen-100-wol-6-stuks':['Set van zes drogerballen van 100% wol.','Wollen drogerballen voor gebruik in de wasdroger.','Volg de gebruiksinstructies van de fabrikant.'],
  'citroentje-vlekkenverwijderaar':['Citroentje vlekkenverwijderaar voor het behandelen van vlekken in textiel.','Compacte vlekkenverwijderaar voor de was.','Test bij kwetsbare stoffen eerst op een onopvallende plek en volg het etiket.'],
  'dr-beckmann-ossengalzeep':['Ossengalzeep van Dr. Beckmann voor het voorbehandelen van wasgoed.','Vlekkenzeep voor huishoudelijk gebruik.','Volg de aanwijzingen op de verpakking en test kwetsbare stoffen eerst.'],
  'foodhuggers-fresh-greens-set-van-5-voedsel-afdekkers':['Set van vijf Food Huggers Fresh Greens voedselafdekkers.','Herbruikbare afdekkers om voedsel vers te houden.','Reinig volgens de aanwijzingen van de fabrikant.']
 };
 const slug=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 for(const [key,[desc,sub,usage]] of Object.entries(detailCopy)){
  const name=catalog.find(p=>slug(p.name)===key)?.name;
  if(name&&!details[key])details[key]={name,desc,sub,usage,delivery:'1-2 werkdagen',points:''};
 }
 window.__vinDocExtendedCount=added;
})();
/* Exact product-page metadata checked against the live product pages. */
Object.assign(details,{
 'huski-travel-cup-duck-egg-blue':{
  name:'Huski travel cup Duck Egg Blue',price:'€14,95',model:'travel cup',brand:'Huski Home',delivery:'1-2 werkdagen',points:'15',
  desc:'Een duurzame reisbeker van Huski Home. Voor deze beker worden rijstschillen hergebruikt als grondstof voor een alternatief voor plastic. De beker heeft een inhoud van 400 ml.',
  sub:'Dubbelwandig en geïsoleerd: warme dranken blijven minimaal 90 minuten warm en koude dranken langer koel. De beker heeft een lekvrije deksel met antislip en is vrij van melamine, BPA en siliconen.',
  usage:'Gebruik voor warme of koude dranken. Reinig de beker volgens de aanwijzingen van de fabrikant.'
 },
 'dispenser-voor-fles-van-500ml':{
  name:'Dispenser voor fles van 500ml',price:'€1,40',model:'pompje voor fles van 500ml',brand:'Fair Squared',delivery:'1-2 werkdagen',points:'1',
  desc:'Praktische, herbruikbare zeepdispenser voor de glazen fles van 500 ml. De dispenser is het pompje met bijpassende schroefdraad dat op de fles wordt gedraaid.',
  sub:'Een herbruikbaar pomphulpstuk. Het pompje is van plastic, maar kan opnieuw worden gebruikt zodat je de fles kunt blijven navullen.',
  usage:'Draai de dispenser op een passende glazen fles van 500 ml en druk op de pomp om de vloeistof te doseren.'
 },
 'attitude-badkamer-en-wc-reiniger-anti-kalk':{
  name:'Attitude - Badkamer en WC reiniger anti kalk',price:'€5,00',model:'800 ml',brand:'Attitude',delivery:'1-2 werkdagen',points:'5',
  desc:'Badkamerreiniger van Attitude voor douche- en toiletruimtes. De formule is hypoallergeen en is bedoeld om oppervlakken te reinigen zonder strepen achter te laten.',
  sub:'Geschikt voor verschillende soorten tegels. De formule bevat geen chloor of fosfaten en gebruikt oppervlakte-actieve stoffen op basis van caprylyl glucoside en myristyl glucoside. Controleer altijd de ingrediënten op de verpakking.',
  usage:'Spray op het te reinigen oppervlak, volg de aanwijzingen op de verpakking en spoel of neem af zoals aangegeven. Test bij kwetsbare materialen eerst op een onopvallende plek.'
 }
});

/* Additional products whose individual pages and prices were checked on the live shop. */
const verifiedProductUpdates=[
 ['Marius Fabre - Savon de Marseille met olijfolie - ovaal','€7,95','natuurlijke-zeep'],
 ['Werfzeep Boszeep','€7,95','natuurlijke-zeep'],
 ['Bijenwasdinerkaars 23 cm','€6,50','in-huis'],
 ['Dipam - Bijenwas theelichtje','€0,95','in-huis'],
 ['Ben & Anna Tandenpasta Black','€6,95','persoonlijke-verzorging'],
 ['Werfzeep Ylang Ylang','€8,45','natuurlijke-zeep'],
 ['Natuurlijk natuurspons','€7,85','persoonlijke-verzorging']
];
for(const [name,price,cat] of verifiedProductUpdates){
 const found=catalog.find(p=>p.name.toLowerCase()===name.toLowerCase());
 if(found){found.price=price;found.cat=cat;}
 else catalog.push({name,price,cat,stock:true});
}
const verifiedSlug=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
Object.assign(details,{
 'marius-fabre-savon-de-marseille-met-olijfolie-ovaal':{
  name:'Marius Fabre - Savon de Marseille met olijfolie - ovaal',price:'€7,95',model:'ovaal 150gr',brand:'Marius Fabre',delivery:'1-2 werkdagen',points:'8',
  desc:'Klassieke Savon de Marseille met olijfolie, afkomstig uit de regio Marseille. De zeep bevat geen toegevoegde kleurstoffen of parfum en is gemaakt volgens de traditionele Marseille-methode.',
  sub:'Het ovale blok van 150 gram is makkelijk vast te houden. Het herkenningsteken van de Union des Professionnels du Savon de Marseille staat voor productie met plantaardige oliën in de traditionele regio.',
  usage:'Gebruik als hand- of lichaamszeep en spoel na het wassen af.'
 },
 'werfzeep-boszeep':{
  name:'Werfzeep Boszeep',price:'€7,95',model:'Werfzeep Boszeep',brand:'Werfzeep',delivery:'1-2 werkdagen',points:'8',
  desc:'Boszeep van Werfzeep, geïnspireerd op het Wickenburghse bos. De zeep combineert hydrolaten van grove den en zilverspar met extracten van onder andere hazelaar, es, braamblad en ginkgo biloba.',
  sub:'Een aardse, frisse zeep met dennen- en sparrengeur. De zeep wordt ambachtelijk gemaakt met plantaardige oliën en botanische ingrediënten.',
  usage:'Schuim de zeep op met water en spoel na gebruik af.'
 },
 'bijenwasdinerkaars-23-cm':{
  name:'Bijenwasdinerkaars 23 cm',price:'€6,50',model:'kaars',brand:'',delivery:'1-2 werkdagen',points:'6',
  desc:'Een dinerkaars van bijenwas met een natuurlijke honinggeur. Bijenwas heeft van nature een warme okergele kleur en brandt doorgaans langer dan veel paraffinekaarsen.',
  sub:'Gemaakt van natuurlijke bijenwas en geschikt als sfeervolle kaars voor in huis.',
  usage:'Plaats in een passende, stabiele kandelaar. Laat een brandende kaars nooit onbeheerd achter.'
 },
 'dipam-bijenwas-theelichtje':{
  name:'Dipam - Bijenwas theelichtje',price:'€0,95',model:'1 st.',brand:'Dipam',delivery:'1-2 werkdagen',points:'1',
  desc:'Theelichtje van 100% bijenwas. Dipam maakt producten van bijenwas met aandacht voor grondstoffen en verpakkingsmaterialen.',
  sub:'Bijenwas is een natuurlijke grondstof. De theelichtjes branden doorgaans langer en produceren weinig rook en roet bij correct gebruik.',
  usage:'Plaats in een geschikte theelichthouder op een hittebestendige ondergrond. Laat een brandend kaarsje nooit onbeheerd achter.'
 },
 'ben-anna-tandenpasta-black':{
  name:'Ben & Anna Tandenpasta Black',price:'€6,95',model:'tandenpasta-black',brand:'Ben&Anna',delivery:'1-2 werkdagen',points:'7',
  desc:'Zwarte tandpasta van Ben & Anna met actieve kool, duindoorn, kamille en natuurlijke munt. De formule is vegan.',
  sub:'De formule bevat onder meer gehydrateerde silica, xylitol, calciumhydroxyapatiet en bamboe-houtskoolpoeder.',
  usage:'Gebruik een kleine hoeveelheid op de tandenborstel en volg de gebruiksaanwijzingen op de verpakking.'
 },
 'werfzeep-ylang-ylang':{
  name:'Werfzeep Ylang Ylang',price:'€8,45',model:'100 gr',brand:'Werfzeep',delivery:'1-2 werkdagen',points:'8',
  desc:'Handgemaakte Werfzeep met ylang-ylang, palmarosa en roosgeranium. De zeep schuimt romig en heeft een bloemige, zoete geur.',
  sub:'Biologisch, vegan en palmolievrij. De formule bevat plantaardige oliën, cacaoboter, etherische oliën en vanille-extract.',
  usage:'Schuim de zeep op met water en spoel na gebruik af.'
 },
 'natuurlijk-natuurspons':{
  name:'Natuurlijk natuurspons',price:'€7,85',model:'11 cm',brand:'Croll & Denecke',delivery:'1-2 werkdagen',points:'8',
  desc:'Een natuurlijke spons van ongeveer 11 cm. Natuurlijke sponzen nemen veel water op, voelen zacht aan en geven het water gemakkelijk weer af.',
  sub:'De spons heeft een volledig open vezelstructuur. De cadeauverpakking is biologisch afbreekbaar.',
  usage:'Niet in aanraking brengen met kokend water. Indien nodig wassen in een waszak op het wolprogramma.'
 }
});
