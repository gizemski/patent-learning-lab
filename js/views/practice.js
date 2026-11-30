/* =========================================================
   Practice: hub and guided walkthrough in the fictional Practice Filing Portal.
   Content comes from PRACTICE (js/content/practice-epo.js); checks and hints come
   from the coach adapter COACH (js/coach.js). Learners see only their own results.
   ========================================================= */

/* What the learner typed, kept in memory for this visit (so switching language keeps it). */
const PR_FORM={};   // taskId -> {stepId: value}
const PR_RES={};    // taskId -> {stepId: {ok,code,msg}} from the last check
const PR_SUB={};    // taskId -> practice reference once submitted
const PR_COACH={};  // taskId -> {cur: step index, fb: {k,t} feedback shown, spot: stepId highlighted, min: minimised}
const PR_PAST={};   // taskId -> Set of step ids with mistakes from earlier visits (the coach's memory)
const prTask=id=>PRACTICE.tasks.find(t=>t.id===id);
const prTasks=()=>PRACTICE.tasks.filter(t=>t.path===S.path);
const prRp=id=>(PRACTICE.roleplays||[]).find(r=>r.id===id);
const prRps=()=>(PRACTICE.roleplays||[]).filter(r=>r.path===S.path);
const prTest=id=>(PRACTICE.tests||[]).find(t=>t.id===id);
const prTests=()=>(PRACTICE.tests||[]).filter(t=>t.path===S.path);
const TS={};       // testId -> {phase:"intro"|"run"|"done", t0, answers, armed, res} for this visit
const RP={};       // roleplayId -> {scene, log, first, t0, secs} for this visit (log entries refer to data, so they follow language switches)
const prEmpty=st=>st.kind==="checks"?[]:st.kind==="confirm"?false:"";
const prVal=(task,st)=>{const f=PR_FORM[task.id]||(PR_FORM[task.id]={}); return st.id in f?f[st.id]:prEmpty(st);};
const prFid=st=>"pf-"+st.id;

function practice(){
  if(!pathReady(curPath())) return prepView();
  const task=view.sub==="walk"&&prTask(view.task);
  if(task&&task.path===S.path) return practiceWalk(task);
  const rp=view.sub==="role"&&prRp(view.task);
  if(rp&&rp.path===S.path) return practiceRole(rp);
  const ts=view.sub==="test"&&prTest(view.task);
  if(ts&&ts.path===S.path) return practiceTest(ts);
  if(view.sub==="results") return practiceResults();
  practiceHub();
}

/* ---------- "Was this helpful?" on coach hints and tutor answers ----------
   Stores only which hint or answer was rated (its id) and the vote, never typed text. */
function helpful(key){
  const x=T().pr, v=PS.fb[key];
  return `<div class="helpful" data-hkey="${esc(key)}" role="group" aria-label="${x.helpQ}"><span>${x.helpQ}</span>
    <button type="button" class="chip" data-help="up" aria-pressed="${v==="up"}">${x.helpYes}</button>
    <button type="button" class="chip" data-help="down" aria-pressed="${v==="down"}">${x.helpNo}</button>
    <span class="small muted" data-hthanks>${v?x.helpThanks:""}</span></div>`;
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-help]"); if(!b) return;
  const box=b.closest("[data-hkey]"), key=box.dataset.hkey, v=b.dataset.help;
  setVote(key,v);
  /* update in place, so focus stays on the button and nothing else is re-read */
  box.querySelectorAll("[data-help]").forEach(n=>n.setAttribute("aria-pressed",n.dataset.help===v));
  box.querySelector("[data-hthanks]").textContent=T().pr.helpThanks;
  if(!box.closest("[aria-live]")) announce(T().pr.helpThanks);   // inside the tutor chat, its own live region reads it
});

/* ---------- hub: the tasks of the selected pathway ---------- */
function practiceHub(){
  const x=T().pr;
  app.innerHTML=`<div class="page-head"><div class="eyebrow">${x.ey}</div><h1>${x.h}</h1><p class="muted">${x.p}</p></div>
    <div class="pr-tasks">${prTasks().map(t=>{const done=PS.walk[t.id]&&PS.walk[t.id].done;
      return `<section class="card pad pr-task" aria-labelledby="prt-${t.id}">
        <div class="mc-top"><span class="eyebrow">${x.walk}</span><span class="badge ${done?"ok":""}">${done?ic("check"):""}${done?x.done:x.notDone}</span></div>
        <h2 id="prt-${t.id}" class="sec-h">${esc(L(t.title))}</h2><p class="muted">${esc(L(t.summary))}</p>
        <a class="btn" href="#practice/walk/${t.id}">${done?x.again:x.startWalk}</a></section>`;}).join("")}
      ${prRps().map(r=>{const done=PS.role[r.id]&&PS.role[r.id].done;
      return `<section class="card pad pr-task" aria-labelledby="prr-${r.id}">
        <div class="mc-top"><span class="eyebrow">${x.rpEy}</span><span class="badge ${done?"ok":""}">${done?ic("check"):""}${done?x.done:x.notDone}</span></div>
        <h2 id="prr-${r.id}" class="sec-h">${esc(L(r.title))}</h2><p class="muted">${esc(L(r.summary))}</p>
        <a class="btn" href="#practice/role/${r.id}">${done?x.rpAgain:x.rpStart}</a></section>`;}).join("")}
      ${prTests().map(t=>{const all=PS.tests[t.id]||[], last=all[all.length-1], tot=last?tsTotal(last):null;
      return `<section class="card pad pr-task" aria-labelledby="prx-${t.id}">
        <div class="mc-top"><span class="eyebrow">${x.tsEy}</span><span class="badge ${last?"ok":""}">${last?ic("check")+x.tsLast(tot[0],tot[1]):x.notDone}</span></div>
        <h2 id="prx-${t.id}" class="sec-h">${esc(L(t.title))}</h2><p class="muted">${esc(L(t.summary))}</p>
        <a class="btn" href="#practice/test/${t.id}">${last?x.tsAgain:x.tsStart}</a></section>`;}).join("")}</div>
    <div class="myprog-foot pr-foot"><span class="small muted">${x.store}</span>
      <span class="pr-foot-btns"><a class="btn ghost" href="#practice/results">${ic("chart")}${x.resH}</a><button class="btn quiet" id="pr-reset">${x.reset}</button></span></div>`;
  const r=document.getElementById("pr-reset"); let armed=false;
  r.addEventListener("click",()=>{ if(!armed){armed=true;r.textContent=x.resetConfirm;return;}
    resetPS(); Object.keys(PR_FORM).forEach(k=>delete PR_FORM[k]); Object.keys(PR_RES).forEach(k=>delete PR_RES[k]); Object.keys(PR_SUB).forEach(k=>delete PR_SUB[k]); Object.keys(PR_COACH).forEach(k=>delete PR_COACH[k]); Object.keys(PR_PAST).forEach(k=>delete PR_PAST[k]); Object.keys(RP).forEach(k=>delete RP[k]); Object.keys(TS).forEach(k=>delete TS[k]);
    render(); announce(x.resetDone); const b=document.getElementById("pr-reset"); if(b) b.focus(); });
}

