/* Sama Boutique — version 1 (données sur le téléphone) */
{
// ---------- Outils ----------
const I={
 vol:'M11 5 6 9H2v6h4l5 4V5zM15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14',
 store:'M3 9l1.5-5h15L21 9M4 9v11h16V9M3 9h18M9 20v-6h6v6',
 history:'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2',
 users:'M16 20v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 20v-1a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',
 box:'M21 8l-9-5-9 5v8l9 5 9-5zM3 8l9 5 9-5M12 13v8',
 chart:'M3 3v18h18M8 17v-6M13 17V7M18 17v-4',
 credit:'M14 20a6 6 0 0 0-12 0M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8M16 12h6v8h-6zM16 15h6',
 receipt:'M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2zM9 8h6M9 12h6M9 16h3',
 out:'M7 17L17 7M8 7h9v9',
 inn:'M17 7L7 17M16 17H7V8',
 wallet:'M3 7h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12M16 14h.01',
 shield:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
 plus:'M12 5v14M5 12h14', minus:'M5 12h14', x:'M6 6l12 12M18 6L6 18',
 more:'M5 12h.01M12 12h.01M19 12h.01',
 logout:'M9 21H5V3h4M16 17l5-5-5-5M21 12H9',
 cloud:'M7 18h10a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.5 3.5 0 0 0 7 18z',
 back:'M21 12H9M13 6l-6 6 6 6',
 phone:'M7 2h10v20H7zM11 18h2',
 alert:'M12 3l10 18H2zM12 10v4M12 18h.01',
 user:'M20 21a8 8 0 0 0-16 0M12 13a5 5 0 1 0 0-10 5 5 0 0 0 0 10',
 edit:'M4 20h4L20 8l-4-4L4 16zM14 6l4 4',
 card:'M2 6h20v12H2zM2 10h20M6 15h4',
 chat:'M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.2A8 8 0 1 1 21 12zM8 12h.01M12 12h.01M16 12h.01',
 cash:'M2 6h20v12H2zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6M6 9v.01M18 15v.01'
};
const ic=(n,s=22)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const $=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nf=new Intl.NumberFormat('fr-FR');
const fmt=n=>nf.format(Math.round(n||0))+' F';
const num=s=>{const n=parseInt(String(s||'').replace(/\D/g,''),10);return isNaN(n)?0:n};
const uid=()=>{if(crypto.randomUUID)return crypto.randomUUID();const b=crypto.getRandomValues(new Uint8Array(16));b[6]=b[6]&15|64;b[8]=b[8]&63|128;const h=[...b].map(x=>x.toString(16).padStart(2,'0')).join('');return `${h.slice(0,8)}-${h.slice(8,12)}-${h.slice(12,16)}-${h.slice(16,20)}-${h.slice(20)}`};
const sum=(a,f)=>a.reduce((s,x)=>s+(typeof f==='function'?f(x):x[f]||0),0);
const pad=n=>String(n).padStart(2,'0');
const dkey=t=>{const d=new Date(t);return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())};
const today=()=>dkey(Date.now());
const hm=t=>{const d=new Date(t);return pad(d.getHours())+':'+pad(d.getMinutes())};
const when=t=>new Date(t).toLocaleString('fr-FR',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
// Téléphones : enregistrés au format international sans « + » (ex. 221771234567). Indicatifs : UIT-T E.164.
const COUNTRIES=[['221','Sénégal'],['223','Mali'],['224','Guinée'],['225','Côte d’Ivoire'],['226','Burkina Faso'],['227','Niger'],['228','Togo'],['229','Bénin'],['222','Mauritanie'],['220','Gambie'],['245','Guinée-Bissau'],['238','Cap-Vert'],['237','Cameroun'],['235','Tchad'],['236','Centrafrique'],['241','Gabon'],['242','Congo'],['243','RD Congo'],['240','Guinée équatoriale'],['250','Rwanda'],['257','Burundi'],['253','Djibouti'],['261','Madagascar'],['269','Comores'],['230','Maurice'],['212','Maroc'],['213','Algérie'],['216','Tunisie'],['234','Nigeria'],['233','Ghana'],['231','Libéria'],['232','Sierra Leone'],['33','France'],['32','Belgique'],['41','Suisse'],['352','Luxembourg'],['39','Italie'],['34','Espagne'],['351','Portugal'],['49','Allemagne'],['44','Royaume-Uni'],['1','États-Unis / Canada'],['971','Émirats arabes unis'],['966','Arabie saoudite'],['90','Turquie'],['86','Chine']];
const CC=()=>(typeof db!=='undefined'&&db&&db.shop&&db.shop.cc)||(typeof ob!=='undefined'&&ob.cc)||'221';
const fullPhone=p=>/^[37]\d{8}$/.test(String(p||''))?'221'+p:String(p||'');
const splitCC=p=>{p=fullPhone(p);const c=COUNTRIES.map(x=>x[0]).sort((a,b)=>b.length-a.length).find(c=>p.startsWith(c));return c?[c,p.slice(c.length)]:['',p]};
const fmtPhone=p=>{if(!p)return'';const [c,n]=splitCC(p);const loc=c==='221'?n.replace(/^(\d{2})(\d{3})(\d{2})(\d{2})$/,'$1 $2 $3 $4'):n.replace(/\B(?=(\d{2})+$)/g,' ');return c===CC()?loc:'+'+(c?c+' ':'')+loc};
const phEx=()=>CC()==='221'?'77 123 45 67':'';
const phErr=()=>`Numéro incorrect.${CC()==='221'?' Exemple : 77 123 45 67.':''} Numéro d’un autre pays : choisissez d’abord le pays dans la liste.`;
const PH_HINT='<p class="note" style="margin-top:-6px">Numéro d’un autre pays : changez le pays au-dessus du numéro.</p>';
const ccOf=f=>COUNTRIES.map(x=>x[0]).sort((a,b)=>b.length-a.length).find(c=>String(f).startsWith(c))||'';
// Liste des pays à côté de chaque champ numéro : choisir un pays écrit « +indicatif » devant le numéro, que normPhone comprend.
// Sans choix, le numéro est lu avec le pays de la boutique (ou celui choisi à la création).
const telBase=i=>i.id==='o-phone'&&$('#o-cc')?$('#o-cc').value:CC();
const telLocal=v=>{v=String(v||'').trim();if(v.startsWith('+')){const d=v.replace(/\D/g,''),c=ccOf(d);return c?d.slice(c.length):d}return v};
function telSync(i){const sel=i.previousElementSibling;if(!sel||sel.tagName!=='SELECT')return;const v=i.value.trim();const c=v.startsWith('+')?ccOf(v.replace(/\D/g,'')):'';sel.value=c||telBase(i);i.placeholder=sel.value==='221'?'77 123 45 67':''}
function telWrap(root){root.querySelectorAll('input[inputmode=tel]:not([data-cc])').forEach(i=>{i.dataset.cc='1';const w=document.createElement('div');w.className='phrow';
 const sel=document.createElement('select');sel.setAttribute('aria-label','Pays du numéro');sel.className='phcc';sel.innerHTML=COUNTRIES.map(([c,n])=>`<option value="${c}">${esc(n)} (+${c})</option>`).join('');
 i.parentNode.insertBefore(w,i);w.append(sel,i);telSync(i);
 sel.addEventListener('change',()=>{const loc=telLocal(i.value).replace(/^0+(?=\d)/,sel.value==='39'?'0':'');i.value=sel.value===telBase(i)?loc:`+${sel.value} ${loc}`.trim();i.placeholder=sel.value==='221'?'77 123 45 67':'';i.focus()});
 i.addEventListener('input',()=>{if(i.value.trim().startsWith('+'))telSync(i)})})}
new MutationObserver(()=>telWrap(document)).observe(document.documentElement,{childList:true,subtree:true});
document.addEventListener('change',e=>{if(e.target.id==='o-cc'){const i=$('#o-phone');if(i&&!i.value.trim().startsWith('+'))telSync(i)}});
const normPhone=(s,cc=CC())=>{const raw=String(s||'').trim();let d=raw.replace(/\D/g,'');if(!d)return null;let f;
 if(raw.startsWith('+')||d.startsWith('00')){f=raw.startsWith('+')?d:d.slice(2);const c=ccOf(f);if(c&&c!=='39')f=c+f.slice(c.length).replace(/^0+/,'')}else if(cc==='221')f=d.startsWith('221')&&d.length===12?d:'221'+d;else f=cc+d.replace(/^0+/,'');
 if(f.startsWith('221'))return /^221[37]\d{8}$/.test(f)?f:null;return /^[1-9]\d{7,14}$/.test(f)?f:null};
const initial=s=>(String(s||'?').trim()[0]||'?').toUpperCase();
const PAY={especes:'Espèces',wave:'Wave',om:'Orange Money',credit:'À crédit'};
// Wolof : traduction à faire relire par un locuteur natif (orthographe CLAD).
const WO={
 // Traductions obtenues avec machinetranslation.com (fournies par le propriétaire), corrigées selon le contexte de l’application ; à faire relire par une personne de langue maternelle wolof.
 "Voix : oui":"Voix : Waaw",
 "Voix : non":"Voix : Déedéet",
 "À rembourser le":"Bés bi mu wara fay",
 "Pour":"Ngir",
 "Numéro WhatsApp du client":"Numéro WhatsApp bu client bi",
 "Sans numéro, WhatsApp s’ouvre et vous choisissez le contact.":"Su amul numéro, WhatsApp dina ubbi, nga tànn ki ngay yónné.",
 "Date du remboursement":"Bés bi mu fay",
 "Nouveau crédit":"Bor bu bees",
 "Client":"Client",
 "Montant du crédit":"Xaalis bi mou léb",
 "Pour quoi ? (facultatif)":"Lan moo tax ? (bu bëggee)",
 "Date du crédit":"Bés bi mou léb",
 "Avance payée (facultatif)":"Xaalis bi mu awacé (bu bëggee)",
 "Avance payée avec":"Avance bi, fay na ak",
 "Enregistrer le crédit":"Enregistrer bor bi",
 "Crédit enregistré":"Bor bi Enregistrer nagnou ko",
 "à recevoir":"xaalis bi ñu war a jot",
 "Payé":"Fay na",
 "Reste":"Li des",
 "en retard":"tardé na",
 "Remboursé":"Fay na lépp",
 "Aucun crédit.":"Amul bor.",
 "Aucun remboursement.":"Amul fay.",
 "Crédit":"Bor",
 "Dont en retard":"Yi tardé",
 "En retard":"Tardé na",
 "prévu le":"bés bi ñu ko waroon a fay",
 "Détail":"Leeral",
 "Aucun client. Appuyez sur « Nouveau crédit » pour noter le premier.":"Amul benn client. Bësal ci « Bor bu bees ».",
 "La voix est activée. Appuyez longtemps sur un bouton pour l’écouter sans le toucher.":"Voix bi dox na. Bësal ci bouton bi te téye ko tuuti ngir déglu li mu wax.",
 "Pays de la boutique":"Réew mi butik bi nekk",
 "Changer de pays":"Soppi réew",
 "Confidentialité":"Sutura",
 "Espace de vente":"Béréb bi ñuy jaayé",
 "Opérations":"Li ñuy def",
 "Crédits clients":"Boru clients yi",
 "Mes produits":"Samay produits",
 "Mon bilan":"Sama bilan",
 "Équipe":"Équipe bi",
 "Mon compte":"Sama compte",
 "Plus":"Yeneen",
 "Vente":"Jaay",
 "Crédits":"Bor",
 "Produits":"Produits",
 "Au quotidien":"Bés bu nekk",
 "Gestion":"Saytu",
 "Se déconnecter":"Gënn",
 "Changer":"Soppi",
 "Changer de vendeur":"Soppi jaaykat",
 "Propriétaire":"Boroom butik bi",
 "Vendeur":"Jaaykat",
 "J’ai vendu":"Jaay naa",
 "J’ai dépensé":"Dépenser naa xaalis",
 "Espèces en caisse":"Xaalis bi nekk ci caisse bi",
 "Ventes du jour":"Jaay yu tey",
 "Crédits à recevoir":"Bor yi ñu wara fay",
 "Compter":"Waññ",
 "Retirer":"Génne xaalis",
 "Ajouter":"Yokk xaalis",
 "Stock bas":"Stock bi néew na",
 "Ce qui se passe dans la boutique":"Li xew ci butik bi",
 "Historique":"Li weesu",
 "Toute l’équipe":"Mbooloom équipe bi",
 "Mes opérations":"Samay liggéey",
 "Rien pour le moment.":"Amagoul dara fi mou tolou.",
 "Voir les stocks":"Xool stock bi",
 "Bilan de la boutique":"Bilan bu butik bi",
 "Espèces":"Xaalis",
 "À crédit":"Bor",
 "Se connecter":"Dugg",
 "Votre numéro de téléphone":"Sa numéro téléphone",
 "Continuer":"Jàll ci kanam",
 "Tapez votre code secret":"Dugalal sa code secret",
 "Code oublié ?":"Fàtte nga sa code ?",
 "Changer de numéro":"Soppi numéro",
 "Bonjour":"Asalaam maalekum",
 "Effacer":"Effacél",
 "Code d’activation":"Code d'activation",
 "Choisissez votre code secret":"Tànnal sa code secret",
 "Tapez le code une 2e fois":"Dugalal code bi encore",
 "Chercher un produit":"Seet ab produit",
 "Autre montant":"Beneen montant",
 "Le client paie par":"Client bi fay na ak",
 "Total":"Total bi",
 "Enregistrer la vente":"Enregistrer jaay bi",
 "Quel client ?":"Ban client ?",
 "Choisir…":"Tànn…",
 "Nouveau client":"Client bu bees",
 "Nom du client":"Turu client bi",
 "Téléphone (facultatif)":"Téléphone (bu bëggee)",
 "Avance payée maintenant":"Xaalis bi mu fay léegi",
 "Reçu":"Reçu",
 "Envoyer par WhatsApp":"Yónnee ci WhatsApp",
 "Fermer":"Tëj",
 "Merci !":"Jërëjëf !",
 "Reste à payer":"Li des ci xaalis bi mu wara fay",
 "Vendu par":"Jaaykat bi",
 "Avance":"Avance bi",
 "Montant":"Montant",
 "Pour quoi ?":"Lan moo tax ?",
 "Payé avec":"Fay na ak",
 "Enregistrer la dépense":"Enregistrer xaalis bi génn",
 "Détail (facultatif)":"Leeral (bu bëggee)",
 "Achat de marchandise":"Jënd marchandises",
 "Transport":"Transport",
 "Électricité / eau":"Électricité / ndox",
 "Loyer":"Loyer",
 "Salaire":"Peyoor",
 "Autre":"Yeneen",
 "Il a payé":"Fay na",
 "Rappel":"Fàttali",
 "Total à recevoir":"Mboolem xaalis bi ñu wara jot",
 "Rien à payer":"Amul dara lu ñu wara fay",
 "Pas de numéro":"Amul numéro",
 "Nouveau produit":"Produit bu bees",
 "en stock":"am na ci stock",
 "Prix":"Njëg",
 "Chercher":"Seet",
 "Tout":"Lépp",
 "Ventes":"Jaay yi",
 "Dépenses":"Xaalis yi génn",
 "Remboursements":"Fay yi",
 "Aujourd’hui":"Tey",
 "Hier":"Démb",
 "Annuler":"Neenal",
 "Mon code secret":"Sama code secret",
 "Langue":"Làkk",
 "Sortir":"Gënn",
 "Vente enregistrée":"Jaay bi enregistrer nañu ko",
 "Dépense enregistrée":"Xaalis bi génn enregistrer nañu ko",
 "Remboursement":"Fay",
 "Dépense":"Xaalis bu génn",
 "Le client rembourse":"Client bi fay na",
 "Montant reçu":"Xaalis bi ñu jot",
 "Enregistrer":"Enregistrer",
 "Dernier rappel":"Fàttali bu mujj",
 "Ajoutez son numéro pour envoyer un rappel.":"Dugalal numéroam ngir yónnee ko fàttali.",
 "Il ne reste que":"Li des mooy rekk",
 "Copier le texte":"Kopiyél texte bi",
 "Texte copié.":"Kopiyé na texte bi.",
 "Mon abonnement":"Sama abonnement",
 "Payer":"Fayal",
 "Essai gratuit":"Essai gratuit",
 "jours":"fan"
};
let lang='fr';
const t=x=>lang==='wo'&&WO[x]||x;
const tl=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,t(v)]));
const CATS=['Achat de marchandise','Transport','Électricité / eau','Loyer','Salaire','Autre'];
const ROLE={owner:'Propriétaire',seller:'Vendeur'};
// ---------- Abonnement ----------
// La formule dépend du nombre de vendeurs ET du nombre de ventes sur 30 jours (on ne peut pas cacher son activité
// en partageant un compte vendeur). Seuils provisoires (≈ 20 et 65 ventes par jour) : à ajuster avec les données des testeurs.
const PLANS={petite:{label:'Petite boutique',sellers:1,sales:600,price:2500},moyenne:{label:'Boutique moyenne',sellers:4,sales:2000,price:5000},grande:{label:'Grande boutique',sellers:Infinity,sales:Infinity,price:10000}};
const DAY=864e5,TRIAL_DAYS=120,GRACE_DAYS=3,DURATIONS=[1,3,12];
const addMonths=(t,m)=>{const d=new Date(t);d.setMonth(d.getMonth()+m);return d.getTime()};
const day=t=>new Date(t).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});

