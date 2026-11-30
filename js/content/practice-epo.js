/* =========================================================
   Practice tasks for the European pathway (data only, no logic).
   Edit or add tasks here; js/coach.js and js/views/practice.js read this file.
   The data format is documented in README.md ("Practice data format") and CLAUDE.md.

   Everything here is fictional: the Practice Filing Portal, the company, the people
   and the case file. The portal is a neutral training form and does not copy any
   real patent office's system.

   Facts about the procedure: every step that states one has `src` (one SRC key or a
   list, see js/content/epo.js) and `verify:true`, so it can be re-checked against the
   official text. No fee amounts are given anywhere.
   ========================================================= */
const PRACTICE = {
  portal:{
    name:{en:"Practice Filing Portal",de:"Übungs-Anmeldeportal",fr:"Portail de dépôt d'entraînement"},
    tag:{en:"Fictional training form. Nothing is sent anywhere.",de:"Fiktives Übungsformular. Es wird nichts gesendet.",fr:"Formulaire d'entraînement fictif. Rien n'est envoyé."}
  },

  /* The coach's persona and rules (its "constitution").
     The scripted coach follows them through the hints written in each step.
     A future AI coach (see LlmCoachStub in js/coach.js) would receive them as its instructions,
     and js/coach.js enforces the checkable ones in code (COACH_GUARD). Learners can read them
     in the coach panel under "How this coach works". */
  coach:{
    name:{en:"Coach",de:"Coach",fr:"Coach"},
    intro:{en:"I guide you one step at a time. I check each step and tell you what to fix.",
           de:"Ich führe dich Schritt für Schritt. Ich prüfe jeden Schritt und sage dir, was du ändern musst.",
           fr:"Je vous guide pas à pas. Je vérifie chaque étape et vous dis ce qu'il faut corriger."},
    role:{en:"A patient trainer for people who are new to patent procedure.",
          de:"Eine geduldige Begleitung für alle, die neu im Patentverfahren sind.",
          fr:"Un accompagnement patient pour les personnes qui découvrent la procédure de brevet."},
    tone:{en:"Plain language, short sentences, friendly and specific.",
          de:"Einfache Sprache, kurze Sätze, freundlich und konkret.",
          fr:"Langage simple, phrases courtes, ton aimable et précis."},
    rules:[
      {en:"Give one instruction at a time, and one hint at a time.",de:"Immer nur eine Anweisung und einen Hinweis auf einmal.",fr:"Une seule consigne et une seule indication à la fois."},
      {en:"Never just say \"wrong\": say what is not right and where to look.",de:"Nie nur \"falsch\" sagen: sagen, was nicht stimmt und wo du nachsehen kannst.",fr:"Ne jamais dire seulement « faux » : dire ce qui ne va pas et où regarder."},
      {en:"State only facts that an official source supports, and name the source.",de:"Nur Fakten nennen, die eine amtliche Quelle belegt, und die Quelle angeben.",fr:"N'énoncer que des faits appuyés par une source officielle, et citer la source."},
      {en:"Never give fee amounts. Point to the current official fee schedule.",de:"Nie Gebührenbeträge nennen. Auf das aktuelle amtliche Gebührenverzeichnis verweisen.",fr:"Ne jamais donner de montants de taxes. Renvoyer au barème officiel en vigueur."},
      {en:"Give no legal advice. Hand anything beyond the practice task over to a human expert.",de:"Keine Rechtsberatung. Alles, was über die Übung hinausgeht, an eine menschliche Fachperson weitergeben.",fr:"Aucun conseil juridique. Transmettre à un expert humain tout ce qui dépasse l'exercice."},
      {en:"Remember: the company, the people and the portal are fictional.",de:"Denk daran: Unternehmen, Personen und Portal sind fiktiv.",fr:"Rappel : l'entreprise, les personnes et le portail sont fictifs."}],
    /* Shown when the learner selects "Ask an expert". Nothing is sent anywhere. */
    handover:{en:"That is a good question for a person. In a real course, it would go to a human expert. In this prototype, nothing is sent.",
              de:"Das ist eine gute Frage für einen Menschen. In einem echten Kurs ginge sie an eine menschliche Fachperson. In diesem Prototyp wird nichts gesendet.",
              fr:"C'est une bonne question pour une personne. Dans un vrai cours, elle serait transmise à un expert humain. Dans ce prototype, rien n'est envoyé."},
    /* Example exchanges in the coach's style (few-shot examples for a future AI coach). */
    examples:[
      {learner:{en:"Ticks \"Examination fee\" in the fees step.",de:"Kreuzt im Gebührenschritt \"Prüfungsgebühr\" an.",fr:"Coche « Taxe d'examen » à l'étape des taxes."},
       coach:{en:"Not here. The examination fee belongs to the request for examination (Rule 70 EPC).",de:"Nicht hier. Die Prüfungsgebühr gehört zum Prüfungsantrag (Regel 70 EPÜ).",fr:"Pas ici. La taxe d'examen relève de la requête en examen (règle 70 CBE)."}}]
  },

  /* Scorecard criteria. Steps, role-play scenes and (from increment 4) test mode refer to these ids. */
  rubric:[
    /* fb: one sentence of scorecard feedback per level: good (80 % or more right), mid (50 % or more), low */
    {id:"procedure",t:{en:"Correct procedural step",de:"Richtiger Verfahrensschritt",fr:"Bonne étape de procédure"},
     fb:{good:{en:"You chose the right procedural steps.",de:"Du hast die richtigen Verfahrensschritte gewählt.",fr:"Vous avez choisi les bonnes étapes de procédure."},
         mid:{en:"Some steps were right. Review the order of the procedure in lessons 1 to 4.",de:"Einige Schritte waren richtig. Wiederhole die Reihenfolge des Verfahrens in den Lektionen 1 bis 4.",fr:"Certaines étapes étaient justes. Revoyez l'ordre de la procédure dans les leçons 1 à 4."},
         low:{en:"Review the stages of the procedure in the course, then try again.",de:"Wiederhole die Stationen des Verfahrens im Kurs und versuche es dann noch einmal.",fr:"Revoyez les étapes de la procédure dans le cours, puis réessayez."}}},
    {id:"deadline",t:{en:"Deadline identified",de:"Frist erkannt",fr:"Délai identifié"},
     fb:{good:{en:"You identified the deadline and what starts it.",de:"Du hast die Frist erkannt und weißt, wann sie beginnt.",fr:"Vous avez identifié le délai et ce qui le fait courir."},
         mid:{en:"Part of the deadline was right. Check when the six months start.",de:"Die Frist war teilweise richtig. Prüfe, wann die sechs Monate beginnen.",fr:"Le délai était en partie juste. Vérifiez quand les six mois commencent."},
         low:{en:"Review when the request for examination is due (lesson 4).",de:"Wiederhole, bis wann der Prüfungsantrag fällig ist (Lektion 4).",fr:"Revoyez à quelle date la requête en examen doit être présentée (leçon 4)."}}},
    {id:"fees",t:{en:"Fees explained",de:"Gebühren erklärt",fr:"Taxes expliquées"},
     fb:{good:{en:"You named the right fees and gave no amounts.",de:"Du hast die richtigen Gebühren genannt und keine Beträge geraten.",fr:"Vous avez cité les bonnes taxes sans donner de montants."},
         mid:{en:"Some fee answers were right. Check which fees Art. 78(2) EPC names.",de:"Einige Antworten zu Gebühren waren richtig. Prüfe, welche Gebühren Art. 78 (2) EPÜ nennt.",fr:"Certaines réponses sur les taxes étaient justes. Vérifiez quelles taxes prévoit l'article 78(2) CBE."},
         low:{en:"Review which fees belong to the application and which come later.",de:"Wiederhole, welche Gebühren zur Anmeldung gehören und welche später kommen.",fr:"Revoyez quelles taxes relèvent de la demande et lesquelles viennent plus tard."}}},
    {id:"comm",t:{en:"Clear communication",de:"Klare Kommunikation",fr:"Communication claire"},
     fb:{good:{en:"Your replies were clear, polite and honest.",de:"Deine Antworten waren klar, höflich und ehrlich.",fr:"Vos réponses étaient claires, polies et honnêtes."},
         mid:{en:"Mostly clear. Avoid promises and replies that are too short.",de:"Meist klar. Vermeide Versprechen und zu knappe Antworten.",fr:"Plutôt clair. Évitez les promesses et les réponses trop brèves."},
         low:{en:"Answer every question, stay friendly and never promise an outcome.",de:"Beantworte jede Frage, bleib freundlich und versprich nie ein Ergebnis.",fr:"Répondez à chaque question, restez aimable et ne promettez jamais de résultat."}}},
    {id:"complete",t:{en:"Checked completeness",de:"Vollständigkeit geprüft",fr:"Exhaustivité vérifiée"},
     fb:{good:{en:"You filled in the application carefully and completely.",de:"Du hast die Anmeldung sorgfältig und vollständig ausgefüllt.",fr:"Vous avez rempli la demande avec soin et entièrement."},
         mid:{en:"Some parts were missing or wrong. Compare each field with the case file.",de:"Einige Teile fehlten oder waren falsch. Vergleiche jedes Feld mit der Fallakte.",fr:"Certaines parties manquaient ou étaient fausses. Comparez chaque champ avec le dossier."},
         low:{en:"Compare every field with the case file before you finish.",de:"Vergleiche jedes Feld mit der Fallakte, bevor du abschließt.",fr:"Comparez chaque champ avec le dossier avant de terminer."}}}
  ],

  tasks:[{
    id:"epo-file",
    path:"epo",
    modes:["walk"],
    title:{en:"Prepare a European patent application",de:"Eine europäische Patentanmeldung vorbereiten",fr:"Préparer une demande de brevet européen"},
    summary:{en:"Fill in the practice form for a fictional company, step by step, using the case file.",
             de:"Fülle das Übungsformular für ein fiktives Unternehmen Schritt für Schritt mit Hilfe der Fallakte aus.",
             fr:"Remplissez pas à pas le formulaire d'entraînement pour une entreprise fictive, à l'aide du dossier."},

    /* The case file the learner works from. All of it is invented. */
    caseFile:[
      {k:{en:"Applicant",de:"Anmelder",fr:"Demandeur"},
       v:{en:"Example Robotics Ltd., a company (fictional)",de:"Example Robotics Ltd., ein Unternehmen (fiktiv)",fr:"Example Robotics Ltd., une société (fictive)"}},
      {k:{en:"Inventor",de:"Erfinderin",fr:"Inventrice"},
       v:{en:"Mira Sample (fictional)",de:"Mira Sample (fiktiv)",fr:"Mira Sample (fictive)"}},
      {k:{en:"Title of the invention",de:"Bezeichnung der Erfindung",fr:"Titre de l'invention"},
       v:{en:"Window-cleaning robot with a suction foot",de:"Fensterreinigungsroboter mit Saugfuß",fr:"Robot laveur de vitres à ventouse"}},
      {k:{en:"Documents ready",de:"Fertige Unterlagen",fr:"Documents prêts"},
       v:{en:"Request for grant, description (it refers to Figures 1 and 2), claims, drawings (Figures 1 and 2), abstract. Also in the folder: the inventor's CV and a market study.",
          de:"Erteilungsantrag, Beschreibung (sie verweist auf die Figuren 1 und 2), Patentansprüche, Zeichnungen (Figuren 1 und 2), Zusammenfassung. Außerdem im Ordner: der Lebenslauf der Erfinderin und eine Marktstudie.",
          fr:"Requête en délivrance, description (elle renvoie aux figures 1 et 2), revendications, dessins (figures 1 et 2), abrégé. Également dans le dossier : le CV de l'inventrice et une étude de marché."}},
      {k:{en:"Claim 1",de:"Patentanspruch 1",fr:"Revendication 1"},
       v:{en:"A window-cleaning robot with a suction foot that holds it on the glass and a rotating brush.",
          de:"Fensterreinigungsroboter mit einem Saugfuß, der ihn an der Scheibe hält, und einer rotierenden Bürste.",
          fr:"Robot laveur de vitres comprenant une ventouse qui le maintient sur la vitre et une brosse rotative."}},
      {k:{en:"Draft abstract",de:"Entwurf der Zusammenfassung",fr:"Projet d'abrégé"},
       v:{en:"A robot cleans windows. A suction foot holds it on the glass while a brush turns.",
          de:"Ein Roboter reinigt Fenster. Ein Saugfuß hält ihn an der Scheibe, während sich eine Bürste dreht.",
          fr:"Un robot nettoie les vitres. Une ventouse le maintient sur la vitre pendant qu'une brosse tourne."}}
    ],

    /* One step = one field in the portal.
       kind:  text | textarea | radio | select | checks | confirm
       check: what counts as correct (see README "Practice data format")
       hints: empty = nothing entered yet, wrong = entered but not right,
              opt = one hint per option (checks/radio), shown when that option is the problem
       rubric: the scorecard criterion this step feeds (used from increment 4 on) */
    steps:[
      {id:"appName", kind:"text", rubric:"complete",
       label:{en:"Applicant name",de:"Name des Anmelders",fr:"Nom du demandeur"},
       instr:{en:"Enter the applicant's name from the case file.",de:"Trage den Namen des Anmelders aus der Fallakte ein.",fr:"Saisissez le nom du demandeur indiqué dans le dossier."},
       check:{is:"contains",all:{en:["example robotics"],de:["example robotics"],fr:["example robotics"]}},
       hints:{empty:{en:"The applicant's name is still empty.",de:"Der Name des Anmelders fehlt noch.",fr:"Le nom du demandeur est encore vide."},
              wrong:{en:"Check the spelling: the case file names Example Robotics Ltd.",de:"Prüfe die Schreibweise: In der Fallakte steht Example Robotics Ltd.",fr:"Vérifiez l'orthographe : le dossier indique Example Robotics Ltd."}}},

      {id:"appType", kind:"radio", rubric:"procedure", src:"a58", verify:true,
       label:{en:"Type of applicant",de:"Art des Anmelders",fr:"Type de demandeur"},
       help:{en:"Art. 58 EPC: a natural or legal person may file a European patent application.",de:"Art. 58 EPÜ: Eine natürliche oder juristische Person kann eine europäische Patentanmeldung einreichen.",fr:"Article 58 CBE : une personne physique ou morale peut déposer une demande de brevet européen."},
       options:[
         {id:"natural",t:{en:"Natural person (an individual)",de:"Natürliche Person (ein Mensch)",fr:"Personne physique (un individu)"}},
         {id:"legal",t:{en:"Legal person (for example a company)",de:"Juristische Person (zum Beispiel ein Unternehmen)",fr:"Personne morale (par exemple une société)"}}],
       instr:{en:"Choose the type of applicant.",de:"Wähle die Art des Anmelders.",fr:"Choisissez le type de demandeur."},
       check:{is:"value",value:"legal"},
       hints:{empty:{en:"Choose one of the two types.",de:"Wähle eine der beiden Arten.",fr:"Choisissez l'un des deux types."},
              opt:{natural:{en:"The applicant is Example Robotics Ltd., a company, not the inventor as a person.",de:"Anmelder ist Example Robotics Ltd., ein Unternehmen, nicht die Erfinderin als Person.",fr:"Le demandeur est Example Robotics Ltd., une société, et non l'inventrice en tant que personne."}}}},

      {id:"title", kind:"text", rubric:"complete",
       label:{en:"Title of the invention",de:"Bezeichnung der Erfindung",fr:"Titre de l'invention"},
       instr:{en:"Enter the title of the invention from the case file.",de:"Trage die Bezeichnung der Erfindung aus der Fallakte ein.",fr:"Saisissez le titre de l'invention indiqué dans le dossier."},
       check:{is:"contains",all:{en:["window","robot"],de:["fenster","roboter"],fr:["vitre","robot"]}},
       hints:{empty:{en:"The title is still empty.",de:"Die Bezeichnung fehlt noch.",fr:"Le titre est encore vide."},
              wrong:{en:"Use the title from the case file. It names a window-cleaning robot.",de:"Nimm die Bezeichnung aus der Fallakte. Sie nennt einen Fensterreinigungsroboter.",fr:"Reprenez le titre du dossier. Il désigne un robot laveur de vitres."}}},

      {id:"lang", kind:"select", rubric:"procedure", src:"a14", verify:true,
       label:{en:"Language of the documents",de:"Sprache der Unterlagen",fr:"Langue des documents"},
       help:{en:"English, French and German are the official languages of the EPO (Art. 14 EPC).",de:"Deutsch, Englisch und Französisch sind die Amtssprachen des EPA (Art. 14 EPÜ).",fr:"L'allemand, l'anglais et le français sont les langues officielles de l'OEB (article 14 CBE)."},
       options:[
         {id:"en",t:{en:"English",de:"Englisch",fr:"Anglais"}},
         {id:"de",t:{en:"German",de:"Deutsch",fr:"Allemand"}},
         {id:"fr",t:{en:"French",de:"Französisch",fr:"Français"}}],
       instr:{en:"Choose the language the case file documents are written in.",de:"Wähle die Sprache, in der die Unterlagen der Fallakte verfasst sind.",fr:"Choisissez la langue dans laquelle les documents du dossier sont rédigés."},
       /* "$lang": the case file is shown in the learner's language, so that is the right answer */
       check:{is:"value",value:"$lang"},
       hints:{empty:{en:"Choose a language.",de:"Wähle eine Sprache.",fr:"Choisissez une langue."},
              wrong:{en:"Look at the case file: which language is it written in?",de:"Sieh dir die Fallakte an: In welcher Sprache ist sie verfasst?",fr:"Regardez le dossier : dans quelle langue est-il rédigé ?"}}},

      {id:"docs", kind:"checks", rubric:"complete", src:"a78", verify:true,
       label:{en:"Documents to include",de:"Beizufügende Unterlagen",fr:"Documents à joindre"},
       help:{en:"Art. 78(1) EPC lists what a European patent application contains.",de:"Art. 78 (1) EPÜ zählt auf, was eine europäische Patentanmeldung enthält.",fr:"L'article 78(1) CBE énumère le contenu d'une demande de brevet européen."},
       options:[
         {id:"request",t:{en:"Request for grant",de:"Erteilungsantrag",fr:"Requête en délivrance"}},
         {id:"description",t:{en:"Description",de:"Beschreibung",fr:"Description"}},
         {id:"claims",t:{en:"Claims",de:"Patentansprüche",fr:"Revendications"}},
         {id:"drawings",t:{en:"Drawings (Figures 1 and 2)",de:"Zeichnungen (Figuren 1 und 2)",fr:"Dessins (figures 1 et 2)"}},
         {id:"abstract",t:{en:"Abstract",de:"Zusammenfassung",fr:"Abrégé"}},
         {id:"cv",t:{en:"Inventor's CV",de:"Lebenslauf der Erfinderin",fr:"CV de l'inventrice"}},
         {id:"market",t:{en:"Market study",de:"Marktstudie",fr:"Étude de marché"}}],
       instr:{en:"Tick every document the application needs, and only those.",de:"Kreuze alle Unterlagen an, die die Anmeldung braucht, und nur diese.",fr:"Cochez tous les documents dont la demande a besoin, et seulement ceux-là."},
       check:{is:"set",need:["request","description","claims","drawings","abstract"],forbid:["cv","market"]},
       hints:{empty:{en:"No document is ticked yet.",de:"Noch keine Unterlage angekreuzt.",fr:"Aucun document n'est encore coché."},
              opt:{
                request:{en:"The request for grant is missing. Art. 78(1) lists it first.",de:"Der Erteilungsantrag fehlt. Art. 78 (1) nennt ihn zuerst.",fr:"La requête en délivrance manque. L'article 78(1) la cite en premier."},
                description:{en:"The description is missing. Art. 78(1) lists it.",de:"Die Beschreibung fehlt. Art. 78 (1) nennt sie.",fr:"La description manque. L'article 78(1) la cite."},
                claims:{en:"The claims are missing. Art. 78(1) asks for one or more claims.",de:"Die Patentansprüche fehlen. Art. 78 (1) verlangt einen oder mehrere.",fr:"Les revendications manquent. L'article 78(1) en demande une ou plusieurs."},
                drawings:{en:"The drawings are missing. The description refers to Figures 1 and 2, and Art. 78(1) lists drawings the description or claims refer to.",de:"Die Zeichnungen fehlen. Die Beschreibung verweist auf die Figuren 1 und 2, und Art. 78 (1) nennt Zeichnungen, auf die sich Beschreibung oder Ansprüche beziehen.",fr:"Les dessins manquent. La description renvoie aux figures 1 et 2, et l'article 78(1) cite les dessins auxquels se réfèrent la description ou les revendications."},
                abstract:{en:"The abstract is missing. Art. 78(1) lists it.",de:"Die Zusammenfassung fehlt. Art. 78 (1) nennt sie.",fr:"L'abrégé manque. L'article 78(1) le cite."},
                cv:{en:"Remove the inventor's CV. Art. 78(1) does not list it.",de:"Entferne den Lebenslauf. Art. 78 (1) nennt ihn nicht.",fr:"Retirez le CV. L'article 78(1) ne le cite pas."},
                market:{en:"Remove the market study. Art. 78(1) does not list it.",de:"Entferne die Marktstudie. Art. 78 (1) nennt sie nicht.",fr:"Retirez l'étude de marché. L'article 78(1) ne la cite pas."}}}},

      {id:"claims", kind:"textarea", rubric:"complete", src:"a78", verify:true,
       label:{en:"Claims",de:"Patentansprüche",fr:"Revendications"},
       instr:{en:"Copy claim 1 from the case file into the claims field.",de:"Übertrage Patentanspruch 1 aus der Fallakte in das Feld für die Ansprüche.",fr:"Recopiez la revendication 1 du dossier dans le champ des revendications."},
       check:{is:"contains",all:{en:["suction foot"],de:["saugfuss"],fr:["ventouse"]}},
       hints:{empty:{en:"The claims field is still empty.",de:"Das Feld für die Ansprüche ist noch leer.",fr:"Le champ des revendications est encore vide."},
              wrong:{en:"This does not look like claim 1. It mentions the suction foot.",de:"Das sieht nicht nach Anspruch 1 aus. Er nennt den Saugfuß.",fr:"Cela ne ressemble pas à la revendication 1. Elle mentionne la ventouse."}}},

      {id:"abstract", kind:"textarea", rubric:"complete", src:"a85", verify:true,
       label:{en:"Abstract",de:"Zusammenfassung",fr:"Abrégé"},
       help:{en:"Art. 85 EPC: the abstract serves for technical information only.",de:"Art. 85 EPÜ: Die Zusammenfassung dient ausschließlich der technischen Information.",fr:"Article 85 CBE : l'abrégé sert exclusivement à des fins d'information technique."},
       instr:{en:"Enter the abstract. You can use the draft from the case file.",de:"Trage die Zusammenfassung ein. Du kannst den Entwurf aus der Fallakte nehmen.",fr:"Saisissez l'abrégé. Vous pouvez reprendre le projet du dossier."},
       check:{is:"minLen",n:20},
       hints:{empty:{en:"The abstract is still empty.",de:"Die Zusammenfassung fehlt noch.",fr:"L'abrégé est encore vide."},
              wrong:{en:"This is too short. Describe the invention in one or two sentences.",de:"Das ist zu kurz. Beschreibe die Erfindung in ein oder zwei Sätzen.",fr:"C'est trop court. Décrivez l'invention en une ou deux phrases."}}},

      {id:"fees", kind:"checks", rubric:"fees", src:["a78","r70","r39"], verify:true,
       label:{en:"Fees for the application",de:"Gebühren für die Anmeldung",fr:"Taxes pour la demande"},
       help:{en:"This practice portal shows no amounts. Always check the current official fee schedule.",de:"Dieses Übungsportal zeigt keine Beträge. Prüfe immer das aktuelle amtliche Gebührenverzeichnis.",fr:"Ce portail d'entraînement n'indique aucun montant. Consultez toujours le barème officiel des taxes en vigueur."},
       options:[
         {id:"filing",t:{en:"Filing fee",de:"Anmeldegebühr",fr:"Taxe de dépôt"}},
         {id:"search",t:{en:"Search fee",de:"Recherchengebühr",fr:"Taxe de recherche"}},
         {id:"exam",t:{en:"Examination fee",de:"Prüfungsgebühr",fr:"Taxe d'examen"}},
         {id:"desig",t:{en:"Designation fee",de:"Benennungsgebühr",fr:"Taxe de désignation"}}],
       instr:{en:"Tick the two fees that Art. 78(2) EPC names for the application.",de:"Kreuze die beiden Gebühren an, die Art. 78 (2) EPÜ für die Anmeldung nennt.",fr:"Cochez les deux taxes que l'article 78(2) CBE prévoit pour la demande."},
       check:{is:"set",need:["filing","search"],forbid:["exam","desig"]},
       hints:{empty:{en:"No fee is ticked yet.",de:"Noch keine Gebühr angekreuzt.",fr:"Aucune taxe n'est encore cochée."},
              opt:{
                filing:{en:"The filing fee is missing. Art. 78(2) names it.",de:"Die Anmeldegebühr fehlt. Art. 78 (2) nennt sie.",fr:"La taxe de dépôt manque. L'article 78(2) la prévoit."},
                search:{en:"The search fee is missing. Art. 78(2) names it.",de:"Die Recherchengebühr fehlt. Art. 78 (2) nennt sie.",fr:"La taxe de recherche manque. L'article 78(2) la prévoit."},
                exam:{en:"Not here. The examination fee belongs to the request for examination (Rule 70 EPC).",de:"Nicht hier. Die Prüfungsgebühr gehört zum Prüfungsantrag (Regel 70 EPÜ).",fr:"Pas ici. La taxe d'examen relève de la requête en examen (règle 70 CBE)."},
                desig:{en:"Not here. Art. 78(2) does not name it; Rule 39 EPC has its own time limit for the designation fee.",de:"Nicht hier. Art. 78 (2) nennt sie nicht; Regel 39 EPÜ hat eine eigene Frist für die Benennungsgebühr.",fr:"Pas ici. L'article 78(2) ne la prévoit pas ; la règle 39 CBE fixe un délai propre pour la taxe de désignation."}}}},

      {id:"states", kind:"radio", rubric:"procedure", src:"a79", verify:true,
       label:{en:"Designated states",de:"Benannte Staaten",fr:"États désignés"},
       options:[
         {id:"all",t:{en:"All Contracting States party to the EPC on the filing date",de:"Alle Vertragsstaaten, die am Anmeldetag dem EPÜ angehören",fr:"Tous les États contractants parties à la CBE à la date de dépôt"}},
         {id:"listed",t:{en:"Only the states I list in this form",de:"Nur die Staaten, die ich in diesem Formular aufliste",fr:"Uniquement les États que j'indique dans ce formulaire"}},
         {id:"home",t:{en:"Only the applicant's home country",de:"Nur das Heimatland des Anmelders",fr:"Uniquement le pays du demandeur"}}],
       instr:{en:"Which states count as designated when the application is filed?",de:"Welche Staaten gelten mit der Einreichung der Anmeldung als benannt?",fr:"Quels États sont réputés désignés lors du dépôt de la demande ?"},
       check:{is:"value",value:"all"},
       hints:{empty:{en:"Choose one answer.",de:"Wähle eine Antwort.",fr:"Choisissez une réponse."},
              opt:{
                listed:{en:"Not quite. Art. 79(1) EPC: all Contracting States party to the EPC on the filing date are deemed designated.",de:"Nicht ganz. Art. 79 (1) EPÜ: Alle Vertragsstaaten, die am Anmeldetag dem EPÜ angehören, gelten als benannt.",fr:"Pas tout à fait. Article 79(1) CBE : tous les États contractants parties à la CBE à la date de dépôt sont réputés désignés."},
                home:{en:"Not quite. Art. 79(1) EPC: all Contracting States party to the EPC on the filing date are deemed designated.",de:"Nicht ganz. Art. 79 (1) EPÜ: Alle Vertragsstaaten, die am Anmeldetag dem EPÜ angehören, gelten als benannt.",fr:"Pas tout à fait. Article 79(1) CBE : tous les États contractants parties à la CBE à la date de dépôt sont réputés désignés."}}}},

      {id:"confirm", kind:"confirm", rubric:"complete",
       label:{en:"I have checked that every part of the application is complete.",de:"Ich habe geprüft, dass alle Teile der Anmeldung vollständig sind.",fr:"J'ai vérifié que toutes les parties de la demande sont complètes."},
       instr:{en:"Check the whole form once more, then confirm that it is complete.",de:"Prüfe das ganze Formular noch einmal und bestätige dann, dass es vollständig ist.",fr:"Vérifiez encore une fois tout le formulaire, puis confirmez qu'il est complet."},
       check:{is:"checked"},
       hints:{empty:{en:"Tick the box once you have checked everything.",de:"Setze das Häkchen, wenn du alles geprüft hast.",fr:"Cochez la case une fois que vous avez tout vérifié."}}}
    ]
    }],

  /* Role-play scenarios: branching dialogue with a fictional character.
     In the dialogue, the characters address each other formally (German "Sie", French "vous"),
     as they would at work; the site itself keeps "du" for the learner. */
  roleplays:[{
    id:"rp-next-steps",
    path:"epo",
    title:{en:"Role-play: an inventor in a hurry",de:"Rollenspiel: Eine Erfinderin in Eile",fr:"Jeu de rôle : une inventrice pressée"},
    summary:{en:"Answer a fictional inventor's questions about the next steps and the fees, and check her file in the practice portal.",
             de:"Beantworte die Fragen einer fiktiven Erfinderin zu den nächsten Schritten und den Gebühren und prüfe ihre Akte im Übungsportal.",
             fr:"Répondez aux questions d'une inventrice fictive sur les prochaines étapes et les taxes, et vérifiez son dossier dans le portail d'entraînement."},
    you:{en:"You are a trainee in a patent support team (fictional).",de:"Du bist Trainee in einem Team für Patentunterstützung (fiktiv).",fr:"Vous êtes stagiaire dans une équipe d'assistance en brevets (fictive)."},
    character:{name:"Mira Sample",initials:"MS",
      role:{en:"Inventor at Example Robotics Ltd. (fictional)",de:"Erfinderin bei Example Robotics Ltd. (fiktiv)",fr:"Inventrice chez Example Robotics Ltd. (fictive)"}},
    /* the walkthrough task whose portal fields the portal scenes use */
    task:"epo-file",
    start:"hello",
    /* Scene kinds:
       talk   = the character says `text`; the learner picks one of `choices`.
                choice: t (reply), ok (true = right), fb (feedback), src (SRC keys, optional).
                A wrong choice keeps the scene so the learner can try again; only the first try is scored.
       portal = the learner completes one step of the practice portal (`step`) before going on.
       end    = the character's last words; the summary follows.
       rubric: the scorecard criteria this scene counts for (first try). next: the scene that follows. */
    scenes:{
      hello:{kind:"talk",rubric:["comm"],next:"checkDocs",
        text:{en:"Hi! We have just finished the documents for our window-cleaning robot. What happens next, and what do we have to pay? I need to tell our investors on Friday!",
              de:"Hallo! Wir haben gerade die Unterlagen für unseren Fensterreinigungsroboter fertiggestellt. Wie geht es weiter, und was müssen wir bezahlen? Ich muss es am Freitag unseren Investoren sagen!",
              fr:"Bonjour ! Nous venons de terminer les documents pour notre robot laveur de vitres. Que se passe-t-il ensuite, et que devons-nous payer ? Je dois en informer nos investisseurs vendredi !"},
        choices:[
          {ok:true,t:{en:"Hello Ms Sample, thank you for your message. I will check your file first, then explain the next steps and the fees.",
                      de:"Guten Tag Frau Sample, danke für Ihre Nachricht. Ich prüfe zuerst Ihre Akte und erkläre Ihnen dann die nächsten Schritte und die Gebühren.",
                      fr:"Bonjour Madame Sample, merci pour votre message. Je vérifie d'abord votre dossier, puis je vous explique les prochaines étapes et les taxes."},
           fb:{en:"Good: friendly, and you tell her what you will do.",de:"Gut: freundlich, und du sagst ihr, was du tun wirst.",fr:"Bien : aimable, et vous lui dites ce que vous allez faire."}},
          {ok:false,t:{en:"The fees are in the fee schedule. Please read it.",de:"Die Gebühren stehen im Gebührenverzeichnis. Bitte lesen Sie dort nach.",fr:"Les taxes figurent dans le barème. Veuillez le consulter."},
           fb:{en:"Too short. She asked two questions; answer both, and be friendly.",de:"Zu knapp. Sie hat zwei Fragen gestellt: Beantworte beide, und sei freundlich.",fr:"Trop bref. Elle a posé deux questions : répondez aux deux, avec amabilité."}},
          {ok:false,t:{en:"Don't worry, your patent will be granted soon.",de:"Keine Sorge, Ihr Patent wird bald erteilt.",fr:"Ne vous inquiétez pas, votre brevet sera bientôt délivré."},
           fb:{en:"Never promise an outcome. Nobody can know yet whether a patent will be granted.",de:"Versprich nie ein Ergebnis. Noch kann niemand wissen, ob ein Patent erteilt wird.",fr:"Ne promettez jamais un résultat. Personne ne peut encore savoir si un brevet sera délivré."}}]},

      checkDocs:{kind:"portal",step:"docs",next:"whatNext",
        text:{en:"Before you answer, check the documents in her file in the practice portal.",de:"Bevor du antwortest, prüfe die Unterlagen ihrer Akte im Übungsportal.",fr:"Avant de répondre, vérifiez les documents de son dossier dans le portail d'entraînement."}},

      whatNext:{kind:"talk",rubric:["procedure"],next:"checkFees",
        text:{en:"Thanks for checking. So what happens after we file?",de:"Danke fürs Prüfen. Was passiert also, nachdem wir eingereicht haben?",fr:"Merci d'avoir vérifié. Que se passe-t-il une fois la demande déposée ?"},
        choices:[
          {ok:true,src:["a90","howto"],t:{en:"First, the EPO checks the formal requirements. It then draws up the search report with a written opinion. According to the EPO, you receive it within six months of filing.",
                      de:"Zuerst prüft das EPA die Formerfordernisse. Dann erstellt es den Recherchenbericht mit einer schriftlichen Stellungnahme. Laut EPA erhalten Sie ihn innerhalb von sechs Monaten nach der Einreichung.",
                      fr:"D'abord, l'OEB examine les exigences de forme. Il établit ensuite le rapport de recherche avec une opinion écrite. Selon l'OEB, vous le recevez dans les six mois suivant le dépôt."},
           fb:{en:"Right, and in the right order.",de:"Richtig, und in der richtigen Reihenfolge.",fr:"Exact, et dans le bon ordre."}},
          {ok:false,src:"a94",t:{en:"The examiners decide on the grant straight away.",de:"Die Prüfer entscheiden sofort über die Erteilung.",fr:"Les examinateurs décident tout de suite de la délivrance."},
           fb:{en:"Not yet. Examination comes later, after a request for examination.",de:"Noch nicht. Die Prüfung kommt später, nach einem Prüfungsantrag.",fr:"Pas encore. L'examen vient plus tard, après une requête en examen."}},
          {ok:false,src:"a93",t:{en:"Your application is published straight away.",de:"Ihre Anmeldung wird sofort veröffentlicht.",fr:"Votre demande est publiée immédiatement."},
           fb:{en:"No. The application is published 18 months after the filing date or, if priority is claimed, after the earliest priority date.",de:"Nein. Die Anmeldung wird 18 Monate nach dem Anmeldetag oder, wenn Priorität beansprucht wird, nach dem frühesten Prioritätstag veröffentlicht.",fr:"Non. La demande est publiée 18 mois après la date de dépôt ou, si une priorité est revendiquée, après la date de priorité la plus ancienne."}}]},

      checkFees:{kind:"portal",step:"fees",next:"pay",
        text:{en:"She asked about fees. Tick the fees for the application in the practice portal first.",de:"Sie hat nach Gebühren gefragt. Kreuze zuerst die Gebühren für die Anmeldung im Übungsportal an.",fr:"Elle a demandé quelles taxes payer. Cochez d'abord les taxes de la demande dans le portail d'entraînement."}},

      pay:{kind:"talk",rubric:["fees","comm"],next:"decide",
        text:{en:"And what do we have to pay?",de:"Und was müssen wir bezahlen?",fr:"Et que devons-nous payer ?"},
        choices:[
          {ok:true,src:["a78","r70","r39"],t:{en:"For the application: the filing fee and the search fee. Later, the examination fee goes with the request for examination, and the designation fee has its own time limit. I can't give you amounts: please check the current official fee schedule.",
                      de:"Für die Anmeldung: die Anmeldegebühr und die Recherchengebühr. Später gehört die Prüfungsgebühr zum Prüfungsantrag, und für die Benennungsgebühr gilt eine eigene Frist. Beträge kann ich Ihnen nicht nennen: Bitte sehen Sie im aktuellen amtlichen Gebührenverzeichnis nach.",
                      fr:"Pour la demande : la taxe de dépôt et la taxe de recherche. Plus tard, la taxe d'examen accompagne la requête en examen, et la taxe de désignation a son propre délai. Je ne peux pas vous donner de montants : consultez le barème officiel des taxes en vigueur."},
           fb:{en:"Clear and complete, and you did not guess any amounts.",de:"Klar und vollständig, und du hast keine Beträge geraten.",fr:"Clair et complet, et vous n'avez deviné aucun montant."}},
          {ok:false,src:"a78",t:{en:"Only the filing fee, that's all.",de:"Nur die Anmeldegebühr, das ist alles.",fr:"Uniquement la taxe de dépôt, c'est tout."},
           fb:{en:"Not complete. Art. 78(2) EPC names the filing fee and the search fee.",de:"Nicht vollständig. Art. 78 (2) EPÜ nennt die Anmeldegebühr und die Recherchengebühr.",fr:"Incomplet. L'article 78(2) CBE prévoit la taxe de dépôt et la taxe de recherche."}},
          {ok:false,t:{en:"It's about 5,000 in total.",de:"Insgesamt ungefähr 5.000.",fr:"Environ 5 000 au total."},
           fb:{en:"Never guess amounts. Point her to the current official fee schedule.",de:"Rate nie Beträge. Verweise sie auf das aktuelle amtliche Gebührenverzeichnis.",fr:"Ne devinez jamais de montants. Renvoyez-la au barème officiel en vigueur."}}]},

      decide:{kind:"talk",rubric:["deadline"],next:"promise",
        text:{en:"When do we have to decide whether to continue after the search?",de:"Bis wann müssen wir entscheiden, ob wir nach der Recherche weitermachen?",fr:"Quand devons-nous décider de poursuivre après la recherche ?"},
        choices:[
          {ok:true,src:"r70",t:{en:"Within six months of the date on which the European Patent Bulletin mentions the publication of the search report. By then, you file the request for examination and pay the examination fee.",
                      de:"Innerhalb von sechs Monaten nach dem Tag, an dem im Europäischen Patentblatt auf die Veröffentlichung des Recherchenberichts hingewiesen wird. Bis dahin stellen Sie den Prüfungsantrag und zahlen die Prüfungsgebühr.",
                      fr:"Dans les six mois à compter de la date à laquelle le Bulletin européen des brevets mentionne la publication du rapport de recherche. D'ici là, vous présentez la requête en examen et payez la taxe d'examen."},
           fb:{en:"Right: the deadline and what to do by then.",de:"Richtig: die Frist und was bis dahin zu tun ist.",fr:"Exact : le délai et ce qu'il faut faire d'ici là."}},
          {ok:false,src:"r70",t:{en:"Within six months of filing.",de:"Innerhalb von sechs Monaten nach der Einreichung.",fr:"Dans les six mois suivant le dépôt."},
           fb:{en:"Close, but the six months run from the mention of the search report's publication in the European Patent Bulletin.",de:"Fast. Die sechs Monate laufen ab dem Hinweis auf die Veröffentlichung des Recherchenberichts im Europäischen Patentblatt.",fr:"Presque. Les six mois courent à compter de la mention de la publication du rapport de recherche au Bulletin européen des brevets."}},
          {ok:false,src:"r70",t:{en:"Whenever you like. There is no time limit.",de:"Wann Sie möchten. Es gibt keine Frist.",fr:"Quand vous voulez. Il n'y a pas de délai."},
           fb:{en:"No. Rule 70 EPC sets a time limit for the request for examination.",de:"Nein. Regel 70 EPÜ setzt eine Frist für den Prüfungsantrag.",fr:"Non. La règle 70 CBE fixe un délai pour la requête en examen."}}]},

      promise:{kind:"talk",rubric:["comm","procedure"],next:"bye",
        text:{en:"Great. Can you promise we will have the patent by Christmas? Our investors would love that.",de:"Super. Können Sie versprechen, dass wir das Patent bis Weihnachten haben? Unsere Investoren würden sich freuen.",fr:"Parfait. Pouvez-vous promettre que nous aurons le brevet d'ici Noël ? Nos investisseurs en seraient ravis."},
        choices:[
          {ok:true,src:"howto",t:{en:"I can't promise an outcome or a date. According to the EPO, the grant procedure takes about two to five years. For advice on your situation, please talk to a patent professional.",
                      de:"Ein Ergebnis oder einen Termin kann ich nicht versprechen. Laut EPA dauert das Erteilungsverfahren etwa zwei bis fünf Jahre. Für eine Beratung zu Ihrer Situation wenden Sie sich bitte an eine Fachperson für Patente.",
                      fr:"Je ne peux promettre ni un résultat ni une date. Selon l'OEB, la procédure de délivrance dure environ deux à cinq ans. Pour un conseil sur votre situation, adressez-vous à un professionnel des brevets."},
           fb:{en:"Honest and polite, with the source of the figure.",de:"Ehrlich und höflich, mit der Quelle der Angabe.",fr:"Honnête et poli, avec la source du chiffre."}},
          {ok:false,t:{en:"Yes, definitely.",de:"Ja, ganz sicher.",fr:"Oui, certainement."},
           fb:{en:"Never promise an outcome or a date.",de:"Versprich nie ein Ergebnis oder einen Termin.",fr:"Ne promettez jamais un résultat ni une date."}},
          {ok:false,t:{en:"No idea, that's not my job.",de:"Keine Ahnung, das ist nicht meine Aufgabe.",fr:"Aucune idée, ce n'est pas mon travail."},
           fb:{en:"Unfriendly and unhelpful. Explain what you can say, and refer her on for the rest.",de:"Unfreundlich und nicht hilfreich. Erkläre, was du sagen kannst, und verweise sie für den Rest weiter.",fr:"Peu aimable et peu utile. Expliquez ce que vous pouvez dire, et orientez-la pour le reste."}}]},

      bye:{kind:"end",
        text:{en:"Thank you, that was really clear! Now I know what to tell our investors.",de:"Danke, das war wirklich klar! Jetzt weiß ich, was ich unseren Investoren sage.",fr:"Merci, c'était vraiment clair ! Je sais maintenant quoi dire à nos investisseurs."}}
    }
  }],

  /* Test mode: the same tasks without coaching. The learner fills in the portal form of `task`
     (no help texts, no hints) and answers the questions of `roleplay` (one try, no feedback).
     The scorecard uses PRACTICE.rubric. */
  tests:[{
    id:"test-epo",
    path:"epo",
    task:"epo-file",
    roleplay:"rp-next-steps",
    title:{en:"Test: prepare the application and advise the inventor",de:"Test: Anmeldung vorbereiten und die Erfinderin beraten",fr:"Test : préparer la demande et conseiller l'inventrice"},
    summary:{en:"The walkthrough and the role-play, on your own: no coach, no hints. You get a scorecard at the end.",
             de:"Die geführte Übung und das Rollenspiel, ganz allein: kein Coach, keine Hinweise. Am Ende bekommst du eine Auswertung.",
             fr:"L'exercice guidé et le jeu de rôle, seul : ni coach ni indications. Vous obtenez une grille d'évaluation à la fin."}
  }]
};
