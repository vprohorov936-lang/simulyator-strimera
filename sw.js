const V='streamer3d-v19';
const LOCAL=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./studio.glb','./neon.glb','./streamer.glb','./hero_mask.png','./f_coop.mp3','./f_gift.mp3','./f_hype.mp3','./f_rival.mp3','./h_buy1.mp3','./h_buy2.mp3','./h_don1.mp3','./h_don2.mp3','./h_donbig.mp3','./h_door.mp3','./h_eat.mp3','./h_end1.mp3','./h_event.mp3','./h_fail.mp3','./h_furn.mp3','./h_greet.mp3','./h_lose.mp3','./h_lvl.mp3','./h_sleep.mp3','./h_start1.mp3','./h_start2.mp3','./h_sub1.mp3','./h_sub2.mp3','./h_talk1.mp3','./h_talk2.mp3','./h_talk3.mp3','./h_talk4.mp3','./h_tired.mp3','./h_travel.mp3','./h_viral.mp3','./h_win.mp3','./m_award.mp3','./m_podcast.mp3','./m_rival.mp3','./m_sponsor.mp3','./m_tour.mp3','./a_greet.mp3','./a_start.mp3','./a_don.mp3','./a_big.mp3','./a_tired.mp3','./a_food.mp3','./a_bill.mp3','./a_video.mp3','./a_lvl.mp3','./a_end.mp3','./a_msg.mp3','./a_bank.mp3','./a_cheer.mp3','./a_rate.mp3','./a_troll.mp3','./a_sub.mp3'];
const CDN=['https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.min.js','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','https://unpkg.com/three@0.152.2/build/three.min.js'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{
 const c=await caches.open(V);await c.addAll(LOCAL);
 let have=false;try{const r=await fetch('./three.min.js');if(r.ok){await c.put('./three.min.js',r);have=true}}catch(_){}
 if(!have){for(const u of CDN){try{const r=await fetch(u,{mode:'no-cors'});await c.put(u,r);break}catch(_){}}}
 self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;if(r.url.indexOf('er-api.com')>=0)return;
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>r.mode==='navigate'?caches.match('./index.html'):Response.error())))});
