/* =========================================================
   AI coach adapter.

   Every coach has the same interface, so the views never need to know which one runs:
     coach.instruction(step, lg)  -> the instruction text for a step
     coach.message(step, code, lg) -> the hint for a result code
     coach.evaluate(step, value, lg) -> {ok, code, msg}
        code: "ok" | "empty" | "wrong" | "opt:<optionId>"
        msg:  a short, specific hint in language lg ("" when ok)

   ScriptedCoach is rule-based: it reads the checks and hints from the data files
   (e.g. js/content/practice-epo.js). It runs entirely in the browser.

   LlmCoachStub marks where a language-model coach could be connected later.
   It is NOT connected. A real one must call a backend you control, which holds
   the API key and talks to the model provider. Never put API keys, tokens or other
   secrets in front-end code: anyone can read every file of this static site.
   ========================================================= */

/* Lower-case, strip accents and turn ß into ss, so "Saugfuß" matches "saugfuss". */
const normTxt=s=>String(s||"").toLowerCase().replace(/ß/g,"ss").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/\s+/g," ").trim();

/* Pick the language version of a data text; a missing language is an error, never English. */
const pickLg=(o,lg)=>{ if(o==null) return ""; if(typeof o!=="object"||Array.isArray(o)) return o;
  if(!(lg in o)){ console.error("Practice data: missing language "+lg,o); return ""; } return o[lg]; };

/* Pure check of one step against a value. value: string, or array of option ids for "checks". */
function checkStep(step,value,lg){
  const c=step.check||{}, h=step.hints||{};
  const empty=Array.isArray(value)?value.length===0:(c.is==="checked"?!value:!String(value||"").trim());
  if(empty) return {ok:false,code:"empty"};
  switch(c.is){
    case "value":{ const want=c.value==="$lang"?lg:c.value; if(value===want) return {ok:true,code:"ok"};
      return {ok:false,code:h.opt&&h.opt[value]?"opt:"+value:"wrong"}; }
    case "contains":{ /* the words of the current language, or of any other language version
        (so an entry typed before a language switch still counts) */
      const v=normTxt(value), sets=[pickLg(c.all,lg)||[],...Object.values(c.all||{})];
      return sets.some(ws=>ws.length&&ws.every(w=>v.includes(normTxt(w))))?{ok:true,code:"ok"}:{ok:false,code:"wrong"}; }
    case "minLen": return String(value).trim().length>=c.n?{ok:true,code:"ok"}:{ok:false,code:"wrong"};
    case "checked": return {ok:true,code:"ok"};
    case "set":{ const v=new Set(value);
      /* first a wrongly ticked option, then a missing one: one clear hint at a time */
      const extra=(c.forbid||[]).find(id=>v.has(id)); if(extra) return {ok:false,code:"opt:"+extra};
      const miss=(c.need||[]).find(id=>!v.has(id)); if(miss) return {ok:false,code:"opt:"+miss};
      return {ok:true,code:"ok"}; }
  }
  console.error("Practice data: unknown check type",c.is,step.id); return {ok:false,code:"wrong"};
}

const ScriptedCoach={
  id:"scripted",
  instruction:(step,lg)=>pickLg(step.instr,lg),
  /* the hint for a result code, in language lg (so a hint can be shown again after a language switch) */
  message(step,code,lg){
    if(code==="ok") return "";
    const h=step.hints||{}, txt=code.startsWith("opt:")?(h.opt||{})[code.slice(4)]:h[code];
    return pickLg(txt||h.wrong||h.empty,lg);
  },
  evaluate(step,value,lg){ const r=checkStep(step,value,lg); return {...r,msg:this.message(step,r.code,lg)}; }
};

/* ---------- guardrails for a future AI coach ----------
   Deterministic checks that run OUTSIDE any model, so a model's reply can never skip them.
   They put the checkable rules of PRACTICE.coach.rules into code. A reply that fails any
   check is not shown; the scripted coach answers instead.
   Learner input: today nothing the learner types leaves the browser. If an AI coach is
   connected, send only the step id and the check result code by default; if free text must
   be sent, the backend must screen it for prompt injection and personal data first. */
const COACH_GUARD={
  maxLen:400,
  /* money amounts in any of the three languages: "EUR 120", "120 €", "€120", "1.234,50 EUR" */
  money:/(\d[\d.,\s]*\s*(€|eur\b|euro))|((€|eur\b)\s*\d)/i,
  check(reply){
    const fails=[];
    if(!reply||typeof reply.ok!=="boolean"||typeof reply.code!=="string"||typeof reply.msg!=="string") fails.push("shape");
    else{
      if(reply.msg.length>this.maxLen) fails.push("too long");
      if(this.money.test(reply.msg)) fails.push("fee amount");
      /* links only to the official sources listed in SRC */
      const urls=reply.msg.match(/https?:\/\/\S+/g)||[], ok=typeof SRC==="undefined"?[]:Object.values(SRC).map(s=>s.u);
      if(urls.some(u=>!ok.includes(u.replace(/[).,;]+$/,"")))) fails.push("unknown link");
    }
    return fails;
  }
};

/* Placeholder for a future LLM-based coach. Not connected; do not add keys here.
   A real version would send {taskId, stepId, code, lg} plus PRACTICE.coach (persona, rules,
   examples) to your own backend endpoint (with authentication, rate limits and a
   data-protection review) and return the same {ok, code, msg} shape. The correctness
   decision (ok/code) should still come from the scripted checks; the model would only word
   the hint. Every reply goes through COACH_GUARD. Until then it uses the scripted coach. */
const LlmCoachStub={
  id:"llm-stub",
  connected:false,
  instruction:(step,lg)=>ScriptedCoach.instruction(step,lg),
  message:(step,code,lg)=>ScriptedCoach.message(step,code,lg),
  evaluate(step,value,lg){
    const reply=ScriptedCoach.evaluate(step,value,lg);   // a backend call would go here
    const fails=COACH_GUARD.check(reply);
    if(fails.length){ console.warn("Coach reply blocked:",fails.join(", ")); return ScriptedCoach.evaluate(step,value,lg); }
    return reply;
  }
};

/* The coach the views use. Switch to another adapter here. */
let COACH=ScriptedCoach;
