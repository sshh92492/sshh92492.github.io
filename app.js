(function(){
"use strict";
var KEY="cvbuilder.v1";
var UI={
ar:{app:"صانع السيرة الذاتية",content:"البيانات",design:"التصميم",preview:"المعاينة",saved:"اتحفظ تلقائيًا على جهازك",pdf:"تحميل PDF",
personal:"البيانات الشخصية",name:"الاسم الكامل",title:"المسمى الوظيفي",email:"البريد الإلكتروني",phone:"رقم الموبايل",city:"المدينة / الدولة",link:"رابط (LinkedIn أو موقع)",summary:"نبذة مختصرة",
exp:"الخبرات",edu:"التعليم",cert:"كورسات وشهادات",skills:"المهارات (افصل بينها بفاصلة)",langs:"اللغات (مثال: العربية - الأم، English - جيد)",
role:"الوظيفة",org:"الشركة",from:"من",to:"إلى",desc:"الوصف (كل سطر نقطة)",deg:"الشهادة / التخصص",school:"الجامعة / المدرسة",cname:"اسم الكورس أو الشهادة",cyear:"الجهة / السنة",
add:"+ إضافة",del:"حذف",up:"▲",down:"▼",tpl:"القالب",color:"اللون",font:"الخط",size:"حجم الخط",cvlang:"لغة السيرة الذاتية",uilang:"English",
classic:"كلاسيك",modern:"مودرن",minimal:"بسيط",bold:"عنوان ملوّن",ar:"عربي",en:"English",
backup:"نسخة احتياطية",exportj:"حفظ نسخة (ملف)",importj:"استرجاع من ملف",example:"تحميل مثال",reset:"مسح كل البيانات",
confirmReset:"متأكد؟ كل البيانات هتتمسح من الجهاز.",confirmEx:"المثال هيستبدل البيانات الحالية. متأكد؟",
hintT:"تحميل الـPDF",hintB:"هتفتح شاشة الطباعة. اختار «حفظ كـ PDF» (Save as PDF) من الوجهة، وبعدين اضغط تحميل. لو فاتح الموقع من جوه واتساب أو تطبيق تاني، افتحه من كروم.",ok:"تمام",
note:"بياناتك محفوظة على موبايلك بس. لو مسحت بيانات المتصفح هتضيع، فاحفظ نسخة احتياطية.",
f1:"عن الموقع",f2:"سياسة الخصوصية",fSans:"Tajawal (عصري)",fSerif:"Amiri (كلاسيكي)",fSys:"خط النظام",fSysS:"خط النظام (سيريف)",
p_empty:"ابدأ بكتابة بياناتك وهتشوفها هنا فورًا.",impErr:"الملف مش صالح."},
en:{app:"CV Builder",content:"Content",design:"Design",preview:"Preview",saved:"Saved automatically on this device",pdf:"Download PDF",
personal:"Personal details",name:"Full name",title:"Job title",email:"Email",phone:"Phone",city:"City / Country",link:"Link (LinkedIn or website)",summary:"Summary",
exp:"Experience",edu:"Education",cert:"Courses & certificates",skills:"Skills (separate with commas)",langs:"Languages (e.g. Arabic - native, English - fluent)",
role:"Job title",org:"Company",from:"From",to:"To",desc:"Description (one bullet per line)",deg:"Degree / major",school:"University / school",cname:"Course or certificate",cyear:"Issuer / year",
add:"+ Add",del:"Delete",up:"▲",down:"▼",tpl:"Template",color:"Colour",font:"Font",size:"Font size",cvlang:"CV language",uilang:"عربي",
classic:"Classic",modern:"Modern",minimal:"Minimal",bold:"Colour header",ar:"عربي",en:"English",
backup:"Backup",exportj:"Save backup file",importj:"Restore from file",example:"Load example",reset:"Erase all data",
confirmReset:"Sure? All data will be erased from this device.",confirmEx:"The example replaces your current data. Sure?",
hintT:"Download PDF",hintB:"The print screen will open. Choose \"Save as PDF\" as the destination, then tap Save. If you opened this site inside WhatsApp or another app, open it in Chrome instead.",ok:"OK",
note:"Your data is stored on this phone only. Clearing browser data erases it, so keep a backup file.",
f1:"About",f2:"Privacy policy",fSans:"Tajawal (modern)",fSerif:"Amiri (classic)",fSys:"System font",fSysS:"System serif",
p_empty:"Start typing and your CV appears here instantly.",impErr:"Invalid file."}
};
var H={
ar:{summary:"نبذة",exp:"الخبرات العملية",edu:"التعليم",cert:"الكورسات والشهادات",skills:"المهارات",langs:"اللغات",present:"حتى الآن"},
en:{summary:"Summary",exp:"Work Experience",edu:"Education",cert:"Courses & Certificates",skills:"Skills",langs:"Languages",present:"Present"}};
var FONTS={sans:'Tajawal,Arial,sans-serif',serif:'Amiri,"Times New Roman",serif',sys:'Tahoma,Arial,Helvetica,sans-serif',syss:'Georgia,"Times New Roman",serif'};
var COLORS=["#1f4e79","#0b6e4f","#7a1f3d","#222222","#b45309","#5b3fa0"];
function blank(){return{ui:"ar",lang:"ar",tpl:"classic",color:"#1f4e79",font:"sans",fs:10.5,
p:{name:"",title:"",email:"",phone:"",city:"",link:"",summary:""},exp:[],edu:[],cert:[],skills:"",langs:""};}
var S=load();
function load(){try{var r=localStorage.getItem(KEY);if(r){var o=JSON.parse(r);return merge(blank(),o);}}catch(e){}return blank();}
function merge(b,o){for(var k in o){if(k==="p")b.p=Object.assign(b.p,o.p);else b[k]=o[k];}
 ["exp","edu","cert"].forEach(function(k){if(!Array.isArray(b[k]))b[k]=[];});return b;}
var saveMsg="",tm;
function save(){clearTimeout(tm);tm=setTimeout(function(){try{localStorage.setItem(KEY,JSON.stringify(S));setMsg("ok");}catch(e){setMsg("err");}},300);}
function setMsg(s){var el=document.getElementById("status");if(!el)return;el.textContent=s==="ok"?"✓ "+UI[S.ui].saved:"⚠ "+(S.ui==="ar"?"تعذر الحفظ (التخزين ممنوع أو ممتلئ)":"Could not save (storage blocked or full)");}
function $(id){return document.getElementById(id);}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var T=function(k){return UI[S.ui][k];};
var LISTS={exp:[["role","role"],["org","org"],["from","from","h"],["to","to","h"],["desc","desc","t"]],
 edu:[["deg","deg"],["school","school"],["from","from","h"],["to","to","h"],["desc","desc","t"]],
 cert:[["name","cname"],["org","cyear"]]};
function fld(label,attr,val,type,tag){
 if(tag==="t")return '<label>'+esc(label)+'</label><textarea '+attr+'>'+esc(val)+'</textarea>';
 return '<label>'+esc(label)+'</label><input type="'+(type||"text")+'" '+attr+' value="'+esc(val)+'" autocomplete="off">';}
function formHTML(){
 var h='<div class="card"><h2>'+T("personal")+'</h2>';
 h+=fld(T("name"),'data-k="name"',S.p.name)+fld(T("title"),'data-k="title"',S.p.title);
 h+='<div class="row2"><div>'+fld(T("email"),'data-k="email" inputmode="email" dir="ltr"',S.p.email,"email")+'</div><div>'+fld(T("phone"),'data-k="phone" inputmode="tel" dir="ltr"',S.p.phone,"tel")+'</div></div>';
 h+=fld(T("city"),'data-k="city"',S.p.city)+fld(T("link"),'data-k="link" dir="ltr"',S.p.link);
 h+=fld(T("summary"),'data-k="summary"',S.p.summary,0,"t")+'</div>';
 ["exp","edu","cert"].forEach(function(l){
  h+='<div class="card"><h2>'+T(l)+'</h2>';
  S[l].forEach(function(it,i){
   h+='<div class="entry">';var pair=false;
   LISTS[l].forEach(function(f,fi){
    var a='data-l="'+l+'" data-i="'+i+'" data-f="'+f[0]+'"';
    if(f[2]==="h"){ if(!pair){h+='<div class="row2">';pair=true;} h+='<div>'+fld(T(f[1]),a,it[f[0]])+'</div>'; if(f[0]==="to"){h+='</div>';pair=false;} }
    else h+=fld(T(f[1]),a,it[f[0]],0,f[2]);
   });
   h+='<div class="acts"><button type="button" class="btn sm" data-act="up" data-l="'+l+'" data-i="'+i+'">'+T("up")+'</button><button type="button" class="btn sm" data-act="down" data-l="'+l+'" data-i="'+i+'">'+T("down")+'</button><button type="button" class="btn sm danger" data-act="del" data-l="'+l+'" data-i="'+i+'">'+T("del")+'</button></div></div>';
  });
  h+='<button type="button" class="btn" data-act="add" data-l="'+l+'">'+T("add")+'</button></div>';
 });
 h+='<div class="card"><h2>'+T("skills").split(" (")[0]+'</h2>'+fld(T("skills"),'data-k="skills"',S.skills,0,"t")+'</div>';
 h+='<div class="card"><h2>'+T("langs").split(" (")[0]+'</h2>'+fld(T("langs"),'data-k="langs"',S.langs,0,"t")+'</div>';
 return h;}
function designHTML(){
 var h='<div class="card"><h2>'+T("cvlang")+'</h2><div class="tpls">'+["ar","en"].map(function(l){return '<button type="button" data-set="lang" data-v="'+l+'" aria-pressed="'+(S.lang===l)+'">'+T(l)+'</button>';}).join("")+'</div></div>';
 h+='<div class="card"><h2>'+T("tpl")+'</h2><div class="tpls">'+["classic","modern","minimal","bold"].map(function(l){return '<button type="button" data-set="tpl" data-v="'+l+'" aria-pressed="'+(S.tpl===l)+'">'+T(l)+'</button>';}).join("")+'</div></div>';
 h+='<div class="card"><h2>'+T("color")+'</h2><div class="sw">'+COLORS.map(function(c){return '<button type="button" aria-label="'+c+'" style="background:'+c+'" data-set="color" data-v="'+c+'" aria-pressed="'+(S.color===c)+'"></button>';}).join("")+'</div><input type="color" id="colorIn" value="'+S.color+'" aria-label="'+T("color")+'"></div>';
 h+='<div class="card"><h2>'+T("font")+'</h2><select id="fontSel">'+[["sans","fSans"],["serif","fSerif"],["sys","fSys"],["syss","fSysS"]].map(function(f){return '<option value="'+f[0]+'"'+(S.font===f[0]?" selected":"")+'>'+T(f[1])+'</option>';}).join("")+'</select><label>'+T("size")+': <span id="fsv">'+S.fs+'</span>pt</label><input type="range" id="fsIn" min="9" max="13" step="0.5" value="'+S.fs+'"></div>';
 h+='<div class="card"><h2>'+T("backup")+'</h2><div class="note">'+T("note")+'</div><div style="display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn" data-act="export">'+T("exportj")+'</button><button type="button" class="btn" data-act="import">'+T("importj")+'</button><button type="button" class="btn" data-act="example">'+T("example")+'</button><button type="button" class="btn danger" data-act="reset">'+T("reset")+'</button></div><input type="file" id="impFile" accept="application/json,.json" hidden></div>';
 return h;}
function bullets(t){var ls=String(t||"").split(/\n+/).map(function(x){return x.replace(/^\s*[-•*·]\s*/,"").trim();}).filter(Boolean);
 return ls.length?"<ul>"+ls.map(function(x){return "<li>"+esc(x)+"</li>";}).join("")+"</ul>":"";}
function dates(it){var a=(it.from||"").trim(),b=(it.to||"").trim();if(!a&&!b)return"";return esc(a)+(a&&b?" – ":"")+esc(b);}
function cvHTML(){
 var p=S.p,L=H[S.lang],h="";
 var contacts=[p.email,p.phone,p.city,p.link].filter(function(x){return x&&x.trim();}).map(esc);
 h+='<header class="hd">'+(p.name?'<h1 class="name">'+esc(p.name)+'</h1>':'')+(p.title?'<p class="ttl">'+esc(p.title)+'</p>':'')+(contacts.length?'<p class="ct">'+contacts.join(" &nbsp;|&nbsp; ")+'</p>':'')+'</header>';
 if(p.summary.trim())h+='<section class="sec"><h2>'+L.summary+'</h2><p>'+esc(p.summary).replace(/\n/g,"<br>")+'</p></section>';
 if(S.exp.length)h+='<section class="sec"><h2>'+L.exp+'</h2>'+S.exp.map(function(e){return '<div class="it"><div class="h"><span>'+esc(e.role)+'</span><span class="d">'+dates(e)+'</span></div>'+(e.org?'<div class="s">'+esc(e.org)+'</div>':'')+bullets(e.desc)+'</div>';}).join("")+'</section>';
 if(S.edu.length)h+='<section class="sec"><h2>'+L.edu+'</h2>'+S.edu.map(function(e){return '<div class="it"><div class="h"><span>'+esc(e.deg)+'</span><span class="d">'+dates(e)+'</span></div>'+(e.school?'<div class="s">'+esc(e.school)+'</div>':'')+bullets(e.desc)+'</div>';}).join("")+'</section>';
 if(S.skills.trim())h+='<section class="sec"><h2>'+L.skills+'</h2><p>'+esc(S.skills.split(/[,،\n]+/).map(function(x){return x.trim();}).filter(Boolean).join(S.lang==="ar"?" ، ":", "))+'</p></section>';
 if(S.cert.length)h+='<section class="sec"><h2>'+L.cert+'</h2>'+S.cert.map(function(e){return '<div class="it"><div class="h"><span>'+esc(e.name)+'</span><span class="d">'+esc(e.org)+'</span></div></div>';}).join("")+'</section>';
 if(S.langs.trim())h+='<section class="sec"><h2>'+L.langs+'</h2><p>'+esc(S.langs.split(/[\n]+/).map(function(x){return x.trim();}).filter(Boolean).join(" | "))+'</p></section>';
 return h;}
function fit(){var w=$("sheetWrap"),s=$("sheet");if(!w.clientWidth)return;var k=Math.min(1,w.clientWidth/794);s.style.transform="scale("+k+")";w.style.height=Math.ceil(s.offsetHeight*k)+"px";}
function renderCV(){var s=$("sheet");s.className="t-"+S.tpl;s.dir=S.lang==="ar"?"rtl":"ltr";s.lang=S.lang;
 s.style.setProperty("--ac",S.color);s.style.setProperty("--fs",S.fs);s.style.fontFamily=FONTS[S.font];
 var empty=!S.p.name&&!S.p.title&&!S.exp.length&&!S.edu.length&&!S.skills&&!S.cert.length&&!S.langs&&!S.p.summary;
 s.innerHTML=empty?'<p style="color:#888;text-align:center;margin-top:30%" dir="'+(S.ui==="ar"?"rtl":"ltr")+'">'+T("p_empty")+'</p>':cvHTML();
 document.title=(S.p.name?S.p.name+" - CV":T("app"));fit();}
function renderUI(){document.documentElement.lang=S.ui;document.documentElement.dir=S.ui==="ar"?"rtl":"ltr";
 $("pContent").innerHTML=formHTML();$("pDesign").innerHTML=designHTML();
 $("appTitle").textContent=T("app");$("uiBtn").textContent=T("uilang");
 [["content","tContent"],["design","tDesign"],["preview","tPreview"]].forEach(function(x){$(x[1]).textContent=T(x[0]);});
 $("dtc").textContent=T("content");$("dtd").textContent=T("design");
 $("pdfBtn").textContent="⬇ "+T("pdf");$("pdfBtn2").textContent="⬇ "+T("pdf");
 $("f1").textContent=T("f1");$("f2").textContent=T("f2");
 $("hintT").textContent=T("hintT");$("hintB").textContent=T("hintB");$("hintOk").textContent=T("ok");
 setMsg("ok");renderCV();}
function setTab(t){document.body.dataset.tab=t;
 ["content","design","preview"].forEach(function(x){$("t"+x[0].toUpperCase()+x.slice(1)).setAttribute("aria-selected",x===t);});
 $("dtc").setAttribute("aria-pressed",t!=="design");$("dtd").setAttribute("aria-pressed",t==="design");
 if(t==="preview")setTimeout(fit,0);window.scrollTo(0,0);}
function newItem(l){return l==="exp"?{role:"",org:"",from:"",to:"",desc:""}:l==="edu"?{deg:"",school:"",from:"",to:"",desc:""}:{name:"",org:""};}
document.addEventListener("input",function(e){var t=e.target;
 if(t.dataset&&t.dataset.k){var k=t.dataset.k;if(k==="skills"||k==="langs")S[k]=t.value;else S.p[k]=t.value;renderCV();save();}
 else if(t.dataset&&t.dataset.l){S[t.dataset.l][+t.dataset.i][t.dataset.f]=t.value;renderCV();save();}
 else if(t.id==="colorIn"){S.color=t.value;renderCV();save();document.querySelectorAll('[data-set=color]').forEach(function(b){b.setAttribute("aria-pressed",b.dataset.v===S.color);});}
 else if(t.id==="fsIn"){S.fs=+t.value;$("fsv").textContent=S.fs;renderCV();save();}});
document.addEventListener("change",function(e){var t=e.target;
 if(t.id==="fontSel"){S.font=t.value;renderCV();save();}
 if(t.id==="impFile"&&t.files[0]){var r=new FileReader();r.onload=function(){try{var o=JSON.parse(r.result);if(!o||typeof o!=="object"||!o.p)throw 1;S=merge(blank(),o);save();renderUI();}catch(x){alert(T("impErr"));}};r.readAsText(t.files[0]);t.value="";}});
document.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;
 var d=b.dataset;
 if(d.set){S[d.set]=d.v;save();if(d.set==="lang"||d.set==="tpl"||d.set==="color"){$("pDesign").innerHTML=designHTML();}renderCV();return;}
 if(d.act){var l=d.l,i=+d.i;
  if(d.act==="add"){S[l].push(newItem(l));save();$("pContent").innerHTML=formHTML();renderCV();}
  else if(d.act==="del"){S[l].splice(i,1);save();$("pContent").innerHTML=formHTML();renderCV();}
  else if(d.act==="up"&&i>0||d.act==="down"&&i<S[l].length-1){var j=d.act==="up"?i-1:i+1;var x=S[l][i];S[l][i]=S[l][j];S[l][j]=x;save();$("pContent").innerHTML=formHTML();renderCV();}
  else if(d.act==="export"){var blob=new Blob([JSON.stringify(S,null,1)],{type:"application/json"});var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="cv-backup.json";document.body.appendChild(a);a.click();setTimeout(function(){a.remove();URL.revokeObjectURL(a.href);},1000);}
  else if(d.act==="import"){$("impFile").click();}
  else if(d.act==="example"){if(confirm(T("confirmEx"))){var u=S.ui,lg=S.lang;S=merge(blank(),sample(lg));S.ui=u;save();renderUI();}}
  else if(d.act==="reset"){if(confirm(T("confirmReset"))){var u2=S.ui;S=blank();S.ui=u2;S.lang=u2;save();renderUI();}}
  return;}
 if(b.id==="uiBtn"){S.ui=S.ui==="ar"?"en":"ar";save();renderUI();}
 if(b.id==="pdfBtn"||b.id==="pdfBtn2"){$("hint").classList.add("on");}
 if(b.id==="hintOk"){$("hint").classList.remove("on");setTimeout(function(){window.print();},150);}
 if(b.id==="tContent")setTab("content");if(b.id==="tDesign")setTab("design");if(b.id==="tPreview")setTab("preview");
 if(b.id==="dtc")setTab("content");if(b.id==="dtd")setTab("design");});