// ---------- Stockage ----------
const KEY='samaBoutique.v1',PKEY='samaBoutique.phone',SKEY='samaBoutique.session',LKEY='samaBoutique.lang';
const mem={};
// Deuxième copie dans IndexedDB : bien plus de place que localStorage (≈ 5 Mo), et secours si localStorage est vidé ou abîmé.
const IDB={open(){return this.p||(this.p=new Promise(ok=>{try{const r=indexedDB.open('samaBoutique',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>ok(null)}catch(e){ok(null)}}))},
 async run(mode,f){const d=await this.open();if(!d)return null;return new Promise(ok=>{try{const tx=d.transaction('kv',mode),q=f(tx.objectStore('kv'));tx.oncomplete=()=>ok(q&&'result' in q?q.result??null:true);tx.onerror=tx.onabort=()=>ok(null)}catch(e){ok(null)}})},
 get(k){return this.run('readonly',o=>o.get(k))},set(k,v){return this.run('readwrite',o=>o.put(v,k))},del(k){return this.run('readwrite',o=>o.delete(k))}};
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return mem[k]??null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){mem[k]=v}},del(k){try{localStorage.removeItem(k)}catch(e){delete mem[k]}if(k===KEY)IDB.del(k)}};
const ss={get(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set(k,v){try{sessionStorage.setItem(k,v)}catch(e){}},del(k){try{sessionStorage.removeItem(k)}catch(e){}}};
let db=null;{const raw=ls.get(KEY);try{db=JSON.parse(raw)}catch(e){db=null;
 // Données abîmées : on garde une copie au lieu de les écraser ; la copie IndexedDB prendra le relais si elle est saine.
 if(raw){const k='samaBoutique.corrupt.'+Date.now();try{localStorage.setItem(k,raw)}catch(_){}IDB.set(k,raw)}}}
// Anciennes données : numéros sénégalais à 9 chiffres => format international.
function migratePhones(d){if(!d||!d.shop)return false;const before=JSON.stringify([d.shop.cc,d.users,d.clients]);d.shop.cc||='221';(d.users||[]).forEach(u=>{u.phone=fullPhone(u.phone)});(d.clients||[]).forEach(c=>{if(c.phone)c.phone=fullPhone(c.phone)});return before!==JSON.stringify([d.shop.cc,d.users,d.clients])}
if(migratePhones(db))try{ls.set(KEY,JSON.stringify(db))}catch(e){}{const ph=ls.get(PKEY);if(ph&&/^[37]\d{8}$/.test(ph))ls.set(PKEY,'221'+ph)}
lang=ls.get(LKEY)==='wo'?'wo':'fr';
const langSw=()=>`<div class="chips lang" role="group" aria-label="Langue">${[['fr','Français'],['wo','Wolof']].map(([k,l])=>`<button type="button" class="chip${lang===k?' on':''}" data-act="lang" data-v="${k}" aria-pressed="${lang===k}">${l}</button>`).join('')}<button type="button" class="chip voice${voiceOn?' on':''}" data-act="voice" aria-pressed="${voiceOn}">${ic('vol',18)} ${voiceOn?t('Voix : oui'):t('Voix : non')}</button></div>`;
let storeFull=false;
function save(){if(!db)return;shrinkPins();db.rev=(db.rev||0)+1;const s=JSON.stringify(db);
 try{localStorage.setItem(KEY,s)}catch(e){if(!storeFull){storeFull=true;setTimeout(()=>modal('Mémoire presque pleine','<p>Le téléphone n’a presque plus de place pour Sama Boutique. Vos données sont gardées dans une autre mémoire, mais <b>faites une sauvegarde maintenant</b> (Mon compte › Sauvegarde) et libérez de la place sur le téléphone.</p><button class="btn pri wide" data-act="close">OK</button>'),50)}}
 IDB.set(KEY,s);Cloud.kick()}
let me=null;
// Serveur en ligne (cloud.js) : branché à la fin du chargement ; avant cela, ou sans serveur configuré, rien ne part.
let Cloud={on:()=>false,kick(){},migrate(){},badge:()=>'',pending:()=>0,S:{}};

// ---------- Données venues de l'extérieur (sauvegarde collée, plus tard serveur) ----------
// Refuse tout ce qui pourrait injecter du code dans l'affichage : clés piégées, balises dans les champs non textuels,
// types inattendus, tailles démesurées. Les champs de texte libre (noms, notes) sont toujours échappés à l'affichage.
const FREE_TXT=new Set(['name','note','text','label']),NUM_KEYS=new Set(['price','cost','stock','alert','qty','amount','extra','at','cashStart','created','trialEnd','paidUntil','delta','months','rev','v']);
// Code du commercial qui a apporté la boutique (commission) : 2 à 12 lettres ou chiffres.
const AGENT_RE=/^[A-Z0-9]{2,12}$/;
function cleanData(d){let n=0;const bad=m=>{throw new Error(m)};
 const walk=(v,k,dp)=>{if(++n>3e6||dp>12)bad('trop grand');
  if(Array.isArray(v))return v.map(x=>walk(x,k,dp+1));
  if(v&&typeof v==='object'){const o={};for(const [kk,x] of Object.entries(v)){if(!/^[A-Za-z][A-Za-z0-9_]{0,39}$/.test(kk))bad('clé interdite');o[kk]=walk(x,kk,dp+1)}return o}
  if(typeof v==='string'){if(v.length>(FREE_TXT.has(k)?2000:300))bad('texte trop long');
   if(NUM_KEYS.has(k)){if(!/^-?\d+(\.\d+)?$/.test(v))bad('nombre attendu');return +v}
   if(!FREE_TXT.has(k)&&/[<>"'`&\\]/.test(v))bad('caractère interdit');return v}
  if(typeof v==='number'){if(!Number.isFinite(v))bad('nombre invalide');return v}
  if(typeof v==='boolean'||v===null)return v;bad('type interdit')};
 const o=walk(d,'',0);
 if(!o||typeof o.shop!=='object'||!o.shop||typeof o.shop.name!=='string'||!Array.isArray(o.users)||!Array.isArray(o.ops)||!o.users.some(u=>u&&u.role==='owner'&&typeof u.id==='string'))bad('structure');
 o.products=Array.isArray(o.products)?o.products:[];o.clients=Array.isArray(o.clients)?o.clients:[];return o}
// Sauvegarde chiffrée (AES-GCM 256, clé tirée du code du propriétaire par PBKDF2-SHA-256, 600 000 tours).
const B64={to:u=>{let s='';for(let i=0;i<u.length;i+=0x8000)s+=String.fromCharCode(...u.subarray(i,i+0x8000));return btoa(s)},from:s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
async function bkKey(pin,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:600000,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function seal(obj,pin){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 const ct=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},await bkKey(pin,salt),new TextEncoder().encode(JSON.stringify(obj))));
 const a=new Uint8Array(28+ct.length);a.set(salt);a.set(iv,16);a.set(ct,28);return 'SAMA1.'+B64.to(a)}
async function unseal(txt,pin){const a=B64.from(txt.slice(6).replace(/\s+/g,''));
 const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:a.slice(16,28)},await bkKey(pin,a.slice(0,16)),a.slice(28));return JSON.parse(new TextDecoder().decode(pt))}

// ---------- Sécurité du code ----------
async function hashPin(pin,salt){
 if(!crypto?.subtle)throw new Error('Ce navigateur ne permet pas de protéger le code (connexion sécurisée https requise).');
 const enc=new TextEncoder();
 const k=await crypto.subtle.importKey('raw',enc.encode(pin),'PBKDF2',false,['deriveBits']);
 const b=await crypto.subtle.deriveBits({name:'PBKDF2',salt:enc.encode(salt),iterations:150000,hash:'SHA-256'},k,256);
 return btoa(String.fromCharCode(...new Uint8Array(b)));
}
const weak=p=>/^(\d)\1{5}$/.test(p)||'01234567890123'.includes(p)||'98765432109876'.includes(p)||/^(\d\d)\1\1$/.test(p)||/^(\d{3})\1$/.test(p);
const WEAK='Code trop facile à deviner (ex. 123456, 111111). Choisissez-en un autre.';
const MAXTRY=5;
function lockMsg(u){return `Trop d’essais. Accès bloqué jusqu’à ${hm(u.lockUntil)}.`}
function fail(u){u.fails=(u.fails||0)+1;if(u.fails>=MAXTRY){u.locks=(u.locks||0)+1;u.lockUntil=Date.now()+5*60e3*2**(u.locks-1);u.fails=0;save();return lockMsg(u)}save();const r=MAXTRY-u.fails;return `Code incorrect. Encore ${r} essai${r>1?'s':''}.`}
// Boutique en ligne : le téléphone ne garde qu'une empreinte PARTIELLE du code (10 bits, « t:… »).
// Elle suffit pour rouvrir l'appli sans internet, mais un téléphone volé ne permet plus de retrouver le code :
// environ 1 000 codes sur 1 000 000 correspondent, et le serveur bloque après 5 essais (attente doublée à chaque fois).
// Avec internet, le code est toujours vérifié par le serveur. Boutique sur ce téléphone seulement : empreinte complète.
const TBITS=10,tpin=h=>{const b=atob(h);return 't:'+(((b.charCodeAt(0)<<8)|b.charCodeAt(1))&((1<<TBITS)-1))};
function shrinkPins(){if(!db||!db.cloud||!db.cloud.shop||db.cloud.mig)return false;let n=0;for(const u of db.users||[])if(u.pin&&!String(u.pin).startsWith('t:')){u.pin=tpin(u.pin);n++}return n>0}
async function checkPin(u,v){
 if((u.lockUntil||0)>Date.now())return lockMsg(u);
 const h=await hashPin(v,u.salt);
 if(String(u.pin).startsWith('t:')?tpin(h)===u.pin:h===u.pin){u.fails=0;u.locks=0;u.lockUntil=0;save();return null}
 return fail(u);
}
async function setUserPin(u,v){u.salt=uid();u.pin=await hashPin(v,u.salt);u.fails=0;u.locks=0;u.lockUntil=0;delete u.act}
const newRec=()=>Array.from(crypto.getRandomValues(new Uint32Array(10)),x=>x%10).join('');
async function setRecovery(u){const c=newRec();u.recSalt=uid();u.rec=await hashPin(c,u.recSalt);return c}
const fmtRec=c=>c.replace(/(\d{3})(\d{3})(\d{4})/,'$1 $2 $3');
const newCode=()=>{let c;do{c=String(crypto.getRandomValues(new Uint32Array(1))[0]%1e6).padStart(6,'0')}while(weak(c));return c};

// ---------- Données ----------
const user=id=>db.users.find(u=>u.id===id);
const prod=id=>db.products.find(p=>p.id===id);
const client=id=>db.clients.find(c=>c.id===id);
const live=()=>db.ops.filter(o=>!o.void);
function log(type,data,by=me?.id,at=Date.now()){const o={id:uid(),type,at,by,...data};db.ops.push(o);return o}
function addSale({items,extra=0,pay,client,note,due},by,at){items.forEach(i=>{const p=prod(i.pid);if(p)p.stock-=i.qty});return log('vente',{items,extra,amount:sum(items,i=>i.qty*i.price)+extra,pay,client:client||null,...(note?{note}:{}),...(due?{due}:{})},by,at)}
function addExpense({amount,cat,note,pay,restock},by,at){if(restock){const p=prod(restock.pid);if(p)p.stock+=restock.qty}return log('depense',{amount,cat,note:note||'',pay,restock:restock||null},by,at)}
function addRepay({client,amount,pay,sale},by,at){return log('remb',{client,amount,pay,...(sale?{sale}:{})},by,at)}
function voidOp(o){
 o.void=true;o.voidBy=me.id;o.voidAt=Date.now();
 if(o.type==='vente')o.items.forEach(i=>{const p=prod(i.pid);if(p)p.stock+=i.qty});
 if(o.type==='depense'&&o.restock){const p=prod(o.restock.pid);if(p)p.stock-=o.restock.qty}
 if(o.type==='ajust'){const p=prod(o.pid);if(p)p.stock-=o.delta}
}
// Ce qu'un vendeur voit : ventes, dépenses, remboursements et corrections de stock de toute l'équipe sur 7 jours,
// les crédits jusqu'à leur remboursement, et toujours ses propres saisies. Le reste (caisse du propriétaire, journal) lui est caché.
// Même règle sur le serveur (politique « opérations: lecture »).
const SEE_DAYS=7;
function seeOp(o){return isOwner()||o.by===me.id||(['vente','depense','remb','ajust'].includes(o.type)&&(!!o.client||o.at>Date.now()-SEE_DAYS*DAY))}
function cashToday(){const td=today();let c=0;for(const o of live()){if(o.pay!=='especes'||dkey(o.at)!==td)continue;if(o.type==='vente'||o.type==='remb')c+=o.amount;if(o.type==='depense')c-=o.amount}return c}
function cash(){let c=db.shop.cashStart||0;for(const o of live()){if(o.type==='caisse'){c+=o.delta;continue}if(o.pay!=='especes')continue;if(o.type==='vente'||o.type==='remb')c+=o.amount;if(o.type==='depense')c-=o.amount}return c}
function owed(cid){let s=0;for(const o of live()){if(o.client!==cid)continue;if(o.type==='vente'&&o.pay==='credit')s+=o.amount;if(o.type==='remb')s-=o.amount}return s}
const totalOwed=()=>sum(db.clients,c=>Math.max(0,owed(c.id)));
// Détail des crédits d'un client : l'avance va à son crédit, les autres remboursements au crédit le plus ancien.
function creditLines(cid){
 const ops=live().filter(o=>o.client===cid).sort((a,b)=>a.at-b.at);
 const cr=ops.filter(o=>o.type==='vente'&&o.pay==='credit').map(o=>({o,av:0,paid:0}));
 const rb=ops.filter(o=>o.type==='remb');
 for(const r of rb){let left=r.amount;const own=r.sale&&cr.find(c=>c.o.id===r.sale);
  if(own){const x=Math.min(left,own.o.amount-own.av-own.paid);own.av+=x;left-=x}
  for(const c of cr){if(left<=0)break;const x=Math.min(left,c.o.amount-c.av-c.paid);if(x>0){c.paid+=x;left-=x}}}
 cr.forEach(c=>{c.rest=c.o.amount-c.av-c.paid;c.late=c.rest>0&&!!c.o.due&&c.o.due<today()});
 return{cr,rb};
}
const dDay=k=>new Date(k+'T12:00').toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
const atOf=k=>!k||k===today()?Date.now():new Date(k+'T12:00').getTime();
function clientDue(cid){const l=creditLines(cid).cr.filter(c=>c.rest>0);const d=l.filter(c=>c.o.due).map(c=>c.o.due).sort()[0]||'';return{due:d,late:l.some(c=>c.late),lateAmt:sum(l.filter(c=>c.late),'rest')}}
// Alerte avant un nouveau crédit : ce que le client doit déjà, et depuis quand les données n'ont pas été mises à jour.
function lastSeen(){if(!Cloud.on())return 0;return Math.max(Cloud.S.last||0,db.cloud?.at||0)}
function agoTxt(ms){const m=Math.round(ms/6e4);return m<60?`${m} min`:m<2880?`${Math.round(m/60)} h`:`${Math.round(m/1440)} jours`}
function debtWarn(cid){if(!cid||cid==='new'||!client(cid))return '';const d=owed(cid),L=[];
 if(d>0){const{cr}=creditLines(cid),open=cr.filter(c=>c.rest>0),last=open[open.length-1],q=clientDue(cid);
  L.push(`<b>${esc(client(cid).name)} doit déjà ${fmt(d)}.</b>`);
  if(q.late)L.push(`Dont ${fmt(q.lateAmt)} en retard.`);
  if(last)L.push(`Dernier crédit : ${esc(day(last.o.at))}, par ${esc(user(last.o.by)?.name||'—')}.`)}
 const ls=lastSeen(),age=Date.now()-ls;
 if(Cloud.on()&&age>15*6e4)L.push(ls?`Pas d’internet depuis ${agoTxt(age)} : un autre vendeur a pu lui faire crédit entre-temps.`:'Pas encore de mise à jour avec internet : un autre vendeur a pu lui faire crédit.');
 return L.length?`<div class="warnbox" role="alert">${ic('alert',20)}<div>${L.join('<br>')}</div></div>`:''}
// Périodes du bilan : [début, fin[ en millisecondes.
const monthRange=k=>{const [y,m]=String(k).split('-').map(Number);return [new Date(y,m-1,1).getTime(),new Date(y,m,1).getTime()]};
const monthName=k=>{const [y,m]=String(k).split('-').map(Number);return new Date(y,m-1,1).toLocaleDateString('fr-FR',{month:'long',year:'numeric'})};
const thisMonth=()=>today().slice(0,7);
function periodRange(p){const d=new Date();d.setHours(0,0,0,0);
 if(p==='7j'){d.setDate(d.getDate()-6);return [d.getTime(),Infinity]}
 if(p==='mois'){d.setDate(1);return [d.getTime(),Infinity]}
 if(p==='moisp'){d.setDate(1);const b=d.getTime();d.setMonth(d.getMonth()-1);return [d.getTime(),b]}
 if(p==='annee'){d.setMonth(0,1);return [d.getTime(),Infinity]}
 if(p==='choix')return monthRange(perMonth||thisMonth());
 return [d.getTime(),Infinity]}

function sub(){const s=db.shop.sub||(db.shop.sub={plan:'petite',trialEnd:(db.shop.created||Date.now())+TRIAL_DAYS*DAY,paidUntil:0,payments:[]});
 // Boutiques créées avec l'ancien essai de 30 jours : on l'allonge à 4 mois (une seule fois, sauf boutique exemple).
 if(!db.demo&&!s.trial4){s.trialEnd=Math.max(s.trialEnd,(db.shop.created||Date.now())+TRIAL_DAYS*DAY);s.trial4=1;save()}
 return s}
function subState(){const s=sub(),now=Date.now(),end=Math.max(s.trialEnd,s.paidUntil||0),paid=(s.paidUntil||0)>now;
 if(now<end)return{st:paid?'actif':'essai',end,days:Math.ceil((end-now)/DAY)};
 if(now<end+GRACE_DAYS*DAY)return{st:'grace',end,days:Math.ceil((end+GRACE_DAYS*DAY-now)/DAY)};
 return{st:'expire',end,days:0}}
const canWork=()=>subState().st!=='expire';
const sellersCount=()=>db.users.filter(u=>u.role==='seller'&&u.active).length;
const fmtN=n=>n.toLocaleString('fr-FR').replace(/\u202f|\u00a0/g,' ');
const sales30=()=>db.ops.filter(o=>o.type==='vente'&&!o.void&&o.at>=Date.now()-30*DAY).length;
const planWhy=k=>PLANS[k].sellers<sellersCount()?'Trop petite pour votre équipe':PLANS[k].sales<sales30()?'Trop petite pour vos ventes':'';
const planOk=k=>!planWhy(k);
const fitPlan=()=>Object.keys(PLANS).find(planOk);
function recordPayment(plan,months,provider,ref){const s=sub(),now=Date.now(),amount=PLANS[plan].price*months;
 const from=Math.max(now,s.paidUntil||0,s.trialEnd);s.paidUntil=addMonths(from,months);s.plan=plan;
 s.payments.push({id:uid(),at:now,plan,months,provider,amount,ref});log('info',{text:`Abonnement payé : ${PLANS[plan].label}, ${months} mois (${PAY[provider]||provider})`});save()}

// ---------- Session ----------
function login(u){me=u;if(db&&db.cloud&&db.cloud.bye){delete db.cloud.bye;save()}ss.set(SKEY,JSON.stringify({id:u.id,exp:Date.now()+12*3600e3}));ls.set(PKEY,u.phone);auth={step:null};lastRoute='';if(location.hash!=='#vente')history.replaceState(null,'','#vente');render();Cloud.kick(300)}
function lockApp(){me=null;ss.del(SKEY);auth={step:null};closeModal();render()}
// En ligne : tout est envoyé, puis la copie de travail est effacée du téléphone (les données restent sur le serveur).
async function logout(){if(!Cloud.on()||!me){lockApp();return}
 toast('Envoi des dernières saisies…');const ok=await Cloud.leave();
 if(!ok){lockApp();modal('Déconnexion',`<p>${Cloud.pending()} saisie(s) n’ont pas encore pu être envoyées (pas d’internet). Elles partiront toutes seules dès que le téléphone aura internet, puis la boutique sera effacée de ce téléphone.</p><button class="btn pri wide" data-act="close">OK</button>`);return}
 forget();toast('Déconnecté. Vos données restent en ligne.')}
function forget(){ls.del(KEY);ls.del(PKEY);db=null;me=null;ss.del(SKEY);ob={step:1};auth={step:null};closeModal();history.replaceState(null,'',location.pathname);render()}
try{const s=JSON.parse(ss.get(SKEY));const u=db&&s&&s.exp>Date.now()&&user(s.id);if(u&&u.active&&u.pin)me=u}catch(e){}

// ---------- Clavier du code ----------
let pinBuf='',pinCb=null,pinBusy=false;
const pinHTML=()=>`<div class="pin"><div class="dots" aria-label="Code saisi">${'<i></i>'.repeat(6)}</div><p class="perr" role="alert"></p><div class="keys">${[1,2,3,4,5,6,7,8,9].map(n=>`<button type="button" data-k="${n}">${n}</button>`).join('')}<button type="button" class="sm" data-k="c">${t('Effacer')}</button><button type="button" data-k="0">0</button><button type="button" class="sm" data-k="b" aria-label="Effacer un chiffre">${ic('back',26)}</button></div></div>`;
const curPin=()=>{const a=document.querySelectorAll('.pin');return a[a.length-1]};
function setPin(cb,msg=''){pinBuf='';pinCb=cb;drawDots();const p=curPin();if(p)p.querySelector('.perr').textContent=msg}
function drawDots(){const p=curPin();if(!p)return;p.querySelectorAll('.dots i').forEach((d,i)=>d.classList.toggle('f',i<pinBuf.length))}
async function pinKey(k){
 if(!curPin()||pinBusy)return;
 if(k==='c')pinBuf='';else if(k==='b')pinBuf=pinBuf.slice(0,-1);else if(pinBuf.length<6)pinBuf+=k;
 drawDots();
 if(pinBuf.length===6&&pinCb){
  pinBusy=true;const v=pinBuf;let err;
  try{err=await pinCb(v)}catch(e){err=e.message}
  pinBusy=false;
  if(err){pinBuf='';drawDots();const p=curPin();if(p){p.querySelector('.perr').textContent=err;const d=p.querySelector('.dots');d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake')}}
 }
}

// ---------- Illustration ----------
// Photo d’accueil : le propriétaire consulte sa boutique sur son téléphone (fichier local, hors connexion)
const hero=()=>`<img class="hero" src="hero.webp" width="936" height="787" alt="Un commerçant consulte sa boutique sur son téléphone : caisse, ventes du jour et crédits" decoding="async">`;
const artPanel=(show)=>`<div class="art${show?' show':''}"><div class="brand"><img class="logo" src="icon.svg" alt="" width="52" height="52"><div><b>Sama Boutique</b><small>Ma boutique, mon argent.</small></div></div><div class="art-copy"><h1>Ventes, caisse et crédits, <em>dans votre poche.</em></h1><p>Un numéro de téléphone, un code à 6 chiffres, et toute l’équipe enregistre ses ventes.</p><ul class="perks"><li><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>Marche sans internet</li><li><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>Français et wolof</li><li><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>${CLOUD?'Vos données sur tous vos appareils':'Données sur votre téléphone'}</li></ul></div><div class="art-photo">${hero()}</div></div>`;

// ---------- Création de la boutique ----------
let ob={step:1};
function viewOnboard(){
 const st=`<div class="steps">${[1,2,3].map(i=>`<i class="${i<=ob.step?'on':''}"></i>`).join('')}</div>`;
 let f;
 if(ob.step===1)f=`${st}<h2>Créer ma boutique</h2><p class="mute">Vous serez le propriétaire. Vous ajouterez ensuite vos vendeurs.</p>
 <form data-form="ob1"><div class="field"><label for="o-shop">Nom de la boutique</label><input id="o-shop" required maxlength="40" value="${esc(ob.shop||'')}" placeholder="Ex. Boutique Keur Serigne"></div>
 <div class="field"><label for="o-name">Votre prénom</label><input id="o-name" required maxlength="30" value="${esc(ob.name||'')}" autocomplete="given-name"></div>
 <div class="field"><label for="o-cc">Pays de la boutique</label><select id="o-cc">${COUNTRIES.map(([c,n])=>`<option value="${c}"${c===(ob.cc||'221')?' selected':''}>${esc(n)} (+${c})</option>`).join('')}</select></div>
 <div class="field"><label for="o-phone">Votre numéro de téléphone</label><input id="o-phone" required inputmode="tel" autocomplete="tel" value="${esc(ob.phone?fmtPhone(ob.phone):'')}" placeholder="${phEx()}"></div>${PH_HINT}
 <div class="field"><label for="o-agent">Code du commercial <span class="mute">(facultatif)</span></label><input id="o-agent" maxlength="12" autocapitalize="characters" autocomplete="off" spellcheck="false" value="${esc(ob.agent||'')}" placeholder="Ex. AWA01"></div>
 <p class="err">${esc(ob.err||'')}</p><button class="btn pri wide">Continuer</button></form>
 <div class="demo">Pour découvrir l’application sans rien saisir : <button class="linkbtn" data-act="demo">ouvrir une boutique d’exemple</button><br>${CLOUD?'Vous avez déjà un compte (nouveau téléphone, vendeur) : <button class="linkbtn" data-act="haveAcc">se connecter</button>':'Changement de téléphone : <button class="linkbtn" data-act="restore">restaurer une sauvegarde</button>'}</div>`;
 else f=`${st}<button class="linkbtn" data-act="obBack">${ic('back',18)} Retour</button><h2>${ob.step===2?'Choisissez votre code secret':'Tapez le code une 2e fois'}</h2><p class="mute">${ob.step===2?'6 chiffres faciles à retenir pour vous, difficiles à deviner pour les autres. Ne le donnez à personne.':'Pour être sûr qu’il n’y a pas d’erreur.'}</p>${pinHTML()}`;
 return `<div class="auth">${artPanel(ob.step===1)}<div class="aform">${langSw()}${f}</div></div>`;
}
function mountOnboard(){
 if(ob.step===2)setPin(async v=>{if(weak(v))return WEAK;ob.pin=v;ob.step=3;render()},ob.msg||'');
 if(ob.step===3)setPin(async v=>{if(v!==ob.pin){ob.step=2;ob.msg='Les deux codes sont différents. Recommencez.';render();return}if(CLOUD){const r=await Cloud.create(ob);if(r.error)return r.error;ob={step:1};login(r.user);if(r.rc)showRecovery(r.rc,true);return}await createShop(ob)});
 ob.msg='';
}
async function createShop(o,demo){
 const owner={id:uid(),name:o.name,phone:o.phone,role:'owner',active:true};
 await setUserPin(owner,o.pin);
 db={v:1,demo:!!demo,shop:{name:o.shop,cc:o.cc||'221',cashStart:demo?20000:0,created:Date.now(),...(!demo&&o.agent?{agent:o.agent}:{})},users:[owner],products:[],clients:[],ops:[]};
 log('info',{text:'Boutique créée'},owner.id);
 if(demo){await seed(owner);db.shop.sub={plan:'petite',trialEnd:Date.now()+5*DAY,paidUntil:0,payments:[]}}
 const rc=demo?null:await setRecovery(owner);
 save();ob={step:1};login(owner);if(rc)showRecovery(rc,true);
}
async function seed(owner){
 const t0=Date.now();
 const P=[['Riz brisé 1 kg',500,430,40,10],['Sucre 1 kg',700,620,25,8],['Huile 1 L',1300,1150,18,6],['Lait en poudre sachet',250,200,60,15],['Savon',300,240,4,6],['Thé vert paquet',250,180,30,10],['Pain',150,125,20,10],['Bouteille de gaz 6 kg',3500,3200,3,2]];
 db.products=P.map(([name,price,cost,stock,alert])=>({id:uid(),name,price,cost,stock,alert}));
 const seller={id:uid(),name:'Awa',phone:'221770000002',role:'seller',active:true};await setUserPin(seller,'246813');db.users.push(seller);
 const c1={id:uid(),name:'Moussa Diop',phone:'221781112233'},c2={id:uid(),name:'Fatou Ndiaye',phone:''};db.clients.push(c1,c2);
 const it=(i,q)=>{const p=db.products[i];return{pid:p.id,name:p.name,qty:q,price:p.price,cost:p.cost}};
 const h=x=>t0-x*3600e3;
 addSale({items:[it(0,2),it(1,1)],pay:'especes'},owner.id,h(5));
 addSale({items:[it(3,4),it(5,2)],pay:'wave'},seller.id,h(4));
 addSale({items:[it(2,1),it(6,3)],pay:'credit',client:c1.id},seller.id,h(3));
 addExpense({amount:1500,cat:'Transport',pay:'especes'},owner.id,h(2.5));
 addSale({items:[it(7,1)],pay:'om'},owner.id,h(2));
 addSale({items:[it(0,5)],pay:'credit',client:c2.id},seller.id,h(1.5));
 addRepay({client:c1.id,amount:1000,pay:'especes'},seller.id,h(1));
 addSale({items:[it(4,2),it(6,2)],pay:'especes'},seller.id,h(.5));
 addSale({items:[it(1,3)],pay:'especes'},owner.id,t0-30*3600e3);
}

// ---------- Connexion ----------
let auth={step:null};
function viewLogin(){
 if(!auth.step){const ph=ls.get(PKEY);const u=ph&&db&&db.users.find(x=>x.phone===ph&&x.active);if(u){auth={step:u.pin||Cloud.on()?'pin':'act',uid:u.id,phone:u.phone}}else auth={step:'phone'}}
 const u=(auth.uid&&db&&user(auth.uid))||{name:'',phone:auth.phone||''};
 let f;
 if(auth.step==='phone')f=`<h2>${t('Se connecter')}</h2><p class="mute">${esc(db?db.shop.name:'Numéro et code secret, sur n’importe quel appareil.')}</p><form data-form="phone"><div class="field"><label for="l-phone">${t('Votre numéro de téléphone')}</label><input id="l-phone" inputmode="tel" autocomplete="tel" required placeholder="${phEx()}" value="${esc(auth.phone||'')}"></div><p class="err">${esc(auth.err||'')}</p><button class="btn pri wide">${t('Continuer')}</button></form>${db?'':'<div class="demo">Pas encore de compte : <button class="linkbtn" data-act="newShop">créer ma boutique</button></div>'}`;
 else{
  if(auth.step==='rec')f=`${hello(u)}<h2>Code de secours</h2><p class="mute">Tapez les 10 chiffres notés sur papier quand vous avez créé la boutique.</p><form data-form="rec"><div class="field"><label for="l-rec">Code de secours</label><input id="l-rec" inputmode="numeric" autocomplete="off" required placeholder="000 000 0000"></div><p class="err">${esc(auth.err||'')}</p><button class="btn pri wide">Continuer</button></form><div class="row-btns"><button class="linkbtn" data-act="backPin">Retour</button></div>`;
  else{
  const ti=t({pin:'Tapez votre code secret',act:'Code d’activation',new1:'Choisissez votre code secret',new2:'Tapez le code une 2e fois'}[auth.step]);
  const s={pin:'',act:'Le propriétaire vous a donné un code à 6 chiffres. Tapez-le ici.',new1:'6 chiffres faciles à retenir pour vous. Ne le donnez à personne.',new2:'Pour être sûr qu’il n’y a pas d’erreur.'}[auth.step];
  f=`${hello(u)}<h2 style="text-align:center">${ti}</h2>${s?`<p class="mute" style="text-align:center">${s}</p>`:''}${pinHTML()}
  <div class="row-btns" style="justify-content:center">${auth.step==='pin'?'<button class="linkbtn" data-act="forgot">'+t('Code oublié ?')+'</button>':''}<button class="linkbtn" data-act="notme">${t('Changer de numéro')}</button></div><p class="note" id="forgotmsg" style="text-align:center"></p>`;
 }}
 const demo=db&&db.demo?`<div class="demo"><b>Boutique d’exemple.</b> Propriétaire : 77 000 00 01, code 135790. Vendeuse : 77 000 00 02, code 246813.</div>`:'';
 return `<div class="auth">${artPanel(auth.step==='phone')}<div class="aform">${langSw()}${f}${demo}</div></div>`;
}
const hello=u=>`<div class="hello"><div class="av">${u.name?esc(initial(u.name)):ic('users',22)}</div><div><b>${t('Bonjour')}${u.name?' '+esc(u.name):''}</b><div class="mute">${fmtPhone(u.phone)}</div></div></div>`;
function mountLogin(){
 if(CLOUD&&(!db||Cloud.on())){mountCloudLogin();return}
 const u=auth.uid&&user(auth.uid);if(!u)return;
 if(auth.step==='pin')setPin(async v=>{const e=await checkPin(u,v);if(e)return e;login(u);if(CLOUD&&u.role==='owner')Cloud.migrate(v)},auth.msg||'');
 if(auth.step==='act')setPin(async v=>{if((u.lockUntil||0)>Date.now())return lockMsg(u);if(v!==u.act)return fail(u);u.fails=0;save();auth.step='new1';render()});
 if(auth.step==='new1')setPin(async v=>{if(weak(v))return WEAK;auth.tmp=v;auth.step='new2';render()},auth.msg||'');
 if(auth.step==='new2')setPin(async v=>{if(v!==auth.tmp){auth.step='new1';auth.msg='Les deux codes sont différents. Recommencez.';render();return}await setUserPin(u,v);const rec=auth.recover;log('info',{text:rec?`${u.name} a changé son code (code de secours)`:`${u.name} a activé son accès`},u.id);const rc=rec?await setRecovery(u):null;save();login(u);if(rc)showRecovery(rc)});
 auth.msg='';
}

// Connexion en ligne : le serveur vérifie le code ; sans internet, l'empreinte gardée sur l'appareil prend le relais.
function mountCloudLogin(){
 const ph=auth.phone,done=r=>{if(r.error){if(r.need==='activation'){auth={step:'act',phone:ph,msg:r.error};render();return}return r.error}
  login(r.user);if(r.rc)showRecovery(r.rc);if(r.offline)toast('Sans internet : vos saisies partiront plus tard.')};
 if(auth.step==='pin')setPin(async v=>done(await Cloud.login(ph,v)),auth.msg||'');
 if(auth.step==='act')setPin(async v=>{auth.code=v;auth.mode='act';auth.step='new1';render()},auth.msg||'');
 if(auth.step==='new1')setPin(async v=>{if(weak(v))return WEAK;auth.tmp=v;auth.step='new2';render()},auth.msg||'');
 if(auth.step==='new2')setPin(async v=>{if(v!==auth.tmp){auth.step='new1';auth.msg='Les deux codes sont différents. Recommencez.';render();return}
  const r=auth.mode==='rec'?await Cloud.recover(ph,auth.code,v):await Cloud.activate(ph,auth.code,v);
  if(r.error){const back=auth.mode==='rec'?'rec':'act';auth={step:back,phone:ph,err:r.error,msg:r.error};render();return}done(r)});
 auth.msg='';
}

// ---------- Fenêtres ----------
function modal(title,body){$('#modal').innerHTML=`<div class="ov" data-act="ovclose"><div class="sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}"><header><h2>${esc(title)}</h2><button class="x" data-act="close" aria-label="Fermer">${ic('x')}</button></header>${body}</div></div>`}
function closeModal(){$('#modal').innerHTML='';if(me)pinCb=null}
let tt;function toast(t){const el=$('#toast');el.textContent=t;setTimeout(()=>say(t),350);el.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),2800)}
const chips=(id,opts,cur)=>`<div class="chips" id="${id}">${Object.entries(opts).map(([k,l])=>`<button type="button" class="chip${k===cur?' on':''}" data-chip="${id}" data-v="${esc(k)}" aria-pressed="${k===cur}">${esc(l)}</button>`).join('')}</div>`;
function confirmPin(text,action){
 modal('Confirmer avec votre code',`<p>${esc(text)}</p>${pinHTML()}`);
 setPin(async v=>{const e=await checkPin(me,v);if(e)return e;closeModal();action(v)});
}
// Action vérifiée par le serveur (le code y est contrôlé) : srv(code) renvoie un message d'erreur ou rien.
function confirmSrv(text,srv){
 modal('Confirmer avec votre code',`<p>${esc(text)}</p>${pinHTML()}<p class="note" style="text-align:center">Demande internet.</p>`);
 setPin(async v=>{const e=await srv(v);if(e)return e});
}

// ----- Vente -----
let S={};
function openSale(){
 S={cart:{},pay:'especes'};
 modal(t('J’ai vendu'),`${db.products.length>8?`<div class="field"><label for="sq">${t('Chercher un produit')}</label><input id="sq" type="search" autocomplete="off"></div>`:''}
 <div class="pgrid" id="sgrid"></div><div class="cart" id="scart"></div>
 <button type="button" class="linkbtn" data-act="showExtra" id="sxb">${ic('plus',18)} ${t('Autre montant')}</button>
 <div class="field" id="sxw" hidden><label for="sx">${t('Autre montant')}</label><input id="sx" inputmode="numeric" placeholder="0"></div>
 <div class="field"><span class="lbl">${t('Le client paie par')}</span>${payTiles('spay',PAY,S.pay)}</div><div id="scl"></div>
 <div class="total"><span>${t('Total')}</span><b id="stot">0 F</b></div><p class="err" id="serr"></p>
 <button class="btn pri wide" data-act="saleOk">${ic('receipt')} ${t('Enregistrer la vente')}</button>`);
 drawGrid();drawCart();
}
function drawGrid(){const q=($('#sq')?.value||'').toLowerCase().trim();const list=db.products.filter(p=>!q||p.name.toLowerCase().includes(q));
 $('#sgrid').innerHTML=list.length?list.map(p=>`<button type="button" class="pbtn${S.cart[p.id]?' in':''}" data-act="addp" data-id="${p.id}" ${p.stock-(S.cart[p.id]||0)<=0?'disabled':''}><span class="pi">${esc(initial(p.name))}</span><b>${esc(p.name)}</b><small>${fmt(p.price)} · ${p.stock-(S.cart[p.id]||0)}</small>${S.cart[p.id]?`<span class="pq">${S.cart[p.id]}</span>`:''}</button>`).join(''):`<p class="mute">${db.products.length?'—':t('Autre montant')+' ↓'}</p>`}
function cartItems(){return Object.entries(S.cart).filter(([,q])=>q>0).map(([pid,qty])=>{const p=prod(pid);return{pid,name:p.name,qty,price:p.price,cost:p.cost||0}})}
function saleTotal(){return sum(cartItems(),i=>i.qty*i.price)+num($('#sx')?.value)}
function drawCart(){const it=cartItems();$('#scart').innerHTML=it.map(i=>`<div class="row"><div class="grow"><b>${esc(i.name)}</b><small class="mute">${fmt(i.price)} × ${i.qty}</small></div><div class="qty"><button type="button" data-act="cq" data-id="${i.pid}" data-d="-1" aria-label="Enlever un">${ic('minus',18)}</button><span>${i.qty}</span><button type="button" data-act="cq" data-id="${i.pid}" data-d="1" aria-label="Ajouter un">${ic('plus',18)}</button></div><b class="amt">${fmt(i.qty*i.price)}</b></div>`).join('');$('#stot').textContent=fmt(saleTotal())}
function drawClientPick(){const el=$('#scl');{const r=$('#srest');if(r)r.textContent=fmt(Math.max(0,saleTotal()-num($('#sav')?.value)))}if(S.pay!=='credit'){el.innerHTML='';return}
 el.innerHTML=`<div class="field"><label for="scs">${t('Quel client ?')}</label><select id="scs"><option value="">${t('Choisir…')}</option>${db.clients.map(c=>`<option value="${c.id}">${esc(c.name)} — ${fmt(owed(c.id))}</option>`).join('')}<option value="new">+ ${t('Nouveau client')}</option></select></div><div id="scw"></div><div id="scn" hidden><div class="grid2"><div class="field"><label for="scnn">${t('Nom du client')}</label><input id="scnn" maxlength="40"></div><div class="field"><label for="scnp">${t('Téléphone (facultatif)')}</label><input id="scnp" inputmode="tel"></div></div></div><div class="grid2"><div class="field"><label for="sav">${t('Avance payée maintenant')} (${t('Espèces')})</label><input id="sav" inputmode="numeric" placeholder="0"></div><div class="field"><label for="sdue">${t('À rembourser le')}</label><input id="sdue" type="date" min="${today()}"></div></div><div class="total" style="margin-top:0"><span>${t('Reste à payer')}</span><b id="srest">${fmt(saleTotal())}</b></div>`}
function saleOk(){
 const items=cartItems(),extra=num($('#sx').value),err=$('#serr');
 if(!items.length&&!extra){err.textContent='Ajoutez un produit ou tapez un montant.';return}
 let cid=null;
 if(S.pay==='credit'){const v=$('#scs').value;
  if(v==='new'){const n=$('#scnn').value.trim();if(!n){err.textContent='Tapez le nom du client.';return}const ph=$('#scnp').value.trim();if(ph&&!normPhone(ph)){err.textContent=phErr();return}const c={id:uid(),name:n,phone:ph?normPhone(ph):''};if(Cloud.on())c._new=1;db.clients.push(c);cid=c.id}
  else if(v)cid=v;else{err.textContent='Choisissez le client qui prend à crédit.';return}}
 const total=sum(items,i=>i.qty*i.price)+extra,av=S.pay==='credit'?num($('#sav').value):0;
 if(av&&av>=total){err.textContent='L’avance couvre tout : choisissez « Espèces ».';return}
 const due=S.pay==='credit'?($('#sdue').value||''):'';if(due&&due<today()){err.textContent='La date de remboursement est déjà passée.';return}
 const o=addSale({items,extra,pay:S.pay,client:cid,due},me.id);if(av){o.avance=av;addRepay({client:cid,amount:av,pay:'especes',sale:o.id},me.id,o.at+1)}save();closeModal();render();toast(`${t('Vente enregistrée')} : ${fmt(o.amount)}`);showReceipt(o);
}

// ----- Reçu -----
const waLink=(phone,text)=>`https://wa.me/${phone?fullPhone(phone):''}?text=${encodeURIComponent(text)}`;
function receiptText(o){
 const c=o.client&&client(o.client),L=[db.shop.name,`${t('Reçu')} · ${when(o.at)}`,''];
 o.items.forEach(i=>L.push(`${i.qty} × ${i.name} : ${fmt(i.qty*i.price)}`));
 if(o.extra)L.push(`${t('Autre montant')} : ${fmt(o.extra)}`);
 L.push('',`${t('Total')} : ${fmt(o.amount)}`,`${t('Payé avec')} : ${t(PAY[o.pay])}`);
 if(o.note)L.push(`${t('Pour')} : ${o.note}`);
 if(o.pay==='credit'){if(o.avance)L.push(`${t('Avance')} : ${fmt(o.avance)}`);L.push(`${t('Reste à payer')} : ${fmt(o.amount-(o.avance||0))}`);if(o.due)L.push(`${t('À rembourser le')} : ${dDay(o.due)}`)}
 L.push(`${t('Vendu par')} : ${user(o.by)?.name||''}`,'',t('Merci !'));
 return{text:L.join('\n'),phone:c?.phone||''};
}
let RC='';
function showReceipt(o){const r=receiptText(o);RC=r.text;RO=o;
 modal(t('Reçu'),`<pre class="receipt">${esc(r.text)}</pre><div class="field"><label for="rph">${t('Numéro WhatsApp du client')}</label><input id="rph" inputmode="tel" placeholder="${phEx()}" value="${esc(r.phone?fmtPhone(r.phone):'')}"></div><p class="err" id="rperr"></p><div class="row-btns"><a class="btn pri wa" id="rwa" data-act="sendRc" href="${esc(waLink(r.phone,r.text))}" target="_blank" rel="noopener">${ic('chat')} ${t('Envoyer par WhatsApp')}</a><button class="btn" data-act="copyRc">${t('Copier le texte')}</button><button class="btn" data-act="close">${t('Fermer')}</button></div><p class="note">${t('Sans numéro, WhatsApp s’ouvre et vous choisissez le contact.')}</p>`)}
let RO=null;
function rcPhone(){const v=$('#rph')?.value.trim()||'';if(!v)return'';return normPhone(v)}
function reminderText(c){const d=fmt(owed(c.id)),cd=clientDue(c.id),q=cd.due?` (${cd.late?'prévu le':'à payer avant le'} ${dDay(cd.due)})`:'';if(lang!=='wo')return `Bonjour ${c.name}, petit rappel de ${db.shop.name} : il reste ${d} à payer${q}. Merci !`;return lang==='wo'?`Asalaa maalekum ${c.name}. Fàttali bu jóge ${db.shop.name} : bor bi des na ${d}. Jërëjëf !`:`Bonjour ${c.name}, petit rappel de ${db.shop.name} : il reste ${d} à payer. Merci !`}
const PAYC={especes:'#2e7d32',wave:'#1dc3f5',om:'#ff7900',credit:'#b3261e'};
const payTiles=(id,opts,cur)=>`<div class="chips tiles" id="${id}">${Object.entries(opts).map(([k,l])=>`<button type="button" class="chip tile${k===cur?' on':''}" data-chip="${id}" data-v="${k}" aria-pressed="${k===cur}"><i class="dot" style="background:${PAYC[k]}"></i>${esc(t(l))}</button>`).join('')}</div>`;

// ----- Dépense -----
let E={};
function openExpense(){
 E={cat:'Transport',pay:'especes'};
 modal(t('J’ai dépensé'),`<div class="field"><label for="ea">${t('Montant')}</label><input id="ea" class="bignum" inputmode="numeric" placeholder="0" autocomplete="off"></div>
 <div class="field"><span class="lbl">${t('Pour quoi ?')}</span>${chips('ecat',Object.fromEntries(CATS.map(c=>[c,t(c)])),E.cat)}</div>
 <div id="erst"></div>
 <div class="field"><label for="en">${t('Détail (facultatif)')}</label><input id="en" maxlength="60"></div>
 <div class="field"><span class="lbl">${t('Payé avec')}</span>${payTiles('epay',{especes:'Espèces',wave:'Wave',om:'Orange Money'},E.pay)}</div>
 <p class="err" id="eerr"></p><button class="btn pri wide" data-act="expOk">${t('Enregistrer la dépense')}</button>`);
 drawRestock();
}
function drawRestock(){$('#erst').innerHTML=E.cat===CATS[0]&&db.products.length?`<div class="grid2"><div class="field"><label for="erp">Produit reçu (facultatif)</label><select id="erp"><option value="">—</option>${db.products.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join('')}</select></div><div class="field"><label for="erq">Quantité reçue</label><input id="erq" inputmode="numeric" placeholder="0"></div></div><p class="note">Le stock du produit augmente de cette quantité.</p>`:''}
function expOk(){
 const amount=num($('#ea').value),err=$('#eerr');if(!amount){err.textContent='Tapez le montant dépensé.';return}
 if(isOwner()&&E.pay==='especes'&&amount>cash()){err.textContent=`Il n’y a que ${fmt(cash())} en caisse.`;return}
 let restock=null;const pid=$('#erp')?.value;if(pid){const q=num($('#erq').value);if(!q){err.textContent='Tapez la quantité reçue.';return}restock={pid,qty:q,name:prod(pid).name}}
 addExpense({amount,cat:E.cat,note:$('#en').value.trim(),pay:E.pay,restock},me.id);save();closeModal();render();toast(`${t('Dépense enregistrée')} : ${fmt(amount)}`);
}

// ----- Crédits -----
let R={};
function openRepay(cid){const c=client(cid),d=owed(cid);R={cid,pay:'especes'};
 modal(t('Le client rembourse'),`<p><b>${esc(c.name)}</b> : <b>${fmt(d)}</b></p><div class="grid2"><div class="field"><label for="ra">${t('Montant reçu')}</label><input id="ra" class="bignum" inputmode="numeric" value="${d}"></div><div class="field"><label for="rd">${t('Date du remboursement')}</label><input id="rd" type="date" value="${today()}" max="${today()}"></div></div><div class="field"><span class="lbl">${t('Payé avec')}</span>${payTiles('rpay',{especes:'Espèces',wave:'Wave',om:'Orange Money'},R.pay)}</div><p class="err" id="rerr"></p><button class="btn pri wide" data-act="repOk">${t('Enregistrer')}</button>`)}
function repOk(){const a=num($('#ra').value),d=owed(R.cid);if(!a){$('#rerr').textContent='Tapez le montant reçu.';return}if(a>d){$('#rerr').textContent=`Le client ne doit que ${fmt(d)}.`;return}const rd=$('#rd').value||today();if(rd>today()){$('#rerr').textContent='La date ne peut pas être dans le futur.';return}addRepay({client:R.cid,amount:a,pay:R.pay},me.id,atOf(rd));save();closeModal();render();toast(`Remboursement enregistré : ${fmt(a)}`)}
let CR={};
function openCredit(cid){CR={pay:'especes'};const td=today();
 modal(t('Nouveau crédit'),`<div class="field"><label for="ccs">${t('Client')}</label><select id="ccs">${cid?'':`<option value="">${t('Choisir…')}</option>`}${db.clients.map(c=>`<option value="${c.id}"${c.id===cid?' selected':''}>${esc(c.name)}</option>`).join('')}<option value="new">+ ${t('Nouveau client')}</option></select></div><div id="ccw">${debtWarn(cid)}</div>
 <div id="ccn" hidden><div class="grid2"><div class="field"><label for="ccnn">${t('Nom du client')}</label><input id="ccnn" maxlength="40"></div><div class="field"><label for="ccnp">${t('Téléphone (facultatif)')}</label><input id="ccnp" inputmode="tel" placeholder="${phEx()}"></div></div></div>
 <div class="field"><label for="cca">${t('Montant du crédit')}</label><input id="cca" class="bignum" inputmode="numeric" placeholder="0" autocomplete="off"></div>
 <div class="field"><label for="cco">${t('Pour quoi ? (facultatif)')}</label><input id="cco" maxlength="60" placeholder="Ex. riz, huile, sucre"></div>
 <div class="grid2"><div class="field"><label for="ccd">${t('Date du crédit')}</label><input id="ccd" type="date" value="${td}" max="${td}"></div><div class="field"><label for="ccr">${t('À rembourser le')}</label><input id="ccr" type="date" min="${td}"></div></div>
 <div class="field"><label for="ccv">${t('Avance payée (facultatif)')}</label><input id="ccv" inputmode="numeric" placeholder="0"></div>
 <div class="field"><span class="lbl">${t('Avance payée avec')}</span>${payTiles('cpay',{especes:'Espèces',wave:'Wave',om:'Orange Money'},CR.pay)}</div>
 <div class="total"><span>${t('Reste à payer')}</span><b id="ccrest">0 F</b></div><p class="err" id="ccerr"></p>
 <button class="btn pri wide" data-act="creditOk">${t('Enregistrer le crédit')}</button>`);
 if(!db.clients.length){$('#ccs').value='new';$('#ccn').hidden=false}}
function creditRest(){const el=$('#ccrest');if(el)el.textContent=fmt(Math.max(0,num($('#cca').value)-num($('#ccv').value)))}
function creditOk(){const err=$('#ccerr'),E2=m=>{err.textContent=m};
 let cid=$('#ccs').value;const nn=$('#ccnn').value.trim(),np=$('#ccnp').value.trim();
 if(!cid)return E2('Choisissez le client.');
 if(cid==='new'){if(!nn)return E2('Tapez le nom du client.');if(np&&!normPhone(np))return E2(phErr())}
 const amount=num($('#cca').value);if(!amount)return E2('Tapez le montant du crédit.');
 const d=$('#ccd').value||today();if(d>today())return E2('La date du crédit ne peut pas être dans le futur.');
 const due=$('#ccr').value||'';if(due&&due<d)return E2('La date de remboursement doit être après la date du crédit.');
 const av=num($('#ccv').value);if(av>=amount)return E2('L’avance couvre tout le montant : ce n’est pas un crédit.');
 if(cid==='new'){const c={id:uid(),name:nn,phone:np?normPhone(np):''};if(Cloud.on())c._new=1;db.clients.push(c);cid=c.id}
 const at=atOf(d);const o=addSale({items:[],extra:amount,pay:'credit',client:cid,note:$('#cco').value.trim(),due},me.id,at);
 if(av){o.avance=av;addRepay({client:cid,amount:av,pay:CR.pay,sale:o.id},me.id,at+1)}
 save();closeModal();render();toast(`${t('Crédit enregistré')} : ${fmt(amount-av)} ${t('à recevoir')}`)}
function openClientCard(cid){const c=client(cid),d=owed(cid),{cr,rb}=creditLines(cid);
 const crH=cr.slice().reverse().map(x=>{const o=x.o,what=o.note||o.items.map(i=>`${i.qty} ${i.name}`).join(', ');
  const tag=x.rest<=0?`<span class="tag">${t('Payé')}</span>`:`<span class="tag${x.late?' warn':''}">${t('Reste')} ${fmt(x.rest)}${x.late?' · '+t('en retard'):''}</span>`;
  return `<div class="item" style="flex-wrap:wrap"><div class="grow"><b>${day(o.at)} · ${fmt(o.amount)}</b><small class="mute">${esc([what,x.av?`${t('Avance')} ${fmt(x.av)}`:'',x.paid?`${t('Remboursé')} ${fmt(x.paid)}`:'',o.due?`${t('À rembourser le')} ${dDay(o.due)}`:''].filter(Boolean).join(' · '))}</small></div>${tag}</div>`}).join('')||`<p class="mute">${t('Aucun crédit.')}</p>`;
 const rbH=rb.slice().reverse().map(r=>`<div class="item"><div class="grow"><b>${day(r.at)} · ${fmt(r.amount)}</b><small class="mute">${esc([t(PAY[r.pay]),r.sale?t('Avance'):'',user(r.by)?.name||''].filter(Boolean).join(' · '))}</small></div><span class="amt p">+ ${fmt(r.amount)}</span></div>`).join('')||`<p class="mute">${t('Aucun remboursement.')}</p>`;
 modal(c.name,`<p class="mute">${c.phone?fmtPhone(c.phone):t('Pas de numéro')}</p><div class="total"><span>${t('Reste à payer')}</span><b>${fmt(Math.max(0,d))}</b></div>
 <div class="row-btns">${d>0?`<button class="btn pri" data-act="repay" data-id="${cid}">${ic('inn',18)} ${t('Il a payé')}</button>`:''}<button class="btn" data-act="newCredit" data-id="${cid}">${ic('plus',18)} ${t('Nouveau crédit')}</button>${d>0&&c.phone?`<a class="btn wa" data-act="remind" data-id="${cid}" href="${esc(waLink(c.phone,reminderText(c)))}" target="_blank" rel="noopener">${ic('chat',18)} ${t('Rappel')}</a>`:''}</div>
 <h2 class="sec">${t('Crédits')}</h2><div class="list">${crH}</div><h2 class="sec">${t('Remboursements')}</h2><div class="list">${rbH}</div>`)}
function openClient(id){const c=id?client(id):{name:'',phone:''};modal(id?'Modifier le client':'Nouveau client',`<form data-form="client" data-id="${id||''}"><div class="field"><label for="cn">Nom</label><input id="cn" required maxlength="40" value="${esc(c.name)}"></div><div class="field"><label for="cp">Téléphone (facultatif)</label><input id="cp" inputmode="tel" placeholder="${phEx()}" value="${esc(c.phone?fmtPhone(c.phone):'')}"></div>${PH_HINT}<p class="err" id="cerr"></p><button class="btn pri wide">Enregistrer</button>${id?`<div class="row-btns"><button type="button" class="btn danger" data-act="delClient" data-id="${id}">Supprimer ce client</button></div>`:''}</form>`)}

// ----- Caisse -----
let K={};
function openCaisse(kind){K={kind};const c=cash();
 const T={retrait:['Retirer de l’argent','Montant retiré','Ex. dépôt à la banque, argent pour la maison'],apport:['Ajouter de l’argent','Montant ajouté','Ex. monnaie apportée'],comptage:['Compter la caisse','Argent compté dans la caisse','Facultatif']}[kind];
 modal(T[0],`<form data-form="caisse"><p>La caisse devrait contenir <b>${fmt(c)}</b>.</p><div class="field"><label for="ka">${T[1]}</label><input id="ka" inputmode="numeric" placeholder="0" autocomplete="off"></div><div class="field"><label for="kn">Note</label><input id="kn" maxlength="60" placeholder="${T[2]}"></div>${kind==='comptage'?'<p class="note">S’il y a une différence, elle est enregistrée comme « écart » pour que la caisse redevienne juste.</p>':''}<p class="err" id="kerr"></p><button class="btn pri wide">Enregistrer</button></form>`)}
function showRecovery(c,first){modal('Code de secours',`<p>${first?'Votre boutique est créée. ':''}Si vous oubliez votre code secret, ce code de secours vous permettra d’en choisir un nouveau.</p><p class="code">${fmtRec(c)}</p><p><b>Écrivez-le sur un papier et rangez-le en lieu sûr.</b> Il ne sera plus affiché.</p><button class="btn pri wide" data-act="close">Je l’ai écrit</button>`)}

// ----- Produits -----
function openProduct(id){const p=id?prod(id):{name:'',price:'',cost:'',stock:'',alert:5};
 modal(id?'Modifier le produit':'Nouveau produit',`<form data-form="product" data-id="${id||''}"><div class="field"><label for="pn">Nom</label><input id="pn" required maxlength="40" value="${esc(p.name)}"></div>
 <div class="grid2"><div class="field"><label for="pp">Prix de vente (F)</label><input id="pp" required inputmode="numeric" value="${p.price}"></div><div class="field"><label for="pc">Prix d’achat (F)</label><input id="pc" inputmode="numeric" value="${p.cost}"></div>
 <div class="field"><label for="ps">Quantité en stock</label><input id="ps" inputmode="numeric" value="${p.stock}"></div><div class="field"><label for="pa">Alerte si moins de</label><input id="pa" inputmode="numeric" value="${p.alert}"></div></div>
 <p class="note">Le prix d’achat sert à calculer le bénéfice. Il n’est visible que par le propriétaire.</p><p class="err" id="perr"></p>
 <button class="btn pri wide">Enregistrer</button>${id?`<div class="row-btns"><button type="button" class="btn danger" data-act="delProd" data-id="${id}">Supprimer ce produit</button></div>`:''}</form>`)}

// ----- Équipe -----
function openMember(){modal('Ajouter un vendeur',`<form data-form="member"><div class="field"><label for="mn">Prénom</label><input id="mn" required maxlength="30"></div><div class="field"><label for="mp">Numéro de téléphone</label><input id="mp" required inputmode="tel" placeholder="${phEx()}"></div>${PH_HINT}<p class="err" id="merr"></p><button class="btn pri wide">Ajouter</button></form>`)}
function showCode(u,why){modal('Code d’activation',`<p>${why}</p><p>Donnez ce code à <b>${esc(u.name)}</b> (${fmtPhone(u.phone)}). Il sert une seule fois : à la première connexion, la personne choisit son propre code secret.</p><p class="code">${u.act.replace(/(\d{3})(\d{3})/,'$1 $2')}</p><p class="note">Le code reste visible dans « Équipe » tant qu’il n’a pas été utilisé.</p><button class="btn pri wide" data-act="close">J’ai noté le code</button>`)}

// ----- Mon code -----
let C={};
function openChangePin(){C={step:0};drawChange()}
function drawChange(){const t=['Tapez votre code actuel','Choisissez le nouveau code','Tapez le nouveau code une 2e fois'][C.step];
 modal('Changer mon code',`<p style="text-align:center"><b>${t}</b></p>${pinHTML()}`);
 setPin(async v=>{
  if(C.step===0){if(Cloud.on()){C.old=v;C.step=1;drawChange();return}const e=await checkPin(me,v);if(e)return e;C.step=1;drawChange();return}
  if(C.step===1){if(weak(v))return WEAK;C.n=v;C.step=2;drawChange();return}
  if(v!==C.n){C.step=1;drawChange();setPin(pinCb,'Les deux codes sont différents. Recommencez.');return}
  if(Cloud.on()){const r=await Cloud.call('change_pin',{old_pin:C.old,new_pin:v},C.old);if(!r.ok){C={step:0};drawChange();setPin(pinCb,r.error);return}}
  await setUserPin(me,v);save();closeModal();toast('Votre code a été changé.');
 });
}

// ----- Abonnement : écrans -----
// Appli installée depuis un store (Play Store / App Store) : pas de paiement Wave/Orange Money dans l'appli,
// car les règles des stores imposent leur propre système pour les abonnements numériques.
const STORE=!!window.SB_NATIVE;
const STORE_MSG='Pendant la période de test, Sama Boutique est gratuite. Aucun paiement n’est demandé dans l’application.';
function subBanner(){const x=subState(),o=isOwner()&&!STORE,pay=o?`<a class="btn sm pri" href="#abonnement">${ic('card',18)} ${t('Payer')}</a>`:'';
 if(x.st==='expire')return `<div class="card subx sec0"><b>${ic('alert',18)} Abonnement terminé.</b> Les ventes et dépenses ne peuvent plus être enregistrées. Vos données sont gardées. ${o?pay:'Prévenez le propriétaire.'}</div>`;
 if(x.st==='grace')return `<div class="card alert sec0"><b>${ic('alert',18)} Abonnement terminé le ${day(x.end)}.</b> Encore ${x.days} jour(s) pour payer avant le blocage des ventes. ${o?pay:'Prévenez le propriétaire.'}</div>`;
 if(x.days<=7)return `<div class="card alert sec0"><b>${x.st==='essai'?t('Essai gratuit'):'Abonnement'} : ${x.days} ${t('jours')} restants.</b> ${pay}</div>`;
 return x.st==='essai'?`<p class="note sec0">${t('Essai gratuit')} : ${x.days} ${t('jours')} restants.</p>`:''}
function subBlocked(){modal('Abonnement terminé',`<p>Les ventes et les dépenses ne peuvent plus être enregistrées tant que l’abonnement n’est pas renouvelé. Toutes vos données sont gardées et restent consultables.</p>${STORE?'<p><b>Mettez à jour l’application depuis le store pour continuer.</b></p>':isOwner()?`<a class="btn pri wide" href="#abonnement">${ic('card')} Renouveler l’abonnement</a>`:'<p><b>Prévenez le propriétaire de la boutique.</b></p>'}`)}
let SB={months:1};
function payNow(provider){const plan=SB.plan||fitPlan(),months=SB.months,amount=PLANS[plan].price*months;
 if(!planOk(plan)){toast(planWhy(plan)+'.');return}
 const name=provider==='wave'?'Wave':'Orange Money';
 if(db.demo){modal(`Payer avec ${name}`,`<p><b>Boutique d’exemple : paiement simulé.</b> Aucun argent n’est débité.</p><p>${esc(PLANS[plan].label)} · ${months} mois · <b>${fmt(amount)}</b></p><button class="btn pri wide" data-act="paySim" data-p="${provider}">Simuler le paiement réussi</button>`);return}
 modal(`Payer avec ${name}`,`<p>${esc(PLANS[plan].label)} · ${months} mois · <b>${fmt(amount)}</b></p><p>Le paiement en ligne s’activera quand l’application sera reliée au serveur en ligne et au compte marchand ${name} de Sama Boutique. En attendant, votre accès continue normalement.</p><button class="btn wide" data-act="close">${t('Fermer')}</button>`)}

// ---------- Écrans ----------
let feedMine=false,opFilter='all',period='jour',opMonth='',perMonth='';
const ROUTES={vente:'Espace de vente',operations:'Opérations',credits:'Crédits clients',produits:'Mes produits',bilan:'Mon bilan',equipe:'Équipe',abonnement:'Mon abonnement',compte:'Mon compte',plus:'Plus'};
const OWNER_ONLY=['bilan','equipe','abonnement'];
function route(){let r=location.hash.slice(1);if(!ROUTES[r]||(OWNER_ONLY.includes(r)&&me.role!=='owner'))r='vente';return r}
const isOwner=()=>me.role==='owner';

// Copie de la boutique (propriétaire) : un tableau de toutes les opérations, lisible dans Excel ou Google Sheets.
function csvCopy(){const q=v=>{if(typeof v!=='number'&&/^[=+\-@\t\r]/.test(String(v??'')))v="'"+v;v=String(v??'');return /[;"\n\r]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
 const T={vente:'Vente',depense:'Dépense',remb:'Remboursement',ajust:'Correction de stock',caisse:'Caisse',info:'Note'};
 const rows=[['Date','Heure','Type','Saisi par','Client','Détail','Paiement','Entrée (F)','Sortie (F)','Annulée']];
 for(const o of db.ops){const x=opInfo(o),d=new Date(o.at),a=x.a||0;
  rows.push([dkey(o.at),pad(d.getHours())+':'+pad(d.getMinutes()),T[o.type]||o.type,user(o.by)?.name||'',o.client?client(o.client)?.name||'':'',[x.t,x.s].filter(Boolean).join(' · '),o.pay?PAY[o.pay]||'':'',x.sign>0?a:'',x.sign<0?a:'',o.void?'oui':''])}
 rows.push([],['Clients','','','','','Doit encore (F)'],...db.clients.map(c=>[c.name,c.phone?fmtPhone(c.phone):'','','','',owed(c.id)]));
 rows.push([],['Produits','Prix de vente (F)','Prix d’achat (F)','Stock'],...db.products.map(p=>[p.name,p.price,p.cost||'',p.stock]));
 return '\ufeff'+rows.map(r=>r.map(q).join(';')).join('\r\n')}
async function shareFile(name,text){
 if(window.SB_SHARE){await window.SB_SHARE(name,text);return}
 const f=new File([text],name,{type:'text/csv'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:name});return}catch(e){if(e&&e.name==='AbortError')return}}
 const u=URL.createObjectURL(f),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),5000)}