/* ---------- one field of the portal ---------- */
function prField(task,st,i,mode){   // mode: undefined (walkthrough), "role" (no coach links) or "test" (no help, hints or sources)
  const x=T().pr, id=prFid(st), v=prVal(task,st), res=(PR_RES[task.id]||{})[st.id];
  const bad=res&&!res.ok, inv=bad?' aria-invalid="true"':"";
  const src=srcList(st.src);
  const help=mode!=="test"&&(st.help||src.length)?`<p class="pf-help small muted" id="${id}-help">${st.help?esc(L(st.help)):""}${src.length?` <span class="pf-src">${x.src} ${srcLinks(src)}</span>`:""}</p>`:"";
  const desc=`${help?id+"-help ":""}${id}-msg`;
  const msg=`<p class="pf-msg" id="${id}-msg">${bad?`${ic("alert")}<span>${esc(COACH.message(st,res.code,S.lang))}</span>`:""}</p>`;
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
  const inRole=!!mode, co=inRole?{}:PR_COACH[task.id]||{}, cur=task.steps[co.cur]&&task.steps[co.cur].id===st.id, spot=co.spot===st.id;
  /* "Here" tag for "Show me where" (text, not only a colour); "Back to coach" for keyboard users, current step only */
  const tag=spot?`<span class="pf-here">${ic("chevron")}${x.here}</span>`:"";
  const back=cur&&!PR_SUB[task.id]?`<button type="button" class="pf-back" data-backcoach="1">${x.backCoach}</button>`:"";
  return `<div class="pf-field${bad?" bad":""}${spot?" spot":""}" data-step="${st.id}">${tag}${ctl}${msg}${back}</div>`;
}

/* status of each step in the step list: text and icon, never colour alone */
function prStatus(task,st){
  const x=T().pr, res=(PR_RES[task.id]||{})[st.id];
  const k=!res?"open":res.ok?"ok":"bad";
  return `<span class="pr-st ${k}">${k==="ok"?ic("check"):k==="bad"?ic("alert"):""}${x.st[k]}</span>`;
}
function prStepList(task){
  const x=T().pr, co=PR_COACH[task.id];
  return `<ol>${task.steps.map((st,i)=>`<li data-st="${st.id}"><span class="pr-stl">
    <button class="linkbtn pr-goto" data-goto="${i}" ${co.cur===i?'aria-current="step"':""} aria-label="${esc(x.goto(i+1,L(st.label)))}">${i+1}. ${esc(L(st.label))}</button>${prStatus(task,st)}</span></li>`).join("")}</ol>`;
}

/* ---------- coach state ---------- */
function prCoachState(task){
  if(!PR_PAST[task.id]) PR_PAST[task.id]=new Set(Object.keys(PS.mistakes).filter(k=>k.startsWith(task.id+"/")).map(k=>k.split("/")[1]));
  if(!PR_COACH[task.id]) PR_COACH[task.id]={cur:0,fb:null,spot:null,min:false};
  return PR_COACH[task.id];
}
const prAllOk=task=>task.steps.every(st=>{const r=(PR_RES[task.id]||{})[st.id]; return r&&r.ok;});

