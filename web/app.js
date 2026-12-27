var $=function(i){return document.getElementById(i)},API='https://iptv-org.github.io/api/';
var CATS={sports:'⚽ رياضة',music:'🎵 أغاني',series:'🎭 مسلسلات',animation:'🐉 أنمي وكرتون',kids:'🧸 أطفال',movies:'🎬 أفلام',news:'📰 أخبار',religious:'🕌 دينية',documentary:'🌍 وثائقي',entertainment:'🎉 ترفيه',general:'📺 عامة',comedy:'😂 كوميديا',cooking:'🍳 طبخ',education:'🎓 تعليم',culture:'🏛 ثقافة',science:'🔬 علوم',travel:'✈ سفر',auto:'🚗 سيارات',business:'💼 اقتصاد',classic:'📼 كلاسيك',family:'👪 عائلة',lifestyle:'🛋 منوعات',outdoor:'🏕 طبيعة',relax:'🌙 استرخاء',shop:'🛒 تسوق',weather:'⛅ طقس',legislative:'⚖ برلمانية'};
var PAY=/\b(beIN|SSC|OSN|Sky Sports|Sky Cinema|HBO|ESPN|TNT Sports|DAZN|Canal\+|Netflix|Alkass)/i;
var all=[],list=[],shown=0,cat='',favOnly=false,cur,si=0,hls,gain,actx,last;
var favs={};try{favs=JSON.parse(localStorage.favs||'{}')}catch(e){}
var AR={'ا':'a','ب':'b','ت':'t','ث':'t','ج':'g','ح':'h','خ':'k','د':'d','ذ':'d','ر':'r','ز':'z','س':'s','ش':'s','ص':'s','ض':'d','ط':'t','ظ':'z','ع':'','غ':'g','ف':'f','ق':'k','ك':'k','ل':'l','م':'m','ن':'n','ه':'h','و':'w','ي':'y'};
function norm(s){return s.toLowerCase().replace(/[\u064B-\u0652ـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')}
function skel(s){return norm(s).replace(/(^| )ال/g,' ').replace(/[\u0621-\u064A]/g,function(c){return AR[c]||''}).replace(/sh/g,'s').replace(/p/g,'b').replace(/v/g,'f').replace(/[cq]/g,'k').replace(/j/g,'g').replace(/[aeiouwyh\W_]/g,'').replace(/(.)\1+/g,'$1')}
function el(t,txt){var e=document.createElement(t);e.textContent=txt||'';return e}
function opts(s,a){s.innerHTML='';a.forEach(function(x){var o=el('option',x[1]);o.value=x[0];s.appendChild(o)})}
function get(n){return fetch(API+n+'.json').then(function(r){if(!r.ok)throw 0;return r.json()})}
Promise.all(['channels','streams','logos','countries','blocklist'].map(get)).then(function(d){
 var st={},lg={},bad={},dn;try{dn=new Intl.DisplayNames(['ar'],{type:'region'})}catch(e){}
 d[4].forEach(function(b){bad[b.channel]=1});
 d[1].forEach(function(s){if(s.channel)(st[s.channel]=st[s.channel]||[]).push(s)});
 d[2].forEach(function(l){if(!lg[l.channel])lg[l.channel]=l.url});
 d[0].forEach(function(c){var s=st[c.id];if(!s||c.is_nsfw||bad[c.id]||PAY.test(c.name)||c.categories.indexOf('xxx')>-1)return;
  s.sort(function(a,b){return(!!a.referrer-!!b.referrer)||(parseInt(b.quality)||0)-(parseInt(a.quality)||0)});
  var names=[c.name].concat(c.alt_names||[]).join(' ');
  all.push({id:c.id,name:c.name,c:c.country,cats:c.categories,logo:lg[c.id],s:s,n:norm(names),k:skel(c.name)})});
 var cs=d[3].map(function(c){var n=c.name;try{n=dn.of(c.code)||n}catch(e){}return[c.code,c.flag+' '+n]});
 opts($('country'),[['','🌐 كل الدول']].concat(cs));
 [['','الكل']].concat(Object.keys(CATS).map(function(k){return[k,CATS[k]]})).forEach(function(x){var b=el('button',x[1]);b.onclick=function(){cat=x[0];[].forEach.call($('cats').children,function(y){y.className=y===b?'on':''});filter()};$('cats').appendChild(b)});
 filter()}).catch(function(){$('msg').textContent='تعذر تحميل القنوات. تأكد من الإنترنت ثم افتح التطبيق من جديد.'});
function filter(){var q=norm($('q').value.trim()),k=skel(q),co=$('country').value;
 list=all.filter(function(c){return(!cat||c.cats.indexOf(cat)>-1)&&(!co||c.c===co)&&(!favOnly||favs[c.id])&&(!q||c.n.indexOf(q)>-1||(k.length>1&&c.k.indexOf(k)>-1))});
 $('grid').innerHTML='';shown=0;$('msg').textContent=list.length?list.length+' قناة':'ما فيه نتائج. جرب اسم ثاني أو غير الدولة.';more()}
function more(){list.slice(shown,shown+=60).forEach(function(c){var b=el('button');b.className='card';var i=el(c.logo?'img':'i',c.logo?'':'📺');if(c.logo){i.loading='lazy';i.src=c.logo}b.appendChild(i);b.appendChild(el('span',c.name));b.onclick=function(){last=b;open_(c)};$('grid').appendChild(b)});$('more').hidden=shown>=list.length}
var v=$('v');
function open_(c){cur=c;$('player').hidden=false;opts($('srv'),c.s.map(function(s,i){return[i,'سيرفر '+(i+1)+' '+(s.quality||'')]}));play(0);$('bar').children[2].focus()}
function stop(){if(hls){hls.destroy();hls=null}v.removeAttribute('src');v.load()}
function play(i){stop();si=i;$('srv').value=i;var u=cur.s[i].url;$('title').textContent=cur.name;opts($('q2'),[[-1,'جودة تلقائية']]);opts($('subs'),[[-1,'بدون ترجمة']]);
 if(window.Hls&&Hls.isSupported()&&!/\.(mp4|mp3)(\?|$)/.test(u)){hls=new Hls({backBufferLength:90});
  hls.on(Hls.Events.MANIFEST_PARSED,function(){opts($('q2'),[[-1,'جودة تلقائية']].concat(hls.levels.map(function(l,n){return[n,(l.height||Math.round(l.bitrate/1000))+(l.height?'p':'k')]})));v.play()});
  hls.on(Hls.Events.SUBTITLE_TRACKS_UPDATED,function(){opts($('subs'),[[-1,'بدون ترجمة']].concat(hls.subtitleTracks.map(function(t,n){return[n,t.name||t.lang]})))});
  hls.on(Hls.Events.ERROR,function(e,d){if(d.fatal)fail()});hls.loadSource(u);hls.attachMedia(v)}else{v.src=u}
 v.playbackRate=+$('speed').value}
function fail(){if(si+1<cur.s.length)play(si+1);else{stop();$('title').textContent=cur.name+' — كل السيرفرات واقفة أو محجوبة. جرب قناة ثانية.'}}
v.onerror=function(){if(!hls&&v.getAttribute('src'))fail()};
opts($('speed'),[1,1.25,1.5,2,.75].map(function(x){return[x,'السرعة '+x+'x']}));
opts($('vol'),[1,1.5,2,3].map(function(x){return[x,'الصوت '+x*100+'%']}));
$('speed').onchange=function(){v.playbackRate=+this.value};
$('vol').onchange=function(){var x=+this.value;if(!actx){if(x===1)return;actx=new AudioContext();gain=actx.createGain();actx.createMediaElementSource(v).connect(gain);gain.connect(actx.destination)}actx.resume();gain.gain.value=x};
$('srv').onchange=function(){play(+this.value)};$('q2').onchange=function(){if(hls)hls.currentLevel=+this.value};
$('subs').onchange=function(){if(hls){hls.subtitleDisplay=true;hls.subtitleTrack=+this.value}};
function seek(d){var r=v.seekable;if(r.length)v.currentTime=Math.max(r.start(0),Math.min(r.end(r.length-1)-1,v.currentTime+d))}
var ACT={close:function(){goBack()},back:function(){seek(-10)},fwd:function(){seek(10)},play:function(){v.paused?v.play():v.pause()},live:function(){seek(1e9)},
star:function(){favs[cur.id]?delete favs[cur.id]:favs[cur.id]=1;try{localStorage.favs=JSON.stringify(favs)}catch(e){}$('title').textContent=cur.name+(favs[cur.id]?' — أضيفت للمفضلة':' — أزيلت من المفضلة')},
full:function(){document.fullscreenElement?document.exitFullscreen():$('player').requestFullscreen()}};
$('bar').onclick=function(e){var a=e.target.getAttribute('data-a');if(a)ACT[a]()};
window.goBack=function(){if($('player').hidden)return false;stop();$('player').hidden=true;if(last)last.focus();return true};
$('q').oninput=filter;$('country').onchange=filter;$('more').onclick=function(){var n=shown;more();$('grid').children[n].focus()};
$('fav').onclick=function(){favOnly=!favOnly;this.className=favOnly?'on':'';filter()};
document.addEventListener('keydown',function(e){var k=e.key,a=document.activeElement;
 if(k==='Escape'){goBack();return}
 if(k==='MediaPlayPause')ACT.play();if(k==='MediaRewind')seek(-10);if(k==='MediaFastForward')seek(10);
 var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(!d||(a.tagName==='INPUT'&&d[0]))return;e.preventDefault();
 var r=a.getBoundingClientRect(),best,score=1e9;
 [].forEach.call(($('player').hidden?document:$('player')).querySelectorAll('button,input,select'),function(x){var b=x.getBoundingClientRect();if(x===a||!b.width)return;
  var dx=b.left+b.width/2-r.left-r.width/2,dy=b.top+b.height/2-r.top-r.height/2,f=dx*d[0]+dy*d[1];if(f<5)return;var s=f+3*Math.abs(dx*d[1]+dy*d[0]);if(s<score){score=s;best=x}});
 if(best){best.focus();best.scrollIntoView({block:'nearest',inline:'nearest'});if(d[1]&&$('player').hidden)best.scrollIntoView({block:'center'})}});
$('q').focus();
