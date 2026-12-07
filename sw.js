var V='arcana-v18';
var SHELL=['./','index.html','manifest.json','icon-192.png','icon-512.png','apple-touch-icon.png','favicon-32.png'];
SHELL.push('deck.js');for(var i=0;i<22;i++)SHELL.push('cartas/m'+i+'.jpg');for(var a=0;a<4;a++)for(var b=0;b<14;b++)SHELL.push('cartas/s'+a+'_'+b+'.jpg');
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();}));});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(function(hit){
    var net=fetch(e.request).then(function(r){
      if(r&&(r.status===200||r.type==='opaque')){var cp=r.clone();caches.open(V).then(function(c){c.put(e.request,cp);});}
      return r;
    }).catch(function(){return hit||(e.request.mode==='navigate'?caches.match('index.html'):undefined);});
    return hit||net;
  }));
});
