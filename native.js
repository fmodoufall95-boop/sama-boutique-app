/* Sama Boutique — pont vers l'application installée (Android / iOS, Capacitor).
   Dans un navigateur, ce fichier ne fait rien.
   1. Sauvegarde durable : les données (localStorage) sont recopiées dans le stockage
      natif du téléphone (@capacitor/preferences). Si le système vide le stockage web
      (cas connu sur iOS), elles sont remises en place au démarrage.
   2. Voix : expose la synthèse vocale native (@capacitor-community/text-to-speech),
      car la WebView Android n'a pas toujours speechSynthesis. */
(function(){
 var C=window.Capacitor;
 var NATIVE=!!(C&&C.isNativePlatform&&C.isNativePlatform());
 window.SB_NATIVE=NATIVE;
 if(!NATIVE||!C.nativePromise)return;
 var call=function(p,m,o){try{return C.nativePromise(p,m,o||{})}catch(e){return Promise.reject(e)}};
 var has=function(p){try{return C.isPluginAvailable(p)}catch(e){return false}};

 // ---- 1. Sauvegarde durable ----
 var KEYS=['samaBoutique.v1','samaBoutique.phone','samaBoutique.lang','samaBoutique.voice'];
 if(has('Preferences')){
  var ST=window.Storage&&Storage.prototype,set0=ST.setItem,del0=ST.removeItem;
  var mine=function(s,k){return s===window.localStorage&&KEYS.indexOf(k)>=0};
  // Copie native d'abord : si le stockage web est plein, la donnée reste gardée par le téléphone.
  ST.setItem=function(k,v){if(mine(this,k))call('Preferences','set',{key:k,value:String(v)}).catch(function(){});return set0.apply(this,arguments)};
  ST.removeItem=function(k){del0.apply(this,arguments);if(mine(this,k))call('Preferences','remove',{key:k}).catch(function(){})};
  var hasData=false;try{hasData=!!localStorage.getItem(KEYS[0])}catch(e){}
  if(hasData){ // première ouverture avec ce fichier : recopier ce qui existe déjà
   KEYS.forEach(function(k){var v=null;try{v=localStorage.getItem(k)}catch(e){}if(v!=null)call('Preferences','set',{key:k,value:v}).catch(function(){})});
  }else{ // stockage web vide : restaurer depuis le stockage natif puis recharger
   call('Preferences','get',{key:KEYS[0]}).then(function(r){
    if(!r||r.value==null)return;
    return Promise.all(KEYS.map(function(k){return call('Preferences','get',{key:k}).then(function(x){if(x&&x.value!=null)set0.call(localStorage,k,x.value)})}))
     .then(function(){location.reload()});
   }).catch(function(){});
  }
 }

 // ---- 3. Fichier à garder ou envoyer (copie de la boutique) ----
 // Écrit le fichier dans le cache de l'appli puis ouvre le menu Partager d'Android (WhatsApp, e-mail, Drive…).
 if(has('Filesystem')&&has('Share')){
  window.SB_SHARE=function(name,text){
   return call('Filesystem','writeFile',{path:name,data:text,directory:'CACHE',encoding:'utf8'})
    .then(function(r){return call('Share','share',{title:name,files:[r.uri],dialogTitle:'Envoyer la copie'})});
  };
 }

 // ---- 2. Voix native ----
 if(has('TextToSpeech')){
  var langs=null;
  window.SB_TTS={
   speak:function(text,lang,rate){return call('TextToSpeech','speak',{text:text,lang:lang,rate:rate||1,queueStrategy:0})},
   stop:function(){return call('TextToSpeech','stop')},
   langs:function(){return langs},
  };
  call('TextToSpeech','getSupportedLanguages').then(function(r){langs=(r&&r.languages)||[]}).catch(function(){langs=[]});
 }
})();
