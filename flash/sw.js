/* Flash Experience offline cache: pages, brand assets, and the CDN libraries and models (QR, face cut-out, AI cartoon). First visit online saves everything; after that the booth keeps working without internet. */
const C="flash-v3";
const LOCAL=["index.html","booth.html","mosaic.html","missions.html","company.html","stats.html","pickup.html","pitch.html","brand.html","shared.js","cloud.js","flash.js","ai.js","base.css","flash.css","fonts.css","logo-flash.svg","logo-bergquell.svg","logo-voltvelo.svg","flash-wordmark.svg","flash-wordmark-mono.svg","flash-mark.svg","flash-badge.svg"];
const CDN=["https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js",
"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs",
"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm/vision_wasm_internal.js",
"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm/vision_wasm_internal.wasm",
"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm/vision_wasm_nosimd_internal.js",
"https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm/vision_wasm_nosimd_internal.wasm",
"https://storage.googleapis.com/mediapipe-models/image_segmenter/selfie_segmenter/float16/latest/selfie_segmenter.tflite",
"https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
"https://cdn.jsdelivr.net/npm/onnxruntime-web@1.11.0/dist/ort.min.js",
"https://cdn.jsdelivr.net/gh/josephrocca/anime-gan-v2-web@c46f6b02f5e4c3941fae5aca4473a1b58e807f90/anime-gan-v2.onnx"];
self.addEventListener("install",e=>{e.waitUntil((async()=>{const c=await caches.open(C);await Promise.allSettled(LOCAL.concat(CDN).map(u=>c.add(u)))})());self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;const u=new URL(r.url);
 if(u.origin===location.origin){e.respondWith(fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{})}return res}).catch(()=>caches.match(r,{ignoreSearch:true})))}
 else if(/(^|\.)jsdelivr\.net$|^storage\.googleapis\.com$/.test(u.host)){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(res=>{if(res.ok||res.type==="opaque"){const cp=res.clone();caches.open(C).then(c=>c.put(r,cp)).catch(()=>{})}return res})))}
});