/* ---------- the floating coach panel ---------- */
function prCoach(task){
  const x=T().pr, lg=S.lang, cp=PRACTICE.coach, co=prCoachState(task), n=task.steps.length;
  if(PR_SUB[task.id]) return "";
  const st=task.steps[co.cur], fb=co.fb;
  const memo=PR_PAST[task.id].has(st.id)&&!(fb&&fb.k==="ok")?`<p class="coach-memo small">${ic("turn")}<span>${x.memo}</span></p>`:"";
  const fbIc={ok:ic("check"),bad:ic("alert"),info:ic("chat"),done:ic("award")};
  /* feedback is stored as data (kind + step/code), and worded here in the current language */
  const fbText=f=>f.k==="bad"?COACH.message(task.steps[f.step],f.code,lg):f.k==="ok"?x.moved(f.next+1):f.k==="done"?x.allDone:L(cp.handover);
  const fbHtml=fb?`<div class="coach-fb ${fb.k}">${fbIc[fb.k]}<div><p><b>${x.fbLbl[fb.k]}</b> ${esc(fbText(fb))}</p>
    ${fb.k==="bad"?helpful("coach:"+task.id+"/"+task.steps[fb.step].id+"/"+fb.code):""}</div></div>`:"";
  return `<aside class="coach${co.min?" min":""}" id="coach" aria-labelledby="coach-h">
    <div class="coach-bar"><h2 id="coach-h">${ic("chat")}${esc(L(cp.name))}</h2><span class="small coach-of">${x.stepOf(co.cur+1,n)}</span>
      <button class="linkbtn" id="coach-min" aria-expanded="${!co.min}" aria-controls="coach-body">${co.min?x.coachOpen:x.coachMin}</button></div>
    <div class="coach-body" id="coach-body" ${co.min?"hidden":""}>
      <p class="small muted coach-intro">${esc(L(cp.intro))}</p>
      <div class="coach-step"><b>${co.cur+1}. ${esc(L(st.label))}</b><p>${esc(COACH.instruction(st,lg))}</p></div>
      ${memo}${fbHtml}
      <div class="coach-btns">
        <button class="btn" id="coach-check">${x.checkStep}</button>
        <button class="btn quiet" id="coach-where">${x.where}</button>
        <button class="btn quiet" id="coach-repeat">${x.repeat}</button>
        <button class="btn quiet" id="coach-expert">${x.expert}</button>
      </div>
      <div class="coach-nav"><button class="linkbtn" id="coach-prev" ${co.cur===0?"disabled":""}>${x.prevStep}</button>
        <button class="linkbtn" id="coach-next" ${co.cur===n-1?"disabled":""}>${x.nextStep}</button></div>
      <details class="coach-how"><summary>${x.how}</summary>
        <p class="small"><b>${x.howRole}</b> ${esc(L(cp.role))}</p><p class="small"><b>${x.howTone}</b> ${esc(L(cp.tone))}</p>
        <ul class="small">${cp.rules.map(r=>`<li>${esc(L(r))}</li>`).join("")}</ul></details>
    </div>
  </aside>`;
}

/* ---------- guided walkthrough ---------- */
function practiceWalk(task){
  const x=T().pr, ref=PR_SUB[task.id]; prCoachState(task);
  const portal=ref?`<div class="pr-rcpt" id="pr-rcpt" tabindex="-1">${ic("check")}<div><h3>${x.rcptH}</h3><p>${x.rcptP}</p>
      <p class="small">${x.ref} <b>${esc(ref)}</b></p>
      <div class="pr-actions"><button class="btn ghost" id="pr-restart">${x.restart}</button><a class="btn quiet" href="#practice">${x.back}</a></div></div></div>`
    :`<form id="pf" novalidate>${task.steps.map((st,i)=>prField(task,st,i)).join("")}
      <div class="pr-actions"><button type="submit" class="btn" id="pf-submit">${x.submit}</button></div></form>`;
  /* The coach comes first in the page so keyboard users reach it first; it floats over the page. */
  app.innerHTML=`<div class="pr-walk${ref?"":" has-coach"}"><div class="page-head"><a class="small" href="#practice">${x.back}</a>
      <div class="eyebrow" style="margin-top:var(--s3)">${x.walk}</div><h1>${esc(L(task.title))}</h1><p class="muted">${esc(L(task.summary))}</p></div>
    ${prCoach(task)}
    <div class="pr-grid">
      <div class="pr-side">
        <section class="card pad pr-case" aria-labelledby="case-h"><h2 id="case-h" class="sec-h">${x.caseH} <span class="sample">${x.fictional}</span></h2>
          <p class="small muted">${x.caseP}</p>
          <dl>${task.caseFile.map(c=>`<dt>${esc(L(c.k))}</dt><dd>${esc(L(c.v))}</dd>`).join("")}</dl></section>
        <section class="card pad pr-steps" aria-labelledby="steps-h"><h2 id="steps-h" class="sec-h">${x.stepsH}</h2><div id="pr-steplist">${prStepList(task)}</div></section>
      </div>
      <section class="portal" aria-labelledby="portal-h">
        <div class="portal-bar"><h2 id="portal-h">${esc(L(PRACTICE.portal.name))}</h2><span class="sample">${esc(L(PRACTICE.portal.tag))}</span></div>
        <div class="portal-body">${portal}</div></section>
    </div></div>`;
  bindWalk(task);
}

/* Run every check, remember mistakes (wrong entries only), return the first step that is not right. */
function prCheckAll(task){
  const lg=S.lang, res=PR_RES[task.id]={};
  task.steps.forEach(st=>{const r=COACH.evaluate(st,prVal(task,st),lg); res[st.id]=r; if(!r.ok&&r.code!=="empty") noteMistake(task.id,st.id,r.code);});  // an empty field is "not done yet", not a mistake
  return task.steps.findIndex(st=>!res[st.id].ok);
}

