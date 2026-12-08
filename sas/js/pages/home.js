import {L,V} from '../i18n.js';
import {esc,ic,ring,pbar,empty,fmtDate} from '../ui.js';
import {K,state,openTasks,dueDate,ld,levelInfo,pointsOn,streak,goalPct,courses,pct} from '../data.js';
import {POINTS,GOAL} from '../config.js';
import {taskRow,sortTasks,goalCard,sect,habitChips} from './shared.js';
export default {id:"home",ic:"home",name:["الرئيسية","Home"],tabs:[],
 view(){
  const h=new Date().getHours(),greet=h<12?L("صباح الخير","Good morning"):h<18?L("مساء النور","Good afternoon"):L("مساء الخير","Good evening");
  const name=(K("setting").find(r=>r.title==="profile:name")?.data?.name)||(state.user?.email||"").split("@")[0];
  const open=openTasks(),today=ld(),dueT=open.filter(t=>dueDate(t)&&dueDate(t)<=today),pts=pointsOn(today),lv=levelInfo();
  const goals=K("goal").filter(g=>goalPct(g)<100),gAvg=goals.length?Math.round(goals.reduce((s,g)=>s+goalPct(g),0)/goals.length):null;
  const cs=courses();let ct=0,cd=0;cs.forEach(c=>{ct+=+c.data.tot||0;cd+=Math.min(+c.data.done||0,+c.data.tot||0)});
  const stat=(i,v,l,s="")=>`<div class="card stat"><span class="si">${ic(i,20)}</span><b class="num">${v}</b><span>${l}</span>${s?`<small>${s}</small>`:""}</div>`;
  const dt=new Date().toLocaleDateString(L("ar-EG-u-nu-latn","en-GB"),{weekday:"long",day:"numeric",month:"long"});
  return `<div class="hero"><div><small class="mu">${esc(dt)}</small><h1>${greet}${name?(L("، ",", ")+esc(name)):""}</h1><p class="mu">${L("بنية حياتك وشغلك في مكان واحد.","Your life and work, in one place.")}</p></div>${ring(Math.min(100,pct(pts,GOAL)),92,pts+"")}<div class="hlab mu">${L("نقاط اليوم من","Today points of")} ${GOAL}</div></div>
  <div class="g4">${stat("check",open.length,L("مهام مفتوحة","Open tasks"),dueT.length?L(dueT.length+" مستحقة اليوم أو متأخرة",dueT.length+" due today or late"):L("ولا مهمة متأخرة","Nothing overdue"))}${stat("flame",streak(),L("يوم متتالي","Day streak"),L("مستوى "+lv.level+"، "+lv.xp+"/100","Level "+lv.level+", "+lv.xp+"/100"))}${stat("goal",gAvg==null?"-":gAvg+"%",L("متوسط الأهداف","Goals average"),L(goals.length+" هدف نشط",goals.length+" active"))}${stat("learn",ct?pct(cd,ct)+"%":"-",L("تقدم التعلم","Learning"),ct?L(cd+" من "+ct+" محاضرة",cd+" of "+ct+" lectures"):L("ضيف كورس في Learning Hub","Add a course in Learning Hub"))}</div>
  <div class="cols"><div>
   ${sect(L("الأولويات والمهام","Priorities & tasks"),open.length?`<div class="card list">${sortTasks(open).slice(0,6).map(t=>taskRow(t)).join("")}</div>`:`<div class="card">${empty("check",L("ما في مهام مفتوحة","No open tasks"),L("اضغط + لإضافة أول مهمة","Press + to add your first task"))}</div>`,`<a class="lnk" href="#/workspace/tasks">${L("كل المهام","All tasks")}</a>`)}
   ${sect(L("عادات اليوم","Today's habits"),`<div class="card"><div class="mu" style="margin-bottom:8px">${L("اضغط للتسجيل. كل عادة بتدي نقاط.","Tap to log. Each habit earns points.")}</div>${habitChips()}</div>`)}
  </div><div>
   ${sect(L("الأهداف","Goals"),goals.length?goals.slice(0,3).map(goalCard).join(""):`<div class="card">${empty("goal",L("ما في أهداف نشطة","No active goals"),L("ضيف هدف من حياتي","Add one in My Life"))}</div>`,`<a class="lnk" href="#/life/goals">${L("كل الأهداف","All goals")}</a>`)}
   ${sect(L("إجراءات سريعة","Quick actions"),`<div class="qa">${[["task","check",L("مهمة","Task")],["note","note",L("ملاحظة","Note")],["goal","goal",L("هدف","Goal")],["project","folder",L("مشروع","Project")],["meeting","cal",L("اجتماع","Meeting")],["book","book",L("كتاب","Book")]].map(q=>`<button class="qb" data-a="add" data-v="${q[0]}">${ic(q[1],22)}<span>${q[2]}</span></button>`).join("")}</div>`)}
  </div></div>`}
};
