// No account/response/media caches. The online app uses existing authenticated APIs.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||req.mode!=='navigate')return;
 const url=new URL(req.url),scope=new URL(self.registration.scope);
 if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;
 event.respondWith(fetch(req,{cache:'no-store'}).catch(()=>new Response(`<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>BEETLE CITY</title><body style="background:#211d19;color:#eadbc0;font:16px system-ui;padding:28px"><h1>BEETLE CITY</h1><p>인터넷에 연결한 뒤 다시 열어 주세요.</p><a style="color:#eadbc0" href="${scope.pathname}">다시 연결</a></body></html>`,{status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})));
});
