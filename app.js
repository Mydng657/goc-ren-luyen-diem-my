"use strict";
const $=id=>document.getElementById(id);
const storageKey="diem-my-training-v1";
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const dateKey=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
const parse=s=>new Date(s+"T12:00:00");
const shift=(d,n)=>{const v=new Date(d);v.setDate(v.getDate()+n);return v};
const monday=d=>shift(d,-((d.getDay()+6)%7));
const today=()=>dateKey(new Date());
const fmt=s=>s?parse(s).toLocaleDateString("vi-VN",{day:"2-digit",month:"2-digit",year:"numeric"}):"";
const menu=[["dashboard","▦","Tổng quan"],["courses","▤","Môn học"],["tasks","☷","Bài tập"],["schedule","◷","Lịch học"],["cycle","↻","Chu trình rèn luyện"],["goals","◎","Mục tiêu"],["progress","↗","Tiến độ"],["notes","▧","Ghi chú"],["settings","⚙","Cài đặt"]];
function seed(){
 const start=monday(new Date()), day=n=>dateKey(shift(start,n));
 return {name:"Diễm My",weeklyHours:5,
 courses:[{id:uid(),name:"Nguyên lý kế toán",desc:"Nắm phương trình kế toán, tài khoản và bút toán.",progress:25},{id:uid(),name:"Kế toán tài chính",desc:"Thực hành ghi nhận nghiệp vụ và lập báo cáo.",progress:10},{id:uid(),name:"Excel cho kế toán",desc:"Luyện SUMIF, XLOOKUP và bảng tổng hợp.",progress:20},{id:uid(),name:"Tiếng Anh chuyên ngành",desc:"Học thuật ngữ và đọc chứng từ cơ bản.",progress:15}],
 tasks:[{id:uid(),name:"Ôn phương trình kế toán",course:"Nguyên lý kế toán",due:day(0),done:false},{id:uid(),name:"Luyện 5 bút toán cơ bản",course:"Nguyên lý kế toán",due:day(2),done:false},{id:uid(),name:"Tạo bảng tổng hợp doanh thu",course:"Excel cho kế toán",due:day(4),done:false}],
 sessions:[{id:uid(),name:"Ôn lý thuyết kế toán",date:day(0),time:"19:00",minutes:45,done:false},{id:uid(),name:"Thực hành Excel",date:day(2),time:"19:30",minutes:60,done:false},{id:uid(),name:"Ôn tập cuối tuần",date:day(5),time:"09:00",minutes:45,done:false}],
 goals:[{id:uid(),name:"Hoàn thành 10 bài tập kế toán",done:false},{id:uid(),name:"Luyện Excel 3 buổi mỗi tuần",done:false},{id:uid(),name:"Ghi nhớ 20 thuật ngữ chuyên ngành",done:false}],
 notes:[{id:uid(),name:"Công thức cần nhớ",body:"Tài sản = Nợ phải trả + Vốn chủ sở hữu.\nÔn lại quy tắc ghi Nợ và ghi Có theo từng loại tài khoản.",date:today()}]};
}
let data;
try{data=JSON.parse(localStorage.getItem(storageKey))}catch(e){}
if(!data||!Array.isArray(data.courses)||!Array.isArray(data.tasks)||!Array.isArray(data.sessions)||!Array.isArray(data.goals)||!Array.isArray(data.notes)){data=seed();save()}
function save(){try{localStorage.setItem(storageKey,JSON.stringify(data))}catch(e){notify("Không thể lưu trên trình duyệt này.")}}
let toastTimer;
function notify(msg){$("toast").textContent=msg;$("toast").classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>$("toast").classList.remove("show"),2200)}
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function btn(text,fn,cls="text-btn"){const b=el("button",cls,text);b.type="button";b.onclick=fn;return b}
function linkTo(page){location.hash=page}
function page(){const p=location.hash.slice(1);return menu.some(m=>m[0]===p)?p:"dashboard"}
let week=monday(new Date());
function weekSessions(){const a=dateKey(week),b=dateKey(shift(week,6));return data.sessions.filter(s=>s.date>=a&&s.date<=b)}
function metrics(){
 const complete=data.tasks.filter(t=>t.done).length;
 const current=monday(new Date()),a=dateKey(current),b=dateKey(shift(current,6));
 const hours=data.sessions.filter(s=>s.done&&s.date>=a&&s.date<=b).reduce((v,s)=>v+Number(s.minutes),0)/60;
 return {complete,hours:Math.round(hours*10)/10,goals:data.goals.filter(g=>g.done).length,course:data.courses.filter(c=>Number(c.progress)>=100).length};
}
const art='<svg viewBox="0 0 320 210" role="img" aria-label="Minh họa sổ kế toán và máy tính"><defs><linearGradient id="book" x2="1" y2="1"><stop stop-color="#4a8266"/><stop offset="1" stop-color="#255b48"/></linearGradient><linearGradient id="paper" x2="1" y2="1"><stop stop-color="#fffce9"/><stop offset="1" stop-color="#eee1bb"/></linearGradient></defs><circle cx="162" cy="104" r="87" fill="#e6f0d5" opacity=".7"/><circle cx="162" cy="104" r="74" fill="none" stroke="#9ab999" stroke-dasharray="4 5"/><ellipse cx="164" cy="187" rx="104" ry="10" fill="#507d5b" opacity=".19"/><g transform="rotate(-10 130 110)"><rect x="61" y="35" width="132" height="147" rx="9" fill="#254e3c"/><rect x="65" y="31" width="125" height="144" rx="8" fill="url(#book)"/><path d="M79 32v143" stroke="#a9c68a" stroke-width="3"/><rect x="91" y="50" width="77" height="37" rx="4" fill="url(#paper)"/><path d="M102 62h52m-52 10h36" stroke="#628266" stroke-width="3" stroke-linecap="round"/><path d="M93 105h68m-68 12h68m-68 12h68m-68 12h68m-68 12h68m-48-48v48m25-48v48" stroke="#9dbd96" opacity=".7"/></g><g transform="rotate(12 213 132)"><rect x="180" y="77" width="70" height="106" rx="10" fill="#a47b40"/><rect x="177" y="73" width="70" height="106" rx="10" fill="#e2bf75"/><rect x="186" y="83" width="52" height="23" rx="4" fill="#456851"/><path d="M213 95h17" stroke="#d6ebad" stroke-width="3"/><g fill="#fff3d1"><rect x="186" y="114" width="13" height="12" rx="3"/><rect x="204" y="114" width="13" height="12" rx="3"/><rect x="222" y="114" width="13" height="12" rx="3"/><rect x="186" y="132" width="13" height="12" rx="3"/><rect x="204" y="132" width="13" height="12" rx="3"/><rect x="186" y="150" width="13" height="12" rx="3"/><rect x="204" y="150" width="13" height="12" rx="3"/></g><rect x="222" y="132" width="13" height="30" rx="3" fill="#7e9d64"/></g><g fill="#71966b"><path d="M40 55l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M271 39l3 7 7 3-7 3-3 7-3-7-7-3 7-3z"/></g></svg>';
function renderNav(){
 $("navigation").replaceChildren();
 menu.forEach(([id,icon,name],i)=>{
  if(i===5){const l=el("div","nav-label nav-group","CÁ NHÂN");$("navigation").append(l)}
  const b=btn("",()=>linkTo(id),"nav-link"+(page()===id?" active":""));
  b.append(el("span","symbol",icon),el("span","",name));
  if(page()===id)b.setAttribute("aria-current","page");
  $("navigation").append(b);
 });
}
function title(title,desc,action){const h=el("div","page-title");h.append(el("h1","",title),el("p","",desc));if(action){const w=el("div","page-actions");w.append(h,action);return w}return h}
function section(name,desc,action){const h=el("div","section-title"),l=el("div");l.append(el("h2","",name),el("p","",desc));h.append(l);if(action)h.append(action);return h}
function track(value){const t=el("div","track"),i=el("i");i.style.width=Math.max(0,Math.min(100,value))+"%";t.append(i);return t}
function dashboard(root){
 const hero=el("section","hero"),copy=el("div","hero-copy");
 copy.append(el("div","eyebrow","STUDENT ACCOUNTING WORKSPACE"));
 const h=el("h1");h.append(document.createTextNode("Chào "+data.name+", "),el("em","","cùng rèn luyện nhé."));
 copy.append(h,el("p","","Góc học tập dành cho hành trình kế toán của bạn. Lập kế hoạch, luyện nghiệp vụ và theo dõi từng bước tiến mỗi ngày."),btn("◷  Xem lịch học",()=>linkTo("schedule"),"btn"));
 const picture=el("div","hero-art");picture.innerHTML=art;hero.append(copy,picture);root.append(hero);
 const m=metrics();root.append(section("Tổng quan học tập","Theo dõi kết quả và kế hoạch của bạn."));
 const metricsEl=el("div","metrics");
 [["Môn hoàn thành","▤",m.course,data.courses.length,"Môn học đạt 100%"],["Bài tập hoàn thành","✓",m.complete,data.tasks.length,"Bài tập đã đánh dấu"],["Giờ học tuần này","◷",m.hours,data.weeklyHours,"Mục tiêu giờ học"],["Mục tiêu","◎",m.goals,data.goals.length,"Mục tiêu đã đạt"]].forEach(([name,icon,val,target,desc])=>{
  const c=el("div","card metric"),top=el("div","metric-top");top.append(el("span","",name),el("span","metric-icon",icon));
  const v=el("div","metric-value",String(val)+" ");v.append(el("small","","/ "+target));
  c.append(top,v,track(target?val/target*100:0),el("p","",desc));metricsEl.append(c);
 });root.append(metricsEl,section("Mô-đun rèn luyện","Chọn một phần để tiếp tục học tập."));
 const mods=el("div","modules");
 [["courses","▤","Môn học kế toán","Quản lý kiến thức và tiến độ từng môn.",["Nguyên lý","Excel"]],["tasks","☷","Bài tập & nhiệm vụ","Theo dõi bài tập và hạn hoàn thành.",["Bút toán","Báo cáo"]],["schedule","◷","Lịch rèn luyện","Sắp xếp các buổi học theo tuần.",["Lịch tuần","Buổi học"]]].forEach(([id,ic,n,d,tags])=>{
  const c=btn("",()=>linkTo(id),"card module"),chips=el("div","chips");tags.forEach(t=>chips.append(el("span","chip",t)));
  c.append(el("span","tile-icon",ic),el("h3","",n),el("p","",d),chips);mods.append(c);
 });root.append(mods,section("Chu trình rèn luyện","Lặp lại các bước để củng cố kiến thức kế toán.",btn("Mở chu trình ↗",()=>linkTo("cycle"))));
 const bottom=el("div","bottom-grid"),tasks=el("section","panel"),goals=el("section","panel");
 tasks.append(panelHead("Bài tập sắp tới",()=>linkTo("tasks")));
 const list=data.tasks.filter(t=>!t.done).sort((a,b)=>a.due.localeCompare(b.due)).slice(0,4);
 if(!list.length)tasks.append(el("p","empty","Không có bài tập đang chờ."));
 list.forEach(t=>tasks.append(checkRow(t,t.course+" · Hạn "+fmt(t.due),"tasks")));
 goals.append(panelHead("Mục tiêu của My",()=>linkTo("goals")));
 data.goals.slice(0,4).forEach(g=>goals.append(checkRow(g,"","goals")));
 bottom.append(tasks,goals);root.append(bottom);
}
function panelHead(name,fn){const h=el("div","panel-head");h.append(el("h3","",name),btn("Xem tất cả ↗",fn));return h}
function checkRow(t,sub,kind){
 const row=el("div","item"+(t.done?" completed":"")),c=el("input");c.type="checkbox";c.checked=!!t.done;c.setAttribute("aria-label","Hoàn thành "+t.name);
 c.onchange=()=>{t.done=c.checked;save();render()};
 const b=el("div","item-body");b.append(el("b","",t.name));if(sub)b.append(el("small","",sub));row.append(c,b);return row;
}
function remove(kind,id){if(confirm("Xóa mục này?")){data[kind]=data[kind].filter(x=>x.id!==id);save();render();notify("Đã xóa.")}}
function editButton(kind,obj){return btn("Sửa",()=>edit(kind,obj),"text-btn")}
function deleteButton(kind,obj){return btn("Xóa",()=>remove(kind,obj.id),"text-btn")}
function collection(root,kind){
 const titles={courses:["Môn học","Các môn phục vụ việc học và thực hành kế toán.","Thêm môn học"],tasks:["Bài tập","Quản lý bài tập và hạn nộp.","Thêm bài tập"],goals:["Mục tiêu","Đặt mục tiêu cụ thể cho hành trình rèn luyện.","Thêm mục tiêu"],notes:["Ghi chú","Lưu kiến thức, công thức và điều cần ôn tập.","Thêm ghi chú"]};
 const [name,desc,add]=titles[kind];root.append(title(name,desc,btn("＋ "+add,()=>edit(kind),"btn")));
 if(!data[kind].length){root.append(el("p","empty","Chưa có mục nào. Hãy thêm mục đầu tiên."));return}
 const grid=el("div","list-grid");
 data[kind].forEach(t=>{
  const c=el("article","panel detail-card");
  if(kind==="tasks"||kind==="goals")c.append(checkRow(t,kind==="tasks"?t.course+" · Hạn "+fmt(t.due):t.done?"Đã đạt":"Đang thực hiện",kind));
  else{c.append(el("h3","",t.name));if(kind==="courses"){c.append(el("p","",t.desc),el("p","",t.progress+"% hoàn thành"),track(t.progress))}else{c.append(el("p","note-text",t.body),el("small","",fmt(t.date)))}}
  const a=el("div","card-actions");a.append(editButton(kind,t),deleteButton(kind,t));c.append(a);grid.append(c);
 });root.append(grid);
}
function schedule(root){
 root.append(title("Lịch rèn luyện","Lên kế hoạch theo tuần và đánh dấu các buổi đã học.",btn("＋ Thêm buổi học",()=>edit("sessions"),"btn")));
 const bar=el("div","week-controls panel"),end=shift(week,6);
 bar.append(el("b","",fmt(dateKey(week))+" – "+fmt(dateKey(end))));
 const controls=el("div","card-actions");
 controls.append(btn("‹",()=>{week=shift(week,-7);render()},"icon-button"),btn("Hôm nay",()=>{week=monday(new Date());render()}),btn("›",()=>{week=shift(week,7);render()},"icon-button"));
 bar.append(controls);root.append(bar);
 const grid=el("div","week-grid"),days=["Thứ 2","Thứ 3","Thứ 4","Thứ 5","Thứ 6","Thứ 7","Chủ nhật"];
 days.forEach((name,i)=>{const d=dateKey(shift(week,i)),box=el("div","day-box"+(d===today()?" today":""));box.append(el("h3","",name+" · "+fmt(d).slice(0,5)));
 weekSessions().filter(s=>s.date===d).sort((a,b)=>a.time.localeCompare(b.time)).forEach(s=>box.append(el("div","day-event",s.time+" · "+s.name)));grid.append(box)});root.append(grid);
 root.append(section("Buổi học trong tuần","Hoàn thành buổi học để cập nhật giờ học."));
 const panel=el("section","panel");
 const list=weekSessions().sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
 if(!list.length)panel.append(el("p","empty","Tuần này chưa có buổi học."));
 list.forEach(s=>{const row=checkRow(s,fmt(s.date)+" · "+s.time+" · "+s.minutes+" phút","sessions");row.append(editButton("sessions",s),deleteButton("sessions",s));panel.append(row)});root.append(panel);
}
function cycle(root){
 root.append(title("Chu trình rèn luyện","Một vòng học tập từ đặt mục tiêu đến tự đánh giá và điều chỉnh."));
 const steps=[
 ["01","Đặt mục tiêu","Chọn một chủ đề trong tuần, chẳng hạn phân loại tài sản và nguồn vốn. Đặt kết quả cụ thể như giải đúng 8 trong 10 bài."],
 ["02","Học lý thuyết","Đọc nguyên lý, ghi lại thuật ngữ và quy tắc ghi Nợ, ghi Có. Tóm tắt kiến thức bằng ví dụ của riêng bạn."],
 ["03","Thực hành nghiệp vụ","Luyện định khoản các nghiệp vụ mua hàng, bán hàng và thanh toán. Dùng Excel để lập bảng theo dõi."],
 ["04","Kiểm tra và sửa lỗi","Đối chiếu bút toán, kiểm tra tổng phát sinh Nợ và Có. Ghi lại lỗi thường gặp vào Ghi chú."],
 ["05","Tổng kết và điều chỉnh","Cuối tuần xem lại tiến độ, ôn phần còn yếu và sắp xếp buổi học tiếp theo."]
 ];
 const grid=el("div","list-grid");
 steps.forEach(([n,h,d])=>{const card=el("article","panel detail-card");card.append(el("div","step-number",n),el("h3","",h),el("p","",d));grid.append(card)});
 root.append(grid,section("Bắt đầu vòng học","Thêm một buổi thực hành vào lịch của bạn.",btn("＋ Lên lịch",()=>edit("sessions"),"btn")));
}
function progress(root){
 root.append(title("Tiến độ","Tổng hợp từ các môn học, bài tập và buổi học đã ghi."));
 const m=metrics(),p=el("section","panel");
 [["Môn học",m.course,data.courses.length],["Bài tập",m.complete,data.tasks.length],["Mục tiêu",m.goals,data.goals.length],["Giờ học tuần này",m.hours,data.weeklyHours]].forEach(([n,v,t])=>{const r=el("div","progress-row"),h=el("div","panel-head");h.append(el("b","",n),el("span","",v+" / "+t));r.append(h,track(t?v/t*100:0));p.append(r)});root.append(p,section("Tiến độ từng môn","Cập nhật phần trăm trong mục Môn học."));
 data.courses.forEach(c=>{const r=el("div","panel progress-row"),h=el("div","panel-head");h.append(el("b","",c.name),el("span","",c.progress+"%"));r.append(h,track(c.progress));root.append(r)});
}
function settings(root){
 root.append(title("Cài đặt","Điều chỉnh thông tin hiển thị và mục tiêu giờ học."));
 const form=el("form","panel settings-form");
 const name=field("Tên hiển thị","text",data.name),hours=field("Mục tiêu giờ học mỗi tuần","number",data.weeklyHours);hours.querySelector("input").min="1";hours.querySelector("input").max="168";
 const saveBtn=el("button","btn","Lưu cài đặt");saveBtn.type="submit";
 form.append(name,hours,saveBtn);form.onsubmit=e=>{e.preventDefault();data.name=name.querySelector("input").value.trim()||"Diễm My";data.weeklyHours=Number(hours.querySelector("input").value);save();render();notify("Đã lưu cài đặt.")};root.append(form);
}
function field(label,type,value="",options){
 const l=el("label","",label);let input;
 if(type==="textarea"){input=el("textarea");input.value=value}
 else if(type==="select"){input=el("select");(options||[]).forEach(o=>{const op=el("option","",o);op.value=o;input.append(op)});input.value=value}
 else{input=el("input");input.type=type;input.value=value}
 input.required=true;l.append(input);return l;
}
let editing=null;
function edit(kind,obj){
 editing={kind,id:obj?obj.id:null};
 const titles={courses:"môn học",tasks:"bài tập",sessions:"buổi học",goals:"mục tiêu",notes:"ghi chú"};
 $("editor-title").textContent=(obj?"Sửa ":"Thêm ")+titles[kind];
 const box=$("editor-fields");box.replaceChildren();
 const o=obj||{};box.append(field("Tên","text",o.name||""));
 if(kind==="courses"){box.append(field("Nội dung","textarea",o.desc||""));const f=field("Tiến độ (%)","number",o.progress??0);f.querySelector("input").min="0";f.querySelector("input").max="100";box.append(f)}
 if(kind==="tasks"){const names=data.courses.map(c=>c.name);if(!names.length)names.push("Môn khác");box.append(field("Môn học","select",o.course||names[0],names),field("Hạn hoàn thành","date",o.due||today()))}
 if(kind==="sessions"){box.append(field("Ngày","date",o.date||today()),field("Giờ bắt đầu","time",o.time||"19:00"));const f=field("Thời lượng (phút)","number",o.minutes||45);f.querySelector("input").min="1";f.querySelector("input").max="1440";box.append(f)}
 if(kind==="notes")box.append(field("Nội dung","textarea",o.body||""));
 $("editor").showModal();
}
$("editor-form").onsubmit=e=>{
 e.preventDefault();if(!editing)return;
 const {kind,id}=editing,values=[...$("editor-fields").querySelectorAll("input,textarea,select")].map(x=>x.value.trim());
 if(!values[0])return;
 const obj={id:id||uid(),name:values[0]};
 const old=data[kind].find(x=>x.id===id);
 if(kind==="courses"){obj.desc=values[1];obj.progress=Number(values[2])}
 if(kind==="tasks"){obj.course=values[1];obj.due=values[2];obj.done=old?old.done:false}
 if(kind==="sessions"){obj.date=values[1];obj.time=values[2];obj.minutes=Number(values[3]);obj.done=old?old.done:false;week=monday(parse(obj.date))}
 if(kind==="goals")obj.done=old?old.done:false;
 if(kind==="notes"){obj.body=values[1];obj.date=today()}
 if(old)Object.assign(old,obj);else data[kind].push(obj);
 save();$("editor").close();render();notify("Đã lưu "+obj.name);
};
$("close-editor").onclick=$("cancel-editor").onclick=()=>$("editor").close();
function render(){
 const p=page();renderNav();$("breadcrumb").textContent="Góc rèn luyện / "+menu.find(m=>m[0]===p)[2];
 $("current-date").textContent=new Date().toLocaleDateString("vi-VN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
 const root=$("view");root.replaceChildren();
 if(p==="dashboard")dashboard(root);
 else if(["courses","tasks","goals","notes"].includes(p))collection(root,p);
 else if(p==="schedule")schedule(root);
 else if(p==="cycle")cycle(root);
 else if(p==="progress")progress(root);
 else settings(root);
}
window.addEventListener("hashchange",()=>{render();window.scrollTo(0,0)});
render();
