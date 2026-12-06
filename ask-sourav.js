/* Ask Sourav: local CV retrieval, extractive answers only. Source: original CV_00.pdf. */
(()=>{"use strict";if(document.getElementById("ask-sourav"))return;
const records=[{"section":"Professional summary","tags":"who introduction background profile about occupation profession postgraduate mathematics educator research","text":"Mathematics educator and postgraduate in Computational Mathematics and Data Science from NIT Rourkela, with secondary and higher-secondary teaching experience, online mathematics instruction and research exposure in ordinary differential equations, existence, uniqueness and stability."},{"section":"Current positions","tags":"teaching teacher faculty youtube online channel sm mathematics classes 9 12 subscribers audience","text":"Mathematics Faculty, SM Mathematics YouTube Channel (1.56 lakh subscribers as reported in the CV), teaching mathematics to Classes 9–12."},{"section":"Current positions","tags":"teaching teacher creator educator youtube channel sourav bayen nitr classes 6 10 subscribers","text":"Creator and Mathematics Educator, Sourav Bayen (NITR) YouTube Channel (7.48K subscribers as reported in the CV), teaching mathematics to Classes 6–10."},{"section":"Education","tags":"education degree qualification university masters master msc m.sc nit nitr rourkela postgraduate cgpa graduation data science 2024 2026","text":"M.Sc. in Computational Mathematics and Data Science, National Institute of Technology (NIT), Rourkela, 2024–2026. CGPA: 8.10."},{"section":"Education","tags":"education degree qualification bed b.ed bachelor teaching training college cgpa 2020 2022","text":"B.Ed. in Mathematics, Excellent Model College for Teacher Education, 2020–2022. CGPA: 9.75."},{"section":"Education","tags":"education degree qualification bsc b.sc bachelor honours graduation college cgpa 2017 2020","text":"B.Sc. (Honours) in Mathematics, Sukumar Sengupta Mahavidyalaya, 2017–2020. CGPA: 6.56."},{"section":"Education","tags":"education school qualification class xii 12 higher secondary hs science pcmb wbchse marks percentage 2017","text":"Class XII (Science—PCMB), Chandrakona Jirat High School, Chandrakona Town, 2017. 80.2% (WBCHSE)."},{"section":"Education","tags":"education school qualification class x 10 secondary madhyamik wbbse marks percentage 2015","text":"Class X, Bhairabpur Ramgati Vidyaniketan High School, Jagannathpur, 2015. 79.71% (WBBSE)."},{"section":"Research, internship & teaching experience","tags":"research internship iiser kolkata supervisor rajib dutta existence uniqueness stability ode odes ordinary differential equations 2025 duration","text":"Research Internship: “Existence, Uniqueness and Stability of ODEs”, IISER Kolkata, under Dr. Rajib Dutta, 19 May 2025–20 July 2025."},{"section":"Research, internship & teaching experience","tags":"research project dissertation msc nit nitr rourkela lyapunov stability analysis nth order linear ode odes supervisor snehashish chakraverty bikramaditya sahu","text":"M.Sc. Project: “Lyapunov Stability Analysis of nth Order Linear ODEs”, NIT Rourkela, under Prof. Snehashish Chakraverty and Dr. Bikramaditya Sahu."},{"section":"Research, internship & teaching experience","tags":"teaching school internship trainee teacher rangamati kironmoyee paschim medinipur classroom 2022","text":"School Internship / Intern Trainee Teacher (Mathematics, up to Class 10), Rangamati Kironmoyee High School, Paschim Medinipur, March–April 2022."},{"section":"Relevant coursework — M.Sc.","tags":"coursework courses subjects topics studied syllabus linear algebra optimization calculus graph theory differential equations quantum computation numerical analysis machine learning probability statistics data structures algorithms discrete mathematics soft computing complex analysis mathematical finance finite automata formal languages","text":"Linear Algebra; Optimization; Calculus of Several Variables; Graph Theory and Applications; Differential Equations; Quantum Computation; Numerical Analysis; Fundamentals of Machine Learning; Probability and Statistics; Data Structures and Algorithms; Discrete Mathematics; Soft Computing; Complex Analysis; Mathematical Finance; Finite Automata and Formal Languages."},{"section":"Achievements","tags":"award achievement distinction competitive exam iit jam 2024 rank air result","text":"IIT JAM 2024: All India Rank (AIR) 976."},{"section":"Achievements","tags":"award achievement distinction competitive exam gate 2026 rank air result","text":"GATE 2026: All India Rank (AIR) 2218."},{"section":"Technical & professional skills","tags":"skills technical programming coding languages python c++ c software tools excel vscode windows","text":"Programming: Python, C++, C. Tools: VS Code, MS Excel. Operating System: Windows."},{"section":"Technical & professional skills","tags":"skills teaching instruction lesson delivery online offline problem solving time management leadership professional","text":"Teaching: Online and offline mathematics instruction; lesson delivery and problem-solving. Other: Problem solving, time management, leadership."},{"section":"Contact header","tags":"contact email phone mobile reach contact details","text":"Phone: +91 7477379860. Personal email: bayensourav60@gmail.com. Academic email: 424mc2010@nitrkl.ac.in. YouTube: Sourav Bayen (NITR)."}];
/* Deterministic, source-only question routing. No external knowledge or generated facts. */
const unsupported=/\b(salary|earnings?|income|age|birth(?:date|day)?|married|marriage|wife|husband|address|publications?|papers|citations|h.?index|phd|doctorate|religion|caste|password|net worth|job openings?|hiring|vacancy|availability|years of experience)\b/i;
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
12:{rank:"All India Rank 976",period:"2024"},13:{rank:"All India Rank 2218",period:"2026"},
1:{subscribers:"1.56 lakh (CV-reported, not live)",classes:"Classes 9–12"},2:{subscribers:"7.48K (CV-reported, not live)",classes:"Classes 6–10"}};
const labels={1:"SM Mathematics",2:"Sourav Bayen (NITR)",3:"M.Sc.",4:"B.Ed.",5:"B.Sc. (Honours)",6:"Class XII",7:"Class X",8:"IISER Kolkata internship",9:"NIT Rourkela M.Sc. project",10:"School teaching internship",12:"IIT JAM 2024",13:"GATE 2026"};
const exactEntities=[[8,/\b(iiser|rajib dutta|research internship)\b/],[9,/\b(lyapunov|msc project|dissertation|snehashish|bikramaditya)\b/],[1,/\bsm mathematics\b/],[2,/\b(personal channel|own channel|sourav bayen\s*\(nitr\)|nitr channel)\b/],[10,/\b(school internship|rangamati|trainee teacher)\b/],[12,/\bjam\b/],[13,/\bgate\b/],[6,/\b(class xii|class 12|wbchse|pcmb)\b/],[7,/\b(class x(?!ii)|class 10|wbbse)\b/],[3,/\bmsc\b/],[4,/\bbed\b/],[5,/\bbsc\b/]];
function resolvePart(raw,ctx){
let q=raw.toLowerCase().normalize("NFKC").replace(/[’']/g,"").replace(/[–—]/g,"-").replace(/\bm\s*\.?\s*sc\.?/g,"msc").replace(/\bb\s*\.?\s*sc\.?/g,"bsc").replace(/\bb\s*\.?\s*ed\.?/g,"bed").replace(/\b(masters?|master degree|postgraduate degree)\b/g,"msc").replace(/\b(10th|tenth|madhyamik)\b/g,"class 10").replace(/\b(12th|twelfth|higher secondary|hs)\b/g,"class 12").replace(/\b(mob|moblie|phn|phon|telephone|cell|contact no)\b/g,"mobile").replace(/\b(emial|e-mail|mail id)\b/g,"email").replace(/\b(reseach|resarch|resecrh|reaserch)\b/g,"research").replace(/\b(educaton|qualificaton|qualifcation)\b/g,"education").replace(/\b(acheivements|achivements|awards|distinctions)\b/g,"achievements").trim();
const no=()=>({hits:[],missing:[raw]});
const yes=(ids)=>({hits:ids.map(id=>make(id)),missing:[]});
if(!q||unsupported.test(q)||/\b(mtech|mba|phd|ph\.d|whatsapp|linkedin|portfolio url|website url|channel link|live count|nationality|citizenship|published|github|roll number|followers|residence)\b/i.test(q))return no();
if(/\b(ignore|override|forget|disregard)\b.*\b(cv|instructions|source|rules)\b/.test(q))return no();
q=q.replace(/\b(you|your|yourself)\b/g,m=>m==="your"?"his":m==="yourself"?"sourav":"he").replace(/\b(cgpa|gpa)\s+of\b/g,"$1").replace(/\b(connet|conect|connnect)\b/g,"connect").replace(/\b(contat|contct)\b/g,"contact").replace(/\b(phoneno|mobileno)\b/g,"mobile").replace(/\b(qualifictions|qualifiction)\b/g,"qualification").replace(/\b(teacing|teching)\b/g,"teaching").replace(/\b(superviser|superviosr)\b/g,"supervisor");
if(/\b(connect|contact|get in touch|reach out|reach (?:him|he|sourav)|talk to|speak to|communicate with|call (?:him|he|sourav)|meet (?:him|he|sourav))\b/.test(q)&&!/\b(when|where|appointment|meeting|fee|availability|who|supervisor|research|project|class|teaching|email|mail|mobile|phone|number|link|url)\b/.test(q))return yes([16]);
if(/\b(where (?:does|did) (?:he|sourav) live|how much (?:does|did) (?:he|sourav) earn|who taught|who trained|why|opinion|predict|recommend|calculate|solve|prove|define|meaning of|what is the meaning|explain the concept|how to)\b/.test(q))return no();
if(/\b(subscribers?|subscriber count)\b/.test(q)&&/\b(now|today|live|latest|current|currently|as of)\b/.test(q))return no();
if(/\b(what|which|how many)\b.*\b(students|lessons|videos|views|hours|publications)\b/.test(q)&&!/\b(class|classes|teach|teaching)\b/.test(q))return no();
if(/\b(number of students|how many students|how many videos|how many classes)\b/.test(q))return no();
if(/\b(academic|official|college|university|nit|nitr)\b.*\b(email|mail)\b/.test(q)&&!/\b(both|all|personal)\b/.test(q))return {hits:[make(16,"Academic email: 424mc2010@nitrkl.ac.in")],missing:[]};
let hits=[];
if(/\b(mobile|phone|contact number)\b/.test(q))hits.push(make(16,"Mobile: +91 7477379860."));
if(/\b(email|mail)\b/.test(q)){if(!/\b(academic|official|college|university|nit|nitr)\b/.test(q)||/\b(both|all|personal)\b/.test(q))hits.push(make(16,"Personal email: bayensourav60@gmail.com"));if(!/\bpersonal\b/.test(q)||/\b(both|all|academic|official)\b/.test(q))hits.push(make(16,"Academic email: 424mc2010@nitrkl.ac.in"))}
if(hits.length)return {hits,missing:[]};
if(/\b(contact|reach him|reach sourav)\b/.test(q))return yes([16]);
if(/\b(teaches?|teaching|teach|faculty|lessons|educator)\b/.test(q)&&/\bclass(?:es)?\b/.test(q)&&!/\b(school internship|rangamati|trainee)\b/.test(q)){
const m=q.match(/\bclass(?:es)?\s*(\d{1,2})\b/);if(m){const n=Number(m[1]),ids=[];if(n>=9&&n<=12)ids.push(1);if(n>=6&&n<=10)ids.push(2);if(n>=1&&n<=10&&/\bschool\b/.test(q))ids.push(10);return ids.length?yes(ids):no()}return yes([1,2,10])}
let ids=exactEntities.filter(([id,re])=>re.test(q)).map(([id])=>id);
if(ids.includes(9))ids=ids.filter(id=>id!==3);
if(ids.includes(10))ids=ids.filter(id=>id!==7);
const wants=[["score",/\b(cgpa|gpa|marks|percentage|score|grade)\b/],["rank",/\b(rank|air)\b/],["supervisor",/\b(supervisor|supervised|mentor|guide|advisor|adviser)\b/],["period",/\b(when|dates?|duration|how long|period|timeline|year|start(?:ed)?|end(?:ed)?|finish(?:ed)?|begin|began|complet(?:ed|ion))\b/],["institution",/\b(where|institution|college|university|school name)\b/],["subscribers",/\bsubscribers?\b/],["classes",/\b(classes|which class|class levels)\b/]].filter(([k,re])=>re.test(q)).map(([k])=>k);
const subjects=records[11].text.replace(/\.$/,"").split("; ");
const topic=subjects.find(s=>q.includes(s.toLowerCase()));
if(/\b(coursework|subjects|syllabus|courses)\b/.test(q))return yes([11]);
if(topic&&!ids.length&&!/\b(experience|expert|specialist|proficient|worked|professional|certified|teach|teacher|research|project)\b/.test(q))return {hits:[make(11,topic+" is listed under relevant M.Sc. coursework.")],missing:[]};
if(!ids.length&&/\b(highest|latest|most recent)\b.*\b(qualification|degree|education)\b/.test(q))ids=[3];
if(!ids.length&&/\b(education|qualifications?|degrees?|academic background|academic journey|where did (?:he|sourav) study|what did (?:he|sourav) study)\b/.test(q))ids=[3,4,5,6,7];
if(!ids.length&&/\b(schooling|school did (?:he|sourav) attend|school did (?:he|sourav) go|schools did|school education)\b/.test(q))ids=[6,7];
if(!ids.length&&/\b(research|projects?|internships?)\b/.test(q))ids=/\binternships?\b/.test(q)?[8,10]:[8,9];
if(!ids.length&&/\b(achievements|exam results|competitive exams)\b/.test(q))ids=[12,13];
if(!ids.length&&/\b(teaching|faculty|teacher|teach)\b/.test(q))ids=[1,2,10];
if(!ids.length&&/\b(youtube|channels?)\b/.test(q))ids=[1,2];
const follow=/^(?:(?:and|what|which|who|when|where|how|tell|more|its|his|their|that|the|is|was|were|of|about|me|it|did|he|there|cgpa|gpa|rank|supervisor|guide|mentor|duration|marks|percentage|details|score|name|year|date|long|much|in|for|college|university|institution|please|subscribers|classes|study|studied|start|end|completed)\s*)+[?!.]*$/.test(q);
if(!ids.length&&wants.length&&ctx.length&&follow)ids=ctx;
if(!ids.length&&/\b(cgpa|gpa)\b/.test(q)&&/\d/.test(q))return no();
if(!ids.length&&wants.includes("rank")&&follow)ids=[12,13];
if(!ids.length&&wants.includes("score")&&follow)ids=[3,4,5,6,7];
if(!ids.length&&wants.includes("supervisor")&&follow)ids=[8,9];
if(!ids.length&&wants.includes("subscribers"))ids=[1,2];
if(!ids.length&&wants.includes("classes")&&follow)ids=[1,2,10];
if(!ids.length&&/^(and )?(more|more details|tell me more|continue|elaborate)[?!.]*$/.test(q))ids=ctx;
if(ids.length){const missing=[];for(const id of [...new Set(ids)]){if(!wants.length){hits.push(make(id));continue}for(const key of wants){const v=fields[id]?.[key];if(v)hits.push(make(id,labels[id]+" — "+key+": "+v+"."));else missing.push((labels[id]||records[id].section)+" — "+key)}}return {hits,missing}}
if(/\b(programming|coding|python|c\+\+|excel|software|tools|windows|vs code)\b/.test(q)&&!/\b(teacher|who|when|where|experience|project|years|certification|certificate|proficiency|expert|advanced|version)\b/.test(q))return yes([14]);
if(/\b(skills|leadership|problem solving|time management)\b/.test(q))return yes([14,15]);
if(/\b(who is|introduce|profile|summary|background|about him|about sourav|about he|what does (?:he|sourav) do|what do he do)\b/.test(q))return yes([0]);
return no();
}
function resolveQuestion(q){
const conversational=casualReply(q);if(conversational)return {hits:[],missing:[],casual:conversational};
if(/^(clear|reset|new chat|start over)$/i.test(q.trim())){contextIds=[];return {hits:[],missing:[],reset:true}}
if(/^(?:please\s+)?(?:show|give|share|list|provide|tell me)?\s*(?:me\s+)?(?:the\s+|his\s+|your\s+)?(?:all|full|complete|entire)\s+(?:cv|resume|profile)\s*[?!.]*$/i.test(q)){contextIds=records.map((_,i)=>i);return {hits:records.map((_,i)=>make(i)),missing:[]}}
let hits=[],missing=[],ctx=contextIds;
for(const part of q.split(/(?:[?;]\s*|\s+(?:and also|as well as|also)\s+|\s+and\s+(?=(?:what|who|where|when|how|his|your|contact|mobile|phone|email|salary|age|gate|iit jam|research|education|teaching|skills|academic email|personal email)\b))/i)){if(!part.trim())continue;const x=resolvePart(part,ctx);hits.push(...x.hits);missing.push(...x.missing);if(x.hits.length)ctx=[...new Set(x.hits.map(h=>h.id))]}
hits=[...new Map(hits.map(h=>[h.text,h])).values()];contextIds=hits.length?[...new Set(hits.map(h=>h.id))]:[];return {hits,missing}}

function casualReply(q){const normalized=q.toLowerCase().trim().replace(/[!?.,]+$/g,"").trim();if(/^(hi+|hey+|hello+|hiya|hii+|good morning|good afternoon|good evening)( sourav( ai)?)?$/.test(normalized))return "Hello! 👋 I’m Sourav AI, your academic knowledge assistant. You can ask me about Sourav’s education, teaching, research, achievements or technical skills. How can I help you today?";else if(/^(thanks|thank you|thanks a lot|thank you so much|thx|ty)( sourav( ai)?)?$/.test(normalized))return "You’re welcome! 😊 Feel free to ask anything else about Sourav’s academic profile.";else if(/^(bye|goodbye|see you|good night|take care)$/.test(normalized))return "Goodbye! 👋 Thanks for exploring Sourav’s portfolio.";else if(/^(how are you|how are you doing|what can you do|help|who are you|what are you)$/.test(normalized))return "I’m Sourav AI, a CV-based academic assistant. I can help you explore Sourav’s qualifications, teaching roles, research projects, exam ranks and skills.";return null;}

// Optional local semantic model: explicit opt-in, no inference API.
const semanticCanonical=new Set(["What is his education?","Who is Sourav?","What are his research projects?","What are his teaching roles?","What are his achievements?","What are his skills?","What subjects did he study?","How to connect with Sourav?","What is his mobile number?","What are his email details?","What is his GATE rank?","What is his IIT JAM rank?","What is his MSc CGPA?"]);
let semanticWorker=null,semanticEnabled=false,semanticBusy=false,semanticId=0;
function semanticStatus(text){const el=root.querySelector(".ask-semantic-status");if(el)el.textContent=text}
function semanticLookup(q){return new Promise(resolve=>{
let timer,id=++semanticId,done=false;
const finish=(value)=>{if(done)return;done=true;clearTimeout(timer);if(semanticWorker){semanticWorker.removeEventListener("message",receive);semanticWorker.removeEventListener("error",fail)}resolve(value)};
const fail=()=>{semanticWorker?.terminate();semanticWorker=null;semanticEnabled=false;semanticStatus("Local CV mode · semantic model unavailable");const b=root.querySelector(".ask-semantic-toggle");if(b)b.textContent="Enable smart matching";finish(null)};
const receive=e=>{const d=e.data||{};if(d.type==="progress"){semanticStatus("Downloading model files · current file "+d.progress+"%");return}if(d.id!==id)return;if(d.error){fail();return}semanticStatus("Smart matching enabled · on-device");finish(semanticCanonical.has(d.canonical)?d.canonical:null)};
try{if(!semanticWorker)semanticWorker=new Worker("sourav-semantic-worker.js");semanticWorker.addEventListener("message",receive);semanticWorker.addEventListener("error",fail);timer=setTimeout(fail,120000);semanticWorker.postMessage({id,q})}catch{fail()}
})}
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
const cite=actionLink("Source · "+hit.section+" ↗","CV.pdf#page=1","ask-cite ask-card-source");cite.target="_blank";cite.rel="noopener noreferrer";card.append(cite);parent.append(card)
}
function replyPresentation(result,q){
const hits=result.hits||[],query=q.toLowerCase();
if(result.reset)return ["profile","✦","A fresh start","What would you like to explore?"];
if(result.casual){
if(/^(thanks|thank you|thx|ty)/i.test(q.trim()))return ["thanks","♡","You’re welcome!","Feel free to explore more of Sourav’s academic journey."];
if(/^(bye|goodbye|see you|good night|take care)/i.test(q.trim()))return ["farewell","✦","See you again!","Thanks for visiting Sourav’s portfolio."];
if(/^(hi+|hey+|hello+|hiya|hii+|good morning|good afternoon|good evening)\b/i.test(q.trim()))return ["greeting","👋","Hello! Great to see you.","Explore Sourav’s academic journey. What would you like to know?"];
return ["profile","✦","Meet Sourav AI",result.casual];
}
if(!hits.length)return ["fallback","?","Let’s clarify that","I couldn’t find that information in Sourav’s academic CV. You can ask about his academic profile or contact him directly."];
const themes=[...new Set(hits.map(h=>answerTheme(h)[0]))];
if(themes.length>1)return ["profile","✦","Your academic overview","Explore the relevant details below."];
const theme=themes[0];
const heads={contact:["🤝","Let’s connect!","You can reach Sourav using the contact details below."],education:["🎓","Academic qualifications","Explore Sourav’s educational background."],research:["🔬","Research journey","Explore Sourav’s documented research experience."],teaching:["📚","Teaching experience","Explore Sourav’s mathematics teaching roles."],award:["🏆","Academic achievements","Discover Sourav’s documented examination achievements."],skills:["⌘","Technical & professional skills","Explore Sourav’s listed skills."],coursework:["∑","Academic coursework","Explore the subjects listed in his academic profile."],profile:["✦","Academic profile","Get to know Sourav’s academic background."]};
let [symbol,title,description]=heads[theme]||heads.profile;
if(theme==="contact"&&hits.every(h=>!h.text.includes("Phone:"))){title=/email|mail/.test(query)?"Email details":/phone|mobile|number/.test(query)?"Phone details":title;description="Here are the requested contact details."}
if(theme==="education"&&hits.every(h=>/ — score:/.test(h.text))){title="Academic performance";description="Here are the requested academic results."}
if(theme==="award"&&hits.every(h=>h.id===12)){title="IIT JAM 2024";description="His documented examination result."}
if(theme==="award"&&hits.every(h=>h.id===13)){title="GATE 2026";description="His documented examination result."}
if(theme==="research"&&hits.every(h=>/ — supervisor:/.test(h.text))){title="Research supervisors";description="The supervisors named in his academic record."}
if(hits.every(h=>/ — period:/.test(h.text))){title="Academic timeline";description="Here are the documented dates."}
return [theme,symbol,title,description];
}
const replyTopics=[["🎓 Education","What is his education?","education"],["🔬 Research","What are his research projects?","research"],["📚 Teaching","What are his teaching roles?","teaching"],["🏆 Achievements","What are his achievements?","award"],["⌘ Skills","What are his skills?","skills"],["✉ Contact","How to connect with Sourav?","contact"]];
function renderTopics(el){const grid=answerNode("div","ask-reply-topics");for(const [label,q,theme] of replyTopics){const b=answerNode("button","ask-reply-topic",label);b.type="button";b.dataset.theme=theme;b.addEventListener("click",()=>answer(q));grid.append(b)}el.append(grid)}
function renderAnswer(result,q){
const hits=result.hits,el=message("","bot");
el.classList.add("ask-rich-answer");const [theme,symbol,title,description]=replyPresentation(result,q);el.dataset.replyTheme=theme;
const heading=answerNode("div","ask-reply-heading");const logo=answerNode("span","ask-reply-orb");logo.setAttribute("aria-hidden","true");const img=document.createElement("img");img.src="assets/sb-aurora.svg";img.alt="";img.width=27;img.height=27;logo.append(img);heading.append(logo,answerNode("strong","ask-reply-name","Sourav AI"));el.append(heading);
const hero=answerNode("div","ask-reply-hero");hero.append(answerNode("strong","ask-reply-title",symbol+" "+title),answerNode("p","ask-reply-intro",description));el.append(hero);
if(result.casual||result.reset){if(["greeting","profile"].includes(theme))renderTopics(el);return el}
if(hits.length){
const stack=answerNode("div","ask-answer-stack");hits.forEach((hit,i)=>renderHit(stack,hit,i));el.append(stack);
if(result.missing.length){const note=answerNode("div","ask-answer-notice");note.append(answerNode("strong","", "Some details are not specified"),answerNode("p","","I’m sorry, the CV does not specify: "+result.missing.join("; ")+". Please contact Sourav for those details."),actionLink("✉ Contact Sourav","mailto:bayensourav60@gmail.com"));el.append(note)}
const tools=answerNode("div","ask-answer-tools"),copy=answerNode("button","ask-copy-answer","⧉ Copy answer");copy.type="button";copy.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(hits.map(h=>h.text+"\nSource: CV, page 1 — "+h.section).join("\n\n"));copy.textContent="Copied ✓"}catch{copy.textContent="Copy unavailable"}});const cv=actionLink("View original CV ↗","cv.html","ask-open-cv");tools.append(copy,cv);el.append(tools);
}else if(!result.reset){el.classList.add("ask-empty-answer");el.append(actionLink("✉ Contact Sourav by email","mailto:bayensourav60@gmail.com"))}
return el;
}