function bindWalk(task){
  const x=T().pr, lg=S.lang, form=document.getElementById("pf"), co=PR_COACH[task.id], n=task.steps.length;
  const say=announce;   // the page's persistent live region, so messages survive the coach repaint
  const stepTxt=i=>x.stepOf(i+1,n)+": "+COACH.instruction(task.steps[i],lg);
  /* repaint one field, the step list and the coach without a full page render (focus stays put) */
  const paintField=sid=>{const i=task.steps.findIndex(s=>s.id===sid), box=form&&form.querySelector(`[data-step="${sid}"]`); if(box) box.outerHTML=prField(task,task.steps[i],i);};
  const paint=(focusId,prev)=>{
    if(prev!==undefined&&prev!==co.cur) paintField(task.steps[prev].id);
    paintField(task.steps[co.cur].id); if(co.lastSpot&&co.lastSpot!==co.spot) paintField(co.lastSpot); co.lastSpot=co.spot;
    document.getElementById("pr-steplist").innerHTML=prStepList(task);
    const c=document.getElementById("coach"); if(c){ c.outerHTML=prCoach(task); bindCoach(); }
    const f=focusId&&document.getElementById(focusId); if(f&&!f.disabled) f.focus(); else { const ck=document.getElementById("coach-check"); if(ck) ck.focus(); }
  };
  const fieldCtl=st=>{const f=document.getElementById(prFid(st)); return f&&(f.matches("fieldset")?f.querySelector("input"):f);};
  const goTo=(i,focusId)=>{const prev=co.cur; co.cur=i; co.fb=null; co.spot=null; paint(focusId,prev); say(stepTxt(i));};

  function bindCoach(){
    const on=(id,fn)=>{const b=document.getElementById(id); if(b) b.addEventListener("click",fn);};
    on("coach-min",()=>{co.min=!co.min; paint("coach-min");});
    on("coach-check",()=>{
      const st=task.steps[co.cur], r=COACH.evaluate(st,prVal(task,st),lg);
      (PR_RES[task.id]||(PR_RES[task.id]={}))[st.id]=r; if(!r.ok&&r.code!=="empty") noteMistake(task.id,st.id,r.code); logCoach("walk",task.id,st.id,r.code);
      const prev=co.cur; co.spot=null;
      if(!r.ok){ co.fb={k:"bad",step:co.cur,code:r.code}; paint("coach-check"); say(x.fbLbl.bad+" "+r.msg); return; }
      if(prAllOk(task)){ co.fb={k:"done"}; paint("coach-check",prev); say(x.fbLbl.ok+" "+x.allDone); return; }
      /* next step that is not yet right, after the current one */
      const order=[...task.steps.keys()].map(k=>(prev+1+k)%n), nx=order.find(k=>{const q=PR_RES[task.id][task.steps[k].id]; return !(q&&q.ok);});
      co.cur=nx; co.fb={k:"ok",next:nx}; paint("coach-check",prev); say(x.fbLbl.ok+" "+stepTxt(nx));
    });
    on("coach-repeat",()=>{ say(stepTxt(co.cur)); });
    on("coach-where",()=>{
      const prevSpot=co.spot; co.spot=co.fb&&co.fb.k==="done"?null:task.steps[co.cur].id;
      /* on narrow screens the coach floats over the form: minimise it so it does not cover the field */
      if(matchMedia("(max-width:899px)").matches) co.min=true;
      paint(null); if(prevSpot&&prevSpot!==co.spot) paintField(prevSpot);
      const t=co.spot?fieldCtl(task.steps[co.cur]):document.getElementById("pf-submit");
      if(t){ const box=t.closest(".pf-field")||t, hd=document.querySelector("header"), off=hd&&getComputedStyle(hd).position==="sticky"?hd.offsetHeight:0;
        /* near the top of the screen, below the sticky header, so the floating coach does not cover it */
        scrollTo(0,box.getBoundingClientRect().top+scrollY-off-24);   /* an instant jump: the highlight shows where you landed */ t.focus({preventScroll:true}); }
      say(co.spot?x.whereSaid(L(task.steps[co.cur].label)):x.submit);
    });
    on("coach-expert",()=>{ co.fb={k:"info"}; paint("coach-expert"); say(L(PRACTICE.coach.handover)); });
    on("coach-prev",()=>goTo(co.cur-1,"coach-prev"));
    on("coach-next",()=>goTo(co.cur+1,"coach-next"));
  }
  bindCoach();
  document.getElementById("pr-steplist").addEventListener("click",e=>{const b=e.target.closest("[data-goto]"); if(!b) return;
    co.min=false; goTo(+b.dataset.goto,null); });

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
    form.addEventListener("click",e=>{ if(e.target.closest("[data-backcoach]")){ co.min=false; paint("coach-check"); } });
    form.addEventListener("submit",e=>{e.preventDefault(); const first=prCheckAll(task);
      logCoach("walk",task.id,"*",task.steps.filter(s=>PR_RES[task.id][s.id].ok).length+"/"+n);
      if(first<0){ PR_SUB[task.id]=String(Date.now()).slice(-6); markWalkDone(task.id);
        render(); announce(x.rcptP); const r=document.getElementById("pr-rcpt"); if(r) r.focus(); return; }
      /* the coach jumps to the first step that is not right and shows its hint */
      const ok=task.steps.filter(st=>PR_RES[task.id][st.id].ok).length, r=PR_RES[task.id][task.steps[first].id];
      co.cur=first; co.spot=null; co.min=false; co.fb={k:"bad",step:first,code:r.code};
      render(); say(x.sum(ok,n)+" "+x.first(first+1,r.msg)); const t=fieldCtl(task.steps[first]); if(t) t.focus(); });
  }
  const rs=document.getElementById("pr-restart");
  if(rs) rs.addEventListener("click",()=>{delete PR_FORM[task.id]; delete PR_RES[task.id]; delete PR_SUB[task.id]; delete PR_COACH[task.id]; render(); focusHeading();});
}

/* =========================================================
   Role-play: branching dialogue (PRACTICE.roleplays) plus steps in the practice portal.
   Only the first try of each scene is scored; wrong replies can be tried again.
   ========================================================= */
function rpState(rp){
  if(!RP[rp.id]){ RP[rp.id]={scene:rp.start,log:[],first:{},t0:Date.now(),secs:null}; rpEnter(rp,rp.start); }
  return RP[rp.id];
}
function rpEnter(rp,id){
  const st=RP[rp.id], sc=rp.scenes[id]; st.scene=id;
  if(sc.kind!=="portal") st.log.push({k:"char",scene:id});
  if(sc.kind==="end"){ st.secs=Math.round((Date.now()-st.t0)/1000); markRoleDone(rp.id,st.first,st.secs); }
}
const rpTask=rp=>prTask(rp.task);
const rpStep=(rp,sc)=>rpTask(rp).steps.find(s=>s.id===sc.step);
/* scorecard criteria a scene counts for: its own rubric, or the portal step's */
const rpCrit=(rp,id)=>{const sc=rp.scenes[id]; return sc.kind==="portal"?[rpStep(rp,sc).rubric]:(sc.rubric||[]);};

