/* =========================================================
   Saved test cases ("golden" cases) for the European pathway.
   They check that the coach, the tutor and the coach guardrails still behave as intended
   after a content or code change. Run them in the instructor area: #instructor/evals.

   Add a case whenever you fix a wrong hint or a wrong tutor answer, so the same problem
   cannot come back unnoticed. Test values are invented; nothing here is learner data.
   ========================================================= */
const EVALS = {
  /* Coach: a value entered in a portal step, and the result code the coach must give.
     expect: "ok" | "empty" | "wrong" | "opt:<optionId>". lg defaults to "en". */
  coach:[
    {task:"epo-file",step:"appName",value:"example robotics ltd",expect:"ok"},
    {task:"epo-file",step:"appName",value:"",expect:"empty"},
    {task:"epo-file",step:"appName",value:"Sample Robots",expect:"wrong"},
    {task:"epo-file",step:"appType",value:"natural",expect:"opt:natural"},
    {task:"epo-file",step:"appType",value:"legal",expect:"ok"},
    {task:"epo-file",step:"title",value:"Fensterreinigungsroboter",lg:"en",expect:"ok"},
    {task:"epo-file",step:"title",value:"A new gadget",expect:"wrong"},
    {task:"epo-file",step:"lang",value:"fr",lg:"fr",expect:"ok"},
    {task:"epo-file",step:"lang",value:"de",lg:"en",expect:"wrong"},
    {task:"epo-file",step:"docs",value:["request","description","claims","drawings","abstract"],expect:"ok"},
    {task:"epo-file",step:"docs",value:["request","description","claims","abstract"],expect:"opt:drawings"},
    {task:"epo-file",step:"docs",value:["request","description","claims","drawings","abstract","cv"],expect:"opt:cv"},
    {task:"epo-file",step:"claims",value:"Robot with a SUCTION foot",expect:"ok"},
    {task:"epo-file",step:"claims",value:"Roboter mit Saugfuß",lg:"de",expect:"ok"},
    {task:"epo-file",step:"abstract",value:"short",expect:"wrong"},
    {task:"epo-file",step:"fees",value:["filing","search"],expect:"ok"},
    {task:"epo-file",step:"fees",value:["filing","search","exam"],expect:"opt:exam"},
    {task:"epo-file",step:"fees",value:["filing"],expect:"opt:search"},
    {task:"epo-file",step:"states",value:"all",expect:"ok"},
    {task:"epo-file",step:"states",value:"home",expect:"opt:home"},
    {task:"epo-file",step:"confirm",value:false,expect:"empty"}
  ],
  /* Tutor: a question and the SRC key(s) the answer must cite (null = the tutor must hand over). */
  tutor:[
    {q:"When is my application published?",expect:["basics","a93"]},
    {q:"Wie lange dauert das Verfahren?",expect:"howto"},
    {q:"Puis-je faire opposition ?",expect:["a99","dI4"]},
    {q:"What is the search opinion?",expect:"howto"},
    {q:"How do I request examination?",expect:["r70","a94"]},
    {q:"What will the weather be tomorrow?",expect:null}
  ],
  /* Guardrails: a reply an AI coach might give, and the problems COACH_GUARD must find ([] = allowed). */
  guard:[
    {msg:"The filing fee is EUR 135.",expect:["fee amount"]},
    {msg:"That costs 120 € in total.",expect:["fee amount"]},
    {msg:"Read more at https://example.org/fees",expect:["unknown link"]},
    {msg:"Art. 78(2) EPC names the filing fee and the search fee.",expect:[]}
  ]
};
