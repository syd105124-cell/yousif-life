import {L,V} from '../i18n.js';
import {esc,ic,empty,fmtDate} from '../ui.js';
import {K} from '../data.js';
import {toolbar,fs,match,rowBtns} from './shared.js';
const TY={note:["ملاحظة","Note"],idea:["فكرة","Idea"],research:["بحث","Research"],ref:["مرجع","Reference"]};
export default {id:"knowledge",ic:"know",name:["مركز المعرفة","Knowledge Hub"],
 tabs:[["all","الكل","All"],["note","الملاحظات","Notes"],["idea","الأفكار","Ideas"],["research","الأبحاث","Research"],["ref","المراجع","References"]],
 view(tab){const s=fs("kh_"+tab),ns=K("note").filter(n=>(tab==="all"||(n.data?.type||"note")===tab)&&match(s.q,n.title,n.data?.body,n.data?.tag,n.data?.url));
  const tags=[...new Set(K("note").map(n=>n.data?.tag).filter(Boolean))];
  return toolbar("kh_"+tab,{add:"note",addLabel:L("جديد","New"),filters:tags.length?[["all","كل الوسوم","All tags"],...tags.map(t=>[t,t,t])]:null})+(()=>{const list=ns.filter(n=>s.f==="all"||n.data?.tag===s.f);return list.length?`<div class="g3">${list.map(n=>`<div class="card note"><div class="rowh"><span class="tag blue">${esc(L(...(TY[n.data?.type||"note"]||TY.note)))}</span>${rowBtns("note",n.id)}</div><b>${esc(n.title)}</b><p class="mu clamp">${esc(n.data?.body||"")}</p>${n.data?.url?`<a class="lnk" dir="ltr" target="_blank" rel="noopener" href="${esc(n.data.url)}">${ic("link",14)} ${esc(n.data.url.replace(/^https?:\/\//,"").slice(0,32))}</a>`:""}<div class="rowh"><small class="mu num">${esc(n.day||"")}</small>${n.data?.tag?`<span class="tag">#${esc(n.data.tag)}</span>`:""}</div></div>`).join("")}</div>`:`<div class="card">${empty("know",L("المكتبة فاضية","Library is empty"),L("سجّل فكرة أو مرجع أو بحث","Capture an idea, reference or research"))}</div>`})()}
};