function rpItem(rp,e,i){
  const x=T().pr, sc=rp.scenes[e.scene], ch=rp.character;
  if(e.k==="char") return `<li class="rp-msg char" id="rp-e${i}" tabindex="-1"><span class="rp-av" aria-hidden="true">${esc(ch.initials)}</span>
    <div class="rp-bubble"><b class="rp-name">${esc(ch.name)}</b><p>${esc(L(sc.text))}</p></div></li>`;
  if(e.k==="me") return `<li class="rp-msg me" id="rp-e${i}"><div class="rp-bubble"><b class="rp-name">${x.rpYou}</b><p>${esc(L(sc.choices[e.c].t))}</p></div></li>`;
  if(e.k==="fb"){ const c=sc.choices[e.c], src=srcList(c.src);
    return `<li class="rp-fb ${c.ok?"ok":"bad"}" id="rp-e${i}" tabindex="-1">${c.ok?ic("check"):ic("alert")}
      <p><b>${c.ok?x.rpOk:x.rpBad}</b> ${esc(L(c.fb))}${src.length?` <span class="small">${x.src} ${srcLinks(src)}</span>`:""}</p></li>`; }
  if(e.k==="portal") return `<li class="rp-note" id="rp-e${i}" tabindex="-1">${ic("check")}<p>${x.rpPortalDone(L(rpStep(rp,sc).label))}</p></li>`;
  return "";
}

function rpSummary(rp){
  const x=T().pr, st=RP[rp.id], rows=PRACTICE.rubric.map(r=>{
    const ids=Object.keys(rp.scenes).filter(id=>rpCrit(rp,id).includes(r.id));
    return ids.length?{t:L(r.t),k:ids.filter(id=>st.first[id]).length,n:ids.length}:null;}).filter(Boolean);
  return `<section class="rp-sum" aria-labelledby="rp-sum-h" id="rp-sum" tabindex="-1"><h2 id="rp-sum-h" class="sec-h">${x.sumH}</h2>
    <p class="small muted">${x.sumP}</p>
    <ul class="rp-sum-list">${rows.map(r=>`<li><span>${esc(r.t)}</span><b>${x.sumLine(r.k,r.n)}</b></li>`).join("")}</ul>
    <p class="small">${x.time(Math.floor(st.secs/60),st.secs%60)}</p>
    <div class="pr-actions"><button class="btn ghost" id="rp-restart">${x.rpAgain}</button><a class="btn quiet" href="#practice">${x.back}</a></div></section>`;
}

function practiceRole(rp){
  const x=T().pr, st=rpState(rp), sc=rp.scenes[st.scene], ch=rp.character;
  let act="";
  if(sc.kind==="talk") act=`<fieldset class="rp-choices"><legend>${x.rpReply}</legend>
      ${sc.choices.map((c,i)=>`<button class="opt" data-rpc="${i}">${esc(L(c.t))}</button>`).join("")}</fieldset>`;
  if(sc.kind==="portal"){ const task=rpTask(rp), step=rpStep(rp,sc), idx=task.steps.indexOf(step);
    act=`<div class="rp-task"><p id="rp-task-p" tabindex="-1"><b>${x.rpTaskLbl}</b> ${esc(L(sc.text))}</p>
      <div class="portal"><div class="portal-bar"><h2>${esc(L(PRACTICE.portal.name))}</h2><span class="sample">${esc(L(PRACTICE.portal.tag))}</span></div>
      <form class="portal-body" id="rp-pf" novalidate>${prField(task,step,idx,"role")}<div class="pr-actions"><button type="submit" class="btn">${x.checkStep}</button></div></form></div></div>`; }
  if(sc.kind==="end") act=rpSummary(rp);
  app.innerHTML=`<div class="page-head"><a class="small" href="#practice">${x.back}</a>
      <div class="eyebrow" style="margin-top:var(--s3)">${x.rpEy}</div><h1>${esc(L(rp.title))}</h1><p class="muted">${esc(L(rp.summary))}</p></div>
    <section class="card pad rp" aria-labelledby="rp-h">
      <div class="rp-head"><span class="rp-av lg" aria-hidden="true">${esc(ch.initials)}</span>
        <div><h2 id="rp-h" class="sec-h">${esc(ch.name)}</h2><p class="small muted">${esc(L(ch.role))}</p></div>
        <span class="sample">${x.fictional}</span></div>
      <p class="small rp-you">${esc(L(rp.you))}</p>
      <ol class="rp-log" aria-label="${x.rpConv}">${st.log.map((e,i)=>rpItem(rp,e,i)).join("")}</ol>
      ${act}
    </section>`;
  bindRole(rp);
}

