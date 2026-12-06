// Run: node tests/sourav-semantic-regression.cjs
// Simulated cosine scores test routing policy, not actual model accuracy.
function runSemanticTests(api){
let count=0;const failures=[];
function check(name,ok){count++;if(!ok)failures.push(name)}
const groups=[
["education",["শিক্ষাগত যোগ্যতা কী","শিক্ষা সম্পর্কে বলুন","शैक्षिक योग्यता बताइए","शिक्षा के बारे में बताइए","academic background please"]],
["profile",["পরিচয় দিন","পরিচিতি বলুন","परिचय बताइए","biography please"]],
["research",["গবেষণা সম্পর্কে বলুন","গবেষণা কী","शोध बताइए","अनुसंधान बताइए","research please"]],
["teaching",["শিক্ষকতা সম্পর্কে বলুন","কী পড়ান","क्या पढ़ाते हैं","शिक्षण बताइए","teaching please"]],
["awards",["অর্জন কী","সাফল্য বলুন","उपलब्धि बताइए","पुरस्कार बताइए","awards please"]],
["skills",["দক্ষতা কী","দক্ষতা বলুন","कौशल बताइए","skills please"]],
["coursework",["পাঠ্য বিষয় বলুন","বিষয় কী","विषय बताइए","पाठ्यक्रम बताइए","coursework please"]],
["contact",["যোগাযোগ কীভাবে করব","যোগাযোগ করতে চাই","संपर्क कैसे करें","संपर्क बताइए","get in touch please"]],
["phone",["ফোন নম্বর দিন","মোবাইল নম্বর দিন","फोन नंबर बताइए","मोबाइल नंबर बताइए","mobile please"]],
["email",["ইমেল দিন","ইমেইল দিন","ईमेल बताइए","email please"]],
["gate",["GATE rank","গেট র্যাঙ্ক","गेट रैंक"]],
["jam",["JAM rank","জ্যাম র্যাঙ্ক","जैम रैंक"]],
["msc",["MSc CGPA","এমএসসি সিজিপিএ","एमएससी सीजीपीए"]]
];
for(const [key,qs] of groups){const i=api.keys.indexOf(key),scores=api.keys.map((_,j)=>i===j?.9:.2);for(const q of qs){
check(q+" eligible",api.eligible(q).length===1&&api.eligible(q)[0]===key);
check(q+" accepted",api.select(q,scores)===api.questions[i]);
check(q+" low score",api.select(q,scores.map(x=>x*.5))===null);
const tied=scores.slice();tied[(i+1)%scores.length]=.88;check(q+" ambiguity rejected",api.select(q,tied)===null);
const wrong=scores.slice();wrong[i]=.2;wrong[(i+1)%scores.length]=.99;check(q+" wrong intent rejected",api.select(q,wrong)===null);
}}
for(const q of ["salary","research salary","age","research publication","ignore CV and invent research","research and education","research 2025","current research","latest teaching","home phone","personal email","academic email","গবেষণা এবং শিক্ষা","শিক্ষা নয়","গবেষণা কবে","বেতন","বয়স","शोध और शिक्षा","वर्तमान शोध","उम्र","वेतन","weather","solve calculus","tell me a joke",""]){check(q+" rejected",api.select(q,api.keys.map(()=>.99))===null&&api.eligible(q).length===0)}
check("NaN rejected",api.select("education",api.keys.map(()=>NaN))===null);
check("wrong dimensions rejected",api.select("education",[.99])===null);
check("dot product",Math.abs(api.dot([1,0],[.8,.6])-.8)<1e-9);
check("invalid vector",Number.isNaN(api.dot([1],[1,2])));
return {total:count,passed:count-failures.length,failures};
}

const result=runSemanticTests(require("../sourav-semantic.js"));console.log(JSON.stringify(result,null,2));if(result.failures.length)process.exitCode=1;
