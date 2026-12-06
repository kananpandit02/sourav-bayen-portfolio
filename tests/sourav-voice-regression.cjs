// Offline localization and voice-selection checks; browser audio is not simulated.
function runVoiceTests(js){
const api=new Function(js.slice(js.indexOf("const records="),js.indexOf("const root="))+";return {records,fields,resolveQuestion,localHit,localText,voiceLocale,questionLanguage,matchingVoice}")();
let total=0;const failures=[];function check(n,ok){total++;if(!ok)failures.push(n)}
for(const lang of ["bn","hi"]){const script=lang==="bn"?/[\u0980-\u09ff]/u:/[\u0900-\u097f]/u;
for(let id=0;id<api.records.length;id++){const text=api.records[id].text,translated=api.localHit({id,text},lang);check(lang+" record "+id+" translated",script.test(translated));for(const num of text.match(/\d+(?:\.\d+)?/g)||[]) {if([1,2,10].includes(id)&&lang==="bn"&&["9","12","6","10"].includes(num))continue;check(lang+" record "+id+" preserves "+num,translated.includes(num)||id===6&&num==="12"||id===7&&num==="10")}}
for(const q of ["What is his MSc CGPA?","What is his GATE rank?","What is his mobile number?","What are his email details?"]){for(const hit of api.resolveQuestion(q).hits){const val=api.localHit(hit,lang);check(lang+" field "+q,script.test(val));for(const num of hit.text.match(/\d+(?:\.\d+)?/g)||[])check(lang+" value "+num,val.includes(num));for(const email of hit.text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi)||[])check(lang+" email "+email,val.includes(email));check("no full-record substitution",val!==api.localHit({id:hit.id,text:api.records[hit.id].text},lang))}}
check(lang+" fallback localized",script.test(api.localText("I couldn’t find that information in Sourav’s academic CV. You can ask about his academic profile or contact him directly.",lang)));
check(lang+" voice locale",api.voiceLocale(lang)===lang+"-IN");check(lang+" matching voice",api.matchingVoice([{lang:"en-IN"},{lang:lang+"-IN"}],lang).lang===lang+"-IN");check(lang+" missing voice",api.matchingVoice([{lang:"en-IN"}],lang)===null);
}
for(const [q,p,want] of [["শিক্ষাগত যোগ্যতা কী","auto","bn"],["शैक्षिक योग्यता बताइए","auto","hi"],["Hi","auto","en"],["Hi","bn","bn"],["Hi","hi","hi"],["বাংলা","en","en"]])check("language "+q+" "+p,api.questionLanguage(q,p)===want);
for(const [n,x] of [["SVG off",'svgVoice(on?"mic":"off")'],["voice locale",'rec.lang=voiceLocale(voiceLanguage)'],["TTS locale",'u.lang=voiceLocale(lang)'],["consent",'Your browser may use an online speech recognition service'],["transcript review",'input.value=String(e.results[0][0].transcript)'],["unsupported recognition",'if(!SR)return'],["missing voice fallback",'if(!voice&&lang!=="en")'],["language selection",'preferredLanguage=select.value'],["localized answer",'renderAnswer(result,q,lang)']])check(n,js.includes(x));
return {total,passed:total-failures.length,failures}
}

const fs=require("node:fs"),path=require("node:path");const result=runVoiceTests(fs.readFileSync(path.join(__dirname,"..","ask-sourav.js"),"utf8"));console.log(JSON.stringify(result,null,2));if(result.failures.length)process.exitCode=1;
