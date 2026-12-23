// Keep private register responses, credentials and worker files out of the offline cache.
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
 const r=event.request
 if(r.mode!=='navigate'||r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 event.respondWith(fetch(r).catch(()=>new Response('<!doctype html><html lang="en"><meta name="viewport" content="width=device-width, initial-scale=1"><title>JJA Register</title><body style="font:18px system-ui;padding:12vw 8vw;background:#093f38;color:#fff"><h1 style="font:36px Georgia;color:#efcf91">Jagraon Jewellers Association</h1><p>You are offline. Connect to the internet to open the private register.</p><a href="./" style="color:white">Try again</a></body></html>',{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}})))
})