function opInfo(o){
 if(o.type==='vente'){const n=sum(o.items,'qty');return{icon:'receipt',t:o.pay==='credit'&&!n?`${t('Crédit')} · ${client(o.client)?.name||''}`:n?`${t('Vente')} · ${n}`:t('Vente'),s:[t(PAY[o.pay]),o.client&&n?client(o.client)?.name||'':'',o.note||'',o.due?`${t('À rembourser le')} ${dDay(o.due)}`:''].filter(Boolean).join(' · '),a:o.amount,sign:1}}
 if(o.type==='depense')return{icon:'out',t:`${t('Dépense')} · ${t(o.cat)}`,s:[o.note,o.restock?`+${o.restock.qty} ${o.restock.name}`:'',t(PAY[o.pay])].filter(Boolean).join(' · '),a:o.amount,sign:-1};
 if(o.type==='remb')return{icon:'inn',t:`${t('Remboursement')} · ${client(o.client)?.name||''}`,s:t(PAY[o.pay]),a:o.amount,sign:1};
 if(o.type==='caisse')return{icon:'wallet',t:{retrait:'Retrait de caisse',apport:'Argent ajouté en caisse',comptage:'Comptage de caisse · écart'}[o.kind],s:o.note||'',a:Math.abs(o.delta),sign:o.delta<0?-1:1};
 if(o.type==='ajust')return{icon:'box',t:`Stock corrigé · ${o.name} (${o.delta>0?'+':''}${o.delta})`,s:''};
 return{icon:'history',t:o.text,s:''};
}
function opRow(o,act){const x=opInfo(o),by=user(o.by)?.name||'—';
 return `<div class="row${o.void?' void':''}"><div class="ico${x.sign<0?' m':''}">${ic(x.icon)}</div><div class="grow"><b>${esc(x.t)}</b><small class="mute">${esc([by,when(o.at),x.s].filter(Boolean).join(' · '))}${o.void?' · annulée':''}</small></div>${x.a?`<span class="amt ${x.sign<0?'m':'p'}">${x.sign<0?'−':'+'} ${fmt(x.a)}</span>`:''}${act&&o.type==='vente'&&!o.void?`<button class="btn sm" data-act="rcpt" data-id="${o.id}" aria-label="${t('Reçu')}">${ic('receipt',18)}</button>`:''}${act&&isOwner()&&!o.void&&['vente','depense','remb','ajust','caisse'].includes(o.type)?`<button class="btn sm" data-act="void" data-id="${o.id}">${t('Annuler')}</button>`:''}</div>`}


