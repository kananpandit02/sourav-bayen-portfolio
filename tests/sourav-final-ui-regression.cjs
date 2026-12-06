function runDeveloperTests(js,css){const api=new Function(js.slice(js.indexOf("const records="),js.indexOf("const root="))+";return {developerQuestion,developerProfile,resolveQuestion}")();let total=0,failures=[];function check(n,v){total++;if(!v)failures.push(n)}
for(const q of ["Who developed you?","Who created this website?","Who is your developer?","Who built this chatbot?","Who designed Sourav AI?","Who is Kanan Pandit?","তোমাকে কে তৈরি করেছে?","তোমার ডেভেলপার কে?","আপনাকে কে তৈরি করেছেন","এই ওয়েবসাইট কে তৈরি করেছে","तुम्हें किसने बनाया है?","आपका डेवलपर कौन है?","इस वेबसाइट को किसने बनाया है?"])check(q,api.developerQuestion(q));
for(const q of ["Who is Sourav?","Who supervised his research?","What is his salary?","সৌরভের ফোন নম্বর কী","सौरव की शिक्षा क्या है","Who developed his MSc project?","Who is your developer and what is his salary?"])check("not developer: "+q,!api.developerQuestion(q));
for(const lang of ["en","bn","hi"]){const p=api.developerProfile[lang];check(lang+" fields",!!p.title&&!!p.role&&p.skills.length===6&&!!p.credit);check(lang+" no CV attribution",!p.intro.includes("CV"))}
check("separate developer routing",js.includes("if(developerQuestion(q)){renderDeveloper(lang);scrollBottom();return}"));
check("profile not in academic records",!js.slice(js.indexOf("const records="),js.indexOf("/* Deterministic")).includes("Kanan Pandit"));
check("portfolio link",js.includes("https://kananpanditportfolio.netlify.app/"));check("GitHub link",js.includes("https://github.com/kananpandit02"));
check("duplicate shortcuts removed",!js.includes('class="ask-suggestions"')&&!js.includes("suggestions.append(b)"));
check("welcome cards retained",js.includes('renderTopics(log.querySelector(".ask-start-topics"))'));
check("settings closed by default",js.includes("settingsPanel.hidden=true"));check("explicit standard reset",js.includes("Use Standard Intelligence"));
check("settings responsive",css.includes(".ask-intelligence-panel[hidden]"));check("developer mobile links",css.includes(".ask-dev-links{display:grid"));return {total,passed:total-failures.length,failures}}
const fs=require("node:fs"),path=require("node:path");const read=p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8");const result=runDeveloperTests(read("ask-sourav.js"),read("style.css"));console.log(JSON.stringify(result,null,2));if(result.failures.length)process.exitCode=1;
