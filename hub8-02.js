/* shoof hub8 module 2/12 */
(function(H){
H.meta = function meta(id){if(H.MC[id])return H.MC[id];var u='https://archive.org/metadata/'+encodeURIComponent(id);var f1=function(ms){return fetch(u,{signal:AbortSignal.timeout?AbortSignal.timeout(ms):undefined}).then(function(r){if(!r.ok)throw 0;return r.json()})};H.MC[id]=f1(9000).catch(function(){return f1(14000)}).catch(function(e){delete H.MC[id];throw e});return H.MC[id]}
H.markDead = function markDead(id){H.DEAD[id]=1;H.ss('dead',H.DEAD);[].forEach.call(document.querySelectorAll('a.card,a.mqi'),function(a){if(a.getAttribute('href')==='#w='+encodeURIComponent(id))a.remove()});H.ss('fav',H.ls('fav',[]).filter(function(x){return x.id!==id}));var k=H.IDK[id],a=(k&&H.GRP[k]||[]).filter(function(x){return !H.DEAD[x.id]});setTimeout(function(){if(H.vid!==id)return;if(a.length)location.hash='w='+encodeURIComponent(a[0].id);else H.go('home')},400)}
H.show = function show(id){
document.body.classList.add('wtc');H.$('home').style.display='none';H.$('pg').style.display='none';H.curPage='';H.$('watch').style.display='block';H.vid=id;H.rxUi();H.wsec=0;H.wlast=0;H.cues=[];H.subs=[];H.resetCC();H.$('info').style.display='none';H.$('doc').style.display='none';
H.$('wt').textContent=H.T('جاري التحضير...','Preparing...');H.$('eps').innerHTML='';H.$('ssn').innerHTML='';H.$('epi').style.display='none';H.EPL=[];H.$('rel').innerHTML='';H.$('hpv').innerHTML='';H.$('hph').textContent='';try{H.grpUi(id)}catch(e){}H.v.removeAttribute('src');H.v.load();H.vdone=false;H.v.poster='https://archive.org/services/img/'+encodeURIComponent(id);
var _pw=setTimeout(function(){if(H.vid===id&&H.$('wt').textContent===H.T('جاري التحضير...','Preparing...'))H.$('wt').textContent=H.T('السيرفر بطيء، جاري المحاولة...','Server is slow, retrying...')},5000);
H.meta(id).then(function(m){clearTimeout(_pw);if(H.vid!==id)return;
H.hosts=[m.d1,m.d2,m.server].filter(function(h,i,a){return h&&a.indexOf(h)===i});H.hdir=m.dir||'';if(H.hosts[0]&&!document.getElementById('pcx'+H.hosts[0])){var lk=document.createElement('link');lk.id='pcx'+H.hosts[0];lk.rel='preconnect';lk.href='https://'+H.hosts[0];document.head.appendChild(lk)}var md=m.metadata||{};H.vt=H.fl(md.title)||id;
if(H.BAD.test(H.vt+' '+H.fl(md.subject)+' '+H.fl(md.creator)+' '+id)||H.BADD.test(H.strip(md.description).slice(0,900))||/adult|hentai|ecchi|nsfw|erotic|xxx|porn|r18/i.test(H.fl(md.collection))){H.$('wt').textContent=H.T('هذا المحتوى غير متاح.','This content is unavailable.');return}
if(H.HORR.test(H.vt+' '+H.fl(md.subject))){H.$('wt').textContent=H.T('هذا المحتوى غير متاح.','This content is unavailable.');return}
H.$('wt').textContent=H.arName(H.vt)+'  —  '+H.lab(H.vt);document.title=H.arName(H.vt)+' — شوف كرتون';
var map={},list=[],VR=/\.(mp4|m4v|webm|ogv)$/i;if(!(m.files||[]).some(function(f){return VR.test(f.name||'')}))VR=/\.(mp3|m4a|ogg|opus|wav|flac|aac)$/i;(m.files||[]).forEach(function(f){var n=f.name||'';if(!VR.test(n)||/thumb|_512kb/i.test(n))return;var k=n.replace(/\.ia\.mp4$/i,'.mp4').toLowerCase();if(!map[k]){map[k]={n:n};list.push(map[k])}else if(/\.ia\.mp4$/i.test(n))map[k].n=n});
list.sort(function(a,b){return a.n.localeCompare(b.n,undefined,{numeric:true})});
H.allf=(m.files||[]).map(function(f){return f.name});H.subs=(m.files||[]).filter(function(f){return /\.(srt|vtt|sbv|ass|ssa)$/i.test(f.name)});
if(!list.length){H.markDead(id);return}
H.epBuild(list);
var ds=H.strip(md.description).replace(/\s+/g,' ').trim();if(H.BADD.test(ds))ds='';
var inf='\uD83C\uDD94 '+H.lab(H.vt+' '+H.fl(md.subject)+' '+H.fl(md.creator))+(md.date||md.year?' · \uD83D\uDCC5 '+H.esc(String(md.date||md.year).slice(0,10)):'')+(md.creator?' · \uD83C\uDFAC '+H.esc(H.fl(md.creator).slice(0,50)):'')+(ds?'<br><span class="trd" dir="auto">'+H.esc(ds.slice(0,220))+'</span>':'');
H.$('info').innerHTML=inf+H.bil(md);H.$('info').style.display='block';var _d=H.vid;setTimeout(function(){if(H.vid===_d)H.docUi(md,list,m)},1500);
H.favUi();try{H.hpvUi(id,md)}catch(e){}
var w=H.vt.split(/[\s\-_:]+/).filter(function(x){return x.length>3}).slice(0,2).map(function(x){return'"'+x.replace(/[^\wء-ي]/g,'')+'"'}).filter(function(x){return x.length>3}).join(' OR ');
if(w)setTimeout(function(){var rn=0;(function rl(){if(H.vid!==id)return;if(!H.vReady()&&rn++<20){setTimeout(rl,1000);return}H.search({q:'('+w+')',u:1,f:'',l:1,L:'b'},1,function(d){if(H.vid!==id)return;d.filter(function(x){return x.identifier!==id}).slice(0,8).forEach(function(x){H.$('rel').appendChild(H.card(x.identifier,H.fl(x.title),''))})},function(){})})()},3000)
}).catch(function(){clearTimeout(_pw);H.$('wt').textContent=H.T('تعذر تحميل بيانات هذا الفيديو.','Could not load this video.')})}
H.epParse = function epParse(n){var p=String(n).split('/'),base=p.pop().replace(/\.[^.]*$/,''),dir=p.join(' '),t=' '+base.replace(/[._]+/g,' ')+' ',m,s=0,e=0;
 if((m=/s(?:eason)?\s?0*(\d{1,2})\s?[-. ]?e(?:p(?:isode)?)?\s?0*(\d{1,3})/i.exec(t))){s=+m[1];e=+m[2]}
 else if((m=/(?:^|\s)0*(\d{1,2})x0*(\d{1,3})(?=\s|$)/i.exec(t))){s=+m[1];e=+m[2]}
 else{if((m=/(?:season|سيزون|الموسم|موسم)\s?0*(\d{1,2})(?=\D|$)/i.exec(t+' '+dir)))s=+m[1];
  if((m=/(?:^|[\s\-(\[])(?:episode|ep|e|الحلقة|الحلقه|حلقة|حلقه)\s?\.?0*(\d{1,3})(?=$|[\s\-)\]])/i.exec(t))||(m=/^\s*0*(\d{1,3})(?=\D)/.exec(t))||(m=/\s0*(\d{1,3})\s*$/.exec(t)))e=+m[1]}
 return{s:s,e:e,b:base}}
H.epInfo = function epInfo(f){var i=H.$('epi'),n=H.EPL.length;H.EPC=f;if(!f||n<2){i.style.display='none';return}var a=H.EPSS[f.s]||[],ms=H.EPK.length;
 i.textContent='\uD83C\uDF9E '+(ms>1?H.T('موسم ','Season ')+f.s+' · ':'')+H.T('حلقة ','Episode ')+f.e+H.T(' من ',' of ')+a.length+(ms>1?' — '+H.T('إجمالي ','Total ')+n+H.T(' حلقة',' episodes')+' · '+ms+H.T(' مواسم',' seasons'):'');i.style.display='block';
 [].forEach.call(H.$('ssn').children,function(b){b.className=(+b.getAttribute('data-s')===f.s)?'on':''})}
H.epRender = function epRender(k){var a=H.EPSS[k]||[],box=H.$('eps');box.innerHTML='';a.forEach(function(f){var b=document.createElement('button');b.type='button';b.className=f===H.EPC?'on':'';b.textContent=H.T('ح','E')+f.e+' · '+f.b.slice(-26);b.title=f.n;b.onclick=function(){H.play(f,b)};box.appendChild(b)});
 [].forEach.call(H.$('ssn').children,function(b){b.className=(+b.getAttribute('data-s')===k)?'on':''})}
H.epBuild = function epBuild(list){var S={};list.forEach(function(f){var p=H.epParse(f.n);f.s=p.s||1;f.e=p.e;f.b=p.b;(S[f.s]=S[f.s]||[]).push(f)});
 var K=Object.keys(S).map(Number).sort(function(a,b){return a-b});
 K.forEach(function(k){var a=S[k];a.forEach(function(f,i){if(!f.e)f.e=i+1});a.sort(function(x,y){return x.e-y.e||x.n.localeCompare(y.n,undefined,{numeric:true})})});
 H.EPSS=S;H.EPK=K;H.EPL=[].concat.apply([],K.map(function(k){return S[k]}));H.EPC=null;
 var sb=H.$('ssn');sb.innerHTML='';if(K.length>1)K.forEach(function(k){var b=document.createElement('button');b.type='button';b.setAttribute('data-s',k);b.textContent=H.T('موسم ','S')+k+' ('+S[k].length+')';b.onclick=function(){H.epRender(k)};sb.appendChild(b)});
 H.epRender(K[0]);var first=S[K[0]][0],fb=H.$('eps').children[0];H.play(first,fb)}
H.play = function play(f,b){try{H.goTo(H.$('vw'),70)}catch(e){}try{H.epInfo(f)}catch(e){}[].forEach.call(H.$('eps').children,function(x){x.className=x===b?'on':''});H.vdone=false;H.resetCC();
var path=f.n.split('/').map(encodeURIComponent).join('/');
H.urls=[];if(H.hdir)H.hosts.forEach(function(h){H.urls.push('https://'+h+H.hdir+'/'+path)});H.urls.push(H.dl(H.vid,f.n));var lqn=f.n.replace(/\.[^.]+$/,'')+'_512kb.mp4',slow=false;
if(H.allf.indexOf(lqn)>-1){var cn=navigator.connection;slow=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)||(cn&&(cn.saveData||/^(slow-2g|2g|3g)$/.test(cn.effectiveType||'')));H.urls.splice(slow?0:1,0,H.dl(H.vid,lqn))}
if(H.voBusy)H.voStop();H.voPlayed=false;H.ti=0;
H.v.removeAttribute('crossorigin');H.v.preload=slow?'metadata':'auto';H.curSrc=H.urls[0];H.v.src=H.curSrc;H.arm();H.pickSub(f);H.v.preload='auto';try{var _ap=H.v.play();if(_ap&&_ap.catch)_ap.catch(function(){})}catch(e){}
H.v.onerror=function(){
if(H.ti<H.urls.length-1){H.ti++;H.curSrc=H.urls[H.ti];H.v.src=H.curSrc;H.arm();return}
H.$('wt').textContent=H.T('تعذر تشغيل هذا الملف. جرّب حلقة أخرى.','Could not play this file. Try another episode.');
if(H.$('eps').children.length===1&&H.v.error&&H.v.error.code===4)H.markDead(H.vid)}}
H.dkTo = function dkTo(x){var a=H.v.volume,n=0;clearInterval(H.dkT);H.dkT=setInterval(function(){n++;try{H.v.volume=a+(x-a)*Math.min(1,n/8)}catch(e){}if(n>=8){clearInterval(H.dkT);if(x<.5&&Math.abs(H.v.volume-x)>.02)H.v.muted=true}},40)}
H.duck = function duck(d){try{if(d){H.voVol=H.v.volume;H.voMut=H.v.muted;H.dkTo(.08)}else{clearInterval(H.dkT);H.v.muted=H.voMut;H.dkTo(H.voVol)}}catch(e){}}
H.voFin = function voFin(){clearTimeout(H.voT);H.voSrc=null;var _r=H.voBusy&&!H.voNR;H.voBusy=false;H.voPz=false;H.vdone=true;if(H.voHold){H.voHold=false;try{H.v.muted=H.voWasMuted}catch(e){}}if(_r){try{var _p=H.v.play();if(_p&&_p.catch)_p.catch(function(){})}catch(e){}}}
H.voInit = function voInit(){if(H.vo||!H.VOICE)return;H.vo=new Audio(H.VOICE);H.vo.preload='auto';H.vo.onended=H.voFin;H.vo.onerror=H.voFin}
H.acInit = function acInit(){if(H.acx)return H.acx;try{var C=window.AudioContext||window.webkitAudioContext;if(C)H.acx=new C()}catch(e){H.acx=null}return H.acx}
H.voDecode = function voDecode(){if(H.voBuf||H.voLoad||!H.VOICE||!H.acInit())return;H.voLoad=1;try{var b=atob(H.VOICE.split(',')[1]),u=new Uint8Array(b.length);for(var i=0;i<b.length;i++)u[i]=b.charCodeAt(i);var p=H.acx.decodeAudioData(u.buffer,function(x){H.voBuf=x;H.voLoad=0},function(){H.voLoad=0});if(p&&p.catch)p.catch(function(){H.voLoad=0})}catch(e){H.voLoad=0}}
H.voUnlock = function voUnlock(){try{if(H.acInit()&&H.acx.state==='suspended'){var p=H.acx.resume();if(p&&p.catch)p.catch(function(){})}H.voDecode();H.voInit();if(H.vo&&!H.voU){H.voU=1;H.vo.muted=true;var q=H.vo.play();if(q&&q.then)q.then(function(){if(!H.voBusy){H.vo.pause();H.vo.currentTime=0}H.vo.muted=false}).catch(function(){H.vo.muted=false;H.voU=0});else H.vo.muted=false}}catch(e){}}
H.voTts = function voTts(){try{if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){H.voFin();return}var u=new SpeechSynthesisUtterance(H.VO_TXT);u.lang='ar-SA';u.rate=.95;u.onend=H.voFin;u.onerror=H.voFin;speechSynthesis.cancel();speechSynthesis.speak(u);H.voMode='tts'}catch(e){H.voFin()}}
H.voAlt = function voAlt(){try{H.voInit();if(H.vo){H.vo.muted=false;H.vo.volume=H.CFG.VOICE_VOL;H.vo.currentTime=0;H.voMode='el';var p=H.vo.play();if(p&&p.catch)p.catch(function(){H.voTts()});return}}catch(e){}H.voTts()}
H.voStop = function voStop(r){clearTimeout(H.voT);try{if(H.voSrc){H.voSrc.onended=null;H.voSrc.stop(0);H.voSrc=null}}catch(e){}try{if(H.vo){H.vo.pause();H.vo.currentTime=0}}catch(e){}try{if(H.voMode==='tts'&&window.speechSynthesis)speechSynthesis.cancel()}catch(e){}if(H.voBusy){H.voNR=!r;H.voFin();H.voNR=0}}
H.vp = function vp(){if(H.voPlayed||H.voBusy)return;H.voPlayed=true;if(!H.voOn)return;H.voBusy=true;H.voPz=true;H.voWasMuted=H.v.muted;H.voHold=true;try{H.v.muted=true}catch(e){}try{H.v.preload='auto'}catch(e){}clearTimeout(H.voT);H.voT=setTimeout(function(){H.voStop(1)},H.CFG.VOICE_SECS*1000+3000);
if(H.acx&&H.voBuf&&H.acx.state==='running'){try{var s=H.acx.createBufferSource(),g=H.acx.createGain();s.buffer=H.voBuf;g.gain.value=H.CFG.VOICE_VOL;s.connect(g);g.connect(H.acx.destination);s.onended=H.voFin;H.voSrc=s;H.voMode='wa';s.start(0);return}catch(e){H.voSrc=null}}
H.voAlt()}
H.arm = function arm(){clearTimeout(H.stl);var t0=Date.now();H.stl=setTimeout(function(){if(H.voBusy||H.v.readyState>=3||H.v.error){if(H.voBusy)H.arm();return}if(H.vprog>t0||(H.v.networkState===2&&Date.now()-H.vprog<6000)){H.arm();return}if(H.ti<H.urls.length-1){H.ti++;H.curSrc=H.urls[H.ti];H.v.src=H.curSrc;H.arm()}},9000)}
H.tn = function tn(t){var m=t.trim().replace(',','.').split(':').map(parseFloat);return m.length===3?m[0]*3600+m[1]*60+m[2]:m[0]*60+m[1]}
H.parse = function parse(t){if(/\nDialogue:/.test(t))return H.parseAss(t);t=t.replace(/^(\d+:\d\d:\d\d\.\d+),(\d+:\d\d:\d\d\.\d+)$/gm,'$1 --> $2');var out=[];t.replace(/\r/g,'').split(/\n\n+/).forEach(function(b){var l=b.split('\n'),i=0;while(i<l.length&&l[i].indexOf('-->')<0)i++;if(i>=l.length)return;
var tm=l[i].split('-->'),tx=l.slice(i+1).join(' ').replace(/<[^>]*>/g,'').trim();if(tx)out.push({s:H.tn(tm[0]),e:H.tn(tm[1]),t:tx})});return out}
H.pickSub = function pickSub(f){H.cues=[];H.curCue=null;H.cc('');if(!H.subs.length)return;
var base=String(f.n).replace(/\.[^.]+$/,'').replace(/\.ia$/i,'').toLowerCase(),ar=H.clang==='a'||/[ء-ي]/.test(H.vt),best=null,bs=-1;
H.subs.forEach(function(s){var n=s.name.toLowerCase(),sc=0;if(n.indexOf(base)===0)sc+=4;var isA=/(^|[\W_])(ar|ara|arabic)([\W_]|$)|عرب/.test(n),isE=/(^|[\W_])(en|eng|english)([\W_]|$)/.test(n);if(ar&&isA)sc+=3;if(!ar&&isE)sc+=3;if(/\.vtt$/.test(n))sc+=1;if(sc>bs){bs=sc;best=s}});
if(best)H.loadSub(best)}
H.loadSub = function loadSub(s){var id=H.vid,c=window.AbortController?new AbortController():null,tm=c?setTimeout(function(){c.abort()},10000):0;
fetch(H.dl(id,s.name),c?{signal:c.signal}:undefined).then(function(r){if(!r.ok)throw 0;return r.text()}).then(function(x){clearTimeout(tm);if(id!==H.vid)return;var o=H.parse(x.replace(/^\ufeff/,''));o.sort(function(a,b){return a.s-b.s});H.cues=o;H.curCue=null;try{H.trStart()}catch(e){}H.showAt()}).catch(function(){clearTimeout(tm)})}
H.showAt = function showAt(){var n=H.cues.length;if(!n)return;var t=H.v.currentTime,lo=0,hi=n-1,k=-1;
while(lo<=hi){var m=(lo+hi)>>1;if(H.cues[m].s<=t){k=m;lo=m+1}else hi=m-1}
var c=(k>-1&&t<=H.cues[k].e+.15)?H.cues[k]:null;if(c===H.curCue)return;H.curCue=c;H.cc(c?H.ctext(c):'');try{H.trAhead(c?k:k+1)}catch(e){}}
H.resetCC = function resetCC(){H.cues=[];H.curCue=null;H.cc('');try{H.TRQ=[]}catch(e){}}
H.trTL = function trTL(){return H.lang==='en'?'en':'ar'}
H.trNeed = function trNeed(t){t=String(t||'');var ar=/[؀-ۿ]/.test(t),lt=/[A-Za-zÀ-ɏЀ-ӿͰ-Ͽ]/.test(t);return H.trTL()==='ar'?(lt&&!ar):ar}
H.ctext = function ctext(c){if(!c)return '';if(!H.TRON||!H.trNeed(c.t))return c.t;return H.TRC[H.trTL()+'|'+c.t]||c.t}
H.trBtn = function trBtn(){var b=H.$('bcct');if(b)b.textContent=H.TRON?H.T('🌐 ترجمة CC: تعمل','🌐 CC translate: on'):H.T('🌐 ترجمة CC: متوقفة','🌐 CC translate: off')}
H.trFetch = function trFetch(t,cb,bad){var tl=H.trTL(),u='https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl='+tl+'&dt=t&q='+encodeURIComponent(t);
fetch(u,{signal:AbortSignal.timeout?AbortSignal.timeout(6000):undefined}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){var o='';((d&&d[0])||[]).forEach(function(p){o+=(p&&p[0])||''});o=o.trim();if(!o)throw 0;cb(o)}).catch(function(){
fetch('https://api.mymemory.translated.net/get?q='+encodeURIComponent(t)+'&langpair='+(tl==='ar'?'en|ar':'ar|en'),{signal:AbortSignal.timeout?AbortSignal.timeout(6000):undefined}).then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(d){var o=d&&d.responseData&&d.responseData.translatedText;if(!o||/MYMEMORY WARNING|QUERY LENGTH/i.test(o))throw 0;cb(String(o))}).catch(bad)})}
H.trPump = function trPump(){while(H.TRON&&H.TRN<3&&H.TRQ.length&&H.TRF<8){var c=H.TRQ.shift(),k=H.trTL()+'|'+c.t;if(H.TRC[k]||H.TRP[k])continue;H.TRP[k]=1;H.TRN++;(function(c,k,id){H.trFetch(c.t.slice(0,400),function(o){H.TRN--;delete H.TRP[k];H.TRC[k]=o;H.TRF=0;if(id===H.vid&&H.curCue&&H.curCue.t===c.t&&H.TRON)H.cc(H.ctext(H.curCue));H.trPump()},function(){H.TRN--;delete H.TRP[k];H.TRF++;H.trPump()})})(c,k,H.vid)}}
H.trAhead = function trAhead(i){if(!H.TRON)return;var tl=H.trTL(),n=0;for(var j=Math.max(0,i);j<H.cues.length&&n<14;j++){var c=H.cues[j];if(!H.trNeed(c.t))continue;if(H.TRC[tl+'|'+c.t]||H.TRP[tl+'|'+c.t])continue;if(H.TRQ.indexOf(c)<0)H.TRQ.push(c);n++}H.trPump()}
H.trStart = function trStart(){H.TRQ=[];H.TRF=0;H.trBtn();H.trAhead(0)}
H.btn = function btn(){H.voUi()}
H.vReady = function vReady(){var b=0;try{for(var i=0;i<H.v.buffered.length;i++){if(H.v.currentTime>=H.v.buffered.start(i)-0.3&&H.v.currentTime<=H.v.buffered.end(i)){b=H.v.buffered.end(i)-H.v.currentTime}}}catch(e){}return H.v.readyState>=3&&(b>=6||(H.v.duration&&b>=H.v.duration-H.v.currentTime-0.5))}
H.favUi = function favUi(){H.$('bfav').textContent=H.ls('fav',[]).some(function(x){return x.id===H.vid})?H.T('\uD83D\uDC94 إزالة','\uD83D\uDC94 Remove'):H.T('❤ أضف','❤ Add')}
H.vlink = function vlink(){return location.href.split('#')[0]+'#w='+encodeURIComponent(H.vid)}
H.sendRep = function sendRep(reason,title,link,note,mail,member,ph,ck){
var diag=[navigator.userAgent.slice(0,70),'subs:'+H.cues.length,'src:'+H.ti+'/'+H.urls.length].join(' ');
var fr=document.createElement('iframe');fr.name='rf'+Date.now();fr.style.display='none';
var f=document.createElement('form');f.method='POST';f.action=H.FORM;f.target=fr.name;f.style.display='none';
var vals={};vals[H.EN.reason]='['+H.nowStr()+'] '+reason+' | '+title+' | '+link+(note?' | '+note:'')+' | '+diag;vals[H.EN.video]=title+' — '+link;vals[H.EN.member]=member||'0';vals[H.EN.mail]=mail||'';vals[H.EN.phone]=ph||'';var _m=H.me();vals[H.EN.country]=ck||(_m&&_m.k)||'-';
Object.keys(vals).forEach(function(k){var i=document.createElement('input');i.type='hidden';i.name=k;i.value=vals[k];f.appendChild(i)});
document.body.appendChild(fr);document.body.appendChild(f);f.submit();setTimeout(function(){fr.remove();f.remove()},5000)}
H.usage = function usage(){var w=H.ls('wt',{d:'',s:0,x:0,t:0}),d=H.today();if(w.d!==d){w.d=d;w.s=0;w.x=0}return w}
H.renderPage = function renderPage(p){H.$('pg').innerHTML=(H.PG[p]||H.PG.fav)();(H.PB[p]||H.PB.fav)()}
H.go = function go(p){if(p==='home'){if(location.hash)location.hash='';else H.route()}else location.hash='p='+p}
H.lockCheck = function lockCheck(){var u=H.usage(),L=H.ls('lim',{m:0}).m;if(L&&u.s/60>=L+u.x){H.v.pause();H.$('lk1').textContent=H.T('انتهى وقت المشاهدة لليوم \uD83C\uDF19','Today’s watch time is over \uD83C\uDF19');H.$('lk2').textContent=H.T('خذ استراحة والعب بالخارج! الأهل يمكنهم زيادة الوقت.','Take a break and play outside! Parents can add time.');H.$('lk3').textContent=H.T('\uD83D\uDD13 للأهل: +15 دقيقة','\uD83D\uDD13 Parents: +15 min');H.$('lock').style.display='flex';return true}return false}
H.toast = function toast(m){var e=H.$('toast');e.textContent=m;e.style.display='block';clearTimeout(H.toast.t);H.toast.t=setTimeout(function(){e.style.display='none'},2600)}
H.fly = function fly(em,x,y,n){for(var i=0;i<(n||1);i++){var s=document.createElement('span');s.className='fly';s.textContent=em;s.style.left=(x+Math.random()*80-40)+'px';s.style.top=(y+Math.random()*20)+'px';s.style.animationDelay=(i*.08)+'s';document.body.appendChild(s);setTimeout(function(e){e.remove()},1700,s)}}
H.moodsUi = function moodsUi(){var m=H.$('moods');m.innerHTML='';H.MOODS.forEach(function(x){var b=document.createElement('button');b.type='button';b.className='chip';b.textContent=x[0]+' '+(H.lang==='en'?x[2]:x[1]);
b.onclick=function(){var l=x[3].filter(function(i){var s=H.SAFE.filter(function(z){return z[0]===i})[0];return !s||H.safeList().indexOf(s)>-1});if(!l.length)l=x[3];H.fly(x[0],innerWidth/2,innerHeight/2,6);H.toast(x[0]+' '+H.T('اخترنا لك شيئًا على مزاجك!','Picked just for your mood!'));location.hash='w='+encodeURIComponent(l[Math.floor(Math.random()*l.length)])};m.appendChild(b)})}
H.game = function game(){return H.ls('game',{p:0,d:'',s:0,w:{}})}
H.lvl = function lvl(p){var l=H.LV[0];H.LV.forEach(function(x){if(p>=x[0])l=x});return l}
H.ptsUi = function ptsUi(){var g=H.game(),l=H.lvl(g.p);H.$('pts').textContent=(g.s>1?H.T('سلسلة ','Streak ')+g.s+' · ':'')+g.p+' '+H.T('نقطة','pts');H.$('pts').title=H.lang==='en'?l[3]:l[2]}
H.addPts = function addPts(n,x,y){var g=H.game(),a=H.lvl(g.p)[0];g.p+=n;H.ss('game',g);H.ptsUi();H.fly('⭐',x||innerWidth/2,y||innerHeight/2);var b=H.lvl(g.p);if(b[0]>a){H.toast(b[1]+' '+H.T('ترقّيت إلى: ','Level up: ')+(H.lang==='en'?b[3]:b[2])+'!');H.fly(b[1],innerWidth/2,innerHeight/2,8)}}
H.today = function today(){return new Date().toISOString().slice(0,10)}
H.dayMark = function dayMark(){var g=H.game(),d=H.today();if(g.d===d)return;var y=new Date(Date.now()-864e5).toISOString().slice(0,10);g.s=g.d===y?g.s+1:1;g.d=d;H.ss('game',g);H.ptsUi();
H.toast(g.s>1?H.T('\uD83D\uDD25 '+g.s+' أيام متتالية! كمّل!','\uD83D\uDD25 '+g.s+'-day streak! Keep going!'):H.T('أهلًا بك اليوم! \uD83C\uDF89','Welcome today! \uD83C\uDF89'));H.addPts(5)}
H.watchTick = function watchTick(){var t=H.v.currentTime;if(H.v.paused||!H.vid)return;
var dt=t-H.wlast;H.wlast=t;if(dt>0&&dt<2){H.wsec+=dt;H.wacc+=dt;if(Date.now()-H.wlw>3000){var u=H.usage();u.s+=H.wacc;u.t=(u.t||0)+H.wacc;H.wacc=0;H.wlw=Date.now();H.ss('wt',u);if(H.lockCheck())return}}
if(H.wsec>=20){H.wsec=0;var g=H.game(),d=H.today();if(g.w[H.vid]===d)return;g.w[H.vid]=d;H.ss('game',g);H.dayMark();H.addPts(10);H.toast(H.T('مشاهدة ممتعة! +10 ⭐','Enjoy watching! +10 ⭐'))}}
H.rxUi = function rxUi(){var r=H.ls('rx',{})[H.vid]||{};H.$('rxb').innerHTML='';H.RX.forEach(function(e,i){var b=document.createElement('button');b.type='button';b.textContent=e+' '+(r[i]||0);
b.onclick=function(){var a=H.ls('rx',{});a[H.vid]=a[H.vid]||{};a[H.vid][i]=(a[H.vid][i]||0)+1;H.ss('rx',a);b.textContent=e+' '+a[H.vid][i];var q=b.getBoundingClientRect();H.fly(e,q.left+q.width/2,q.top,3);H.addPts(1,q.left,q.top);if(!(a[H.vid][i]%10))H.toast(H.T('جامد! \uD83D\uDE0E','Awesome! \uD83D\uDE0E'))};H.$('rxb').appendChild(b)})}
H.apply = function apply(){try{H.trBtn()}catch(e){}var e=H.lang==='en',b=document.body;b.dir=e?'ltr':'rtl';b.style.direction=e?'ltr':'rtl';
for(var k in H.I){var x=H.$(k);if(x)x.textContent=H.I[k][e?1:0]}
H.$('q').placeholder=H.T('ابحث عن كرتون (بالإنجليزية أفضل)...','Search cartoons...');H.$('rn').placeholder=H.T('تفاصيل (اختياري)','Details (optional)');
H.$('rm2').placeholder=H.T('بريدك (اختياري)','Your email (optional)');if(H.curPage)H.renderPage(H.curPage);H.$('lg').textContent=e?'عربي':'EN';
[].forEach.call(H.$('rr').options,function(o,i){o.textContent=H.RR[i][e?1:0]});
H.ARX=null;[].forEach.call(document.querySelectorAll('a.card[data-t]'),function(a){var h=a.querySelector('h3');if(h)h.textContent=H.arName(a.getAttribute('data-t'))});H.tabsTxt();H.moodsUi();H.extraUi();H.favUi();H.btn();H.ptsUi();H.$('msg').textContent=H.$('msg').textContent&&!H.$('grid').children.length?H.$('msg').textContent:'';try{H.x7Ui()}catch(x){}}
H.parseAss = function parseAss(t){var o=[];t.split(/\r?\n/).forEach(function(l){var m=/^Dialogue:\s*[^,]*,([^,]+),([^,]+),(?:[^,]*,){6}(.*)$/.exec(l);if(!m)return;var x=m[3].replace(/\{[^}]*\}/g,'').replace(/\\N/g,' ').trim();if(x)o.push({s:H.tn(m[1]),e:H.tn(m[2]),t:x})});return o}
H.bil = function bil(md){var t=H.vt.slice(0,70),a=H.langOf(H.vt,H.fl(md.language),H.fl(md.subject),H.fl(md.description)+' '+H.fl(md.collection),H.vid)==='a',c=H.lab(H.vt+' '+H.fl(md.subject)+' '+H.fl(md.creator));
if(H.lang==='en')return '<br>'+(a?'\uD83C\uDDF8\uD83C\uDDE6 Arabic':'\uD83C\uDDEC\uD83C\uDDE7 English')+' · '+H.esc(c)+'<br>Watch “'+H.esc(t)+'” — a classic cartoon from the global archive, best watched with children.';
return '<br>'+(a?'\uD83C\uDDF8\uD83C\uDDE6 عربي':'\uD83C\uDDEC\uD83C\uDDE7 إنجليزي')+' · '+H.esc(c)+'<br>شاهد «'+H.esc(t)+'» — كرتون قديم من الأرشيف العالمي، يُفضّل مشاهدته مع الأطفال.'}
H.accs = function accs(){return H.ls('accs',[])}
H.nowStr = function nowStr(){var d=new Date(),p=function(n){return(n<10?'0':'')+n};return d.getFullYear()+'-'+p(d.getMonth()+1)+'-'+p(d.getDate())+' '+p(d.getHours())+':'+p(d.getMinutes())+':'+p(d.getSeconds())}
H.regInfo = function regInfo(n,ag,id,ts,ck,ph){var g=H.game(),tz='',cn=navigator.connection||{};try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}
return 'الاسم: '+n+' | ID: '+(id||'')+' | العمر: '+(ag||'')+' | البلد: '+(ck||'')+' | الهاتف: '+(ph||'-')+' | وقت التسجيل: '+(ts||H.nowStr())+' | تاريخ: '+H.today()+' | لغة الواجهة: '+H.lang+'/'+H.clang+' | لغة المتصفح: '+(navigator.language||'')+' | شاشة: '+screen.width+'x'+screen.height+' | المنطقة: '+tz+' | الشبكة: '+(cn.effectiveType||'-')+' | النظام: '+(navigator.platform||'')+' | نقاط: '+g.p+' | مصدر: '+(document.referrer||'مباشر').slice(0,60)+' | أعضاء بالجهاز: '+H.accs().length}
H.me = function me(){var id=H.ls('me',''),r=null;H.accs().forEach(function(a){if(a.id===id)r=a});return r}
H.newId = function newId(){var l=H.accs(),id;do{id='SC-'+Date.now().toString(36).toUpperCase().slice(-5)+Math.random().toString(36).slice(2,6).toUpperCase()}while(l.some(function(a){return a.id===id}));return id}
H.nfol = function nfol(){return H.GFC==null?'…':H.GFC}
H.gfSet = function gfSet(n){n=+n;if(!(n>=0))return;H.GFC=n;H.ss('gfc',n);try{H.folUi()}catch(e){}var e=H.$('gfn2');if(e)e.textContent=n}
H.gfCall = function gfCall(p,cb){try{fetch(H.GFK+p,{signal:AbortSignal.timeout?AbortSignal.timeout(10000):undefined}).then(function(r){if(!p&&(r.status===400||r.status===404))return{count:0};if(!r.ok)throw 0;return r.json()}).then(function(d){var n=d&&(d.count!=null?d.count:d.Count);if(n==null)throw 0;H.gfSet(n);if(cb)cb(1)}).catch(function(){if(cb)cb(0)})}catch(x){if(cb)cb(0)}}
H.gfSync = function gfSync(){if(H.GFB)return;var a=H.accs().filter(function(x){return(x.f?1:0)!==(x.g?1:0)})[0];if(!a)return;H.GFB=1;var up=a.f?1:0;H.gfCall(up?'/up':'/down',function(ok){H.GFB=0;if(!ok)return;var l=H.accs();l.forEach(function(x){if(x.id===a.id)x.g=up});H.ss('accs',l);H.gfSync()})}
H.folUi = function folUi(){var m=H.me();H.$('fol').textContent=(m&&m.f)?H.T('✔ تتابع المدونة','✔ Following'):H.T('➕ متابعة المدونة','➕ Follow blog');
H.$('folc').textContent='\uD83D\uDC65 '+H.nfol()+' '+H.T('متابع','followers');H.$('accb').textContent='\uD83D\uDC64 '+(m?m.n.slice(0,10):H.T('دخول','Login'))}
H.toggleFol = function toggleFol(){var m=H.me();if(!m){H.toast(H.T('أنشئ حسابًا أولًا لتتابع المدونة','Create an account first to follow'));H.go('acc');return}
if(!m.a){H.toast(H.T('اكتب عمرك أولًا (إجباري)','Enter your age first (required)'));H.go('acc');return}var l=H.accs(),nf=m.f?0:1;l.forEach(function(a){if(a.id===m.id)a.f=nf});H.ss('accs',l);H.gfSync();H.sendRep(nf?'متابعة المدونة':'إلغاء المتابعة','member','','الاسم: '+m.n,'',m.id);H.folUi();if(H.curPage==='acc')H.renderPage('acc');H.toast(nf?H.T('تمت المتابعة ✔','Followed ✔'):H.T('أُلغيت المتابعة','Unfollowed'))}
H.polHd = function polHd(t){return '<h2>'+t+'</h2>'}
H.tabIdx = function tabIdx(n){for(var i=0;i<H.TABS.length;i++)if(H.TABS[i][0]===n)return i;return -1}
H.imgTag = function imgTag(id){return '<img loading="lazy" decoding="async" alt="" src="https://archive.org/services/img/'+encodeURIComponent(id)+'"/>'}
H.openTab = function openTab(i){try{H.$('msg').textContent=H.T('جاري التحميل...','Loading...');H.$('chips').children[i].click();}catch(er){H.toast('⚠ '+String(er&&er.message||er).slice(0,90))}}
})(window.__SHOOF=window.__SHOOF||{});