function bindRole(rp){
  const x=T().pr, st=RP[rp.id], lg=S.lang;
  const focusLast=sel=>{const all=app.querySelectorAll(sel), el=all[all.length-1]; if(el) el.focus();};
  /* what to focus and say after the conversation moved on */
  const after=()=>{const sc=rp.scenes[st.scene];
    if(sc.kind==="end"){ const s=document.getElementById("rp-sum"); if(s) s.focus(); announce(rp.character.name+": "+L(sc.text)); return; }
    if(sc.kind==="portal"){ const p=document.getElementById("rp-task-p"); if(p) p.focus(); announce(L(sc.text)); return; }
    focusLast(".rp-msg.char"); announce(rp.character.name+": "+L(sc.text)); };
  app.querySelectorAll("[data-rpc]").forEach(b=>b.addEventListener("click",()=>{
    const i=+b.dataset.rpc, id=st.scene, sc=rp.scenes[id], c=sc.choices[i];
    st.log.push({k:"me",scene:id,c:i},{k:"fb",scene:id,c:i});
    if(!(id in st.first)) st.first[id]=!!c.ok; logCoach("role",rp.id,id,"choice:"+i);
    if(!c.ok){ noteMistake(rp.id,id,"choice:"+i); render(); focusLast(".rp-fb"); announce(x.rpBad+" "+L(c.fb)); return; }
    rpEnter(rp,sc.next); render(); announce(x.rpOk+" "+L(c.fb)); setTimeout(after,600);
  }));
  const f=document.getElementById("rp-pf");
  if(f){ const sc=rp.scenes[st.scene], task=rpTask(rp), step=rpStep(rp,sc);
    const upd=e=>{const sid=e.target.dataset&&e.target.dataset.pf; if(!sid) return; const v=PR_FORM[task.id]||(PR_FORM[task.id]={});
      if(step.kind==="checks") v[sid]=[...f.querySelectorAll(`input[data-pf="${sid}"]:checked`)].map(n=>n.value);
      else if(step.kind==="confirm") v[sid]=e.target.checked; else v[sid]=e.target.value;};
    f.addEventListener("input",upd); f.addEventListener("change",upd);
    f.addEventListener("submit",e=>{e.preventDefault();
      const r=COACH.evaluate(step,prVal(task,step),lg); (PR_RES[task.id]||(PR_RES[task.id]={}))[step.id]=r;
      if(!(st.scene in st.first)&&r.code!=="empty") st.first[st.scene]=r.ok; logCoach("role",rp.id,step.id,r.code);   // checking an empty field is not an attempt
      if(!r.ok){ if(r.code!=="empty") noteMistake(rp.id,step.id,r.code); render();
        const t=document.getElementById(prFid(step)), c=t&&(t.matches("fieldset")?t.querySelector("input"):t); if(c) c.focus(); announce(x.fbLbl.bad+" "+r.msg); return; }
      st.log.push({k:"portal",scene:st.scene}); rpEnter(rp,sc.next); render(); announce(x.rpPortalDone(L(step.label))); setTimeout(after,600); });
  }
  const rs=document.getElementById("rp-restart");
  if(rs) rs.addEventListener("click",()=>{delete RP[rp.id]; render(); focusHeading();});
}

/* =========================================================
   Test mode: the walkthrough form and the role-play questions, without coaching.
   Scored against PRACTICE.rubric; the scorecard gives one sentence per criterion.
   ========================================================= */
const tsTask=t=>{const k=prTask(t.task); return {...k,id:"test:"+k.id};};   // own form values, separate from the walkthrough
const tsRp=t=>prRp(t.roleplay);
/* the role-play's question scenes, in the order the conversation visits them */
function tsScenes(t){const rp=tsRp(t), out=[]; let id=rp.start, guard=0;
  while(id&&rp.scenes[id]&&guard++<50){ if(rp.scenes[id].kind==="talk") out.push(id); id=rp.scenes[id].next; } return out;}
const tsTotal=res=>[res.items.filter(i=>i.ok).length,res.items.length];   // each field or question counts once
const tsLevel=(k,n)=>k/n>=.8?"good":k/n>=.5?"mid":"low";

function tsScore(t){
  const task=tsTask(t), rp=tsRp(t), st=TS[t.id], lg=S.lang, items=[];
  task.steps.forEach(s=>{const r=COACH.evaluate(s,prVal(task,s),lg); items.push({id:s.id,ok:r.ok,code:r.code,crit:[s.rubric]});});
  tsScenes(t).forEach(id=>{const c=st.answers[id], ch=c==null?null:rp.scenes[id].choices[c];
    items.push({id,ok:!!(ch&&ch.ok),code:c==null?"none":"choice:"+c,crit:rp.scenes[id].rubric||[]});});
  const crit={}; PRACTICE.rubric.forEach(r=>{const its=items.filter(i=>i.crit.includes(r.id)); if(its.length) crit[r.id]=[its.filter(i=>i.ok).length,its.length];});
  return {ts:Date.now(),secs:Math.round((Date.now()-st.t0)/1000),crit,items:items.map(({id,ok,code})=>({id,ok,code}))};
}

function tsScorecard(t,res){
  const x=T().pr, task=tsTask(t), rp=tsRp(t), tot=tsTotal(res), lg=S.lang;
  const rows=PRACTICE.rubric.filter(r=>res.crit[r.id]).map(r=>{const [k,n]=res.crit[r.id], lv=tsLevel(k,n);
    return [esc(L(r.t)),`<span class="ts-lv ${lv}">${lv==="good"?ic("check"):lv==="low"?ic("alert"):ic("turn")}${x.sumLine(k,n)}</span>`,esc(L(r.fb[lv]))];});
  /* what to review: every item that was not right, with the hint or the feedback and the right answer */
  const wrong=res.items.filter(i=>!i.ok).map(i=>{
    const step=task.steps.find(s=>s.id===i.id);
    if(step) return `<li><b>${esc(L(step.label))}</b><span>${esc(COACH.message(step,i.code,lg))}</span></li>`;
    const sc=rp.scenes[i.id], right=sc.choices.find(c=>c.ok), mine=i.code.startsWith("choice:")?sc.choices[+i.code.slice(7)]:null;
    return `<li><b>${esc(rp.character.name)}: ${esc(L(sc.text))}</b><span>${mine?esc(L(mine.fb))+" ":x.tsNoAnswer+" "}${x.tsRight} ${esc(L(right.t))}</span></li>`;});
  return `<section class="ts-card" id="ts-card" tabindex="-1" aria-labelledby="ts-card-h">
    <h2 id="ts-card-h" class="sec-h">${x.tsCardH}</h2>
    <p class="ts-total"><b>${x.tsTotal(tot[0],tot[1])}</b> · ${x.time(Math.floor(res.secs/60),res.secs%60)}</p>
    ${rtable(x.tsCap,[x.tsCrit,x.tsScore,x.tsFb],rows)}
    ${wrong.length?`<h3 class="ts-rev-h">${x.tsReview}</h3><ul class="ts-rev">${wrong.join("")}</ul>`:`<p>${x.tsAllRight}</p>`}
    <p class="small muted">${x.store}</p>
    <div class="pr-actions"><button class="btn ghost" id="ts-again">${x.tsAgain}</button><a class="btn quiet" href="#practice">${x.back}</a></div></section>`;
}

