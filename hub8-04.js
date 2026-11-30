/* shoof hub8 module 4/12 */
(function(H){
H.x7Ads = function x7Ads(){function chk(){[].forEach.call(document.querySelectorAll('.adz'),function(d){var i=d.querySelector('ins.adsbygoogle');var ok=!!i&&i.getAttribute('data-ad-status')==='filled'&&i.offsetHeight>40;if(d.classList.contains('adf')!==ok)d.classList.toggle('adf',ok)})}
try{new MutationObserver(chk).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['data-ad-status','style']})}catch(e){}setInterval(chk,3000);chk()}
H.x7Hist = function x7Hist(){return H.ls('x7h',[])}
H.x7HistAdd = function x7HistAdd(id,t){var h=H.x7Hist().filter(function(x){return x.id!==id});h.unshift({id:id,t:t});H.ss('x7h',h.slice(0,30))}
H.x7Path = function x7Path(u){try{return new URL(u).pathname}catch(e){return u}}
H.x7NxOff = function x7NxOff(){clearInterval(H.x7nT);var o=H.$('x7n');if(o)o.remove()}
H.x7Next = function x7Next(){if(H.EPC){var i=H.EPL.indexOf(H.EPC);if(i>-1&&i<H.EPL.length-1)return{f:H.EPL[i+1]}}
var k=H.IDK[H.vid],a=k&&H.GRP[k];if(a){var j=a.findIndex(function(x){return x.id===H.vid});for(j=j+1;j>0&&j<a.length;j++)if(!H.DEAD[a[j].id])return{id:a[j].id}}return null}
H.x7Go = function x7Go(nx){H.x7NxOff();if(nx.id){location.hash='w='+encodeURIComponent(nx.id);return}
var f=nx.f;if(f.s!==H.EPC.s)try{H.epRender(f.s)}catch(e){}var i=(H.EPSS[f.s]||[]).indexOf(f);H.play(f,H.$('eps').children[i])}
H.x7Modal = function x7Modal(build){var m=document.createElement('div');m.className='x7m';var d=document.createElement('div');m.appendChild(d);m.onclick=function(e){if(e.target===m)m.remove()};build(d,function(){m.remove()});document.body.appendChild(m)}
H.x7Pl = function x7Pl(){return H.ls('x7pl',[])}
H.x7AddTo = function x7AddTo(){if(!H.vid)return;H.x7Modal(function(d,close){var h=document.createElement('b');h.textContent='📚 '+H.T('أضف إلى قائمة','Add to playlist');d.appendChild(h);
H.x7Pl().forEach(function(L,i){var b=document.createElement('button');b.type='button';b.className='btn g';b.textContent=L.n+' ('+L.a.length+')';b.onclick=function(){var P=H.x7Pl();if(!P[i].a.some(function(x){return x.id===H.vid}))P[i].a.unshift({id:H.vid,t:H.vt});H.ss('x7pl',P);H.toast('✔ '+L.n);close()};d.appendChild(b)});
var inp=document.createElement('input');inp.maxLength=30;inp.placeholder=H.T('اسم قائمة جديدة','New playlist name');var nb=document.createElement('button');nb.type='button';nb.className='btn';nb.textContent='+ '+H.T('إنشاء وإضافة','Create & add');
nb.onclick=function(){var n=inp.value.trim().slice(0,30);if(!n)return;var P=H.x7Pl();P.push({n:n,a:[{id:H.vid,t:H.vt}]});H.ss('x7pl',P);H.toast('✔ '+n);close()};d.appendChild(inp);d.appendChild(nb)})}
H.x7Btns = function x7Btns(){var f=H.$('bfav');if(!f||H.$('x7sl'))return;var bar=f.parentNode,mk=function(id,fn){var b=document.createElement('button');b.type='button';b.id=id;b.className=f.className;b.onclick=fn;bar.appendChild(b);return b};
mk('x7sl',function(){H.x7si=(H.x7si+1)%H.x7SO.length;clearTimeout(H.x7sT);if(H.x7SO[H.x7si]){H.x7sT=setTimeout(function(){try{H.v.pause()}catch(e){}H.toast(H.T('🌙 تصبح على خير','🌙 Good night'));H.x7si=0;H.x7Ui()},H.x7SO[H.x7si]*6e4);H.toast(H.T('😴 سيتوقف الفيديو بعد ','😴 Will pause in ')+H.x7SO[H.x7si]+H.T(' دقيقة',' min'))}H.x7Ui()});
mk('x7nx',function(){H.ss('x7an',H.ls('x7an','on')==='on'?'off':'on');H.x7Ui()});
mk('x7pb',H.x7AddTo)}
H.x7Row = function x7Row(box,title,items,pg){if(!items.length)return;var d=document.createElement('div');d.className='x7row';var h=document.createElement('h3');h.className='h3';h.textContent=title;var s=document.createElement('div');s.className='x7sc';
items.forEach(function(x){var c=H.card(x.id,x.t,'');if(c.nodeType!==1)return;if(x.p!=null)c.insertAdjacentHTML('beforeend','<div class="x7p"><i style="width:'+x.p+'%"></i></div>');s.appendChild(c)});if(!s.children.length)return;d.appendChild(h);d.appendChild(s);box.appendChild(d)}
H.x7Home = function x7Home(){var h=H.$('home');if(!h)return;var box=H.$('x7h');if(!box){box=document.createElement('div');box.id='x7h';h.insertBefore(box,h.firstChild)}box.innerHTML='';
var tl=document.createElement('div');tl.className='x7tools';
var sb=document.createElement('button');sb.type='button';sb.className='btn g';sb.textContent='🎲 '+H.T('فاجئني','Surprise me');sb.onclick=function(){var a=H.safeList().filter(function(s){return !H.DEAD[s[0]]});if(a.length)location.hash='w='+encodeURIComponent(a[Math.floor(Math.random()*a.length)][0])};tl.appendChild(sb);
var st=window.matchMedia&&matchMedia('(display-mode: standalone)').matches;
if(!st){var ib=document.createElement('button');ib.type='button';ib.className='btn g';ib.textContent='📲 '+H.T('ثبّت التطبيق','Install app');ib.onclick=function(){if(H.x7dip){H.x7dip.prompt();H.x7dip=null}else H.toast(H.T('من قائمة المتصفح ⋮ اختر «إضافة إلى الشاشة الرئيسية»','Browser menu ⋮ → “Add to Home screen”'))};tl.appendChild(ib)}
box.appendChild(tl);
var r=H.ls('x7r',{}),rk=Object.keys(r).filter(function(k){return !H.DEAD[k]}).sort(function(a,b){return r[b].ts-r[a].ts}).slice(0,10);
H.x7Row(box,'▶ '+H.T('كمّل المشاهدة','Continue watching'),rk.map(function(k){return{id:k,t:r[k].t,p:Math.round(r[k].p/r[k].d*100)}}));
var hs=H.x7Hist().filter(function(x){return !H.DEAD[x.id]});H.x7Row(box,'🕘 '+H.T('شاهدت مؤخراً','Recently watched'),hs.slice(0,12));
if(hs[0]){var key=H.gk(hs[0].t),w=key.split(' ').filter(function(x){return x.length>2}).slice(0,3);if(w.length){var ph=document.createElement('div');box.appendChild(ph);var use=function(d){ph.innerHTML='';var seenId={};hs.forEach(function(x){seenId[x.id]=1});H.x7Row(ph,'✨ '+H.T('قد يعجبك','You may like'),d.filter(function(x){return !seenId[x.identifier]&&!H.DEAD[x.identifier]}).slice(0,10).map(function(x){return{id:x.identifier,t:H.fl(x.title)}}))};
if(H.X7.sim[key])use(H.X7.sim[key]);else try{H.search({q:'(title:('+w.map(function(z){return'"'+z+'"'}).join(' AND ')+'))',u:1,f:'',l:1,L:'b'},1,function(d){H.X7.sim[key]=d;use(d)},function(){})}catch(e){}}}}
H.x7Sug = function x7Sug(){var d=H.$('qs');if(!d)return;H.ls('x7q',[]).forEach(function(q){var o=document.createElement('option');o.value=q;d.insertBefore(o,d.firstChild)})}
H.x7Ui = function x7Ui(){H.x7Css();H.x7Btns();
var a=H.$('x7sl');if(a)a.textContent='😴 '+(H.x7SO[H.x7si]?H.x7SO[H.x7si]+H.T(' د',' min'):H.T('نوم','Sleep'));
a=H.$('x7nx');if(a)a.textContent='⏭ '+(H.ls('x7an','on')==='on'?H.T('تلقائي','Auto'):H.T('يدوي','Manual'));
a=H.$('x7pb');if(a)a.textContent='📚 '+H.T('قائمة','List');
var nv=H.$('nav');if(nv&&!nv.querySelector('[data-p=pls]')&&nv.children[0]){var b=document.createElement(nv.children[0].tagName);b.className='chip';b.setAttribute('data-p','pls');b.onclick=function(){H.go('pls')};nv.appendChild(b)}
a=nv&&nv.querySelector('[data-p=pls]');if(a)a.textContent='📚 '+H.T('قوائمي','Playlists');
try{H.sugUi();H.x7Sug()}catch(e){}
if(H.vid&&H.vt&&H.$('watch').style.display!=='none'){H.$('wt').textContent=H.arName(H.vt)+'  —  '+H.lab(H.vt);document.title=H.arName(H.vt)+(H.lang==='en'?' — Shoof Cartoon':' — شوف كرتون')}
if(H.$('home')&&H.$('home').style.display==='block')H.x7Home();H.x7All()}
H.navUi = function navUi(p){[].forEach.call(H.$('nav').children,function(b){b.className='chip'+(b.getAttribute('data-p')===p?' on':'')})}
H.lgData = function lgData(ar){var al=ar?H.LGAR:H.LGEN,L=H.SAFE.filter(function(q){var l=H.lgOf(q[0]);return !H.DEAD[q[0]]&&(ar?l!=='e':l!=='a')}).map(function(q){var n=ar?q[1]:(H.ENN[q[0]]||q[1]),k=H.na(n).replace(/^[^a-z0-9\u0621-\u064A]+/,'');k=ar?k.replace(/^ال(?=.)/,''):k.replace(/^the\s+(?=.)/,'');var c=k.charAt(0),x=ar?c:c.toUpperCase();return{id:q[0],n:n,k:k,x:al.indexOf(x)>-1?x:'#',lg:H.lgOf(q[0])}});
L.sort(function(a,b){var i=a.x==='#'?99:al.indexOf(a.x),j=b.x==='#'?99:al.indexOf(b.x);return i!==j?i-j:a.k.localeCompare(b.k,ar?'ar':'en')});return L}
H.lgHtml = function lgHtml(ar){var L=H.lgData(ar),al=ar?H.LGAR:H.LGEN,cn={};L.forEach(function(o){cn[o.x]=(cn[o.x]||0)+1});
var h='<div class="sech"><button class="btn g" id="lgb" type="button">&#8592;</button><h2>'+(ar?H.T('كل المحتوى العربي','All Arabic content'):H.T('كل المحتوى الإنجليزي','All English content'))+' · '+L.length+'</h2></div><div class="lgl" id="lgl"><button class="chip on" data-x="" type="button">'+H.T('الكل','All')+' · '+L.length+'</button>';
al.split('').concat(cn['#']?['#']:[]).forEach(function(c){var n=cn[c]||0;h+='<button class="chip" data-x="'+c+'" type="button"'+(n?'':' disabled="disabled"')+'>'+c+(n?' · '+n:'')+'</button>'});
return h+'</div><div class="grid" id="lgg"></div>'}
H.lgBind = function lgBind(ar){var L=H.lgData(ar),g=H.$('lgg'),cs=[];H.$('lgb').onclick=function(){H.go('home')};
L.forEach(function(o){var c=H.card(o.id,o.n,'',null,o.lg);if(c.setAttribute)c.setAttribute('data-x',o.x);g.appendChild(c)});
[].forEach.call(H.$('lgl').children,function(b){b.onclick=function(){var x=b.getAttribute('data-x');[].forEach.call(H.$('lgl').children,function(y){y.className='chip'+(y===b?' on':'')});[].forEach.call(g.children,function(c){c.style.display=(!x||c.getAttribute('data-x')===x)?'':'none'})}})}
H.lgLoad = function lgLoad(ar){var c=H.ls('lgn',null);return '<div class="sech"><h2>'+(ar?H.T('كل المحتوى العربي','All Arabic content'):H.T('كل المحتوى الإنجليزي','All English content'))+(c?' · '+(ar?c.a:c.e):'')+'</h2></div><div class="msg">'+H.T('جاري التحميل...','Loading...')+'</div>'}
H.lgGate = function lgGate(ar,p){if(H.FSD){H.lgBind(ar);return}H.favReady(function(){if(H.curPage!==p)return;H.$('pg').innerHTML=H.lgHtml(ar);H.lgBind(ar)})}
H.secOpen = function secOpen(ti){H.$('sti').textContent=ti;H.secY=0;var h='s='+H.SK;if(location.hash!=='#'+h)location.hash=h;else setTimeout(H.route,0)}
H.restoreSec = function restoreSec(k){try{if(/^q\./.test(k)){var raw=decodeURIComponent(k.slice(2));if(!raw.trim())return false;H.$('q').value=raw;H.$('sflt').style.display='flex';var vf=H.ls('sl','all')==='all'?'':H.ls('sl','all');H.sfSet(vf);H.doSearch(raw.replace(/[^\w\u0621-\u064A\u00C0-\u024F\u0400-\u04FF\u0900-\u097F\u0E00-\u0E7F\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF\s]/g,' ').replace(/\s+/g,' ').trim(),[raw]);return true}var i=parseInt(k,10),c=H.$('chips').children[i];if(c){c.click();return true}}catch(e){}return false}
H.route = function route(){var m=/^#w=(.+)$/.exec(location.hash),pp=/^#p=(\w+)$/.exec(location.hash),sm=/^#s=(.+)$/.exec(location.hash),sc=!!sm;H.$('sec').style.display='none';
if(m){var wid=decodeURIComponent(m[1]);if(H.HF18[wid]&&!H.ageOk()){H.ageGate(function(){H.route()},function(){location.hash=''});return}if(H.lastView==='s')H.secY=window.scrollY;H.navUi('');window.scrollTo(0,0);H.show(wid);return}
document.body.classList.remove('wtc');setTimeout(function(){H.tpump();H.rpump();H.ccPump()},400);H.v.pause();H.v.removeAttribute('src');H.resetCC();H.voStop();H.$('watch').style.display='none';document.title='شوف كرتون';
if(pp){H.curPage=pp[1];H.$('home').style.display='none';H.$('pg').style.display='block';H.renderPage(H.curPage);H.navUi(H.curPage);window.scrollTo(0,0)}
else if(sc&&H.cur){H.curPage='';H.$('pg').style.display='none';H.$('home').style.display='none';H.$('sec').style.display='block';H.navUi('home');H.lastView='s';window.scrollTo(0,H.secY)}
else{if(sc){if(!H.restoreSec(sm[1]))location.hash='';return}H.curPage='';H.$('pg').style.display='none';H.$('home').style.display='block';H.navUi('home');H.lastView=''}}
H.ptSave = function ptSave(){try{var k=Object.keys(H.PTC);if(k.length>800)k.slice(0,200).forEach(function(x){delete H.PTC[x]});H.ss('ptc1',H.PTC)}catch(e){}}
H.ptBtn = function ptBtn(){var b=H.$('bptr');if(b)b.textContent=H.PTON?H.T('\uD83C\uDF10 ترجمة المحتوى: تعمل','\uD83C\uDF10 Content translate: on'):H.T('\uD83C\uDF10 ترجمة المحتوى: متوقفة','\uD83C\uDF10 Content translate: off')}
H.ptRestore = function ptRestore(){[].forEach.call(document.querySelectorAll(H.PTSEL),function(el){var p=el._pt;if(p&&el.textContent===p.out&&p.out!==p.src){el.textContent=p.src;el._pt={src:p.src,out:p.src,tl:'',w:0}}})}
H.ptScan = function ptScan(){if(!H.PTON)return;var tl=H.trTL();
[].forEach.call(document.querySelectorAll(H.WTC()?'#wt':H.PTSEL),function(el){var p=el._pt,txt=el.textContent,src;
if(p&&txt===p.out){if(p.tl===tl&&!p.w)return;src=p.src}else src=txt;
src=String(src||'').trim();if(!src||src.length>300)return;
if(!H.trNeed(src)){if(el.textContent!==src)el.textContent=src;el._pt={src:src,out:src,tl:tl,w:0};return}
var k=tl+'|'+src;
if(H.PTC[k]){el.textContent=H.PTC[k];el._pt={src:src,out:H.PTC[k],tl:tl,w:0};return}
el._pt={src:src,out:el.textContent,tl:tl,w:1};
if(!H.PTP[k]&&H.PTQ.indexOf(src)<0&&H.PTQ.length<250)H.PTQ.push(src)});
H.ptPump()}
H.ptPump = function ptPump(){while(H.PTON&&H.PTN<2&&H.PTQ.length&&H.PTF<6){var b=[],len=0,tl=H.trTL();
while(H.PTQ.length&&b.length<6&&len<500){var s=H.PTQ.shift(),k=tl+'|'+s;if(H.PTC[k]||H.PTP[k])continue;b.push(s);H.PTP[k]=1;len+=s.length}
if(!b.length)continue;H.PTN++;
(function(b,tl){var done=function(){b.forEach(function(s){delete H.PTP[tl+'|'+s]});H.PTN--;H.ptSave();H.ptScan()};
var one=function(i){if(i>=b.length){done();return}H.trFetch(b[i],function(o){if(tl===H.trTL())H.PTC[tl+'|'+b[i]]=o;H.PTF=0;one(i+1)},function(){H.PTF++;one(i+1)})};
if(b.length===1){one(0);return}
H.trFetch(b.join('\n'),function(o){var L=o.split(/\n+/);if(L.length===b.length&&tl===H.trTL()){b.forEach(function(s,i){H.PTC[tl+'|'+s]=L[i].trim()});H.PTF=0;done()}else one(0)},function(){one(0)})})(b,tl)}}
H.ADSLOT = '5932604985';
H.CFG = {ROWS:30,SEARCH_ROWS:40,VOICE_SECS:4,VOICE_VOL:1,CACHE_HOURS:6,FAIL_MS:15000,LITE_MS:3500,ADS_CLIENT:'ca-pub-5593303308001107',ADS_DELAY:1500,MOVIE_FROM:1990,TILES_SHOW:8,TILE_CONC:2,ROW_ITEMS:12,ROWS_A:['\uD83D\uDC2D توم وجيري','\uD83D\uDE80 سبيستون','\uD83D\uDCDC كرتون عربي قديم','\uD83C\uDF9E أفلام كرتون مدبلجة','\uD83D\uDCFA مسلسلات مدبلجة','\uD83C\uDFF0 ديزني مدبلج','\uD83D\uDD4C قصص الأنبياء','\uD83C\uDF31 براعم'],ROWS_E:['\uD83D\uDC2D توم وجيري','\uD83D\uDC30 لوني تونز','\uD83E\uDDFD سبونج بوب','\uD83C\uDFF0 ديزني','\uD83D\uDC06 الفهد الوردي','\uD83D\uDC36 سكوبي دو','\uD83E\uDD87 باتمان','\uD83C\uDF00 غامبول']};
H.GRP = {}, H.GH = {}, H.IDK = {};
})(window.__SHOOF=window.__SHOOF||{});