const VIEWS={
vente(){
 const td=today(),ops=live(),sales=ops.filter(o=>o.type==='vente'&&dkey(o.at)===td);
 const by=k=>sum(sales.filter(o=>o.pay===k),'amount');
 const low=db.products.filter(p=>p.stock<=p.alert);
 const feed=db.ops.filter(o=>seeOp(o)&&(!feedMine||o.by===me.id)).slice(-5).reverse();
 const bkOld=!Cloud.on()&&isOwner()&&db.ops.length>=20&&Date.now()-(db.shop.lastBackup||db.shop.created||0)>7*DAY;
 return `${subBanner()}${bkOld?`<div class="card alert sec0"><b>${ic('alert',18)} Vos données sont seulement sur ce téléphone.</b> Faites une sauvegarde chaque semaine. <a class="btn sm pri" href="#compte">Sauvegarder</a></div>`:''}<div class="big2"><button class="bigbtn sell" data-act="sale">${ic('receipt',44)} ${t('J’ai vendu')}</button><button class="bigbtn spend" data-act="expense">${ic('out',44)} ${t('J’ai dépensé')}</button></div>
 <div class="stats"><div class="stat dark">${ic('cash',28)}<span class="sl">${isOwner()?t('Espèces en caisse'):t('Espèces reçues aujourd’hui')}</span><b>${fmt(isOwner()?cash():cashToday())}</b>${isOwner()?`<div class="chips" style="margin-top:10px"><button class="chip" data-act="caisse" data-v="comptage">${t('Compter')}</button><button class="chip" data-act="caisse" data-v="retrait">${t('Retirer')}</button><button class="chip" data-act="caisse" data-v="apport">${t('Ajouter')}</button></div>`:''}</div>
 <div class="stat">${ic('receipt',28)}<span class="sl">${t('Ventes du jour')}</span><b>${fmt(sum(sales,'amount'))}</b><small><i class="dot" style="background:${PAYC.wave}"></i> ${fmt(by('wave'))} &nbsp; <i class="dot" style="background:${PAYC.om}"></i> ${fmt(by('om'))}</small></div>
 <a class="stat" href="#credits">${ic('credit',28)}<span class="sl">${t('Crédits à recevoir')}</span><b>${fmt(totalOwed())}</b></a></div>
 ${low.length?`<a class="card alert sec" href="#produits" style="display:block;color:inherit;text-decoration:none"><b>${ic('alert',18)} ${t('Stock bas')} :</b> ${low.map(p=>`${esc(p.name)} (${p.stock})`).join(', ')}</a>`:''}
 <section class="card sec"><div class="head" style="margin-bottom:12px"><h2>${t('Ce qui se passe dans la boutique')}</h2><a href="#operations" class="btn sm">${ic('history',18)} ${t('Historique')}</a></div>
 <div class="chips" style="margin-bottom:8px"><button class="chip${feedMine?'':' on'}" data-act="feed" data-v="0">${t('Toute l’équipe')}</button><button class="chip${feedMine?' on':''}" data-act="feed" data-v="1">${t('Mes opérations')}</button></div>
 <div class="feed">${feed.map(o=>opRow(o)).join('')||`<p class="mute">${t('Rien pour le moment.')}</p>`}</div></section>`;
},
operations(){
 const F=tl({all:'Tout',vente:'Ventes',depense:'Dépenses',remb:'Remboursements'});
 const MAX=300,[ma,mb]=opMonth&&isOwner()?monthRange(opMonth):[0,Infinity];
 const all=db.ops.filter(o=>seeOp(o)&&o.at>=ma&&o.at<mb&&(opFilter==='all'||o.type===opFilter)).slice().reverse(),list=opMonth?all.slice(0,3000):all.slice(0,MAX);
 let last='',html='';const td=today(),y=dkey(Date.now()-864e5);
 for(const o of list){const k=dkey(o.at);if(k!==last){last=k;html+=`<div class="dayh">${k===td?t('Aujourd’hui'):k===y?t('Hier'):new Date(o.at).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',...(k.slice(0,4)!==td.slice(0,4)?{year:'numeric'}:{})})}</div>`}html+=opRow(o,true)}
 return `<div class="head"><div><h1>${t('Opérations')}</h1></div></div>
 <div class="chips" style="margin-bottom:12px">${Object.entries(F).map(([k,l])=>`<button class="chip${opFilter===k?' on':''}" data-act="opf" data-v="${k}">${l}</button>`).join('')}</div>
 ${isOwner()?`<div class="field monthpick"><label for="om">${t('Voir un mois')}</label><div class="chips"><input id="om" type="month" max="${thisMonth()}" value="${opMonth}">${opMonth?`<button class="chip" data-act="omClear">${t('Plus récentes')}</button>`:''}</div></div>${opMonth?`<p class="mute">${esc(monthName(opMonth))} · ${all.length} ${t('opération(s)')}</p>`:''}`:''}
 <div class="card feed">${html||`<p class="mute">${t('Aucune opération.')}</p>`}</div>${isOwner()&&!opMonth&&all.length>MAX?`<p class="note sec">${t('Seules les 300 dernières opérations sont affichées. Pour voir plus ancien, choisissez un mois.')}</p>`:''}${isOwner()?'<p class="note sec">Seul le propriétaire peut annuler une opération, avec son code. L’opération reste visible, barrée.</p>':`<p class="note sec">${t('Vous voyez les ventes et dépenses de toute l’équipe des 7 derniers jours, et tous les crédits pas encore remboursés.')}</p>`}`;
},
credits(){
 const list=db.clients.map(c=>({...c,d:owed(c.id),...clientDue(c.id)})).sort((a,b)=>(b.late-a.late)||(b.d-a.d));
 const lateTot=sum(list,'lateAmt');
 return `<div class="head"><div><h1>${t('Crédits clients')}</h1></div><div class="chips"><button class="btn pri" data-act="newCredit">${ic('plus')} ${t('Nouveau crédit')}</button><button class="btn" data-act="newClient">${ic('plus')} ${t('Nouveau client')}</button></div></div>
 <div class="stats"><div class="stat dark">${ic('credit',28)}<span class="sl">${t('Total à recevoir')}</span><b>${fmt(totalOwed())}</b></div>${lateTot?`<div class="stat">${ic('alert',28)}<span class="sl">${t('Dont en retard')}</span><b style="color:var(--red,#b3261e)">${fmt(lateTot)}</b></div>`:''}</div>
 <div class="card list sec">${list.map(c=>`<div class="item" style="flex-wrap:wrap"><div class="av">${esc(initial(c.name))}</div><button class="grow linkrow" data-act="clientCard" data-id="${c.id}" style="all:unset;flex:1;cursor:pointer;min-width:0"><b>${esc(c.name)}</b><small class="mute" style="display:block">${esc([c.phone?fmtPhone(c.phone):t('Pas de numéro'),c.d>0&&c.due?(c.late?`${t('En retard')} · ${t('prévu le')} ${dDay(c.due)}`:`${t('À rembourser le')} ${dDay(c.due)}`):'',c.remindedAt?`${t('Dernier rappel')} ${when(c.remindedAt)}`:''].filter(Boolean).join(' · '))}</small></button><span class="amt ${c.d>0?'m':'p'}">${c.d>0?fmt(c.d):t('Rien à payer')}</span>${c.late?`<span class="tag warn">${t('En retard')}</span>`:''}<button class="btn sm" data-act="clientCard" data-id="${c.id}">${t('Détail')}</button>${c.d>0?`<button class="btn sm" data-act="repay" data-id="${c.id}">${ic('inn',18)} ${t('Il a payé')}</button>${c.phone?`<a class="btn sm wa" data-act="remind" data-id="${c.id}" href="${esc(waLink(c.phone,reminderText(c)))}" target="_blank" rel="noopener">${ic('chat',18)} ${t('Rappel')}</a>`:`<button class="btn sm" data-act="remindNo" data-id="${c.id}">${ic('chat',18)} ${t('Rappel')}</button>`}`:''}<button class="btn sm" data-act="editClient" data-id="${c.id}" aria-label="Modifier ${esc(c.name)}">${ic('edit',18)}</button></div>`).join('')||`<p class="mute">${t('Aucun client. Appuyez sur « Nouveau crédit » pour noter le premier.')}</p>`}</div>`;
},
produits(){
 const o=isOwner();
 return `<div class="head"><div><h1>${t('Mes produits')}</h1></div>${o?`<button class="btn pri" data-act="newProd">${ic('plus')} ${t('Nouveau produit')}</button>`:''}</div>
 <div class="field"><label for="pq">${t('Chercher')}</label><input id="pq" type="search" placeholder="Nom du produit"></div>
 <div class="card list" id="plist">${db.products.slice().sort((a,b)=>a.name.localeCompare(b.name,'fr')).map(p=>`<div class="item" data-name="${esc(p.name.toLowerCase())}"><div class="ico pi">${esc(initial(p.name))}</div><div class="grow"><b>${esc(p.name)}</b><small class="mute">${fmt(p.price)}${o&&p.cost?` · achat ${fmt(p.cost)}`:''}</small></div><span class="tag${p.stock<=p.alert?' warn':''}">${p.stock} ${t('en stock')}</span>${o?`<button class="btn sm" data-act="editProd" data-id="${p.id}" aria-label="Modifier ${esc(p.name)}">${ic('edit',18)}</button>`:''}</div>`).join('')||'<p class="mute">Aucun produit.</p>'}</div>`;
},
bilan(){
 const [from,to]=periodRange(period),ops=live().filter(o=>o.at>=from&&o.at<to);
 const v=ops.filter(o=>o.type==='vente'),d=ops.filter(o=>o.type==='depense');
 const ventes=sum(v,'amount'),cogs=sum(v,o=>o.cogs??sum(o.items,i=>i.qty*(i.cost||0))),achats=sum(d.filter(o=>o.cat===CATS[0]),'amount'),dep=sum(d.filter(o=>o.cat!==CATS[0]),'amount'),ben=ventes-cogs-dep,extra=sum(v,'extra');
 const bars=rows=>{const m=Math.max(1,...rows.map(r=>r[1]));return `<div class="bars">${rows.map(([l,x])=>`<div class="r"><span>${esc(l)}</span><span class="t"><i style="width:${x/m*100}%"></i></span><b>${fmt(x)}</b></div>`).join('')}</div>`};
 const top={};v.forEach(o=>o.items.forEach(i=>{const t=top[i.pid]||(top[i.pid]={n:i.name,q:0,a:0});t.q+=i.qty;t.a+=i.qty*i.price}));
 const P={jour:'Aujourd’hui','7j':'7 derniers jours',mois:'Ce mois',moisp:'Mois dernier',annee:'Cette année',choix:'Choisir un mois'},PL=period==='choix'?monthName(perMonth||thisMonth()):P[period];
 return `<div class="head"><div><h1>${ben>=0?'Bénéfice estimé : ':'Perte estimée : '}${fmt(Math.abs(ben))}</h1><div class="mute">Mon bilan · ${esc(PL)}</div></div><div class="chips">${Object.entries(P).map(([k,l])=>`<button class="chip${period===k?' on':''}" data-act="per" data-v="${k}">${l}</button>`).join('')}</div></div>${period==='choix'?`<div class="field monthpick"><label for="pm">Mois</label><input id="pm" type="month" max="${thisMonth()}" value="${perMonth||thisMonth()}"></div>`:''}
 <div class="stats"><div class="stat">Ventes<b>${fmt(ventes)}</b><small>${v.length} vente(s)</small></div><div class="stat">Coût des produits vendus<b>${fmt(cogs)}</b><small>Prix d’achat × quantités</small></div><div class="stat">Dépenses<b>${fmt(dep)}</b><small>Hors achats de marchandise</small></div><div class="stat dark">Bénéfice estimé<b>${fmt(ben)}</b><small>Ventes − coût − dépenses</small></div></div>
 <div class="cols sec"><div class="card"><h2>Ventes par moyen de paiement</h2>${bars(Object.keys(PAY).map(k=>[PAY[k],sum(v.filter(o=>o.pay===k),'amount')]))}</div>
 <div class="card"><h2>Ventes par vendeur</h2>${bars(db.users.map(u=>[u.name,sum(v.filter(o=>o.by===u.id),'amount')]))}</div></div>
 <div class="card sec"><h2>Produits les plus vendus</h2><table><thead><tr><th>Produit</th><th class="n">Quantité</th><th class="n">Montant</th></tr></thead><tbody>${Object.values(top).sort((a,b)=>b.a-a.a).slice(0,8).map(t=>`<tr><td>${esc(t.n)}</td><td class="n">${t.q}</td><td class="n">${fmt(t.a)}</td></tr>`).join('')||'<tr><td colspan="3" class="mute">Aucune vente sur la période.</td></tr>'}</tbody></table></div>
 <p class="note sec">Achats de marchandise sur la période : ${fmt(achats)}. Ils remplissent le stock et ne sont donc pas retirés du bénéfice ; c’est le prix d’achat des produits vendus qui l’est. Les retraits et ajouts d’argent en caisse ne changent pas le bénéfice.${extra?` Les ventes « autre montant » (${fmt(extra)}) n’ont pas de prix d’achat connu : le bénéfice est surestimé d’autant.`:''}</p>`;
},
equipe(){
 return `<div class="head"><div><h1>Équipe</h1><div class="mute">Chacun a son numéro et son code. Chaque saisie porte son nom.</div></div><button class="btn pri" data-act="newMember">${ic('plus')} Ajouter un vendeur</button></div>
 <div class="card list">${db.users.filter(u=>!u.removed).map(u=>{const lock=(u.lockUntil||0)>Date.now();const st=!u.active?'<span class="tag off">Désactivé</span>':!u.pin?`<span class="tag warn">Code d’activation : ${u.act}</span>`:lock?`<span class="tag warn">Bloqué jusqu’à ${hm(u.lockUntil)}</span>`:'<span class="tag">Actif</span>';
  return `<div class="item" style="flex-wrap:wrap"><div class="av">${esc(initial(u.name))}</div><div class="grow"><b>${esc(u.name)}${u.id===me.id?' (vous)':''}</b><small class="mute">${ROLE[u.role]} · ${fmtPhone(u.phone)}</small></div>${st}${u.role!=='owner'?`<div class="chips"><button class="btn sm" data-act="resetM" data-id="${u.id}">Réinitialiser l’accès</button><button class="btn sm" data-act="toggleM" data-id="${u.id}">${u.active?'Désactiver':'Réactiver'}</button><button class="btn sm danger" data-act="removeM" data-id="${u.id}">Retirer</button></div>`:''}</div>`}).join('')}</div>
 <p class="note sec">« Désactiver » bloque l’accès pour un temps. « Retirer » efface le nom et le numéro du vendeur pour toujours ; ses ventes restent dans vos comptes.</p><p class="note">Code oublié ou nouveau téléphone : « Réinitialiser l’accès » donne un nouveau code d’activation. Après 5 codes faux, l’accès est bloqué 5 minutes, puis plus longtemps à chaque nouveau blocage.</p>`;
},
abonnement(){
 const s=sub(),x=subState(),need=fitPlan(),cur=SB.plan&&planOk(SB.plan)?SB.plan:planOk(s.plan)?s.plan:need;SB.plan=cur;
 const ST={essai:'Essai gratuit',actif:'Actif',grace:'À renouveler',expire:'Terminé'};
 return `<div class="head"><div><h1>${t('Mon abonnement')}</h1><div class="mute">${esc(PLANS[s.plan].label)} · ${ST[x.st]} · jusqu’au ${day(x.end)}</div></div><span class="tag${x.st==='grace'||x.st==='expire'?' warn':''}">${ST[x.st]}</span></div>
 ${subBanner()}
 ${STORE?`<div class="card sec"><p>${STORE_MSG}</p></div>`:`
 <h2 class="sec">1. Taille de votre boutique</h2><p class="mute">Votre activité : ${sellersCount()} vendeur(s) en plus de vous · ${sales30()} vente(s) sur les 30 derniers jours. La formule tient compte des deux.</p>${x.st==='actif'&&!planOk(s.plan)?`<div class="card alert"><b>${ic('alert',18)} Votre activité dépasse la formule « ${esc(PLANS[s.plan].label)} ».</b> Elle reste valable jusqu’au ${day(x.end)} ; au prochain paiement, la formule « ${esc(PLANS[need].label)} » sera demandée.</div>`:''}
 <div class="plans">${Object.entries(PLANS).map(([k,p])=>{const ok=planOk(k),why=planWhy(k);return `<button class="plan${k===cur?' on':''}" data-act="pickPlan" data-v="${k}" ${ok?'':'disabled'} aria-pressed="${k===cur}"><b>${esc(p.label)}</b><span class="pp">${fmt(p.price)}<small> / mois</small></span><small>${p.sellers===Infinity?'Vendeurs et ventes illimités':`Jusqu’à ${p.sellers} vendeur${p.sellers>1?'s':''} · ${fmtN(p.sales)} ventes / mois`}</small>${ok?'':`<small class="err">${why}</small>`}</button>`}).join('')}</div>
 <h2 class="sec">2. Durée</h2><div class="chips">${DURATIONS.map(m=>`<button class="chip${SB.months===m?' on':''}" data-act="pickMonths" data-v="${m}">${m} mois</button>`).join('')}</div>
 <div class="total sec"><span>${t('Total')}</span><b>${fmt(PLANS[cur].price*SB.months)}</b></div>
 <div class="big2"><button class="bigbtn wavebtn" data-act="pay" data-p="wave"><i class="dot" style="background:${PAYC.wave};width:22px;height:22px"></i> ${t('Payer')} avec Wave</button><button class="bigbtn ombtn" data-act="pay" data-p="om"><i class="dot" style="background:${PAYC.om};width:22px;height:22px"></i> ${t('Payer')} avec Orange Money</button></div>
 <p class="note">Le temps payé s’ajoute à la fin de l’essai ou de l’abonnement en cours : rien n’est perdu en payant en avance. Après la date de fin, ${GRACE_DAYS} jours de grâce, puis les ventes sont bloquées (les données restent consultables).</p>`}
 <div class="card sec"><h2>Paiements</h2><table><thead><tr><th>Date</th><th>Formule</th><th class="n">Montant</th></tr></thead><tbody>${s.payments.slice().reverse().map(p=>`<tr><td>${day(p.at)}</td><td>${esc(PLANS[p.plan].label)} · ${p.months} mois · ${PAY[p.provider]||p.provider}${p.ref==='SIMUL'?' (simulé)':''}</td><td class="n">${fmt(p.amount)}</td></tr>`).join('')||'<tr><td colspan="3" class="mute">Aucun paiement.</td></tr>'}</tbody></table></div>`;
},
compte(){
 return `<div class="head"><div><h1>Mon compte</h1><div class="mute">${esc(me.name)} · ${ROLE[me.role]} · ${fmtPhone(me.phone)}</div></div></div>
 <div class="card list"><div class="item" style="flex-wrap:wrap"><div class="ico">${ic('chat')}</div><div class="grow"><b>${t('Langue')}</b></div>${langSw()}</div><div class="item"><div class="ico">${ic('shield')}</div><div class="grow"><b>${t('Mon code secret')}</b><small class="mute">6 chiffres. Ne le donnez à personne.</small></div><button class="btn sm" data-act="chgPin">Changer</button></div>
 ${isOwner()?`<div class="item"><div class="ico">${ic('store')}</div><div class="grow"><b>${t('Pays de la boutique')}</b><small class="mute">${esc((COUNTRIES.find(c=>c[0]===CC())||['',''])[1])} (+${CC()}) · numéros tapés sans « + »</small></div><button class="btn sm" data-act="country">${t('Changer de pays')}</button></div>`:''}
 ${isOwner()&&db.shop.agent?`<div class="item"><div class="ico">${ic('users')}</div><div class="grow"><b>Code du commercial</b><small class="mute">${esc(db.shop.agent)} · la personne qui vous a présenté Sama Boutique</small></div></div>`:''}
 ${isOwner()?`<div class="item"><div class="ico">${ic('wallet')}</div><div class="grow"><b>Fonds de caisse au départ</b><small class="mute">Argent déjà dans la caisse avant la première vente : ${fmt(db.shop.cashStart)}</small></div><button class="btn sm" data-act="cashStart">Modifier</button></div>
 ${Cloud.on()?`<div class="item"><div class="ico">${ic('cloud')}</div><div class="grow"><b>Données en ligne</b><small class="mute">Retrouvez votre boutique sur n’importe quel téléphone avec votre numéro et votre code. ${Cloud.pending()?Cloud.pending()+' saisie(s) en attente d’envoi.':'Tout est envoyé.'}</small></div><button class="btn sm" data-act="cloudSt">Envoyer</button></div>${isOwner()?`<div class="item"><div class="ico">${ic('receipt')}</div><div class="grow"><b>Copie de ma boutique</b><small class="mute">Fichier tableau (Excel) de toutes les opérations, des clients et des produits, à garder ou à envoyer par WhatsApp ou e-mail. ${db.shop.lastCopy?`Dernière copie : ${esc(day(db.shop.lastCopy))}.`:''}</small></div><button class="btn sm" data-act="copyShop">Télécharger</button></div>`:''}`:`<div class="item"><div class="ico">${ic('store')}</div><div class="grow"><b>Sauvegarde</b><small class="mute">Texte chiffré avec votre code, à garder ailleurs. ${db.shop.lastBackup?`Dernière : ${esc(day(db.shop.lastBackup))}.`:'Aucune sauvegarde pour l’instant.'} Données : ${Math.ceil(JSON.stringify(db).length/1024)} Ko.</small></div><button class="btn sm" data-act="backup">Copier</button> <button class="btn sm" data-act="restore">Restaurer</button></div>`}
 <div class="item"><div class="ico">${ic('shield')}</div><div class="grow"><b>Code de secours</b><small class="mute">10 chiffres sur papier, si vous oubliez votre code secret.</small></div><button class="btn sm" data-act="newRec">Nouveau</button></div>`:''}
 <div class="item"><div class="ico">${ic('logout')}</div><div class="grow"><b>Se déconnecter</b><small class="mute">${Cloud.on()?'Envoie vos saisies puis efface la boutique de ce téléphone. Elle reste en ligne.':'Le prochain vendeur pourra se connecter.'}</small></div><button class="btn sm" data-act="logout">Sortir</button></div></div>
 ${isOwner()&&!Cloud.on()?`<div class="row-btns"><button class="btn danger" data-act="wipe">Effacer toutes les données de ce téléphone</button></div>`:''}
 ${isOwner()&&Cloud.on()?`<div class="row-btns"><button class="btn danger" data-act="delAcc">Supprimer mon compte et la boutique</button></div>`:''}`;
},
plus(){
 const L=[['produits','box','Mes produits'],...(isOwner()?[['bilan','chart','Mon bilan'],['equipe','users','Équipe'],['abonnement','card','Mon abonnement']]:[]),['compte','shield','Mon compte']];
 return `<h1>${t('Plus')}</h1>${langSw()}${voiceOn?`<p class="note">${esc(voiceInfo())}</p>`:''}<div class="card list sec">${L.map(([r,i,l])=>`<a class="item" href="#${r}" style="color:inherit;text-decoration:none"><div class="ico">${ic(i)}</div><div class="grow"><b>${t(l)}</b></div></a>`).join('')}<button class="item" data-act="privacy" style="width:100%;background:none;border:0;border-top:1px solid var(--line);text-align:left"><div class="ico">${ic('shield')}</div><div class="grow"><b>${t('Confidentialité')}</b></div></button><button class="item" data-act="logout" style="width:100%;background:none;border:0;border-top:1px solid var(--line);text-align:left"><div class="ico m">${ic('logout')}</div><div class="grow"><b>${t('Se déconnecter')}</b></div></button></div>`;
}};

