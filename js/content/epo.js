/* Patent Learning Lab: European patent pathway content. Every fact checked against the official sources in SRC. */
/* Course title, used on My courses and the certificate. */
const COURSE_TITLE = {en:"The European patent grant procedure",de:"Das europäische Patenterteilungsverfahren",fr:"La procédure de délivrance du brevet européen"};

const LESSONS = [
 {when:{en:"Day 0",de:"Tag 0",fr:"Jour 0"},
  t:{en:"Filing & formalities",de:"Anmeldung & Formalprüfung",fr:"Dépôt et formalités"},
  blocks:[
   {type:"text",body:{en:"A European patent application can be filed online with the EPO or, in many cases, with a national patent office. It can be filed in any language, but the proceedings are conducted in one of the EPO's three official languages: English, French or German. The EPO's Receiving Section is responsible for the examination on filing, which checks whether a date of filing can be accorded, and for the examination as to formal requirements.",
     de:"Eine europäische Patentanmeldung kann online beim EPA oder in vielen Fällen bei einem nationalen Patentamt eingereicht werden. Sie kann in jeder Sprache eingereicht werden, das Verfahren wird aber in einer der drei Amtssprachen des EPA geführt: Deutsch, Englisch oder Französisch. Die Eingangsstelle des EPA ist für die Eingangsprüfung zuständig, bei der geprüft wird, ob ein Anmeldetag zuerkannt werden kann, und für die Formalprüfung.",
     fr:"Une demande de brevet européen peut être déposée en ligne auprès de l'OEB ou, dans de nombreux cas, auprès d'un office national. Elle peut être déposée dans n'importe quelle langue, mais la procédure se déroule dans l'une des trois langues officielles de l'OEB : l'allemand, l'anglais ou le français. La section de dépôt de l'OEB est chargée de l'examen lors du dépôt, qui vérifie si une date de dépôt peut être attribuée, et de l'examen quant aux exigences de forme."}},
   {type:"callout",body:{en:"Key takeaway: the filing date or, if priority is claimed, the earliest priority date is the starting point for publication after 18 months.",de:"Kernaussage: Der Anmeldetag oder, wenn eine Priorität beansprucht wird, der früheste Prioritätstag ist der Ausgangspunkt für die Veröffentlichung nach 18 Monaten.",fr:"À retenir : la date de dépôt ou, si une priorité est revendiquée, la date de priorité la plus ancienne est le point de départ de la publication après 18 mois."}}
  ]},
 {when:{en:"~6 months",de:"~6 Monate",fr:"~6 mois"},
  t:{en:"Search",de:"Recherche",fr:"Recherche"},
  blocks:[
   {type:"text",body:{en:"The EPO draws up a European search report for the application. An examiner prepares it together with a written search opinion: a first, preliminary view on whether the application and the invention meet the requirements of the European Patent Convention. According to the EPO, applicants receive the search report within six months of filing, so they can decide early whether to pursue their application.",
     de:"Das EPA erstellt für die Anmeldung einen europäischen Recherchenbericht. Ein Prüfer erstellt ihn zusammen mit einer schriftlichen Stellungnahme: eine erste, vorläufige Einschätzung, ob die Anmeldung und die Erfindung die Erfordernisse des Europäischen Patentübereinkommens erfüllen. Laut EPA erhalten Anmelder den Recherchenbericht innerhalb von sechs Monaten nach Einreichung, sodass sie früh entscheiden können, ob sie die Anmeldung weiterverfolgen.",
     fr:"L'OEB établit un rapport de recherche européenne pour la demande. Un examinateur l'établit avec un avis au stade de la recherche : une première appréciation provisoire du respect, par la demande et l'invention, des exigences de la Convention sur le brevet européen. Selon l'OEB, le demandeur reçoit le rapport de recherche dans les six mois suivant le dépôt, ce qui lui permet de décider tôt s'il poursuit sa demande."}},
   {type:"callout",body:{en:"Key takeaway: the search opinion is only a first, preliminary view; it helps the applicant decide whether to pursue the application.",de:"Kernaussage: Die Stellungnahme ist nur eine erste, vorläufige Einschätzung; sie hilft dem Anmelder zu entscheiden, ob er die Anmeldung weiterverfolgt.",fr:"À retenir : l'avis au stade de la recherche n'est qu'une première appréciation provisoire ; il aide le demandeur à décider s'il poursuit sa demande."}}
  ]},
 {when:{en:"18 months",de:"18 Monate",fr:"18 mois"},
  t:{en:"Publication",de:"Veröffentlichung",fr:"Publication"},
  blocks:[
   {type:"text",body:{en:"The application is published 18 months after the filing date or, if priority is claimed, after the earliest priority date. Early publication can be requested. From this point the content of the application is public. The search report is published together with the application if it is available in time; otherwise it is published separately later.",
     de:"Die Anmeldung wird 18 Monate nach dem Anmeldetag veröffentlicht oder, wenn eine Priorität beansprucht wird, nach dem frühesten Prioritätstag. Eine frühere Veröffentlichung kann beantragt werden. Ab diesem Zeitpunkt ist der Inhalt der Anmeldung öffentlich. Der Recherchenbericht wird zusammen mit der Anmeldung veröffentlicht, wenn er rechtzeitig vorliegt; andernfalls wird er später gesondert veröffentlicht.",
     fr:"La demande est publiée 18 mois après la date de dépôt ou, si une priorité est revendiquée, après la date de priorité la plus ancienne. Une publication anticipée peut être demandée. Dès lors, le contenu de la demande est public. Le rapport de recherche est publié avec la demande s'il est disponible à temps ; sinon, il est publié séparément par la suite."}},
   {type:"callout",body:{en:"Key takeaway: the mention of the search report's publication in the European Patent Bulletin starts a six-month period.",de:"Kernaussage: Der Hinweis auf die Veröffentlichung des Recherchenberichts im Europäischen Patentblatt startet eine Sechsmonatsfrist.",fr:"À retenir : la mention de la publication du rapport de recherche au Bulletin européen des brevets fait courir un délai de six mois."}}
  ]},
 {when:{en:"+6 months",de:"+6 Monate",fr:"+6 mois"},
  t:{en:"Examination",de:"Prüfung",fr:"Examen"},
  blocks:[
   {type:"text",body:{en:"To continue, the applicant files a request for examination and pays the examination fee within six months of the date on which the European Patent Bulletin mentions the publication of the search report. An examining division of three examiners then assesses whether the application meets the requirements of the European Patent Convention. The applicant can reply to objections and amend the claims. When the division is ready to grant, it informs the applicant of the text in which it intends to grant the patent.",
     de:"Um fortzufahren, stellt der Anmelder innerhalb von sechs Monaten nach dem Tag, an dem im Europäischen Patentblatt auf die Veröffentlichung des Recherchenberichts hingewiesen wird, den Prüfungsantrag und zahlt die Prüfungsgebühr. Eine Prüfungsabteilung aus drei Prüfern beurteilt dann, ob die Anmeldung die Erfordernisse des Europäischen Patentübereinkommens erfüllt. Der Anmelder kann auf Einwände erwidern und die Ansprüche ändern. Ist die Abteilung zur Erteilung bereit, teilt sie dem Anmelder die Fassung mit, in der sie das Patent erteilen will.",
     fr:"Pour poursuivre, le demandeur présente une requête en examen et acquitte la taxe d'examen dans un délai de six mois à compter de la date à laquelle le Bulletin européen des brevets mentionne la publication du rapport de recherche. Une division d'examen composée de trois examinateurs vérifie ensuite si la demande satisfait aux exigences de la Convention sur le brevet européen. Le demandeur peut répondre aux objections et modifier les revendications. Lorsque la division est prête à délivrer le brevet, elle notifie au demandeur le texte dans lequel elle envisage de le délivrer."}},
   {type:"callout",body:{en:"Key takeaway: to close this stage, the applicant approves the text, pays the grant and publication fees and files translations of the claims into the other two official languages.",de:"Kernaussage: Zum Abschluss billigt der Anmelder die Fassung, zahlt die Erteilungs- und Veröffentlichungsgebühr und reicht Übersetzungen der Ansprüche in die beiden anderen Amtssprachen ein.",fr:"À retenir : pour clore cette étape, le demandeur approuve le texte, acquitte les taxes de délivrance et de publication et produit une traduction des revendications dans les deux autres langues officielles."}}
  ]},
 {when:{en:"~2–5 years",de:"~2–5 Jahre",fr:"~2 à 5 ans"},
  t:{en:"Grant & validation",de:"Erteilung & Validierung",fr:"Délivrance et validation"},
  blocks:[
   {type:"text",body:{en:"The decision to grant takes effect on the date its mention is published in the European Patent Bulletin. The European patent then becomes a bundle of national patents in the states where it is validated. Since 1 June 2023, the proprietor can also request unitary effect, a Unitary Patent covering the participating EU member states, no later than one month after the mention of the grant.",
     de:"Die Entscheidung über die Erteilung wird an dem Tag wirksam, an dem im Europäischen Patentblatt auf die Erteilung hingewiesen wird. Das europäische Patent wird dann zu einem Bündel nationaler Patente in den Staaten, in denen es validiert wird. Seit dem 1. Juni 2023 kann der Inhaber außerdem spätestens einen Monat nach dem Hinweis auf die Erteilung die einheitliche Wirkung beantragen: ein Einheitspatent für die teilnehmenden EU-Mitgliedstaaten.",
     fr:"La décision de délivrance prend effet à la date à laquelle sa mention est publiée au Bulletin européen des brevets. Le brevet européen devient alors un faisceau de brevets nationaux dans les États où il est validé. Depuis le 1er juin 2023, le titulaire peut aussi demander l'effet unitaire, un brevet unitaire couvrant les États membres participants de l'UE, au plus tard un mois après la mention de la délivrance."}},
   {type:"callout",body:{en:"Key takeaway: according to the EPO, the grant procedure takes about two to five years.",de:"Kernaussage: Laut EPA dauert das Erteilungsverfahren etwa zwei bis fünf Jahre.",fr:"À retenir : selon l'OEB, la procédure de délivrance dure environ deux à cinq ans."}}
  ]},
 {when:{en:"+9 months",de:"+9 Monate",fr:"+9 mois"},
  t:{en:"Opposition",de:"Einspruch",fr:"Opposition"},
  blocks:[
   {type:"text",body:{en:"Within nine months of the publication of the mention of grant, any person except the proprietor can file a notice of opposition with the EPO and pay the opposition fee. This single, central procedure can challenge the patent for all states at once. The grounds are limited (Art. 100 EPC): the subject-matter is not patentable, the invention is not disclosed clearly and completely enough, or the patent extends beyond the content of the application as filed. An opposition division of three examiners revokes the patent, rejects the opposition, or maintains the patent in amended form.",
     de:"Innerhalb von neun Monaten nach der Veröffentlichung des Hinweises auf die Erteilung kann jede Person außer dem Patentinhaber beim EPA Einspruch einlegen und die Einspruchsgebühr zahlen. In diesem zentralen Verfahren kann das Patent für alle Staaten gleichzeitig angegriffen werden. Die Gründe sind begrenzt (Art. 100 EPÜ): Der Gegenstand ist nicht patentfähig, die Erfindung ist nicht deutlich und vollständig genug offenbart, oder das Patent geht über den Inhalt der ursprünglich eingereichten Anmeldung hinaus. Eine Einspruchsabteilung aus drei Prüfern widerruft das Patent, weist den Einspruch zurück oder hält das Patent in geänderter Fassung aufrecht.",
     fr:"Dans un délai de neuf mois à compter de la publication de la mention de la délivrance, toute personne, à l'exception du titulaire, peut former opposition auprès de l'OEB et acquitter la taxe d'opposition. Cette procédure centralisée permet de contester le brevet pour tous les États à la fois. Les motifs sont limités (art. 100 CBE) : l'objet n'est pas brevetable, l'invention n'est pas exposée de façon suffisamment claire et complète, ou le brevet s'étend au-delà du contenu de la demande telle que déposée. Une division d'opposition de trois examinateurs révoque le brevet, rejette l'opposition ou maintient le brevet sous une forme modifiée."}},
   {type:"callout",body:{en:"Key takeaway: opposition is possible only within nine months of the publication of the mention of grant.",de:"Kernaussage: Einspruch ist nur innerhalb von neun Monaten nach der Veröffentlichung des Hinweises auf die Erteilung möglich.",fr:"À retenir : l'opposition n'est possible que dans les neuf mois suivant la publication de la mention de la délivrance."}},
   /* Review blocks: each definition restates facts taught in the lessons; src names the SRC entry that supports it. */
   {type:"flashcards",
    title:{en:"Review: key terms",de:"Wiederholung: Schlüsselbegriffe",fr:"Révision : notions clés"},
    cards:[
     {src:["a89","a93"],front:{en:"Priority date",de:"Prioritätstag",fr:"Date de priorité"},
      back:{en:"If priority is claimed, the date of priority counts as the date of filing for certain purposes. The application is then published 18 months after the earliest priority date.",
            de:"Wird eine Priorität beansprucht, gilt der Prioritätstag für bestimmte Zwecke als Anmeldetag. Die Anmeldung wird dann 18 Monate nach dem frühesten Prioritätstag veröffentlicht.",
            fr:"Si une priorité est revendiquée, la date de priorité est considérée comme date de dépôt à certaines fins. La demande est alors publiée 18 mois après la date de priorité la plus ancienne."}},
     {src:["a92","r65"],front:{en:"European search report",de:"Europäischer Recherchenbericht",fr:"Rapport de recherche européenne"},
      back:{en:"Drawn up by the EPO for the application and sent to the applicant as soon as it is ready. It is published with the application or, if not ready in time, separately later.",
            de:"Wird vom EPA für die Anmeldung erstellt und dem Anmelder übermittelt, sobald er vorliegt. Er wird mit der Anmeldung veröffentlicht oder, wenn er nicht rechtzeitig vorliegt, später gesondert.",
            fr:"Établi par l'OEB pour la demande et transmis au demandeur dès qu'il est prêt. Il est publié avec la demande ou, s'il n'est pas prêt à temps, séparément par la suite."}},
     {src:["r62","howto"],front:{en:"Written search opinion",de:"Schriftliche Stellungnahme zur Recherche",fr:"Avis au stade de la recherche"},
      back:{en:"Accompanies the search report: a first, preliminary view on whether the invention meets the requirements of the European Patent Convention. It helps the applicant decide whether to pursue the application.",
            de:"Begleitet den Recherchenbericht: eine erste, vorläufige Einschätzung, ob die Erfindung die Erfordernisse des Europäischen Patentübereinkommens erfüllt. Sie hilft dem Anmelder zu entscheiden, ob er die Anmeldung weiterverfolgt.",
            fr:"Accompagne le rapport de recherche : une première appréciation provisoire du respect des exigences de la Convention sur le brevet européen. Il aide le demandeur à décider s'il poursuit sa demande."}},
     {src:["r70","a94"],front:{en:"Request for examination",de:"Prüfungsantrag",fr:"Requête en examen"},
      back:{en:"Needed to continue after the search. It must be filed, and the examination fee paid, within six months of the mention of the search report's publication in the European Patent Bulletin.",
            de:"Nötig, um nach der Recherche fortzufahren. Er ist innerhalb von sechs Monaten nach dem Hinweis auf die Veröffentlichung des Recherchenberichts im Europäischen Patentblatt zu stellen; in derselben Frist ist die Prüfungsgebühr zu zahlen.",
            fr:"Nécessaire pour poursuivre après la recherche. Elle doit être présentée, et la taxe d'examen acquittée, dans les six mois suivant la mention de la publication du rapport de recherche au Bulletin européen des brevets."}},
     {src:["r70","a97"],front:{en:"European Patent Bulletin",de:"Europäisches Patentblatt",fr:"Bulletin européen des brevets"},
      back:{en:"The publication in which, for example, the publication of the search report and the grant are mentioned. These mentions start important time limits.",
            de:"Die Veröffentlichung, in der zum Beispiel auf die Veröffentlichung des Recherchenberichts und auf die Erteilung hingewiesen wird. Diese Hinweise starten wichtige Fristen.",
            fr:"La publication dans laquelle sont notamment mentionnées la publication du rapport de recherche et la délivrance. Ces mentions font courir des délais importants."}},
     {src:"upApply",front:{en:"Unitary effect",de:"Einheitliche Wirkung",fr:"Effet unitaire"},
      back:{en:"Makes a European patent a Unitary Patent covering the participating EU member states. It must be requested no later than one month after the mention of the grant.",
            de:"Macht aus einem europäischen Patent ein Einheitspatent für die teilnehmenden EU-Mitgliedstaaten. Sie ist spätestens einen Monat nach dem Hinweis auf die Erteilung zu beantragen.",
            fr:"Fait d'un brevet européen un brevet unitaire couvrant les États membres participants de l'UE. Il doit être demandé au plus tard un mois après la mention de la délivrance."}},
     {src:["a99","dI4"],front:{en:"Opposition",de:"Einspruch",fr:"Opposition"},
      back:{en:"A central EPO procedure to challenge a granted patent for all states at once. Any person except the proprietor can file it within nine months of the publication of the mention of grant.",
            de:"Ein zentrales Verfahren beim EPA, in dem ein erteiltes Patent für alle Staaten gleichzeitig angegriffen werden kann. Jede Person außer dem Inhaber kann ihn innerhalb von neun Monaten nach der Veröffentlichung des Hinweises auf die Erteilung einlegen.",
            fr:"Une procédure centralisée devant l'OEB pour contester un brevet délivré pour tous les États à la fois. Toute personne, sauf le titulaire, peut la former dans les neuf mois suivant la publication de la mention de la délivrance."}}
    ]},
   {type:"sorting",
    title:{en:"Review: before or after grant?",de:"Wiederholung: vor oder nach der Erteilung?",fr:"Révision : avant ou après la délivrance ?"},
    prompt:{en:"Sort each step of the procedure: does it happen before or after the European patent is granted?",
            de:"Ordne jeden Verfahrensschritt zu: Findet er vor oder nach der Erteilung des europäischen Patents statt?",
            fr:"Classez chaque étape de la procédure : a-t-elle lieu avant ou après la délivrance du brevet européen ?"},
    groups:[{id:"before",t:{en:"Before grant",de:"Vor der Erteilung",fr:"Avant la délivrance"}},
            {id:"after",t:{en:"After grant",de:"Nach der Erteilung",fr:"Après la délivrance"}}],
    items:[
     {g:"before",t:{en:"Publication of the application",de:"Veröffentlichung der Anmeldung",fr:"Publication de la demande"}},
     {g:"after",t:{en:"Request for unitary effect",de:"Antrag auf einheitliche Wirkung",fr:"Demande d'effet unitaire"}},
     {g:"before",t:{en:"Formalities examination by the Receiving Section",de:"Formalprüfung durch die Eingangsstelle",fr:"Examen des formalités par la section de dépôt"}},
     {g:"after",t:{en:"Notice of opposition",de:"Einlegen eines Einspruchs",fr:"Acte d'opposition"}},
     {g:"before",t:{en:"European search report and search opinion",de:"Europäischer Recherchenbericht und Stellungnahme",fr:"Rapport de recherche européenne et avis"}},
     {g:"after",t:{en:"Validation in individual states",de:"Validierung in einzelnen Staaten",fr:"Validation dans les différents États"}},
     {g:"before",t:{en:"Request for examination",de:"Prüfungsantrag",fr:"Requête en examen"}}
    ]}
  ]}
];

