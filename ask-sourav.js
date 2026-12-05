/* Ask Sourav: local CV retrieval, extractive answers only. Source: original CV_00.pdf. */
(()=>{"use strict";if(document.getElementById("ask-sourav"))return;
const records=[{"section":"Professional summary","tags":"who introduction background profile about occupation profession postgraduate mathematics educator research","text":"Mathematics educator and postgraduate in Computational Mathematics and Data Science from NIT Rourkela, with secondary and higher-secondary teaching experience, online mathematics instruction and research exposure in ordinary differential equations, existence, uniqueness and stability."},{"section":"Current positions","tags":"teaching teacher faculty youtube online channel sm mathematics classes 9 12 subscribers audience","text":"Mathematics Faculty, SM Mathematics YouTube Channel (1.56 lakh subscribers as reported in the CV), teaching mathematics to Classes 9–12."},{"section":"Current positions","tags":"teaching teacher creator educator youtube channel sourav bayen nitr classes 6 10 subscribers","text":"Creator and Mathematics Educator, Sourav Bayen (NITR) YouTube Channel (7.48K subscribers as reported in the CV), teaching mathematics to Classes 6–10."},{"section":"Education","tags":"education degree qualification university masters master msc m.sc nit nitr rourkela postgraduate cgpa graduation data science 2024 2026","text":"M.Sc. in Computational Mathematics and Data Science, National Institute of Technology (NIT), Rourkela, 2024–2026. CGPA: 8.10."},{"section":"Education","tags":"education degree qualification bed b.ed bachelor teaching training college cgpa 2020 2022","text":"B.Ed. in Mathematics, Excellent Model College for Teacher Education, 2020–2022. CGPA: 9.75."},{"section":"Education","tags":"education degree qualification bsc b.sc bachelor honours graduation college cgpa 2017 2020","text":"B.Sc. (Honours) in Mathematics, Sukumar Sengupta Mahavidyalaya, 2017–2020. CGPA: 6.56."},{"section":"Education","tags":"education school qualification class xii 12 higher secondary hs science pcmb wbchse marks percentage 2017","text":"Class XII (Science—PCMB), Chandrakona Jirat High School, Chandrakona Town, 2017. 80.2% (WBCHSE)."},{"section":"Education","tags":"education school qualification class x 10 secondary madhyamik wbbse marks percentage 2015","text":"Class X, Bhairabpur Ramgati Vidyaniketan High School, Jagannathpur, 2015. 79.71% (WBBSE)."},{"section":"Research, internship & teaching experience","tags":"research internship iiser kolkata supervisor rajib dutta existence uniqueness stability ode odes ordinary differential equations 2025 duration","text":"Research Internship: “Existence, Uniqueness and Stability of ODEs”, IISER Kolkata, under Dr. Rajib Dutta, 19 May 2025–20 July 2025."},{"section":"Research, internship & teaching experience","tags":"research project dissertation msc nit nitr rourkela lyapunov stability analysis nth order linear ode odes supervisor snehashish chakraverty bikramaditya sahu","text":"M.Sc. Project: “Lyapunov Stability Analysis of nth Order Linear ODEs”, NIT Rourkela, under Prof. Snehashish Chakraverty and Dr. Bikramaditya Sahu."},{"section":"Research, internship & teaching experience","tags":"teaching school internship trainee teacher rangamati kironmoyee paschim medinipur classroom 2022","text":"School Internship / Intern Trainee Teacher (Mathematics, up to Class 10), Rangamati Kironmoyee High School, Paschim Medinipur, March–April 2022."},{"section":"Relevant coursework — M.Sc.","tags":"coursework courses subjects topics studied syllabus linear algebra optimization calculus graph theory differential equations quantum computation numerical analysis machine learning probability statistics data structures algorithms discrete mathematics soft computing complex analysis mathematical finance finite automata formal languages","text":"Linear Algebra; Optimization; Calculus of Several Variables; Graph Theory and Applications; Differential Equations; Quantum Computation; Numerical Analysis; Fundamentals of Machine Learning; Probability and Statistics; Data Structures and Algorithms; Discrete Mathematics; Soft Computing; Complex Analysis; Mathematical Finance; Finite Automata and Formal Languages."},{"section":"Achievements","tags":"award achievement distinction competitive exam iit jam 2024 rank air result","text":"IIT JAM 2024: All India Rank (AIR) 976."},{"section":"Achievements","tags":"award achievement distinction competitive exam gate 2026 rank air result","text":"GATE 2026: All India Rank (AIR) 2218."},{"section":"Technical & professional skills","tags":"skills technical programming coding languages python c++ c software tools excel vscode windows","text":"Programming: Python, C++, C. Tools: VS Code, MS Excel. Operating System: Windows."},{"section":"Technical & professional skills","tags":"skills teaching instruction lesson delivery online offline problem solving time management leadership professional","text":"Teaching: Online and offline mathematics instruction; lesson delivery and problem-solving. Other: Problem solving, time management, leadership."},{"section":"Contact header","tags":"contact email phone mobile reach contact details","text":"Phone: +91 7477379860. Personal email: bayensourav60@gmail.com. Academic email: 424mc2010@nitrkl.ac.in. YouTube: Sourav Bayen (NITR)."}];
const stop=new Set("a an the is are was were be been of in at on for to from with and or as it his him he sourav bayen me you your can could would please tell about what which who how when where did does do has have had show give list know any all more detail details".split(" "));
function tokens(s){return s.toLowerCase().replace(/m\.\s?sc\.?/g,"msc").replace(/b\.\s?sc\.?/g,"bsc").replace(/b\.\s?ed\.?/g,"bed").match(/[a-z0-9]+(?:\+\+)?/g)?.filter(x=>!stop.has(x))||[]}
const groups=[[/\b(education|qualifications?|degrees?)\b/i,"Education"],[/\b(coursework|subjects|syllabus|courses)\b/i,"Relevant coursework — M.Sc."],[/\b(awards?|achievements?|distinctions?|exams?)\b/i,"Achievements"],[/\b(skills|programming|tools)\b/i,"Technical & professional skills"],[/\b(contact|email|phone|mobile)\b/i,"Contact header"]];
function retrieve(q){const ts=[...new Set(tokens(q))];if(!ts.length)return /\b(who|about|introduce|profile)\b/i.test(q)?[records[0]]:[];if(/\b(salary|age|birth|married|address|publication|papers|citations|h.?index|phd|doctorate|religion|caste|password|net worth|live subscriber|current subscriber)\b/i.test(q))return [];
const specific=/\b(msc|m\.sc|bsc|b\.sc|bed|b\.ed|gate|jam|iiser|lyapunov|python|excel|rank|cgpa|marks|percentage|supervisor|202[0-9]|201[0-9])\b/i.test(q);
if(!specific){for(const [pattern,section] of groups){if(pattern.test(q))return records.filter(r=>r.section===section)}if(/\b(teaching|teach|teacher|faculty)\b/i.test(q)&&!/\b(youtube|channel|school|class|sm mathematics|nitr)\b/i.test(q))return [records[1],records[2],records[10]];if(/\bresearch\b/i.test(q)&&!/\b(internship|project|supervisor|stability|equations)\b/i.test(q))return [records[8],records[9]]}
const docs=records.map(r=>({r,words:new Set(tokens(r.tags+" "+r.text))}));const scored=docs.map(d=>{let score=0,matched=0;for(const t of ts){if(d.words.has(t)){matched++;score+=1+Math.log((docs.length+1)/(1+docs.filter(x=>x.words.has(t)).length))}}return {r:d.r,score,matched}}).sort((a,b)=>b.score-a.score);const top=scored[0];if(!top||!top.matched||top.matched/ts.length<.45)return [];return scored.filter(x=>x.score>=top.score*.72&&x.matched>=Math.max(1,Math.ceil(top.matched*.7))).slice(0,3).map(x=>x.r)}

let lastHits=[],lastQuestion="";
const aliases=[[/\b(masters?|postgrad(?:uate)?)\b/g,"msc"],[/\b(undergrad(?:uate)?|bachelors? of science)\b/g,"bsc"],[/\b(10th|class ten|madhyamik)\b/g,"class x"],[/\b(12th|class twelve|higher secondary|hs)\b/g,"class xii"],[/\b(guide|mentor|advisor|adviser|supervisors?)\b/g,"supervisor"],[/\b(grades?|gpa)\b/g,"cgpa"],[/\b(achivements?|achievments?|awards?|distinctions?)\b/g,"achievements"],[/\b(educaton|educaion|eduction|qualificaton)\b/g,"education"],[/\b(reseach|resarch|reserch)\b/g,"research"],[/\b(teacing|teching|teachng)\b/g,"teaching"],[/\b(programing|programming languages|coding languages)\b/g,"programming"],[/\b(subs|subscriber counts?)\b/g,"subscribers"]];
function normalize(q){let s=q.toLowerCase().normalize("NFKC").replace(/[’']/g,"").replace(/\bm\s*\.?\s*sc\b/g,"msc").replace(/\bb\s*\.?\s*sc\b/g,"bsc").replace(/\bb\s*\.?\s*ed\b/g,"bed");for(const [p,v] of aliases)s=s.replace(p,v);return s}
const unsupported=/\b(salary|age|birth|married|marriage|wife|husband|address|publications?|papers|citations|h.?index|phd|doctorate|religion|caste|password|net worth|live subscribers|current subscribers|job openings?|hiring|vacancy|availability|years of experience)\b/i;
const intents=[
[/\b(highest|latest|most recent|postgraduate)\b.*\b(degree|qualification|education)\b|\bhighest qualification\b/, [3]],
[/\b(iit jam|jam)\b/,[12]],[/\bgate\b/,[13]],
[/\b(iiser|rajib|research internship)\b/,[8]],
[/\b(lyapunov|dissertation|msc project|masters project|snehashish|bikramaditya)\b/,[9]],
[/\b(sm mathematics)\b/,[1]],[/\b(personal channel|own channel|sourav bayen \(nitr\)|nitr youtube)\b/,[2]],
[/\b(school internship|trainee teacher|rangamati)\b/,[10]],
[/\b(coursework|syllabus|subjects|courses)\b/,[11]],
[/\b(msc)\b/,[3]],[/\b(bed)\b/,[4]],[/\b(bsc)\b/,[5]],
[/\b(class xii|wbchse|pcmb)\b/,[6]],[/\b(class x|wbbse)\b/,[7]],
[/\b(achievements|rank|ranks|exam results|exams)\b/,[12,13]],
[/\b(education|qualifications?|degrees?|academic journey|academic background)\b/,[3,4,5,6,7]],
[/\b(research|projects|supervisor|internships?)\b/,[8,9]],
[/\b(youtube|channels?|subscribers)\b/,[1,2]],
[/\b(teaching|teacher|teach|faculty|classes|students)\b/,[1,2,10]],
[/\b(programming|python|excel|coding|software|tools|windows)\b/,[14]],
[/\b(skills|leadership|problem solving)\b/,[14,15]],
[/\b(email|phone|contact|mobile|reach)\b/,[16]],
[/\b(cgpa|marks|percentage|scores)\b/,[3,4,5,6,7]],
[/\b(who is|introduce|profile|summary|background|about him|about sourav)\b/,[0]]
];
function distance(a,b){let row=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const next=[i];for(let j=1;j<=b.length;j++)next[j]=Math.min(next[j-1]+1,row[j]+1,row[j-1]+(a[i-1]===b[j-1]?0:1));row=next}return row[b.length]}
const vocabulary=[...new Set(records.flatMap(r=>tokens(r.tags)))].filter(t=>t.length>=5);
function fixTypos(s){return s.replace(/\b[a-z]{5,}\b/g,t=>{if(vocabulary.includes(t)||stop.has(t))return t;let best=Infinity,match="",ties=0;for(const v of vocabulary){if(Math.abs(v.length-t.length)>1)continue;const d=distance(t,v);if(d<best){best=d;match=v;ties=1}else if(d===best)ties++}return best===1&&ties===1?match:t})}
function smartRetrieve(raw){let q=normalize(raw);if(unsupported.test(q))return [];q=fixTypos(q);
if(lastHits.length&&/^(and\s+)?(what|which|who|when|where|how|tell|more|and|its|his|their|that|the|cgpa|rank|supervisor|duration|marks|percentage|details|score)/.test(q)&&/^(?:(?:and|what|which|who|when|where|how|tell|more|its|his|their|that|the|is|was|were|of|about|me|it|did|he|there|cgpa|rank|supervisor|duration|marks|percentage|details|score|name|year|date|long|much|in|for|college|university|institution|please)\s*)+[?!.]*$/.test(q)){return lastHits}
let ids=[];for(const [pattern,arr] of intents){if(pattern.test(q)){ids=arr;break}}
if(ids.length){if(/\b(both|all|compare|difference|versus|vs)\b/.test(q)){for(const [p,a] of intents){if(p.test(q)&&a.length<=3)ids.push(...a)}}return [...new Set(ids)].map(i=>records[i])}
return []}
function opening(q,hits){if(!hits.length)return "I don’t have that information in Sourav’s CV. I can help with his education, teaching, research, achievements, skills and contact details.";
if(hits.length===1){const i=records.indexOf(hits[0]);if(i===3&&/\b(cgpa|gpa|grade)\b/i.test(q))return "His M.Sc. CGPA is 8.10.";if(i===12&&/\brank\b/i.test(q))return "His IIT JAM 2024 All India Rank is 976.";if(i===13&&/\brank\b/i.test(q))return "His GATE 2026 All India Rank is 2218.";if(i===8&&/supervisor|guide|mentor/i.test(q))return "His IISER Kolkata research supervisor was Dr. Rajib Dutta.";if(i===9&&/supervisor|guide|mentor/i.test(q))return "His M.Sc. project supervisors were Prof. Snehashish Chakraverty and Dr. Bikramaditya Sahu."}
return hits.length>1?"Here are the relevant details from Sourav’s CV:":"Here’s what Sourav’s CV says:"}


function groundedRetrieve(raw){
let q=normalize(raw).replace(/\b(mob|cell|telephone|tel|whatsapp number)\b/g,"mobile").replace(/\b(e-mail|mail id|mail address|email id)\b/g,"email").replace(/\b(mobile no|phone no|contact no)\b/g,"mobile number");
if(unsupported.test(q)||/\b(mtech|mba|phd|ph\.d|salary|birthdate|whatsapp|home address|residence|citizenship|nationality|gender|experience in years|publication|published|current live|latest subscribers|today|now available)\b/i.test(q))return [];
const contact=records[16],pick=(text,source)=>({text,section:source.section});
const requested=[];
if(/\b(mobile|phone|number|telephone)\b/.test(q)&&!/\b(rank|students|subscribers|papers|projects|marks|class|percentage|cgpa|exam|years)\b/.test(q))requested.push(pick(contact.text.match(/Phone: ([^.]+)\./)[0],contact));
if(/\b(email|mail)\b/.test(q)){const emails=contact.text.match(/(?:Personal|Academic) email: [^\s]+@[^\s]+?(?=\.\s|$)/g)||[];for(const e of emails){if(/\bpersonal\b/.test(q)&&!e.startsWith("Personal"))continue;if(/\b(academic|college|university|nit|nitr|official)\b/.test(q)&&!e.startsWith("Academic"))continue;requested.push(pick(e,contact))}}
if(requested.length)return requested;
if(/\b(linkedin|channel link|youtube link|portfolio link|website url|url|website link)\b/.test(q))return [];
if(/\b(both|compare|versus|vs|and)\b/.test(q)){const ids=[];for(const [pattern,arr] of intents){if(pattern.test(q)&&arr.length<=2)ids.push(...arr)}if(new Set(ids).size>=2)return [...new Set(ids)].map(i=>records[i])}
if(/\b(all|full|complete|entire)\b.*\b(cv|resume|profile)\b|\b(cv|resume)\b.*\b(summary|details|information)\b/.test(q))return records.slice(0,16);
if(/\b(highest qualification|highest degree|highest education)\b/.test(q))return [records[3]];
const resolved=smartRetrieve(q);
if(!resolved.length)return [];
const exact=resolved.map(hit=>{
const i=records.indexOf(hit);
if(/\b(cgpa|marks|percentage|score)\b/.test(q)&&i>=3&&i<=7){const value=hit.text.match(/CGPA:\s*[\d.]+|\d+(?:\.\d+)?%/);if(value){const title=hit.text.split(",")[0];return pick(title+": "+value[0].replace(/\.$/,"")+".",hit)}}
if(/\b(supervisor|guide|mentor|advisor)\b/.test(q)){if(i===8)return pick("IISER Kolkata research supervisor: Dr. Rajib Dutta.",hit);if(i===9)return pick("M.Sc. project supervisors: Prof. Snehashish Chakraverty and Dr. Bikramaditya Sahu.",hit)}
if(/\b(subscribers|subscriber)\b/.test(q)){if(i===1)return pick("SM Mathematics: 1.56 lakh subscribers (as reported in the CV, not live statistics).",hit);if(i===2)return pick("Sourav Bayen (NITR): 7.48K subscribers (as reported in the CV, not live statistics).",hit)}
return hit});
return exact;
}


let contextIds=[];
const fallbackText="I’m sorry, I couldn’t find that information in Sourav’s CV. For further details, please feel free to contact Sourav directly.";
const make=(id,text)=>({id,section:records[id].section,text:text||records[id].text});
const fields={
3:{score:"8.10 CGPA",period:"2024–2026",institution:"National Institute of Technology (NIT), Rourkela"},
4:{score:"9.75 CGPA",period:"2020–2022",institution:"Excellent Model College for Teacher Education"},
5:{score:"6.56 CGPA",period:"2017–2020",institution:"Sukumar Sengupta Mahavidyalaya"},
6:{score:"80.2% (WBCHSE)",period:"2017",institution:"Chandrakona Jirat High School, Chandrakona Town"},
7:{score:"79.71% (WBBSE)",period:"2015",institution:"Bhairabpur Ramgati Vidyaniketan High School, Jagannathpur"},
8:{supervisor:"Dr. Rajib Dutta",period:"19 May 2025–20 July 2025",institution:"IISER Kolkata"},
9:{supervisor:"Prof. Snehashish Chakraverty and Dr. Bikramaditya Sahu",institution:"NIT Rourkela"},
10:{period:"March–April 2022",institution:"Rangamati Kironmoyee High School, Paschim Medinipur",classes:"Up to Class 10"},
12:{rank:"All India Rank 976"},13:{rank:"All India Rank 2218"},
1:{subscribers:"1.56 lakh (CV-reported, not live)",classes:"Classes 9–12"},2:{subscribers:"7.48K (CV-reported, not live)",classes:"Classes 6–10"}};
const labels={1:"SM Mathematics",2:"Sourav Bayen (NITR)",3:"M.Sc.",4:"B.Ed.",5:"B.Sc. (Honours)",6:"Class XII",7:"Class X",8:"IISER Kolkata internship",9:"NIT Rourkela M.Sc. project",10:"School teaching internship",12:"IIT JAM 2024",13:"GATE 2026"};
const exactEntities=[[8,/\b(iiser|rajib dutta|research internship)\b/],[9,/\b(lyapunov|msc project|dissertation|snehashish|bikramaditya)\b/],[1,/\bsm mathematics\b/],[2,/\b(personal channel|own channel|sourav bayen\s*\(nitr\)|nitr channel)\b/],[10,/\b(school internship|rangamati|trainee teacher)\b/],[12,/\bjam\b/],[13,/\bgate\b/],[6,/\b(class xii|class 12|wbchse|pcmb)\b/],[7,/\b(class x(?!ii)|class 10|wbbse)\b/],[3,/\bmsc\b/],[4,/\bbed\b/],[5,/\bbsc\b/]];
function resolvePart(raw,ctx){
let q=raw.toLowerCase().normalize("NFKC").replace(/[’']/g,"").replace(/\bm\s*\.?\s*sc\.?/g,"msc").replace(/\bb\s*\.?\s*sc\.?/g,"bsc").replace(/\bb\s*\.?\s*ed\.?/g,"bed").replace(/\b(mob|moblie|phn|phon|telephone|cell|contact no)\b/g,"mobile").replace(/\b(emial|e-mail|mail id)\b/g,"email").replace(/\b(reseach|resarch|resecrh|reaserch)\b/g,"research").replace(/\b(educaton|qualificaton|qualifcation)\b/g,"education").replace(/\b(acheivements|achivements|awards|distinctions)\b/g,"achievements").replace(/\b(masters|master degree)\b/g,"msc").trim();
if(unsupported.test(q)||/\b(mtech|mba|phd|ph\.d|whatsapp|linkedin|portfolio url|website url|channel link|live count|latest subscribers|current subscriber|today|salary|birthdate|nationality|citizenship|published|github|roll number|password|followers)\b/i.test(q))return {hits:[],missing:[raw]};
if(/^(hi|hello|hey)[!,. ]+/.test(q))q=q.replace(/^(hi|hello|hey)[!,. ]+/,"");
let hits=[];
if(/\b(mobile|phone|contact number)\b/.test(q))hits.push(make(16,"Mobile: +91 7477379860."));
if(/\b(email|mail)\b/.test(q)){if(!/\b(academic|official|college|university|nit|nitr)\b/.test(q)||/\b(both|all|personal)\b/.test(q))hits.push(make(16,"Personal email: bayensourav60@gmail.com"));if(!/\bpersonal\b/.test(q)||/\b(both|all|academic|official)\b/.test(q))hits.push(make(16,"Academic email: 424mc2010@nitrkl.ac.in"))}
if(hits.length)return {hits,missing:[]};
if(/\b(contact|reach him|reach sourav)\b/.test(q))return {hits:[make(16)],missing:[]};
let ids=exactEntities.filter(([id,re])=>re.test(q)).map(([id])=>id);
if(ids.includes(9))ids=ids.filter(id=>id!==3);
if(ids.includes(10))ids=ids.filter(id=>id!==7);
const wants=[["score",/\b(cgpa|gpa|marks|percentage|score|grade)\b/],["rank",/\b(rank|air)\b/],["supervisor",/\b(supervisor|supervised|mentor|guide|advisor)\b/],["period",/\b(when|dates?|duration|how long|period|timeline|year)\b/],["institution",/\b(where|institution|college|university|school name)\b/],["subscribers",/\bsubscribers?\b/],["classes",/\b(classes|students|which class|class levels)\b/]].filter(([k,re])=>re.test(q)).map(([k])=>k);
if(/\b(coursework|subjects|syllabus|courses)\b/.test(q))return {hits:[make(11)],missing:[]};
if(!ids.length&&/\b(education|qualifications?|degrees?|academic background)\b/.test(q))ids=/\b(highest|latest|most recent)\b/.test(q)?[3]:[3,4,5,6,7];
if(!ids.length&&/\b(research|projects?|internships?)\b/.test(q))ids=/\binternships\b/.test(q)?[8,10]:[8,9];
if(!ids.length&&/\b(achievements|exam results|competitive exams)\b/.test(q))ids=[12,13];
if(!ids.length&&/\b(teaching|faculty|teacher|teach)\b/.test(q))ids=[1,2,10];
if(!ids.length&&/\b(youtube|channels?)\b/.test(q))ids=[1,2];
if(!ids.length&&wants.length&&ctx.length&&/^(?:(?:and|what|which|who|when|where|how|tell|more|its|his|their|that|the|is|was|were|of|about|me|it|did|he|there|cgpa|gpa|rank|supervisor|duration|marks|percentage|details|score|name|year|date|long|much|in|for|college|university|institution|please|subscribers|classes)\s*)+[?!.]*$/.test(q))ids=ctx;
if(!ids.length&&wants.includes("rank"))ids=[12,13];
if(!ids.length&&wants.includes("score"))ids=[3,4,5,6,7];
if(!ids.length&&wants.includes("supervisor"))ids=[8,9];
if(!ids.length&&wants.includes("subscribers"))ids=[1,2];
if(!ids.length&&wants.includes("classes"))ids=[1,2,10];
if(!ids.length&&/^(and )?(more|more details|tell me more|continue|elaborate)[?!.]*$/.test(q))ids=ctx;
if(ids.length){const missing=[];for(const id of [...new Set(ids)]){if(!wants.length){hits.push(make(id));continue}for(const key of wants){const v=fields[id]?.[key];if(v)hits.push(make(id,labels[id]+" — "+key+": "+v+"."));else missing.push((labels[id]||records[id].section)+" — "+key)}}return {hits,missing}}
if(/\b(programming|coding|python|c\+\+|excel|software|tools|windows)\b/.test(q))return {hits:[make(14)],missing:[]};
if(/\b(skills|leadership|problem solving)\b/.test(q))return {hits:[make(14),make(15)],missing:[]};
if(/\b(who is|introduce|profile|summary|background|about him|about sourav)\b/.test(q))return {hits:[make(0)],missing:[]};
return {hits:[],missing:[raw]};
}
function resolveQuestion(q){
if(/^(clear|reset|new chat|start over)$/i.test(q.trim())){contextIds=[];return {hits:[],missing:[],reset:true}}
if(/\b(all|full|complete|entire)\b.*\b(cv|resume|profile)\b/i.test(q))return {hits:records.map((_,i)=>make(i)),missing:[]};
let hits=[],missing=[],ctx=contextIds;
for(const part of q.split(/(?:[?;]\s+|\s+(?:and also|as well as|also)\s+|\s+and\s+(?=(?:what|who|where|when|how|his|mobile|phone|email|salary|age|gate|iit jam|research|education|teaching|skills|academic email|personal email)\b))/i)){if(!part.trim())continue;const x=resolvePart(part,ctx);hits.push(...x.hits);missing.push(...x.missing);if(x.hits.length)ctx=[...new Set(x.hits.map(h=>h.id))]}
hits=[...new Map(hits.map(h=>[h.text,h])).values()];contextIds=hits.length?[...new Set(hits.map(h=>h.id))]:[];return {hits,missing}}

const root=document.createElement("div");root.id="ask-sourav";root.innerHTML='<button type="button" class="ask-launch" aria-expanded="false" aria-controls="ask-panel"><span class="ask-launch-orb" aria-hidden="true"><img src="assets/sb-aurora.svg" alt="" width="50" height="50"></span><span class="ask-launch-label"><strong>Sourav AI</strong><small>Academic Assistant</small></span><span class="ask-launch-star" aria-hidden="true">✦</span></button><section id="ask-panel" class="ask-panel" aria-labelledby="ask-title" hidden><div class="ask-head"><span class="ask-orb" aria-hidden="true"><img src="assets/sb-aurora.svg" alt="" width="50" height="50"></span><div class="ask-heading"><h2 id="ask-title">Sourav AI ✦</h2><p>Academic Knowledge Assistant</p><span class="ask-ready"><span aria-hidden="true"></span>CV knowledge base ready</span></div><button class="ask-close" type="button" aria-label="Close assistant">×</button></div><div class="ask-log" role="log" aria-live="polite" aria-relevant="additions"><div class="ask-message bot ask-welcome-aurora"><div class="ask-welcome-head"><img src="assets/sb-aurora.svg" width="48" height="48" alt=""><div><strong class="ask-welcome-title">👋 Hello! I’m Sourav AI.</strong><span class="ask-welcome-ready"><span aria-hidden="true"></span> Academic Assistant Ready</span></div></div><div class="ask-welcome-line" aria-hidden="true"></div><p class="ask-welcome-intro">Your gateway to Sourav’s academic world.</p><p class="ask-welcome-description">Explore his journey through <strong class="ask-welcome-education">Education</strong>, <strong class="ask-welcome-research">Mathematics Research</strong>, <strong class="ask-welcome-teaching">Teaching Experience</strong> and <strong class="ask-welcome-awards">Academic Achievements</strong>.</p><div class="ask-welcome-prompt"><span>✦ Your curiosity. My academic knowledge.</span><strong>What would you like to know today?</strong></div><span class="ask-welcome-source">CV-Grounded · Source-Based</span></div></div><div class="ask-suggestions" aria-label="Example questions"></div><form class="ask-form"><label class="sr-only" for="ask-input">Ask a question about the CV</label><input id="ask-input" maxlength="300" autocomplete="off" placeholder="Ask anything about his CV…" required><button type="submit" aria-label="Send question"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></svg></button></form><div class="ask-note ask-note-premium"><strong><span aria-hidden="true">✦</span> Academic Intelligence</strong><span class="ask-note-grounding">CV-Grounded · Source-Based</span><a href="cv.html">View Source CV</a></div></section>';document.body.append(root);
const launch=root.querySelector(".ask-launch"),panel=root.querySelector(".ask-panel"),input=root.querySelector("input"),log=root.querySelector(".ask-log"),suggestions=root.querySelector(".ask-suggestions");
function open(){panel.hidden=false;launch.setAttribute("aria-expanded","true");input.focus()}function close(){panel.hidden=true;launch.setAttribute("aria-expanded","false");launch.focus()}launch.addEventListener("click",()=>panel.hidden?open():close());root.querySelector(".ask-close").addEventListener("click",close);root.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden)close()});
function message(text,kind){const el=document.createElement("div");el.className="ask-message "+kind;el.textContent=text;log.append(el);return el}

function answerNode(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function answerTheme(hit){
const id=hit.id;
if(id===16||hit.section==="Contact header")return ["contact","✉","Contact details"];
if(id===12||id===13||hit.section==="Achievements")return ["award","🏆","Academic achievement"];
if([3,4,5,6,7].includes(id)||hit.section==="Education")return ["education","🎓","Academic qualification"];
if([8,9].includes(id))return ["research","🔬","Research experience"];
if([1,2,10].includes(id))return ["teaching","📚","Teaching experience"];
if(id===11)return ["coursework","∑","Relevant coursework"];
if([14,15].includes(id))return ["skills","⌘","Technical & professional skills"];
return ["profile","✦",hit.section];
}
function highlightAnswer(node,text){
const re=/(?:\b(?:All India Rank|AIR)\s*\(?AIR\)?\s*:?\s*\d+\b|\b(?:CGPA:\s*\d+(?:\.\d+)?|\d+(?:\.\d+)?\s*CGPA|\d+(?:\.\d+)?%|\d+(?:\.\d+)?\s*(?:lakh|K)\s*(?:subscribers)?\b)|\b(?:202[0-9]|201[0-9])(?:[–-](?:202[0-9]|201[0-9]))?\b)/gi;
let pos=0;for(const m of text.matchAll(re)){node.append(document.createTextNode(text.slice(pos,m.index)),answerNode("strong","ask-fact",m[0]));pos=m.index+m[0].length}node.append(document.createTextNode(text.slice(pos)));
}
function actionLink(label,href,cls){const a=answerNode("a",cls||"ask-card-action",label);a.href=href;return a}
function renderHit(parent,hit,i){
const [theme,symbol,label]=answerTheme(hit),card=answerNode("article","ask-answer-card");card.dataset.theme=theme;card.style.setProperty("--answer-index",String(Math.min(i,8)));
const head=answerNode("div","ask-answer-heading");const icon=answerNode("span","ask-answer-icon",symbol);icon.setAttribute("aria-hidden","true");head.append(icon,answerNode("strong","ask-answer-category",label));card.append(head);
const body=answerNode("div","ask-answer-content");highlightAnswer(body,hit.text);card.append(body);
if(theme==="contact"){
const actions=answerNode("div","ask-card-actions");
const phone=hit.text.match(/\+91\s+\d{10}\b/);if(phone){actions.append(actionLink("☎ Call","tel:"+phone[0].replace(/\s/g,"")));const copy=answerNode("button","ask-card-action","Copy number");copy.type="button";copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(phone[0]);copy.textContent="Copied ✓"}catch{copy.textContent="Select number above to copy"}});actions.append(copy)}
for(const email of hit.text.matchAll(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi)){actions.append(actionLink("✉ Email "+email[0],"mailto:"+email[0]))}
if(actions.childElementCount)card.append(actions);
}
const cite=actionLink("📄 CV · Page 1 — "+hit.section+" ↗","CV.pdf#page=1","ask-cite ask-card-source");cite.target="_blank";cite.rel="noopener noreferrer";card.append(cite);parent.append(card)
}
function renderAnswer(result){
const hits=result.hits,el=message("","bot");
el.classList.add("ask-rich-answer");
const heading=answerNode("div","ask-reply-heading");const logo=answerNode("span","ask-reply-orb");logo.setAttribute("aria-hidden","true");const img=document.createElement("img");img.src="assets/sb-aurora.svg";img.alt="";img.width=27;img.height=27;logo.append(img);heading.append(logo,answerNode("strong","ask-reply-name","Sourav AI"));el.append(heading);
const intro=answerNode("p","ask-reply-intro",result.reset?"Of course! Let’s start again. What would you like to know?":hits.length?"Here’s what Sourav’s CV says:":fallbackText);el.append(intro);
if(hits.length){
const stack=answerNode("div","ask-answer-stack");hits.forEach((hit,i)=>renderHit(stack,hit,i));el.append(stack);
if(result.missing.length){const note=answerNode("div","ask-answer-notice");note.append(answerNode("strong","", "Some details are not specified"),answerNode("p","","I’m sorry, the CV does not specify: "+result.missing.join("; ")+". Please contact Sourav for those details."),actionLink("✉ Contact Sourav","mailto:bayensourav60@gmail.com"));el.append(note)}
const tools=answerNode("div","ask-answer-tools"),copy=answerNode("button","ask-copy-answer","⧉ Copy answer");copy.type="button";copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(hits.map(h=>h.text+"\nSource: CV, page 1 — "+h.section).join("\n\n"));copy.textContent="Copied ✓"}catch{copy.textContent="Copy unavailable"}});const cv=actionLink("View original CV ↗","cv.html","ask-open-cv");tools.append(copy,cv);el.append(tools);
}else if(!result.reset){el.classList.add("ask-empty-answer");el.append(actionLink("✉ Contact Sourav by email","mailto:bayensourav60@gmail.com"))}
return el;
}