function shell(r){
 const nav=(k,i)=>`<a href="#${k}" class="${r===k?'on':''}" ${r===k?'aria-current="page"':''}>${ic(i)} ${t(ROUTES[k])}</a>`;
 const bn=(k,i,l)=>`<a href="#${k}" class="${r===k||(k==='plus'&&['bilan','equipe','abonnement','compte'].includes(r))?'on':''}">${ic(i,26)}<span>${t(l)}</span></a>`;
 return `<div class="shell"><aside class="side"><div class="brand"><img class="logo" src="icon.svg" alt="" width="52" height="52"><div><b>Sama Boutique</b><small>Ma boutique, mon argent.</small></div></div>
 <div class="shopcard">${ic('store')}<div><b>${esc(db.shop.name)}</b><small class="mute">${t(ROLE[me.role])}</small></div></div>
 <div class="navh">${t('Au quotidien')}</div><nav class="nav">${nav('vente','store')}${nav('operations','history')}${nav('credits','credit')}${nav('produits','box')}</nav>
 ${isOwner()?`<div class="navh">${t('Gestion')}</div><nav class="nav">${nav('bilan','chart')}${nav('equipe','users')}${nav('abonnement','card')}</nav>`:''}
 <nav class="nav out">${nav('compte','shield')}<button data-act="logout">${ic('logout')} ${t('Se déconnecter')}</button></nav></aside>
 <div><header class="top"><div class="crumb">${esc(db.shop.name)} › <b>${t(ROUTES[r])}</b></div>${Cloud.badge()}<button class="btn sm voicebtn${voiceOn?' on':''}" data-act="voice" aria-pressed="${voiceOn}" aria-label="${voiceOn?t('Voix : oui'):t('Voix : non')}">${ic('vol',18)}</button><button class="btn sm" data-act="switchU" aria-label="${t('Changer de vendeur')}">${ic('users',18)} ${t('Changer')}</button><a class="who" href="#compte"><div class="av">${esc(initial(me.name))}</div><span><b>${esc(me.name)}</b><small>${t(ROLE[me.role])}</small></span></a></header><main id="main"></main></div>
 <nav class="bnav" aria-label="Navigation">${bn('vente','store','Vente')}${bn('operations','history','Opérations')}${bn('credits','credit','Crédits')}${bn('produits','box','Produits')}${bn('plus','more','Plus')}</nav></div>`;
}

