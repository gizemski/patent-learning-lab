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
  }]
};
