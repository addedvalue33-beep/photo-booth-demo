/* On-device AI cartoon (AnimeGANv2, MIT licence, FacePortrait v2 weights) with ONNX Runtime Web. The photo never leaves the phone. Model files come from a CDN once and are then cached by the browser. */
(function(){
const ORT="https://cdn.jsdelivr.net/npm/onnxruntime-web@1.11.0/dist/ort.min.js";
const MODEL="https://cdn.jsdelivr.net/gh/josephrocca/anime-gan-v2-web@c46f6b02f5e4c3941fae5aca4473a1b58e807f90/anime-gan-v2.onnx";
let sess=null,loading=null;
const script=u=>new Promise((ok,no)=>{const s=document.createElement("script");s.src=u;s.onload=ok;s.onerror=()=>no(new Error("script"));document.head.appendChild(s)});
function load(cb){if(sess)return Promise.resolve(sess);if(loading)return loading;
  loading=(async()=>{cb&&cb("model");if(!window.ort)await script(ORT);ort.env.wasm.numThreads=1;ort.env.wasm.proxy=false;
    const r=await fetch(MODEL);if(!r.ok)throw new Error("model");const buf=await r.arrayBuffer();
    sess=await ort.InferenceSession.create(buf,{executionProviders:["wasm"]});return sess})().catch(e=>{loading=null;throw e});return loading}
window.FXAI={
  async run(src,cb){const s=await load(cb);cb&&cb("run");await new Promise(r=>setTimeout(r,60));
    const S=512,c=document.createElement("canvas");c.width=c.height=S;const x=c.getContext("2d");x.drawImage(src,0,0,S,S);
    const d=x.getImageData(0,0,S,S).data,n=S*S,f=new Float32Array(3*n);
    for(let i=0;i<n;i++){f[i]=d[i*4]/127.5-1;f[n+i]=d[i*4+1]/127.5-1;f[2*n+i]=d[i*4+2]/127.5-1}
    const out=await s.run({[s.inputNames[0]]:new ort.Tensor("float32",f,[1,3,S,S])});
    const o=out[s.outputNames[0]].data,im=x.createImageData(S,S),q=im.data;
    for(let i=0;i<n;i++){for(let k=0;k<3;k++){const v=Math.round((o[k*n+i]*.5+.5)*255);q[i*4+k]=v<0?0:v>255?255:v}q[i*4+3]=255}
    x.putImageData(im,0,0);return c}
};
})();
