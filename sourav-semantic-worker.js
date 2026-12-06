/* Browser worker: weights downloaded on demand; questions never sent to inference servers. */
importScripts("./sourav-semantic.js");
let loading=null;
async function model(){
if(!loading)loading=(async()=>{
const {pipeline,env}=await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1");
env.allowLocalModels=false;env.useBrowserCache=true;
const pipe=await pipeline("feature-extraction","Xenova/paraphrase-multilingual-MiniLM-L12-v2",{device:"wasm",dtype:"q8",revision:"2c4055b12046f11709e9df2c122e59ffbdc2f900",progress_callback:p=>{if(p.status==="progress"&&Number.isFinite(p.progress))self.postMessage({type:"progress",progress:Math.round(p.progress)})}});
const vectors=(await pipe(SouravSemantic.questions,{pooling:"mean",normalize:true})).tolist();
return {pipe,vectors};
})();
return loading;
}
self.onmessage=async e=>{const {id,q,type}=e.data||{};try{
if(type==="prepare"){await model();self.postMessage({id,ready:true});return}
if(!SouravSemantic.eligible(q).length){self.postMessage({id,canonical:null});return}
const {pipe,vectors}=await model();const v=(await pipe(q,{pooling:"mean",normalize:true})).tolist()[0];
const scores=vectors.map(x=>SouravSemantic.dot(x,v));
self.postMessage({id,canonical:SouravSemantic.select(q,scores)});
}catch{self.postMessage({id,canonical:null,error:true})}};
