const fs=require('fs'),build=require('../web/build.js');
Promise.all(['channels','streams','logos','countries','blocklist'].map(n=>fetch(`https://iptv-org.github.io/api/${n}.json`).then(r=>r.json()))).then(d=>{const o=build(d);if(o.ch.length<1000)throw 'few';fs.writeFileSync('web/data.js','window.DATA='+JSON.stringify(o));console.log('channels',o.ch.length)});
fetch('https://site.api.espn.com/apis/site/v2/sports/soccer/ksa.1/scoreboard?dates=20261227-20270110').then(r=>r.json()).then(j=>console.log('matches',(j.events||[]).length)).catch(e=>console.log('matches error',e.message));