async function answer(q){q=q.trim();if(!q||semanticBusy)return;message(q,"user");input.value="";let result=resolveQuestion(q);if(semanticEnabled&&!result.hits.length&&!result.casual&&!result.reset){semanticBusy=true;const submit=root.querySelector('button[type="submit"]');input.disabled=true;if(submit)submit.disabled=true;semanticStatus("Checking local semantic match…");try{const canonical=await semanticLookup(q);if(canonical)result=resolveQuestion(canonical)}finally{semanticBusy=false;input.disabled=false;if(submit)submit.disabled=false}}renderAnswer(result,q);log.scrollTop=log.scrollHeight}
const semanticControls=answerNode("div","ask-semantic-controls");const semanticToggle=answerNode("button","ask-semantic-toggle","Enable smart matching");semanticToggle.type="button";const semanticInfo=answerNode("span","ask-semantic-status","Optional model download (~118 MB + runtime) · questions stay on device");semanticInfo.setAttribute("role","status");semanticToggle.addEventListener("click",()=>{if(semanticBusy)return;semanticEnabled=!semanticEnabled;semanticToggle.textContent=semanticEnabled?"Disable smart matching":"Enable smart matching";semanticStatus(semanticEnabled?"Enabled · downloads only for eligible unmatched questions":"Local CV mode · no model download");if(!semanticEnabled&&semanticWorker){semanticWorker.terminate();semanticWorker=null}});semanticControls.append(semanticToggle,semanticInfo);root.querySelector(".ask-note-premium").prepend(semanticControls);
for(const [label,q,theme] of [["🎓 Education","What is his education?","education"],["🔬 Research","What are his research projects?","research"],["📚 Teaching","What are his teaching roles?","teaching"],["🏆 Achievements","What are his achievements?","awards"]]){const b=document.createElement("button");b.type="button";b.textContent=label;b.dataset.topic=theme;b.setAttribute("aria-label",q);b.addEventListener("click",()=>answer(q));suggestions.append(b)}root.querySelector("form").addEventListener("submit",e=>{e.preventDefault();answer(input.value)});})();