function practiceTest(t){
  const x=T().pr, st=TS[t.id]||(TS[t.id]={phase:"intro",t0:null,answers:{},armed:false,res:null});
  const task=tsTask(t), rp=tsRp(t), ch=rp.character;
  let body;
  if(st.phase==="intro") body=`<section class="card pad ts-intro"><h2 class="sec-h">${x.tsIntroH}</h2><ul>${x.tsRules.map(r=>`<li>${r}</li>`).join("")}</ul>
      <button class="btn" id="ts-start">${x.tsBegin}</button></section>`;
  else if(st.phase==="done") body=`<div class="card pad">${tsScorecard(t,st.res)}</div>`;
  else body=`<form id="ts-form" novalidate>
      <section class="ts-part" aria-labelledby="ts-p1"><h2 id="ts-p1" class="sec-h">${x.tsPart1}</h2>
        <div class="pr-grid">
          <section class="card pad pr-case" aria-labelledby="case-h"><h3 id="case-h" class="sec-h">${x.caseH} <span class="sample">${x.fictional}</span></h3>
            <dl>${prTask(t.task).caseFile.map(c=>`<dt>${esc(L(c.k))}</dt><dd>${esc(L(c.v))}</dd>`).join("")}</dl></section>
          <section class="portal" aria-labelledby="portal-h"><div class="portal-bar"><h3 id="portal-h">${esc(L(PRACTICE.portal.name))}</h3><span class="sample">${esc(L(PRACTICE.portal.tag))}</span></div>
            <div class="portal-body">${task.steps.map((s,i)=>prField(task,s,i,"test")).join("")}</div></section>
        </div></section>
      <section class="ts-part card pad" aria-labelledby="ts-p2"><h2 id="ts-p2" class="sec-h">${x.tsPart2}</h2>
        <p class="small muted">${esc(L(rp.you))} ${esc(ch.name)}: ${esc(L(ch.role))}</p>
        ${tsScenes(t).map((id,n)=>{const sc=rp.scenes[id];
          return `<fieldset class="ts-q"><legend><span class="rp-av" aria-hidden="true">${esc(ch.initials)}</span><span>${n+1}. ${esc(ch.name)}: ${esc(L(sc.text))}</span></legend>
            ${sc.choices.map((c,i)=>`<label class="pf-opt"><input type="radio" name="tq-${id}" value="${i}" ${st.answers[id]===i?"checked":""}><span>${esc(L(c.t))}</span></label>`).join("")}</fieldset>`;}).join("")}
      </section>
      <p class="msgbox warn" id="ts-warn" ${st.armed?"":"hidden"} role="status">${st.armed?x.tsOpen(st.armed):""}</p>
      <div class="pr-actions"><button type="submit" class="btn" id="ts-finish">${st.armed?x.tsFinishAnyway:x.tsFinish}</button></div></form>`;
  app.innerHTML=`<div class="page-head"><a class="small" href="#practice">${x.back}</a>
      <div class="eyebrow" style="margin-top:var(--s3)">${x.tsEy}</div><h1>${esc(L(t.title))}</h1><p class="muted">${esc(L(t.summary))}</p></div>${body}`;
  bindTest(t);
}

function bindTest(t){
  const x=T().pr, st=TS[t.id], task=tsTask(t), f=document.getElementById("ts-form");
  const b=document.getElementById("ts-start");
  if(b) b.addEventListener("click",()=>{st.phase="run"; st.t0=Date.now(); render(); const h=document.getElementById("ts-p1"); if(h){h.tabIndex=-1; h.focus();} announce(x.tsStarted);});
  const ag=document.getElementById("ts-again");
  if(ag) ag.addEventListener("click",()=>{delete PR_FORM[task.id]; delete TS[t.id]; render(); focusHeading();});
  if(!f) return;
  const upd=e=>{const el=e.target;
    if(el.name&&el.name.startsWith("tq-")){ st.answers[el.name.slice(3)]=+el.value; }
    const sid=el.dataset&&el.dataset.pf; if(sid){ const s=task.steps.find(q=>q.id===sid), v=PR_FORM[task.id]||(PR_FORM[task.id]={});
      if(s.kind==="checks") v[sid]=[...f.querySelectorAll(`input[data-pf="${sid}"]:checked`)].map(n=>n.value);
      else if(s.kind==="confirm") v[sid]=el.checked; else v[sid]=el.value; }
    if(st.armed){ st.armed=false; const w=document.getElementById("ts-warn"); w.hidden=true; document.getElementById("ts-finish").textContent=x.tsFinish; }};
  f.addEventListener("input",upd); f.addEventListener("change",upd);
  f.addEventListener("submit",e=>{e.preventDefault();
    /* first press with empty fields or unanswered questions: say how many, finish on the second press */
    const open=task.steps.filter(s=>checkStep(s,prVal(task,s),S.lang).code==="empty").length+tsScenes(t).filter(id=>st.answers[id]==null).length;
    if(open&&!st.armed){ st.armed=open; const w=document.getElementById("ts-warn"); w.textContent=x.tsOpen(open); w.hidden=false;
      document.getElementById("ts-finish").textContent=x.tsFinishAnyway; return; }
    const res=tsScore(t); st.res=res; st.phase="done";
    res.items.filter(i=>!i.ok&&i.code!=="empty"&&i.code!=="none").forEach(i=>noteMistake(t.id,i.id,i.code));
    saveTestResult(t.id,res); const tt=tsTotal(res); logCoach("test",t.id,"*",tt[0]+"/"+tt[1]); render(); const c=document.getElementById("ts-card"); if(c) c.focus();
    const tot=tsTotal(res); announce(x.tsTotal(tot[0],tot[1])); });
}

/* =========================================================
   Your results: the learner's own practice data from this browser (PS). Never other learners'.
   ========================================================= */
