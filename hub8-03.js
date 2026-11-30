/* shoof hub8 module 3/12 */
(function(H){
H.tpump = function tpump(){while(!H.WTC()&&H.tbusy<H.CFG.TILE_CONC&&H.tq.length){var b=H.tq.shift(),i=b._i,t=H.TABS[i].T;if(!t||H.TRY[i]||b.querySelector('img'))continue;H.TRY[i]=1;H.tbusy++;(function(b,i,t){H.search(Object.assign({},t,{nc:1,rw:6}),1,function(d){H.tbusy--;var x=d&&d[0];if(x){var m=H.ls('timg',{});m[H.TABS[i][0]]=x.identifier;H.ss('timg',m);b.insertAdjacentHTML('afterbegin',H.imgTag(x.identifier));b.className=b.className.replace(' ni','')}H.tpump()},function(){H.tbusy--;H.tpump()})})(b,i,t)}}
H.tile = function tile(n,ti){var i=H.tabIdx(n),nm=H.cl(H.TABS[i][H.lang==='en'?1:0]),b=document.createElement('button'),im=H.CIMG[n]||H.SIMG[n]||ti[n];b.type='button';b.className='cat';if(H.CCOL[n])b.style.setProperty('--ct',H.CCOL[n]);
b.innerHTML=(im?H.imgTag(im):'')+'<span>'+H.esc(nm)+'</span><small class="tc"></small>';
if(!im){b.className+=' ni';b._i=i;if(H.TIO)H.TIO.observe(b)}
b.onclick=function(){H.openTab(i)};b._ix=i;if(H.CIO)H.CIO.observe(b);return b}
H.catsUi = function catsUi(){var c=H.$('cats'),NS=H.CFG.TILES_SHOW,ti=H.ls('timg',{});c.innerHTML='';
H.CG.forEach(function(g,gi){var its=g[2].filter(function(n){return H.tabIdx(n)>-1});if(!its.length)return;
var h=document.createElement('h3');h.className='cg';h.textContent=H.lang==='en'?g[1]:g[0];c.appendChild(h);
its.forEach(function(n,k){var b=H.tile(n,ti);b.setAttribute('data-g',gi);if(k>=NS&&!H.CGX[gi])b.style.display='none';c.appendChild(b)});
if(its.length>NS){var m=document.createElement('button');m.type='button';m.className='cat cm';
var up=function(){var o=!!H.CGX[gi];m.innerHTML='<i>'+(o?'−':'＋')+'</i><span>'+(o?H.T('أقل','Less'):H.T('المزيد','More')+' ('+(its.length-NS)+')')+'</span>'};up();
m.onclick=function(){H.CGX[gi]=!H.CGX[gi];[].forEach.call(c.querySelectorAll('[data-g="'+gi+'"]'),function(t,k){t.style.display=(H.CGX[gi]||k<NS)?'':'none'});up()};c.appendChild(m)}})}
H.rpump = function rpump(){while(!H.WTC()&&H.rbusy<2&&H.rq.length){var d=H.rq.shift(),i=d._i;H.rbusy++;(function(d,i){H.search(Object.assign({},H.TABS[i].T,{nc:1,rw:H.CFG.ROW_ITEMS}),1,function(r){H.rbusy--;var st=d.lastChild;(r||[]).slice(0,H.CFG.ROW_ITEMS).forEach(function(x){st.appendChild(H.card(x.identifier,H.fl(x.title)||x.identifier,x.downloads?H.fmt(x.downloads):'',H.sd(x),H.xlg(x)))});if(!st.children.length)d.remove();H.rpump()},function(){H.rbusy--;d.remove();H.rpump()})})(d,i)}}
H.rowsUi = function rowsUi(){var w=H.$('hrows');if(!w)return;w.innerHTML='';H.rq=[];(H.CALL()?H.CFG.ROWS_A.concat(H.CFG.ROWS_E):H.clang==='a'?H.CFG.ROWS_A:H.CFG.ROWS_E).forEach(function(n){var i=H.tabIdx(n);if(i<0||!H.TABS[i].T)return;var d=document.createElement('div'),h=document.createElement('h2'),s=document.createElement('div');d.className='hp';s.className='strip';h.textContent=H.TABS[i][H.lang==='en'?1:0];h.style.cursor='pointer';h.onclick=function(){H.openTab(i)};d.appendChild(h);d.appendChild(s);d._i=i;w.appendChild(d);if(H.RIO)H.RIO.observe(d)})}
H.stripUi = function stripUi(){var s=H.$('hstrip');s.innerHTML='';H.safeList().forEach(function(x){s.appendChild(H.card(x[0],H.sname(x),''))});H.$('hsh').textContent=H.T('⭐ مختارات Honda — ابدأ من هنا','⭐ Honda Picks — start here')}
H.sugUi = function sugUi(){var d=H.$('qs');d.innerHTML='';H.DICT.forEach(function(p){var o=document.createElement('option');o.value=H.lang==='en'?p[1]:p[0];d.appendChild(o)})}
H.azUi = function azUi(){var a=H.AZ[H.azi],e=H.lang==='en';H.$('az').innerHTML='<small>'+(e?a[1]:a[0])+(a[4]?' · '+(e?a[5]:a[4]):'')+'</small><div class="azt">'+(e?H.esc(a[3]):a[2])+'</div>'}
H.extraUi = function extraUi(){H.azUi();H.folUi();try{H.hcnUi()}catch(e){}H.stripUi();H.catsUi();H.rowsUi();H.sugUi();H.evtUi();H.bannerUi();H.slUi()}
H.bub = function bub(){if(document.hidden||document.body.classList.contains('wtc')&&!H.voBusy)return;var b=document.createElement('span'),t=H.BUB[H.bi++%H.BUB.length];b.className='bub';b.textContent=t[H.lang==='en'?1:0];b.style.left=(8+Math.random()*(Math.max(20,innerWidth-230)))+'px';
b.onclick=function(){b.className='bub pop';H.addPts(1,b.getBoundingClientRect().left,b.getBoundingClientRect().top);setTimeout(function(){b.remove()},320)};document.body.appendChild(b);setTimeout(function(){if(b.parentNode)b.remove()},7500)}
H.adsUi = function adsUi(){if(!H.ADSLOT)return;var fill=function(d){if(d.firstChild||!d.offsetWidth)return;d.innerHTML='<ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="'+H.CFG.ADS_CLIENT+'" data-ad-slot="'+H.ADSLOT+'"></ins>';try{(window.adsbygoogle=window.adsbygoogle||[]).push({})}catch(e){}};var all=[].slice.call(document.querySelectorAll('.adz'));if(!window.IntersectionObserver){setTimeout(function(){all.forEach(fill)},H.CFG.ADS_DELAY);return}var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting&&x.target.offsetWidth){io.unobserve(x.target);fill(x.target)}})},{rootMargin:'300px 0px'});all.forEach(function(d){io.observe(d)})}
H.kk = function kk(s){return String(s).replace(/[^A-Za-z0-9_-]/g,function(c){return'~'+c.charCodeAt(0).toString(16)+'~'})}
H.lget = function lget(p){var o=H.ls('lcdb',{}),a=p.split('/');for(var i=0;i<a.length;i++){if(o===null||typeof o!=='object')return null;o=o[a[i]]}return o===undefined?null:o}
H.lset = function lset(p,val){var r=H.ls('lcdb',{}),o=r,a=p.split('/');for(var i=0;i<a.length-1;i++){if(typeof o[a[i]]!=='object'||o[a[i]]===null)o[a[i]]={};o=o[a[i]]}
if(val===null)delete o[a[a.length-1]];else o[a[a.length-1]]=val;if(JSON.stringify(r).length>300000)r={};H.ss('lcdb',r)}
H.dGet = function dGet(p){return Promise.resolve(H.lget(p))}
H.dSet = function dSet(p,val){H.lset(p,val);return Promise.resolve()}
H.shareLink = function shareLink(t,u){if(navigator.share){navigator.share({title:t,text:t+' — شوف كرتون',url:u}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(u).then(function(){H.toast(H.T('تم نسخ الرابط ✔','Link copied ✔'))})}else{prompt('',u)}}
H.evOcc = function evOcc(e,now){var d=new Date(now-3*36e5),t=Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate(),e.h,0,0);t+=((e.dow-new Date(t).getUTCDay()+7)%7)*864e5;if(t<now-3*36e5)t+=7*864e5;return t}
H.evAll = function evAll(){var now=Date.now(),a=H.EVS.map(function(e){var t=H.evOcc(e,now);return{k:e.id+'-'+new Date(t).toISOString().slice(0,10),t:t,i:e.i,n:H.T(e.t[0],e.t[1]),d:H.T(e.d[0],e.d[1]),q:e.q}});
H.evRemote.forEach(function(r){if(r.t>now-3*36e5){var x=r.x,en=H.lang==='en';a.push({k:r.k,t:r.t,i:x.i||'\uD83C\uDF89',n:(en&&x.te)||x.t||'',d:(en&&x.de)||x.ds||'',q:x.q||''})}});
return a.sort(function(x,y){return x.t-y.t})}
H.evLoad = function evLoad(){}
H.cdTxt = function cdTxt(ms){var m=Math.floor(ms/6e4),d=Math.floor(m/1440),h=Math.floor(m%1440/60),mm=m%60;return d?d+H.T(' يوم ',' d ')+h+H.T(' ساعة',' h'):h?h+H.T(' ساعة ',' h ')+mm+H.T(' د',' m'):mm+H.T(' دقيقة',' min')}
H.evState = function evState(e){var now=Date.now();return now>=e.t?'<span class="live">\uD83D\uDD34 '+H.T('مباشر الآن','LIVE now')+'</span>':'⏳ '+H.T('بعد ','in ')+H.cdTxt(e.t-now)}
H.uidOf = function uidOf(){var m=H.me();if(m)return m.id;var d=H.ls('dev','');if(!d){d='D-'+Math.random().toString(36).slice(2,10);H.ss('dev',d)}return d}
H.evJoined = function evJoined(k){return !!H.ls('evj',{})[k]}
H.evBtn = function evBtn(i){var b=document.querySelector('.evc[data-i="'+i+'"] [data-a="j"]');if(b&&H.evList[i])b.textContent=(H.evJoined(H.evList[i].k)?'✔ ':'\uD83D\uDD14 ')+H.T('سأحضر','I’ll join')}
H.evCount = function evCount(){}
H.evToggle = function evToggle(i){var e=H.evList[i],j=H.ls('evj',{}),on=!!j[e.k];H.dSet('ej/'+H.kk(e.k)+'/'+H.kk(H.uidOf()),on?null:1).then(function(){if(on)delete j[e.k];else j[e.k]=1;H.ss('evj',j);H.evBtn(i);H.evCount(i);if(!on){H.fly('\uD83C\uDF89',innerWidth/2,innerHeight/2,5);H.toast(H.T('تم تسجيل حضورك ✔','You’re in ✔'))}}).catch(function(){H.toast(H.T('تعذر التسجيل','Could not register'))})}
H.watchEv = function watchEv(q){var K={'tom and jerry':'\uD83D\uDC2D توم وجيري','shaun the sheep':'\uD83D\uDC11 الخروف شون','stories of the prophets':'\uD83D\uDD4C قصص الأنبياء','spacetoon':'\uD83D\uDE80 سبيستون'},i=K[q]?H.tabIdx(K[q]):-1;if(location.hash)location.hash='';else H.route();setTimeout(function(){if(i>-1){H.$('chips').children[i].click();try{H.$('grid').scrollIntoView({behavior:'smooth',block:'start'})}catch(e){}}else{H.$('q').value=q;H.$('sf').onsubmit({preventDefault:function(){}})}},700)}
H.evTeaser = function evTeaser(){var w=H.$('evt');if(!w)return;var e=H.evAll()[0];if(!e){w.innerHTML='';return}
w.innerHTML='<div class="evtz"><span class="evi">'+H.esc(e.i)+'</span><div><b>'+H.T('الفعالية القادمة: ','Next event: ')+H.esc(e.n)+'</b><small>'+H.evState(e)+'</small></div><button class="btn" id="evg" type="button">'+H.T('التفاصيل','Details')+'</button></div>';H.$('evg').onclick=function(){H.go('ev')}}
H.evtUi = function evtUi(){H.evLoad();H.evTeaser()}
H.fmtD = function fmtD(s){s=Math.round(s);var h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+H.T(' س ',' h ')+m+H.T(' د',' m'):Math.max(1,m)+H.T(' دقيقة',' min')}
H.docUi = function docUi(md,list,m){var id=H.vid,names={};list.forEach(function(f){names[f.n]=1});var secs=0;(m.files||[]).forEach(function(f){if(names[f.name])secs+=parseFloat(f.length)||0});
var n=list.length,avg=n?secs/n:0,ttl=H.vt+' '+H.fl(md.subject),ser=/season|episodes?\b|\bep\.?\s?\d|\bS\d{1,2}\s?E\d|حلقة|حلقات|موسم|مسلسل|الجزء/i.test(ttl),ty;
if(n>=3)ty=H.T('مسلسل','Series');else if(n===2)ty=H.T('سلسلة (جزءان)','Mini series (2 parts)');else if(avg&&avg<=900)ty=ser?H.T('حلقة قصيرة','Short episode'):H.T('مقطع قصير','Short clip');else if(avg>=3000)ty=H.T('فيلم','Feature film');else ty=ser?H.T('حلقة من مسلسل','Series episode'):H.T('عمل كامل','Full piece');
var lic=H.fl(md.licenseurl),li=/publicdomain/i.test(lic)?H.T('ملك عام','Public domain'):/creativecommons/i.test(lic)?'Creative Commons':'',
rows=[['\uD83D\uDCFA',H.T('النوع','Type'),ty],['\uD83D\uDD22',H.T('الأجزاء المتوفرة','Parts available'),String(n||1)]];var _sk={};list.forEach(function(f){_sk[f.s||1]=1});if(Object.keys(_sk).length>1)rows.push(['\uD83D\uDDC2',H.T('المواسم','Seasons'),String(Object.keys(_sk).length)]);
if(secs)rows.push(['⏱',H.T('المدة الإجمالية','Total length'),H.fmtD(secs)]);
var yr=String(md.date||md.year||'').slice(0,4);if(/^\d{4}$/.test(yr))rows.push(['\uD83D\uDCC5',H.T('السنة','Year'),yr]);
var lg=H.fl(md.language);if(lg)rows.push(['\uD83D\uDDE3',H.T('اللغة','Language'),lg.slice(0,30)]);
var cr=H.fl(md.creator);if(cr)rows.push(['\uD83C\uDFAC',H.T('الجهة/المنتج','Creator'),cr.slice(0,50)]);
if(li)rows.push(['⚖',H.T('الترخيص','License'),li]);
var tg=H.T('عمل ممتع يناسب العائلة ويعيد ذكريات الطفولة.','A fun family pick that brings back childhood memories.');
for(var i=0;i<H.TAG.length;i++){if(H.TAG[i][0].test(ttl)){tg=H.T(H.TAG[i][1],H.TAG[i][2]);break}}
H.$('doc').innerHTML='<div class="dh">\uD83D\uDCCB '+H.T('بطاقة المحتوى','Content card')+'</div><div class="dg">'+rows.map(function(r){return '<span>'+r[0]+' <small>'+r[1]+'</small> <b>'+H.esc(r[2])+'</b></span>'}).join('')+'</div><div class="dt">✨ '+tg+'</div>';
H.$('doc').style.display='block'}
H.voUi = function voUi(){var b=H.$('bvo');if(b)b.textContent=H.voOn?H.T('\uD83D\uDD0A الفويس','\uD83D\uDD0A Voice'):H.T('\uD83D\uDD07 الفويس','\uD83D\uDD07 Voice')}
H.bannerUi = function bannerUi(){
var L=H.safeList().filter(function(q){return !H.DEAD[q[0]]}),bg=H.$('hbg'),mq=H.$('mqt'),cap=H.$('hcap');if(!bg||!mq||!cap||!L.length)return;
clearInterval(H.bnT);bg.innerHTML='';mq.innerHTML='';
var pool=L.slice(0,12),u=function(q){return 'https://archive.org/services/img/'+encodeURIComponent(q[0])},cur=0,
mk=function(src){var im=document.createElement('img');im.alt='';im.decoding='async';if(src)im.src=src;return im},
a=mk(u(pool[0])),b=mk(''),front=a,back=b;
a.className='on';bg.appendChild(a);bg.appendChild(b);
var setCap=function(){var q=pool[cur];cap.textContent=H.arName(H.sname(q));cap.href='#w='+encodeURIComponent(q[0])};setCap();
if(pool.length>1)H.bnT=setInterval(function(){
if(document.hidden||document.body.classList.contains('wtc')||H.$('home').style.display==='none')return;
var nx=(cur+1)%pool.length;
back.onload=function(){back.onload=null;back.className='on';front.className='';var t=front;front=back;back=t;cur=nx;setCap()};
back.src=u(pool[nx])},5000);
var items=L.slice(0,16),h='';
for(var k=0;k<2;k++)items.forEach(function(q){h+='<a class="mqi" href="#w='+encodeURIComponent(q[0])+'"><img loading="lazy" decoding="async" alt="" src="'+u(q)+'"/><span dir="auto">'+H.esc(H.arName(H.sname(q)))+'</span></a>'});
mq.innerHTML=h;mq.style.animationDuration=Math.max(30,items.length*4)+'s'}
H.slUi = function slUi(){var v=H.ls('sl','')||'all';document.body.setAttribute('data-sl',v==='all'?'':v);var _a=0,_e=0;H.SAFE.forEach(function(q){var l=H.lgOf(q[0]);if(l!=='e')_a++;if(l!=='a')_e++});[].forEach.call(H.$('slf').querySelectorAll('button'),function(b){var k=b.getAttribute('data-s');b.className='chip'+(k===v?' on':'');b.textContent=(k==='a'?H.T('عربي','Arabic'):k==='e'?'English':H.T('الكل','All'))+(function(){var c=H.FSD?H.lgCnt():H.ls('lgn',null),v=k==='a'?(c&&c.a):k==='e'?(c&&c.e):H.allTot();return(v===null||v===undefined)?'':' · '+v})()});try{H.hcnUi()}catch(e){}}
H.emTxt = function emTxt(n){var t=n.nodeValue;if(!t||!H.EMR)return;H.EMR.lastIndex=0;if(!H.EMR.test(t))return;var p=n.parentNode;if(p&&p.closest&&p.closest(H.EMK))return;H.EMR.lastIndex=0;n.nodeValue=t.replace(H.EMR,'')}
H.emWalk = function emWalk(r){if(!H.EMR||!r)return;if(r.nodeType===3){H.emTxt(r);return}if(r.nodeType!==1||/^(SCRIPT|STYLE|TEXTAREA)$/.test(r.tagName))return;var w=document.createTreeWalker(r,4,null),n;while(n=w.nextNode())H.emTxt(n)}
H.addSafe = function addSafe(id,name){if(!id||H.SAFEID[id]||H.DEAD[id])return 0;name=String(name||id).replace(/[|;\r\n]+/g,' ').replace(/\s+/g,' ').trim().slice(0,60);H.SAFE.push([id,name]);H.SAFEID[id]=1;if(/[\u0621-\u064A]/.test(name)&&!H.ENN[id]){H.SAFEAR[id]=1;H.SAFEMAP[id]=name}return 1}
H.allTot = function allTot(){return H.FN!=null?H.SAFE0+H.FN:null}
H.favCount = function favCount(){try{fetch('https://archive.org/advancedsearch.php?q='+encodeURIComponent('collection:"fav-mohannad_hassan_honda_"')+'&fl%5B%5D=identifier&rows=0&output=json').then(function(r){return r.json()}).then(function(d){var n=d&&d.response&&d.response.numFound;if(n!=null){H.FN=+n;H.ss('favn',H.FN);try{H.slUi()}catch(e){}}}).catch(function(){})}catch(e){}}
H.lgCnt = function lgCnt(){var a=0,e=0,t=0;H.SAFE.forEach(function(q){if(typeof H.DEAD!=='undefined'&&H.DEAD[q[0]])return;var l=H.lgOf(q[0]);t++;if(l!=='e')a++;if(l!=='a')e++});return{a:a,e:e,t:t}}
H.fsDone = function fsDone(){H.FSD=1;try{H.ss('lgn',H.lgCnt())}catch(e){}try{H.slUi()}catch(e){}H.FSQ.splice(0).forEach(function(f){try{f()}catch(e){}})}
H.favReady = function favReady(cb){if(H.FSD){cb();return}H.FSQ.push(cb);if(!H.FST)H.FST=setTimeout(H.fsDone,6000);H.favSync()}
H.favSync = function favSync(){if(H.FSR)return;H.FSR=1;var K='favsync',c=H.ls(K,null),run=function(docs){var n=0;docs.forEach(function(x){var id=H.fl(x.identifier),t=H.fl(x.title),f=H.fl(x.format);if(!id||H.SAFEID[id])return;if(!/movies|audio/.test(H.fl(x.mediatype)))return;if(!/MPEG4|h\.264|WebM|Ogg Video|MPEG-4|M4V|512Kb/i.test(f))return;if(H.FAVBAD.test(t+' '+id)||H.BAD.test(t+' '+id)||H.HORR.test(t))return;if(!H.FAVOK.test(t+' '+id))return;n+=H.addSafe(id,t)});if(n){try{H.stripUi();H.slUi()}catch(e){}if(H.FSD&&(H.curPage==='la'||H.curPage==='le'))try{H.renderPage(H.curPage)}catch(e){}}};
if(c&&c.d&&Date.now()-c.t<H.CFG.CACHE_HOURS*36e5){run(c.d);H.fsDone();return}
fetch('https://archive.org/advancedsearch.php?q='+encodeURIComponent('collection:"fav-mohannad_hassan_honda_"')+'&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=mediatype&fl%5B%5D=format&rows=300&output=json').then(function(r){return r.json()}).then(function(d){var ds=((d&&d.response)||{}).docs||[];H.ss(K,{t:Date.now(),d:ds});run(ds);H.fsDone()}).catch(function(){H.fsDone()})}
H.favMatch = function favMatch(t){if(!t||t.f==='s'||t.f==='U'||t.f==='c'||t.fav)return;var G=[];
if(t.kw&&t.kw.length)G=t.kw;else if(t.q&&!/:|\sAND\s|\sNOT\s/.test(t.q)){t.q.replace(/[()]/g,' ').split(/\s+OR\s+/).forEach(function(p){p=H.na(p.replace(/["\\]/g,' ')).split(/\s+/).filter(Boolean);if(p.length)G.push(p)})}
G=G.filter(function(w){return w.length&&w.every(function(x){return x.length>=3})});if(!G.length)return;
var g=H.$('grid'),n=0;
H.SAFE.forEach(function(q){var id=q[0];if(H.seen[id]||H.DEAD[id])return;var h=' '+H.na(q[1]+' '+id.replace(/[_.\-]+/g,' '))+' ';
if(!G.some(function(w){return w.every(function(x){return h.indexOf(x)>-1})}))return;
var ar=H.lgOf(id);
H.seen[id]=1;g.insertBefore(H.card(id,H.sname(q),'',undefined,ar),g.children[n++]||null)})}
H.hpvUi = function hpvUi(id,md){var g=H.$('hpv'),h=H.$('hph');if(!g||!h)return;g.innerHTML='';
var cl=H.langOf(H.vt,H.fl(md.language),H.fl(md.subject),H.fl(md.description)+' '+H.fl(md.collection),id),tw=H.na(H.vt+' '+id).split(/[^a-z\u0621-\u064A0-9]+/).filter(function(w){return w.length>3}),a=0,e=0;
H.SAFE.forEach(function(q){var l=H.lgOf(q[0]);if(l!=='e')a++;if(l!=='a')e++});
var L=H.SAFE.filter(function(q){return q[0]!==id&&!H.DEAD[q[0]]}).map(function(q){var l=H.lgOf(q[0]),hh=H.na(q[1]+' '+q[0]);return{q:q,l:l,sc:((l===cl||l==='b')?10:0)+tw.filter(function(w){return hh.indexOf(w)>-1}).length*3+Math.random()}}).sort(function(x,y){return y.sc-x.sc}).slice(0,8);
h.textContent=H.T('⭐ اخترناها لك من مفضلة Honda','⭐ Picked for you from Honda favorites')+' — '+H.T('عربي ','Arabic ')+a+' · English '+e;
L.forEach(function(x){g.appendChild(H.card(x.q[0],H.sname(x.q),'',undefined,x.l))})}
H.goTo = function goTo(el,off){if(!el)return;try{var r=el.getBoundingClientRect();if(r.top>=0&&r.top<innerHeight*.4)return;window.scrollTo({top:Math.max(0,r.top+window.scrollY-(off||70)),behavior:'smooth'})}catch(e){}}
H.lgGo = function lgGo(){setTimeout(function(){var h=H.$('home'),c=H.$('sec');if(c&&c.style.display!=='none')H.goTo(H.$('grid'),120);else if(h&&h.style.display!=='none')H.goTo(H.$('hsec'),70)},150)}
H.nfm = function nfm(n){return String(+n||0).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
H.cntHtml = function cntHtml(a,e,t,est,pl){pl=pl||'';var h='';if(a!=null&&e!=null)h+=H.T('عربي ','Arabic ')+'<b>'+(est?'≈':'')+H.nfm(a)+(a?pl:'')+'</b> | '+H.T('إنجليزي ','English ')+'<b>'+(est?'≈':'')+H.nfm(e)+(e?pl:'')+'</b> | ';return h+H.T('الإجمالي ','Total ')+'<b>'+H.nfm(t)+(t?pl:'')+'</b>'}
H.cKey = function cKey(t){return (t.q||'')+'|'+(t.a?1:0)+'|'+(t.u?1:0)+'|'+(t.f||'')}
H.cUrl = function cUrl(t,ar){var c=t.f==='c',base=c?'collection:'+t.q:t.q;return 'https://archive.org/advancedsearch.php?q='+encodeURIComponent('('+base+') AND mediatype:('+(t.a?'movies OR audio':'movies')+')'+(c?'':H.NOT+(t.u?H.TOON:''))+(ar?' AND language:(Arabic OR ara)':''))+'&fl%5B%5D=identifier&rows=0&output=json'}
H.cGet = function cGet(u,cb){try{fetch(u,{signal:AbortSignal.timeout?AbortSignal.timeout(15000):undefined}).then(function(r){return r.json()}).then(function(d){var n=d&&d.response&&d.response.numFound;cb(n==null?null:+n)}).catch(function(){cb(null)})}catch(x){cb(null)}}
H.secCnt = function secCnt(t,cb){
if(document.body.classList.contains('wtc')){setTimeout(function(){H.secCnt(t,cb)},4000);return}
if(!t||t.f==='U'||t.fav){cb(null);return}
if(t.f==='s'){var c=H.lgCnt();cb({t:c.t,a:c.a,e:c.e});return}
if(t.f!=='c'&&t.q&&H.BAD.test(t.q)){cb(null);return}
var k=H.cKey(t),h=H.CNC[k];if(h&&Date.now()-h.t<H.CFG.CACHE_HOURS*36e5){cb(h.v);return}
H.cGet(H.cUrl(t,0),function(n){if(n==null){cb(null);return}
var fin=function(v){H.CNC[k]={t:Date.now(),v:v};var ks=Object.keys(H.CNC);if(ks.length>150){ks.sort(function(x,y){return H.CNC[x].t-H.CNC[y].t});delete H.CNC[ks[0]]}H.ss('cnc3',H.CNC);cb(v)};
if(!n){fin({t:0,a:0,e:0});return}
var CAPN=200,u=H.cUrl(t,0).replace('&fl%5B%5D=identifier&rows=0','&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=language&rows='+Math.min(n,CAPN)+'&page=1');
var old=function(){H.cGet(H.cUrl(t,1),function(a){if(a==null){cb({t:n,a:null,e:null});return}a=Math.min(a,n);fin({t:n,a:a,e:n-a,est:1})})};
try{fetch(u,{signal:AbortSignal.timeout?AbortSignal.timeout(20000):undefined}).then(function(r){return r.json()}).then(function(d){
var docs=(d&&d.response&&d.response.docs)||[],A=0;if(!docs.length){old();return}
docs.forEach(function(x){if(H.langOf(H.fl(x.title),H.fl(x.language),'','',H.fl(x.identifier))!=='e')A++});
if(n<=CAPN){fin({t:n,a:A,e:n-A});return}
var est=Math.round(n*A/docs.length);
H.cGet(H.cUrl(t,1),function(am){if(am!=null)est=Math.max(est,Math.min(am,n));est=Math.min(est,n);fin({t:n,a:est,e:n-est,est:1})})
}).catch(old)}catch(x){old()}})}
H.scnUi = function scnUi(){var el=H.$('scn');if(!el)return;if(!H.cur||(!H.cur.cn&&!H.cur.st)){el.innerHTML='';return}
if(H.cur.st&&!H.$('grid').children.length){el.innerHTML='';return}
var n=H.cntNums();el.innerHTML=H.cntHtml(n.a,n.e,n.t,n.est,n.pl);try{H.sfCounts()}catch(x){}}
H.cntStart = function cntStart(t){H.fillReset();H.cur.cn=null;H.scnUi();H.secCnt(t,function(v){if(v&&t===H.cur){H.cur.cn=v;H.scnUi()}})}
H.hcnUi = function hcnUi(){var el=H.$('hcn');if(!el)return;var c=H.lgCnt(),a=c.a,e=c.e,t=c.t;if(H.GCN){t=Math.max(H.GCN.t,c.t);a=H.GCN.a!=null?Math.max(H.GCN.a,c.a):c.a;e=Math.max(t-a,c.e)}if(!H.GCNS){H.GCNS=1;try{H.secCnt({q:'mediatype:movies',u:1,a:0,f:''},function(v){if(v){H.GCN=v;H.hcnUi()}})}catch(x){}}el.innerHTML='<span>'+H.T('إجمالي فيديوهات الموقع: ','All videos on the site: ')+'</span>'+H.cntHtml(a,e,t)}
H.ccPump = function ccPump(){while(!H.WTC()&&H.CCB<3&&H.CCQ.length){var b=H.CCQ.shift(),i=b._ix,t=H.TABS[i]&&H.TABS[i].T;if(!t)continue;H.CCB++;(function(b,t){H.secCnt(t,function(v){H.CCB--;if(v){var s=b.querySelector('.tc');if(s){var a=v.a,e=v.e!=null?v.e:(a!=null?Math.max(v.t-a,0):null);s.innerHTML=H.cntHtml(a,e,v.t,v.est)}}H.ccPump()})})(b,t)}}
H.x7Esc = function x7Esc(k){return k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}
H.x7Ttl = function x7Ttl(s){return String(s).replace(/\b[a-z]+/g,function(w,i){return i>0&&/^(and|the|of|in|on|a|at|for|to)$/.test(w)?w:w.charAt(0).toUpperCase()+w.slice(1)})}
H.enName = function enName(t){t=String(t||'');if(!/[\u0621-\u064A]/.test(t))return t;
if(!H.ENX){var m={};Object.keys(H.X7N).forEach(function(k){m[k]=H.X7N[k]});H.DICT.forEach(function(p){var k=p[0];if(k&&!m[k])m[k]=H.x7Ttl(p[1])});
H.ENX=Object.keys(m).sort(function(a,b){return b.length-a.length}).map(function(k){return[new RegExp('(^|[^\\u0621-\\u064A])'+H.x7Esc(k)+'(?![\\u0621-\\u064A])','g'),m[k]]})}
var o=t;H.ENX.forEach(function(r){o=o.replace(r[0],function(_,p){return p+r[1]})});
var OR={'الأول':1,'الاول':1,'الثاني':2,'الثالث':3,'الرابع':4,'الخامس':5,'السادس':6,'السابع':7,'الثامن':8,'التاسع':9,'العاشر':10};
o=o.replace(/(الموسم|الجزء|الحلقة)\s+(الأول|الاول|الثاني|الثالث|الرابع|الخامس|السادس|السابع|الثامن|التاسع|العاشر)/g,function(_,a,b){return(a==='الموسم'?'Season ':a==='الجزء'?'Part ':'Episode ')+OR[b]})
.replace(/م\s?(\d{1,2})\s?ح\s?(\d{1,3})/g,'S$1 E$2').replace(/الحلقة\s*(\d+)/g,'Episode $1').replace(/الموسم\s*(\d+)/g,'Season $1').replace(/الجزء\s*(\d+)/g,'Part $1');
o=o.replace(/[\u0621-\u064A]+/g,function(w){return H.X7W[w]||w});
return o.replace(/\s{2,}/g,' ').trim()}
H.x7Split = function x7Split(s){return /^([^\u0621-\u064AA-Za-z0-9]*)([\s\S]*?)(\s*)$/.exec(s)}
H.x7Tx = function x7Tx(s){var m=H.x7Split(s),p=m[1],c=m[2],e=m[3];if(H.X7D[c])return p+H.X7D[c]+e;
if(!H.X7P)H.X7P=Object.keys(H.X7D).filter(function(k){return /:$/.test(k)}).sort(function(a,b){return b.length-a.length});
for(var i=0;i<H.X7P.length;i++){var k=H.X7P[i];if(c.indexOf(k)===0){var r=c.slice(k.length).trim();return p+H.X7D[k]+(r?' '+H.x7Tx(r):'')+e}}
return p+H.enName(c)+e}
H.x7Rx = function x7Rx(s){if(!H.X7R){H.X7R={};Object.keys(H.X7D).forEach(function(k){var v=H.X7D[k];if(v!=='English')H.X7R[v]=k})}
var m=H.x7Split(s);return H.X7R[m[2]]?m[1]+H.X7R[m[2]]+m[3]:s}
H.x7Skip = function x7Skip(e){for(;e&&e!==document.body;e=e.parentNode){if(e.nodeType!==1)continue;var t=e.tagName;if(t==='SCRIPT'||t==='STYLE'||t==='TEXTAREA'||t==='INPUT')return true;var d=e.id;if(d==='clng'||d==='lg'||d==='cc'||d==='az'||d==='qs'||(typeof e.className==='string'&&/\b(bub|x7m)\b/.test(e.className)))return true}return false}
H.x7Node = function x7Node(n){var e=n.parentNode;if(!e||H.x7Skip(e))return;var v=n.nodeValue,o=H.x7Own.get(n);if(o&&v!==o.t){H.x7Own.delete(n);o=null}
if(H.lang==='en'){if(o||!/[\u0621-\u064A]/.test(v)||/[\u064B-\u0652\uFD3E\uFD3F]/.test(v))return;var r=H.x7Tx(v);if(r!==v){H.x7Own.set(n,{o:v,t:r});n.nodeValue=r}}
else{if(o){n.nodeValue=o.o;H.x7Own.delete(n);return}if(/[\u0621-\u064A]/.test(v)||!/[A-Za-z]/.test(v)||(e.closest&&e.closest(H.X7CNT)))return;var q=H.x7Rx(v);if(q!==v)n.nodeValue=q}}
H.x7All = function x7All(){if(H.x7busy)return;H.x7busy=1;try{var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null),a=[],n;while(n=w.nextNode())a.push(n);a.forEach(H.x7Node)}catch(e){}H.x7busy=0}
H.x7Obs = function x7Obs(){var q=[],tm=0;try{new MutationObserver(function(ms){ms.forEach(function(m){if(m.type==='characterData')q.push(m.target);else[].forEach.call(m.addedNodes,function(a){q.push(a)})});clearTimeout(tm);tm=setTimeout(function(){var a=q.splice(0);if(a.length>400){H.x7All();return}a.forEach(function(n){if(n.nodeType===3)H.x7Node(n);else if(n.nodeType===1){var w=document.createTreeWalker(n,NodeFilter.SHOW_TEXT,null),t;while(t=w.nextNode())H.x7Node(t)}})},60)}).observe(document.body,{childList:true,subtree:true,characterData:true})}catch(e){}}
H.x7Css = function x7Css(){if(H.$('x7s'))return;var s=document.createElement('style');s.id='x7s';
s.textContent='.adz:not(.adf){height:1px!important;min-height:0!important;margin:0!important;padding:0!important;border:0!important;overflow:hidden!important;opacity:0!important}.adz.adf{background:transparent!important;min-height:0!important}ins.adsbygoogle[data-ad-status="unfilled"]{display:none!important}'+
'.x7row{margin:12px 0}.x7sc{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px;-webkit-overflow-scrolling:touch}.x7sc .card{flex:0 0 150px;width:150px;position:relative}.x7p{height:4px;background:rgba(255,255,255,.15);border-radius:3px;margin-top:6px;overflow:hidden}.x7p i{display:block;height:100%;background:#f5b400}'+
'.x7tools{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.x7m{position:fixed;inset:0;background:rgba(0,0,0,.65);display:flex;align-items:center;justify-content:center;z-index:99999}.x7m>div{background:#12182b;color:#fff;padding:16px;border-radius:16px;width:min(340px,90%);max-height:80vh;overflow:auto;display:grid;gap:8px}.x7m input{width:100%;box-sizing:border-box}'+
'.x7n{position:absolute;left:8px;right:8px;bottom:56px;z-index:9;background:rgba(10,14,28,.92);color:#fff;border:1px solid #f5b400;border-radius:12px;padding:8px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:14px}';
document.head.appendChild(s)}
})(window.__SHOOF=window.__SHOOF||{});