let lastRoute='';
function render(){
 const app=$('#app');document.documentElement.lang=lang==='wo'?'wo':'fr';
 if(!db){if(CLOUD&&auth.step){app.innerHTML=viewLogin();mountLogin();return}app.innerHTML=viewOnboard();mountOnboard();return}
 if(!me){app.innerHTML=viewLogin();mountLogin();return}
 if(!me.active||!user(me.id)){logout();return}
 const r=route();
 app.innerHTML=shell(r);$('#main').innerHTML=VIEWS[r]();
 if(r!==lastRoute){lastRoute=r;window.scrollTo(0,0);say(ROUTES[r])}
}

// ---------- Lecture à voix haute (Web Speech API du téléphone) ----------
// Français : voix du téléphone (fonctionne sans internet si la voix française est installée).
// Wolof : voix wolof du téléphone si elle existe, sinon enregistrement humain (audio/wo/), sinon le texte français.
// Les chiffres du code secret ne sont JAMAIS lus.
var voiceOn=(()=>{try{return localStorage.getItem('samaBoutique.voice')==='1'}catch(e){return false}})();
const synth=typeof speechSynthesis!=='undefined'?speechSynthesis:null;
// Application installée : voix native du téléphone (native.js), plus fiable que la WebView.
const NT=window.SB_TTS||null;
const hasLang=l=>NT?(NT.langs()||[]).some(x=>String(x).toLowerCase().replace('_','-').startsWith(l)):!!pickVoice(l);
let voices=[];const loadVoices=()=>{try{voices=synth?synth.getVoices():[]}catch(e){voices=[]}};
if(synth){loadVoices();try{synth.addEventListener('voiceschanged',loadVoices)}catch(e){}}
const pickVoice=l=>voices.find(v=>(v.lang||'').toLowerCase().replace('_','-').startsWith(l));
const WO_REV=Object.fromEntries(Object.entries(WO).map(([f,w])=>[w,f]));
let WO_CLIPS={};fetch('audio/wo/index.json').then(r=>r.ok?r.json():{}).then(j=>{WO_CLIPS=j||{}}).catch(()=>{});
const sayClean=x=>String(x||'').replace(/\s+/g,' ').replace(/(\d) (?=\d{3}(\D|$))/g,'$1').replace(/(\d) ?F\b/g,'$1 francs').replace(/[·›|]/g,', ').replace(/[«»…]/g,'').trim();
let curAudio=null;
function speakNow(txt,v,l){if(NT){NT.speak(txt,v?v.lang:l,1).catch(()=>{});return}try{synth.cancel();const u=new SpeechSynthesisUtterance(txt);u.lang=v?v.lang:l;if(v)u.voice=v;u.rate=.95;synth.speak(u)}catch(e){}}
function say(x,force){if((!voiceOn&&!force)||!x)return;const raw=String(x).replace(/\s+/g,' ').trim();if(!raw)return;
 try{curAudio&&curAudio.pause()}catch(e){}
 const fr=WO_REV[raw]||raw,wo=WO[fr];
 if(lang==='wo'){const clip=WO_CLIPS[fr];if(clip){curAudio=new Audio('audio/wo/'+clip);curAudio.play().catch(()=>{});return}
  const vw=pickVoice('wo');if(wo&&(NT?hasLang('wo'):vw&&synth)){speakNow(sayClean(wo),NT?null:vw,'wo');return}}
 if(synth||NT)speakNow(sayClean(lang==='wo'?fr:raw),pickVoice('fr-fr')||pickVoice('fr'),'fr-FR')}