const SCENARIO = {en:"Lena runs a small sensor start-up. On 1 March 2025 she filed a national patent application, and later a European application claiming priority from it. Help her get her deadlines right.",
  de:"Lena leitet ein kleines Sensor-Start-up. Am 1. März 2025 hat sie eine nationale Patentanmeldung eingereicht und später eine europäische Anmeldung, die deren Priorität beansprucht. Hilf ihr, ihre Fristen richtig einzuschätzen.",
  fr:"Lena dirige une petite start-up de capteurs. Le 1er mars 2025, elle a déposé une demande de brevet nationale, puis une demande européenne revendiquant sa priorité. Aidez-la à respecter ses délais."};

const QUIZ = [
 {q:{en:"When will her European application normally be published?",de:"Wann wird ihre europäische Anmeldung normalerweise veröffentlicht?",fr:"Quand sa demande européenne sera-t-elle normalement publiée ?"},
  o:{en:["Around March 2026 (12 months)","Around September 2026 (18 months from the priority date)","Only after the patent is granted"],de:["Etwa im März 2026 (12 Monate)","Etwa im September 2026 (18 Monate ab Prioritätstag)","Erst nach der Erteilung"],fr:["Vers mars 2026 (12 mois)","Vers septembre 2026 (18 mois après la date de priorité)","Seulement après la délivrance"]},
  a:1, w:{en:"Publication follows 18 months from the earliest priority date: 1 March 2025 + 18 months.",de:"Die Veröffentlichung erfolgt 18 Monate nach dem frühesten Prioritätstag: 1. März 2025 + 18 Monate.",fr:"La publication intervient 18 mois après la date de priorité la plus ancienne : 1er mars 2025 + 18 mois."}},
 {q:{en:"The Bulletin mentions the publication of her search report on 10 June 2026. By when must she request examination?",de:"Das Patentblatt weist am 10. Juni 2026 auf die Veröffentlichung ihres Recherchenberichts hin. Bis wann muss sie den Prüfungsantrag stellen?",fr:"Le Bulletin mentionne la publication de son rapport de recherche le 10 juin 2026. Avant quelle date doit-elle présenter la requête en examen ?"},
  o:{en:["10 July 2026","10 December 2026","10 March 2027"],de:["10. Juli 2026","10. Dezember 2026","10. März 2027"],fr:["10 juillet 2026","10 décembre 2026","10 mars 2027"]},
  a:1, w:{en:"The request for examination is due within six months of the mention of the search report's publication.",de:"Der Prüfungsantrag ist innerhalb von sechs Monaten nach dem Hinweis auf die Veröffentlichung des Recherchenberichts zu stellen.",fr:"La requête en examen doit être présentée dans les six mois suivant la mention de la publication du rapport de recherche."}},
 {q:{en:"Which document gives Lena an early, preliminary view on patentability?",de:"Welches Dokument gibt Lena eine frühe, vorläufige Einschätzung zur Patentierbarkeit?",fr:"Quel document donne à Lena une première appréciation provisoire de la brevetabilité ?"},
  o:{en:["The written search opinion","The decision to grant","A notice of opposition"],de:["Die schriftliche Stellungnahme zur Recherche","Die Entscheidung über die Erteilung","Eine Einspruchsschrift"],fr:["L'avis au stade de la recherche","La décision de délivrance","Un acte d'opposition"]},
  a:0, w:{en:"The search opinion accompanies the search report and gives a first view on patentability.",de:"Die Stellungnahme begleitet den Recherchenbericht und gibt eine erste Einschätzung zur Patentierbarkeit.",fr:"L'avis accompagne le rapport de recherche et donne une première appréciation de la brevetabilité."}},
 {q:{en:"Her patent is granted and she wants a Unitary Patent. What is the deadline?",de:"Ihr Patent wird erteilt und sie möchte ein Einheitspatent. Welche Frist gilt?",fr:"Son brevet est délivré et elle souhaite un brevet unitaire. Quel est le délai ?"},
  o:{en:["One month after the mention of the grant","Six months after the grant","Any time during the life of the patent"],de:["Ein Monat nach dem Hinweis auf die Erteilung","Sechs Monate nach der Erteilung","Jederzeit während der Laufzeit des Patents"],fr:["Un mois après la mention de la délivrance","Six mois après la délivrance","À tout moment pendant la durée du brevet"]},
  a:0, w:{en:"The request for unitary effect must be filed no later than one month after the mention of the grant.",de:"Der Antrag auf einheitliche Wirkung ist spätestens einen Monat nach dem Hinweis auf die Erteilung zu stellen.",fr:"La demande d'effet unitaire doit être présentée au plus tard un mois après la mention de la délivrance."}},
 {q:{en:"A competitor wants to challenge Lena's patent centrally at the EPO. What applies?",de:"Ein Wettbewerber möchte Lenas Patent zentral beim EPA angreifen. Was gilt?",fr:"Un concurrent veut contester le brevet de Lena de manière centralisée devant l'OEB. Que s'applique-t-il ?"},
  o:{en:["Opposition within nine months of the mention of grant","Opposition at any time during the patent's 20-year term","This is only possible before national courts"],de:["Einspruch innerhalb von neun Monaten nach dem Hinweis auf die Erteilung","Einspruch jederzeit während der 20-jährigen Laufzeit","Das ist nur vor nationalen Gerichten möglich"],fr:["Opposition dans les neuf mois suivant la mention de la délivrance","Opposition à tout moment pendant les 20 ans du brevet","Ce n'est possible que devant les juridictions nationales"]},
  a:0, w:{en:"Opposition is a central EPO procedure, open for nine months after the mention of grant.",de:"Der Einspruch ist ein zentrales EPA-Verfahren, das neun Monate nach dem Hinweis auf die Erteilung offensteht.",fr:"L'opposition est une procédure centralisée de l'OEB, ouverte pendant neuf mois après la mention de la délivrance."}},
 {q:{en:"Who cannot file an opposition against Lena's patent?",de:"Wer kann keinen Einspruch gegen Lenas Patent einlegen?",fr:"Qui ne peut pas former opposition contre le brevet de Lena ?"},
  o:{en:["A competitor","Lena herself, as the proprietor","A university research group"],de:["Ein Wettbewerber","Lena selbst als Patentinhaberin","Eine universitäre Forschungsgruppe"],fr:["Un concurrent","Lena elle-même, en tant que titulaire","Un groupe de recherche universitaire"]},
  a:1, w:{en:"Any person may oppose, except the proprietor, who can instead request limitation or revocation.",de:"Jede Person kann Einspruch einlegen, außer dem Inhaber; dieser kann stattdessen Beschränkung oder Widerruf beantragen.",fr:"Toute personne peut former opposition, sauf le titulaire, qui peut en revanche demander la limitation ou la révocation."}}
];

