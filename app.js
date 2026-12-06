(function(){
var $=function(s,e){return (e||document).querySelector(s)};
var S=JSON.parse(localStorage.getItem('diwan')||'null')||{
 dark:false,
 posts:[
  {id:1,u:'سدرة',c:'#c4506a',t:'أهلاً بكم في ديوان. هذه تجربة بدون بيانات حقيقية.',l:12,cm:['مرحبا!','تجربة حلوة'],liked:false,at:'قبل ساعة'},
  {id:2,u:'زيتون',c:'#0e3b43',t:'فكرة: مجتمع واحد لكل الخدمات اليومية. شو رأيكم؟',l:7,cm:[],liked:false,at:'قبل 3 ساعات'}],
 follow:{},joined:{g1:true},
 msgs:{نور:[['them','مرحبا، كيف الحال؟']],سدرة:[['them','جاهزة للتجربة؟']]}
};
function save(){localStorage.setItem('diwan',JSON.stringify(S))}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
if(S.dark)document.body.classList.add('dark');
var tab='feed',openChat=null,view=$('#view');
var groups=[{id:'g1',n:'مبرمجو ديوان',m:128,k:'مجموعة'},{id:'g2',n:'أخبار وإعلانات',m:540,k:'قناة'},{id:'g3',n:'مطبخ وطبخ',m:76,k:'مجموعة'},{id:'g4',n:'سوق الحرفيين',m:93,k:'قناة'}];
var shops=[{n:'متجر الحرف',p:['صابون زيتون','تطريز يدوي','فخار'],o:3},{n:'مكتبة النور',p:['كتب','دفاتر'],o:1},{n:'مطبخ أم علي',p:['مربى','زعتر'],o:5}];
var flags=[['بث مباشر صوتي ومرئي','يحتاج خادم بث، غير متاح مجاناً'],['هدايا وأرباح افتراضية','بلا قيمة مالية، تجريبي'],['مدفوعات حقيقية','لا بطاقات ولا دفع'],['إعلانات وترويج','تجريبي فقط'],['ربط WhatsApp / SMS / بريد','يحتاج مفاتيح وموافقة منفصلة'],['مكالمات صوت وفيديو','يحتاج خادم WebRTC'],['واجهات API خارجية','معطلة']];
var T={
feed:function(){
 var h='<div class="hero"><h2 style="margin:0">أهلاً بك في ديوان</h2><div>مجتمع، رسائل، مجموعات ومتاجر في مكان واحد</div></div>';
 h+='<div class="card"><textarea id="np" rows="2" placeholder="شو في بالك؟ (يبقى على جهازك)"></textarea><div class="row sp" style="margin-top:8px"><span class="chip off">صور وفيديو: تجريبي</span><button class="btn" id="pub">نشر</button></div></div>';
 S.posts.forEach(function(p){h+='<div class="card"><div class="row"><div class="av" style="background:'+p.c+'">'+esc(p.u[0])+'</div><div><b>'+esc(p.u)+'</b><br><small style="color:var(--mute)">'+p.at+'</small></div></div><p>'+esc(p.t)+'</p>'+p.cm.map(function(c){return '<div style="font-size:14px;color:var(--mute)">▸ '+esc(c)+'</div>'}).join('')+'<div class="act"><button data-like="'+p.id+'" class="'+(p.liked?'on':'')+'">♥ '+p.l+'</button><button data-cm="'+p.id+'">تعليق</button><button data-sh="'+p.id+'">مشاركة</button><button data-fo="'+esc(p.u)+'">'+(S.follow[p.u]?'تتابعه ✓':'متابعة')+'</button></div></div>'});
 return h},
chat:function(){
 if(openChat){var m=S.msgs[openChat]||[];return '<div class="row sp"><button class="btn sec" id="back">رجوع</button><b>'+esc(openChat)+'</b><span class="chip off">مكالمة: تجريبي</span></div><div style="margin:10px 0;min-height:200px">'+m.map(function(x){return '<div class="bubble '+(x[0]==='me'?'me':'them')+'">'+esc(x[1])+'</div>'}).join('')+'</div><div class="row"><input type="text" id="mi" placeholder="اكتب رسالة"><button class="btn" id="send">إرسال</button></div>'}
 return '<h2>الرسائل</h2>'+Object.keys(S.msgs).map(function(k){var l=S.msgs[k];return '<div class="card row" data-oc="'+esc(k)+'"><div class="av" style="background:#1b6b74">'+esc(k[0])+'</div><div><b>'+esc(k)+'</b><br><small style="color:var(--mute)">'+esc(l[l.length-1][1])+'</small></div></div>'}).join('')+'<div class="card"><small>المحادثات الفورية والجماعية هنا محاكاة محلية، بلا خادم.</small></div>'},
groups:function(){
 return '<h2>المجموعات والقنوات</h2>'+groups.map(function(g){return '<div class="card row sp"><div><h3>'+g.n+'</h3><small style="color:var(--mute)">'+g.k+' · '+g.m+' عضو (مثال)</small></div><button class="btn '+(S.joined[g.id]?'sec':'')+'" data-jn="'+g.id+'">'+(S.joined[g.id]?'منضم ✓':'انضمام')+'</button></div>'}).join('')},
shops:function(){
 return '<h2>المتاجر</h2><div class="card"><span class="chip">تجريبي</span> كل مستخدم يمكنه إنشاء متجره. هنا نماذج بلا دفع.</div>'+shops.map(function(s){return '<div class="card"><div class="row sp"><h3>'+s.n+'</h3><span class="chip off">طلبات تجريبية: '+s.o+'</span></div><div>'+s.p.map(function(p){return '<span class="chip off" style="margin:2px">'+p+'</span>'}).join('')+'</div><div class="act"><button data-ord="1">طلب تجريبي</button><button disabled>ترويج (معطل)</button></div></div>'}).join('')},
more:function(){
 var likes=S.posts.reduce(function(a,p){return a+p.l},0),cms=S.posts.reduce(function(a,p){return a+p.cm.length},0);
 var h='<h2>الإحصائيات</h2><div class="grid"><div class="card stat"><b>'+S.posts.length+'</b>منشورات</div><div class="card stat"><b>'+likes+'</b>إعجابات</div><div class="card stat"><b>'+cms+'</b>تعليقات</div><div class="card stat"><b>0</b>أرباح (تجريبي)</div></div>';
 h+='<div class="card"><h3>نشاط الأسبوع (مثال)</h3>'+[60,35,80,50].map(function(v,i){return '<div class="row" style="margin:6px 0"><small style="width:50px">أسبوع '+(i+1)+'</small><div class="bar" style="flex:1"><span style="width:'+v+'%"></span></div></div>'}).join('')+'</div>';
 h+='<h2>لوحات الإدارة</h2><div class="card">'+['النظام','المستخدمون','المتاجر','المشرفون'].map(function(x){return '<div class="sw"><div>لوحة '+x+'<small>معاينة فقط</small></div><span class="chip off">تجريبي</span></div>'}).join('')+'</div>';
 h+='<h2>مفاتيح الميزات</h2><div class="card">'+flags.map(function(f){return '<div class="sw"><div>'+f[0]+'<small>'+f[1]+'</small></div><div class="toggle" title="معطل"></div></div>'}).join('')+'</div><div class="card"><small>التطبيقات الأصلية (Android وiOS) غير موجودة: هذا تطبيق ويب يُثبَّت من المتصفح. لا بيانات حقيقية ولا مفاتيح.</small><br><br><button class="btn sec" id="reset">مسح بيانات التجربة</button></div>';
 return h}
};
function render(){view.innerHTML=T[tab]();[].forEach.call(document.querySelectorAll('#tabs button'),function(b){b.classList.toggle('on',b.dataset.t===tab)})}
document.addEventListener('click',function(e){
 var b=e.target.closest('button,[data-oc]');if(!b)return;var d=b.dataset;
 if(d.t){tab=d.t;openChat=null;render();return}
 if(b.id==='themeBtn'){S.dark=!S.dark;document.body.classList.toggle('dark',S.dark);save();return}
 if(b.id==='pub'){var v=$('#np').value.trim();if(v){S.posts.unshift({id:Date.now(),u:'أنا',c:'#e8a33d',t:v,l:0,cm:[],liked:false,at:'الآن'});save();render()}return}
 if(d.like){var p=S.posts.filter(function(x){return x.id==d.like})[0];p.liked=!p.liked;p.l+=p.liked?1:-1;save();render();return}
 if(d.cm){var t=prompt('اكتب تعليقاً');if(t){S.posts.filter(function(x){return x.id==d.cm})[0].cm.push(t);save();render()}return}
 if(d.sh){alert('المشاركة تجريبية');return}
 if(d.fo){S.follow[d.fo]=!S.follow[d.fo];save();render();return}
 if(d.oc){openChat=d.oc;render();return}
 if(b.id==='back'){openChat=null;render();return}
 if(b.id==='send'){var i=$('#mi'),x=i.value.trim();if(x){S.msgs[openChat].push(['me',x]);save();render()}return}
 if(d.jn){S.joined[d.jn]=!S.joined[d.jn];save();render();return}
 if(d.ord){alert('طلب تجريبي، لا دفع ولا بيانات حقيقية');return}
 if(b.id==='reset'){localStorage.removeItem('diwan');location.reload()}
});
render();
})();
