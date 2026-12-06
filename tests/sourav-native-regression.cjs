// Native language exact routing and CV equivalence; no model downloads.
function runNativeTests(js){
const start=js.indexOf("const records="),end=js.indexOf("const root=");
const api=new Function(js.slice(start,end)+";return {nativeQuestion,resolveQuestion,reset:()=>contextIds=[]}")();
let total=0;const failures=[];function check(n,v){total++;if(!v)failures.push(n)}
const groups=[
["What is his education?",["শিক্ষাগত যোগ্যতা কী","শিক্ষাগত যোগ্যতা কি?","সৌরভের শিক্ষাগত যোগ্যতা কী","কোথায় পড়াশোনা করেছেন","শিক্ষা সম্পর্কে বলুন","शैक्षिक योग्यता बताइए","उनकी शैक्षिक योग्यता क्या है","कहाँ पढ़ाई की"]],
["What are his research projects?",["গবেষণা সম্পর্কে বলুন","গবেষণা কী","शोध बताइए","अनुसंधान बताइए"]],
["What are his teaching roles?",["শিক্ষকতা সম্পর্কে বলুন","কী পড়ান","क्या पढ़ाते हैं","शिक्षण बताइए"]],
["What are his achievements?",["অর্জন কী","সাফল্য বলুন","उपलब्धि बताइए"]],
["What are his skills?",["দক্ষতা কী","কৌশল নয়","कौशल बताइए"]],
["What subjects did he study?",["পাঠ্য বিষয় বলুন","विषय बताइए"]],
["How to connect with Sourav?",["যোগাযোগ কীভাবে করব","যোগাযোগ করতে চাই","संपर्क कैसे करें"]],
["What is his mobile number?",["ফোন নম্বর দিন","মোবাইল নম্বর দিন","फोन नंबर बताइए"]],
["What are his email details?",["ইমেল দিন","ইমেইল দিন","ईमेल बताइए"]],
["What is his GATE rank?",["গেট র‍্যাঙ্ক কত","गेट रैंक क्या है"]],
["What is his IIT JAM rank?",["জ্যাম র‍্যাঙ্ক কত","जैम रैंक"]],
["What is his MSc CGPA?",["এমএসসি সিজিপিএ কত","एमएससी सीजीपीए"]],
["Who is Sourav?",["সৌরভ কে","পরিচয় দিন","सौरव कौन हैं"]],
["Hi",["নমস্কার","नमस्ते"]],
["Thank you",["ধন্যবাদ","धन्यवाद"]]
];
for(const [canonical,qs] of groups){api.reset();const expected=api.resolveQuestion(canonical);for(const q of qs){if(q==="কৌশল নয়")continue;api.reset();check(q+" native",api.nativeQuestion(q)===canonical);const got=api.resolveQuestion(q);check(q+" equivalent",JSON.stringify(got)===JSON.stringify(expected));check(q+" no semantic badge",!got.enhancedMatch)}}
for(const q of ["বেতন কত","বয়স কত","গবেষণা এবং বেতন","শিক্ষাগত যোগ্যতা নয়","কৌশল নয়","शिक्षा और वेतन","वेतन कितना है","शोध प्रकाशन","গবেষণার প্রকাশনা","শিক্ষাগত যোগ্যতা কী 2028"]){check(q+" native rejected",api.nativeQuestion(q)===null)}
check("module worker",js.includes('new Worker("sourav-semantic-worker.js?v=4",{type:"module"})'));
check("actual semantic path flag",js.includes("if(result.hits.length)result.enhancedMatch=true"));
check("conditional badge",js.includes('if(result.enhancedMatch){const match=answerNode("span","ask-enhanced-match"'));
return {total,passed:total-failures.length,failures}
}

const fs=require("node:fs"),path=require("node:path");const result=runNativeTests(fs.readFileSync(path.join(__dirname,"..","ask-sourav.js"),"utf8"));console.log(JSON.stringify(result,null,2));if(result.failures.length)process.exitCode=1;
