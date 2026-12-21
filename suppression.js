/* Sama Boutique — page web de suppression du compte (exigence Google Play).
   Le propriétaire supprime sa boutique avec son numéro, son code et le nom de la boutique.
   Même vérification que dans l'application : le serveur contrôle le code (5 essais puis blocage). */
(function(){
'use strict';
const COUNTRIES=[['221','Sénégal'],['223','Mali'],['224','Guinée'],['225','Côte d’Ivoire'],['226','Burkina Faso'],['227','Niger'],['228','Togo'],['229','Bénin'],['222','Mauritanie'],['220','Gambie'],['245','Guinée-Bissau'],['238','Cap-Vert'],['237','Cameroun'],['235','Tchad'],['236','Centrafrique'],['241','Gabon'],['242','Congo'],['243','RD Congo'],['240','Guinée équatoriale'],['250','Rwanda'],['257','Burundi'],['253','Djibouti'],['261','Madagascar'],['269','Comores'],['230','Maurice'],['212','Maroc'],['213','Algérie'],['216','Tunisie'],['234','Nigeria'],['233','Ghana'],['231','Libéria'],['232','Sierra Leone'],['33','France'],['32','Belgique'],['41','Suisse'],['352','Luxembourg'],['39','Italie'],['34','Espagne'],['351','Portugal'],['49','Allemagne'],['44','Royaume-Uni'],['1','États-Unis / Canada'],['971','Émirats arabes unis'],['966','Arabie saoudite'],['90','Turquie'],['86','Chine']];
const C=window.SB_CLOUD,$=s=>document.querySelector(s);
const sel=$('#cc');sel.innerHTML=COUNTRIES.map(([c,n])=>`<option value="${c}">${n.replace(/[&<>]/g,'')} (+${c})</option>`).join('');sel.value='221';
const norm=(s,cc)=>{const raw=String(s||'').trim();let d=raw.replace(/\D/g,'');if(!d)return null;let f;
 if(raw.startsWith('+')||d.startsWith('00'))f=raw.startsWith('+')?d:d.slice(2);else if(cc==='221')f=d.startsWith('221')&&d.length===12?d:'221'+d;else f=cc+d.replace(/^0+/,'');
 if(f.startsWith('221'))return /^221[37]\d{8}$/.test(f)?f:null;return /^[1-9]\d{7,14}$/.test(f)?f:null};
const msg=(t,ok)=>{const m=$('#msg');m.textContent=t;m.className=ok?'ok':'err'};
async function api(path,body,tok){
 const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),20000);
 try{const r=await fetch(C.url+path,{method:'POST',signal:ctl.signal,headers:{apikey:C.key,'Content-Type':'application/json',...(tok?{Authorization:'Bearer '+tok}:{})},body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.message||j.msg||j.error_description||('Erreur '+r.status));return j}
 catch(e){if(e.name==='AbortError'||e instanceof TypeError)throw new Error('Pas de connexion internet. Réessayez.');throw e}
 finally{clearTimeout(tm)}}
$('#f').addEventListener('submit',async e=>{e.preventDefault();
 if(!C||!C.url){msg('Service indisponible.');return}
 const phone=norm($('#ph').value,sel.value),pin=$('#pin').value.trim(),name=$('#name').value.trim();
 if(!phone)return msg('Numéro incorrect. Vérifiez le pays et le numéro.');
 if(!/^\d{6}$/.test(pin))return msg('Le code secret a 6 chiffres.');
 if(!name)return msg('Tapez le nom de la boutique.');
 if(!$('#sure').checked)return msg('Cochez la case pour confirmer.');
 const b=$('#go');b.disabled=true;msg('Vérification…',true);
 try{const s=await api('/auth/v1/signup',{data:{}});const tok=s.access_token;
  const u=await api('/rest/v1/rpc/unlock',{phone,pin},tok);
  if(!u.ok)throw new Error(u.error||'Numéro ou code incorrect.');
  if(u.role!=='owner')throw new Error('Ce numéro est celui d’un vendeur. Seul le propriétaire peut supprimer la boutique ; un vendeur demande au propriétaire de le retirer (voir plus bas).');
  const r=await api('/rest/v1/rpc/delete_shop',{owner_pin:pin,confirm_name:name},tok);
  if(!r.ok)throw new Error(r.error||'Suppression refusée.');
  $('#f').hidden=true;msg('C’est fait : votre compte et toute la boutique sont supprimés définitivement du serveur. Sur vos téléphones, désinstallez l’application ou déconnectez-vous.',true)}
 catch(err){msg(err.message)}
 finally{b.disabled=false;$('#pin').value=''}});
})();
