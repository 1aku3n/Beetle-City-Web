// Only the separate hosted web application can register this worker.
(function(){
 if(!('serviceWorker' in navigator)||!window.isSecureContext||!document.currentScript)return;
 const url=new URL('pwa-sw.js',document.currentScript.src);
 const scope=new URL('./',url);
 if(location.origin!=='https://1aku3n.github.io'||scope.pathname!=='/Beetle-City-Web/'||!location.pathname.startsWith(scope.pathname))return;
 window.addEventListener('load',()=>{
  navigator.serviceWorker.register(url.href,{scope:scope.href,updateViaCache:'none'}).catch(()=>console.warn('Beetle City web app worker unavailable'));
 },{once:true});
})();
