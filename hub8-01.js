/* shoof hub8 module 1/12 */
(function(H){
H.gk = function gk(t){return H.na(t).replace(/s\d+\s*e\d+|season\s*\d+|episode\s*\d+|\bep\.?\s*\d+|\bpart\s*\d+|الحلقه?\s*\d+|الموسم\s*\d+|الجزء\s*\d+|\d+|[^a-z\u0621-\u064A ]+/g,' ').replace(/\s+/g,' ').trim().split(' ').slice(0,4).join(' ')}
H.grpBadge = function grpBadge(k){var c=H.GH[k],n=H.GRP[k].length;if(!c||!c.querySelector||n<2)return;var m=c.querySelector('small');if(!m)return;var s=m.querySelector('.gn');if(!s){s=document.createElement('span');s.className='gn lb';m.appendChild(s)}s.textContent='\uD83D\uDCFC '+n+H.T(' مقطع',' clips')}
H.grpUi = function grpUi(id){var k=H.IDK[id],a=k&&H.GRP[k],g=H.$('grp'),h=H.$('gh');g.innerHTML='';h.style.display='none';if(!a||a.length<2)return;h.style.display='block';h.textContent=H.T('\uD83D\uDCFC مقاطع هذا الكرتون ('+a.length+')','\uD83D\uDCFC Clips of this cartoon ('+a.length+')');a.forEach(function(x,i){if(H.DEAD[x.id])return;var b=document.createElement('button');b.type='button';b.className=x.id===id?'on':'';var _p=H.epParse(x.t);b.textContent=(_p.e?(_p.s?H.T('م','S')+_p.s+' ':'')+H.T('ح','E')+_p.e:(i+1))+'. '+H.arName(x.t).slice(0,30);b.onclick=function(){location.hash='w='+encodeURIComponent(x.id)};g.appendChild(b)})}
H.gridTally = function gridTally(){var g=H.$('grid'),a=g.querySelectorAll('.card[data-lg=a]').length,e=g.querySelectorAll('.card[data-lg=e]').length,b=g.querySelectorAll('.card[data-lg=b]').length;return{a:a+b,e:e+b,t:a+e+b}}
H.gridDone = function gridDone(){return !H.BUSY&&H.$('more').style.display==='none'&&!(H.cur&&H.cur.err)}
H.cntNums = function cntNums(){var c=H.gridTally(),k=(typeof H.cur!=='undefined'&&H.cur)?H.cur:null,v=k&&k.cn,dn=H.gridDone(),am=!!(k&&k.mm==='a');
if(k&&!k.st&&v){if(dn&&!am)return{a:c.a,e:c.e,t:c.t,pl:'',est:0};
var t=Math.max(v.t,c.t),a=v.a!=null?Math.max(v.a,c.a):c.a,e=v.e!=null?Math.max(v.e,c.e):c.e;
if(dn&&am&&v.a!=null){t=Math.max(t-(a-c.a),c.t);a=c.a}
return{a:a,e:e,t:t,pl:'',est:v.est}}
return{a:c.a,e:c.e,t:c.t,pl:dn?'':'+',est:0}}
H.sfCounts = function sfCounts(){var sf=H.$('sflt');if(sf.style.display==='none')return;var n=H.cntNums();[].forEach.call(sf.children,function(b){var k=b.getAttribute('data-f'),x=k==='a'?n.a:k==='e'?n.e:n.t;b.textContent=(k==='a'?H.T('عربي','Arabic'):k==='e'?'English':H.T('الكل','All'))+' · '+H.nfm(x)+(x&&n.pl?n.pl:'');b.style.display=''})}
H.msgCnt = function msgCnt(){var g=H.$('grid');if(H.cur&&H.cur.st)return g.getAttribute('data-f')||!g.children.length?'':String(H.gridTally().t)+(H.gridDone()?'':'+');return(g.getAttribute('data-f')||!(H.cur&&H.cur.nf!=null))?'':String(Math.max(H.cur.nf,g.children.length))}
H.msgRefresh = function msgRefresh(){var m=H.$('msg'),n=H.msgCnt();if(!n||!H.$('grid').children.length)return;if(m.textContent===''||/^(عدد|Cartoons|Clips)/.test(m.textContent))m.textContent=(H.cur.st?H.T('عدد الكرتون: ','Cartoons: '):H.T('عدد المقاطع: ','Clips: '))+n}
H.nfGet = function nfGet(t,u){if(t.f==='U'||t.fav)return;try{fetch(u.replace(/&rows=\d+/,'&rows=0'),{signal:AbortSignal.timeout?AbortSignal.timeout(15000):undefined}).then(function(r){return r.json()}).then(function(d){var n=d&&d.response&&d.response.numFound;if(n!=null&&t===H.cur){H.cur.nf=+n;try{H.sfCounts()}catch(x){}try{H.msgRefresh()}catch(x){}}}).catch(function(){})}catch(x){}}
H.sfEmpty = function sfEmpty(){var g=H.$('grid'),a=g.querySelectorAll('.card[data-lg=a]').length,e=g.querySelectorAll('.card[data-lg=e]').length,bc=g.querySelectorAll('.card[data-lg=b]').length,f=g.getAttribute('data-f');return(f&&!((f==='a'?a:e)+bc))?H.T('لا يوجد محتوى ناطق بهذه اللغة هنا. جرّب «الكل».','Nothing spoken in this language here. Try “All”.'):''}
H.adsLoad = function adsLoad(){setTimeout(H.probeCors,1200);if(!H.CFG.ADS_CLIENT)return;var go=function(){if(document.querySelector('script[src*="adsbygoogle.js"]'))return;var s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+H.CFG.ADS_CLIENT;document.head.appendChild(s)};if(document.readyState==='complete')setTimeout(go,H.CFG.ADS_DELAY);else addEventListener('load',function(){setTimeout(go,H.CFG.ADS_DELAY)})}
H.WTC = function WTC(){return document.body.classList.contains('wtc')}
H.late = function late(f,ms){var g=function(){if(H.WTC()){setTimeout(g,4000);return}f()};if(document.readyState==='complete')setTimeout(g,ms);else addEventListener('load',function(){setTimeout(g,ms)})}
H.esc = function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
H.ls = function ls(k,d){try{return JSON.parse(localStorage.getItem(k)||'')||d}catch(e){return d}}
H.ss = function ss(k,x){try{localStorage.setItem(k,JSON.stringify(x))}catch(e){}}
H.fl = function fl(x){return Array.isArray(x)?x.join(' '):String(x||'')}
H.strip = function strip(h){return H.fl(h).replace(/<[^>]*>/g,' ')}
H.fmt = function fmt(n){n=+n||0;return n>=1e6?(n/1e6).toFixed(1)+'M':n>=1e3?(n/1e3).toFixed(1)+'K':String(n)}
H.T = function T(a,b){return H.lang==='en'?b:a}
H.nz = function nz(s){return String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/[*_.\-]+/g,'').replace(/0/g,'o').replace(/[1!|]/g,'i').replace(/3/g,'e').replace(/[@4]/g,'a').replace(/[$5]/g,'s')}
H.okDoc = function okDoc(x){if(!x||!x.identifier)return false;
var m=H.fl(x.title)+' '+H.fl(x.subject)+' '+H.fl(x.creator)+' '+x.identifier;
if(H.BAD.test(m)||H.BADD.test(H.strip(x.description).slice(0,900)))return false;
if(/adult|hentai|ecchi|nsfw|erotic|xxx|porn|r18/i.test(H.fl(x.collection)))return false;
return true}
H.lab = function lab(t){for(var i=0;i<H.LB.length;i++){if(H.LB[i][0].test(t))return H.LB[i][1]}return '\uD83C\uDFAC كرتون'}
H.CALL = function CALL(){return H.ls('sl','all')==='all'}
H.isAr = function isAr(t,g){return /[\u0621-\u064A]/.test(t||'')||/arab|^ara/i.test(g||'')}
H.lok = function lok(t,g){if(H.CALL())return true;var ar=H.isAr(t,g);return H.clang==='a'?ar:!ar}
H.lokT = function lokT(t,ti,g,x){if(H.CALL())return true;var ar=(x?H.xlg(x):H.langOf(ti,g))==='a';return H.clang==='a'?ar:!ar}
H.safeList = function safeList(){if(H.CALL())return H.SAFE.slice();return H.SAFE.filter(function(s){var ar=/[\u0621-\u064A]/.test(s[1]);return H.clang==='a'?ar:(!ar||!!H.ENN[s[0]])})}
H.sname = function sname(s){return(H.clang==='e'&&!H.CALL()&&H.ENN[s[0]])||s[1]}
H.newOk = function newOk(x,k){var ti=H.fl(x.title),ds=H.strip(x.description).slice(0,400),sc=H.fl(x.subject)+' '+H.fl(x.collection),ev=k?sc+' '+ti:sc+' '+ti+' '+ds;
if(!/[A-Za-z\u0621-\u064A]{3,}/.test(ti))return false;
if(/#\w|subscribe|like,? ?share|follow me|source ig|my channel|patreon|support the artist|notifications/i.test(ti+' '+ds))return false;
if(ti.split(/\s+/).filter(function(w){return /^[0-9a-f]{2,4}$/i.test(w)&&/\d/.test(w)}).length>=3)return false;
if(H.GJ.test(ti+' '+H.fl(x.subject)+' '+ds))return false;
if(k&&H.NEWJ.test(ti+' '+ds))return false;
return H.EVR.test(ev)}
H.tileOk = function tileOk(x,t){if(!(t&&(t.n||t.k))||t.a||t.f==='U')return true;var f=H.fl(x.format);return /Item Tile|JPEG Thumb|Thumbnail/i.test(f)}
H.playOk = function playOk(x,t){var f=H.fl(x.format);if(!f)return false;return /MPEG4|h\.264|WebM|Ogg Video|MPEG-4|M4V|512Kb/i.test(f)||(!!(t&&t.a)&&/MP3|Ogg Vorbis|AAC|Opus|Flac/i.test(f))}
H.qcGet = function qcGet(k){var o=H.ls('qcache3',{}),e=o[k];return(e&&Date.now()-e.t<H.CFG.CACHE_HOURS*36e5)?e.d:null}
H.qcSet = function qcSet(k,docs){if(!docs||!docs.length)return;var o=H.ls('qcache3',{}),ks=Object.keys(o);if(ks.length>=12){ks.sort(function(a,b){return o[a].t-o[b].t});delete o[ks[0]]}
o[k]={t:Date.now(),d:docs.map(function(x){return{identifier:x.identifier,title:H.fl(x.title).slice(0,160),subject:H.fl(x.subject).slice(0,200),creator:H.fl(x.creator).slice(0,80),description:H.strip(x.description).slice(0,200),collection:H.fl(x.collection).slice(0,200),downloads:x.downloads,item_size:x.item_size,date:H.fl(x.date).slice(0,10),year:H.fl(x.year),language:H.fl(x.language).slice(0,40),format:(H.fl(x.format).match(/MPEG4|h\.264|WebM|Ogg Video|MPEG-4|M4V|512Kb|Item Tile|JPEG Thumb|Thumbnail|MP3|Ogg Vorbis|AAC|Opus|Flac/gi)||[]).filter(function(a,i,r){return r.indexOf(a)===i}).join(',')}})};H.ss('qcache3',o)}
H.cinemaOk = function cinemaOk(x){var col=H.fl(x.collection),ti=H.fl(x.title),su=H.fl(x.subject);if(!(H.CINC.test(col)||H.CINT.test(ti+' '+su)))return true;return H.ANI.test(ti+' '+su+' '+col.replace(H.CINR,'')+' '+x.identifier)||H.lab(ti)!=='\uD83C\uDFAC كرتون'}
H.grOk = function grOk(x,t){return !H.HORR.test(H.fl(x.title)+' '+H.fl(x.subject))}
H.toonGate = function toonGate(x,t){if(t&&(t.f==='s'||t.f==='U'||t.a))return true;if(H.SAFEID[x.identifier])return true;
var ev=H.fl(x.title)+' '+H.fl(x.subject)+' '+H.fl(x.collection)+' '+x.identifier+' '+H.fl(x.creator);
if(H.ANI.test(ev)||H.EVR.test(ev))return true;
if(!H.DREG)H.DREG=H.DICT.map(function(p){return H.na(p[0])}).concat(H.DICT.map(function(p){return String(p[1]).toLowerCase()})).filter(function(w){return w.length>3});
var n=H.na(ev);return H.DREG.some(function(w){return n.indexOf(w)>-1})}
H.cinOk = function cinOk(x){var y=parseInt(String(H.fl(x.date)||H.fl(x.year)).slice(0,4),10);if(!(y>=H.CFG.MOVIE_FROM))return false;return !H.EXPL.test(H.fl(x.title)+' '+H.fl(x.subject)+' '+H.strip(x.description).slice(0,300))}
H.sizeOk = function sizeOk(x){return x.item_size==null||x.item_size===''||+x.item_size>=100000}
H.ageOk = function ageOk(){return H.ls('age18',0)===1}
H.ageGate = function ageGate(ok,no){var o=document.createElement('div');o.className='ag';o.innerHTML='<div><h3>⚠️ '+H.T('تحذير: محتوى قد لا يناسب الأطفال','Warning: may not suit children')+'</h3><p>'+H.T('قد يحتوي على مشاهد مخيفة أو عنيفة. للكبار فقط (+18).','May contain scary or violent scenes. Adults only (18+).')+'</p><button class="btn" id="agy" type="button">'+H.T('أنا 18+ وأوافق','I am 18+ and agree')+'</button><button class="btn g" id="agn" type="button">'+H.T('رجوع','Back')+'</button></div>';document.body.appendChild(o);
o.querySelector('#agn').onclick=function(){o.remove();no()};o.querySelector('#agy').onclick=function(){var l=H.ls('lim',{m:0,pin:''});if(l.pin&&prompt(H.T('رمز الأهل:','Parent PIN:'))!==l.pin){H.toast(H.T('الرمز غير صحيح','Wrong PIN'));return}H.ss('age18',1);o.remove();ok()}}
H.probeCors = function probeCors(){var i=new Image();i.crossOrigin='anonymous';i.onload=function(){H.CORS=1};i.onerror=function(){H.CORS=0};i.src='https://archive.org/services/img/'+encodeURIComponent(H.SAFE[0][0])}
H.bwCover = function bwCover(im){var c=document.createElement('canvas');c.width=c.height=16;var x=c.getContext('2d');x.drawImage(im,0,0,16,16);var d=x.getImageData(0,0,16,16).data,g=0,l=0;for(var i=0;i<d.length;i+=4){l+=(d[i]+d[i+1]+d[i+2])/3;if(Math.max(d[i],d[i+1],d[i+2])-Math.min(d[i],d[i+1],d[i+2])<10)g++}l/=256;return g/256>.97&&l>45&&l<215}
H.skinCover = function skinCover(im){var c=document.createElement('canvas');c.width=c.height=32;var x=c.getContext('2d');x.drawImage(im,0,0,32,32);
var d=x.getImageData(0,0,32,32).data,n=0,k=0;for(var i=0;i<d.length;i+=4){var r=d[i],g=d[i+1],b=d[i+2],Y=.299*r+.587*g+.114*b,cb=128-.168736*r-.331264*g+.5*b,cr=128+.5*r-.418688*g-.081312*b;n++;if(Y>50&&cb>=77&&cb<=127&&cr>=137&&cr<=173)k++}return k/n>.42}
H.imgGuard = function imgGuard(a,t){var im=a.firstChild;if(!im||im.tagName!=='IMG')return;im.onerror=function(){if(im.getAttribute('crossorigin')){im.removeAttribute('crossorigin');im.src=im.src;return}a.style.display='none'};
if(im.getAttribute('crossorigin'))im.onload=function(){try{var id=decodeURIComponent((a.getAttribute('href')||'').slice(3));if(!H.SAFEID[id]&&(H.bwCover(im)||H.skinCover(im)))a.style.display='none'}catch(e){}}}
H.search = function search(t,pg,cb,fail){
if(t.f==='U'){fetch('https://archive.org/services/search/beta/page_production/?service_backend=metadata&user_query=&page='+pg+'&page_type=account_details&page_target='+encodeURIComponent(t.q)+'&hits_per_page='+H.ROWS+'&aggregations=false&sort=publicdate%3Adesc').then(function(r){return r.json()}).then(function(d){var h=(((d&&d.response&&d.response.body)||{}).hits||{}).hits||[],docs=h.map(function(x){var f=x.fields||{};return{item_size:f.item_size,identifier:H.fl(f.identifier),title:H.fl(f.title),subject:f.subject||'',creator:f.creator||'',description:f.description||'',collection:f.collection||'',downloads:f.downloads,language:f.language||'',mediatype:H.fl(f.mediatype),format:H.fl(f.format)}}).filter(function(x){return x.identifier&&(!x.mediatype||/movies|audio/.test(x.mediatype))&&H.playOk(x,t)});cb(docs.filter(function(x){return H.okDoc(x)&&H.cinemaOk(x)&&H.grOk(x,t)}),h.length)},fail);return}
var c=t.f==='c'||t.f==='s';
if(t.q&&!c&&H.BAD.test(t.q)){cb([],0);return}
var base=c?'collection:'+t.q:t.q;
var mk=function(lite){return 'https://archive.org/advancedsearch.php?q='+encodeURIComponent('('+base+') AND mediatype:('+(t.a?'movies OR audio':'movies')+')'+((c||lite)?'':H.NOT+(t.u?H.TOON:''))+(((t.lq&&H.$('grid').getAttribute('data-f')==='a')||t.pa)?' AND language:(Arabic OR ara)':''))+'&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=subject&fl%5B%5D=creator&fl%5B%5D=description&fl%5B%5D=collection&fl%5B%5D=downloads&fl%5B%5D=language&fl%5B%5D=format&fl%5B%5D=item_size&fl%5B%5D=date&fl%5B%5D=year'+(t.r?'':'&sort%5B%5D='+(t.n?'publicdate':'downloads')+'+desc')+'&rows='+(t.rw||H.ROWS)+'&page='+pg+'&output=json'};
var st={f:0,l:0};
var done=function(docs,lite){var out=docs.filter(function(x){return H.okDoc(x)&&!H.JUNK.test(H.fl(x.title))&&(!t.l||H.lokT(t,H.fl(x.title),H.fl(x.language),x))&&(!t.kw||H.kwOk(t.kw,x,t.st))&&H.playOk(x,t)&&H.tileOk(x,t)&&(t.cin?H.cinOk(x):H.cinemaOk(x)&&H.grOk(x,t)&&H.toonGate(x,t))&&H.sizeOk(x)&&(!t.w||H.newOk(x,t.k))&&(!lite||c||(!/feature_films|silent_films|film_noir|prelinger|classic_tv_commercials|adult_films/i.test(H.fl(x.collection))&&(!t.u||/cartoon|animat|anime|toon|كرتون|أنمي|disney|spongebob|mickey|jerry/i.test(H.fl(x.subject)+' '+H.fl(x.title)+' '+H.fl(x.collection)))))});if(t.kw)out.sort(function(a,b){return H.kwT(t.kw,b)-H.kwT(t.kw,a)});if(lite&&!out.length&&st.f===1)return 'wait';cb(out,docs.length)};
var u1=mk(false),hit=H.qcGet(u1);if(pg===1&&!t.nc)H.nfGet(t,u1);if(hit){done(hit,false);return}
var fin=false,lt=0;
var fail2=function(){if(fin)return;if(st.f===2&&st.l===2){fin=true;fail()}else if(st.f===2&&st.l===3){fin=true;cb([],0)}};
var run=function(u,ms,lite){fetch(u,{signal:AbortSignal.timeout?AbortSignal.timeout(ms):undefined}).then(function(r){return r.json()}).then(function(d){var docs=(d.response&&d.response.docs)||[];if(!lite&&!t.nc)H.qcSet(u1,docs);if(fin)return;var r;try{r=done(docs,lite)}catch(e){fin=true;clearTimeout(lt);cb([],0);return}if(r==='wait'){st.l=3;fail2();return}fin=true;clearTimeout(lt)}).catch(function(){if(lite)st.l=2;else{st.f=2;startLite()}fail2()})};
var startLite=function(){if(st.l)return;st.l=1;clearTimeout(lt);run(mk(true),12000,true)};
st.f=1;run(u1,H.CFG.FAIL_MS,false);lt=setTimeout(startLite,H.CFG.LITE_MS)}
H.nsp = function nsp(s){return H.na(s).replace(/[^\w\u0621-\u064A]/g,'')}
H.kwOk = function kwOk(kw,x,st){if(st){var g=' '+H.na(H.fl(x.title)+' '+String(x.identifier).replace(/[-_.]+/g,' ')).replace(/[^a-z0-9\u0621-\u064A]+/g,' ')+' ',g2=H.nsp(g);return kw.some(function(ws){return ws.every(function(w){w=w.replace(/[^a-z0-9\u0621-\u064A]+/g,'');if(!w)return true;if(/^[a-z0-9]+$/.test(w))return(w.length<=3?g.indexOf(' '+w+' ')>-1:g.indexOf(' '+w)>-1)||(w.length>5&&g2.indexOf(w)>-1);return g.indexOf(w)>-1})})}var h=H.na(H.fl(x.title)+' '+H.fl(x.subject)+' '+H.fl(x.creator)+' '+x.identifier),h2=H.nsp(h);return kw.some(function(ws){return ws.every(function(w){return h.indexOf(w)>-1||h2.indexOf(H.nsp(w))>-1})})}
H.kwT = function kwT(kw,x){var h=H.na(H.fl(x.title)),h2=H.nsp(h);return kw.some(function(ws){return ws.every(function(w){return h.indexOf(w)>-1||h2.indexOf(H.nsp(w))>-1})})?1:0}
H.fd = function fd(t){var l=H.lab(t).replace(/^\S+\s/,'');return H.T('حلقة ممتعة من '+l,'Fun episode · '+l)}
H.sd = function sd(x){var d=H.strip(x.description).replace(/&[a-z#0-9]+;/gi,' ').replace(/\s+/g,' ').trim();if(!d||H.BAD.test(d)||H.BADD.test(d))return '';return d.length>78?d.slice(0,75)+'…':d}
H.langOf = function langOf(t,g,s,e,id){t=t||'';s=s||'';e=e||'';id=id||'';
if(id&&H.SAFEAR[id])return 'a';
if(/[\u0621-\u064A]/.test(t)||/arab|^ara/i.test(g||''))return 'a';
if(!/[A-Za-z]{3}/.test(t)&&/[\u0621-\u064A]/.test(s))return 'a';
if(H.ARDUB.test(t+' '+s+' '+e+' '+id))return 'a';
if(((s+' '+e).match(/[\u0621-\u064A]/g)||[]).length>=12&&!H.NOTAR.test(t+' '+s+' '+e))return 'a';
return 'e'}
H.lgOf = function lgOf(id){return H.ENN[id]?'b':(H.SAFEAR[id]?'a':'e')}
H.sfn = function sfn(id,t){return H.SAFEAR[id]?H.SAFEMAP[id]:t}
H.xlg = function xlg(x){return H.langOf(H.fl(x.title),H.fl(x.language),H.fl(x.subject),H.fl(x.description)+' '+H.fl(x.collection),x.identifier)}
H.arName = function arName(t){return H.lang==='en'?H.enName(t):H.arName0(t)}
H.arName0 = function arName0(t){t=String(t||'');if(H.lang!=='ar'||/[ء-ي]/.test(t))return t;
 if(!H.ARX){var m={};H.DICT.forEach(function(p){var k=String(p[1]).toLowerCase();if(k.length>3&&!m[k])m[k]=p[0]});H.ARX=Object.keys(m).sort(function(a,b){return b.length-a.length}).map(function(k){return[new RegExp('(^|[^a-z0-9])'+k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![a-z0-9])','ig'),m[k]]})}
 var o=t;H.ARX.forEach(function(r){o=o.replace(r[0],function(_,p){return p+r[1]})});
 if(o!==t){o=o.replace(/\bS0*(\d{1,2})\s?E0*(\d{1,3})\b/gi,'م$1 ح$2').replace(/\b(cartoons?|episodes?|season|classic|complete|series|full|movie|part|the sailor|club|squarepants|and)\b/gi,function(w){var z=H.ARW[w.toLowerCase()];return z==null?w:z}).replace(/\s{2,}/g,' ').trim()}
 return o}
H.card = function card(id,t,m,d,lg){if(H.DEAD[id])return document.createDocumentFragment();var a=document.createElement('a');a.className='card';lg=lg||H.langOf(t,'','','',id);a.setAttribute('data-lg',lg);a.setAttribute('data-t',t);a.href='#w='+encodeURIComponent(id);d=d||H.fd(t);
a.innerHTML='<img '+(H.CORS===1?'crossorigin="anonymous" ':'')+'loading="lazy" decoding="async" fetchpriority="low" width="160" height="98" alt="" src="https://archive.org/services/img/'+encodeURIComponent(id)+'"/><h3 dir="auto">'+H.esc(H.arName(t))+'</h3><p class="ds" dir="auto">'+H.esc(d)+'</p><small><span class="lb">'+(lg==='a'?'عربي':lg==='b'?'عربي/EN':'EN')+'</span><span dir="auto">'+H.esc(H.lab(t))+'</span>'+H.esc(m?' · \uD83D\uDC41 '+m:'')+'</small>';H.imgGuard(a,t);a.addEventListener('pointerdown',function(){H.meta(id).catch(function(){})},{passive:true});return a}
H.fin = function fin(n){var g=H.$('grid'),fb=0;if(!g.children.length&&n<H.ROWS&&!H.cur.fav){fb=1;H.safeList().forEach(function(s){H.seen[s[0]]=1;g.appendChild(H.card(s[0],H.sname(s),''))})}
try{H.sfCounts()}catch(e){}try{H.scnUi()}catch(e){}var _cx=H.sfEmpty();H.$('msg').textContent=_cx?_cx:!g.children.length?'':fb&&H.cur.st?H.T('اقتراحات قريبة من بحثك','Suggestions close to your search'):(H.msgCnt()?(H.cur.st?H.T('عدد الكرتون: ','Cartoons: '):H.T('عدد المقاطع: ','Clips: '))+H.msgCnt():'')}
H.fillReset = function fillReset(){if(H.cur){H.cur.g0=H.$('grid').children.length;H.cur.tr=0}}
H.loadMore = function loadMore(){if(!H.cur)return;H.fillReset();H.load()}
H.load = function load(){
if(!H.cur)return;var my=++H.rid;H.BUSY=1;H.BUSYT=Date.now();H.cur.err=0;
if(H.page===1&&!H.cur.p1){H.cur.p1=1;if(H.cur.pre){H.cur.pre.forEach(function(id){var z=H.SAFE.filter(function(q){return q[0]===id})[0];if(z){H.seen[id]=1;H.$('grid').appendChild(H.card(id,H.sname(z),''))}})}
if(H.cur.f==='s'){H.SAFE.forEach(function(s){H.seen[s[0]]=1;H.$('grid').appendChild(H.card(s[0],H.sname(s),'',undefined,H.lgOf(s[0])))})}
try{H.favMatch(H.cur)}catch(e){}}
H.$('msg').textContent=H.$('grid').children.length?'':H.T('جاري التحميل...','Loading...');H.$('more').style.display='none';
H.search(H.cur,H.page,function(d,n){if(my!==H.rid)return;H.cur.en=0;
d.forEach(function(x){if(H.seen[x.identifier])return;H.seen[x.identifier]=1;var ti=H.sfn(x.identifier,H.fl(x.title)||x.identifier),lg=H.xlg(x),k=H.cur.st?lg+'|'+H.gk(ti):'';
if(k&&H.GRP[k]){H.GRP[k].push({id:x.identifier,t:ti});H.IDK[x.identifier]=k;try{H.grpBadge(k)}catch(e){}return}
var c=H.card(x.identifier,ti,x.downloads?H.fmt(x.downloads):'',H.sd(x),lg);H.$('grid').appendChild(c);if(k){H.GRP[k]=[{id:x.identifier,t:ti}];H.IDK[x.identifier]=k;H.GH[k]=c}});
H.page++;H.cur.tr=(H.cur.tr||0)+1;if(n>=H.ROWS&&(H.$('grid').children.length-(H.cur.g0||0))<Math.ceil(H.ROWS/2)&&H.cur.tr<9){H.load();return}
var _g=H.$('grid'),_fa=_g.getAttribute('data-f')==='a';
if(H.cur.pa){H.cur.pa=0;H.page=H.cur.pp||H.page;H.cur.dry=0;H.BUSY=0;H.fin(n);H.$('more').style.display=H.cur.pm?'':'none';return}
if(!H.cur.lq&&!H.cur.fav&&H.cur.f!=='s'&&(_fa||(H.cur.st&&!H.cur.pdone))&&!_g.querySelector('.card[data-lg=a],.card[data-lg=b]')){if(_fa){H.cur.lq=1;H.page=1;H.cur.tr=0;H.cur.g0=_g.children.length;H.BUSY=0;H.$('msg').textContent=H.T('جاري البحث عن المحتوى العربي...','Searching Arabic content...');H.load();return}H.cur.pdone=1;H.cur.pa=1;H.cur.pp=H.page;H.cur.pm=n>=H.ROWS;H.page=1;H.cur.tr=0;H.cur.g0=_g.children.length;H.BUSY=0;H.load();return}H.cur.dry=(H.$('grid').children.length<=(H.cur.g0||0))?(H.cur.dry||0)+1:0;H.BUSY=0;H.fin(n);H.$('more').style.display=n>=H.ROWS?'':'none'},
function(){if(my!==H.rid)return;H.BUSY=0;H.cur.err=1;H.$('more').style.display='';var _c=H.cur;H.cur.en=(H.cur.en||0)+1;if(H.cur.en<=3)setTimeout(function(){if(H.cur===_c&&_c.err&&!H.BUSY)H.loadMore()},4000*H.cur.en);var g=H.$('grid');if(!g.children.length&&!H.cur.fav)H.safeList().forEach(function(s){H.seen[s[0]]=1;g.appendChild(H.card(s[0],H.sname(s),''))});H.$('msg').textContent=g.children.length?'':H.T('تعذر الاتصال الآن، حاول لاحقًا.','Connection problem, try again later.')})}
H.pick = function pick(t,b){if(b&&t.l)t=Object.assign({},t,{l:0});if((t.adult||t.cin)&&!H.ageOk()){H.ageGate(function(){H.pick(t,b)},function(){H.go('home')});return}H.SK=(b&&t.ix!=null)?String(t.ix):'q.'+encodeURIComponent(H.$('q').value);H.secOpen(b?b.textContent:H.T('\uD83D\uDD0E نتائج: ','\uD83D\uDD0E Results: ')+H.$('q').value);if(b){var _p=H.ls('sl','all');H.$('sflt').style.display='flex';[].forEach.call(H.$('sflt').children,function(x){var k=x.getAttribute('data-f');x.textContent=k==='a'?H.T('عربي','Arabic'):k==='e'?'English':H.T('الكل','All')});H.sfSet(_p==='a'||_p==='e'?_p:'')}H.cur=t;H.page=1;if(H.$('grid').getAttribute('data-f')==='a'&&!t.fav&&t.f!=='s'&&t.f!=='U'){t.mm='a';t.lq=1}H.seen=Object.assign({},H.DEAD);H.rid++;H.ROWS=t.st?H.CFG.SEARCH_ROWS:H.CFG.ROWS;H.GRP={};H.GH={};H.IDK={};H.$('grid').innerHTML='';
[].forEach.call(H.$('chips').children,function(c){c.className='chip'+(c===b?' on':'')});
if(t.fav){var l=H.ls('fav',[]);H.$('msg').textContent=l.length?'':H.T('لا يوجد شيء هنا بعد.','Nothing here yet.');l.forEach(function(x){H.$('grid').appendChild(H.card(x.id,x.t,''))});H.$('more').style.display='none';return}
H.cntStart(t);H.load()}
H.autoKw = function autoKw(){return}
H.cl = function cl(s){try{return s.replace(/^[^\p{L}\p{N}"(]+/u,'')}catch(e){return s}}
H.tabsTxt = function tabsTxt(){[].forEach.call(H.$('chips').children,function(b,i){b.textContent=H.cl(H.lang==='en'?H.TABS[i][1]:H.TABS[i][0]);b.style.display=(!H.TABS[i].H&&(H.CALL()||H.TABS[i].L==='b'||H.TABS[i].L===H.clang))?'':'none'});
[].forEach.call(H.$('clng').children,function(b){b.className='chip'+(b.getAttribute('data-l')===(H.lang==='en'?'e':'a')?' on':'')})}
H.keepChip = function keepChip(){if(!/^#s=/.test(location.hash))return;var c=H.cur&&H.cur.ix!=null?H.$('chips').children[H.cur.ix]:null;if(c&&c.style.display!=='none')c.click();else H.firstChip()}
H.firstChip = function firstChip(){var c=[].filter.call(H.$('chips').children,function(b){return b.style.display!=='none'})[0];if(c)c.click()}
H.needMore = function needMore(){var m=H.$('more'),sc=H.$('sec');return !!(H.cur&&m&&sc&&m.style.display!=='none'&&sc.style.display!=='none'&&!document.hidden&&!H.cur.err&&!(H.cur.dry>=2)&&!(H.BUSY&&Date.now()-H.BUSYT<30000)&&m.getBoundingClientRect().top<innerHeight*2.5)}
H.autoFill = function autoFill(){clearTimeout(H.afT);H.afT=setTimeout(function(){try{if(H.needMore())H.loadMore()}catch(e){}},50)}
H.swMode = function swMode(mm){if(!H.cur||H.cur.fav||H.cur.f==='s'||H.cur.f==='U')return;var o=H.cur.mm||'n';if(o===mm){H.autoFill();return}
H.cur.pgm=H.cur.pgm||{};H.cur.mdis=H.cur.mdis||{};H.cur.pgm[o]=H.page;H.cur.mdis[o]=H.$('more').style.display;H.cur.mm=mm;H.cur.lq=mm==='a'?1:0;H.rid++;H.BUSY=0;H.cur.err=0;H.cur.dry=0;H.cur.tr=0;H.cur.g0=H.$('grid').children.length;
if(H.cur.pgm[mm]==null){H.page=1;H.$('more').style.display='';H.load();return}
H.page=H.cur.pgm[mm];H.$('more').style.display=H.cur.mdis[mm]||'';H.autoFill()}
H.na = function na(s){return String(s||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي')}
H.doSearch = function doSearch(raw,vs0){
var n=H.na(raw),vs=vs0.slice();
H.DICT.forEach(function(p){var x=H.na(p[0]),y=p[1].toLowerCase();if(n.indexOf(x)>-1||(n.length>2&&x.indexOf(n)>-1))vs.push(p[1]);if(n.indexOf(y)>-1||(n.length>2&&y.indexOf(n)>-1))vs.push(p[0])});
vs=vs.filter(function(x,i,r){return r.indexOf(x)===i}).slice(0,6);
var q=vs.map(function(v){var m=v.split(' ').slice(0,6).map(function(w){return'"'+w+'"'}).join(' AND ');return '(title:('+m+'))'}).join(' OR ');
var rel=/quran|قران|prophet|انبياء|ramadan|رمضان|islam|اسلام|اناشيد|nasheed|salah|صلاه|اذكار/i.test(n+' '+vs.join(' ').toLowerCase());
[].forEach.call(H.$('chips').children,function(c){c.className='chip'});
H.pick({q:q,st:1,u:rel?0:1,a:rel,r:0,w:!rel,f:'',kw:vs.map(function(v){return H.na(v).split(' ').filter(Boolean)})},null)}
H.sfSet = function sfSet(f){H.$('grid').setAttribute('data-f',f);[].forEach.call(H.$('sflt').children,function(b){b.className='chip'+(b.getAttribute('data-f')===f?' on':'')})}
H.setCL = function setCL(p){H.ss('sl',p);H.clang=(p==='a'||p==='e')?p:(H.lang==='en'?'e':'a');H.ss('clang',H.clang);H.tabsTxt();H.slUi();H.rowsUi();H.stripUi();
if(H.cur&&(H.cur.st||H.$('sec').style.display!=='none')){H.sfSet(p==='all'?'':p);try{H.sfCounts()}catch(e){}H.swMode(p==='a'?'a':'n')}
else if(/^#s=/.test(location.hash)&&H.cur&&H.cur.ix!=null){var c=H.$('chips').children[H.cur.ix];if(c&&c.style.display!=='none')c.click();else H.firstChip()}
try{H.lgGo()}catch(e){}H.toast(p==='a'?H.T('✔ المحتوى الناطق بالعربية','✔ Arabic-spoken content'):p==='e'?H.T('✔ المحتوى الناطق بالإنجليزية','✔ English-spoken content'):H.T('✔ كل المحتوى','✔ All content'))}
H.cc = function cc(t){H.$('cc').innerHTML=t?'<span dir="auto">'+H.esc(t)+'</span>':''}
H.dl = function dl(id,n){return'https://archive.org/download/'+encodeURIComponent(id)+'/'+n.split('/').map(encodeURIComponent).join('/')}
})(window.__SHOOF=window.__SHOOF||{});
