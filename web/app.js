var $=function(i){return document.getElementById(i)},v=$('v');
function load(k,d){try{return JSON.parse(localStorage[k])}catch(e){return d}}
function save(k,x){try{localStorage[k]=JSON.stringify(x);return true}catch(e){return false}}
var P={tv:'M3 6h18v12H3zM8 21h8M8 3l4 3 4-3',home:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',star:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z',plus:'M12 5v14M5 12h14',gear:'M12 9a3 3 0 100 6 3 3 0 000-6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2',
ball:'M12 3a9 9 0 100 18 9 9 0 000-18zM12 8l4 3-1.5 5h-5L8 11zM12 3v5M16 11l5-1M14.5 16l3 3M9.5 16l-3 3M8 11l-5-1',music:'M9 18V5l11-2v13M9 18a3 3 0 11-6 0 3 3 0 016 0zM20 16a3 3 0 11-6 0 3 3 0 016 0z',film:'M3 4h18v16H3zM7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4',kid:'M12 3a9 9 0 100 18 9 9 0 000-18zM9 10v.1M15 10v.1M8 14c2 3 6 3 8 0',spark:'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z',news:'M4 4h13v16H6a2 2 0 01-2-2zM17 9h3v9a2 2 0 01-3 2M8 8h5M8 12h5M8 16h5',moon:'M20 15A9 9 0 019 4a9 9 0 1011 11z',globe:'M12 3a9 9 0 100 18 9 9 0 000-18zM3 12h18M12 3c3 3 3 15 0 18-3-3-3-15 0-18z',
back:'M15 5l-7 7 7 7',play:'M7 4l13 8-13 8z',pause:'M8 5v14M16 5v14',rw:'M4 4v6h6M5 9a8 8 0 11-1 5',ff:'M20 4v6h-6M19 9a8 8 0 101 5',prev:'M6 5v14M19 5l-10 7 10 7z',next:'M18 5v14M5 5l10 7-10 7z',lock:'M6 11h12v10H6zM8 11V7a4 4 0 018 0v4',pip:'M3 5h18v14H3zM12 12h7v5h-7z',fit:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',rot:'M9 3l12 12-6 6L3 9zM17 3a6 6 0 014 4M7 21a6 6 0 01-4-4',sun:'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M19 5l-1 1M6 18l-1 1',vol:'M4 9h4l5-4v14l-5-4H4zM17 8a6 6 0 010 8'};
function ic(n){return'<svg viewBox="0 0 24 24"><path d="'+(P[n]||P.tv)+'"/></svg>'}
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function btn(h,label,f,c){var b=el('button',c);b.innerHTML=h;if(label)b.appendChild(el('span','',label));b.onclick=f;return b}
var CATS=[['','الكل','globe'],['sports','رياضة','ball'],['music','أغاني','music'],['series','مسلسلات','film'],['movies','أفلام','film'],['animation','أنمي','spark'],['kids','أطفال','kid'],['news','أخبار','news'],['religious','دينية','moon'],['documentary','وثائقي','globe'],['entertainment','ترفيه','spark'],['general','عامة','tv'],['comedy','كوميديا','kid'],['cooking','طبخ','tv'],['education','تعليم','news'],['culture','ثقافة','globe']];
var set=Object.assign({per:40,w:150,r:'16/10',hide:3,btn:38,step:10,fit:0,speed:1,sliders:1,hideBad:0},load('set',{})),favs=load('favs',{}),recent=load('recent',[]),mine=load('mine',[]);
function norm(s){return s.toLowerCase().replace(/[\u064B-\u0652ـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي')}
var AR={'ا':'a','ب':'b','ت':'t','ث':'t','ج':'g','ح':'h','خ':'k','د':'d','ذ':'d','ر':'r','ز':'z','س':'s','ش':'s','ص':'s','ض':'d','ط':'t','ظ':'z','غ':'g','ف':'f','ق':'k','ك':'k','ل':'l','م':'m','ن':'n'};
function skel(s){return norm(s).replace(/(^| )ال/g,' ').replace(/[\u0621-\u064A]/g,function(c){return AR[c]||''}).replace(/sh/g,'s').replace(/p/g,'b').replace(/v/g,'f').replace(/[cq]/g,'k').replace(/j/g,'g').replace(/[aeiouwyh\W_]/g,'').replace(/(.)\1+/g,'$1')}
var all=[],countries=[],view='home',cat='',country='',page=0,list=[],cur,si=0,hls,timer,hide,last,actx,gain,fit=0;
function mk(a){return{id:a[0],name:a[1],n:norm(a[1]+' '+a[2]),k:skel(a[1]),c:a[3],cats:a[4],logo:a[5],s:a[6]}}
function init(D){var dn;try{dn=new Intl.DisplayNames(['ar'],{type:'region'})}catch(e){}
 countries=D.co.map(function(c){var n=c[1];try{n=dn.of(c[0])||n}catch(e){}return{code:c[0],name:n,n:norm(n+' '+c[1])}});
 all=D.ch.map(mk)}
function every(){return mine.map(mk).concat(all)}
function sheet(title,items,sel,cb,search){var s=$('sheet'),box=el('div'),ul=el('div'),from=document.activeElement;s.innerHTML='';s.hidden=false;ul.style.display='contents';box.appendChild(el('b','',title));
 function close(){s.hidden=true;from.focus()}
 function draw(q){ul.innerHTML='';items.forEach(function(x){if(!q||norm(x[1]).indexOf(q)>-1||(x[2]||'').indexOf(q)>-1){var o=btn('',x[1],function(){close();cb(x[0])},x[0]===sel?'on':'');if(x[3])o.insertBefore(flag(x[3]),o.firstChild);ul.appendChild(o)}})}
 if(search){var i=el('input');i.placeholder='اكتب اسم الدولة';i.oninput=function(){draw(norm(i.value))};box.appendChild(i)}
 box.appendChild(ul);s.appendChild(box);draw('');s.onclick=function(e){if(e.target===s)close()};(box.querySelector('input,.on')||ul.firstChild||box).focus()}
function card(c){var b=btn('',null,function(){last=b;open_(c)},'card'),l=el('div','logo');l.innerHTML=ic('tv');if(c.logo){var i=el('img');i.onload=function(){l.innerHTML='';l.appendChild(i)};i.src=c.logo}b.appendChild(l);b.appendChild(el('span','',c.name));b.setAttribute('data-id',c.id);if(c.c)b.appendChild(flag(c.c));badge(b,state(c.id));return b}
var NAV=[['home','home','الرئيسية'],['matches','ball','المباريات'],['fav','star','المفضلة'],['mine','plus','قنواتي'],['settings','gear','الإعدادات']];
function go(x){view=x;page=0;render()}
function render(){var V=$('view'),name;$('nav').innerHTML='';NAV.forEach(function(n){if(n[0]==='matches'&&!window.matches_)return;if(n[0]===view)name=n[2];$('nav').appendChild(btn(ic(n[1]),n[2],function(){go(n[0]);document.querySelector('#nav .on').focus()},n[0]===view?'on':''))});
 $('h').textContent=name;V.innerHTML='';$('pager').innerHTML='';var browse=view==='home'||view==='fav'||view==='mine';
 $('q').hidden=$('co').hidden=!browse;$('cats').hidden=view!=='home';document.body.style.setProperty('--w',set.w+'px');document.body.style.setProperty('--r',set.r);
 if(view==='settings')return settings(V);if(view==='matches')return window.matches_(V);
 var co=countries.filter(function(c){return c.code===country})[0];$('co').innerHTML=co?'':ic('globe');if(co)$('co').appendChild(flag(co.code));$('co').appendChild(el('span','',co?co.name:'كل الدول'));
 var q=norm($('q').value.trim()),k=skel(q),qc={};if(q.length>2)countries.forEach(function(c){if(c.n.indexOf(q)>-1)qc[c.code]=1});
 var src=view==='mine'?mine.map(mk):every();
 list=src.filter(function(c){return!(set.hideBad&&state(c.id)===0)&&(view!=='fav'||favs[c.id])&&(view!=='home'||!cat||c.cats.indexOf(cat)>-1)&&(!country||c.c===country)&&(!q||qc[c.c]||c.n.indexOf(q)>-1||(k.length>2&&c.k.indexOf(k)>-1))});
 if(view==='mine'){var add=btn(ic('plus'),'إضافة رابط أو قائمة M3U',addUrl,'row wide');V.appendChild(add)}
 if(view==='home'&&!q&&!cat&&!country&&!page&&recent.length){var r=el('div','row wide');r.appendChild(el('b','','تابع المشاهدة'));src.filter(function(c){return recent.indexOf(c.id)>-1}).slice(0,4).forEach(function(c){r.appendChild(btn(ic('play'),c.name,function(){open_(c)}))});V.appendChild(r)}
 var pages=Math.max(1,Math.ceil(list.length/set.per));page=Math.min(page,pages-1);list.slice(page*set.per,(page+1)*set.per).forEach(function(c){V.appendChild(card(c))});queue=list.slice(page*set.per,(page+1)*set.per).filter(function(c){return state(c.id)<0});pump();
 if(!list.length)V.appendChild(el('p','',view==='mine'?'ما أضفت روابط للآن.':view==='fav'?'المفضلة فاضية. اضغط النجمة داخل المشغل.':'ما فيه نتائج. جرب اسم ثاني.'));
 if(pages>1){var turn=function(d){page=(page+d+pages)%pages;render();scrollTo(0,0);var f=V.querySelector('.card');if(f)f.focus()},p=$('pager');p.appendChild(btn('','السابق',function(){turn(-1)}));p.appendChild(btn('',(page+1)+' / '+pages,function(){var o=[];for(var i=0;i<pages;i++)o.push([i,'صفحة '+(i+1)]);sheet('اختر الصفحة',o,page,function(n){turn(n-page)})}));p.appendChild(btn('','التالي',function(){turn(1)}))}}
function settings(V){[['per','عدد القنوات في الصفحة',[[20,'20'],[40,'40'],[60,'60'],[100,'100']]],['w','حجم البطاقة',[[105,'صغير'],[150,'وسط'],[220,'كبير'],[500,'قائمة بعرض الشاشة']]],['r','شكل الصورة',[['16/10','بالعرض'],['3/4','بالطول'],['1/1','مربع']]],['hide','المشغل: إخفاء الأزرار بعد',[[2,'ثانيتين'],[3,'3 ثواني'],[5,'5 ثواني'],[10,'10 ثواني']]],['btn','المشغل: حجم الأزرار',[[32,'صغير جداً'],[38,'صغير'],[48,'وسط'],[60,'كبير للتلفاز']]],['step','المشغل: مقدار التقديم',[[5,'5 ث'],[10,'10 ث'],[15,'15 ث'],[30,'30 ث']]],['fit','المشغل: أبعاد الصورة',[[0,'الأصلية'],[1,'ملء مع قص'],[2,'تمديد']]],['speed','المشغل: السرعة الافتراضية',[[1,'1x'],[1.25,'1.25x'],[1.5,'1.5x']]],['sliders','المشغل: السحب للصوت والسطوع',[[1,'مفعل'],[0,'متوقف']]],['hideBad','القنوات المعطلة',[[0,'تظهر مع علامة'],[1,'تنخفي']]]].forEach(function(o){var now=o[2].filter(function(x){return x[0]===set[o[0]]})[0]||o[2][0];V.appendChild(btn('',o[1]+': '+now[1],function(){sheet(o[1],o[2],set[o[0]],function(x){set[o[0]]=x;save('set',set);render()})},'row wide'))})}
function addUrl(){var s=$('sheet'),box=el('div'),u=el('input'),n=el('input'),m=el('p','');u.placeholder='الرابط https://';u.dir='ltr';n.placeholder='اسم القناة (للرابط المفرد)';s.innerHTML='';s.hidden=false;
 function done(items){mine=mine.concat(items);if(!save('mine',mine)){mine=mine.slice(0,-items.length);m.textContent='القائمة أكبر من مساحة الحفظ. أضف قائمة أصغر.';return}s.hidden=true;render()}
 function one(name,url,group,logo){var t=(group+' '+name).toLowerCase(),m_=[['sports',/sport|رياض|bein|ssc|كاس|ثمانيه|ثمانية/],['kids',/kid|اطفال|أطفال|طيور/],['animation',/anime|cartoon|انمي|كرتون/],['movies',/movie|cinema|افلام|أفلام/],['series',/series|drama|مسلسل|دراما/],['music',/music|اغاني|أغاني|طرب/],['news',/news|اخبار|أخبار/],['religious',/quran|قران|قرآن|سنة/]].filter(function(r){return r[1].test(t)})[0];return['my:'+url,name,group||'','',[m_?m_[0]:'general'],logo||'',[[url,0]]]}
 box.appendChild(el('b','','إضافة رابط'));[u,n,btn('','إضافة',function(){var url=u.value.trim();if(!/^https?:\/\//.test(url)){m.textContent='اكتب رابط يبدأ بـ http';return}m.textContent='جاري الفحص…';
  var single=function(){done([one(n.value.trim()||'قناتي '+(mine.length+1),url,'')])};
  if(/\.(mp4|ts|mkv)(\?|$)/.test(url))return single();
  fetch(url).then(function(r){return r.text()}).then(function(t){if(t.indexOf('#EXT-X-')>-1||t.indexOf('#EXTINF')<0)return single();var out=[],info;t.split(/\r?\n/).forEach(function(l){if(l.indexOf('#EXTINF')===0)info=l;else if(info&&l&&l[0]!=='#'){var g=/group-title="([^"]*)"/.exec(info),lg=/tvg-logo="([^"]*)"/.exec(info);out.push(one(info.slice(info.lastIndexOf(',')+1),l.trim(),g&&g[1],lg&&lg[1]));info=0}});done(out)}).catch(single)}),
  btn('','حذف كل روابطي',function(){mine=[];save('mine',mine);s.hidden=true;render()}),btn('','إلغاء',function(){s.hidden=true}),m].forEach(function(x){box.appendChild(x)});s.appendChild(box);u.focus()}
var ui=$('ui'),seekEl,title,playBtn,locked=false;
function poke(){ui.classList.remove('off');clearTimeout(hide);hide=setTimeout(function(){if(!$('sheet').hidden)return poke();if(!v.paused)ui.classList.add('off')},set.hide*1000)}
function buildUI(){ui.innerHTML='';ui.className='';locked=false;var top=el('div','top'),mid=el('div','mid'),bot=el('div','bot');
 title=el('b');title.dir='auto';top.appendChild(btn(ic('back'),null,function(){goBack()}));top.appendChild(title);
 top.appendChild(btn(ic('star'),null,function(){favs[cur.id]?delete favs[cur.id]:favs[cur.id]=1;save('favs',favs);this.className=favs[cur.id]?'on':''},favs[cur.id]?'on':''));
 top.appendChild(btn(ic('rot'),null,function(){window.App&&App.rotate()}));
 top.appendChild(btn(ic('pip'),null,function(){window.App?App.pip():v.requestPictureInPicture()}));
 top.appendChild(btn(ic('moon'),null,function(){$('dim').style.opacity=+$('dim').style.opacity?0:.45}));
 top.appendChild(btn(ic('fit'),null,function(){v.style.objectFit=['contain','cover','fill'][++fit%3]}));
 playBtn=btn(ic('pause'),null,function(){v.paused?v.play():v.pause()});
 [btn(ic('prev'),null,function(){zap(-1)}),btn(ic('rw'),''+set.step,function(){seek(-set.step)}),playBtn,btn(ic('ff'),''+set.step,function(){seek(set.step)}),btn(ic('next'),null,function(){zap(1)})].forEach(function(b){mid.appendChild(b)});
 seekEl=el('input');seekEl.id='seek';seekEl.type='range';seekEl.max=1000;seekEl.oninput=function(){var r=v.seekable;if(r.length)v.currentTime=r.start(0)+(r.end(0)-r.start(0))*seekEl.value/1000};bot.appendChild(seekEl);
 var pick=function(t,o,s,f){sheet(t,o,s,f)};
 bot.appendChild(btn(ic('vol'),null,function(){sheet('الصوت',[50,100,150,200,300].map(function(x){return[x,x+'%']}),vol,function(x){setVol(x,true)})}));
 bot.appendChild(btn(ic('lock'),null,function(){locked=!locked;ui.classList.toggle('lock',locked)},'lk'));
 bot.appendChild(btn('','مباشر',function(){seek(1e9)}));
 bot.appendChild(btn('','السرعة',function(){pick('السرعة',[.75,1,1.25,1.5,2].map(function(x){return[x,x+'x']}),v.playbackRate,function(x){v.playbackRate=x})}));
 bot.appendChild(btn('','السيرفر',function(){pick('السيرفر',cur.s.map(function(s,i){return[i,'سيرفر '+(i+1)+(s[1]?' ('+s[1]+'p)':'')]}),si,play)}));
 bot.appendChild(btn('','الجودة',function(){if(hls)pick('الجودة',[[-1,'تلقائي']].concat(hls.levels.map(function(l,i){return[i,l.height?l.height+'p':Math.round(l.bitrate/1000)+'k']})),hls.currentLevel,function(x){hls.currentLevel=x})}));
 bot.appendChild(btn('','الترجمة',function(){if(hls)pick('الترجمة',[[-1,'بدون']].concat(hls.subtitleTracks.map(function(t,i){return[i,t.name||t.lang]})),hls.subtitleTrack,function(x){hls.subtitleDisplay=true;hls.subtitleTrack=x})}));
 [top,mid,bot].forEach(function(x){ui.appendChild(x)})}
function open_(c){cur=c;recent=[c.id].concat(recent.filter(function(x){return x!==c.id})).slice(0,4);save('recent',recent);$('player').hidden=false;document.body.style.overflow='hidden';buildUI();fit=set.fit;v.style.objectFit=['contain','cover','fill'][fit];ui.style.setProperty('--b',set.btn+'px');v.defaultPlaybackRate=v.playbackRate=set.speed;play(0);playBtn.focus();poke()}
function stop(){clearTimeout(timer);if(hls){hls.destroy();hls=null}v.removeAttribute('src');v.load()}
function play(i){stop();si=i;var u=cur.s[i][0];title.textContent=cur.name+(cur.s.length>1?' ('+(i+1)+'/'+cur.s.length+')':'');timer=setTimeout(fail,15000);spin('جاري الاتصال'+(cur.s.length>1?'، سيرفر '+(i+1):''));
 if(window.Hls&&Hls.isSupported()&&!/\.(mp4|mkv|mp3)(\?|$)/.test(u)){hls=new Hls({maxBufferLength:20,backBufferLength:60,startFragPrefetch:true});hls.on(Hls.Events.ERROR,function(e,d){if(d.fatal)fail()});hls.loadSource(u);hls.attachMedia(v)}else v.src=u}
function fail(){if(si+1<cur.s.length)play(si+1);else{stop();mark(cur.id,0);spin('هذي القناة ما تشتغل الآن. البث واقف أو محجوب.',true);ui.classList.remove('off')}}
function zap(d){var l=list.length?list:every(),i=l.map(function(c){return c.id}).indexOf(cur.id);open_(l[(i+d+l.length)%l.length])}
function seek(d){var r=v.seekable;if(r.length)v.currentTime=Math.max(r.start(0),Math.min(r.end(r.length-1)-2,v.currentTime+d))}
v.onwaiting=function(){spin('جاري التحميل')};v.onplaying=function(){spin(null);mark(cur.id,1);clearTimeout(timer);playBtn.innerHTML=ic('pause');poke()};v.onpause=function(){playBtn.innerHTML=ic('play')};v.onerror=function(){if(!hls&&v.getAttribute('src'))fail()};
v.ontimeupdate=function(){var r=v.seekable;if(seekEl&&r.length)seekEl.value=(v.currentTime-r.start(0))/(r.end(0)-r.start(0))*1000||0};
$('player').onclick=function(e){var t=e.target;if((t===ui||t.className==='mid')&&!ui.classList.contains('off')){clearTimeout(hide);ui.classList.add('off')}else poke()};ui.oninput=poke;
window.goBack=function(){if(!$('sheet').hidden){$('sheet').hidden=true;(last&&$('player').hidden?last:playBtn||$('q')).focus();return true}if(!$('player').hidden){stop();$('player').hidden=true;document.body.style.overflow='';setTimeout(pump);if(view==='home')render();else if(last)last.focus();return true}if(view!=='home'){go('home');return true}return false};
$('q').oninput=function(){page=0;render()};$('co').onclick=function(){sheet('الدولة',[['','كل الدول']].concat(countries.map(function(c){return[c.code,c.name,c.n,c.code]})),country,function(x){country=x;page=0;render()},true)};
CATS.forEach(function(x){$('cats').appendChild(btn(ic(x[2]),x[1],function(){cat=x[0];page=0;[].forEach.call($('cats').children,function(y){y.className=''});this.className='on';render()},x[0]?'':'on'))});
document.addEventListener('keydown',function(e){var k=e.key,a=document.activeElement;if(k==='Escape'){goBack();return}
 var playing=!$('player').hidden;if(playing){if(k==='MediaPlayPause')playBtn.click();if(k==='MediaRewind')seek(-set.step);if(k==='MediaFastForward')seek(set.step);var hidden=ui.classList.contains('off');poke();if(hidden&&$('sheet').hidden){e.preventDefault();playBtn.focus();return}}
 var d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];if(!d||((a.tagName==='INPUT')&&d[0]))return;e.preventDefault();
 var r=a.getBoundingClientRect(),best,sc=1e9,root=!$('sheet').hidden?$('sheet'):playing?$('player'):document;
 [].forEach.call(root.querySelectorAll('button,input'),function(x){var b=x.getBoundingClientRect();if(x===a||!b.width)return;var dx=b.left+b.width/2-r.left-r.width/2,dy=b.top+b.height/2-r.top-r.height/2,f=dx*d[0]+dy*d[1];if(f<5)return;var s=f+3*Math.abs(dx*d[1]+dy*d[0]);if(s<sc){sc=s;best=x}});
 if(best){best.focus();best.scrollIntoView({block:'nearest',inline:'nearest'})}});
var FL=window.App&&location.href.indexOf('android_asset')<0?'file:///android_asset/flags/':'flags/';
function flag(c){var i=el('img','flag');i.src=FL+(c==='UK'?'gb':c.toLowerCase())+'.svg';i.onerror=function(){i.remove()};return i}
var health=load('health',{}),queue=[],running=0;
function state(id){var h=health[id];return h&&Date.now()-h[1]<216e5?h[0]:-1}
function badge(b,s){var o=b.querySelector('.st');if(o)o.remove();b.classList.toggle('dead',s===0);if(s<0)return;var m=el('i','st '+(s?'ok':'no'),s?'':'!');m.title=s?'شغالة':'لا تعمل';b.appendChild(m)}
function mark(id,s){if(!s&&!navigator.onLine)return;health[id]=[s,Date.now()];save('health',health);[].forEach.call(document.querySelectorAll('.card'),function(b){if(b.getAttribute('data-id')===id)badge(b,s)})}
function test(u){var c=window.AbortController?new AbortController():null,t;return Promise.race([fetch(u,c?{signal:c.signal}:{}).then(function(r){if(!r.ok)return false;if(!/\.m3u8?(\?|$)/.test(u))return true;return r.text().then(function(x){return x.indexOf('#EXTM3U')>-1})}),new Promise(function(res){t=setTimeout(function(){res(false)},8000)})]).catch(function(){return false}).then(function(ok){clearTimeout(t);if(c)c.abort();return ok})}
function pump(){while(running<4&&queue.length&&$('player').hidden)(function(c){running++;var i=0;(function next(){test(c.s[i][0]).then(function(ok){if(!ok&&++i<Math.min(c.s.length,3))return next();running--;mark(c.id,ok?1:0);pump()})})()})(queue.shift())}
function spin(msg,err){var l=$('load');l.hidden=msg===null;if(l.hidden)return;l.className=err?'err':'';l.innerHTML='<svg viewBox="0 0 64 64"><path d="M10 20h44v32H10zM22 8l10 12L42 8"/><path class="w" d="M23 36a13 13 0 0118 0"/><path class="w" d="M27 42a7 7 0 0110 0"/><path d="M32 47v.1"/></svg>';l.appendChild(el('p','',msg));if(err)l.appendChild(btn('','إعادة المحاولة',function(e){e.stopPropagation();play(0)}))}
var vol=100,bri=100,G=null,hudT;
function hud(i,x,max){var h=$('hud');h.hidden=false;h.innerHTML=ic(i)+'<div><i style="width:'+x/max*100+'%"></i></div><b>'+x+'%</b>';clearTimeout(hudT);hudT=setTimeout(function(){h.hidden=true},900)}
function setVol(x,end){vol=x;v.volume=Math.min(1,x/100);if(!actx&&x>100&&end){actx=new AudioContext();gain=actx.createGain();actx.createMediaElementSource(v).connect(gain);gain.connect(actx.destination)}if(actx){actx.resume();gain.gain.value=Math.max(1,x/100)}}
$('player').addEventListener('touchstart',function(e){var t=e.touches[0];G=!set.sliders||locked||e.target.closest('button,input')?null:{x:t.clientX,y:t.clientY,r:t.clientX>innerWidth/2};if(G)G.v=G.r?vol:bri},{passive:true});
$('player').addEventListener('touchmove',function(e){if(e.target.tagName!=='INPUT')e.preventDefault();if(!G)return;var t=e.touches[0],dy=G.y-t.clientY;if(!G.on&&(Math.abs(dy)<14||Math.abs(dy)<Math.abs(t.clientX-G.x)))return;G.on=true;var max=G.r?300:100,x=Math.round(Math.max(0,Math.min(max,G.v+dy/(innerHeight*.7)*(G.r?200:100))));
 if(G.r){setVol(x);hud('vol',x,300)}else{bri=x;v.style.filter='brightness('+(.3+x*.007)+')';hud('sun',x,100)}},{passive:false});
$('player').addEventListener('touchend',function(){if(G&&G.on&&G.r)setVol(vol,true);G=null});
init(window.DATA||{ch:[],co:[]});render();
if(window.buildData)Promise.all(['channels','streams','logos','countries','blocklist'].map(function(n){return fetch('https://iptv-org.github.io/api/'+n+'.json').then(function(r){return r.json()})})).then(function(d){var D=buildData(d);if(D.ch.length>1000){init(D);if($('player').hidden&&$('sheet').hidden&&!page&&!$('q').value)render()}}).catch(function(){});
