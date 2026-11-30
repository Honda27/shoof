/* shoof hub8 module 12/12 */
(function(H){
H.LGAR = 'ابتثجحخدذرزسشصضطظعغفقكلمنهوي', H.LGEN = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
H.PG.la=function(){return H.FSD?H.lgHtml(true):H.lgLoad(true)};
H.PB.la=function(){H.lgGate(true,'la')};
H.PG.le=function(){return H.FSD?H.lgHtml(false):H.lgLoad(false)};
H.PB.le=function(){H.lgGate(false,'le')};
H.PG.hrt=function(){return '<h2>❤ '+H.T('أداة تصدير القلوب','Hearts export tool')+'</h2><div class="note">'+H.T('اكتب اسم حسابك في archive.org ثم اضغط استخراج. تُقرأ قائمة المفضلة العامة (fav-اسمك) ويظهر كل عمل: ✅ فيه فيديو يشتغل، ⚠ بدون فيديو. علّم 18+ على أي عمل يحتاج تحذير السن، ثم انسخ الناتج وابعته أو ألصقه في الثيم.','Enter your archive.org username and tap Export. Your public favorites list (fav-name) is read and each work is marked: ✅ playable video, ⚠ no video. Tick 18+ for any work needing the age warning, then copy the output.')+'</div><div style="display:grid;gap:7px"><input id="hu" dir="ltr" value="mohannad_hassan_honda_" autocomplete="off"/><button class="btn" id="hgo" type="button">'+H.T('استخراج','Export')+'</button><div class="msg" id="hst"></div><div id="hout"></div></div>'};
H.PB.hrt=function(){var rows=[];
function cp(t){if(navigator.clipboard&&navigator.clipboard.writeText)return navigator.clipboard.writeText(t).then(function(){H.toast(H.T('تم النسخ ✔','Copied ✔'))},function(){fb(t)});fb(t)}
function fb(t){var a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();try{document.execCommand('copy');H.toast(H.T('تم النسخ ✔','Copied ✔'))}catch(e){H.toast(H.T('انسخ من المربع يدويًا','Copy manually from the box'))}a.remove()}
function outs(){var ok=rows.filter(function(r){return r.ok});return{h:ok.map(function(r){return r.id+'|'+r.t}).join(';'),a:rows.filter(function(r){return r.a}).map(function(r){return r.id}).join(','),j:JSON.stringify(rows.map(function(r){return{id:r.id,title:r.t,type:r.m,lang:r.l,playable:r.ok,age18:r.a}}))}}
function view(){var o=H.$('hout'),n=rows.filter(function(r){return r.ok}).length;
o.innerHTML='<div class="note"><b>'+rows.length+'</b> '+H.T('عمل · ✅ ','works · ✅ ')+n+' · ⚠ '+(rows.length-n)+'</div><div class="more"><button class="btn" id="hc1" type="button">'+H.T('نسخ قائمة HEARTS','Copy HEARTS')+'</button> <button class="btn g" id="hc2" type="button">'+H.T('نسخ قائمة 18+','Copy 18+ list')+'</button> <button class="btn g" id="hc3" type="button">'+H.T('نسخ JSON للإرسال','Copy JSON to send')+'</button> <button class="btn g" id="hc4" type="button">CSV</button></div><div id="hl" style="display:grid;gap:4px;max-height:360px;overflow:auto"></div>';
var l=H.$('hl');rows.forEach(function(r){var d=document.createElement('label');d.style.cssText='display:flex;gap:8px;align-items:center;background:var(--glass);border-radius:10px;padding:5px 9px';d.innerHTML='<input type="checkbox" style="width:20px;height:20px"/><span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap" dir="auto">'+(r.ok?'✅ ':'⚠ ')+H.esc(r.t)+'</span><small>18+</small>';d.querySelector('input').checked=!!r.a;d.querySelector('input').onchange=function(){r.a=this.checked?1:0};l.appendChild(d)});
H.$('hc1').onclick=function(){cp(outs().h)};H.$('hc2').onclick=function(){cp(outs().a)};H.$('hc3').onclick=function(){cp(outs().j)};
H.$('hc4').onclick=function(){var c='\ufeffid,title,type,lang,playable,age18\n'+rows.map(function(r){return[r.id,'"'+r.t.replace(/"/g,'""')+'"',r.m,r.l,r.ok,r.a].join(',')}).join('\n');try{var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([c],{type:'text/csv'}));a.download='archive-hearts.csv';document.body.appendChild(a);a.click();a.remove()}catch(e){cp(c)}}}
H.$('hgo').onclick=function(){var u=H.$('hu').value.trim().replace(/^@/,'').replace(/^fav-/,'');if(!u){H.toast(H.T('اكتب اسم الحساب','Enter the username'));return}
rows=[];H.$('hout').innerHTML='';var pg=1,seenI={};
function step(){H.$('hst').textContent=H.T('جاري القراءة… ','Reading… ')+rows.length;
fetch('https://archive.org/advancedsearch.php?q='+encodeURIComponent('collection:"fav-'+u+'"')+'&fl%5B%5D=identifier&fl%5B%5D=title&fl%5B%5D=mediatype&fl%5B%5D=language&fl%5B%5D=format&rows=200&page='+pg+'&output=json').then(function(r){return r.json()}).then(function(d){var ds=((d&&d.response)||{}).docs||[];
ds.forEach(function(x){if(!x.identifier||seenI[x.identifier])return;seenI[x.identifier]=1;var f=[].concat(x.format||[]).join(','),t=String([].concat(x.title||x.identifier)[0]).replace(/[|;\r\n]+/g,' ').trim().slice(0,90);rows.push({id:x.identifier,t:t,m:[].concat(x.mediatype||[]).join('/'),l:[].concat(x.language||[]).join('/'),ok:/MPEG4|h\.264|WebM|Ogg Video|MPEG-4|M4V|512Kb/i.test(f)?1:0,a:H.HF18[x.identifier]?1:0})});
if(ds.length>=200&&pg<25){pg++;step();return}
H.$('hst').textContent=rows.length?'':H.T('لا توجد أعمال: تأكد من الاسم ومن أن قائمة المفضلة عامة.','Nothing found: check the name and that your favorites list is public.');if(rows.length)view()}).catch(function(){H.$('hst').textContent=H.T('تعذر الاتصال بأرشيف الإنترنت.','Could not reach the Internet Archive.')})}
step()}};
H.SK = '';
H.$('back').onclick=function(){if(H.lastView==='s'&&H.cur)location.hash='s='+H.SK;else H.go('home')};
H.$('sback').onclick=function(){H.go('home')};
window.addEventListener('hashchange',H.route);
H.route();
H.PTC = H.ls('ptc1',{}), H.PTQ = [], H.PTP = {}, H.PTN = 0, H.PTF = 0, H.PTON = H.ls('ptr','on')!=='off', H.PTT = 0, H.PTSEL = '.card h3,.card .ds,#wt';
(function(){var c=H.$('clng');if(c&&!H.$('bptr')){var b=document.createElement('button');b.type='button';b.className='chip';b.id='bptr';
b.onclick=function(){H.PTON=!H.PTON;H.ss('ptr',H.PTON?'on':'off');H.ptBtn();if(H.PTON)H.ptScan();else H.ptRestore();H.toast(H.PTON?H.T('ترجمة المحتوى إلى لغة الموقع: تعمل','Content translation: on'):H.T('ترجمة المحتوى: متوقفة (النص الأصلي)','Content translation: off (original text)'))};c.appendChild(b)}H.ptBtn()})();
H._apPT = H.apply;
H.apply=function(){var r=H._apPT.apply(this,arguments);try{H.ptBtn()}catch(e){}setTimeout(H.ptScan,80);setTimeout(H.ptScan,1000);return r};
if(window.MutationObserver){new MutationObserver(function(ms){var c=H.$('cc');if(c&&ms.every(function(m){return c.contains(m.target)}))return;clearTimeout(H.PTT);H.PTT=setTimeout(H.ptScan,400)}).observe(document.body,{childList:true,subtree:true})}
setInterval(function(){H.PTF=0;H.ptScan()},20000);
setTimeout(H.ptScan,600);
})(window.__SHOOF=window.__SHOOF||{});
