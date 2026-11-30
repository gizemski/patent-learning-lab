/* =========================================================
   Lesson blocks: every lesson is a list of blocks, and each
   block type is built once here as a reusable component.
   A block type has render(b, lg, id, h) → HTML and, if it is
   interactive, bind(c) to attach its event handlers.
   Texts come from the block's own {en,de,fr} objects and from
   UI[lg].blk. Interactive state lives in memory for this visit
   only (BLK_STATE), so switching language keeps it; nothing is
   saved. See "Lesson blocks" in CLAUDE.md for every type.
   ========================================================= */
const BLK_REG={}, BLK_STATE={};
const BU=lg=>UI[lg].blk;
/* localised text (raw); a missing language is reported, never silently replaced */
function LX(o,lg){ if(o==null) return ""; if(typeof o==="string") return o;
  if(o[lg]===undefined){ console.error("Missing "+lg+" text in block content",o); return ""; } return o[lg]; }
const X=(o,lg)=>esc(LX(o,lg));
const paras=(o,lg)=>LX(o,lg).split(/\n\s*\n/).map(p=>`<p>${esc(p.trim())}</p>`).join("");
const bstate=(id,init)=>BLK_STATE[id]||(BLK_STATE[id]=init());
const hx=h=>Math.min(h,6);
const bTitle=(b,lg,h,id)=>b.title?`<h${hx(h)} class="b-title" id="${id}-t">${X(b.title,lg)}</h${hx(h)}>`:"";
const dis=c=>c?"disabled":"";

/* Render a list of blocks. prefix makes ids unique (e.g. "l3", "pv2-de", "g4");
   h is the heading level for block titles (sub-headings use h+1). */
function renderBlocks(list,lg,prefix,h=3){
  return (list||[]).map((b,i)=>{
    const def=BLOCKS[b.type], id=prefix+"-b"+i;
    if(!def){ console.error("Unknown block type: "+b.type); return ""; }
    BLK_REG[id]={b,lg,h};
    return `<div class="blk blk-${b.type}" id="${id}" data-blk="${id}" lang="${lg}"><div data-body>${def.render(b,lg,id,h)}</div>${def.bind?`<div class="sr-only" aria-live="polite" data-live></div>`:""}</div>`;
  }).join("");
}
/* Attach handlers to every block inside root. Call after inserting renderBlocks() output. */
function bindBlocks(root){
  root.querySelectorAll("[data-blk]").forEach(el=>{
    const r=BLK_REG[el.dataset.blk], def=r&&BLOCKS[r.b.type]; if(!def||!def.bind) return;
    const id=el.id, body=el.querySelector("[data-body]"), live=el.querySelector("[data-live]");
    const c={el,b:r.b,lg:r.lg,h:r.h,id,u:BU(r.lg),st:BLK_STATE[id],
      /* re-render the block and move focus to the first enabled match of the selectors */
      redraw(...sel){ body.innerHTML=def.render(r.b,r.lg,id,r.h); c.st=BLK_STATE[id];
        for(const s of sel){ const f=s&&body.querySelector(s); if(f&&!f.disabled){ f.focus(); return; } } },
      say(msg){ live.textContent=""; setTimeout(()=>{ live.textContent=msg; },60); },
      act(e){ const t=e.target.closest("[data-a]"); return t&&el.contains(t)?t:null; }};
    def.bind(c);
  });
}

