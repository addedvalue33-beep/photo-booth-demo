/* Shared online backend (Supabase free tier, EU server). Only used for: top scores (name + number), mosaic tiles (64 px) and optional download pages. Every call fails quietly, so the booth keeps working offline. */
(function(){
const U="https://fdgeutdpycuvhrjzljgd.supabase.co",K="sb_publishable_Miryhu4DeIHixdAsySJ5Hg_2oCEasL1";
const H={apikey:K,Authorization:"Bearer "+K},JH=Object.assign({"Content-Type":"application/json"},H);
const rid=()=>{const a=new Uint8Array(12);crypto.getRandomValues(a);return Array.from(a,b=>b.toString(16).padStart(2,"0")).join("")};
async function req(p,o){o=o||{};const c=new AbortController();setTimeout(()=>c.abort(),20000);o.signal=c.signal;const r=await fetch(U+p,o);if(!r.ok)throw new Error("http "+r.status);return r}
const F=window.FXC={
  event(theme){return new URLSearchParams(location.search).get("event")||theme},
  pub:p=>U+"/storage/v1/object/public/photos/"+p,
  async upload(blob,dir){const p=dir+"/"+rid()+".jpg";await req("/storage/v1/object/photos/"+p,{method:"POST",headers:Object.assign({"Content-Type":"image/jpeg"},H),body:blob});return p},
  addScore:(ev,name,score)=>req("/rest/v1/scores",{method:"POST",headers:Object.assign({Prefer:"return=minimal"},JH),body:JSON.stringify({event:ev,name,score})}),
  async top(ev,n){return(await req("/rest/v1/scores?select=name,score&event=eq."+encodeURIComponent(ev)+"&order=score.desc,id.asc&limit="+n,{headers:H})).json()},
  async addTile(ev,blob){const path=await F.upload(blob,"tiles"),token=rid();const j=await(await req("/rest/v1/mosaic?select=id",{method:"POST",headers:Object.assign({Prefer:"return=representation"},JH),body:JSON.stringify({event:ev,path,token})})).json();return{id:j[0].id,token,path}},
  hideTile:(id,token)=>req("/rest/v1/rpc/hide_tile",{method:"POST",headers:JH,body:JSON.stringify({p_id:id,p_token:token})}),
  async tiles(ev){return(await req("/rest/v1/mosaic?select=id,path&event=eq."+encodeURIComponent(ev)+"&order=id.desc&limit=400",{headers:H})).json()},
  /* resize a canvas to a JPEG blob under maxBytes */
  jpeg(cv,maxW,maxBytes){return new Promise(res=>{const k=Math.min(1,maxW/cv.width),c=document.createElement("canvas");c.width=Math.round(cv.width*k);c.height=Math.round(cv.height*k);const x=c.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,c.width,c.height);x.drawImage(cv,0,0,c.width,c.height);
    let q=.88;const t=()=>c.toBlob(b=>{if(b.size>maxBytes&&q>.4){q-=.12;t()}else res(b)},"image/jpeg",q);t()})}
};

/* Offline upload queue: a tile that fails to upload (venue wifi down) is kept on this device and retried with backoff when the connection is back. On success the local tile is marked as cloud so the wall never shows it twice. */
const TQ="fx.tqueue.v1";
const tq=()=>{try{return JSON.parse(localStorage.getItem(TQ)||"[]")}catch(e){return[]}};
const tqSave=a=>{try{localStorage.setItem(TQ,JSON.stringify(a.slice(-40)))}catch(e){}};
let flushing=false;
async function flushQ(){if(flushing||!navigator.onLine||!tq().length)return;flushing=true;const a=tq(),it=a[0];
  try{const bl=await (await fetch(it.d)).blob();await F.addTile(it.ev,bl);
    try{const L=JSON.parse(localStorage.getItem("pbdemo.tiles.v1")||"[]"),m=L.find(z=>z.id===it.id);if(m){m.cloud=1;localStorage.setItem("pbdemo.tiles.v1",JSON.stringify(L))}}catch(e){}
    a.shift();tqSave(a);flushing=false;setTimeout(flushQ,1500)}
  catch(e){flushing=false;setTimeout(flushQ,15000)}}
F.queueTile=(ev,id,dataUrl)=>{try{const a=tq();if(!a.some(x=>x.id===id)){a.push({ev,id,d:dataUrl});tqSave(a)}}catch(e){}flushQ()};
window.addEventListener("online",()=>setTimeout(flushQ,2500));
setTimeout(flushQ,5000);
})();
