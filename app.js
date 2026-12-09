(function(){
'use strict';
var C=window.C,T=C.texts,$=function(s){return document.querySelector(s)};
var START=new Date(2026,11,10),LAST_DAY=30,PAGES=604;
var store={};try{store=JSON.parse(localStorage.getItem('rajab1448')||'{}')}catch(e){}
function save(){try{localStorage.setItem('rajab1448',JSON.stringify(store))}catch(e){}}
function get(k,d){return store[k]===undefined?d:store[k]}
function set(k,v){store[k]=v;save()}
var AR='٠١٢٣٤٥٦٧٨٩';function ar(n){return String(n).replace(/\d/g,function(d){return AR[d]})}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function today(){var n=new Date();return new Date(n.getFullYear(),n.getMonth(),n.getDate())}
function dayIdx(){return Math.round((today()-START)/864e5)} // 0-based
function dayNo(){return Math.min(Math.max(dayIdx()+1,1),LAST_DAY)}
function weekOf(i){return i<0?0:Math.min(Math.floor(i/7),3)}
function iso(d){return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
var ICON={
plan:'<svg viewBox="0 0 24 24"><rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/></svg>',
duas:'<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
adhkar:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/></svg>',
quran:'<svg viewBox="0 0 24 24"><path d="M12 6c-2-1.5-5-2-8-1.6v13c3-.4 6 .1 8 1.6 2-1.5 5-2 8-1.6v-13C17 4 14 4.500 12 6zM12 6v13"/></svg>',
src:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.500v.1"/></svg>'};
var TABS=[['plan','الخطة'],['duas','الأدعية'],['adhkar','الأذكار'],['quran','ورد القرآن'],['src','المصادر']];
$('#tabs').innerHTML=TABS.map(function(t){return '<a href="#/'+t[0]+'" data-t="'+t[0]+'">'+ICON[t[0]]+'<span>'+t[1]+'</span></a>'}).join('');

function dua(d,badge){return '<article class="card"><p class="dua-title">'+esc(d.title)+(badge||'')+'</p><p class="dua-text">'+esc(d.text)+'</p>'+(d.meaning?'<p class="dua-meaning">'+esc(d.meaning)+'</p>':'')+'<p class="ref">'+esc(d.source)+'</p></article>'}
function grade(s){if(/فالإسناد ضعيف/.test(s))return ' <span class="badge w">إسناده ضعيف</span>';if(/مختلفون/.test(s))return ' <span class="badge d">مختلف فيه</span>';if(/القرآن الكريم/.test(s))return ' <span class="badge">قرآن</span>';return ' <span class="badge">ثابت</span>'}
var deferred=null;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();deferred=e;var b=$('#inst');if(b)b.hidden=false});
window.addEventListener('appinstalled',function(){deferred=null;var b=$('#inst');if(b)b.closest('.card').hidden=true});
function standalone(){return matchMedia('(display-mode: standalone)').matches||navigator.standalone}

function planView(){
  var i=dayIdx(),w=weekOf(i),d=dayNo(),before=i<0,after=i>=LAST_DAY;
  var status=before?'الشهر لسه ما بدأش. أول يوم الخميس ١٠ ديسمبر.':after?'الشهر خلص. تقبّل الله منك. كمّل على الأساس.':'النهاردة اليوم '+ar(d)+' من ٣٠، والأسبوع '+['الأول','الثاني','الثالث','الرابع'][w]+'.';
  var wk=C.weeks[w],key=iso(today()),done=get('chk:'+key,[]);
  var out='<h2>الخطة</h2><p class="lead">أربع أسابيع، وكل يوم حاجات صغيرة تتعمل.</p>';
  out+='<div class="card today"><h3>قائمة النهاردة</h3><p class="small">'+status+' التشيك بيتحفظ على موبايلك بس، وبيتصفّر كل يوم.</p>';
  wk.daily.forEach(function(t,j){out+='<label class="chk"><input type="checkbox" data-j="'+j+'"'+(done.indexOf(j)>-1?' checked':'')+'><span>'+esc(t)+'</span></label>'});
  out+='</div>';
  if(!standalone())out+='<div class="card note" id="instcard" hidden><h3>ثبّته على موبايلك</h3><p class="small">يفتح من الأيقونة زي أي تطبيق، وبيشتغل من غير نت بعد أول مرة. من قائمة كروم (النقط التلاتة) اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</p><button class="btn" id="inst" hidden>ثبّت التطبيق</button></div>';
  out+='<h2>'+T.beforeHeading+'</h2><div class="card"><p>'+esc(T.before1)+'</p><p>'+esc(T.before2)+'</p></div><p class="key">'+esc(T.key)+'</p><div class="card note"><h3>'+T.busyTitle+'</h3><p>'+esc(T.busy)+'</p></div>';
  out+='<h2>'+T.planHeading+'</h2><p class="lead">'+esc(T.planIntro)+'</p><div class="weeks">';
  C.weeks.forEach(function(x,k){var l=x.label.split(' · ');out+='<details class="wk"'+(k===w?' open':'')+'><summary><small>'+esc(l[0])+' · '+esc(l[1]||'')+'</small><b>'+esc(x.title)+'</b></summary><div class="in"><p>'+esc(x.goal)+'</p><h3>اللي تعمله كل يوم</h3><ul class="l">'+x.daily.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul><p>'+esc(x.add)+'</p><p class="key">'+esc(x.keep)+'</p></div></details>'});
  out+='</div><div class="card note"><h3>'+T.missTitle+'</h3><p>'+esc(T.miss)+'</p></div>';
  out+='<h2>'+T.dayHeading+'</h2><div class="card"><p class="small">'+esc(T.dayIntro)+'</p>'+T.dayRows.map(function(r){return '<div class="row"><div><b>'+esc(r[0])+'</b><span class="d">'+esc(r[1])+'</span></div><span class="v">'+esc(r[2])+'</span></div>'}).join('')+'</div>';
  out+='<h2>'+T.actsHeading+'</h2><div class="card">'+C.acts.map(function(a){return '<div class="row"><div><b>'+esc(a.name)+'</b><span class="d">'+esc(a.detail)+'</span></div></div>'}).join('')+'</div>';
  out+='<p class="small" style="text-align:center">'+esc(T.closing)+'</p>';
  return out;
}
function planAfter(){
  var b=$('#inst'),c=$('#instcard');
  if(c)c.hidden=false;
  if(b){b.hidden=!deferred;b.onclick=function(){if(!deferred)return;deferred.prompt();deferred.userChoice.then(function(){deferred=null;b.hidden=true})}}
  var key='chk:'+iso(today());
  document.querySelectorAll('.chk input').forEach(function(el){el.onchange=function(){var a=get(key,[]),j=+el.dataset.j,p=a.indexOf(j);if(el.checked&&p<0)a.push(j);if(!el.checked&&p>-1)a.splice(p,1);set(key,a)}});
}
function duasView(){return '<h2>أدعية الشهر</h2><p class="lead">'+esc(T.duasIntro)+'</p>'+C.monthDuas.map(function(d){return dua(d,grade(d.source))}).join('')}
function adhkarView(){return '<h2>الصباح والمساء</h2><p class="lead">'+esc(T.adhkarIntro)+'</p>'+C.morning.map(function(d){return dua(d,/القرآن الكريم/.test(d.source)?' <span class="badge">قرآن</span>':'')}).join('')}
function srcView(){
  return '<h2>'+T.neHeading+'</h2><p class="lead">'+esc(T.neIntro)+'</p><div class="card warn"><h3>'+T.neTitle+'</h3><ul class="l">'+T.ne.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul></div><p class="key">'+esc(T.neRule)+'</p>'+
  '<h2>المصادر</h2><div class="card"><ul class="l">'+T.sources.map(function(t){return '<li>'+esc(t)+'</li>'}).join('')+'</ul><p>تفصيل حكم صيام رجب في <a href="https://islamqa.info/ar/answers/75394" target="_blank" rel="noopener">فتوى إسلام سؤال وجواب ٧٥٣٩٤</a>.</p><p>وحكم تخصيص ليلة سبع وعشرين في <a href="https://islamqa.info/ar/answers/60288" target="_blank" rel="noopener">فتوى إسلام سؤال وجواب ٦٠٢٨٨</a>.</p></div>'+
  '<h2>نص المصحف</h2><div class="card"><p class="small">نص القرآن بالرسم العثماني من <a href="https://tanzil.net" target="_blank" rel="noopener">tanzil.net</a>، من غير أي تعديل. خط «أميري قرآن» وخط «نوتو نسخ» بترخيص SIL OFL.</p></div>'+
  '<h2>خصوصيتك</h2><div class="card note"><p>مافيش حساب، ولا قاعدة بيانات، ولا تتبع، ولا إعلانات. التطبيق ما بيبعتش أي حاجة لأي مكان. الحاجة الوحيدة اللي بتتحفظ هي مكانك في الورد، وتشيك قائمة اليوم، وحجم الخط، وبتتحفظ على موبايلك بس. لو مسحت بيانات الموقع من كروم، بتتمسح.</p></div>'+
  '<p class="small" style="text-align:center">'+esc(T.closing)+'</p>';
}

var Q=null,QP=null;
function loadQ(){if(Q)return Promise.resolve(Q);if(QP)return QP;var f=['qn.json'];for(var i=0;i<10;i++)f.push('q'+i+'.json');QP=Promise.all(f.map(function(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json()})})).then(function(a){Q={n:a[0],p:[].concat.apply([],a.slice(1))};if(Q.p.length!==PAGES)throw 0;return Q});QP.catch(function(){QP=null});return QP}
function pagesFor(d,pace){var s=(d-1)*pace+1,e=(pace===20&&d===LAST_DAY)?PAGES:d*pace;if(s>PAGES)return null;return [s,Math.min(e,PAGES)]}
function wirdView(){
  var pace=get('pace',1),sel=get('selDay',dayNo()),cur=dayNo(),dn=get('days',[]),last=get('last',0);
  var rng=pagesFor(sel,pace);
  var h='<h2>ورد القرآن</h2><p class="lead">ورد بسيط على تلاتين يوم. الخطة بتقول صفحة في اليوم، وتقدر تزوّد من هنا.</p>';
  h+='<div class="card"><h3>الورد في اليوم</h3><div class="btns" id="pace">'+[[1,'صفحة'],[2,'صفحتين'],[5,'٥ صفحات'],[20,'٢٠ (ختمة)']].map(function(p){return '<button class="btn '+(pace===p[0]?'':'s')+'" data-p="'+p[0]+'">'+p[1]+'</button>'}).join('')+'</div>';
  h+='<div class="days" id="days">';for(var i=1;i<=LAST_DAY;i++)h+='<button class="day'+(dn.indexOf(i)>-1?' done':'')+(i===cur&&dayIdx()>=0&&dayIdx()<LAST_DAY?' cur':'')+(i===sel?' sel':'')+'" data-d="'+i+'" aria-label="يوم '+ar(i)+'">'+ar(i)+'</button>';
  h+='</div><p class="small">الإطار الذهبي هو النهاردة. اضغط على يوم تشوف وردُه.</p></div>';
  if(rng){
    var ok=dn.indexOf(sel)>-1;
    h+='<div class="card note"><h3>ورد اليوم '+ar(sel)+'</h3><p>'+(rng[0]===rng[1]?'صفحة '+ar(rng[0]):'من صفحة '+ar(rng[0])+' إلى صفحة '+ar(rng[1]))+'</p><div class="btns"><a class="btn" href="#/quran/read/'+rng[0]+'">اقرأ الورد</a><button class="btn s" id="mark">'+(ok?'شيل علامة تم':'تم ✓')+'</button></div></div>';
  } else h+='<div class="card note"><p>الورد ده خلّص المصحف قبل اليوم ده. ما فيش حاجة النهاردة.</p></div>';
  h+='<div class="btns">'+(last?'<a class="btn s" href="#/quran/read/'+last+'">كمّل من صفحة '+ar(last)+'</a>':'')+'<a class="btn s" href="#/quran/read/'+(last||1)+'">افتح المصحف</a></div>';
  h+='<p class="priv">مكانك وعلامات «تم» بتتحفظ على موبايلك بس، ومابتتبعتش لأي حد.</p>';
  return h;
}
function wirdAfter(){
  document.querySelectorAll('#pace button').forEach(function(b){b.onclick=function(){set('pace',+b.dataset.p);render()}});
  document.querySelectorAll('#days .day').forEach(function(b){b.onclick=function(){set('selDay',+b.dataset.d);render()}});
  var m=$('#mark');if(m)m.onclick=function(){var dn=get('days',[]),s=get('selDay',dayNo()),p=dn.indexOf(s);if(p<0)dn.push(s);else dn.splice(p,1);set('days',dn);render()};
}
function readerView(p){
  p=Math.min(Math.max(p,1),PAGES);
  var h='<div class="btns" style="margin-top:0"><a class="btn s" href="#/quran">رجوع للورد</a><select id="sura" aria-label="السورة"><option value="">سورة...</option></select><input class="pg" id="pgin" type="number" inputmode="numeric" min="1" max="604" placeholder="صفحة" aria-label="رقم الصفحة" style="width:96px"></div><div id="rd" class="reader" style="--qs:'+get('qs',26)+'px"><p class="small">بيحمّل...</p></div><div class="rnav"><a class="btn" id="nx" href="#/quran/read/'+(p+1)+'"'+(p>=PAGES?' hidden':'')+'>التالية</a><span class="small" id="pgl"></span><a class="btn s" id="pv" href="#/quran/read/'+(p-1)+'"'+(p<=1?' hidden':'')+'>السابقة</a></div><div class="btns"><button class="btn s" id="fm">أ−</button><button class="btn s" id="fp">أ+</button><button class="btn s" id="mk" style="margin-inline-start:auto">علّم الصفحة تمت</button></div>';
  return h;
}
function readerAfter(p){
  p=Math.min(Math.max(p,1),PAGES);set('last',p);
  loadQ().then(function(q){
    var sel=$('#sura');if(!sel)return;
    var firstPage={};q.p.forEach(function(pg,i){pg.forEach(function(a){if(a[1]===1&&!firstPage[a[0]])firstPage[a[0]]=i+1})});
    sel.innerHTML='<option value="">سورة...</option>'+q.n.map(function(n,i){return '<option value="'+firstPage[i+1]+'">'+ar(i+1)+'. '+esc(n)+'</option>'}).join('');
    sel.onchange=function(){if(sel.value)location.hash='#/quran/read/'+sel.value};
    var html='';
    q.p[p-1].forEach(function(a){
      if(a[1]===1){html+='<div class="sura">سورة '+esc(q.n[a[0]-1])+'</div>';if(a[0]!==1&&a[0]!==9)html+='<div class="bism">بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ</div>'}
      html+=esc(a[2])+' <span class="n">﴿'+ar(a[1])+'﴾</span> ';
    });
    $('#rd').innerHTML=html;$('#pgl').textContent='صفحة '+ar(p)+' من '+ar(PAGES);
    window.scrollTo(0,0);
  },function(){var r=$('#rd');if(r)r.innerHTML='<p>النص ما اتحمّلش. افتح التطبيق مرة وانت على النت وهيتخزّن.</p>'});
  $('#fm').onclick=function(){var s=Math.max(20,get('qs',26)-2);set('qs',s);$('#rd').style.setProperty('--qs',s+'px')};
  $('#fp').onclick=function(){var s=Math.min(40,get('qs',26)+2);set('qs',s);$('#rd').style.setProperty('--qs',s+'px')};
  $('#pgin').onchange=function(){var v=parseInt(this.value,10);if(v>=1&&v<=PAGES)location.hash='#/quran/read/'+v};
  $('#mk').onclick=function(){set('last',p);this.textContent='اتحفظت ✓'};
}
var TITLES={plan:'خطة رجب ١٤٤٨',duas:'الأدعية',adhkar:'الأذكار',quran:'ورد القرآن',src:'المصادر'};
function render(){
  var h=location.hash.replace(/^#\/?/,'')||'plan',parts=h.split('/'),t=parts[0];
  if(!TITLES[t]){t='plan';parts=['plan']}
  var v=$('#view');
  document.querySelectorAll('.tabs a').forEach(function(a){if(a.dataset.t===t)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $('#ttl').textContent=TITLES[t];document.title=TITLES[t]+' · رجب ١٤٤٨';
  if(t==='plan'){v.innerHTML=planView();planAfter()}
  else if(t==='duas')v.innerHTML=duasView();
  else if(t==='adhkar')v.innerHTML=adhkarView();
  else if(t==='src')v.innerHTML=srcView();
  else if(t==='quran'){
    if(parts[1]==='read'){var p=parseInt(parts[2],10)||1;v.innerHTML=readerView(p);readerAfter(p)}
    else{v.innerHTML=wirdView();wirdAfter()}
  }
  if(!(t==='quran'&&parts[1]==='read'))window.scrollTo(0,0);
}
window.addEventListener('hashchange',render);
render();
if('serviceWorker' in navigator)window.addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){})});
})();