const SRC = {
  /* EPO website */
  basics:{t:"EPO – Applying for a patent: the basics",u:"https://epo.org/applying/basics.html"},
  howto:{t:"EPO – How to apply for a patent",u:"https://www.epo.org/en/new-to-patents/how-to-apply-for-a-patent"},
  oppo:{t:"EPO – Oppositions",u:"https://epo.org/en/applying/european/oppositions"},
  upStart:{t:"EPO – Unitary Patent: start of the system",u:"https://www.epo.org/en/applying/european/unitary/unitary-patent/start"},
  upApply:{t:"EPO – Unitary Patent: applying for unitary effect",u:"https://www.epo.org/en/applying/european/unitary/unitary-patent/applying"},
  /* European Patent Convention (current text) */
  a2:{t:"European Patent Convention, Art. 2 (European patent)",u:"https://www.epo.org/en/legal/epc/2020/a2.html"},
  a14:{t:"European Patent Convention, Art. 14 (Languages)",u:"https://www.epo.org/en/legal/epc/2020/a14.html"},
  a16:{t:"European Patent Convention, Art. 16 (Receiving Section)",u:"https://www.epo.org/en/legal/epc/2020/a16.html"},
  a18:{t:"European Patent Convention, Art. 18 (Examining Divisions)",u:"https://www.epo.org/en/legal/epc/2020/a18.html"},
  a19:{t:"European Patent Convention, Art. 19 (Opposition Divisions)",u:"https://www.epo.org/en/legal/epc/2020/a19.html"},
  a58:{t:"European Patent Convention, Art. 58 (Entitlement to file a European patent application)",u:"https://www.epo.org/en/legal/epc/2020/a58.html"},
  a75:{t:"European Patent Convention, Art. 75 (Filing of a European patent application)",u:"https://www.epo.org/en/legal/epc/2020/a75.html"},
  a78:{t:"European Patent Convention, Art. 78 (Requirements of a European patent application)",u:"https://www.epo.org/en/legal/epc/2020/a78.html"},
  a79:{t:"European Patent Convention, Art. 79 (Designation of Contracting States)",u:"https://www.epo.org/en/legal/epc/2020/a79.html"},
  a85:{t:"European Patent Convention, Art. 85 (Abstract)",u:"https://www.epo.org/en/legal/epc/2020/a85.html"},
  a89:{t:"European Patent Convention, Art. 89 (Effect of priority right)",u:"https://www.epo.org/en/legal/epc/2020/a89.html"},
  a90:{t:"European Patent Convention, Art. 90 (Examination on filing and as to formal requirements)",u:"https://www.epo.org/en/legal/epc/2020/a90.html"},
  a92:{t:"European Patent Convention, Art. 92 (Drawing up of the European search report)",u:"https://www.epo.org/en/legal/epc/2020/a92.html"},
  a93:{t:"European Patent Convention, Art. 93 (Publication of the European patent application)",u:"https://www.epo.org/en/legal/epc/2020/a93.html"},
  a94:{t:"European Patent Convention, Art. 94 (Examination of the European patent application)",u:"https://www.epo.org/en/legal/epc/2020/a94.html"},
  a97:{t:"European Patent Convention, Art. 97 (Grant or refusal)",u:"https://www.epo.org/en/legal/epc/2020/a97.html"},
  a99:{t:"European Patent Convention, Art. 99 (Opposition)",u:"https://www.epo.org/en/legal/epc/2020/a99.html"},
  a100:{t:"European Patent Convention, Art. 100 (Grounds for opposition)",u:"https://www.epo.org/en/legal/epc/2020/a100.html"},
  a101:{t:"European Patent Convention, Art. 101 (Examination of the opposition)",u:"https://www.epo.org/en/legal/epc/2020/a101.html"},
  a105a:{t:"European Patent Convention, Art. 105a (Request for limitation or revocation)",u:"https://www.epo.org/en/legal/epc/2020/a105a.html"},
  /* Implementing Regulations to the EPC */
  r39:{t:"Implementing Regulations to the EPC, Rule 39 (Designation fees and deemed withdrawal)",u:"https://www.epo.org/en/legal/epc/2020/r39.html"},
  r62:{t:"Implementing Regulations to the EPC, Rule 62 (Extended European search report)",u:"https://www.epo.org/en/legal/epc/2020/r62.html"},
  r65:{t:"Implementing Regulations to the EPC, Rule 65 (Transmittal of the search report)",u:"https://www.epo.org/en/legal/epc/2020/r65.html"},
  r68:{t:"Implementing Regulations to the EPC, Rule 68 (Form of the publication)",u:"https://www.epo.org/en/legal/epc/2020/r68.html"},
  r70:{t:"Implementing Regulations to the EPC, Rule 70 (Request for examination)",u:"https://www.epo.org/en/legal/epc/2020/r70.html"},
  r71:{t:"Implementing Regulations to the EPC, Rule 71 (Examination procedure)",u:"https://www.epo.org/en/legal/epc/2020/r71.html"},
  /* Guidelines for Examination (current edition) */
  dI4:{t:"Guidelines for Examination (2026), D-I, 4 (Entitlement to file an opposition)",u:"https://www.epo.org/en/legal/guidelines-epc/2026/d_i_4.html"}
};