/* What a stored mistake or log entry refers to: owner = task, role-play or test id; item = step or scene id. */
function prItem(owner,item,code){
  const lg=S.lang, x=T().pr;
  const t=prTask(owner), rp=prRp(owner), ts=prTest(owner);
  const task=t||(rp&&rpTask(rp))||(ts&&prTask(ts.task)), dlg=rp||(ts&&tsRp(ts));
  const kind=t?x.walk:rp?x.rpEy:ts?x.tsEy:"";
  const step=task&&task.steps.find(s=>s.id===item);
  if(step) return {kind,label:L(step.label),detail:code==="ok"?x.fbLbl.ok:COACH.message(step,code,lg)};
  const sc=dlg&&dlg.scenes[item];
  if(sc){ const c=code.startsWith("choice:")?sc.choices[+code.slice(7)]:null;
    return {kind,label:dlg.character.name+": "+L(sc.text),detail:c?(c.ok?x.rpOk:x.rpBad)+" "+L(c.fb):x.tsNoAnswer}; }
  if(item==="*"){ const [k,n]=code.split("/"); return {kind,label:t?x.resForm:x.tsCardH,detail:x.tsTotal(+k,+n)}; }
  return null;
}

function practiceResults(){
  const x=T().pr, lg=S.lang;
  const tasks=prTasks(), rps=prRps(), tests=prTests();
  const walkDone=tasks.filter(t=>PS.walk[t.id]&&PS.walk[t.id].done).length, rpDone=rps.filter(r=>PS.role[r.id]&&PS.role[r.id].done).length;
  const runs=tests.flatMap(t=>PS.tests[t.id]||[]);
  const best=runs.length?Math.max(...runs.map(r=>{const [k,n]=tsTotal(r); return Math.round(k/n*100);})):null;
  /* average per criterion over all test attempts, in % */
  const rows=PRACTICE.rubric.map(r=>{const v=runs.filter(u=>u.crit[r.id]).map(u=>u.crit[r.id][0]/u.crit[r.id][1]);
    return v.length?[L(r.t),Math.round(v.reduce((a,b)=>a+b,0)/v.length*100)]:null;}).filter(Boolean);
  const chart=rows.length?chartCard("crit",x.resAvgH,x.resAvgSub(runs.length),rows,-1):`<div class="card pad"><h3>${x.resAvgH}</h3><p class="muted">${x.resNoTests}</p></div>`;
  /* most frequent mistakes (this pathway only) */
  const own=new Set([...tasks,...rps,...tests].map(o=>o.id));
  const top=Object.entries(PS.mistakes).map(([k,n])=>{const [o,i,...c]=k.split("/"); return {o,i,c:c.join("/"),n};})
    .filter(m=>own.has(m.o)).sort((a,b)=>b.n-a.n).slice(0,5).map(m=>({...m,info:prItem(m.o,m.i,m.c)})).filter(m=>m.info);
  const votes=Object.values(PS.fb), up=votes.filter(v=>v==="up").length, down=votes.filter(v=>v==="down").length;
  const log=PS.log.filter(e=>own.has(e.o)).slice(-20).reverse().map(e=>({e,info:prItem(e.o,e.i,e.c)})).filter(r=>r.info);
  const when=ts=>new Date(ts).toLocaleString(LOC(),{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
  const okCode=c=>c==="ok"||/^(\d+)\/\1$/.test(c);
  app.innerHTML=`<div class="page-head"><a class="small" href="#practice">${x.back}</a>
      <div class="eyebrow" style="margin-top:var(--s3)">${x.ey}</div><h1>${x.resH}</h1><p class="muted">${x.resP}</p></div>
    <div class="kpis">
      <div class="card kpi"><b>${x.of(walkDone,tasks.length)}</b><span>${x.resWalk}</span></div>
      <div class="card kpi"><b>${x.of(rpDone,rps.length)}</b><span>${x.resRole}</span></div>
      <div class="card kpi"><b>${runs.length}</b><span>${x.resTests}</span></div>
      <div class="card kpi"><b>${best===null?"–":pct(best)}</b><span>${x.resBest}</span></div></div>
    <div class="res-grid">${chart}
      <section class="card pad" aria-labelledby="res-mis-h"><h3 id="res-mis-h">${x.resMisH}</h3>
        ${top.length?`<ol class="res-mis">${top.map(m=>`<li><b>${esc(m.info.label)}</b><span class="small muted">${esc(m.info.kind)} · ${x.times(m.n)}</span><span>${esc(m.info.detail)}</span></li>`).join("")}</ol>`:`<p class="muted">${x.resNoMis}</p>`}
      </section></div>
    <section class="card pad res-sec" aria-labelledby="res-fb-h"><h3 id="res-fb-h">${x.resFbH}</h3>
      <p>${votes.length?x.resFb(up,down):x.resNoFb}</p></section>
    <section class="res-sec" aria-labelledby="res-log-h"><h3 id="res-log-h">${x.resLogH}</h3><p class="small muted">${x.resLogP}</p>
      ${log.length?rtable(x.resLogCap,x.resLogCols,log.map(({e,info})=>[esc(when(e.ts)),esc(info.kind),esc(info.label),
        `<span class="ev-st ${okCode(e.c)?"ok":"bad"}">${okCode(e.c)?ic("check"):ic("alert")}${esc(info.detail)}</span>`])):`<p class="muted">${x.resNoLog}</p>`}</section>
    <div class="myprog-foot pr-foot"><span class="small muted">${x.store}</span><button class="btn quiet" id="pr-reset">${x.reset}</button></div>`;
  const r=document.getElementById("pr-reset"); let armed=false;
  r.addEventListener("click",()=>{ if(!armed){armed=true;r.textContent=x.resetConfirm;return;}
    resetPS(); [PR_FORM,PR_RES,PR_SUB,PR_COACH,PR_PAST,RP,TS].forEach(o=>Object.keys(o).forEach(k=>delete o[k]));
    render(); announce(x.resetDone); const b=document.getElementById("pr-reset"); if(b) b.focus(); });
}