const voiceInfo=()=>{loadVoices();const f=hasLang('fr'),w=hasLang('wo'),c=Object.keys(WO_CLIPS).length;
 return !synth&&!NT?'Ce téléphone ne permet pas la lecture à voix haute.':`Voix française : ${f?'disponible':'non installée (Paramètres › Synthèse vocale)'}. Wolof : ${w?'voix du téléphone':c?c+' phrases enregistrées':'pas de voix wolof sur ce téléphone, lecture en français'}.`};
function labelOf(el){if(!el)return'';if(el.classList&&el.classList.contains('pbtn')){const b=el.querySelector('b'),m=el.querySelector('small');return (b?b.textContent:'')+(m?', '+m.textContent.split('·')[0]:'')}if(el.matches('input,select,textarea')){const l=el.id&&document.querySelector(`label[for="${el.id}"]`);return(l?l.textContent:'')+(el.tagName==='SELECT'&&el.selectedOptions[0]?' : '+el.selectedOptions[0].textContent:'')}
 return el.getAttribute('aria-label')||el.textContent}
// Appui long (0,6 s) : écouter sans déclencher l'action. Appui simple : l'action se fait et le bouton est lu.
let lpT=null,lpDone=false;const TAP='button,a,[data-act],[data-chip],.pbtn,select';
document.addEventListener('pointerdown',e=>{lpDone=false;if(!voiceOn)return;const el=e.target.closest(TAP);if(!el||el.closest('.keys'))return;clearTimeout(lpT);lpT=setTimeout(()=>{lpDone=true;say(labelOf(el))},600)},true);
['pointerup','pointercancel','pointerleave'].forEach(n=>document.addEventListener(n,()=>clearTimeout(lpT),true));
document.addEventListener('contextmenu',e=>{if(voiceOn&&e.target.closest(TAP))e.preventDefault()},true);
document.addEventListener('click',e=>{if(lpDone){lpDone=false;e.preventDefault();e.stopPropagation();return}
 if(!voiceOn)return;const el=e.target.closest(TAP);if(!el)return;
 if(el.closest('.keys')){const k=el.dataset.k;if(k==='c'||k==='b')say(labelOf(el));return}
 if(el.dataset.act==='voice'||el.dataset.act==='lang')return;say(labelOf(el))},true);
document.addEventListener('focusin',e=>{if(voiceOn&&e.target.matches('input,select,textarea'))setTimeout(()=>say(labelOf(e.target)),50)});
document.addEventListener('change',e=>{if(voiceOn&&e.target.tagName==='SELECT')say(e.target.selectedOptions[0]?.textContent)});
// Messages d'erreur et titres de fenêtres lus automatiquement.
new MutationObserver(ms=>{if(!voiceOn)return;for(const m of ms){const el=m.target.nodeType===1?m.target:m.target.parentElement;if(!el)continue;
 if(el.matches&&el.matches('.err,.perr')&&el.textContent.trim())say(el.textContent);
 if(el.id==='modal'&&m.addedNodes.length){const h=el.querySelector('header h2');if(h)say(h.textContent)}}}).observe(document.body,{childList:true,subtree:true,characterData:true});

// ---------- Actions ----------
const ACT={
 haveAcc:()=>{auth={step:'phone'};render()},newShop:()=>{auth={step:null};ob={step:1};render()},
 cloudSt:()=>{const S=Cloud.S;if(S.st==='locked'){confirmSrv('Retapez votre code pour reprendre l’envoi vers le serveur.',async v=>{const e=await Cloud.reopen(v);if(e)return e;closeModal();toast('Envoi repris.')});return}
  if(S.st==='off'){toast(`Pas d’internet. ${Cloud.pending()} saisie(s) attendent : elles partiront dès que le réseau revient.`);return}if(S.st==='err'){toast('Envoi en pause : '+S.msg);Cloud.kick(0);return}Cloud.kick(0);toast(Cloud.pending()?'Envoi en cours…':'Tout est enregistré en ligne.')},
 demo:async()=>{await createShop({shop:'Boutique exemple',name:'Propriétaire',phone:'221770000001',pin:'135790'},true)},
 obBack:()=>{ob.step=1;render()},
 backPin:()=>{auth={step:'pin',uid:auth.uid};render()},
 notme:()=>{ls.del(PKEY);auth={step:'phone'};render()},
 forgot:()=>{if(CLOUD&&(!db||Cloud.on())){$('#forgotmsg').innerHTML='Propriétaire : <button class="linkbtn" data-act="useRec">utiliser mon code de secours</button><br>Vendeur : demandez au propriétaire de réinitialiser votre accès (Équipe).';return}const u=user(auth.uid);if(u.role==='owner'&&u.rec){auth={step:'rec',uid:u.id};render();return}$('#forgotmsg').textContent=u.role==='owner'?'Aucun code de secours n’a été créé pour ce compte.':'Demandez au propriétaire de réinitialiser votre accès (Équipe › Réinitialiser l’accès). Il vous donnera un nouveau code d’activation.'},
 delAcc:()=>modal('Supprimer mon compte',`<form data-form="delAcc"><p><b>Tout sera effacé définitivement</b>, sur le serveur et sur tous les appareils : boutique, équipe, produits, clients, ventes, dépenses et crédits. Les vendeurs ne pourront plus se connecter.</p><div class="field"><label for="dn">Pour confirmer, tapez le nom de la boutique : <b>${esc(db.shop.name)}</b></label><input id="dn" required autocomplete="off"></div><p class="err" id="derr"></p><button class="btn danger wide">Continuer</button></form>`),
 useRec:()=>{auth={step:'rec',phone:auth.phone,uid:auth.uid};render()},
 logout,
 close:closeModal,
 ovclose:(a,e)=>{if(e.target===a)closeModal()},
 sale:()=>canWork()?openSale():subBlocked(),expense:()=>canWork()?openExpense():subBlocked(),
 addp:a=>{const id=a.dataset.id,p=prod(id);if((S.cart[id]||0)<p.stock){S.cart[id]=(S.cart[id]||0)+1;drawGrid();drawCart()}},
 cq:a=>{const id=a.dataset.id,p=prod(id),q=(S.cart[id]||0)+ +a.dataset.d;if(q>p.stock){toast(`${t('Il ne reste que')} ${p.stock} ${p.name}.`);return}S.cart[id]=Math.max(0,q);drawGrid();drawCart()},
 saleOk,expOk,repOk,
 feed:a=>{feedMine=a.dataset.v==='1';render()},
 opf:a=>{opFilter=a.dataset.v;render()},
 omClear:()=>{opMonth='';render()},
 per:a=>{period=a.dataset.v;render()},
 repay:a=>openRepay(a.dataset.id),
 newCredit:a=>canWork()?openCredit(a.dataset.id):subBlocked(),creditOk:()=>creditOk(),clientCard:a=>openClientCard(a.dataset.id),
 sendRc:(a,e)=>{const v=$('#rph').value.trim();if(v&&!normPhone(v)){e.preventDefault();$('#rperr').textContent=phErr();return}a.href=waLink(rcPhone(),RC);const c=RO&&RO.client&&client(RO.client);if(c&&!c.phone&&rcPhone()){c.phone=rcPhone();save()}},
 newClient:()=>openClient(),editClient:a=>openClient(a.dataset.id),
 delClient:a=>{const c=client(a.dataset.id);if(owed(c.id)>0){$('#cerr').textContent=`Impossible : ${c.name} doit encore ${fmt(owed(c.id))}.`;return}db.clients=db.clients.filter(x=>x.id!==c.id);if(Cloud.on()&&!c._new)(db.cloud.delC||(db.cloud.delC=[])).push(c.id);save();closeModal();render();toast('Client supprimé.')},
 caisse:a=>openCaisse(a.dataset.v),
 restore:()=>modal('Restaurer une sauvegarde',`<form data-form="restore"><p class="mute">Collez ici le texte copié avec « Sauvegarde › Copier ». Le code du propriétaire de la sauvegarde sera demandé.</p><div class="field"><label for="rb">Sauvegarde</label><textarea id="rb" rows="6" required></textarea></div><p class="err" id="rerr2"></p><button class="btn pri wide">Restaurer</button></form>`),
 country:()=>modal(t('Pays de la boutique'),`<form data-form="country"><div class="field"><label for="ccy">${t('Pays de la boutique')}</label><select id="ccy">${COUNTRIES.map(([c,n])=>`<option value="${c}"${c===CC()?' selected':''}>${esc(n)} (+${c})</option>`).join('')}</select></div><p class="note">Les numéros déjà enregistrés ne changent pas. Le pays sert pour les nouveaux numéros tapés sans « + ».</p><button class="btn pri wide">${t('Enregistrer')}</button></form>`),
 privacy:()=>modal(t('Confidentialité'),`<div class="note" style="line-height:1.5">
 ${Cloud.on()?`<p><b>Où sont vos données ?</b> En ligne, sur le serveur de Sama Boutique (hébergé chez Supabase), pour que vous les retrouviez sur n’importe quel appareil avec votre numéro et votre code. Le téléphone en garde une copie de travail pour marcher sans internet ; elle est effacée quand vous vous déconnectez.</p>
 <p><b>Qui y a accès ?</b> Seulement les membres de votre boutique, après leur numéro et leur code secret. Les prix d’achat et le bénéfice ne sont visibles que par le propriétaire. Chaque connexion depuis un nouvel appareil est notée dans les opérations.</p>`:`<p><b>Où sont vos données ?</b> Sur ce téléphone seulement : boutique, ventes, dépenses, crédits, clients et numéros. Elles ne sont envoyées à aucun serveur de Sama Boutique.</p>`}
 <p><b>Ce qui sort du téléphone :</b> le texte d’un reçu ou d’un rappel, seulement quand vous appuyez sur « WhatsApp » (il passe alors par WhatsApp).</p>
 <p><b>Codes secrets :</b> jamais enregistrés en clair (empreinte bcrypt sur le serveur, PBKDF2-SHA-256 sur le téléphone) et jamais lus à voix haute.</p>
 <p><b>Vos droits :</b> au Sénégal, la loi n° 2008-12 du 25 janvier 2008 protège les données personnelles ; la CDP (Commission de protection des données personnelles) la fait respecter. ${Cloud.on()?'Pour effacer la boutique du serveur, écrivez au support Sama Boutique.':'Pour tout effacer : « Mon compte » › « Effacer toutes les données de ce téléphone ».'}</p>
 <p><b>Clients :</b> notez seulement le nom et le numéro dont vous avez besoin, avec leur accord.</p>
 <p class="mute">Version complète : <a href="https://fmodoufall95-boop.github.io/sama-boutique-app/confidentialite.html" target="_blank" rel="noopener">fmodoufall95-boop.github.io/sama-boutique-app/confidentialite.html</a></p></div><button class="btn pri wide" data-act="close">${t('Fermer')}</button>`),
 newRec:()=>Cloud.on()?confirmSrv('Créer un nouveau code de secours ? L’ancien ne marchera plus.',async v=>{const r=await Cloud.call('new_recovery_code',{pin:v},v);if(!r.ok)return r.error;showRecovery(r.recovery_code)}):confirmPin('Créer un nouveau code de secours ? L’ancien ne marchera plus.',async()=>{const c=await setRecovery(me);save();showRecovery(c)}),
 switchU:async()=>{if(Cloud.on()){try{await Cloud.sync()}catch(e){}}lockApp()},
 pickPlan:a=>{SB.plan=a.dataset.v;render()},pickMonths:a=>{SB.months=+a.dataset.v;render()},
 pay:a=>payNow(a.dataset.p),
 paySim:a=>{recordPayment(SB.plan||fitPlan(),SB.months,a.dataset.p,'SIMUL');closeModal();render();toast('Paiement enregistré. Merci !')},
 lang:a=>{lang=a.dataset.v;ls.set(LKEY,lang);render();if(voiceOn)say(lang==='wo'?'Wolof':'Français')},
 voice:()=>{voiceOn=!voiceOn;ls.set('samaBoutique.voice',voiceOn?'1':'0');render();if(voiceOn){say(t('La voix est activée. Appuyez longtemps sur un bouton pour l’écouter sans le toucher.'),true)}else try{NT?NT.stop():synth&&synth.cancel()}catch(e){}},
 showExtra:()=>{$('#sxw').hidden=false;$('#sxb').hidden=true;$('#sx').focus()},
 rcpt:a=>showReceipt(db.ops.find(x=>x.id===a.dataset.id)),
 copyRc:async()=>{try{await navigator.clipboard.writeText(RC);toast(t('Texte copié.'))}catch(e){toast('—')}},
 remind:a=>{const c=client(a.dataset.id);c.remindedAt=Date.now();save();setTimeout(render,300)},
 remindNo:a=>{toast(t('Ajoutez son numéro pour envoyer un rappel.'));openClient(a.dataset.id)},
 newProd:()=>openProduct(),editProd:a=>openProduct(a.dataset.id),
 delProd:a=>{const p=prod(a.dataset.id);confirmPin(`Supprimer « ${p.name} » ? Les ventes passées restent dans l’historique.`,()=>{db.products=db.products.filter(x=>x.id!==p.id);if(Cloud.on()&&!p._new)(db.cloud.delP||(db.cloud.delP=[])).push(p.id);log('info',{text:`Produit supprimé : ${p.name}`});save();render();toast('Produit supprimé.')})},
 void:a=>{const o=db.ops.find(x=>x.id===a.dataset.id);if(Cloud.on()){confirmSrv(`Annuler « ${opInfo(o).t} »${o.amount?' de '+fmt(o.amount):''} ? Le stock et la caisse seront corrigés.`,async v=>{const r=await Cloud.call('void_op',{op:o.id,owner_pin:v},v);if(!r.ok)return r.error;closeModal();render();toast('Opération annulée.')});return}confirmPin(`Annuler « ${opInfo(o).t} »${o.amount?' de '+fmt(o.amount):''} ? Le stock et la caisse seront corrigés.`,()=>{voidOp(o);save();render();toast('Opération annulée.')})},
 newMember:openMember,
 resetM:a=>{const u=user(a.dataset.id);if(Cloud.on()){confirmSrv(`Réinitialiser l’accès de ${u.name} ? Son code actuel ne marchera plus, sur tous ses appareils.`,async v=>{const r=await Cloud.call('reset_member',{member:u.id,owner_pin:v},v);if(!r.ok)return r.error;const n=user(u.id)||u;n.act=r.activation_code;n.pin=null;save();render();showCode(n,'L’ancien code ne fonctionne plus.')});return}confirmPin(`Réinitialiser l’accès de ${u.name} ? Son code actuel ne marchera plus.`,()=>{u.pin=null;u.salt=null;u.act=newCode();u.fails=0;u.locks=0;u.lockUntil=0;log('info',{text:`Accès de ${u.name} réinitialisé`});save();render();showCode(u,'L’ancien code ne fonctionne plus.')})},
 removeM:a=>{const u=user(a.dataset.id);if(!u||u.role==='owner')return;
  const txt=`Retirer ${u.name} de l’équipe ? Son nom et son numéro seront effacés pour toujours. Ses ventes restent dans vos comptes, au nom de « Ancien vendeur ».`;
  if(Cloud.on()){confirmSrv(txt,async v=>{const r=await Cloud.call('remove_member',{member:u.id,owner_pin:v},v);if(!r.ok)return r.error;closeModal();render();toast('Vendeur retiré.')});return}
  confirmPin(txt,()=>{const re=new RegExp('(^|[^\\p{L}\\p{N}])'+u.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\p{L}\\p{N}])','gu');
   for(const o of db.ops)if(o.type==='info'&&typeof o.text==='string')o.text=o.text.replace(re,'$1Ancien vendeur');
   Object.assign(u,{name:'Ancien vendeur',phone:'',active:false,removed:1,pin:null,salt:null,act:null,fails:0,locks:0,lockUntil:0});
   log('info',{text:'Un vendeur a été retiré de l’équipe'});save();closeModal();render();toast('Vendeur retiré.')})},
 toggleM:a=>{const u=user(a.dataset.id);
  // Réactiver un vendeur compte comme en ajouter un : la formule doit le permettre (sinon : désactiver, payer moins, réactiver).
  if(!u.active&&u.role==='seller'){const st=subState().st,pl=PLANS[sub().plan];if(st!=='essai'&&sellersCount()>=pl.sellers){modal('Formule trop petite',`<p>Votre formule « ${esc(pl.label)} » permet ${pl.sellers} vendeur(s) actif(s). Pour réactiver ${esc(u.name)}, choisissez une formule plus grande.</p><a class="btn pri wide" href="#abonnement">${t('Mon abonnement')}</a>`);return}}
  if(Cloud.on()){confirmSrv(`${u.active?'Désactiver':'Réactiver'} ${u.name} ?${u.active?' La personne ne pourra plus se connecter.':''}`,async v=>{const r=await Cloud.call('set_member_active',{member:u.id,is_active:!u.active,owner_pin:v},v);if(!r.ok)return r.error;closeModal();render();toast('Équipe mise à jour.')});return}
  const go=()=>{u.active=!u.active;log('info',{text:`${u.name} ${u.active?'réactivé':'désactivé'}`});save();render()};u.active?confirmPin(`Désactiver ${u.name} ? La personne ne pourra plus se connecter.`,go):go()},
 chgPin:openChangePin,
 cashStart:()=>{modal('Fonds de caisse au départ',`<form data-form="cash"><div class="field"><label for="cs">Montant (F)</label><input id="cs" inputmode="numeric" value="${db.shop.cashStart||0}"></div><button class="btn pri wide">Enregistrer</button></form>`)},
 backup:()=>{modal('Sauvegarde protégée',`<p>Tapez votre code secret. La sauvegarde sera chiffrée avec ce code : il faudra le même code pour la restaurer.</p>${pinHTML()}`);
  setPin(async v=>{const e=await checkPin(me,v);if(e)return e;db.shop.lastBackup=Date.now();save();const txt=await seal(db,v);
   modal('Sauvegarde prête',`<p>Gardez ce texte en lieu sûr (message à vous-même, e-mail). Il est chiffré : sans votre code, personne ne peut le lire.</p><div class="field"><label for="bk">Sauvegarde du ${esc(day(Date.now()))}</label><textarea id="bk" rows="5" readonly>${esc(txt)}</textarea></div><div class="row-btns"><button class="btn pri" data-act="copyBk">Copier</button><button class="btn" data-act="close">${t('Fermer')}</button></div>`);
   try{await navigator.clipboard.writeText(txt);toast('Sauvegarde copiée.')}catch(e){}})},
 copyShop:async()=>{if(!isOwner())return;const name=`sama-boutique-${(db.shop.name||'boutique').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')}-${today()}.csv`;try{await shareFile(name,csvCopy());db.shop.lastCopy=Date.now();save();render();toast('Copie prête.')}catch(e){toast('La copie n’a pas pu être créée.')}},
 copyBk:async()=>{const el=$('#bk');try{await navigator.clipboard.writeText(el.value)}catch(e){el.select();try{document.execCommand('copy')}catch(_){}}toast('Sauvegarde copiée.')},
 wipe:()=>Cloud.on()?logout():confirmPin('Effacer toutes les données de la boutique sur ce téléphone ? Cette action est définitive.',()=>{ls.del(KEY);ls.del(PKEY);db=null;me=null;ss.del(SKEY);ob={step:1};auth={step:null};location.hash='';render()})
};