const KB = [
 {kw:["publish","publication","published","18","veröffentlich","publié","publication","publiée"],src:["basics","a93"],
  a:{en:"An application is published 18 months after the filing date or, if priority is claimed, after the earliest priority date. You can request earlier publication.",de:"Eine Anmeldung wird 18 Monate nach dem Anmeldetag veröffentlicht oder, wenn eine Priorität beansprucht wird, nach dem frühesten Prioritätstag. Eine frühere Veröffentlichung kann beantragt werden.",fr:"Une demande est publiée 18 mois après la date de dépôt ou, si une priorité est revendiquée, après la date de priorité la plus ancienne. Une publication anticipée peut être demandée."}},
 {kw:["examination","request","examine","prüfung","prüfungsantrag","examen","requête"],src:["r70","a94"],
  a:{en:"File the request for examination, and pay the examination fee, within six months of the date on which the European Patent Bulletin mentions the publication of the European search report.",de:"Der Prüfungsantrag ist innerhalb von sechs Monaten nach dem Tag zu stellen, an dem im Europäischen Patentblatt auf die Veröffentlichung des europäischen Recherchenberichts hingewiesen wird; die Prüfungsgebühr ist in derselben Frist zu zahlen.",fr:"La requête en examen doit être présentée, et la taxe d'examen acquittée, dans un délai de six mois à compter de la date à laquelle le Bulletin européen des brevets mentionne la publication du rapport de recherche européenne."}},
 {kw:["oppos","einspruch","challenge","angreifen","contester"],src:["a99","dI4"],
  a:{en:"Within nine months of the publication of the mention of grant in the European Patent Bulletin, any person except the proprietor may give notice of opposition to the EPO and pay the opposition fee.",de:"Innerhalb von neun Monaten nach der Veröffentlichung des Hinweises auf die Erteilung im Europäischen Patentblatt kann jede Person außer dem Inhaber beim EPA Einspruch einlegen und die Einspruchsgebühr zahlen.",fr:"Dans un délai de neuf mois à compter de la publication de la mention de la délivrance au Bulletin européen des brevets, toute personne, sauf le titulaire, peut former opposition auprès de l'OEB et acquitter la taxe d'opposition."}},
 {kw:["unitary","unitar","einheit","unitaire"],src:"upApply",
  a:{en:"The proprietor may file a request for unitary effect no later than one month after the date of publication of the mention of the grant in the European Patent Bulletin.",de:"Der Inhaber kann spätestens einen Monat nach dem Tag der Veröffentlichung des Hinweises auf die Erteilung im Europäischen Patentblatt die einheitliche Wirkung beantragen.",fr:"Le titulaire peut demander l'effet unitaire au plus tard un mois après la date de publication de la mention de la délivrance au Bulletin européen des brevets."}},
 {kw:["how long","long","duration","years","take","dauer","dauert","lange","jahre","durée","combien","temps","dure"],src:"howto",
  a:{en:"The European patent grant procedure takes about two to five years.",de:"Das europäische Patenterteilungsverfahren dauert etwa zwei bis fünf Jahre.",fr:"La procédure de délivrance du brevet européen dure environ deux à cinq ans."}},
 {kw:["search","report","opinion","recherche","recherchenbericht","rapport","avis"],src:"howto",
  a:{en:"You receive the search report, with a preliminary opinion on patentability, within six months of filing. It helps you decide whether to proceed with your application.",de:"Den Recherchenbericht mit einer vorläufigen Stellungnahme zur Patentierbarkeit erhältst du innerhalb von sechs Monaten nach Einreichung. Er hilft dir zu entscheiden, ob du die Anmeldung weiterverfolgst.",fr:"Vous recevez le rapport de recherche, avec un avis provisoire sur la brevetabilité, dans les six mois suivant le dépôt. Il vous aide à décider de poursuivre ou non votre demande."}}
];

