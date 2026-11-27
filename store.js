/* ===== Store partagé du prototype =====
   Catalogue (simulation Shopify), règles de commission du programme,
   prescriptions persistées (localStorage) pour relier les écrans entre eux. */
(function(){
  "use strict";

  var I = function(n){ return "img/" + n + ".jpg"; };

  /* ---------- Règles du programme (définies par la marque) ---------- */
  var RULES = {
    defaultRate: 8,                         /* % du HT */
    collectionRates: { "Packs": 10 },       /* surcharge par collection */
    clientDiscount: 10,                     /* % de remise via code / lien */
    vat: 5.5,                               /* TVA compléments alimentaires */
    payoutMin: 50                           /* seuil de demande de paiement ($) */
  };

  /* ---------- Saveurs (visuels de la marque) ---------- */
  var FLAVORS = {
    chocolat:{ nm:"Chocolat", img:I("s-chocolat") }, vanille:{ nm:"Vanille", img:I("s-vanille") },
    fraise:{ nm:"Fraise", img:I("s-fraise") }, cookie:{ nm:"Chocolat cookie", img:I("s-cookie") },
    caramel:{ nm:"Caramel salé pécan", img:I("s-caramel") }, nature:{ nm:"Nature", img:I("s-nature") },
    peche:{ nm:"Pêche hibiscus", img:I("s-peche-hibiscus") }, pasteque:{ nm:"Pastèque", img:I("s-pasteque") },
    citron:{ nm:"Citron", img:I("s-citron") }, fruits:{ nm:"Fruits des bois", img:I("s-fruits-bois") },
    matcha:{ nm:"Matcha latte", img:I("s-matcha-latte") }, dchoco:{ nm:"Double chocolat", img:I("s-double-choco") },
    passion:{ nm:"Pêche passion", img:I("s-peche-passion") }, myrtille:{ nm:"Myrtille", img:I("s-myrtille") }
  };

  /* ---------- Catalogue Nutrimuscle (prix standards indicatifs, plus petit format) ---------- */
  var PRODUCTS = [
    { id:"whey-isolate", name:"Whey Native Isolate", size:"1 kg", price:65.95, img:I("whey-isolate"), col:"Muscle & performance", isNew:false, stock:true, pop:99, date:3,
      fl:["chocolat","vanille","nature"], rate:12,
      desc:"100 % isolat de whey native, issue du lait frais et microfiltrée à froid. La référence Nutrimuscle pour la sèche, la définition et la récupération.",
      pitch:["Jusqu'à 24 g de protéines par portion","Renforcée en lactase pour une meilleure digestion","Fabriquée en France, dans l'usine Nutrimuscle"] },
    { id:"protimuscle", name:"Whey Native Protimuscle®", size:"1 kg", price:39.95, img:I("protimuscle"), col:"Muscle & performance", isNew:false, stock:true, pop:97, date:2,
      fl:["chocolat","vanille","fraise","cookie","caramel"],
      desc:"Le mélange 50 % whey native et 50 % caséine micellaire : une diffusion rapide puis prolongée des acides aminés. La protéine polyvalente du quotidien.",
      pitch:["23 g de protéines par portion","Double diffusion : rapide et prolongée","Idéale en collation pour la satiété"] },
    { id:"caseine", name:"Isolat de Caséine Micellaire Native", size:"1 kg", price:54.95, img:I("caseine"), col:"Muscle & performance", isNew:false, stock:true, pop:84, date:1,
      fl:["chocolat","vanille"],
      desc:"Une protéine à diffusion lente, pionnière chez Nutrimuscle, pour nourrir le muscle pendant la nuit.",
      pitch:["Diffusion lente sur plusieurs heures","À prendre le soir, avant le coucher","Texture onctueuse"] },
    { id:"peptopro", name:"PeptoPro® Hydrolysat de Caséine", size:"350 g", price:39.95, img:I("peptopro"), col:"Récupération", isNew:false, stock:true, pop:70, date:1,
      desc:"Un hydrolysat de caséine breveté, assimilé très rapidement, pour les sportifs d'endurance et les efforts longs.",
      pitch:["Assimilation ultra rapide","Pendant et après l'effort","Ingrédient breveté PeptoPro®"] },
    { id:"collagene-peptan", name:"Collagène Peptides Peptan®", size:"120 gélules", price:24.95, img:I("collagene-peptan"), col:"Articulations", isNew:false, stock:true, pop:93, date:4,
      desc:"Des peptides de collagène Peptan® pour soutenir les tendons, les articulations et la peau des sportifs.",
      pitch:["Collagène breveté Peptan®","Pour tendons et articulations sollicités","Cure de 1 mois minimum"] },
    { id:"collagene-2", name:"Collagène 2 (Colartix®)", size:"120 gélules", price:29.95, img:I("collagene-2"), col:"Articulations", isNew:false, stock:true, pop:78, date:2,
      desc:"Un collagène de type 2 associé à l'acide hyaluronique, spécifique au cartilage.",
      pitch:["Cible le cartilage","Complément du collagène Peptan®","Faible dose quotidienne"] },
    { id:"kombucha", name:"Clear Collagen Kombucha", size:"200 g", price:34.95, img:I("kombucha"), col:"Articulations", isNew:true, stock:true, pop:88, date:9,
      fl:["peche","passion","myrtille"],
      desc:"Une boisson claire et rafraîchissante au collagène et au kombucha, à boire tout au long de la journée.",
      pitch:["Texture claire, pas lactée","Collagène et kombucha","Nouveauté de la gamme"] },
    { id:"bcaa", name:"BCAA 4.1.1", size:"120 gélules", price:17.95, img:I("bcaa"), col:"Récupération", isNew:false, stock:true, pop:76, date:1,
      desc:"Des acides aminés branchés au ratio 4.1.1, riche en leucine, pour la récupération musculaire.",
      pitch:["Ratio 4.1.1 riche en leucine","Autour de l'entraînement","En gélules, sans arôme"] },
    { id:"beta-alanine", name:"Bêta-Alanine Carnosyn®", size:"120 gélules", price:19.95, img:I("beta-alanine"), col:"Énergie & endurance", isNew:true, stock:true, pop:86, date:8,
      desc:"La bêta-alanine brevetée Carnosyn® pour repousser la fatigue sur les efforts intenses et répétés.",
      pitch:["Ingrédient breveté Carnosyn®","Efforts intenses et répétés","En cure de plusieurs semaines"] },
    { id:"electrolytes", name:"Essential Electrolytes", size:"200 g", price:22.95, img:I("electrolytes"), col:"Énergie & endurance", isNew:true, stock:true, pop:80, date:7,
      fl:["pasteque","citron","fruits"],
      desc:"Un mélange d'électrolytes pour s'hydrater pendant les séances longues et par forte chaleur.",
      pitch:["Sodium, potassium, magnésium","Pendant l'effort","Sans sucre ajouté"] },
    { id:"taurine", name:"Taurine", size:"120 gélules", price:14.95, img:I("taurine"), col:"Énergie & endurance", isNew:false, stock:true, pop:62, date:1,
      desc:"La taurine en gélules, pour l'endurance et la concentration à l'entraînement.",
      pitch:["Avant l'entraînement","Sans caféine","Format gélules"] },
    { id:"multivit-max", name:"Multivitamines Max", size:"30 gélules", price:19.95, img:I("multivit-max"), col:"Santé & équilibre", isNew:false, stock:true, pop:82, date:2,
      desc:"Un complexe complet de vitamines et minéraux dosé pour les besoins accrus des sportifs.",
      pitch:["Dosages adaptés aux sportifs","Une prise par jour","Formes hautement assimilables"] },
    { id:"magnesium", name:"Citrate de Magnésium", size:"120 gélules", price:16.95, img:I("magnesium"), col:"Santé & équilibre", isNew:false, stock:true, pop:79, date:2,
      desc:"Un magnésium bien toléré pour réduire la fatigue et soutenir la fonction musculaire.",
      pitch:["Forme citrate, bien tolérée","Fatigue et crampes","Le soir, au dîner"] },
    { id:"vitamine-c", name:"Vitamine C Quali®-C", size:"150 g", price:17.95, img:I("vitamine-c"), col:"Santé & équilibre", isNew:false, stock:true, pop:60, date:1,
      desc:"Une vitamine C de qualité Quali®-C, fabriquée en Europe, pour l'immunité.",
      pitch:["Qualité Quali®-C","Immunité en période chargée","En poudre, à doser"] },
    { id:"zinc", name:"Zinc Ultimine™", size:"30 gélules", price:9.95, img:I("zinc"), col:"Santé & équilibre", isNew:false, stock:true, pop:58, date:1,
      desc:"Un zinc hautement assimilable, pour l'immunité et la récupération.",
      pitch:["Forme Ultimine™ assimilable","Petit prix d'entrée","Une gélule par jour"] },
    { id:"lactium", name:"Lactium®", size:"60 gélules", price:24.95, img:I("lactium"), col:"Sommeil & stress", isNew:false, stock:true, pop:74, date:3,
      desc:"Un peptide de lait breveté pour mieux gérer le stress et retrouver un sommeil de qualité.",
      pitch:["Ingrédient breveté Lactium®","Stress et endormissement","Sans accoutumance"] },
    { id:"overnight-oats", name:"Overnight Oats", size:"600 g", price:19.95, img:I("overnight-oats"), col:"Nutrition", isNew:true, stock:true, pop:83, date:6,
      fl:["chocolat","matcha"],
      desc:"Un petit-déjeuner protéiné à base d'avoine, à préparer la veille au soir.",
      pitch:["Prêt au réveil","Riche en protéines et en fibres","Avoine d'origine France"] },
    { id:"creme-riz", name:"Crème de riz", size:"1,7 kg", price:21.95, img:I("creme-riz"), col:"Nutrition", isNew:false, stock:false, pop:72, date:1,
      desc:"Des glucides digestes à cuisson rapide, la base des repas autour de l'entraînement.",
      pitch:["Glucides digestes","Cuisson en 2 minutes","Sans gluten"] },
    { id:"crispy-bar", name:"Protein Crispy Bar (pack of 4)", size:"4 × 50 g", price:11.95, img:I("crispy-bar"), col:"Nutrition", isNew:true, stock:true, pop:81, date:10,
      fl:["dchoco"],
      desc:"Une barre protéinée croustillante, idéale en collation nomade.",
      pitch:["Croustillante","Collation nomade","Faible en sucres"] },
    { id:"pack-hyrox", name:"Pack Hyrox", size:"Pack", price:119.90, img:I("pack-hyrox"), col:"Packs", isNew:true, stock:true, pop:90, date:9,
      desc:"La sélection Nutrimuscle pensée pour les exigences de l'Hyrox : énergie, endurance et récupération.",
      pitch:["Soutien énergétique et musculaire","Pour les efforts intenses et répétés","Composé par les experts Nutrimuscle"] },
    { id:"pack-powerlifting", name:"Pack Powerlifting", size:"Pack", price:129.90, img:I("pack-powerlifting"), col:"Packs", isNew:false, stock:true, pop:77, date:4,
      desc:"Force, puissance et explosivité : le pack des athlètes de force.",
      pitch:["Force et puissance","Pré, intra et post training","Pour haltérophiles et powerlifters"] },
    { id:"pack-combat", name:"Pack Sport de combat", size:"Pack", price:119.90, img:I("pack-combat"), col:"Packs", isNew:false, stock:true, pop:75, date:3,
      desc:"Le pack inspiré de la routine des combattants Nutrimuscle, pour l'explosivité et la récupération.",
      pitch:["Explosivité et cardio","Récupération entre les rounds","Routine des athlètes NM"] },
    { id:"pack-articulations", name:"Pack Articulations Performance", size:"Pack", price:79.90, img:I("pack-articulations"), col:"Packs", isNew:false, stock:true, pop:73, date:2,
      desc:"Collagène, acides aminés et soutien articulaire pour les sportifs qui sollicitent leurs articulations.",
      pitch:["Tendons et cartilage","Cure complète","Sports à impact"] },
    { id:"pack-sommeil", name:"Pack Sommeil & Récupération", size:"Pack", price:59.90, img:I("pack-sommeil"), col:"Packs", isNew:false, stock:true, pop:71, date:2,
      desc:"Lactium®, magnésium et caséine : tout pour bien dormir et mieux récupérer.",
      pitch:["Endormissement et qualité du sommeil","Récupération nocturne","Routine du soir simple"] }
  ];
  var COLLECTIONS = ["Muscle & performance","Récupération","Articulations","Énergie & endurance","Santé & équilibre","Sommeil & stress","Nutrition","Packs"];

  function product(id){
    for(var i = 0; i < PRODUCTS.length; i++){ if(PRODUCTS[i].id === id){ return PRODUCTS[i]; } }
    return null;
  }
  function productByName(nm){
    for(var i = 0; i < PRODUCTS.length; i++){ if(PRODUCTS[i].name === nm){ return PRODUCTS[i]; } }
    return null;
  }
  function rate(p){
    if(p.rate){ return p.rate; }
    if(RULES.collectionRates[p.col]){ return RULES.collectionRates[p.col]; }
    return RULES.defaultRate;
  }
  /* Le client paie le prix remisé : la commission se calcule sur ce HT */
  function clientPrice(p){ return p.price * (1 - RULES.clientDiscount / 100); }
  function ht(ttc){ return ttc / (1 + RULES.vat / 100); }
  function commission(p, qty){ return ht(clientPrice(p)) * rate(p) / 100 * (qty || 1); }
  function fmt(n){
    var neg = n < 0, s = Math.abs(n).toFixed(2).split(".");
    return (neg ? "−" : "") + "$" + s[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",") + "." + s[1];
  }

  /* ---------- Prescriptions persistées ---------- */
  var KEY = "smb_proto_presc_nm2";
  var SEED = [
    { id:"recup-training", name:"Post-Training Recovery", date:"Créée le 8 juillet 2026", status:"active",
      items:[{id:"protimuscle", qt:1, fl:"chocolat"},{id:"bcaa", qt:1},{id:"magnesium", qt:1}], note:"",
      clics:412, paniers:58, ventes:23, ca:1486 },
    { id:"prise-de-muscle", name:"Muscle Gain Stack", date:"Créée le 2 juillet 2026", status:"active",
      items:[{id:"whey-isolate", qt:1, fl:"vanille"},{id:"overnight-oats", qt:1, fl:"chocolat"},{id:"multivit-max", qt:1}], note:"",
      clics:298, paniers:41, ventes:15, ca:1312 },
    { id:"decouverte", name:"Discovery Selection", date:"Créée le 20 juin 2026", status:"off",
      items:[{id:"crispy-bar", qt:1, fl:"dchoco"},{id:"zinc", qt:1}], note:"",
      clics:186, paniers:19, ventes:8, ca:179 },
    { id:"prepa-hyrox", name:"Hyrox Prep", date:"Créée le 1 juin 2026", status:"off",
      items:[{id:"pack-hyrox", qt:1},{id:"electrolytes", qt:2, fl:"pasteque"}], note:"",
      clics:534, paniers:72, ventes:31, ca:4950 }
  ];
  function load(){
    try{
      var raw = localStorage.getItem(KEY);
      if(raw){ return JSON.parse(raw); }
    }catch(e){}
    return JSON.parse(JSON.stringify(SEED));
  }
  function save(list){ try{ localStorage.setItem(KEY, JSON.stringify(list)); }catch(e){} }
  function all(){ return load(); }
  function get(id){
    var l = load();
    for(var i = 0; i < l.length; i++){ if(l[i].id === id){ return l[i]; } }
    return null;
  }
  function slug(s){
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "prescription";
  }
  function uniqueId(base){
    var l = load(), id = base, n = 2;
    var exists = function(x){ return l.some(function(p){ return p.id === x; }); };
    while(exists(id)){ id = base + "-" + n; n++; }
    return id;
  }
  function upsert(p){
    var l = load(), found = false;
    for(var i = 0; i < l.length; i++){ if(l[i].id === p.id){ l[i] = p; found = true; } }
    if(!found){ l.unshift(p); }
    save(l);
    return p;
  }
  function create(name, items, note){
    var p = { id:uniqueId(slug(name)), name:name, date:"Créée le 16 juillet 2026", status:"active",
      items:items || [], note:note || "", clics:0, paniers:0, ventes:0, ca:0 };
    return upsert(p);
  }
  function remove(id){ save(load().filter(function(p){ return p.id !== id; })); }
  function addItem(id, pid){
    var p = get(id); if(!p){ return null; }
    var it = p.items.filter(function(x){ return x.id === pid; })[0];
    var pr = product(pid);
    if(it){ it.qt++; } else { p.items.push({ id:pid, qt:1, fl:(pr && pr.fl) ? pr.fl[0] : undefined }); }
    return upsert(p);
  }
  function url(p){ return "nutrimuscle.com/r/marie/" + p.id; }
  function cartTotal(items){
    var t = 0; items.forEach(function(it){ var pr = product(it.id); if(pr){ t += pr.price * it.qt; } });
    return t;
  }
  function cartCommission(items){
    var t = 0; items.forEach(function(it){ var pr = product(it.id); if(pr){ t += commission(pr, it.qt); } });
    return t;
  }
  function reset(){ try{ localStorage.removeItem(KEY); }catch(e){} }

  /* Navigation vers un écran hors liste (paramètres d'URL) */
  function go(u){
    try{ if(window.top !== window.self){ window.top.postMessage({ goUrl:u }, "*"); return; } }catch(e){}
    window.location.href = u;
  }

  window.SMB = {
    RULES:RULES, PRODUCTS:PRODUCTS, FLAVORS:FLAVORS, COLLECTIONS:COLLECTIONS,
    BRAND:{ app:"NM Squad", brand:"Nutrimuscle", code:"MARIE-NM10", shop:"nutrimuscle.com" }, product:product, productByName:productByName,
    rate:rate, clientPrice:clientPrice, ht:ht, commission:commission, fmt:fmt,
    all:all, get:get, upsert:upsert, create:create, remove:remove, addItem:addItem,
    url:url, cartTotal:cartTotal, cartCommission:cartCommission, reset:reset, go:go
  };
})();
