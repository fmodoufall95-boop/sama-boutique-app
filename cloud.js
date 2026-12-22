// Sama Boutique — données en ligne (Supabase), accessibles depuis n'importe quel appareil.
// Le serveur est la référence. Le téléphone garde une copie de travail pour fonctionner sans internet :
// les saisies partent dès que le réseau revient, et la copie est effacée à la déconnexion.
// Inactif si config.js ne donne pas window.SB_CLOUD = {url, key} (clé « publishable » seulement, jamais la clé secrète).
'use strict';
const CLOUD=(()=>{const c=window.SB_CLOUD;if(!c||typeof c.url!=='string'||typeof c.key!=='string'||!c.key)return null;
 const u=c.url.replace(/\/+$/,'');return /^https:\/\/[a-z0-9.-]+$/.test(u)||/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(u)?{url:u,key:c.key}:null})();

// Créé par app.js à la fin de son chargement ; A donne accès à la boutique (A.db) et à la personne connectée (A.me).
function SamaCloud(A){
 // Fonctions de l'application (app.js reste fermé dans son bloc : rien n'est exposé à la page).
 const {cleanData,setUserPin,checkPin,save,uid,toast,render,ic,esc,$,KEY,IDB,user}=A;

 const AKEY='samaBoutique.auth';
 let tok=null;try{tok=JSON.parse(localStorage.getItem(AKEY))}catch(e){}
 const keepTok=()=>{try{tok?localStorage.setItem(AKEY,JSON.stringify(tok)):localStorage.removeItem(AKEY)}catch(e){}};
 const NET='Pas de connexion internet.';
 const iso=t=>new Date(t).toISOString(),ms=s=>s?Date.parse(s):0;

 // ---------- HTTP ----------
 async function http(path,{method='GET',body,headers={},auth=true,retry=true}={}){
  const h={apikey:CLOUD.key,...headers};if(body!==undefined)h['Content-Type']='application/json';
  if(auth){await session();h.Authorization='Bearer '+tok.at}
  const ac=new AbortController(),to=setTimeout(()=>ac.abort(),20000);let r;
  try{r=await fetch(CLOUD.url+path,{method,headers:h,body:body===undefined?undefined:JSON.stringify(body),signal:ac.signal,cache:'no-store'})}
  catch(e){const x=new Error(NET);x.net=true;throw x}finally{clearTimeout(to)}
  const txt=await r.text();let j=null;try{j=txt?JSON.parse(txt):null}catch(e){}
  if(r.status===401&&auth&&retry){tok.exp=0;return http(path,{method,body,headers,auth,retry:false})}
  if(!r.ok){const x=new Error((j&&(j.message||j.msg||j.error_description))||('Erreur serveur '+r.status));x.status=r.status;x.code=j&&j.code;throw x}
  return j}
 // Session anonyme propre à l'appareil (aucune donnée personnelle) ; le numéro + code secret ouvrent ensuite la boutique.
 let pend=null;
 function session(){if(tok&&tok.at&&tok.exp>Date.now()+60e3)return Promise.resolve();return pend||(pend=(async()=>{
  try{
   if(tok&&tok.rt){try{setTok(await http('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:tok.rt},auth:false}));return}
    catch(e){if(e.net)throw e}}
   setTok(await http('/auth/v1/signup',{method:'POST',body:{data:{}},auth:false}));
  }finally{pend=null}})())}
 function setTok(j){if(!j||!j.access_token)throw new Error('Session refusée par le serveur.');tok={at:j.access_token,rt:j.refresh_token,exp:j.expires_at?j.expires_at*1000:Date.now()+(j.expires_in||3600)*1000};keepTok()}
 // Identité de la session de cet appareil (champ « sub » du jeton).
 const sub=()=>{try{return JSON.parse(atob(tok.at.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).sub||null}catch(e){return null}};
 const rpc=(fn,args)=>http('/rest/v1/rpc/'+fn,{method:'POST',body:args||{}});
 async function all(table,q){const out=[];for(let off=0;;off+=1000){const r=await http(`/rest/v1/${table}?${q}&limit=1000&offset=${off}`);out.push(...r);if(r.length<1000)return out}}
 const ins=(table,rows,prefer='return=minimal')=>http('/rest/v1/'+table,{method:'POST',body:rows,headers:{Prefer:prefer}});
 const upd=(table,id,body,key='id')=>http(`/rest/v1/${table}?${key}=eq.${encodeURIComponent(id)}`,{method:'PATCH',body,headers:{Prefer:'return=minimal'}});

 // ---------- État ----------
 const S={st:'ok',busy:false,last:0,msg:'',rej:0,bad:0};
 const on=()=>!!(CLOUD&&A.db&&A.db.cloud&&!A.db.cloud.mig&&!A.db.demo);
 const C=()=>A.db.cloud;
 const pending=()=>on()?A.db.ops.filter(o=>!o._s&&o.type!=='info').length:0;

 // Données reçues : même filtre que pour une sauvegarde collée (clés, types, tailles, caractères).
 const clean=v=>cleanData({shop:{name:'x'},users:[{id:'x',role:'owner'}],ops:[v]}).ops[0];

 // ---------- Serveur -> téléphone ----------
 const fromOp=r=>{const d=r.data&&typeof r.data==='object'?r.data:{};const o={...d,id:r.id,type:r.type,at:ms(r.at),by:r.member_id,amount:+r.amount||0};
  if(r.pay)o.pay=r.pay;if(r.type!=='info'&&r.type!=='ajust'&&r.type!=='caisse')o.client=r.client_id||null;
  if(r.type==='vente'){o.items=Array.isArray(d.items)?d.items:[];o.extra=+d.extra||0}
  if(r.void){o.void=true;o.voidBy=r.void_by;o.voidAt=ms(r.void_at)}
  const cg=Array.isArray(r.op_costs)?r.op_costs[0]:r.op_costs;if(cg&&cg.cogs!=null)o.cogs=+cg.cogs;return o};
 const sh=()=>JSON.stringify([A.db.shop.name,A.db.shop.cashStart||0,A.db.shop.cc||'221']);
 const ph=p=>JSON.stringify([p.name,p.price,p.alert,p.cost||0]);
 const ch=c=>JSON.stringify([c.name,c.phone||'']);
 const back=s=>s?iso(ms(s)-120e3):'1970-01-01T00:00:00Z'; // 2 min de recouvrement : rien n'échappe à la reprise

 async function pull(){
  const c=C(),own=A.me?.role==='owner'||(c.role==='owner');
  const [s]=await http(`/rest/v1/shops?select=id,name,cash_start,country_code,agent_code,plan,trial_ends_at,paid_until,created_at&id=eq.${c.shop}`);
  if(!s){const x=new Error('locked');x.locked=true;throw x}
  const [mem,prods,costs,cls,ops,team]=await Promise.all([
   all('members','select=id,name,phone,role,active,removed_at&order=created_at'),
   all('products',`select=id,name,price,stock,alert,deleted,updated_at&updated_at=gte.${back(c.tp)}&order=updated_at`),
   own?all('product_costs','select=product_id,cost'):[],
   all('clients',`select=id,name,phone,deleted,updated_at&updated_at=gte.${back(c.tc)}&order=updated_at`),
   all('ops',`select=id,type,at,received_at,amount,pay,client_id,data,void,void_by,void_at,member_id,op_costs(cogs)&received_at=gte.${back(c.to)}&order=received_at,id`),
   own?rpc('team_status').catch(()=>[]):[]]);
  // Boutique et abonnement
  Object.assign(A.db.shop,{name:s.name,cashStart:+s.cash_start||0,cc:s.country_code||'221',created:ms(s.created_at)});
  if(s.agent_code)A.db.shop.agent=s.agent_code;
  const sb=A.db.shop.sub||{payments:[]};A.db.shop.sub={...sb,plan:s.plan||'petite',trialEnd:ms(s.trial_ends_at),paidUntil:ms(s.paid_until),payments:sb.payments||[],trial4:1};
  c.sh=sh();
  // Équipe : les codes secrets restent sur le serveur ; seul l'appareil garde l'empreinte de ceux qui s'y sont connectés.
  const tm=new Map((team||[]).map(x=>[x.member_id,x]));
  A.db.users=mem.map(m=>{const u=A.db.users.find(x=>x.id===m.id)||{};const t=tm.get(m.id);
   const n={...u,...clean({id:m.id,name:m.name,phone:m.phone||'',role:m.role,active:!!m.active})};if(m.removed_at){n.removed=1;delete n.pin;delete n.salt;delete n.act}else delete n.removed;
   if(t){n.act=/^\d{6}$/.test(t.activation_code||'')?t.activation_code:null;n.lockUntil=t.lock_until?ms(t.lock_until):0;n.devices=+t.devices||0}
   return n});
  // Produits
  const cost=new Map(costs.map(x=>[x.product_id,+x.cost||0]));
  for(const r of prods){const i=A.db.products.findIndex(p=>p.id===r.id);
   if(r.deleted){if(i>=0)A.db.products.splice(i,1);continue}
   const p={...(i>=0?A.db.products[i]:{}),...clean({id:r.id,name:r.name,price:+r.price,alert:+r.alert,ss:+r.stock})};delete p._new;
   if(i>=0)A.db.products[i]=p;else A.db.products.push(p);c.tp=r.updated_at>(c.tp||'')?r.updated_at:c.tp}
  if(own)A.db.products.forEach(p=>{if(cost.has(p.id))p.cost=cost.get(p.id)});
  A.db.products.forEach(p=>{if(!p._new)p._h=ph(p)});
  // Clients
  for(const r of cls){const i=A.db.clients.findIndex(x=>x.id===r.id);
   if(r.deleted){if(i>=0)A.db.clients.splice(i,1);continue}
   const x={...(i>=0?A.db.clients[i]:{}),...clean({id:r.id,name:r.name,phone:r.phone||''})};delete x._new;x._h=ch(x);
   if(i>=0)A.db.clients[i]=x;else A.db.clients.push(x);c.tc=r.updated_at>(c.tc||'')?r.updated_at:c.tc}
  // Opérations
  const idx=new Map(A.db.ops.map((o,i)=>[o.id,i]));let bad=0;
  for(const r of ops){let o;try{o=clean(fromOp(r));o._s=1}catch(e){bad++;continue}
   const i=idx.get(r.id);if(i!==undefined){const old=A.db.ops[i];if(old.cogs!=null&&o.cogs==null)o.cogs=old.cogs;A.db.ops[i]=o}else{idx.set(o.id,A.db.ops.length);A.db.ops.push(o)}
   c.to=r.received_at>(c.to||'')?r.received_at:c.to}
  // Vendeur : on retire de son téléphone ce que le serveur ne lui montre plus (même règle que la politique « opérations: lecture »).
  if(!own){const me=A.me&&A.me.id,old=Date.now()-7*864e5;A.db.ops=A.db.ops.filter(o=>o._s!==1||o.by===me||(['vente','depense','remb','ajust'].includes(o.type)&&(!!o.client||o.at>old)))}
  A.db.ops.sort((a,b)=>a.at-b.at||(a.id<b.id?-1:1));
  restock();S.bad=bad}

 // Stock affiché = stock du serveur + effet des saisies pas encore envoyées.
 function restock(){const d=new Map();const add=(id,q)=>d.set(id,(d.get(id)||0)+q);
  for(const o of A.db.ops){if(o._s||o.void)continue;
   if(o.type==='vente')(o.items||[]).forEach(i=>add(i.pid,-i.qty));
   if(o.type==='depense'&&o.restock)add(o.restock.pid,o.restock.qty);
   if(o.type==='ajust')add(o.pid,o.delta)}
  A.db.products.forEach(p=>{if(p.ss!=null)p.stock=p.ss+(d.get(p.id)||0)})}

 // ---------- Téléphone -> serveur ----------
 const RES=new Set(['id','type','at','by','amount','pay','client','void','voidBy','voidAt','cogs','_s','_err']);
 function toRow(o){const data={};for(const [k,v] of Object.entries(o))if(!RES.has(k))data[k]=v;
  if(o.type==='vente')data.items=(o.items||[]).map(({pid,name,qty,price})=>({pid,name,qty,price})); // prix d'achat : jamais envoyé dans l'opération
  return {id:o.id,shop_id:C().shop,member_id:o.by,type:o.type,at:iso(o.at),amount:o.type==='caisse'?Math.abs(o.delta||0):Math.max(0,Math.round(o.amount||0)),pay:o.pay||null,client_id:o.client||null,data}}
 async function push(){
  const c=C(),own=A.me.role==='owner';
  if(own&&c.sh&&c.sh!==sh()){await upd('shops',c.shop,{name:A.db.shop.name,cash_start:Math.max(0,A.db.shop.cashStart||0),country_code:A.db.shop.cc||'221'});c.sh=sh()}
  if(own){
   for(const p of A.db.products.slice()){const h=ph(p);if(p._new||p._h===h)continue;
    await upd('products',p.id,{name:p.name,price:p.price,alert:p.alert||0,updated_at:iso(Date.now())});
    await ins('product_costs',{product_id:p.id,shop_id:c.shop,cost:p.cost||0},'resolution=merge-duplicates,return=minimal');
    p._h=h;save0()}
   for(const id of (c.delP||[]).slice()){await upd('products',id,{deleted:true,updated_at:iso(Date.now())});c.delP=c.delP.filter(x=>x!==id);save0()}}
  for(const x of A.db.clients.slice()){const h=ch(x);if(x._new||x._h===h)continue;
   await upd('clients',x.id,{name:x.name,phone:x.phone||null,updated_at:iso(Date.now())});
   x._h=h;save0()}
  for(const id of (c.delC||[]).slice()){await upd('clients',id,{deleted:true,updated_at:iso(Date.now())});c.delC=c.delC.filter(x=>x!==id);save0()}
  save0()}

 // Saisies (ventes, dépenses, crédits, nouveaux clients et produits) : envoyées dès qu'il y a internet,
 // même appli verrouillée ou code non retapé depuis 12 h, au nom de la personne qui les a faites sur cet appareil.
 // Le serveur n'accepte que pour une personne déjà connectée sur cet appareil avec son code (moins de 30 jours).
 const pendDelta=()=>{const d=new Map(),add=(id,q)=>d.set(id,(d.get(id)||0)+q);
  for(const o of A.db.ops){if(o._s||o.void)continue;if(o.type==='vente')(o.items||[]).forEach(i=>add(i.pid,-i.qty));
   if(o.type==='depense'&&o.restock)add(o.restock.pid,o.restock.qty);if(o.type==='ajust')add(o.pid,o.delta)}return d};
 async function pushPending(){
  const d=A.db;S.need=false;
  // Les notes du journal (« Produit ajouté »…) sont écrites par le serveur lui-même : on ne les envoie pas.
  d.ops.forEach(o=>{if(!o._s&&o.type==='info')o._s=1});
  // Réparation (0.1.17 à 0.1.19) : un client créé depuis « Nouveau crédit » ou la vente n'était pas envoyé, et ses crédits étaient refusés.
  d.ops.forEach(o=>{if(o._s===2&&/sans client/.test(o._err||'')){const c=d.clients.find(x=>x.id===o.client);if(c){c._new=1;delete o._s;delete o._err}}});
  const newC=d.clients.filter(x=>x._new),newP=d.products.filter(x=>x._new);
  const groups=new Map();for(const o of d.ops)if(!o._s){if(!groups.has(o.by))groups.set(o.by,[]);groups.get(o.by).push(o)}
  const own=d.users.find(u=>u.role==='owner'&&u.pin);
  // Nouveau produit : son stock de départ part comme une correction de stock, avant les ventes qui le concernent.
  if(newP.length&&own){const pd=pendDelta();for(const p of newP){const st=(p.stock||0)-(pd.get(p.id)||0);
   if(st&&!p._st0){const o={id:uid(),type:'ajust',at:Date.now(),by:own.id,pid:p.id,name:p.name,delta:st};p._st0=1;if(!groups.has(own.id))groups.set(own.id,[]);groups.get(own.id).unshift(o);d.ops.push(o)}}}
  if((newC.length||newP.length)&&!groups.size){const u=A.me||own||d.users.find(x=>x.pin);if(u)groups.set(u.id,[])}
  const ownerFirst=[...groups.keys()].sort((a,b)=>(user(b)?.role==='owner')-(user(a)?.role==='owner'));
  for(const mid of ownerFirst){const ops=groups.get(mid),isOwn=user(mid)?.role==='owner';
   for(let i=0;i<Math.max(ops.length,1);i+=500){const chunk=ops.slice(i,i+500);
    const cs=d.clients.filter(x=>x._new),ps=isOwn?d.products.filter(x=>x._new):[];
    const r=await rpc('push_pending',{member:mid,p:{clients:cs.map(x=>({id:x.id,name:x.name,phone:x.phone||null})),products:ps.map(x=>({id:x.id,name:x.name,price:x.price||0,cost:x.cost||0,alert:x.alert||0})),ops:chunk.map(toRow)}});
    if(!r.ok){if(r.need_pin)S.need=true;break}
    cs.forEach(x=>{delete x._new;x._h=ch(x)});ps.forEach(x=>{delete x._new;delete x._st0;x._h=ph(x)});
    const done=new Set(r.done||[]),rej=new Map((r.rejected||[]).map(x=>[x.id,x.error]));
    chunk.forEach(o=>{if(done.has(o.id))o._s=1;else if(rej.has(o.id)){o._s=2;o._err=String(rej.get(o.id)).slice(0,200);S.rej=(S.rej||0)+1}});
    save0()}}}
 const save0=()=>{try{const s=JSON.stringify(A.db);localStorage.setItem(KEY,s);IDB.set(KEY,s)}catch(e){}};

 // L'appareil est-il encore ouvert côté serveur (12 h après le code) ?
 async function unlocked(){if(!A.me)return false;const r=await http(`/rest/v1/devices?select=unlocked_until,revoked&member_id=eq.${A.me.id}`);
  // Vendeur retiré de l'équipe par le propriétaire : plus aucun appareil à son nom → la copie du téléphone est effacée.
  if(!r.length&&A.me.role==='seller'){const e=new Error('removed');e.removed=true;throw e}
  return r.some(d=>!d.revoked&&ms(d.unlocked_until)>Date.now()+60e3)}

 async function sync(){
  if(A.db&&A.db.cloud&&A.db.cloud.mig){migrate(null);return}
  if(!on()||S.busy)return;S.busy=true;if(A.me){S.st='sync';paint()}
  try{const before=JSON.stringify(A.db);await pushPending();
   if(!A.me){if(A.db.cloud.bye&&!pending()&&!A.db.clients.some(x=>x._new)&&!A.db.products.some(x=>x._new)){S.busy=false;A.forget();return}S.st=S.need?'locked':'ok';return}
   if(!await unlocked()){S.st='locked';if(JSON.stringify(A.db)!==before)rerender();return}
   await push();await pull();S.st=S.need?'locked':'ok';S.last=Date.now();if(S.last-(A.db.cloud.at||0)>3e5)A.db.cloud.at=S.last;
   if(S.rej){toast(`${S.rej} opération(s) refusée(s) par le serveur (abonnement terminé ?).`);S.rej=0}
   if(JSON.stringify(A.db)!==before){save0();rerender()}}
  catch(e){if(e.removed){S.busy=false;A.forget();A.toast('Votre accès à cette boutique a été retiré par le propriétaire.');return}S.st=e.net?'off':e.locked?'locked':'err';S.msg=e.message}
  finally{S.busy=false;paint()}}
 // Ré-affichage sans fermer une fenêtre ouverte ni perdre une saisie en cours.
 function rerender(){if(!A.me)return;A.me=user(A.me.id)||null;if(!A.me){render();return}if($('#modal').innerHTML)return;const a=document.activeElement;if(a&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))return;const y=scrollY;render();scrollTo(0,y)}
 function paint(){const el=document.getElementById('cloudst');if(el)el.outerHTML=badge()}
 function badge(){if(!on())return'';const n=pending();
  const [cls,txt]=S.st==='locked'?['warn','Retapez votre code pour recevoir']:S.st==='off'?['warn',n?`${n} en attente d’internet`:'Hors ligne']:S.st==='err'?['warn','Envoi en pause']:S.st==='sync'?['','Envoi…']:n?['',`${n} à envoyer`]:['ok','En ligne · à jour'];
  return `<button type="button" id="cloudst" class="cloudst ${cls}" data-act="cloudSt" aria-live="polite">${ic('cloud',16)} ${esc(txt)}</button>`}

 let kt=null;
 const kick=(d=1500)=>{if(!(on()||(A.me&&A.db?.cloud?.mig)))return;clearTimeout(kt);kt=setTimeout(sync,d)};
 setInterval(()=>kick(0),30e3);addEventListener('online',()=>kick(0));
 document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')kick(0)});

 // ---------- Connexion ----------
 function fresh(shopId,role){return {v:1,shop:{name:'',cc:'221',cashStart:0,created:Date.now()},users:[],products:[],clients:[],ops:[],cloud:{shop:shopId,role}}}
 async function open(res,pin){
  if(A.db&&!A.db.demo&&(!A.db.cloud||A.db.cloud.shop!==res.shop_id)){
   if(A.db.cloud&&A.db.ops.some(o=>!o._s&&o.type!=='info'))return {error:'Ce téléphone a des saisies d’une autre boutique pas encore envoyées. Connectez d’abord cette boutique à internet.'};
   if(!A.db.cloud&&A.db.ops.length>1)return {error:'Ce téléphone contient une boutique enregistrée sans compte en ligne. Effacez-la d’abord (Mon compte), ou connectez-vous avec son numéro.'}}
  if(!A.db||A.db.demo||!A.db.cloud||A.db.cloud.shop!==res.shop_id)A.db=fresh(res.shop_id,res.role);
  A.db.cloud.role=res.role;A.db.cloud.uid=sub();
  const prev=A.me;A.me={id:res.member_id,role:res.role};
  try{await pull()}catch(e){A.me=prev;if(!A.db.users.length)A.db=null;return {error:e.net?'Connexion coupée pendant le chargement. Réessayez.':'Chargement impossible : '+e.message}}
  const u=user(res.member_id);A.me=prev;if(!u)return {error:'Compte introuvable.'};
  await setUserPin(u,pin);save();S.st='ok';S.last=Date.now();return {ok:true,user:u}}

 async function login(phone,pin){
  let r;try{r=await rpc('unlock',{phone,pin})}
  catch(e){if(!e.net)return {error:e.message};
   const u=A.db&&A.db.cloud&&A.db.users.find(x=>x.phone===phone&&x.active);
   if(u&&u.pin){const err=await checkPin(u,pin);if(err)return {error:err};S.st='locked';return {ok:true,user:u,offline:true}}
   return {error:'Pas de connexion internet. La première connexion sur un appareil demande internet.'}}
  // Numéro retiré de l'équipe : la copie restée sur ce téléphone est effacée.
  // Le serveur ne dit plus si un numéro a un compte : on regarde si CET appareil (même session qu'à la connexion)
  // est encore rattaché au vendeur (lecture permise sans code). Plus aucune ligne = retiré par le propriétaire.
  // Un code mal tapé ou une nouvelle session n'efface rien.
  if(!r.ok&&A.db&&A.db.cloud&&!A.db.users.some(x=>x.role==='owner'&&x.pin)){const u=A.db.users.find(x=>x.phone===phone&&x.role==='seller');
   if(u&&A.db.cloud.uid&&sub()===A.db.cloud.uid){const d=await http(`/rest/v1/devices?select=member_id&member_id=eq.${u.id}`).catch(()=>null);if(d&&!d.length){const t='Votre accès à cette boutique a été retiré par le propriétaire.';A.forget();A.toast(t);return {error:t}}}}
  if(!r.ok)return r;return open(r,pin)}
 async function activate(phone,code,pin){let r;try{r=await rpc('activate_device',{phone,activation_code:code,new_pin:pin})}catch(e){return {error:e.message}}
  if(!r.ok)return r;const s=await rpc('unlock',{phone,pin}).catch(e=>({error:e.message}));if(!s.ok)return s;return open(s,pin)}
 async function recover(phone,rec,pin){let r;try{r=await rpc('recover_owner',{phone,recovery_code:rec,new_pin:pin})}catch(e){return {error:e.message}}
  if(!r.ok)return r;const s=await rpc('unlock',{phone,pin}).catch(e=>({error:e.message}));if(!s.ok)return s;const o=await open(s,pin);if(o.ok)o.rc=r.recovery_code;return o}
 async function create(o){let r;try{r=await rpc('create_shop',{shop_name:o.shop,owner_name:o.name,phone:o.phone,pin:o.pin,country:o.cc||'221',agent:o.agent||null})}
  catch(e){return {error:e.net?'Il faut internet pour créer la boutique en ligne. Réessayez quand le réseau revient.':e.message}}
  if(!r.ok)return r;const x=await open({ok:true,shop_id:r.shop_id,member_id:r.member_id,role:'owner'},o.pin);if(x.ok)x.rc=r.recovery_code;return x}
 // Réouvre la session serveur (après 12 h ou une connexion sans internet) avec le code tapé.
 async function reopen(pin){let r;try{r=await rpc('unlock',{phone:A.me.phone,pin})}catch(e){return e.message}
  if(!r.ok)return r.error||'Code refusé.';if(r.member_id!==A.me.id)return 'Compte différent.';await setUserPin(A.me,pin);save();S.st='ok';kick(0);return null}
 // Action réservée au serveur (équipe, annulation, code) : envoie d'abord les saisies en attente.
 async function call(fn,args,pin){
  if(pin&&S.st==='locked'){const e=await reopen(pin);if(e)return {ok:false,error:e}}
  try{if(fn==='void_op')await push();const r=await rpc(fn,args);if(r&&r.ok!==false&&fn!=='delete_shop'){await pull();save0()}return r}
  catch(e){return {ok:false,error:e.net?'Cette action demande internet.':e.message}}}
 // Déconnexion : tout est envoyé, puis la copie du téléphone est effacée (les données restent en ligne).
 async function leave(){if(!on()||!A.me)return true;
  try{await pushPending();if(await unlocked())await push()}catch(e){}
  if(pending()>0||A.db.clients.some(x=>x._new)||A.db.products.some(x=>x._new)){A.db.cloud.bye=1;save0();return false}
  try{await rpc('lock')}catch(e){}return true}


 // ---------- Mise en ligne automatique d'une boutique créée avant la version en ligne ----------
 // Déclenchée à la connexion du propriétaire (son code sert à créer son accès sur le serveur). Rien à faire pour lui :
 // les codes de chacun et l'ancien code de secours restent valables. Reprise automatique si internet coupe.
 const UUID=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
 function toUUIDs(d){const m=new Map(),f=id=>{if(id==null||id===''||UUID.test(id))return id;if(!m.has(id))m.set(id,uid());return m.get(id)};
  d.users.forEach(u=>u.id=f(u.id));d.products.forEach(p=>p.id=f(p.id));d.clients.forEach(c=>c.id=f(c.id));
  d.ops.forEach(o=>{o.id=f(o.id);o.by=f(o.by);if(o.voidBy)o.voidBy=f(o.voidBy);if(o.client)o.client=f(o.client);if(o.pid)o.pid=f(o.pid);if(o.sale)o.sale=f(o.sale);
   if(Array.isArray(o.items))o.items.forEach(i=>i.pid=f(i.pid));if(o.restock&&o.restock.pid)o.restock.pid=f(o.restock.pid)});
  try{const k='samaBoutique.session',x=JSON.parse(sessionStorage.getItem(k));if(x&&m.has(x.id)){x.id=m.get(x.id);sessionStorage.setItem(k,JSON.stringify(x))}}catch(e){}}
 const impRow=o=>{const r=toRow(o);return {id:r.id,type:r.type,member_id:r.member_id,at:o.at,amount:r.amount,pay:r.pay,client_id:r.client_id,data:r.data,
  void:!!o.void,void_by:o.voidBy||null,void_at:o.voidAt||null,cogs:o.type==='vente'?(o.cogs??(o.items||[]).reduce((s,i)=>s+(i.qty||0)*(i.cost||0),0)):0}};
 let migBusy=false;
 async function migrate(pin){
  const d=A.db;if(!CLOUD||!d||d.demo||migBusy||A.me?.role!=='owner')return;
  if(d.cloud&&!d.cloud.mig)return;
  if(!d.cloud&&d.migNo&&Date.now()-d.migNo<864e5)return;
  migBusy=true;
  try{
   if(!d.cloud){if(!pin)return;toUUIDs(d);d.cloud={shop:uid(),role:'owner',mig:{}};save0()}
   const g=d.cloud.mig,o=A.me;
   if(!g.shop){if(!pin)return;
    const sub=d.shop.sub||{};
    // Instantané : ce qui est envoyé ici arrive au serveur avec son état final ; ce qui sera saisi après partira normalement.
    g.ops=d.ops.map(x=>x.id);g.prods=d.products.map(x=>x.id);g.clients=d.clients.map(x=>x.id);
    const p={shop:{id:d.cloud.shop,name:d.shop.name,cc:d.shop.cc||'221',cash_start:Math.max(0,d.shop.cashStart||0),created:d.shop.created||Date.now(),trial_end:sub.trialEnd||null,agent:d.shop.agent||null},
     owner:{id:o.id,name:o.name,phone:o.phone,rec:o.rec||null,rec_salt:o.recSalt||null},
     members:d.users.filter(u=>u.role!=='owner').map(u=>({id:u.id,name:u.name,phone:u.phone,active:!!u.active,pin:u.pin||null,salt:u.salt||null})),
     products:d.products.map(x=>({id:x.id,name:x.name,price:x.price||0,cost:x.cost||0,stock:x.stock||0,alert:x.alert||0})),
     clients:d.clients.map(x=>({id:x.id,name:x.name,phone:x.phone||null}))};
    let r;try{r=await rpc('import_shop',{p,pin})}catch(e){return}
    if(!r.ok){if(r.taken){delete d.cloud;d.migNo=Date.now();save0();
      if(!d.migNoShown){d.migNoShown=1;save0();toast('Votre numéro a déjà une boutique en ligne : celle-ci reste sur ce téléphone.')}}
     return}
    g.shop=1;g.sent=0;save0()}
   const set=new Set(g.ops),list=d.ops.filter(x=>set.has(x.id));
   try{for(let i=g.sent||0;i<list.length;i+=500){const r=await rpc('import_ops',{ops:list.slice(i,i+500).map(impRow)});if(!r.ok)throw new Error(r.error);g.sent=i+500;save0()}
    await rpc('import_done')}catch(e){S.st=e.net?'off':'err';S.msg=e.message;return}
   list.forEach(x=>{x._s=1});
   const ps=new Set(g.prods),cs=new Set(g.clients);
   d.products.forEach(x=>{if(!ps.has(x.id))x._new=1});d.clients.forEach(x=>{if(!cs.has(x.id))x._new=1});
   delete d.cloud.mig;save0();S.st='ok';
   toast('Votre boutique est maintenant enregistrée en ligne.')
  }finally{migBusy=false}
  if(on())await sync()}

 return {on,S,migrate,sync,kick,pull,push,badge,pending,login,activate,recover,create,call,reopen,leave,restock};
}
