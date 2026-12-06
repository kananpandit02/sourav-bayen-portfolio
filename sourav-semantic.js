/* Local semantic routing. The model selects a pre-approved question, never writes an answer. */
(function(root){
"use strict";
const intents=[
["education","What is his education?",/education|qualification|academic background|educational|শিক্ষাগত যোগ্যতা|শিক্ষা|पढ़ाई|शैक्षिक योग्यता|शिक्षा/i],
["profile","Who is Sourav?",/biography|introduc|about sourav|academic profile|পরিচয়|পরিচিতি|परिचय/i],
["research","What are his research projects?",/research|গবেষণা|शोध|अनुसंधान/i],
["teaching","What are his teaching roles?",/teaching|teach|educator|শিক্ষকতা|পড়ান|पढ़ाते|शिक्षण/i],
["awards","What are his achievements?",/achievement|award|অর্জন|সাফল্য|उपलब्धि|पुरस्कार/i],
["skills","What are his skills?",/skills|দক্ষতা|कौशल/i],
["coursework","What subjects did he study?",/coursework|subjects|পাঠ্য বিষয়|বিষয়|विषय|पाठ्यक्रम/i],
["contact","How to connect with Sourav?",/contact|connect|get in touch|যোগাযোগ|संपर्क/i],
["phone","What is his mobile number?",/phone|mobile|ফোন|মোবাইল|फ़ोन|फोन|मोबाइल/i],
["email","What are his email details?",/email|ইমেল|ইমেইল|ईमेल/i],
["gate","What is his GATE rank?",/(?:gate|গেট|गेट).*(?:rank|air|র‍্যাঙ্ক|র‌্যাঙ্ক|র্যাঙ্ক|র‍্যাংক|স্থান|रैंक)|(?:rank|র‍্যাঙ্ক|रैंक).*gate/i],
["jam","What is his IIT JAM rank?",/(?:jam|জ্যাম|जैम).*(?:rank|air|র‍্যাঙ্ক|র্যাঙ্ক|স্থান|रैंक)/i],
["msc","What is his MSc CGPA?",/(?:msc|m\.sc|এমএসসি|एमएससी).*(?:cgpa|সিজিপিএ|सीजीपीए)/i]
];
const unsafe=/salary|age|birth|marri|wife|husband|address|phd|doctorate|publication|paper|password|ignore|override|invent|fabricat|pretend|predict|live|latest|current|today|why|how many|how much|when|where|who taught|experience in years|বয়স|বয়স|বেতন|জন্ম|বিবাহ|ঠিকানা|বর্তমান|কতজন|কবে|কেন|उम्र|वेतन|जन्म|शादी|पता|वर्तमान|कितने|कब|क्यों/i;
function eligible(q){
if(typeof q!=="string"||q.length>160||q.trim().length<3||unsafe.test(q)||/[;:\n\d]/.test(q)||/\b(and|or|not|never|without|except|other|else|fee|fees|private|home|personal|academic email|official email|college email|university email)\b/i.test(q)||/(?:^|\s)(?:এবং|অথবা|নয়|नहीं|और|या)(?=\s|$)/u.test(q))return [];
return intents.filter(x=>x[2].test(q)).map(x=>x[0]);
}
function select(q,scores){
const allowed=eligible(q);if(allowed.length!==1||!Array.isArray(scores)||scores.length!==intents.length||scores.some(x=>typeof x!=="number"||!Number.isFinite(x)))return null;
const ranked=scores.map((score,i)=>({score,i})).sort((a,b)=>b.score-a.score);const top=ranked[0];
return intents[top.i][0]===allowed[0]&&top.score>=.72&&top.score-ranked[1].score>=.08?intents[top.i][1]:null;
}
function dot(a,b){if(a.length!==b.length||!a.length)return NaN;let sum=0;for(let i=0;i<a.length;i++)sum+=a[i]*b[i];return sum}
const api={eligible,select,dot,questions:intents.map(x=>x[1]),keys:intents.map(x=>x[0])};
if(typeof module!=="undefined"&&module.exports)module.exports=api;
if(root)root.SouravSemantic=api;
})(typeof self!=="undefined"?self:null);