const BLOCKS={
  /* ---------- text: paragraphs, separated by a blank line ---------- */
  text:{ render:(b,lg,id,h)=>bTitle(b,lg,h,id)+paras(b.body,lg) },

  /* ---------- callout: highlighted note ---------- */
  callout:{ render:(b,lg,id,h)=>`<div class="callout">${b.title?`<p class="callout-t">${X(b.title,lg)}</p>`:""}${paras(b.body,lg)}</div>` },

  /* ---------- timeline: dated stages as an ordered list ---------- */
  timeline:{ render:(b,lg,id,h)=>bTitle(b,lg,h,id)+`<ol class="b-tl">${b.items.map(it=>
    `<li><span class="b-tl-when">${X(it.when,lg)}</span><span class="b-tl-t">${X(it.t,lg)}</span>${it.d?`<span class="b-tl-d">${X(it.d,lg)}</span>`:""}</li>`).join("")}</ol>` },

  /* ---------- process: one step at a time, or all steps ---------- */
  process:{
    render(b,lg,id,h){
      const u=BU(lg), st=bstate(id,()=>({i:0,all:false})), n=b.steps.length, s=b.steps[st.i], hs=hx(h+1);
      if(st.all) return bTitle(b,lg,h,id)+`<ol class="b-steps-all">${b.steps.map(s=>`<li><b>${X(s.t,lg)}</b>${paras(s.d,lg)}</li>`).join("")}</ol>
        <button class="linkbtn" data-a="mode">${u.showOne}</button>`;
      return bTitle(b,lg,h,id)+`<ol class="b-stepper">${b.steps.map((s,i)=>`<li><button class="b-num ${i===st.i?"cur":i<st.i?"seen":""}" data-a="go" data-i="${i}" ${i===st.i?'aria-current="step"':""} aria-label="${esc(u.step(i+1,n)+": "+LX(s.t,lg))}">${i+1}</button></li>`).join("")}</ol>
        <div class="b-step"><div class="eyebrow">${u.step(st.i+1,n)}</div><h${hs} class="b-step-t">${X(s.t,lg)}</h${hs}>${paras(s.d,lg)}</div>
        <div class="b-row"><button class="btn quiet" data-a="prev" ${dis(st.i===0)}>${u.prev}</button>
          <button class="linkbtn" data-a="mode">${u.showAll}</button>
          <button class="btn" data-a="next" ${dis(st.i===n-1)}>${u.next}</button></div>`;
    },
    bind(c){ c.el.addEventListener("click",e=>{ const a=c.act(e); if(!a) return; const st=c.st, n=c.b.steps.length;
      if(a.dataset.a==="mode"){ st.all=!st.all; c.redraw('[data-a="mode"]'); return; }
      st.i=a.dataset.a==="go"?+a.dataset.i:a.dataset.a==="prev"?Math.max(0,st.i-1):Math.min(n-1,st.i+1);
      const which=a.dataset.a==="go"?`[data-a="go"][data-i="${st.i}"]`:`[data-a="${a.dataset.a}"]`;
      c.redraw(which,'[data-a="next"]','[data-a="prev"]');
      c.say(c.u.step(st.i+1,n)+": "+LX(c.b.steps[st.i].t,c.lg)); }); }
  },

  /* ---------- accordion: headings that open and close panels ---------- */
  accordion:{
    render(b,lg,id,h){ const st=bstate(id,()=>({open:{}})), hi=hx(b.title?h+1:h);
      return bTitle(b,lg,h,id)+`<div class="b-acc">${b.items.map((it,i)=>{const o=!!st.open[i];
        return `<h${hi} class="b-acc-h"><button id="${id}-h${i}" aria-expanded="${o}" aria-controls="${id}-p${i}" data-a="t" data-i="${i}">${ic("chevron")}<span>${X(it.t,lg)}</span></button></h${hi}>
          <div class="b-acc-p" id="${id}-p${i}" role="region" aria-labelledby="${id}-h${i}" ${o?"":"hidden"}>${paras(it.d,lg)}</div>`;}).join("")}</div>`; },
    bind(c){ c.el.addEventListener("click",e=>{ const a=c.act(e); if(!a) return; const i=+a.dataset.i;
      c.st.open[i]=!c.st.open[i]; c.redraw(`[data-a="t"][data-i="${i}"]`); }); }
  },

  /* ---------- tabs: tablist with arrow keys, Home and End ---------- */
  tabs:{
    render(b,lg,id,h){ const st=bstate(id,()=>({i:0})), lbl=b.title?`aria-labelledby="${id}-t"`:`aria-label="${esc(BU(lg).tabs)}"`;
      return bTitle(b,lg,h,id)+`<div class="b-tablist" role="tablist" ${lbl}>${b.items.map((it,i)=>
        `<button role="tab" id="${id}-tab${i}" aria-selected="${i===st.i}" aria-controls="${id}-pan${i}" tabindex="${i===st.i?0:-1}" data-a="tab" data-i="${i}">${X(it.t,lg)}</button>`).join("")}</div>
        ${b.items.map((it,i)=>`<div class="b-tabpanel" role="tabpanel" id="${id}-pan${i}" aria-labelledby="${id}-tab${i}" tabindex="0" ${i===st.i?"":"hidden"}>${paras(it.d,lg)}</div>`).join("")}`; },
    bind(c){ const go=i=>{ c.st.i=i; c.redraw(`[data-a="tab"][data-i="${i}"]`); };
      c.el.addEventListener("click",e=>{ const a=c.act(e); if(a) go(+a.dataset.i); });
      c.el.addEventListener("keydown",e=>{ if(e.target.getAttribute("role")!=="tab") return; const n=c.b.items.length, i=c.st.i;
        const k={ArrowRight:(i+1)%n,ArrowLeft:(i-1+n)%n,Home:0,End:n-1}[e.key]; if(k===undefined) return; e.preventDefault(); go(k); }); }
  },

  /* ---------- flashcards: term on the front, definition on the back ---------- */
  flashcards:{
    render(b,lg,id,h){ const u=BU(lg), st=bstate(id,()=>({i:0,back:false})), n=b.cards.length, cd=b.cards[st.i];
      const src=st.back&&typeof SRC!=="undefined"?[].concat(cd.src||[]).map(k=>SRC[k]).filter(Boolean):[];
      return bTitle(b,lg,h,id)+`<p class="small muted">${u.fcHint}</p>
        <button class="fc ${st.back?"back":""}" data-a="flip"><span class="fc-side">${st.back?u.def:u.term}</span>
          <span class="fc-txt">${X(st.back?cd.back:cd.front,lg)}</span><span class="fc-turn">${ic("turn")}${u.turn}</span></button>
        ${src.length?`<p class="cite">${ic("file")}<span>${u.src}: ${src.map(s=>`<a href="${s.u}" target="_blank" rel="noopener">${esc(s.t)}</a>`).join("; ")}</span></p>`:""}
        <div class="b-row"><button class="btn quiet" data-a="prev" ${dis(st.i===0)}>${u.prevCard}</button>
          <span class="small muted">${u.card(st.i+1,n)}</span>
          <button class="btn quiet" data-a="next" ${dis(st.i===n-1)}>${u.nextCard}</button></div>`; },
    bind(c){ c.el.addEventListener("click",e=>{ const a=c.act(e); if(!a) return; const st=c.st, u=c.u, n=c.b.cards.length;
      if(a.dataset.a==="flip"){ st.back=!st.back; c.redraw('[data-a="flip"]'); const cd=c.b.cards[st.i];
        c.say((st.back?u.def:u.term)+": "+LX(st.back?cd.back:cd.front,c.lg)); return; }
      st.i=a.dataset.a==="prev"?Math.max(0,st.i-1):Math.min(n-1,st.i+1); st.back=false;
      c.redraw(`[data-a="${a.dataset.a}"]`,'[data-a="flip"]');
      c.say(u.card(st.i+1,n)+". "+u.term+": "+LX(c.b.cards[st.i].front,c.lg)); }); }
  },

  /* ---------- sorting: drag cards into groups, or use the buttons on each card ---------- */
  sorting:{
    render(b,lg,id,h){
      const u=BU(lg), st=bstate(id,()=>({pl:{},first:{}})), hs=hx(b.title?h+1:h), n=b.items.length;
      const card=(it,i)=>{ const at=st.pl[i], placed=at!==undefined, ok=at===it.g;
        return `<li class="srt-item ${placed?(ok?"ok":"no"):""}" data-item="${i}">
          ${ok?"":`<span class="srt-grip" aria-hidden="true">${ic("grip")}</span>`}<span class="srt-t">${X(it.t,lg)}</span>
          ${placed?`<span class="srt-fb">${ic(ok?"check":"x")}${ok?u.right:u.wrong}</span>`:""}
          ${ok?"":`<span class="srt-moves">${b.groups.filter(g=>g.id!==at).map(g=>`<button class="chip" data-a="mv" data-i="${i}" data-g="${g.id}" aria-label="${esc(u.moveTo(LX(it.t,lg),LX(g.t,lg)))}">${X(g.t,lg)}</button>`).join("")}</span>`}</li>`; };
      const idx=b.items.map((it,i)=>[it,i]), pool=idx.filter(([,i])=>st.pl[i]===undefined);
      const all=b.items.every((it,i)=>st.pl[i]===it.g), first=b.items.filter((_,i)=>st.first[i]).length;
      return bTitle(b,lg,h,id)+(b.prompt?`<p>${X(b.prompt,lg)}</p>`:"")+`<p class="small muted">${u.sortHint}</p>
        <div class="srt">${pool.length?`<div class="srt-pool"><h${hs} class="srt-h">${u.toSort} (${pool.length})</h${hs}><ul>${pool.map(([it,i])=>card(it,i)).join("")}</ul></div>`:""}
        <div class="srt-groups">${b.groups.map(g=>{ const its=idx.filter(([,i])=>st.pl[i]===g.id);
          return `<div class="srt-zone" data-zone="${g.id}"><h${hs} class="srt-h">${X(g.t,lg)} (${its.length})</h${hs}>${its.length?`<ul>${its.map(([it,i])=>card(it,i)).join("")}</ul>`:`<p class="small muted srt-empty">${u.empty}</p>`}</div>`; }).join("")}</div></div>
        ${all?`<div class="result pass">${ic("check")} ${u.sortDone(first,n)}</div>`:""}
        ${Object.keys(st.pl).length?`<button class="btn quiet srt-reset" data-a="reset">${ic("turn")}${u.restart}</button>`:""}`;
    },
    bind(c){
      const place=(i,g)=>{ const it=c.b.items[i], st=c.st, ok=g===it.g; st.pl[i]=g; if(st.first[i]===undefined) st.first[i]=ok;
        c.redraw(".srt-pool button",".srt-item.no button",".srt-reset");
        const done=c.b.items.every((x,k)=>st.pl[k]===x.g);
        c.say(c.u.placed(LX(it.t,c.lg),LX(c.b.groups.find(x=>x.id===g).t,c.lg))+" "+(ok?c.u.right+".":c.u.wrong)+(done?" "+c.u.sortDone(c.b.items.filter((_,k)=>st.first[k]).length,c.b.items.length):"")); };
      c.el.addEventListener("click",e=>{ const a=c.act(e); if(!a) return;
        if(a.dataset.a==="mv") place(+a.dataset.i,a.dataset.g);
        if(a.dataset.a==="reset"){ BLK_STATE[c.id]={pl:{},first:{}}; c.redraw(".srt-pool button"); } });
      /* pointer dragging (mouse anywhere on a card, touch and pen on the grip) */
      let d=null; const zoneAt=e=>{ const t=document.elementFromPoint(e.clientX,e.clientY); const z=t&&t.closest("[data-zone]"); return z&&c.el.contains(z)?z:null; };
      const clear=()=>c.el.querySelectorAll(".srt-zone.over").forEach(z=>z.classList.remove("over"));
      c.el.addEventListener("pointerdown",e=>{ const it=e.target.closest(".srt-item");
        if(!it||it.classList.contains("ok")||e.target.closest("button")||e.button!==0) return;
        if(e.pointerType!=="mouse"&&!e.target.closest(".srt-grip")) return;
        d={i:+it.dataset.item,it,x:e.clientX,y:e.clientY,moved:false,pid:e.pointerId}; it.setPointerCapture(e.pointerId); });
      c.el.addEventListener("pointermove",e=>{ if(!d||e.pointerId!==d.pid) return; const dx=e.clientX-d.x, dy=e.clientY-d.y;
        if(!d.moved&&Math.hypot(dx,dy)<6) return; d.moved=true; e.preventDefault();
        d.it.classList.add("dragging"); d.it.style.transform=`translate(${dx}px,${dy}px)`;
        const z=zoneAt(e); clear(); if(z) z.classList.add("over"); });
      const end=(e,drop)=>{ if(!d||e.pointerId!==d.pid) return; const x=d; d=null; clear(); if(!x.moved) return;
        x.it.classList.remove("dragging"); x.it.style.transform="";
        const z=drop&&zoneAt(e); if(z&&z.dataset.zone!==c.st.pl[x.i]) place(x.i,z.dataset.zone); };
      c.el.addEventListener("pointerup",e=>end(e,true)); c.el.addEventListener("pointercancel",e=>end(e,false));
    }
  },

  /* ---------- graphic: image or drawing with numbered markers ---------- */
  graphic:{
    render(b,lg,id,h){ const u=BU(lg), st=bstate(id,()=>({sel:null,list:false})), hs=hx(h+1), m=st.sel===null?null:b.markers[st.sel];
      const img=b.svg?`<div class="gfx-svg" role="img" aria-label="${esc(LX(b.alt,lg))}">${b.svg}</div>`:`<img src="${esc(b.src)}" alt="${esc(LX(b.alt,lg))}">`;
      return bTitle(b,lg,h,id)+`<div class="gfx"><div class="gfx-img">${img}${b.markers.map((mk,i)=>
          `<button class="hs ${st.sel===i?"on":""}" style="left:${mk.x}%;top:${mk.y}%" data-a="hs" data-i="${i}" aria-expanded="${st.sel===i}" aria-controls="${id}-panel" aria-label="${esc(u.marker(i+1,LX(mk.t,lg)))}">${i+1}</button>`).join("")}</div>
        <div class="gfx-panel" id="${id}-panel">${m?`<h${hs} class="gfx-t">${st.sel+1}. ${X(m.t,lg)}</h${hs}>${paras(m.d,lg)}`:`<p class="small muted">${u.pick}</p>`}</div>
        <details class="gfx-list" ${st.list?"open":""}><summary>${u.allLabels}</summary><ol>${b.markers.map(mk=>`<li><b>${X(mk.t,lg)}</b>: ${X(mk.d,lg)}</li>`).join("")}</ol></details></div>`; },
    bind(c){ c.el.addEventListener("click",e=>{ const a=c.act(e); if(!a) return; const i=+a.dataset.i;
        c.st.sel=c.st.sel===i?null:i; c.redraw(`[data-a="hs"][data-i="${i}"]`);
        if(c.st.sel!==null){ const m=c.b.markers[i]; c.say(LX(m.t,c.lg)+": "+LX(m.d,c.lg)); } });
      c.el.addEventListener("toggle",e=>{ if(e.target.matches(".gfx-list")) c.st.list=e.target.open; },true); }
  },

  /* ---------- check: one question with feedback ---------- */
  check:{
    render(b,lg,id,h){ const u=BU(lg), st=bstate(id,()=>({pick:null,done:false,err:false}));
      const ok=st.done&&st.pick===b.a;
      const fb=st.done?`${ic(ok?"check":"x")}<span><b>${ok?u.correct:u.notQuite}</b> ${X(b.w,lg)}</span>`:st.err?`<span>${u.chooseFirst}</span>`:"";
      return bTitle(b,lg,h,id)+`<fieldset class="kc"><legend>${X(b.q,lg)}</legend>${LX(b.o,lg).map((o,i)=>
          `<button class="opt ${st.done&&i===b.a?"right":""} ${st.done&&i===st.pick&&i!==b.a?"wrong":""}" data-a="pick" data-i="${i}" aria-pressed="${st.pick===i}" ${st.done?'aria-disabled="true"':""}>${esc(o)}</button>`).join("")}</fieldset>
        <div class="fb kc-fb">${fb}</div>
        <div class="b-row start">${st.done?`<button class="btn quiet" data-a="again">${ic("turn")}${u.again}</button>`:`<button class="btn" data-a="check">${u.check}</button>`}</div>`; },
    bind(c){ c.el.addEventListener("click",e=>{ const a=c.act(e); if(!a) return; const st=c.st, u=c.u;
      if(a.dataset.a==="pick"){ if(st.done) return; st.pick=+a.dataset.i; st.err=false; c.redraw(`[data-a="pick"][data-i="${st.pick}"]`); return; }
      if(a.dataset.a==="again"){ BLK_STATE[c.id]={pick:null,done:false,err:false}; c.redraw('[data-a="pick"]'); return; }
      if(st.pick===null){ st.err=true; c.redraw('[data-a="check"]'); c.say(u.chooseFirst); return; }
      st.done=true; c.redraw('[data-a="again"]'); c.say((st.pick===c.b.a?u.correct:u.notQuite)+" "+LX(c.b.w,c.lg)); }); }
  },

  /* ---------- branch: scenes, choices and feedback ---------- */
  branch:{
    render(b,lg,id,h){ const u=BU(lg), st=bstate(id,()=>({cur:b.start,fb:null,n:0})), s=b.scenes[st.cur], hs=hx(b.title?h+1:h);
      return bTitle(b,lg,h,id)+(st.fb?`<div class="br-fb ${st.fb.ok?"ok":"no"}" tabindex="-1" data-f="fb">${ic(st.fb.ok?"check":"x")}<span>${X(st.fb.t,lg)}</span></div>`:"")+
        `<div class="br-scene"><h${hs} class="br-h" tabindex="-1" data-f="scene">${X(s.t,lg)}</h${hs}>${paras(s.text,lg)}
        ${s.choices&&s.choices.length?`<div class="br-ch" role="group" aria-labelledby="${id}-cl"><p class="small muted" id="${id}-cl">${u.choose}</p>${s.choices.map((ch,i)=>
          `<button class="opt" data-a="go" data-i="${i}">${X(ch.t,lg)}</button>`).join("")}</div>`:`<p class="small muted">${u.end}</p>`}
        ${st.n?`<button class="btn quiet" data-a="restart">${ic("turn")}${u.restart}</button>`:""}</div>`; },
    bind(c){ c.el.addEventListener("click",e=>{ const a=c.act(e); if(!a) return; const st=c.st;
      if(a.dataset.a==="restart"){ BLK_STATE[c.id]={cur:c.b.start,fb:null,n:0}; c.redraw('[data-f="scene"]'); c.say(LX(c.b.scenes[c.b.start].t,c.lg)); return; }
      const ch=c.b.scenes[st.cur].choices[+a.dataset.i]; st.fb=ch.fb?{ok:!!ch.ok,t:ch.fb}:null; st.cur=ch.to; st.n++;
      c.redraw('[data-f="fb"]','[data-f="scene"]');
      c.say((ch.fb?LX(ch.fb,c.lg)+" ":"")+LX(c.b.scenes[st.cur].t,c.lg)); }); }
  }
};
