/* =========================================================
   Practice: hub and guided walkthrough in the fictional Practice Filing Portal.
   Content comes from PRACTICE (js/content/practice-epo.js); checks and hints come
   from the coach adapter COACH (js/coach.js). Learners see only their own results.
   ========================================================= */

/* What the learner typed, kept in memory for this visit (so switching language keeps it). */
const PR_FORM={};   // taskId -> {stepId: value}
const PR_RES={};    // taskId -> {stepId: {ok,code,msg}} from the last check
const PR_SUB={};    // taskId -> practice reference once submitted
const prTask=id=>PRACTICE.tasks.find(t=>t.id===id);
const prTasks=()=>PRACTICE.tasks.filter(t=>t.path===S.path);
const prEmpty=st=>st.kind==="checks"?[]:st.kind==="confirm"?false:"";
const prVal=(task,st)=>{const f=PR_FORM[task.id]||(PR_FORM[task.id]={}); return st.id in f?f[st.id]:prEmpty(st);};
const prFid=st=>"pf-"+st.id;

function practice(){
  if(!pathReady(curPath())) return prepView();
  const task=view.sub==="walk"&&prTask(view.task);
  if(task&&task.path===S.path) return practiceWalk(task);
  practiceHub();
}

/* ---------- hub: the tasks of the selected pathway ---------- */
function practiceHub(){
  const x=T().pr;
  app.innerHTML=`<div class="page-head"><div class="eyebrow">${x.ey}</div><h1>${x.h}</h1><p class="muted">${x.p}</p></div>
    <div class="pr-tasks">${prTasks().map(t=>{const done=PS.walk[t.id]&&PS.walk[t.id].done;
      return `<section class="card pad pr-task" aria-labelledby="prt-${t.id}">
        <div class="mc-top"><span class="eyebrow">${x.walk}</span><span class="badge ${done?"ok":""}">${done?ic("check"):""}${done?x.done:x.notDone}</span></div>
        <h2 id="prt-${t.id}" class="sec-h">${esc(L(t.title))}</h2><p class="muted">${esc(L(t.summary))}</p>
        <a class="btn" href="#practice/walk/${t.id}">${done?x.again:x.startWalk}</a></section>`;}).join("")}</div>
    <div class="myprog-foot pr-foot"><span class="small muted">${x.store}</span><button class="btn quiet" id="pr-reset">${x.reset}</button></div>`;
  const r=document.getElementById("pr-reset"); let armed=false;
  r.addEventListener("click",()=>{ if(!armed){armed=true;r.textContent=x.resetConfirm;return;}
    resetPS(); Object.keys(PR_FORM).forEach(k=>delete PR_FORM[k]); Object.keys(PR_RES).forEach(k=>delete PR_RES[k]); Object.keys(PR_SUB).forEach(k=>delete PR_SUB[k]);
    render(); announce(x.resetDone); const b=document.getElementById("pr-reset"); if(b) b.focus(); });
}

