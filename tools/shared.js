/* يدمج قوائم الأدمن داخل البناء حتى تظهر من أول تشغيل */
const fs=require('fs'),BASE='https://raw.githubusercontent.com/KetoGames113/all-channels-tv-updates/main/lists/';
const web=__dirname+'/../web/',src=fs.readFileSync(web+'app.js','utf8');
const cut=(a,b)=>src.slice(src.indexOf(a),src.indexOf(b,src.indexOf(a)));
(async()=>{const r=await fetch(BASE+'index.json');if(r.status===404)return;if(!r.ok)throw new Error(r.status);const x=await r.json();
 const parseList=new Function(cut('function parseList','/* ملفات ويندوز')+';return parseList')();
 const out=[],seen={};
 for(const l of x.lists)for(const e of parseList(await(await fetch(BASE+l.file)).text())){if(seen[e.url])continue;seen[e.url]=1;out.push(['sh:'+e.url,e.name||'قناة '+(out.length+1),e.group||'','',['general'],e.logo||'',[[e.url,0]]])}
 fs.writeFileSync(web+'shared.js','window.BUILTIN='+JSON.stringify({v:x.v,ch:out})+';');console.log('shared',out.length)})();