const FORMS={
 ob1:()=>{ob.cc=$('#o-cc').value;const shop=$('#o-shop').value.trim(),name=$('#o-name').value.trim(),phone=normPhone($('#o-phone').value,ob.cc),agent=$('#o-agent').value.toUpperCase().replace(/[\s-]/g,'');Object.assign(ob,{shop,name,phone:phone||'',agent,err:''});if(!phone){ob.err=phErr();render();return}if(agent&&!AGENT_RE.test(agent)){ob.err='Code du commercial : 2 à 12 lettres ou chiffres, sans espace.';render();return}ob.step=2;render()},
 rec:async()=>{const v0=$('#l-rec').value.replace(/\D/g,'');if(CLOUD&&(!db||Cloud.on())){if(v0.length!==10){auth.err='Le code de secours a 10 chiffres.';render();return}auth={step:'new1',phone:auth.phone,uid:auth.uid,code:v0,mode:'rec'};render();return}
  const u=user(auth.uid),v=v0;if((u.lockUntil||0)>Date.now()){auth.err=lockMsg(u);render();return}if(v.length!==10||await hashPin(v,u.recSalt)!==u.rec){auth.err=fail(u);render();return}u.fails=0;save();auth={step:'new1',uid:u.id,recover:true};render()},
 phone:()=>{const ph=normPhone($('#l-phone').value);auth.phone=$('#l-phone').value;if(!ph){auth.err=phErr();render();return}
  if(CLOUD&&(!db||Cloud.on())){const u=db&&db.users.find(x=>x.phone===ph);if(u&&!u.active){auth.err='Cet accès est désactivé. Voyez avec le propriétaire.';render();return}auth={step:'pin',phone:ph,uid:u?.id};render();return}
  const u=db.users.find(x=>x.phone===ph);if(!u){auth.err='Ce numéro ne fait pas partie de l’équipe. Demandez au propriétaire de vous ajouter.';render();return}if(!u.active){auth.err='Cet accès est désactivé. Voyez avec le propriétaire.';render();return}auth={step:u.pin?'pin':'act',uid:u.id};render()},
 client:f=>{const n=$('#cn').value.trim(),p=$('#cp').value.trim(),id=f.dataset.id;if(p&&!normPhone(p)){$('#cerr').textContent=phErr();return}if(id)Object.assign(client(id),{name:n,phone:p?normPhone(p):''});else db.clients.push({id:uid(),name:n,phone:p?normPhone(p):'',...(Cloud.on()?{_new:1}:{})});save();closeModal();render();toast('Client enregistré.')},
 country:()=>{db.shop.cc=$('#ccy').value;log('info',{text:`Pays de la boutique : ${(COUNTRIES.find(c=>c[0]===db.shop.cc)||['',''])[1]}`});save();closeModal();render();toast('Pays enregistré.')},
 caisse:()=>{const k=K.kind,v=num($('#ka').value),note=$('#kn').value.trim(),c=cash();let delta;
  if(k==='comptage'){if($('#ka').value.trim()===''){$('#kerr').textContent='Tapez l’argent compté.';return}delta=v-c;if(!delta){closeModal();toast('La caisse est juste.');return}}
  else{if(!v){$('#kerr').textContent='Tapez le montant.';return}if(k==='retrait'&&v>c){$('#kerr').textContent=`Il n’y a que ${fmt(c)} en caisse.`;return}delta=k==='retrait'?-v:v}
  log('caisse',{kind:k,delta,note,pay:'especes'});save();closeModal();render();toast(k==='comptage'?`Écart enregistré : ${delta>0?'+':'−'} ${fmt(Math.abs(delta))}`:'Caisse mise à jour.')},
 restore:()=>{const raw=$('#rb').value.trim();
  if(raw.length>40e6){$('#rerr2').textContent='Texte trop long.';return}
  const finish=d=>{try{d=cleanData(d)}catch(e){modal('Sauvegarde refusée','<p>Ce texte n’est pas une sauvegarde Sama Boutique valide, ou il a été modifié. Rien n’a été changé sur ce téléphone.</p><button class="btn pri wide" data-act="close">OK</button>');return}
   const go=()=>{migratePhones(d);db=d;save();ls.del(PKEY);me=null;ss.del(SKEY);auth={step:null};closeModal();history.replaceState(null,'','#vente');render();toast(`Boutique « ${d.shop.name} » restaurée.`)};me?confirmPin('Remplacer toutes les données de ce téléphone par la sauvegarde ?',go):go()};
  if(/^SAMA1\./.test(raw)){modal('Code de la sauvegarde',`<p>Tapez le code secret du propriétaire qui a fait cette sauvegarde.</p>${pinHTML()}`);
   setPin(async v=>{let d;try{d=await unseal(raw,v)}catch(e){return 'Code incorrect pour cette sauvegarde, ou texte incomplet.'}finish(d)});return}
  let d=null;try{d=JSON.parse(raw)}catch(e){}if(!d){$('#rerr2').textContent='Ce texte n’est pas une sauvegarde Sama Boutique.';return}finish(d)},
 product:f=>{const id=f.dataset.id,name=$('#pn').value.trim(),price=num($('#pp').value),cost=num($('#pc').value),stock=num($('#ps').value),alert=num($('#pa').value);
  if(!price){$('#perr').textContent='Tapez le prix de vente.';return}
  if(db.products.some(p=>p.id!==id&&p.name.toLowerCase()===name.toLowerCase())){$('#perr').textContent='Un produit porte déjà ce nom.';return}
  if(id){const p=prod(id),delta=stock-p.stock;Object.assign(p,{name,price,cost,alert});if(delta){p.stock=stock;log('ajust',{pid:id,name,delta})}}
  else{db.products.push({id:uid(),name,price,cost,stock,alert,...(Cloud.on()?{_new:1}:{})});log('info',{text:`Produit ajouté : ${name} (${stock})`})}
  save();closeModal();render();toast('Produit enregistré.')},
 member:()=>{const st=subState().st,pl=PLANS[sub().plan];if(st!=='essai'&&sellersCount()>=pl.sellers){$('#merr').textContent=`Votre formule « ${pl.label} » permet ${pl.sellers} vendeur(s). Choisissez une formule plus grande dans « Mon abonnement ».`;return}
  const n=$('#mn').value.trim(),ph=normPhone($('#mp').value);if(!ph){$('#merr').textContent=phErr();return}if(db.users.some(u=>u.phone===ph)){$('#merr').textContent='Ce numéro est déjà dans l’équipe.';return}
  if(Cloud.on()){$('#merr').textContent='Envoi…';Cloud.call('add_member',{member_name:n,phone:ph}).then(r=>{if(!r.ok){$('#merr').textContent=r.error;return}const u=db.users.find(x=>x.phone===ph);if(!u){$('#merr').textContent='Ajouté. Rouvrez « Équipe ».';return}u.act=r.activation_code;save();render();showCode(u,'Vendeur ajouté.')});return}
  const u={id:uid(),name:n,phone:ph,role:'seller',active:true,pin:null,salt:null,act:newCode()};db.users.push(u);log('info',{text:`${n} ajouté à l’équipe`});save();render();showCode(u,'Vendeur ajouté.')},
 delAcc:()=>{const n=$('#dn').value.trim();if(n.toLowerCase()!==db.shop.name.trim().toLowerCase()){$('#derr').textContent='Le nom ne correspond pas.';return}
  confirmSrv('Dernière étape : tapez votre code pour supprimer définitivement le compte et la boutique.',async v=>{const r=await Cloud.call('delete_shop',{owner_pin:v,confirm_name:n},v);if(!r.ok)return r.error;forget();toast('Compte et boutique supprimés.')})},
 cash:()=>{db.shop.cashStart=num($('#cs').value);save();closeModal();render();toast('Fonds de caisse enregistré.')}
};

document.addEventListener('click',e=>{
 const k=e.target.closest('[data-k]');if(k){pinKey(k.dataset.k);return}
 const c=e.target.closest('[data-chip]');if(c){const g=c.dataset.chip,v=c.dataset.v;c.parentNode.querySelectorAll('.chip').forEach(b=>{b.classList.toggle('on',b===c);b.setAttribute('aria-pressed',b===c)});
  if(g==='spay'){S.pay=v;drawClientPick()}if(g==='ecat'){E.cat=v;drawRestock()}if(g==='epay')E.pay=v;if(g==='rpay')R.pay=v;if(g==='cpay')CR.pay=v;return}
 const a=e.target.closest('[data-act]');if(a&&ACT[a.dataset.act]){if(a.dataset.act!=='ovclose'&&a.tagName!=='A')e.preventDefault();ACT[a.dataset.act](a,e)}
});
document.addEventListener('submit',e=>{const f=e.target.closest('[data-form]');if(f){e.preventDefault();FORMS[f.dataset.form]?.(f)}});
document.addEventListener('input',e=>{
 if(e.target.id==='sq')drawGrid();
 if(e.target.id==='cca'||e.target.id==='ccv')creditRest();
 if(e.target.id==='sav'||e.target.id==='sx'){const r=$('#srest');if(r)r.textContent=fmt(Math.max(0,saleTotal()-num($('#sav')?.value)))}
 if(e.target.id==='sx')$('#stot').textContent=fmt(saleTotal());
 if(e.target.id==='pq'){const q=e.target.value.toLowerCase().trim();document.querySelectorAll('#plist .item').forEach(r=>r.hidden=!!q&&!r.dataset.name.includes(q))}
});
document.addEventListener('change',e=>{if(e.target.id==='om'){opMonth=/^\d{4}-\d{2}$/.test(e.target.value)?e.target.value:'';render();return}if(e.target.id==='pm'){if(/^\d{4}-\d{2}$/.test(e.target.value)){perMonth=e.target.value;render()}return}if(e.target.id==='scs'){$('#scn').hidden=e.target.value!=='new';$('#scw').innerHTML=debtWarn(e.target.value)}if(e.target.id==='ccs'){$('#ccn').hidden=e.target.value!=='new';$('#ccw').innerHTML=debtWarn(e.target.value)}if(e.target.id==='ccd'){$('#ccr').min=e.target.value||today()}});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#modal').innerHTML){closeModal();return}
 if(!curPin()||/INPUT|SELECT|TEXTAREA/.test(document.activeElement?.tagName))return;
 if(/^\d$/.test(e.key))pinKey(e.key);else if(e.key==='Backspace')pinKey('b');
});
let idle=Date.now();['pointerdown','keydown'].forEach(t=>addEventListener(t,()=>{idle=Date.now()},{passive:true}));
setInterval(()=>{if(me&&Date.now()-idle>15*60e3){lockApp();toast('Verrouillé après 15 minutes sans activité.')}},30e3);
addEventListener('hashchange',()=>{if(me){closeModal();render()}});
// Données modifiées dans un autre onglet : on recharge pour ne pas écraser son travail.
addEventListener('storage',e=>{if(e.key!==KEY)return;if(!e.newValue){location.reload();return}try{db=JSON.parse(e.newValue)}catch(_){return}if(me)me=user(me.id)||null;closeModal();render()});

if(shrinkPins())save(); // téléphones déjà en ligne : on retire l'empreinte complète dès l'ouverture
if(CLOUD)Cloud=SamaCloud({get db(){return db},set db(v){db=v},get me(){return me},set me(v){me=v},cleanData,setUserPin,checkPin,save,uid,toast,render,ic,esc,$,KEY,IDB,user,forget});
Cloud.kick(2500);
render();
// Copie IndexedDB : reprise si localStorage est vide, abîmé ou plus ancien ; sinon création de la copie.
IDB.get(KEY).then(s=>{let d=null;try{d=s&&JSON.parse(s)}catch(e){}
 if(d&&d.shop&&(!db||(d.rev||0)>(db.rev||0))){db=d;migratePhones(db);if(me)me=user(me.id)||null;try{localStorage.setItem(KEY,s)}catch(e){}render()}
 else if(db&&!d)IDB.set(KEY,JSON.stringify(db))});
// Demander au navigateur de ne pas effacer les données quand le téléphone manque de place.
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}catch(e){}
// Dans l'application installée, les fichiers sont déjà sur le téléphone : pas de service worker.
try{if(!window.SB_NATIVE&&'serviceWorker' in navigator&&window.top===window&&(location.protocol==='https:'||location.hostname==='localhost'))navigator.serviceWorker.register('sw.js')}catch(e){}
}