/* ---------- one field of the portal ---------- */
function prField(task,st,i){
  const x=T().pr, id=prFid(st), v=prVal(task,st), res=(PR_RES[task.id]||{})[st.id];
  const bad=res&&!res.ok, inv=bad?' aria-invalid="true"':"";
  const src=srcList(st.src);
  const help=st.help||src.length?`<p class="pf-help small muted" id="${id}-help">${st.help?esc(L(st.help)):""}${src.length?` <span class="pf-src">${x.src} ${srcLinks(src)}</span>`:""}</p>`:"";
  const desc=`${help?id+"-help ":""}${id}-msg`;
  const msg=`<p class="pf-msg" id="${id}-msg">${bad?`${ic("alert")}<span>${esc(res.msg)}</span>`:""}</p>`;
  const num=`<span class="pf-num">${i+1}</span>`;
  const opts=st.options||[];
  let ctl;
  switch(st.kind){
    case "text": ctl=`<label class="pf-label" for="${id}">${num}${esc(L(st.label))}</label>${help}
      <input type="text" id="${id}" data-pf="${st.id}" value="${esc(v)}" aria-describedby="${desc}"${inv}>`; break;
    case "textarea": ctl=`<label class="pf-label" for="${id}">${num}${esc(L(st.label))}</label>${help}
      <textarea id="${id}" data-pf="${st.id}" rows="3" aria-describedby="${desc}"${inv}>${esc(v)}</textarea>`; break;
    case "select": ctl=`<label class="pf-label" for="${id}">${num}${esc(L(st.label))}</label>${help}
      <select id="${id}" data-pf="${st.id}" aria-describedby="${desc}"${inv}><option value="">${x.choose}</option>
      ${opts.map(o=>`<option value="${o.id}" ${v===o.id?"selected":""}>${esc(L(o.t))}</option>`).join("")}</select>`; break;
    case "radio": case "checks": { const multi=st.kind==="checks";
      ctl=`<fieldset id="${id}" aria-describedby="${desc}"${inv}><legend class="pf-label">${num}${esc(L(st.label))}</legend>${help}
      <div class="pf-opts">${opts.map(o=>{const on=multi?v.includes(o.id):v===o.id;
        return `<label class="pf-opt"><input type="${multi?"checkbox":"radio"}" name="${id}" value="${o.id}" data-pf="${st.id}" ${on?"checked":""}><span>${esc(L(o.t))}</span></label>`;}).join("")}</div></fieldset>`; break; }
    case "confirm": ctl=`<span class="pf-label" aria-hidden="true">${num}</span>
      <label class="pf-opt"><input type="checkbox" id="${id}" data-pf="${st.id}" ${v?"checked":""} aria-describedby="${desc}"${inv}><span>${esc(L(st.label))}</span></label>`; break;
  }
  return `<div class="pf-field${bad?" bad":""}" data-step="${st.id}">${ctl}${msg}</div>`;
}

/* status of each step in the step list: text and icon, never colour alone */
function prStatus(task,st){
  const x=T().pr, res=(PR_RES[task.id]||{})[st.id];
  const k=!res?"open":res.ok?"ok":"bad";
  return `<span class="pr-st ${k}">${k==="ok"?ic("check"):k==="bad"?ic("alert"):""}${x.st[k]}</span>`;
}

/* ---------- guided walkthrough ---------- */
function practiceWalk(task){
  const x=T().pr, lg=S.lang, n=task.steps.length, ref=PR_SUB[task.id];
  const portal=ref?`<div class="pr-rcpt" id="pr-rcpt" tabindex="-1">${ic("check")}<div><h3>${x.rcptH}</h3><p>${x.rcptP}</p>
      <p class="small">${x.ref} <b>${esc(ref)}</b></p>
      <div class="pr-actions"><button class="btn ghost" id="pr-restart">${x.restart}</button><a class="btn quiet" href="#practice">${x.back}</a></div></div></div>`
    :`<form id="pf" novalidate>${task.steps.map((st,i)=>prField(task,st,i)).join("")}
      <div class="pr-actions"><button type="submit" class="btn">${x.submit}</button></div></form>`;
  app.innerHTML=`<div class="page-head"><a class="small" href="#practice">${x.back}</a>
      <div class="eyebrow" style="margin-top:var(--s3)">${x.walk}</div><h1>${esc(L(task.title))}</h1><p class="muted">${esc(L(task.summary))}</p></div>
    <div class="pr-grid">
      <div class="pr-side">
        <section class="card pad pr-case" aria-labelledby="case-h"><h2 id="case-h" class="sec-h">${x.caseH} <span class="sample">${x.fictional}</span></h2>
          <p class="small muted">${x.caseP}</p>
          <dl>${task.caseFile.map(c=>`<dt>${esc(L(c.k))}</dt><dd>${esc(L(c.v))}</dd>`).join("")}</dl></section>
        <section class="card pad pr-steps" aria-labelledby="steps-h"><h2 id="steps-h" class="sec-h">${x.stepsH}</h2>
          <ol>${task.steps.map((st,i)=>`<li data-st="${st.id}"><span class="pr-stl"><b>${i+1}. ${esc(L(st.label))}</b>${prStatus(task,st)}</span>
            <span class="small muted">${esc(COACH.instruction(st,lg))}</span></li>`).join("")}</ol>
          ${ref?"":`<button class="btn ghost" id="pr-check">${x.check}</button>`}
          <p class="small pr-live" id="pr-live" aria-live="polite"></p></section>
      </div>
      <section class="portal" aria-labelledby="portal-h">
        <div class="portal-bar"><h2 id="portal-h">${esc(L(PRACTICE.portal.name))}</h2><span class="sample">${esc(L(PRACTICE.portal.tag))}</span></div>
        <div class="portal-body">${portal}</div></section>
    </div>`;
  bindWalk(task,n);
}