function answer(q){q=q.trim();if(!q)return;message(q,"user");const normalized=q.toLowerCase().trim().replace(/[!?.,]+$/g,"").trim();let casual=null;if(/^(hi+|hey+|hello+|hiya|hii+|good morning|good afternoon|good evening)( sourav( ai)?)?$/.test(normalized))casual="Hello! 👋 I’m Sourav AI, your academic knowledge assistant. You can ask me about Sourav’s education, teaching, research, achievements or technical skills. How can I help you today?";else if(/^(thanks|thank you|thanks a lot|thank you so much|thx|ty)( sourav( ai)?)?$/.test(normalized))casual="You’re welcome! 😊 Feel free to ask anything else about Sourav’s academic profile.";else if(/^(bye|goodbye|see you|good night|take care)$/.test(normalized))casual="Goodbye! 👋 Thanks for exploring Sourav’s portfolio.";else if(/^(how are you|how are you doing|what can you do|help|who are you|what are you)$/.test(normalized))casual="I’m Sourav AI, a CV-based academic assistant. I can help you explore Sourav’s qualifications, teaching roles, research projects, exam ranks and skills.";if(casual){message(casual,"bot");input.value="";log.scrollTop=log.scrollHeight;return}const result=resolveQuestion(q);renderAnswer(result);input.value="";log.scrollTop=log.scrollHeight}
for(const [label,q,theme] of [["🎓 Education","What is his education?","education"],["🔬 Research","What are his research projects?","research"],["📚 Teaching","What are his teaching roles?","teaching"],["🏆 Achievements","What are his achievements?","awards"]]){const b=document.createElement("button");b.type="button";b.textContent=label;b.dataset.topic=theme;b.setAttribute("aria-label",q);b.addEventListener("click",()=>answer(q));suggestions.append(b)}root.querySelector("form").addEventListener("submit",e=>{e.preventDefault();answer(input.value)});})();