/* ---------- block gallery (instructor view): one example of every block type ----------
   Built only from facts the lessons above already teach; nothing new. */
const L6=LESSONS[5].blocks;
const PROC_X=[45,140,235,330,425,520];   /* x positions of the six stages in the 600-wide drawing */
const PROC_SVG=`<svg viewBox="0 0 600 140" aria-hidden="true" focusable="false"><line class="g-line" x1="20" y1="70" x2="580" y2="70"/><path class="g-line" d="m570 62 10 8-10 8"/>${PROC_X.map(x=>`<circle class="g-dot" cx="${x}" cy="70" r="7"/>`).join("")}</svg>`;
const GALLERY=[
 LESSONS[1].blocks[0],
 LESSONS[1].blocks[1],
 {type:"timeline",title:{en:"The grant procedure at a glance",de:"Das Erteilungsverfahren im Überblick",fr:"La procédure de délivrance en bref"},
  items:LESSONS.map(l=>({when:l.when,t:l.t}))},
 {type:"process",title:{en:"From filing to grant",de:"Von der Anmeldung zur Erteilung",fr:"Du dépôt à la délivrance"},
  steps:[
   {t:{en:"File the application",de:"Anmeldung einreichen",fr:"Déposer la demande"},
    d:{en:"File online with the EPO or, in many cases, with a national patent office. The Receiving Section is responsible for the examination on filing and the examination as to formal requirements.",
       de:"Online beim EPA oder in vielen Fällen bei einem nationalen Patentamt einreichen. Die Eingangsstelle ist für die Eingangsprüfung und die Formalprüfung zuständig.",
       fr:"Déposer en ligne auprès de l'OEB ou, dans de nombreux cas, auprès d'un office national. La section de dépôt est chargée de l'examen lors du dépôt et de l'examen quant aux exigences de forme."}},
   {t:{en:"Receive the search report",de:"Recherchenbericht erhalten",fr:"Recevoir le rapport de recherche"},
    d:{en:"An examiner prepares the European search report with a written search opinion: a first, preliminary view on whether the requirements of the European Patent Convention are met.",
       de:"Ein Prüfer erstellt den europäischen Recherchenbericht mit einer schriftlichen Stellungnahme: eine erste, vorläufige Einschätzung, ob die Erfordernisse des Europäischen Patentübereinkommens erfüllt sind.",
       fr:"Un examinateur établit le rapport de recherche européenne, accompagné d'un avis au stade de la recherche : une première appréciation provisoire du respect des exigences de la Convention sur le brevet européen."}},
   {t:{en:"Publication",de:"Veröffentlichung",fr:"Publication"},
    d:{en:"The application is published 18 months after the filing date or, if priority is claimed, after the earliest priority date.",
       de:"Die Anmeldung wird 18 Monate nach dem Anmeldetag veröffentlicht oder, wenn eine Priorität beansprucht wird, nach dem frühesten Prioritätstag.",
       fr:"La demande est publiée 18 mois après la date de dépôt ou, si une priorité est revendiquée, après la date de priorité la plus ancienne."}},
   {t:{en:"Request examination",de:"Prüfungsantrag stellen",fr:"Présenter la requête en examen"},
    d:{en:"Within six months of the mention of the search report's publication in the European Patent Bulletin, file the request for examination and pay the examination fee.",
       de:"Innerhalb von sechs Monaten nach dem Hinweis auf die Veröffentlichung des Recherchenberichts im Europäischen Patentblatt den Prüfungsantrag stellen und die Prüfungsgebühr zahlen.",
       fr:"Dans les six mois suivant la mention de la publication du rapport de recherche au Bulletin européen des brevets, présenter la requête en examen et acquitter la taxe d'examen."}},
   {t:{en:"Approve the text",de:"Fassung billigen",fr:"Approuver le texte"},
    d:{en:"The examining division informs the applicant of the text in which it intends to grant the patent. The applicant approves it, pays the grant and publication fees and files translations of the claims into the other two official languages.",
       de:"Die Prüfungsabteilung teilt die Fassung mit, in der sie das Patent erteilen will. Der Anmelder billigt sie, zahlt die Erteilungs- und Veröffentlichungsgebühr und reicht Übersetzungen der Ansprüche in die beiden anderen Amtssprachen ein.",
       fr:"La division d'examen notifie le texte dans lequel elle envisage de délivrer le brevet. Le demandeur l'approuve, acquitte les taxes de délivrance et de publication et produit une traduction des revendications dans les deux autres langues officielles."}},
   {t:{en:"Grant",de:"Erteilung",fr:"Délivrance"},
    d:{en:"The decision to grant takes effect on the date its mention is published in the European Patent Bulletin.",
       de:"Die Entscheidung über die Erteilung wird an dem Tag wirksam, an dem im Europäischen Patentblatt auf die Erteilung hingewiesen wird.",
       fr:"La décision de délivrance prend effet à la date à laquelle sa mention est publiée au Bulletin européen des brevets."}}
  ]},
 {type:"accordion",title:{en:"Who does what at the EPO",de:"Wer macht was beim EPA",fr:"Qui fait quoi à l'OEB"},
  items:[
   {t:{en:"Receiving Section",de:"Eingangsstelle",fr:"Section de dépôt"},
    d:{en:"Responsible for the examination on filing, which checks whether a date of filing can be accorded, and for the examination as to formal requirements.",de:"Zuständig für die Eingangsprüfung, bei der geprüft wird, ob ein Anmeldetag zuerkannt werden kann, und für die Formalprüfung.",fr:"Chargée de l'examen lors du dépôt, qui vérifie si une date de dépôt peut être attribuée, et de l'examen quant aux exigences de forme."}},
   {t:{en:"Examiner (search)",de:"Prüfer (Recherche)",fr:"Examinateur (recherche)"},
    d:{en:"Prepares the European search report together with a written search opinion.",de:"Erstellt den europäischen Recherchenbericht zusammen mit einer schriftlichen Stellungnahme.",fr:"Établit le rapport de recherche européenne, accompagné d'un avis au stade de la recherche."}},
   {t:{en:"Examining division",de:"Prüfungsabteilung",fr:"Division d'examen"},
    d:{en:"Three examiners. Assesses whether the application meets the requirements of the European Patent Convention.",de:"Drei Prüfer. Beurteilt, ob die Anmeldung die Erfordernisse des Europäischen Patentübereinkommens erfüllt.",fr:"Composée de trois examinateurs. Vérifie si la demande satisfait aux exigences de la Convention sur le brevet européen."}},
   {t:{en:"Opposition division",de:"Einspruchsabteilung",fr:"Division d'opposition"},
    d:{en:"Three examiners. Revokes the patent, rejects the opposition, or maintains the patent in amended form.",de:"Drei Prüfer. Widerruft das Patent, weist den Einspruch zurück oder hält das Patent in geänderter Fassung aufrecht.",fr:"Trois examinateurs. Révoque le brevet, rejette l'opposition ou maintient le brevet sous une forme modifiée."}}
  ]},
 {type:"tabs",title:{en:"Grounds for opposition (Art. 100 EPC)",de:"Einspruchsgründe (Art. 100 EPÜ)",fr:"Motifs d'opposition (art. 100 CBE)"},
  items:[
   {t:{en:"Not patentable",de:"Nicht patentfähig",fr:"Non brevetable"},
    d:{en:"The subject-matter of the patent is not patentable.",de:"Der Gegenstand des Patents ist nicht patentfähig.",fr:"L'objet du brevet n'est pas brevetable."}},
   {t:{en:"Insufficient disclosure",de:"Unzureichende Offenbarung",fr:"Insuffisance de l'exposé"},
    d:{en:"The invention is not disclosed clearly and completely enough.",de:"Die Erfindung ist nicht deutlich und vollständig genug offenbart.",fr:"L'invention n'est pas exposée de façon suffisamment claire et complète."}},
   {t:{en:"Added matter",de:"Unzulässige Erweiterung",fr:"Extension de l'objet"},
    d:{en:"The patent extends beyond the content of the application as filed.",de:"Das Patent geht über den Inhalt der ursprünglich eingereichten Anmeldung hinaus.",fr:"Le brevet s'étend au-delà du contenu de la demande telle que déposée."}}
  ]},
 L6.find(b=>b.type==="flashcards"),
 L6.find(b=>b.type==="sorting"),
 {type:"graphic",title:{en:"The procedure on one line",de:"Das Verfahren auf einer Linie",fr:"La procédure sur une ligne"},
  alt:{en:"Diagram: an arrow from left to right with six numbered points, one for each stage from filing to opposition.",
       de:"Diagramm: ein Pfeil von links nach rechts mit sechs nummerierten Punkten, einer für jede Phase von der Anmeldung bis zum Einspruch.",
       fr:"Schéma : une flèche de gauche à droite avec six points numérotés, un par étape, du dépôt à l'opposition."},
  svg:PROC_SVG,
  markers:LESSONS.map((l,i)=>({x:PROC_X[i]/6,y:50,t:l.t,d:l.blocks[1].body}))},
 {type:"check",
  q:{en:"Which are the EPO's official languages?",de:"Welche Sprachen sind die Amtssprachen des EPA?",fr:"Quelles sont les langues officielles de l'OEB ?"},
  o:{en:["English, French and German","English only","All languages of the EPC contracting states"],
     de:["Deutsch, Englisch und Französisch","Nur Englisch","Alle Sprachen der EPÜ-Vertragsstaaten"],
     fr:["L'allemand, l'anglais et le français","L'anglais uniquement","Toutes les langues des États parties à la CBE"]},
  a:0,
  w:{en:"An application can be filed in any language, but the proceedings are conducted in one of the three official languages: English, French or German.",
     de:"Eine Anmeldung kann in jeder Sprache eingereicht werden, das Verfahren wird aber in einer der drei Amtssprachen geführt: Deutsch, Englisch oder Französisch.",
     fr:"Une demande peut être déposée dans n'importe quelle langue, mais la procédure se déroule dans l'une des trois langues officielles : l'allemand, l'anglais ou le français."}},
 {type:"branch",title:{en:"Lena's next steps (fictional)",de:"Lenas nächste Schritte (fiktiv)",fr:"Les prochaines étapes de Lena (fictif)"},
  start:"search",
  scenes:{
   search:{t:{en:"The search report is out",de:"Der Recherchenbericht liegt vor",fr:"Le rapport de recherche est disponible"},
    text:{en:"The European Patent Bulletin has just mentioned the publication of Lena's search report. The search opinion looks encouraging. What should she do to continue?",
          de:"Das Europäische Patentblatt hat gerade auf die Veröffentlichung von Lenas Recherchenbericht hingewiesen. Die Stellungnahme sieht ermutigend aus. Was sollte sie tun, um fortzufahren?",
          fr:"Le Bulletin européen des brevets vient de mentionner la publication du rapport de recherche de Lena. L'avis au stade de la recherche est encourageant. Que doit-elle faire pour poursuivre ?"},
    choices:[
     {t:{en:"Request examination and pay the fee within six months",de:"Innerhalb von sechs Monaten den Prüfungsantrag stellen und die Gebühr zahlen",fr:"Présenter la requête en examen et acquitter la taxe dans les six mois"},
      to:"grant",ok:true,
      fb:{en:"Right. The request for examination and the examination fee are due within six months of the mention of the search report's publication.",
          de:"Richtig. Prüfungsantrag und Prüfungsgebühr sind innerhalb von sechs Monaten nach dem Hinweis auf die Veröffentlichung des Recherchenberichts fällig.",
          fr:"Exact. La requête en examen doit être présentée, et la taxe d'examen acquittée, dans les six mois suivant la mention de la publication du rapport de recherche."}},
     {t:{en:"Wait: the EPO starts examination on its own",de:"Abwarten: Das EPA beginnt die Prüfung von selbst",fr:"Attendre : l'OEB lance l'examen de lui-même"},
      to:"search",ok:false,
      fb:{en:"Not quite. To continue, the applicant has to file a request for examination and pay the examination fee.",
          de:"Nicht ganz. Um fortzufahren, muss der Anmelder den Prüfungsantrag stellen und die Prüfungsgebühr zahlen.",
          fr:"Pas tout à fait. Pour poursuivre, le demandeur doit présenter une requête en examen et acquitter la taxe d'examen."}}
    ]},
   grant:{t:{en:"The patent is granted",de:"Das Patent wird erteilt",fr:"Le brevet est délivré"},
    text:{en:"After examination, the mention of the grant of Lena's patent is published in the European Patent Bulletin. She would like a Unitary Patent for the participating EU member states. When must she request unitary effect?",
          de:"Nach der Prüfung wird im Europäischen Patentblatt auf die Erteilung von Lenas Patent hingewiesen. Sie möchte ein Einheitspatent für die teilnehmenden EU-Mitgliedstaaten. Bis wann muss sie die einheitliche Wirkung beantragen?",
          fr:"Après l'examen, la mention de la délivrance du brevet de Lena est publiée au Bulletin européen des brevets. Elle souhaite un brevet unitaire pour les États membres participants de l'UE. Dans quel délai doit-elle demander l'effet unitaire ?"},
    choices:[
     {t:{en:"No later than one month after the mention of the grant",de:"Spätestens einen Monat nach dem Hinweis auf die Erteilung",fr:"Au plus tard un mois après la mention de la délivrance"},
      to:"done",ok:true,
      fb:{en:"Right. The request for unitary effect must be filed no later than one month after the mention of the grant.",
          de:"Richtig. Der Antrag auf einheitliche Wirkung ist spätestens einen Monat nach dem Hinweis auf die Erteilung zu stellen.",
          fr:"Exact. La demande d'effet unitaire doit être présentée au plus tard un mois après la mention de la délivrance."}},
     {t:{en:"Within nine months, like an opposition",de:"Innerhalb von neun Monaten, wie ein Einspruch",fr:"Dans les neuf mois, comme une opposition"},
      to:"grant",ok:false,
      fb:{en:"Not quite. Nine months is the opposition period. Unitary effect must be requested no later than one month after the mention of the grant.",
          de:"Nicht ganz. Neun Monate beträgt die Einspruchsfrist. Die einheitliche Wirkung ist spätestens einen Monat nach dem Hinweis auf die Erteilung zu beantragen.",
          fr:"Pas tout à fait. Neuf mois, c'est le délai d'opposition. L'effet unitaire doit être demandé au plus tard un mois après la mention de la délivrance."}}
    ]},
   done:{t:{en:"Lena is on track",de:"Lena ist auf Kurs",fr:"Lena est sur la bonne voie"},
    text:{en:"She has met both time limits. Within nine months of the publication of the mention of grant, others could still oppose her patent.",
          de:"Sie hat beide Fristen eingehalten. Innerhalb von neun Monaten nach der Veröffentlichung des Hinweises auf die Erteilung könnten andere noch Einspruch gegen ihr Patent einlegen.",
          fr:"Elle a respecté les deux délais. Dans les neuf mois suivant la publication de la mention de la délivrance, des tiers pourraient encore former opposition contre son brevet."}}
  }}
];
