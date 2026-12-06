/* Browser worker: weights downloaded on demand; questions never sent to inference servers. */
import "./sourav-semantic.js";
const routing=self.SouravSemantic;
let loading=null;
async function model(){
if(!loading)loading=(async()=>{
const {pipeline,env}=await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.8.1");
env.allowLocalModels=false;env.useBrowserCache=true;
// Avoid nested runtime workers and cross-origin isolation requirements.
if(env.backends?.onnx?.wasm){env.backends.onnx.wasm.numThreads=1;env.backends.onnx.wasm.proxy=false;}
const pipe=await pipeline("feature-extraction","Xenova/paraphrase-multilingual-MiniLM-L12-v2",{device:"wasm",dtype:"q8",revision:"2c4055b12046f11709e9df2c122e59ffbdc2f900",progress_callback:p=>{if(p.status==="progress"&&Number.isFinite(p.progress))self.postMessage({type:"progress",progress:Math.round(p.progress)});else if(p.status==="initiate"||p.status==="download")self.postMessage({type:"stage",stage:"download"});else if(p.status==="ready")self.postMessage({type:"stage",stage:"initialize"})}});
self.postMessage({type:"stage",stage:"initialize"});const vectors=(await pipe(routing.questions,{pooling:"mean",normalize:true})).tolist();
if(vectors.length!==routing.questions.length||vectors.some(v=>!v.length||v.some(x=>!Number.isFinite(x))))throw Error("Invalid model embeddings");
return {pipe,vectors};
})();
return loading;
}
self.onmessage=async e=>{const {id,q,type}=e.data||{};try{
if(type==="prepare"){await model();self.postMessage({id,ready:true});return}
if(!routing.eligible(q).length){self.postMessage({id,canonical:null});return}
const {pipe,vectors}=await model();const v=(await pipe(q,{pooling:"mean",normalize:true})).tolist()[0];
const scores=vectors.map(x=>routing.dot(x,v));
self.postMessage({id,canonical:routing.select(q,scores)});
}catch(error){console.warn("Sourav AI model initialization or inference failed:",error);self.postMessage({id,canonical:null,error:true})}};
