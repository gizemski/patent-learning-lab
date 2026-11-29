/* Patent Learning Lab: European patent pathway content. Every fact checked against the official sources in SRC. */
/* Course title, used on My courses and the certificate. */
const COURSE_TITLE = {en:"The European patent grant procedure",de:"Das europäische Patenterteilungsverfahren",fr:"La procédure de délivrance du brevet européen"};

const LESSONS = [
 {when:{en:"Day 0",de:"Tag 0",fr:"Jour 0"},
  t:{en:"Filing & formalities",de:"Anmeldung & Formalprüfung",fr:"Dépôt et formalités"},
  blocks:[
   {type:"text",body:{en:"A European patent application can be filed online with the EPO or, in many cases, with a national patent office. It can be filed in any language, but the proceedings are conducted in one of the EPO's three official languages: English, French or German. The Receiving Section first checks whether a filing date can be accorded, then carries out a formalities examination: are the required documents, designations and fees in order?",
     de:"Eine europäische Patentanmeldung kann online beim EPA oder in vielen Fällen bei einem nationalen Patentamt eingereicht werden. Sie kann in jeder Sprache eingereicht werden, das Verfahren wird aber in einer der drei Amtssprachen des EPA geführt: Deutsch, Englisch oder Französisch. Die Eingangsstelle prüft zunächst, ob ein Anmeldetag zuerkannt werden kann, und führt dann die Formalprüfung durch: Sind die erforderlichen Unterlagen, Benennungen und Gebühren in Ordnung?",
     fr:"Une demande de brevet européen peut être déposée en ligne auprès de l'OEB ou, dans de nombreux cas, auprès d'un office national. Elle peut être déposée dans n'importe quelle langue, mais la procédure se déroule dans l'une des trois langues officielles de l'OEB : l'allemand, l'anglais ou le français. La section de dépôt vérifie d'abord si une date de dépôt peut être attribuée, puis procède à l'examen des formalités : les pièces, désignations et taxes requises sont-elles en ordre ?"}},
   {type:"callout",body:{en:"Key takeaway: the filing date, or an earlier priority date, starts the clock for most later time limits.",de:"Kernaussage: Der Anmeldetag oder ein früherer Prioritätstag startet die Uhr für die meisten späteren Fristen.",fr:"À retenir : la date de dépôt, ou une date de priorité antérieure, fait courir la plupart des délais ultérieurs."}}
  ]},
 {when:{en:"~6 months",de:"~6 Monate",fr:"~6 mois"},
  t:{en:"Search",de:"Recherche",fr:"Recherche"},
  blocks:[
   {type:"text",body:{en:"Every application undergoes a mandatory search. A search examiner identifies the relevant prior art and draws up the European search report, together with a written search opinion: a first, preliminary view on whether the invention meets the requirements for patentability. The EPO aims to issue it within about six months of filing, so applicants can decide early whether to continue.",
     de:"Für jede Anmeldung wird eine obligatorische Recherche durchgeführt. Ein Rechercheprüfer ermittelt den relevanten Stand der Technik und erstellt den europäischen Recherchenbericht mit einer schriftlichen Stellungnahme: eine erste, vorläufige Einschätzung, ob die Erfindung die Patentierbarkeitsvoraussetzungen erfüllt. Das EPA strebt an, ihn innerhalb von etwa sechs Monaten nach Einreichung zu erstellen, damit Anmelder früh über das weitere Vorgehen entscheiden können.",
     fr:"Chaque demande fait l'objet d'une recherche obligatoire. Un examinateur identifie l'état de la technique pertinent et établit le rapport de recherche européenne, accompagné d'un avis au stade de la recherche : une première appréciation provisoire de la brevetabilité de l'invention. L'OEB vise à l'émettre dans un délai d'environ six mois à compter du dépôt, afin que le demandeur puisse décider tôt de poursuivre ou non."}},
   {type:"callout",body:{en:"Key takeaway: the search opinion is not a decision, but it is the best early signal of where an application stands.",de:"Kernaussage: Die Stellungnahme ist keine Entscheidung, aber das beste frühe Signal, wo eine Anmeldung steht.",fr:"À retenir : l'avis au stade de la recherche n'est pas une décision, mais c'est le meilleur signal précoce sur la situation d'une demande."}}
  ]},
 {when:{en:"18 months",de:"18 Monate",fr:"18 mois"},
  t:{en:"Publication",de:"Veröffentlichung",fr:"Publication"},
  blocks:[
   {type:"text",body:{en:"The application is published 18 months after the filing date or, if priority is claimed, after the earliest priority date. Early publication can be requested. From this point the invention is public and the application appears in patent databases such as Espacenet. The search report is usually published together with the application, or shortly afterwards.",
     de:"Die Anmeldung wird 18 Monate nach dem Anmeldetag veröffentlicht oder, wenn eine Priorität beansprucht wird, nach dem frühesten Prioritätstag. Eine frühere Veröffentlichung kann beantragt werden. Ab diesem Zeitpunkt ist die Erfindung öffentlich und die Anmeldung erscheint in Patentdatenbanken wie Espacenet. Der Recherchenbericht wird meist zusammen mit der Anmeldung oder kurz danach veröffentlicht.",
     fr:"La demande est publiée 18 mois après la date de dépôt ou, si une priorité est revendiquée, après la date de priorité la plus ancienne. Une publication anticipée peut être demandée. Dès lors, l'invention est publique et la demande apparaît dans des bases de données comme Espacenet. Le rapport de recherche est généralement publié avec la demande, ou peu après."}},
   {type:"callout",body:{en:"Key takeaway: the mention of the search report's publication in the European Patent Bulletin starts a six-month period.",de:"Kernaussage: Der Hinweis auf die Veröffentlichung des Recherchenberichts im Europäischen Patentblatt startet eine Sechsmonatsfrist.",fr:"À retenir : la mention de la publication du rapport de recherche au Bulletin européen des brevets fait courir un délai de six mois."}}
  ]},
 {when:{en:"+6 months",de:"+6 Monate",fr:"+6 mois"},
  t:{en:"Examination",de:"Prüfung",fr:"Examen"},
  blocks:[
   {type:"text",body:{en:"To continue, the applicant files a request for examination and pays the examination fee within six months of the date on which the European Patent Bulletin mentions the publication of the search report. An examining division, normally three examiners, then assesses whether the application meets the requirements of the European Patent Convention. The applicant can reply to objections and amend the claims. When the division is ready to grant, it informs the applicant of the text in which it intends to grant the patent.",
     de:"Um fortzufahren, stellt der Anmelder innerhalb von sechs Monaten nach dem Tag, an dem im Europäischen Patentblatt auf die Veröffentlichung des Recherchenberichts hingewiesen wird, den Prüfungsantrag und zahlt die Prüfungsgebühr. Eine Prüfungsabteilung, in der Regel drei Prüfer, beurteilt dann, ob die Anmeldung die Erfordernisse des Europäischen Patentübereinkommens erfüllt. Der Anmelder kann auf Einwände erwidern und die Ansprüche ändern. Ist die Abteilung zur Erteilung bereit, teilt sie dem Anmelder die Fassung mit, in der sie das Patent erteilen will.",
     fr:"Pour poursuivre, le demandeur présente une requête en examen et acquitte la taxe d'examen dans un délai de six mois à compter de la date à laquelle le Bulletin européen des brevets mentionne la publication du rapport de recherche. Une division d'examen, normalement composée de trois examinateurs, vérifie ensuite si la demande satisfait aux exigences de la Convention sur le brevet européen. Le demandeur peut répondre aux objections et modifier les revendications. Lorsque la division est prête à délivrer le brevet, elle notifie au demandeur le texte dans lequel elle envisage de le délivrer."}},
   {type:"callout",body:{en:"Key takeaway: to close this stage, the applicant approves the text, pays the grant and publication fees and files translations of the claims into the other two official languages.",de:"Kernaussage: Zum Abschluss billigt der Anmelder die Fassung, zahlt die Erteilungs- und Veröffentlichungsgebühr und reicht Übersetzungen der Ansprüche in die beiden anderen Amtssprachen ein.",fr:"À retenir : pour clore cette étape, le demandeur approuve le texte, acquitte les taxes de délivrance et de publication et produit une traduction des revendications dans les deux autres langues officielles."}}
  ]},
 {when:{en:"~2–5 years",de:"~2–5 Jahre",fr:"~2 à 5 ans"},
  t:{en:"Grant & validation",de:"Erteilung & Validierung",fr:"Délivrance et validation"},
  blocks:[
   {type:"text",body:{en:"The decision to grant takes effect on the date its mention is published in the European Patent Bulletin. The European patent then becomes a bundle of national patents in the states where it is validated. Since 1 June 2023, the proprietor can also request unitary effect, a Unitary Patent covering the participating EU member states, no later than one month after the mention of the grant.",
     de:"Die Entscheidung über die Erteilung wird an dem Tag wirksam, an dem im Europäischen Patentblatt auf die Erteilung hingewiesen wird. Das europäische Patent wird dann zu einem Bündel nationaler Patente in den Staaten, in denen es validiert wird. Seit dem 1. Juni 2023 kann der Inhaber außerdem spätestens einen Monat nach dem Hinweis auf die Erteilung die einheitliche Wirkung beantragen: ein Einheitspatent für die teilnehmenden EU-Mitgliedstaaten.",
     fr:"La décision de délivrance prend effet à la date à laquelle sa mention est publiée au Bulletin européen des brevets. Le brevet européen devient alors un faisceau de brevets nationaux dans les États où il est validé. Depuis le 1er juin 2023, le titulaire peut aussi demander l'effet unitaire, un brevet unitaire couvrant les États membres participants de l'UE, au plus tard un mois après la mention de la délivrance."}},
   {type:"callout",body:{en:"Key takeaway: the whole grant procedure typically takes about two to five years from filing.",de:"Kernaussage: Das gesamte Erteilungsverfahren dauert ab Einreichung typischerweise etwa zwei bis fünf Jahre.",fr:"À retenir : la procédure de délivrance dure généralement de deux à cinq ans à compter du dépôt."}}
  ]},
 {when:{en:"+9 months",de:"+9 Monate",fr:"+9 mois"},
  t:{en:"Opposition",de:"Einspruch",fr:"Opposition"},
  blocks:[
   {type:"text",body:{en:"Within nine months of the publication of the mention of grant, any person except the proprietor can file a notice of opposition with the EPO and pay the opposition fee. This single, central procedure can challenge the patent for all states at once. The grounds are limited (Art. 100 EPC): the subject-matter is not patentable, the invention is not disclosed clearly and completely enough, or the patent extends beyond the content of the application as filed. An opposition division of three examiners decides to revoke the patent, maintain it, or maintain it in amended form.",
     de:"Innerhalb von neun Monaten nach der Veröffentlichung des Hinweises auf die Erteilung kann jede Person außer dem Patentinhaber beim EPA Einspruch einlegen und die Einspruchsgebühr zahlen. In diesem zentralen Verfahren kann das Patent für alle Staaten gleichzeitig angegriffen werden. Die Gründe sind begrenzt (Art. 100 EPÜ): Der Gegenstand ist nicht patentfähig, die Erfindung ist nicht deutlich und vollständig genug offenbart, oder das Patent geht über den Inhalt der ursprünglich eingereichten Anmeldung hinaus. Eine Einspruchsabteilung aus drei Prüfern widerruft das Patent, hält es aufrecht oder hält es in geänderter Fassung aufrecht.",
     fr:"Dans un délai de neuf mois à compter de la publication de la mention de la délivrance, toute personne, à l'exception du titulaire, peut former opposition auprès de l'OEB et acquitter la taxe d'opposition. Cette procédure centralisée permet de contester le brevet pour tous les États à la fois. Les motifs sont limités (art. 100 CBE) : l'objet n'est pas brevetable, l'invention n'est pas exposée de façon suffisamment claire et complète, ou le brevet s'étend au-delà du contenu de la demande telle que déposée. Une division d'opposition de trois examinateurs révoque le brevet, le maintient ou le maintient sous une forme modifiée."}},
   {type:"callout",body:{en:"Key takeaway: the nine-month opposition period cannot be extended.",de:"Kernaussage: Die neunmonatige Einspruchsfrist ist nicht verlängerbar.",fr:"À retenir : le délai d'opposition de neuf mois ne peut pas être prolongé."}},
   /* Review blocks: each definition restates facts taught in the lessons; src names the SRC entry that supports it. */
   {type:"flashcards",
    title:{en:"Review: key terms",de:"Wiederholung: Schlüsselbegriffe",fr:"Révision : notions clés"},
    cards:[
     {src:"basics",front:{en:"Priority date",de:"Prioritätstag",fr:"Date de priorité"},
      back:{en:"The date of an earlier application whose priority is claimed. Like the filing date, it starts the clock for most later time limits, for example publication after 18 months.",
            de:"Der Tag einer früheren Anmeldung, deren Priorität beansprucht wird. Wie der Anmeldetag startet er die Uhr für die meisten späteren Fristen, zum Beispiel für die Veröffentlichung nach 18 Monaten.",
            fr:"La date d'une demande antérieure dont la priorité est revendiquée. Comme la date de dépôt, elle fait courir la plupart des délais ultérieurs, par exemple la publication après 18 mois."}},
     {src:"basics",front:{en:"European search report",de:"Europäischer Recherchenbericht",fr:"Rapport de recherche européenne"},
      back:{en:"Lists the relevant prior art identified by a search examiner. Every application undergoes this mandatory search.",
            de:"Führt den relevanten Stand der Technik auf, den ein Rechercheprüfer ermittelt hat. Für jede Anmeldung wird diese obligatorische Recherche durchgeführt.",
            fr:"Recense l'état de la technique pertinent identifié par un examinateur. Chaque demande fait l'objet de cette recherche obligatoire."}},
     {src:"basics",front:{en:"Written search opinion",de:"Schriftliche Stellungnahme zur Recherche",fr:"Avis au stade de la recherche"},
      back:{en:"Accompanies the search report: a first, preliminary view on whether the invention meets the requirements for patentability. It is not a decision.",
            de:"Begleitet den Recherchenbericht: eine erste, vorläufige Einschätzung, ob die Erfindung die Patentierbarkeitsvoraussetzungen erfüllt. Sie ist keine Entscheidung.",
            fr:"Accompagne le rapport de recherche : une première appréciation provisoire de la brevetabilité de l'invention. Ce n'est pas une décision."}},
     {src:"guide",front:{en:"Request for examination",de:"Prüfungsantrag",fr:"Requête en examen"},
      back:{en:"Needed to continue after the search. It must be filed, and the examination fee paid, within six months of the mention of the search report's publication in the European Patent Bulletin.",
            de:"Nötig, um nach der Recherche fortzufahren. Er ist innerhalb von sechs Monaten nach dem Hinweis auf die Veröffentlichung des Recherchenberichts im Europäischen Patentblatt zu stellen; in derselben Frist ist die Prüfungsgebühr zu zahlen.",
            fr:"Nécessaire pour poursuivre après la recherche. Elle doit être présentée, et la taxe d'examen acquittée, dans les six mois suivant la mention de la publication du rapport de recherche au Bulletin européen des brevets."}},
     {src:"guide",front:{en:"European Patent Bulletin",de:"Europäisches Patentblatt",fr:"Bulletin européen des brevets"},
      back:{en:"The publication in which, for example, the publication of the search report and the grant are mentioned. These mentions start important time limits.",
            de:"Die Veröffentlichung, in der zum Beispiel auf die Veröffentlichung des Recherchenberichts und auf die Erteilung hingewiesen wird. Diese Hinweise starten wichtige Fristen.",
            fr:"La publication dans laquelle sont notamment mentionnées la publication du rapport de recherche et la délivrance. Ces mentions font courir des délais importants."}},
     {src:"guidelines",front:{en:"Unitary effect",de:"Einheitliche Wirkung",fr:"Effet unitaire"},
      back:{en:"Makes a European patent a Unitary Patent covering the participating EU member states. It must be requested no later than one month after the mention of the grant.",
            de:"Macht aus einem europäischen Patent ein Einheitspatent für die teilnehmenden EU-Mitgliedstaaten. Sie ist spätestens einen Monat nach dem Hinweis auf die Erteilung zu beantragen.",
            fr:"Fait d'un brevet européen un brevet unitaire couvrant les États membres participants de l'UE. Il doit être demandé au plus tard un mois après la mention de la délivrance."}},
     {src:"a99",front:{en:"Opposition",de:"Einspruch",fr:"Opposition"},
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
  basics:{t:"EPO – Applying for a patent: the basics",u:"https://epo.org/applying/basics.html"},
  howto:{t:"EPO – How to apply for a patent",u:"https://www.epo.org/en/new-to-patents/how-to-apply-for-a-patent"},
  guide:{t:"European Patent Guide, 5.4.1 Request for examination",u:"https://www.epo.org/en/legal/guide-epc/2024/ga_c5_4_1.html"},
  a99:{t:"European Patent Convention, Art. 99 (Opposition)",u:"https://www.epo.org/en/legal/epc/2020/a99.html"},
  guidelines:{t:"Guidelines for Examination, General Part",u:"https://epo.org/en/legal/guidelines-epc/2024/foreword_5.html"},
  oppo:{t:"EPO – Oppositions",u:"https://epo.org/en/applying/european/oppositions"}
};

const KB = [
 {kw:["publish","publication","published","18","veröffentlich","publié","publication","publiée"],src:"basics",
  a:{en:"An application is published 18 months after the filing date or, if priority is claimed, after the earliest priority date. You can request earlier publication.",de:"Eine Anmeldung wird 18 Monate nach dem Anmeldetag veröffentlicht oder, wenn eine Priorität beansprucht wird, nach dem frühesten Prioritätstag. Eine frühere Veröffentlichung kann beantragt werden.",fr:"Une demande est publiée 18 mois après la date de dépôt ou, si une priorité est revendiquée, après la date de priorité la plus ancienne. Une publication anticipée peut être demandée."}},
 {kw:["examination","request","examine","prüfung","prüfungsantrag","examen","requête"],src:"guide",
  a:{en:"File the request for examination, and pay the examination fee, within six months of the date on which the European Patent Bulletin mentions the publication of the European search report.",de:"Der Prüfungsantrag ist innerhalb von sechs Monaten nach dem Tag zu stellen, an dem im Europäischen Patentblatt auf die Veröffentlichung des europäischen Recherchenberichts hingewiesen wird; die Prüfungsgebühr ist in derselben Frist zu zahlen.",fr:"La requête en examen doit être présentée, et la taxe d'examen acquittée, dans un délai de six mois à compter de la date à laquelle le Bulletin européen des brevets mentionne la publication du rapport de recherche européenne."}},
 {kw:["oppos","einspruch","challenge","angreifen","contester"],src:"a99",
  a:{en:"Within nine months of the publication of the mention of grant in the European Patent Bulletin, any person except the proprietor may give notice of opposition to the EPO and pay the opposition fee.",de:"Innerhalb von neun Monaten nach der Veröffentlichung des Hinweises auf die Erteilung im Europäischen Patentblatt kann jede Person außer dem Inhaber beim EPA Einspruch einlegen und die Einspruchsgebühr zahlen.",fr:"Dans un délai de neuf mois à compter de la publication de la mention de la délivrance au Bulletin européen des brevets, toute personne, sauf le titulaire, peut former opposition auprès de l'OEB et acquitter la taxe d'opposition."}},
 {kw:["unitary","unitar","einheit","unitaire"],src:"guidelines",
  a:{en:"The proprietor may file a request for unitary effect no later than one month after the date of publication of the mention of the grant in the European Patent Bulletin.",de:"Der Inhaber kann spätestens einen Monat nach dem Tag der Veröffentlichung des Hinweises auf die Erteilung im Europäischen Patentblatt die einheitliche Wirkung beantragen.",fr:"Le titulaire peut demander l'effet unitaire au plus tard un mois après la date de publication de la mention de la délivrance au Bulletin européen des brevets."}},
 {kw:["how long","long","duration","years","take","dauer","dauert","lange","jahre","durée","combien","temps","dure"],src:"howto",
  a:{en:"The European patent grant procedure takes about two to five years from filing.",de:"Das europäische Patenterteilungsverfahren dauert ab Einreichung etwa zwei bis fünf Jahre.",fr:"La procédure de délivrance du brevet européen dure environ deux à cinq ans à compter du dépôt."}},
 {kw:["search","report","opinion","recherche","recherchenbericht","rapport","avis"],src:"basics",
  a:{en:"You receive the search report, with a preliminary opinion on patentability, typically within about six months of filing. It helps you decide whether to proceed with your application.",de:"Den Recherchenbericht mit einer vorläufigen Stellungnahme zur Patentierbarkeit erhältst du in der Regel innerhalb von etwa sechs Monaten nach Einreichung. Er hilft dir zu entscheiden, ob du die Anmeldung weiterverfolgst.",fr:"Vous recevez le rapport de recherche, avec un avis provisoire sur la brevetabilité, généralement dans un délai d'environ six mois après le dépôt. Il vous aide à décider de poursuivre ou non votre demande."}}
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
    d:{en:"File online with the EPO or, in many cases, with a national patent office. The Receiving Section checks whether a filing date can be accorded and carries out the formalities examination.",
       de:"Online beim EPA oder in vielen Fällen bei einem nationalen Patentamt einreichen. Die Eingangsstelle prüft, ob ein Anmeldetag zuerkannt werden kann, und führt die Formalprüfung durch.",
       fr:"Déposer en ligne auprès de l'OEB ou, dans de nombreux cas, auprès d'un office national. La section de dépôt vérifie si une date de dépôt peut être attribuée et procède à l'examen des formalités."}},
   {t:{en:"Receive the search report",de:"Recherchenbericht erhalten",fr:"Recevoir le rapport de recherche"},
    d:{en:"A search examiner draws up the European search report with a written search opinion: a first, preliminary view on patentability.",
       de:"Ein Rechercheprüfer erstellt den europäischen Recherchenbericht mit einer schriftlichen Stellungnahme: eine erste, vorläufige Einschätzung zur Patentierbarkeit.",
       fr:"Un examinateur établit le rapport de recherche européenne, accompagné d'un avis au stade de la recherche : une première appréciation provisoire de la brevetabilité."}},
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
    d:{en:"Checks whether a filing date can be accorded, then carries out the formalities examination.",de:"Prüft, ob ein Anmeldetag zuerkannt werden kann, und führt dann die Formalprüfung durch.",fr:"Vérifie si une date de dépôt peut être attribuée, puis procède à l'examen des formalités."}},
   {t:{en:"Search examiner",de:"Rechercheprüfer",fr:"Examinateur chargé de la recherche"},
    d:{en:"Identifies the relevant prior art and draws up the European search report with a written search opinion.",de:"Ermittelt den relevanten Stand der Technik und erstellt den europäischen Recherchenbericht mit einer schriftlichen Stellungnahme.",fr:"Identifie l'état de la technique pertinent et établit le rapport de recherche européenne, accompagné d'un avis au stade de la recherche."}},
   {t:{en:"Examining division",de:"Prüfungsabteilung",fr:"Division d'examen"},
    d:{en:"Normally three examiners. Assesses whether the application meets the requirements of the European Patent Convention.",de:"In der Regel drei Prüfer. Beurteilt, ob die Anmeldung die Erfordernisse des Europäischen Patentübereinkommens erfüllt.",fr:"Normalement composée de trois examinateurs. Vérifie si la demande satisfait aux exigences de la Convention sur le brevet européen."}},
   {t:{en:"Opposition division",de:"Einspruchsabteilung",fr:"Division d'opposition"},
    d:{en:"Three examiners. Decides to revoke the patent, maintain it, or maintain it in amended form.",de:"Drei Prüfer. Widerruft das Patent, hält es aufrecht oder hält es in geänderter Fassung aufrecht.",fr:"Trois examinateurs. Révoque le brevet, le maintient ou le maintient sous une forme modifiée."}}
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