function sample(lg){return lg==="ar"?{lang:"ar",p:{name:"أحمد محمد علي",title:"مهندس برمجيات",email:"ahmed@example.com",phone:"+20 100 000 0000",city:"الإسكندرية، مصر",link:"linkedin.com/in/ahmed",summary:"مهندس برمجيات بخبرة ٣ سنوات في تطوير تطبيقات الويب والموبايل، بحب أحل المشاكل وأتعلم تقنيات جديدة."},
 exp:[{role:"مطور ويب",org:"شركة النيل للتقنية",from:"2023",to:"الآن",desc:"بناء وصيانة مواقع باستخدام React\nتحسين سرعة التحميل بنسبة 40%"}],
 edu:[{deg:"بكالوريوس هندسة حاسبات",school:"جامعة الإسكندرية",from:"2018",to:"2023",desc:""}],cert:[{name:"دورة JavaScript المتقدمة",org:"Udemy - 2022"}],skills:"JavaScript, React, SQL, Git",langs:"العربية - الأم\nEnglish - جيد"}
 :{lang:"en",p:{name:"Ahmed Mohamed Ali",title:"Software Engineer",email:"ahmed@example.com",phone:"+20 100 000 0000",city:"Alexandria, Egypt",link:"linkedin.com/in/ahmed",summary:"Software engineer with 3 years of experience building web and mobile apps. I enjoy solving problems and learning new tools."},
 exp:[{role:"Web Developer",org:"Nile Tech",from:"2023",to:"Present",desc:"Built and maintained React websites\nCut page load time by 40%"}],
 edu:[{deg:"B.Sc. Computer Engineering",school:"Alexandria University",from:"2018",to:"2023",desc:""}],cert:[{name:"Advanced JavaScript",org:"Udemy - 2022"}],skills:"JavaScript, React, SQL, Git",langs:"Arabic - native\nEnglish - fluent"};}
window.addEventListener("resize",fit);window.addEventListener("beforeprint",function(){var s=$("sheet");s.style.transform="none";});window.addEventListener("afterprint",fit);
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
renderUI();setTab("content");
})();