/* Run every check, remember mistakes (wrong entries only), return the first step that is not right. */
function prCheckAll(task){
  const lg=S.lang, res=PR_RES[task.id]={};
  task.steps.forEach(st=>{const r=COACH.evaluate(st,prVal(task,st),lg); res[st.id]=r; if(!r.ok&&r.code!=="empty") noteMistake(task.id,st.id,r.code);});  // an empty field is "not done yet", not a mistake
  return task.steps.findIndex(st=>!res[st.id].ok);
}

function bindWalk(task,n){
  const x=T().pr, form=document.getElementById("pf");
  const say=m=>{const l=document.getElementById("pr-live"); if(l){l.textContent=""; setTimeout(()=>{l.textContent=m;},50);}};
  const summary=first=>{const ok=task.steps.filter(st=>PR_RES[task.id][st.id].ok).length;
    return first<0?x.sumAll(n):x.sum(ok,n)+" "+x.first(first+1,PR_RES[task.id][task.steps[first].id].msg);};
  if(form){
    /* keep values in memory; editing a field clears its old check result */
    const upd=e=>{const el=e.target, sid=el.dataset&&el.dataset.pf; if(!sid) return;
      const st=task.steps.find(s=>s.id===sid), f=PR_FORM[task.id]||(PR_FORM[task.id]={});
      if(st.kind==="checks") f[sid]=[...form.querySelectorAll(`input[data-pf="${sid}"]:checked`)].map(i=>i.value);
      else if(st.kind==="confirm") f[sid]=el.checked; else f[sid]=el.value;
      const res=PR_RES[task.id]; if(res&&res[sid]){ delete res[sid];
        const box=form.querySelector(`[data-step="${sid}"]`); box.classList.remove("bad");
        box.querySelectorAll("[aria-invalid]").forEach(n=>n.removeAttribute("aria-invalid"));
        box.querySelector(".pf-msg").innerHTML="";
        document.querySelector(`[data-st="${sid}"] .pr-st`).outerHTML=prStatus(task,st); }};
    form.addEventListener("input",upd); form.addEventListener("change",upd);
    form.addEventListener("submit",e=>{e.preventDefault(); const first=prCheckAll(task);
      if(first<0){ PR_SUB[task.id]=String(Date.now()).slice(-6); markWalkDone(task.id);
        render(); announce(x.rcptP); const r=document.getElementById("pr-rcpt"); if(r) r.focus(); return; }
      render(); say(summary(first)); const f=document.getElementById(prFid(task.steps[first]));
      const t=f&&(f.matches("fieldset")?f.querySelector("input"):f); if(t) t.focus(); });
  }
  const ck=document.getElementById("pr-check");
  if(ck) ck.addEventListener("click",()=>{const first=prCheckAll(task); render(); say(summary(first)); document.getElementById("pr-check").focus();});
  const rs=document.getElementById("pr-restart");
  if(rs) rs.addEventListener("click",()=>{delete PR_FORM[task.id]; delete PR_RES[task.id]; delete PR_SUB[task.id]; render(); focusHeading();});
}
