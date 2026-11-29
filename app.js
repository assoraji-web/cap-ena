const LESSONS = [];
const QUESTIONS = [];
// ============ COURS ET QUESTIONS : PRÉSÉLECTION ============
// Format d'une leçon : blocs de texte. "## " = intertitre, "- " = puce, "> " = encadré, "! " = piège à éviter, "~ " = exemple.
LESSONS.push(

{ id:"p0", m:"cg", titre:"Stratégie de la présélection : le barème qui pénalise", min:20,
  tech:[
  "## Ce que dit le barème officiel",
  "Les sujets de présélection de l'ENA publiés pour les sessions 2023 et 2024 indiquent le barème sur la page de garde : en culture générale et aptitude verbale, une bonne réponse vaut 1 point, l'absence de réponse 0, une mauvaise réponse −1. En logique (test d'organisation et aptitudes numériques), on trouve +2, 0 et −2.",
  "> Conséquence directe : répondre au hasard fait perdre des points en moyenne. Avec 4 propositions, un pur hasard rapporte 1 fois sur 4 (+1) et coûte 3 fois sur 4 (−1) : l'espérance est de −0,5 point par question.",
  "## La règle des trois paquets",
  "- Paquet 1 : je suis sûr. Je réponds immédiatement.",
  "- Paquet 2 : j'hésite entre deux propositions. L'espérance devient nulle (+1 ou −1 à chances égales) : je réponds seulement si un indice me fait pencher.",
  "- Paquet 3 : je ne sais pas. Je laisse vide, sans regret.",
  "## Gérer l'heure",
  "- Premier passage rapide : toutes les questions du paquet 1.",
  "- Deuxième passage : les questions du paquet 2, avec la technique d'élimination.",
  "- Ne restez jamais plus de 2 minutes sur une question de logique : revenez-y à la fin.",
  "- Reportez vos réponses sur la feuille au fur et à mesure, pas à la dernière minute.",
  "## La technique d'élimination",
  "Barrez d'abord ce qui est certainement faux : une date impossible, un mot mal orthographié, un terme hors sujet. Chaque proposition éliminée rend le pari plus rentable : avec deux propositions éliminées sur quatre, vous revenez au cas « j'hésite entre deux »."
  ],
  fond:[
  "## Ce qu'on trouve dans les épreuves de présélection",
  "D'après les sujets 2023 à 2025 du cycle supérieur publiés sur les sites de préparation ivoiriens, le questionnaire mélange :",
  "- aptitude verbale : intrus, synonymes, antonymes, paronymes, analogies, orthographe d'usage, pluriels des noms composés, conjugaison, accords ;",
  "- culture générale : histoire contemporaine, organisations internationales, personnalités ivoiriennes, littérature et bande dessinée africaines, sport, économie mondiale ;",
  "- anglais : so/such, comparatifs, féminins et pluriels irréguliers, prépositions, temps verbaux ;",
  "- logique : problèmes d'organisation (qui habite où, qui fait quoi), proportions, prix, âges, suites.",
  "> L'application reproduit ces types de questions avec des énoncés originaux, et le mode « Barème officiel » applique le −1 / −2."
  ],
  retenir:["Mauvaise réponse = point perdu : ne répondez pas au hasard.","Deux passages : d'abord ce qui est sûr, puis l'élimination.","Jamais plus de 2 minutes bloqué sur une question."],
  exo:{tag:"strat", n:6} },

{ id:"p1", m:"cg", titre:"Aptitude verbale 1 : synonymes, antonymes, paronymes, intrus", min:45,
  tech:[
  "## Méthode pour les questions de vocabulaire",
  "- Lisez le mot seul et donnez-en mentalement une définition courte avant de regarder les propositions.",
  "- Synonyme : remplacez le mot par chaque proposition dans une phrase simple. Le sens doit rester le même.",
  "- Antonyme : cherchez le sens contraire exact, pas un mot simplement différent.",
  "- Paronyme : deux mots de forme proche mais de sens différent. La question porte souvent sur le bon mot à choisir dans un contexte.",
  "- Intrus : trouvez la catégorie commune à trois mots ; l'intrus est celui qui n'y entre pas. Méfiez-vous des catégories de forme (nombre de lettres) : la catégorie de sens prime presque toujours.",
  "- Analogie « A est à B ce que C est à ? » : formulez la relation entre A et B en une phrase (partie/tout, outil/métier, cause/effet), puis appliquez-la à C.",
  "! Les distracteurs sont souvent des paronymes du bon mot. Lisez lettre par lettre."
  ],
  fond:[
  "## Paronymes fréquents dans les concours",
  "- Acception (sens d'un mot) / acceptation (fait d'accepter).",
  "- Affliger (attrister) / infliger (imposer une peine).",
  "- Collusion (entente secrète) / collision (choc).",
  "- Conjecture (supposition) / conjoncture (situation du moment).",
  "- Éminent (remarquable) / imminent (sur le point d'arriver).",
  "- Effraction (forcer une entrée) / infraction (violation d'une règle).",
  "- Prodige (merveille) / prodigue (qui dépense sans compter).",
  "- Recouvrer (récupérer, recouvrer l'impôt) / recouvrir (couvrir à nouveau).",
  "- Inclinaison (état de ce qui penche) / inclination (penchant, goût).",
  "- Acolyte (compagnon, complice) / alcoolique : piège de forme sans lien de sens.",
  "## Mots soutenus à connaître",
  "- Léthargie : torpeur, inactivité. Contraire : vivacité, activité.",
  "- Érudition : savoir approfondi. Contraire : ignorance.",
  "- Pérenne : durable. Contraire : éphémère.",
  "- Prolixe : trop long. Contraire : concis.",
  "- Sagace : perspicace. Contraire : obtus.",
  "- Véhément : emporté, passionné. Contraire : calme, mesuré.",
  "- Ubiquité : fait d'être partout à la fois.",
  "- Probité : honnêteté scrupuleuse, vertu attendue du fonctionnaire.",
  "## Orthographe d'usage piégeuse",
  "- Un rai de lumière (rayon) ; des rais. « Rets » désigne un filet.",
  "- Hypoténuse (avec un t et un e final).",
  "- Développement, connexion, appeler, apercevoir, occurrence, accueil."
  ],
  retenir:["Définissez le mot avant de lire les propositions.","Pour une analogie, nommez la relation en une phrase.","Le distracteur est souvent un paronyme."],
  exo:{tag:"voc", n:12} },

{ id:"p2", m:"cg", titre:"Aptitude verbale 2 : accords, pluriels et conjugaison", min:45,
  tech:[
  "## Procédure en trois questions pour tout accord",
  "- Quel est le mot qui commande l'accord (sujet, COD placé avant, nom complété) ?",
  "- Où est-il placé par rapport au verbe ou au participe ?",
  "- Quel auxiliaire est employé (être ou avoir) ?",
  "> Participe passé avec être : il s'accorde avec le sujet. Avec avoir : il s'accorde avec le COD seulement si le COD est placé avant (« les lettres que j'ai écrites »).",
  "## Pluriel des noms composés",
  "- Seuls le nom et l'adjectif peuvent prendre la marque du pluriel ; le verbe, l'adverbe et la préposition restent invariables.",
  "- Verbe + nom : depuis les rectifications orthographiques de 1990, le nom prend la marque du pluriel quand le mot est au pluriel : des brise-glaces, des garde-côtes (quand garde est le verbe garder).",
  "- Nom + nom en apposition : les deux s'accordent (des choux-fleurs).",
  "! Certains sujets suivent l'usage traditionnel. Choisissez la forme cohérente avec la règle du nom qui varie et du verbe qui reste invariable.",
  "## Pluriels irréguliers",
  "- -al → -aux (des journaux), sauf bals, carnavals, chacals, festivals, récitals, régals.",
  "- -ou → -ous, sauf bijou, caillou, chou, genou, hibou, joujou, pou qui prennent -x.",
  "- -eu → -eux, sauf bleus, pneus, émeus, lieus (le poisson). Un lieu (endroit) → des lieux.",
  "- Les adjectifs de couleur issus d'un nom restent invariables (des yeux marron, des robes orange), sauf rose, mauve, fauve, écarlate, pourpre, violette qui s'accordent : des taches violettes."
  ],
  fond:[
  "## Conjugaisons qui tombent souvent",
  "- Recourir, courir, mourir : deux r au futur et au conditionnel (nous recourrons, ils mourraient), un seul r à l'imparfait (nous recourions).",
  "- Dissoudre : il dissout, participe dissous (masculin), dissoute (féminin).",
  "- Acquiescer : ils acquiescent (c devant e).",
  "- Résoudre : il résout, résolu.",
  "- Envoyer : j'enverrai (futur irrégulier).",
  "## Concordance et subjonctif",
  "- Après « je doute que », « bien que », « pour que », « avant que » : subjonctif (je doute qu'il ait raison).",
  "- Après « après que » : indicatif (après qu'il est parti).",
  "- Système hypothétique : si + imparfait → conditionnel présent (si les conditions étaient meilleures, la qualité augmenterait) ; si + plus-que-parfait → conditionnel passé.",
  "## Homophones",
  "- Quoique (bien que) / quoi que (quelle que soit la chose que).",
  "- Quelque (un peu de) / quel que (quel que soit le résultat).",
  "- Davantage (plus) / d'avantage (de bénéfice).",
  "- Près de (proche) / prêt à (préparé)."
  ],
  retenir:["Avoir + COD placé avant = accord.","Futur de recourir : nous recourrons (deux r).","Si + imparfait → conditionnel présent."],
  exo:{tag:"gram", n:12} },

{ id:"p3", m:"cg", titre:"Culture générale 1 : la Côte d'Ivoire, repères essentiels", min:45,
  tech:[
  "## Comment réviser la culture générale sans se noyer",
  "- Travaillez par fiches thématiques courtes : une date, un fait, une conséquence.",
  "- Associez chaque date à une image ou à une personne : la mémoire retient mieux les récits que les listes.",
  "- Révisez chaque fiche trois fois : le jour même, trois jours après, une semaine après. L'application vous ramène les erreurs pour cette raison.",
  "- Lisez un quotidien national chaque jour (Fraternité Matin, l'AIP) : les questions de présélection portent aussi sur l'actualité."
  ],
  fond:[
  "## Repères historiques",
  "- 7 août 1960 : indépendance, Félix Houphouët-Boigny premier président.",
  "- 1983 : Yamoussoukro devient capitale politique ; Abidjan reste la capitale économique.",
  "- 1990 : retour au multipartisme.",
  "- 7 décembre 1993 : décès de Félix Houphouët-Boigny.",
  "- 2016 : adoption par référendum (30 octobre) et promulgation (8 novembre) de la Constitution de la IIIᵉ République.",
  "- 2020 : révision de la Constitution (19 mars).",
  "## Symboles de l'État",
  "- Devise : Union – Discipline – Travail.",
  "- Hymne : L'Abidjanaise.",
  "- Drapeau : orange, blanc, vert (bandes verticales).",
  "## Économie",
  "- Premier producteur mondial de cacao, devant le Ghana.",
  "- Monnaie : franc CFA émis par la BCEAO, dans le cadre de l'UEMOA.",
  "- Le Plan national de développement 2026-2030 a été adopté en Conseil des ministres le 4 février 2026, pour un coût annoncé de 114 838,5 milliards de FCFA et un objectif de croissance moyenne de 7,2 % par an (source : APA News).",
  "## Organisation du territoire",
  "- 31 régions et 201 communes (collectivités territoriales décentralisées).",
  "- 14 districts autonomes depuis 2021 : Abidjan, Yamoussoukro et 12 districts créés en 2021.",
  "- Cadre : loi n° 2014-451 du 5 août 2014 portant orientation de l'organisation générale de l'administration territoriale.",
  "## Culture et sport",
  "- Littérature : Bernard Dadié (Climbié, 1956), Ahmadou Kourouma (Les Soleils des Indépendances, 1968 ; Allah n'est pas obligé, prix Renaudot 2000), Véronique Tadjo.",
  "- Bande dessinée : Aya de Yopougon, de Marguerite Abouet (scénario) et Clément Oubrerie (dessin).",
  "- Football : la Côte d'Ivoire a remporté la Coupe d'Afrique des nations en 1992, en 2015 et lors de la CAN 2023, qu'elle a organisée début 2024."
  ],
  retenir:["7 août 1960 · 1983 · 1990 · 2016 · 2020.","31 régions, 201 communes, 14 districts autonomes.","PND 2026-2030 : adopté le 4 février 2026, croissance visée 7,2 %."],
  exo:{tag:"ci", n:12} },

{ id:"p4", m:"cg", titre:"Culture générale 2 : le monde et les organisations internationales", min:45,
  tech:[
  "## Fiche type d'une organisation",
  "Pour chaque organisation, retenez cinq éléments : date de création, siège, membres, mission, dirigeant actuel. Le dirigeant change : vérifiez-le dans l'actualité avant le concours.",
  "! Les distracteurs mélangent les sièges (Addis-Abeba, Abuja, Dakar, Ouagadougou). Faites un tableau siège par organisation."
  ],
  fond:[
  "## Organisations universelles",
  "- ONU : Charte signée à San Francisco le 26 juin 1945 ; siège à New York ; 193 États membres.",
  "- Secrétaires généraux marquants : Trygve Lie (premier), Dag Hammarskjöld (mort en 1961 dans un accident d'avion en Rhodésie du Nord, actuelle Zambie), Kofi Annan (Ghanéen, prix Nobel de la paix 2001), Boutros Boutros-Ghali (Égyptien).",
  "- FMI et Banque mondiale : créés à Bretton Woods en 1944, sièges à Washington.",
  "- OMC : créée en 1995, siège à Genève.",
  "## Organisations africaines",
  "- OUA : 1963, Addis-Abeba. Remplacée par l'Union africaine, lancée en 2002 à Durban ; siège à Addis-Abeba.",
  "- CEDEAO : traité de Lagos, 28 mai 1975 ; siège à Abuja.",
  "- UEMOA : traité de Dakar, 10 janvier 1994 ; siège à Ouagadougou ; 8 États membres.",
  "- BCEAO : siège à Dakar. BOAD : siège à Lomé. BAD : siège à Abidjan.",
  "- ZLECAf : Zone de libre-échange continentale africaine ; secrétariat à Accra.",
  "## Repères du monde contemporain",
  "- 1989 : chute du mur de Berlin. 1991 : dissolution de l'URSS.",
  "- 1990-1991 : guerre du Golfe, déclenchée par l'invasion du Koweït par l'Irak (août 1990).",
  "- G7 : Allemagne, Canada, États-Unis, France, Italie, Japon, Royaume-Uni (la Russie a été exclue du G8 en 2014).",
  "- Jeux olympiques d'été : Rio de Janeiro 2016, Tokyo 2020 (disputés en 2021), Paris 2024.",
  "- Agenda 2030 : 17 Objectifs de développement durable. Accord de Paris sur le climat : COP21, 2015."
  ],
  retenir:["UA : Addis-Abeba · CEDEAO : Abuja · UEMOA : Ouagadougou · BCEAO : Dakar · BAD : Abidjan.","Hammarskjöld meurt en 1961.","G7 sans la Russie depuis 2014."],
  exo:{tag:"monde", n:12} },

{ id:"p5", m:"ang", titre:"Anglais 1 : les temps et les structures piégées", min:45,
  tech:[
  "## Méthode pour les QCM d'anglais",
  "- Lisez la phrase entière avant de regarder les propositions : le mot indicateur est souvent à la fin (since, ago, yet, already).",
  "- Repérez la catégorie testée : temps, préposition, comparatif, so/such, pluriel irrégulier.",
  "- Éliminez les formes qui n'existent pas (more better, mouses)."
  ],
  fond:[
  "## Present perfect ou prétérit",
  "- Present perfect (have + participe) : action qui dure jusqu'à maintenant ou dont le résultat compte maintenant. Indicateurs : since, for, already, yet, ever, never.",
  "- Prétérit : action terminée à un moment précis du passé. Indicateurs : ago, yesterday, in 2015, last year.",
  "~ She has lived in Abidjan since 2015. / She moved to Abidjan in 2015.",
  "## So ou such",
  "- So + adjectif ou adverbe : so tall, so quickly.",
  "- So much / so many + nom : so much hair (indénombrable), so many people (dénombrable).",
  "- Such + (a/an) + adjectif + nom : such a good idea, such good ideas.",
  "## Comparatifs",
  "- Adjectif court : -er (taller). Adjectif long : more (more handsome est accepté ; handsomer existe aussi).",
  "- Irréguliers : good → better → the best ; bad → worse → the worst ; far → further/farther.",
  "- « The more…, the better… » pour une progression parallèle.",
  "## Pluriels et féminins irréguliers",
  "- Man/men, woman/women, child/children, foot/feet, tooth/teeth, mouse/mice, louse/lice, goose/geese.",
  "- Horse → mare, fox → vixen, bull → cow, lion → lioness, duke → duchess.",
  "## Conditionnel",
  "- If + présent → will (réel) ; if + prétérit → would (irréel présent, « if I were ») ; if + past perfect → would have (irréel passé)."
  ],
  retenir:["since/for → present perfect ; ago → prétérit.","so much/so many + nom ; such a + adjectif + nom.","mouse → mice, louse → lice ; horse → mare, fox → vixen."],
  exo:{tag:"ang1", n:12} },

{ id:"p6", m:"ang", titre:"Anglais 2 : vocabulaire administratif et faux amis", min:40,
  tech:[
  "## Apprendre le vocabulaire par familles",
  "Notez les mots par domaine (budget, administration, emploi) avec un exemple de phrase. Relisez-les à voix haute : à l'oral comme à l'écrit, le mot en contexte se retient mieux.",
  "! Les faux amis sont un classique des concours : actually, eventually, library, sensible, achieve."
  ],
  fond:[
  "## Administration et finances",
  "- Civil servant : fonctionnaire. Civil service : fonction publique.",
  "- Budget deficit : déficit budgétaire. Public debt : dette publique. Tax revenue : recettes fiscales.",
  "- Stakeholder : partie prenante. Accountability : obligation de rendre compte. Policy : politique publique.",
  "- To implement : mettre en œuvre. To carry out : mener à bien. To assess : évaluer.",
  "- Unemployment rate : taux de chômage. Youth employment : emploi des jeunes. Skills : compétences.",
  "## Faux amis",
  "- Actually = en fait (actuellement = currently).",
  "- Eventually = finalement (éventuellement = possibly).",
  "- Library = bibliothèque (librairie = bookshop).",
  "- Sensible = raisonnable (sensible = sensitive).",
  "- To achieve = accomplir, atteindre (achever = to finish).",
  "- Agenda = ordre du jour (agenda = diary, planner).",
  "## Prépositions utiles",
  "- Interested in, depend on, responsible for, apply for (a job), apply to (an institution), look forward to + -ing.",
  "- To get money back : récupérer son argent."
  ],
  retenir:["actually = en fait ; eventually = finalement.","to implement a policy : mettre en œuvre une politique.","look forward to + -ing."],
  exo:{tag:"ang2", n:12} },

{ id:"p7", m:"log", titre:"Logique 1 : suites, proportions et pourcentages", min:45,
  tech:[
  "## Résoudre une suite en 30 secondes",
  "- Calculez les écarts entre termes consécutifs. S'ils sont constants : suite arithmétique.",
  "- Si les écarts eux-mêmes forment une suite (2, 3, 4…), continuez-la.",
  "- Sinon, testez les rapports (×2, ×3) : suite géométrique.",
  "- Pensez aux carrés (1, 4, 9, 16), aux produits n×(n+1), à Fibonacci (somme des deux précédents), aux suites alternées (un terme sur deux).",
  "- Pour les lettres, convertissez en rangs : A=1, B=2… Z=26.",
  "## Pourcentages sans erreur",
  "- Augmenter de t % : multiplier par (1 + t/100). Baisser de t % : multiplier par (1 − t/100).",
  "- Deux variations successives se multiplient : +10 % puis −10 % donne ×1,1×0,9 = ×0,99, soit −1 %.",
  "- Taux de variation = (valeur finale − valeur initiale) / valeur initiale.",
  "- Retrouver un prix HT : prix TTC / (1 + taux de TVA)."
  ],
  fond:[
  "## Proportionnalité",
  "- Règle de trois : si 3 kg coûtent 1 500 F, 1 kg coûte 500 F, 7 kg coûtent 3 500 F.",
  "- Proportionnalité inverse : plus d'ouvriers, moins de jours. 5 ouvriers × 8 jours = 40 jours-ouvrier ; 10 ouvriers mettent 4 jours.",
  "## Vitesse, distance, temps",
  "- d = v × t ; t = d / v. Convertissez les minutes : 0,5 h = 30 min, 0,25 h = 15 min.",
  "## Intérêts",
  "- Simple : I = C × t × n. 1 000 000 F à 5 % sur 3 ans = 150 000 F.",
  "- Composé : C × (1 + t)ⁿ. 1 000 000 F à 10 % sur 2 ans = 1 210 000 F.",
  "## Partages",
  "- Partager 90 000 F en parts proportionnelles à 2, 3 et 4 : total 9 parts ; une part vaut 10 000 F ; d'où 20 000, 30 000 et 40 000 F."
  ],
  retenir:["Écarts, puis écarts des écarts, puis rapports.","Les pourcentages successifs se multiplient.","Proportionnalité inverse : produit constant."],
  exo:{tag:"calc", n:12} },

{ id:"p8", m:"log", titre:"Logique 2 : test d'organisation (problèmes à contraintes)", min:50,
  tech:[
  "## Le test d'organisation, c'est quoi ?",
  "Un énoncé décrit des personnes, des places ou des tâches, avec des indices (« Daouda habite à côté de Bella », « Étienne n'est pas au bout »). Il faut déduire une seule configuration. Les sujets 2023 et 2025 du cycle supérieur en contiennent.",
  "## Méthode du tableau",
  "- Dessinez immédiatement un tableau : personnes en lignes, positions ou attributs en colonnes.",
  "- Traitez d'abord les indices absolus (« X est au n° 1 »), puis les négations (« Y n'est pas au n° 5 ») : cochez et barrez.",
  "- Traitez ensuite les indices relatifs (« à côté de », « à gauche de ») en testant les rares cas possibles.",
  "- Quand une case est certaine, barrez le reste de sa ligne et de sa colonne.",
  "- Vérifiez la solution trouvée contre tous les indices avant de cocher la réponse.",
  "> Gain de temps : souvent, la question ne demande qu'une case (« qui habite au n° 3 ? »). Arrêtez-vous dès que cette case est certaine.",
  "## Problèmes de rapports",
  "« Un collier coûte deux fois plus qu'un bracelet ; un bracelet coûte cinq fois plus qu'un médaillon ; l'ensemble coûte 16 000 F. » Exprimez tout en fonction du plus petit : médaillon = m, bracelet = 5m, collier = 10m ; 16m = 16 000, donc m = 1 000 F."
  ],
  fond:[
  "## Syllogismes et connecteurs",
  "- « Tous les A sont B » ne permet pas de dire « tous les B sont A ».",
  "- « Aucun A n'est B » est réciproque : aucun B n'est A.",
  "- « Certains A sont B » : on ne sait rien des autres A.",
  "- Contraposée : « S'il pleut, la route est mouillée » équivaut à « si la route n'est pas mouillée, il ne pleut pas ». Mais une route mouillée ne prouve pas qu'il pleut.",
  "## Calendrier et horloges",
  "- Jour de la semaine dans N jours : reste de la division de N par 7.",
  "- Angle des aiguilles : 30° par heure ; l'aiguille des heures avance aussi de 0,5° par minute."
  ],
  retenir:["Tableau d'abord, indices absolus ensuite, relatifs en dernier.","Tout exprimer en fonction de la plus petite inconnue.","Une condition suffisante n'est pas nécessaire : attention à la réciproque."],
  exo:{tag:"orga", n:10} }
);

// [matière, tag, énoncé, [propositions], index bonne réponse, explication]
QUESTIONS.push(
["cg","strat","Au barème officiel de culture générale (+1 / 0 / −1), quelle est l'espérance de gain d'une réponse donnée au hasard parmi 4 propositions ?",["−0,5 point","0 point","+0,25 point","−1 point"],0,"1/4 × (+1) + 3/4 × (−1) = −0,5. Répondre au hasard fait perdre des points en moyenne."],
["cg","strat","Vous hésitez entre deux propositions, sans aucun indice. Au barème +1 / −1, votre espérance de gain est :",["nulle","positive","toujours négative","de +0,5"],0,"1/2 × (+1) + 1/2 × (−1) = 0. Répondez seulement si un indice vous fait pencher."],
["cg","strat","En logique, le barème est +2 / 0 / −2. Combien coûte une mauvaise réponse ?",["2 points","1 point","Rien","4 points"],0,"Une erreur annule l'équivalent d'une bonne réponse."],
["cg","strat","Combien de temps maximum conseille-t-on de rester bloqué sur une question de logique ?",["Environ 2 minutes","10 minutes","Jusqu'à trouver","30 secondes, jamais plus"],0,"Au-delà, passez et revenez à la fin si le temps le permet."],
["cg","strat","Après avoir éliminé deux propositions sûres sur quatre, la situation devient :",["un choix entre deux, à espérance nulle au hasard","une réponse certaine","toujours défavorable","sans intérêt"],0,"Chaque élimination améliore le pari ; un indice de plus rend la réponse rentable."],
["cg","strat","Quelle est la meilleure façon de reporter ses réponses ?",["Au fur et à mesure, après chaque bloc de questions","Toutes à la dernière minute","Seulement celles dont on doute","Au crayon puis à l'encre après l'épreuve"],0,"Reporter à la dernière minute expose à des oublis et à des décalages de lignes."],
["cg","voc","Quel est le synonyme de « léthargie » ?",["Torpeur","Euphorie","Tendance","Colère"],0,"La léthargie est un état de torpeur, d'inactivité profonde."],
["cg","voc","Quel est l'antonyme d'« érudition » ?",["Ignorance","Insipidité","Sagesse","Culture"],0,"L'érudition est un savoir approfondi ; son contraire est l'ignorance."],
["cg","voc","Quel est l'intrus ? Pétale – Sépale – Étamine – Racine",["Racine","Pétale","Sépale","Étamine"],0,"Pétale, sépale et étamine sont des parties de la fleur ; la racine n'en fait pas partie."],
["cg","voc","L'hypoténuse est au triangle rectangle ce que le diamètre est au…",["cercle","cône","polygone","carré"],0,"Relation : segment caractéristique d'une figure. Le diamètre est propre au cercle."],
["cg","voc","Choisissez le mot juste : « La … économique actuelle impose la prudence. »",["conjoncture","conjecture","jointure","conjonction"],0,"Conjoncture : situation du moment. Conjecture : simple supposition."],
["cg","voc","Choisissez le mot juste : « Le Trésor doit … les impôts impayés. »",["recouvrer","recouvrir","découvrir","récupérerer"],0,"Recouvrer : récupérer une somme due. Recouvrir : couvrir à nouveau."],
["cg","voc","Quelle est la bonne orthographe ? « Un … de lumière traversait la pièce. »",["rai","rets","raie","rhé"],0,"Un rai est un rayon de lumière ; les rets sont des filets."],
["cg","voc","Synonyme de « probité » :",["honnêteté","prudence","rapidité","fierté"],0,"La probité est l'honnêteté scrupuleuse."],
["cg","voc","Antonyme de « véhément » :",["mesuré","fougueux","ardent","violent"],0,"Véhément : emporté, passionné ; son contraire est mesuré, calme."],
["cg","voc","Choisissez le mot juste : « Le danger était … : il fallait évacuer sans attendre. »",["imminent","éminent","immanent","émanant"],0,"Imminent : sur le point de se produire. Éminent : remarquable."],
["cg","voc","Livre est à bibliothèque ce que tableau est à…",["musée","peintre","cadre","couleur"],0,"Relation objet / lieu où on le conserve et l'expose."],
["cg","voc","Quel est l'intrus ? Préfet – Sous-préfet – Maire – Gouverneur de district",["Maire","Préfet","Sous-préfet","Gouverneur de district"],0,"Le maire est un élu local ; les trois autres sont nommés par l'État."],
["cg","voc","Un individu « prodigue » est quelqu'un qui :",["dépense sans compter","réalise des exploits","prédit l'avenir","est très économe"],0,"Prodigue : qui dépense sans mesure. Prodige : personne ou chose extraordinaire."],
["cg","voc","« Collusion » signifie :",["entente secrète au détriment d'un tiers","choc entre deux véhicules","fusion d'entreprises","conflit ouvert"],0,"Collusion : entente secrète. Collision : choc."],
["cg","gram","Complétez : « En cas de besoin, nous … à votre aide. »",["recourrons","recourons","recourerons","recourirons"],0,"Futur de recourir : deux r (nous recourrons)."],
["cg","gram","Complétez : « Le Président a … l'Assemblée nationale. »",["dissous","dissout","dissoud","dissouts"],0,"Participe passé de dissoudre : dissous (masculin), dissoute (féminin)."],
["cg","gram","Complétez : « Quand on les réprimande, les enfants … . »",["acquiescent","aquiescent","acquiessent","acquièsent"],0,"Acquiescer garde le c devant e : ils acquiescent."],
["cg","gram","Complétez : « Si de meilleures conditions étaient mises en place, la qualité … . »",["augmenterait","augmentera","aurait augmenté","augmente"],0,"Si + imparfait entraîne le conditionnel présent."],
["cg","gram","Complétez : « Je doute qu'il … raison cette fois-ci. »",["ait","a","aura","avait"],0,"Douter que entraîne le subjonctif."],
["cg","gram","Son drap était couvert de taches … .",["violettes","violet","violets","violette"],0,"Violet est un adjectif de couleur variable : il s'accorde avec taches (féminin pluriel)."],
["cg","gram","Quel est le pluriel correct ?",["des brise-glaces","des brises-glaces","des brises-glace","des brise-glacess"],0,"Verbe + nom : le verbe reste invariable, le nom prend la marque du pluriel (rectifications de 1990)."],
["cg","gram","Quel est le pluriel correct de « un bleu de travail » ?",["des bleus de travail","des bleux de travail","des bleues de travail","des bleu de travail"],0,"Bleu fait exception : des bleus."],
["cg","gram","Complétez : « Les décisions qu'il a … sont appliquées. »",["prises","pris","prise","prits"],0,"Avoir + COD placé avant (qu' = les décisions) : accord au féminin pluriel."],
["cg","gram","Complétez : « … vous fassiez, faites-le avec rigueur. »",["Quoi que","Quoique","Quelque","Quel que"],0,"Quoi que (en deux mots) : quelle que soit la chose que."],
["cg","gram","Complétez : « … soient les difficultés, nous avancerons. »",["Quelles que","Quelque","Quels que","Quelques"],0,"Quel que + être, accordé avec le sujet (les difficultés, féminin pluriel)."],
["cg","gram","Complétez : « Après qu'il … parti, la réunion a commencé. »",["est","soit","fût","sera"],0,"Après que est suivi de l'indicatif."],
["cg","gram","Quel pluriel est correct ?",["des journaux, des festivals, des genoux","des journals, des festivaux, des genous","des journaux, des festivaux, des genoux","des journals, des festivals, des genous"],0,"-al → -aux sauf festivals ; genou fait partie des sept noms en -ou qui prennent -x."],
["cg","gram","Complétez : « Ces robes … ont été cousues à Bouaké. »",["orange","oranges","orangées","orangés"],0,"Orange, adjectif issu d'un nom, reste invariable."],
["cg","ci","En quelle année Yamoussoukro devient-elle capitale politique ?",["1983","1960","1990","1971"],0,"Yamoussoukro est capitale politique depuis 1983."],
["cg","ci","La Côte d'Ivoire revient au multipartisme en :",["1990","1980","1993","2000"],0,"Le multipartisme est rétabli en 1990."],
["cg","ci","Félix Houphouët-Boigny est décédé le :",["7 décembre 1993","7 août 1993","1er janvier 1994","24 décembre 1999"],0,"Il meurt le 7 décembre 1993."],
["cg","ci","Combien de régions compte la Côte d'Ivoire ?",["31","14","33","19"],0,"31 régions, créées par décret en 2013 ; les 14 sont les districts autonomes."],
["cg","ci","Combien de districts autonomes compte la Côte d'Ivoire depuis 2021 ?",["14","2","12","31"],0,"Abidjan, Yamoussoukro et 12 districts créés en juin 2021."],
["cg","ci","Qui est l'auteur de « Allah n'est pas obligé » (prix Renaudot 2000) ?",["Ahmadou Kourouma","Bernard Dadié","Tanella Boni","Jean-Marie Adiaffi"],0,"Roman d'Ahmadou Kourouma, prix Renaudot 2000."],
["cg","ci","« Aya de Yopougon » est une bande dessinée scénarisée par :",["Marguerite Abouet","Véronique Tadjo","Fatou Keïta","Werewere Liking"],0,"Scénario de Marguerite Abouet, dessin de Clément Oubrerie."],
["cg","ci","La Côte d'Ivoire a remporté la CAN en :",["1992, 2015 et lors de l'édition 2023","1992 et 2006 seulement","2012 et 2015 seulement","1970, 1992 et 2015"],0,"Trois titres : 1992, 2015 et la CAN 2023 jouée début 2024 en Côte d'Ivoire."],
["cg","ci","Quel est l'objectif de croissance moyenne annoncé pour le PND 2026-2030 ?",["7,2 % par an","3 % par an","10 % par an","5 % par an"],0,"Objectif annoncé lors de l'adoption du PND le 4 février 2026."],
["cg","ci","Quelle loi fixe l'organisation générale de l'administration territoriale ivoirienne ?",["La loi n° 2014-451 du 5 août 2014","La loi n° 2023-892","La Constitution de 1960","Le décret de 2013 sur les régions"],0,"La loi 2014-451 distingue administration déconcentrée, décentralisée et districts autonomes."],
["cg","ci","Quelles sont les couleurs du drapeau ivoirien, dans l'ordre depuis la hampe ?",["Orange, blanc, vert","Vert, blanc, orange","Orange, vert, blanc","Blanc, orange, vert"],0,"Orange côté hampe, blanc au centre, vert."],
["cg","monde","Quel secrétaire général de l'ONU est mort en 1961 dans un accident d'avion ?",["Dag Hammarskjöld","Trygve Lie","U Thant","Boutros Boutros-Ghali"],0,"Dag Hammarskjöld meurt en septembre 1961 en Rhodésie du Nord (actuelle Zambie)."],
["cg","monde","Où siège l'UEMOA ?",["Ouagadougou","Dakar","Abidjan","Lomé"],0,"Commission de l'UEMOA à Ouagadougou ; BCEAO à Dakar ; BOAD à Lomé."],
["cg","monde","Où siège la Commission de la CEDEAO ?",["Abuja","Lagos","Accra","Dakar"],0,"Le traité a été signé à Lagos (1975), mais le siège est à Abuja."],
["cg","monde","Lequel de ces pays ne fait pas partie du G7 ?",["L'Espagne","L'Italie","Le Canada","Le Japon"],0,"G7 : Allemagne, Canada, États-Unis, France, Italie, Japon, Royaume-Uni."],
["cg","monde","La première guerre du Golfe (1990-1991) est provoquée par :",["l'invasion du Koweït par l'Irak","l'invasion de l'Irak par l'Iran","un conflit entre l'Arabie saoudite et l'Irak","la révolution iranienne"],0,"L'Irak envahit le Koweït en août 1990."],
["cg","monde","Où ont eu lieu les Jeux olympiques d'été de 2016 ?",["Rio de Janeiro","Londres","Tokyo","Paris"],0,"Rio 2016 ; Tokyo 2020 (en 2021) ; Paris 2024."],
["cg","monde","Quel Ghanéen a été secrétaire général de l'ONU de 1997 à 2006 ?",["Kofi Annan","Kwame Nkrumah","Jerry Rawlings","Ban Ki-moon"],0,"Kofi Annan, prix Nobel de la paix 2001."],
["cg","monde","Le FMI et la Banque mondiale sont issus de la conférence de :",["Bretton Woods (1944)","Yalta (1945)","Bandung (1955)","Versailles (1919)"],0,"Conférence de Bretton Woods, juillet 1944."],
["cg","monde","Combien d'États membres compte l'ONU ?",["193","195","180","54"],0,"L'ONU compte 193 États membres ; l'Union africaine en compte 55."],
["cg","monde","La chute du mur de Berlin a eu lieu en :",["1989","1991","1985","1961"],0,"Novembre 1989 ; le mur avait été construit en 1961."],
["cg","monde","Où se trouve le siège de l'Union africaine ?",["Addis-Abeba","Durban","Abuja","Midrand"],0,"Addis-Abeba. Durban est la ville du lancement en 2002 ; Midrand accueille le Parlement panafricain."],
["ang","ang1","There were ___ people that you could hardly move.",["so many","so much","such","such a"],0,"So many + nom dénombrable pluriel."],
["ang","ang1","He has ___ hair on his chest that he looks like a bear.",["so much","so many","such a","so"],0,"Hair (pilosité) est indénombrable : so much."],
["ang","ang1","It was ___ good idea that everybody agreed.",["such a","so","so much","such"],0,"Such a + adjectif + nom singulier dénombrable."],
["ang","ang1","Give the plural of « mouse » :",["mice","mouses","meese","mices"],0,"Pluriel irrégulier : mouse → mice ; louse → lice."],
["ang","ang1","Give the feminine of « horse » :",["mare","horsess","doe","ewe"],0,"La jument se dit mare ; doe est la biche, ewe la brebis."],
["ang","ang1","Give the feminine of « fox » :",["vixen","foxess","hen","sow"],0,"La renarde se dit vixen."],
["ang","ang1","She ___ in Abidjan since 2015.",["has lived","lives","lived","is living"],0,"Since + point de départ : present perfect."],
["ang","ang1","I met him two years ___ .",["ago","since","for","before now"],0,"Ago + prétérit : il y a deux ans."],
["ang","ang1","If I ___ you, I would apply.",["were","am","will be","had"],0,"Irréel du présent : if I were."],
["ang","ang1","Find the comparative of « bad » :",["worse","badder","more bad","worst"],0,"Bad → worse → the worst."],
["ang","ang1","The more you practise, ___ you get.",["the better","better","the best","more better"],0,"Structure the more…, the better…"],
["ang","ang1","Neither the director nor his assistants ___ present.",["were","was","is","has been"],0,"Accord avec le sujet le plus proche : assistants (pluriel)."],
["ang","ang1","Give the plural of « child » :",["children","childs","childrens","childen"],0,"Pluriel irrégulier : children."],
["ang","ang1","Don't forget to take your passport ___ you when you leave.",["with","along","in","back"],0,"To take something with you : emporter quelque chose avec soi."],
["ang","ang2","When can I get my money ___ ?",["back","in","so","along"],0,"To get money back : récupérer son argent."],
["ang","ang2","« Accountability » se traduit par :",["obligation de rendre compte","comptabilité","comptable","responsabilité pénale"],0,"Accountability : obligation de rendre des comptes."],
["ang","ang2","« To implement a policy » signifie :",["mettre en œuvre une politique","écrire une politique","critiquer une politique","abandonner une politique"],0,"To implement : mettre en œuvre."],
["ang","ang2","« Eventually » signifie :",["finalement","éventuellement","évidemment","immédiatement"],0,"Faux ami : éventuellement = possibly."],
["ang","ang2","« A library » est :",["une bibliothèque","une librairie","un laboratoire","une archive privée"],0,"Faux ami : librairie = bookshop."],
["ang","ang2","« Sensible » en anglais signifie :",["raisonnable","sensible","sensuel","sensationnel"],0,"Sensible (fr.) = sensitive ; sensible (angl.) = raisonnable."],
["ang","ang2","She applied ___ a job at the Ministry.",["for","to","at","on"],0,"Apply for a job ; apply to an institution."],
["ang","ang2","I look forward to ___ from you.",["hearing","hear","heard","be hearing"],0,"Look forward to + -ing."],
["ang","ang2","« Unemployment rate » se traduit par :",["taux de chômage","taux d'emploi","taux d'activité","taux d'intérêt"],0,"Unemployment = chômage."],
["ang","ang2","« To achieve a goal » signifie :",["atteindre un objectif","achever un but","abandonner un objectif","fixer un objectif"],0,"To achieve = atteindre, réaliser ; faux ami avec achever."],
["ang","ang2","« Stakeholders » désigne :",["les parties prenantes","les actionnaires seulement","les fournisseurs","les créanciers"],0,"Toutes les parties concernées par une décision ou un projet."],
["ang","ang2","« The meeting agenda » est :",["l'ordre du jour de la réunion","l'agenda personnel","le procès-verbal","la liste des participants"],0,"Agenda = ordre du jour ; un agenda personnel = a diary, a planner."],
["ang","ang2","He is responsible ___ the budget.",["for","of","on","about"],0,"Responsible for something."],
["log","calc","Quel nombre suit : 2, 6, 12, 20, 30, … ?",["42","40","36","44"],0,"n × (n+1) : 6 × 7 = 42."],
["log","calc","Quel nombre suit : 3, 9, 27, 81, … ?",["243","162","324","108"],0,"× 3 : 81 × 3 = 243."],
["log","calc","Quel nombre suit : 1, 4, 9, 16, 25, … ?",["36","30","35","49"],0,"Carrés : 6² = 36."],
["log","calc","Quel nombre suit : 1, 1, 2, 3, 5, 8, … ?",["13","11","12","15"],0,"Fibonacci : 5 + 8 = 13."],
["log","calc","Quelle lettre suit : A, C, F, J, … ?",["O","N","M","P"],0,"Écarts +2, +3, +4, +5 : J (10) + 5 = O (15)."],
["log","calc","Quel nombre suit : 2, 5, 4, 7, 6, 9, … ?",["8","11","10","7"],0,"Alternance +3, −1 : 9 − 1 = 8."],
["log","calc","Un prix de 20 000 F augmente de 10 % puis baisse de 10 %. Il vaut :",["19 800 F","20 000 F","20 200 F","18 000 F"],0,"20 000 × 1,1 × 0,9 = 19 800 F."],
["log","calc","Un article coûte 118 000 F TTC (TVA 18 %). Son prix HT est :",["100 000 F","96 760 F","98 000 F","100 360 F"],0,"118 000 / 1,18 = 100 000 F."],
["log","calc","Un indicateur passe de 80 à 100. Le taux de croissance est :",["25 %","20 %","80 %","125 %"],0,"(100 − 80) / 80 = 25 %."],
["log","calc","5 ouvriers font un travail en 8 jours. Combien de jours pour 10 ouvriers ?",["4","16","6","5"],0,"40 jours-ouvrier / 10 = 4."],
["log","calc","Un car roule à 90 km/h. Combien de temps pour 225 km ?",["2 h 30","2 h 15","2 h 45","3 h"],0,"225 / 90 = 2,5 h."],
["log","calc","1 000 000 F placés à 10 % d'intérêts composés pendant 2 ans valent :",["1 210 000 F","1 200 000 F","1 100 000 F","1 221 000 F"],0,"1 000 000 × 1,1² = 1 210 000 F."],
["log","calc","On partage 90 000 F proportionnellement à 2, 3 et 4. La plus grande part vaut :",["40 000 F","30 000 F","45 000 F","36 000 F"],0,"9 parts de 10 000 F ; 4 parts = 40 000 F."],
["log","calc","Les 3/4 d'une somme valent 600 000 F. La somme vaut :",["800 000 F","900 000 F","750 000 F","450 000 F"],0,"600 000 / 3 × 4 = 800 000 F."],
["log","calc","Combien font 15 % de 240 ?",["36","24","32","40"],0,"240 × 0,15 = 36."],
["log","calc","Un salaire passe de 250 000 F à 275 000 F. Hausse en pourcentage :",["10 %","25 %","2,5 %","9 %"],0,"25 000 / 250 000 = 10 %."],
["log","orga","Un collier coûte deux fois plus cher qu'un bracelet, qui coûte cinq fois plus cher qu'un médaillon. Les trois ensemble coûtent 16 000 F. Prix du médaillon ?",["1 000 F","2 000 F","1 600 F","5 000 F"],0,"m + 5m + 10m = 16m = 16 000 F, donc m = 1 000 F."],
["log","orga","Ali, Bella et Cissé habitent aux n° 1, 2 et 3. Bella n'est pas au n° 1. Cissé habite au n° 3. Où habite Ali ?",["N° 1","N° 2","N° 3","On ne peut pas savoir"],0,"Cissé au 3 ; Bella ni au 1 ni au 3, donc au 2 ; Ali au 1."],
["log","orga","Quatre agents A, B, C, D sont assis en ligne. A est à une extrémité. B est juste à droite de C. D n'est pas à côté de A. Quel ordre convient de gauche à droite ?",["A, C, B, D","A, D, C, B","C, B, A, D","D, B, C, A"],0,"A, C, B, D respecte tout. A, D, C, B met D à côté de A ; C, B, A, D ne met pas A au bout ; D, B, C, A place B à gauche de C."],
["log","orga","Tous les inspecteurs sont des fonctionnaires. Certains fonctionnaires sont des enseignants. Que peut-on affirmer ?",["Rien de certain sur le lien entre inspecteurs et enseignants","Certains inspecteurs sont enseignants","Aucun inspecteur n'est enseignant","Tous les enseignants sont inspecteurs"],0,"Les fonctionnaires enseignants ne sont pas forcément des inspecteurs."],
["log","orga","« Si le dossier est complet, il est instruit. » Le dossier n'est pas instruit. On en déduit :",["le dossier n'est pas complet","le dossier est complet","rien du tout","le dossier sera instruit plus tard"],0,"Contraposée : non instruit ⟹ non complet."],
["log","orga","« Si le dossier est complet, il est instruit. » Le dossier est instruit. On en déduit :",["rien de certain sur sa complétude","il est complet","il est incomplet","il est rejeté"],0,"Une condition suffisante n'est pas nécessaire : il peut être instruit pour une autre raison."],
["log","orga","Nous sommes lundi. Quel jour serons-nous dans 100 jours ?",["Mercredi","Mardi","Jeudi","Lundi"],0,"100 = 14 × 7 + 2 : lundi + 2 = mercredi."],
["log","orga","Quel angle forment les aiguilles d'une horloge à 3 h 30 ?",["75°","90°","105°","60°"],0,"Grande aiguille à 180° ; petite à 90° + 30 × 0,5° = 105° ; écart 75°."],
["log","orga","Trois réunions R1, R2, R3 se tiennent lundi, mardi et mercredi. R2 n'a pas lieu lundi. R3 a lieu le lendemain de R2. Quel jour a lieu R1 ?",["Lundi","Mardi","Mercredi","On ne peut pas savoir"],0,"R2 mardi et R3 mercredi (R2 ne peut être mercredi) ; R1 lundi."],
["log","orga","Un père a 40 ans, son fils 10. Dans combien d'années le père aura-t-il le double de l'âge de son fils ?",["20 ans","10 ans","15 ans","30 ans"],0,"40 + x = 2(10 + x) ⟹ x = 20."],
["log","orga","6 personnes se serrent toutes la main une fois. Combien de poignées de main ?",["15","30","12","36"],0,"6 × 5 / 2 = 15."],
["log","orga","Dans un service, 60 % des agents parlent anglais, 30 % espagnol, 20 % les deux. Quel pourcentage ne parle aucune des deux ?",["30 %","10 %","20 %","40 %"],0,"60 + 30 − 20 = 70 % parlent au moins une langue ; 100 − 70 = 30 %."]
);

// ============ COURS : ÉPREUVES ÉCRITES D'ADMISSIBILITÉ ============
LESSONS.push(

{ id:"s1", m:"sog", titre:"SOG 1 : analyser le sujet et trouver la problématique", min:60,
  tech:[
  "## Ce que le jury évalue",
  "Le sujet d'ordre général (4 h, coefficient 4) évalue la culture générale, la capacité d'analyse et l'expression écrite. Le correcteur cherche une réponse construite à une question précise, pas une récitation de connaissances.",
  "## Les quatre temps de l'analyse (25 à 30 minutes)",
  "- Recopiez le sujet en haut du brouillon et soulignez chaque mot important.",
  "- Définissez chaque terme, puis regardez ce que le sujet relie : « les élections » et « la paix », « l'action de l'homme » et « l'environnement ».",
  "- Identifiez la consigne : « commentez et discutez » demande d'expliquer l'idée puis d'en montrer les limites ; « appréciez » demande un jugement nuancé ; « analysez » demande d'expliquer les mécanismes.",
  "- Formulez la problématique : une question unique, qui contient une tension. ~ Les élections, censées départager pacifiquement les ambitions, peuvent-elles garantir la paix alors qu'elles sont parfois l'occasion de crises ?",
  "> Test de la bonne problématique : si votre réponse peut être « oui » ou « non » sans réflexion, la question est trop pauvre.",
  "## Le brouillon d'idées",
  "Notez en vrac, pendant 10 minutes, tous les arguments et exemples. Classez-les ensuite en deux colonnes : ce qui va dans le sens de l'assertion, ce qui la limite. Ce classement donne votre plan."
  ],
  fond:[
  "## Sujets officiels récents (relevés sur les sujets publiés)",
  "- Cycle supérieur, juin 2025 : « Les élections sont un levier pertinent de la paix ». Commentez et discutez cette assertion.",
  "- Cycle moyen supérieur, juillet 2025 : « L'action incontrôlée de l'homme contribue à la transformation de l'environnement. » Analysez cette assertion.",
  "- Cycle supérieur, septembre 2024 : une assertion sur le sport, qui permettrait de bâtir un monde inclusif et plus pacifique.",
  "- Cycle moyen supérieur, session 2019 : un jeune Africain en quête d'un premier emploi, après plusieurs concours, déclare n'avoir plus que l'émigration clandestine comme issue. Appréciez ces propos.",
  "- Cycle moyen, juillet 2026 : deux citations sur l'honnêteté (Shakespeare, Sembène Ousmane) à commenter puis discuter.",
  "- Cycle moyen supérieur, 2009 : « La mondialisation accentuera la pauvreté des pays du tiers monde. » Quelles réflexions vous inspire cette opinion ?",
  "> Constante : des thèmes de société (paix, élections, jeunesse, emploi, environnement, éthique, mondialisation, sport) formulés comme une assertion à discuter."
  ],
  retenir:["Définir, relier, lire la consigne, problématiser.","La problématique contient une tension.","Deux colonnes d'idées : pour et limites."],
  exo:{tag:"sog1", n:6, ecrit:"sog"} },

{ id:"s2", m:"sog", titre:"SOG 2 : construire le plan et rédiger", min:60,
  tech:[
  "## Choisir son plan",
  "- Plan dialectique (thèse / antithèse, avec ou sans synthèse) : pour les assertions à « commenter et discuter ». I. L'assertion est fondée. II. Elle doit être nuancée.",
  "- Plan analytique (causes / conséquences / solutions) : pour « analysez » un phénomène. À manier avec prudence : les préparateurs déconseillent de le plaquer sur tous les sujets.",
  "- Plan thématique : quand le sujet invite à examiner plusieurs dimensions (politique, économique, sociale).",
  "## La structure attendue d'une copie (charte des préparateurs ivoiriens)",
  "Les supports de préparation diffusés en Côte d'Ivoire proposent cette charte, que vous pouvez suivre :",
  "- Introduction : 10 à 15 phrases (accroche, définitions, problématique, annonce du plan).",
  "- Pour chaque partie : un chapeau de 1 à 2 phrases annonçant les sous-parties.",
  "- Chaque argument : 5 à 7 phrases (idée, explication, exemple, mini-conclusion).",
  "- Fin de partie : conclusion partielle et transition, 1 à 2 phrases.",
  "- Conclusion générale : bilan qui répond à la problématique, puis ouverture.",
  "- Sautez 2 lignes entre l'introduction et le développement, entre les parties et avant la conclusion ; 1 ligne entre les sous-parties.",
  "## Gestion des 4 heures",
  "- 0 h 00 – 0 h 30 : analyse et brouillon d'idées.",
  "- 0 h 30 – 1 h 00 : plan détaillé et introduction rédigée au brouillon.",
  "- 1 h 00 – 3 h 30 : rédaction au propre, sans repasser par le brouillon pour le développement.",
  "- 3 h 30 – 4 h 00 : conclusion et relecture (accords, ponctuation, majuscules).",
  "! Une copie sans conclusion est lourdement sanctionnée. Si le temps manque, réduisez le dernier argument, jamais la conclusion."
  ],
  fond:[
  "## L'introduction en cinq gestes",
  "- Accroche : un fait, une citation exacte ou une actualité liée au sujet.",
  "- Présentation et définition des termes du sujet.",
  "- Reformulation du sujet et mise en tension.",
  "- Problématique, sous forme de question.",
  "- Annonce du plan, sans « dans une première partie nous verrons » répété mécaniquement.",
  "## Le paragraphe argumentatif",
  "~ Idée : les élections apaisent la compétition pour le pouvoir. Explication : elles substituent le bulletin à la force et donnent au vainqueur une légitimité reconnue. Exemple : une alternance pacifique au Ghana ou au Sénégal. Mini-conclusion : quand les règles sont acceptées, le vote canalise les conflits.",
  "## Réserve d'exemples utiles",
  "- Paix et cohésion : les crises post-électorales en Afrique de l'Ouest ; le rôle des commissions électorales et des juridictions constitutionnelles ; les mécanismes de dialogue politique.",
  "- Jeunesse et emploi : le dividende démographique, l'entrepreneuriat des jeunes, les dispositifs publics d'insertion, l'émigration irrégulière.",
  "- Environnement : déforestation liée aux cultures de rente, orpaillage clandestin, érosion côtière, Accord de Paris (2015).",
  "- Sport : la CAN 2023 organisée par la Côte d'Ivoire, le sport comme outil de cohésion et d'insertion, mais aussi ses dérives (violences, corruption)."
  ],
  retenir:["Assertion à discuter → plan dialectique.","Argument = idée, explication, exemple, mini-conclusion.","La conclusion n'est jamais sacrifiée."],
  exo:{tag:"sog2", n:6, ecrit:"sog"} },

{ id:"e1", m:"pes", titre:"PES 1 : la méthode du devoir de problèmes économiques et sociaux", min:60,
  tech:[
  "## Nature de l'épreuve",
  "Composition de 3 heures, coefficient 3, aux cycles supérieur et moyen supérieur. Le sujet porte sur une question économique ou sociale, souvent ivoirienne ou africaine, à traiter de manière argumentée.",
  "## Démarche",
  "- Définissez précisément les notions économiques du sujet (pauvreté, inclusion sociale, économie informelle, croissance).",
  "- Posez le diagnostic : situation, causes, acteurs, chiffres sûrs seulement.",
  "- Évaluez les politiques publiques : objectifs, résultats, limites.",
  "- Proposez des recommandations réalistes, chiffrables, qui tiennent compte du budget de l'État.",
  "## Structure (charte des préparateurs)",
  "- Introduction de 10 à 15 phrases, deux parties (thèse ou partie 1, antithèse ou partie 2), chacune avec chapeau, deux arguments de 5 à 7 phrases, conclusion partielle et transition ; conclusion générale de 10 à 15 phrases.",
  "- Sautez 3 lignes entre l'introduction et la première partie, et avant la conclusion.",
  "! N'inventez jamais un chiffre. Un ordre de grandeur prudent (« plus d'un tiers de la population ») vaut mieux qu'un pourcentage faux."
  ],
  fond:[
  "## Sujets officiels récents",
  "- Cycle supérieur, juin 2025 : Les dispositifs actuels d'inclusion sociale en Côte d'Ivoire permettent-ils de lutter efficacement contre la pauvreté ?",
  "- Cycle moyen supérieur, juillet 2025 : L'économie informelle est-elle un levier ou un frein à la croissance et à l'inclusion ?",
  "- Cycle moyen supérieur, session 2019 : une question sur la mondialisation et le libre-échange : est-il profitable à tous ?",
  "## Vocabulaire indispensable",
  "- Pauvreté monétaire : revenu ou consommation sous un seuil. Pauvreté multidimensionnelle : privations en santé, éducation, conditions de vie.",
  "- Inclusion sociale : accès de tous aux droits, services et opportunités (emploi, protection sociale, santé, éducation, finance).",
  "- Filets sociaux : transferts monétaires ou en nature ciblés sur les ménages pauvres.",
  "- Protection sociale : assurance maladie, retraite, prestations familiales, assistance sociale.",
  "- Économie informelle : activités non enregistrées ou non déclarées, hors des cadres fiscaux et sociaux.",
  "## Les dispositifs ivoiriens à connaître (à illustrer avec prudence)",
  "- La Couverture maladie universelle (CMU), instituée par la loi n° 2014-131 du 24 mars 2014.",
  "- Les programmes de filets sociaux productifs (transferts monétaires aux ménages vulnérables), soutenus par la Banque mondiale.",
  "- Les programmes sociaux du Gouvernement (PSGouv) lancés à partir de 2019.",
  "- Les dispositifs d'insertion et d'emploi des jeunes : agence publique d'emploi, financements de projets, stages, travaux à haute intensité de main-d'œuvre.",
  "- Le Plan national de développement 2026-2030, qui vise une croissance moyenne de 7,2 % par an."
  ],
  retenir:["Définir, diagnostiquer, évaluer, recommander.","Deux parties équilibrées, introduction et conclusion de 10 à 15 phrases.","Pas de chiffre inventé."],
  exo:{tag:"pes", n:10, ecrit:"pes"} },

{ id:"e2", m:"pes", titre:"PES 2 : croissance, emploi, inflation et UEMOA", min:60,
  tech:[
  "## Mobiliser un mécanisme économique",
  "Un bon argument de PES enchaîne une cause et un effet de façon explicite : « la hausse des prix alimentaires réduit le pouvoir d'achat des ménages modestes, qui consacrent une large part de leur budget à l'alimentation ; la pauvreté augmente donc même si la croissance du PIB reste forte ».",
  "Chaque partie de votre copie devrait contenir au moins un mécanisme de ce type."
  ],
  fond:[
  "## Croissance et développement",
  "- Le PIB mesure la valeur ajoutée produite sur le territoire ; il ne dit rien de la répartition.",
  "- Croissance inclusive : croissance dont les fruits profitent largement à la population, notamment par l'emploi.",
  "- IDH (PNUD) : santé, éducation, niveau de vie.",
  "## Emploi",
  "- Chômage au sens du BIT : sans emploi, disponible, en recherche active.",
  "- Sous-emploi : temps partiel subi ou emploi peu productif ; très répandu dans l'informel.",
  "- Inadéquation formation-emploi : diplômés sans compétences recherchées, entreprises sans main-d'œuvre qualifiée.",
  "## Monnaie et prix dans l'UEMOA",
  "- Le franc CFA est émis par la BCEAO, qui conduit la politique monétaire commune (taux directeurs).",
  "- Critères de convergence du pacte de 2015 : solde budgétaire global (dons compris) d'au moins −3 % du PIB ; inflation annuelle moyenne au plus de 3 % ; encours de la dette publique au plus de 70 % du PIB.",
  "- L'inflation importée (énergie, céréales) pèse sur les ménages urbains ; l'État peut agir par la fiscalité, les subventions ciblées ou le contrôle des marges.",
  "## Théories à citer à bon escient",
  "- Ricardo : avantages comparatifs, base de l'argument en faveur du libre-échange.",
  "- List : protection des industries naissantes, argument pour une protection temporaire.",
  "- Keynes : soutien de la demande en période de sous-emploi ; multiplicateur 1 / (1 − propension à consommer).",
  "- Effet d'éviction : l'endettement public peut renchérir le crédit pour le privé."
  ],
  retenir:["Un mécanisme cause → effet par partie.","Critères UEMOA : −3 %, 3 %, 70 %.","Ricardo pour le libre-échange, List pour la protection."],
  exo:{tag:"pes2", n:10, ecrit:"pes"} },

{ id:"c1", m:"ct", titre:"Résumé de texte : la technique ENA", min:60,
  tech:[
  "## La consigne réelle",
  "Les sujets publiés du cycle moyen supérieur demandent un résumé en un nombre fixe de mots, avec une tolérance de 10 % : 200 mots en 2019, 250 mots en juillet 2025. Pour 250 mots, votre résumé doit donc compter entre 225 et 275 mots.",
  "! Hors de la fourchette, la copie est pénalisée, parfois sévèrement. Comptez vos mots et indiquez le total à la fin du résumé.",
  "## Comment compter les mots",
  "Usage courant des concours : un mot est un ensemble de lettres entre deux espaces ou apostrophes. « L'État » compte deux mots ; « c'est-à-dire » compte pour un mot dans l'usage le plus répandu ; un nombre en chiffres compte pour un mot.",
  "## Méthode en cinq étapes (3 heures)",
  "- Première lecture sans crayon : saisir le thème et la thèse de l'auteur.",
  "- Deuxième lecture : numérotez les paragraphes, soulignez l'idée principale de chacun, entourez les connecteurs logiques (mais, donc, en effet).",
  "- Dressez le plan du texte : thèse, arguments, exemples, concessions, conclusion.",
  "- Rédigez en respectant l'ordre du texte et la voix de l'auteur : écrivez comme si vous étiez l'auteur, sans « l'auteur dit que ».",
  "- Comptez, ajustez, recopiez proprement, notez le nombre de mots.",
  "## Ce qu'il faut garder et supprimer",
  "- Garder : la thèse, les arguments, les liens logiques.",
  "- Supprimer : les exemples, les répétitions, les citations, les digressions.",
  "- Reformuler : n'utilisez pas les phrases du texte ; seuls les mots-clés techniques peuvent être repris."
  ],
  fond:[
  "## Textes donnés récemment",
  "- Juillet 2025 : un texte sur la fin de la présence française en Afrique et l'histoire de la relation franco-africaine (résumé en 250 mots).",
  "- Session 2019 : un texte sur le capital humain, opposant l'investissement des gouvernements dans les infrastructures à l'investissement dans l'éducation et la santé (résumé en 200 mots).",
  "> Les textes portent sur des enjeux contemporains : développement, relations internationales, éducation. La lecture régulière d'articles d'analyse est le meilleur entraînement."
  ],
  retenir:["Nombre de mots imposé, ± 10 %.","Ordre du texte et voix de l'auteur.","Pas d'exemples, pas de citations, pas de copie de phrases."],
  exo:{tag:"ct", n:6, ecrit:"ct"} },

{ id:"n1", m:"ns", titre:"Note de synthèse : la méthode des 5 heures", min:75,
  tech:[
  "## La consigne réelle",
  "Au cycle supérieur, les sujets publiés demandent, à partir d'un dossier de 13 ou 14 pages, une note de synthèse de 4 pages au maximum, sans intercalaire (juin 2025 et septembre 2024). L'épreuve dure 5 heures, coefficient 5 : c'est la plus lourde de l'admissibilité.",
  "## Les règles d'or",
  "- Neutralité : aucune opinion, aucune connaissance extérieure au dossier.",
  "- Exhaustivité utile : toutes les idées importantes du dossier, aucune anecdote.",
  "- Référencement : chaque idée renvoie à ses documents (doc. 2, doc. 5).",
  "- Plan apparent en deux parties, chacune en deux sous-parties, avec titres.",
  "! Les préparateurs mettent en garde : ne plaquez pas un plan causes / conséquences / solutions. Laissez le dossier vous dicter le plan après plusieurs lectures.",
  "## Gestion du temps",
  "- 0 h 00 – 1 h 15 : lecture du dossier, repérage des idées document par document.",
  "- 1 h 15 – 2 h 00 : tableau de synthèse (idées en lignes, documents en colonnes) et plan.",
  "- 2 h 00 – 4 h 30 : rédaction directe au propre.",
  "- 4 h 30 – 5 h 00 : relecture et contrôle de la longueur.",
  "## Structure",
  "- Introduction de 10 à 15 phrases : contexte, définition du sujet, problématique, annonce du plan.",
  "- Deux parties avec chapeau, deux sous-parties, arguments de 5 à 7 phrases, transitions.",
  "- Conclusion courte qui résume, sans prise de position personnelle."
  ],
  fond:[
  "## Thèmes des dossiers récents",
  "- Juin 2025 : un dossier de 13 pages autour du financement de l'agriculture (articles de presse sur le financement agricole et le Salon de l'agriculture et des ressources animales d'Abidjan).",
  "- Septembre 2024 : un dossier de 14 pages, note de 4 pages maximum.",
  "> Les dossiers mêlent articles de presse, extraits de rapports et discours officiels. Entraînez-vous avec des articles économiques ivoiriens : agriculture, emploi, numérique, finances publiques."
  ],
  retenir:["4 pages maximum, sans intercalaire.","Neutralité totale, documents cités.","Le dossier dicte le plan."],
  exo:{tag:"ns", n:6, ecrit:"ns"} },

{ id:"d1", m:"dc", titre:"Droit constitutionnel 1 : l'État, la Constitution, les régimes", min:60,
  tech:[
  "## La dissertation juridique",
  "- Introduction : accroche, définitions juridiques, contexte (droit ivoirien et comparé), problématique, annonce du plan.",
  "- Plan en deux parties (I, II), chacune en deux sous-parties (A, B), avec titres apparents et chapeaux.",
  "- Charte des préparateurs : introduction de 10 à 15 phrases, chapeau de 1 à 2 phrases annonçant A et B, arguments de 5 à 7 phrases, conclusion partielle et transition.",
  "- Citez les articles de la Constitution quand vous en êtes sûr ; sinon, renvoyez au principe (« la Constitution prévoit que… »).",
  "! Pas de conclusion personnelle militante : le juriste démontre, il ne milite pas."
  ],
  fond:[
  "## L'État",
  "- Éléments constitutifs : une population, un territoire, une puissance publique souveraine.",
  "- État unitaire (Côte d'Ivoire) / État fédéral (Nigeria, États-Unis).",
  "## La Constitution",
  "- Norme suprême au sommet de la hiérarchie des normes (Kelsen).",
  "- Constitution rigide : révision par une procédure renforcée.",
  "- Pouvoir constituant originaire (nouvelle constitution) / dérivé (révision).",
  "## La séparation des pouvoirs et les régimes",
  "- Montesquieu, De l'esprit des lois (1748) : « le pouvoir arrête le pouvoir ».",
  "- Régime parlementaire : collaboration des pouvoirs, Gouvernement responsable devant le Parlement, droit de dissolution (Royaume-Uni).",
  "- Régime présidentiel : séparation stricte, pas de responsabilité gouvernementale ni de dissolution (États-Unis).",
  "- La Côte d'Ivoire est généralement classée parmi les régimes présidentiels à exécutif fort : le Président détermine et conduit la politique de la Nation.",
  "## Sujets officiels",
  "- Cycle moyen supérieur, juillet 2025 : Quels sont les rapports entre les pouvoirs législatif et exécutif ?",
  "- Cycle moyen supérieur, septembre 2019 : Le contrôle de constitutionnalité des lois avant leur promulgation."
  ],
  retenir:["Population, territoire, puissance publique.","Parlementaire : responsabilité et dissolution ; présidentiel : séparation stricte.","Plan I/A/B – II/A/B avec titres."],
  exo:{tag:"dc1", n:10, ecrit:"dc"} },

{ id:"d2", m:"dc", titre:"Droit constitutionnel 2 : les institutions de la Constitution de 2016", min:60,
  tech:[
  "## Construire une fiche institution",
  "Pour chaque institution : mode de désignation, durée du mandat, compétences, rapports avec les autres pouvoirs. C'est exactement ce que demande un sujet comme « les rapports entre les pouvoirs législatif et exécutif »."
  ],
  fond:[
  "## Repères",
  "- Constitution adoptée par référendum le 30 octobre 2016, promulguée le 8 novembre 2016 : IIIᵉ République.",
  "- Révision par la loi constitutionnelle du 19 mars 2020 : le vice-président n'est plus élu en même temps que le Président, il est désigné par celui-ci ; la Cour suprême disparaît au profit de la Cour de cassation, du Conseil d'État et de la Cour des comptes.",
  "## Le pouvoir exécutif",
  "- Président de la République : élu au suffrage universel direct pour 5 ans, rééligible une fois ; âge minimum de 35 ans.",
  "- Il détermine et conduit la politique de la Nation, nomme le Premier ministre et, sur proposition de celui-ci, les ministres.",
  "- Vice-président de la République : institution créée en 2016.",
  "- Le Gouvernement est responsable devant le Président de la République.",
  "## Le pouvoir législatif",
  "- Parlement bicaméral depuis 2016 : Assemblée nationale et Sénat.",
  "- Députés élus au suffrage universel direct pour 5 ans.",
  "- Sénat : deux tiers des sénateurs élus au suffrage universel indirect, un tiers désignés par le Président de la République.",
  "- Le Parlement vote la loi, consent l'impôt et contrôle l'action du Gouvernement (questions, commissions d'enquête).",
  "- Réuni en Congrès, il peut adopter une révision de la Constitution à la majorité des deux tiers de ses membres, hors des cas où un référendum est obligatoire.",
  "## Le pouvoir judiciaire et les juridictions",
  "- Conseil constitutionnel : contrôle de constitutionnalité des lois, contentieux de l'élection présidentielle et des élections législatives.",
  "- Cour de cassation (ordre judiciaire), Conseil d'État (ordre administratif), Cour des comptes (finances publiques).",
  "- Haute Cour de justice : juge le Président pour haute trahison et les membres du Gouvernement pour les crimes et délits commis dans l'exercice de leurs fonctions.",
  "## Autres institutions",
  "- Conseil économique, social, environnemental et culturel ; Médiateur de la République ; Chambre nationale des rois et chefs traditionnels."
  ],
  retenir:["5 ans renouvelable une fois, 35 ans minimum.","Sénat : 2/3 élus indirectement, 1/3 désignés.","2020 : vice-président désigné, fin de la Cour suprême."],
  exo:{tag:"dc2", n:12, ecrit:"dc"} },

{ id:"a1", m:"da", titre:"Droit administratif 1 : organisation administrative de la Côte d'Ivoire", min:60,
  tech:[
  "## Méthode : distinguer pour démontrer",
  "Les sujets de droit administratif se traitent en opposant des notions voisines : déconcentration et décentralisation, hiérarchie et tutelle, acte réglementaire et acte individuel. Construisez vos parties sur ces distinctions."
  ],
  fond:[
  "## Les principes",
  "- Centralisation : toutes les décisions prises au centre.",
  "- Déconcentration : des agents de l'État répartis sur le territoire décident au nom de l'État, sous pouvoir hiérarchique (préfet de région, préfet de département, sous-préfet).",
  "- Décentralisation : des collectivités dotées de la personnalité morale et de l'autonomie financière s'administrent par des organes élus, sous la tutelle de l'État.",
  "## Le cadre ivoirien",
  "- Loi n° 2014-451 du 5 août 2014 portant orientation de l'organisation générale de l'administration territoriale : administration déconcentrée (régions, départements, sous-préfectures, villages), administration décentralisée (régions, communes) et districts autonomes.",
  "- 31 régions et 201 communes sont les collectivités territoriales.",
  "- 14 districts autonomes depuis 2021, dirigés par des gouverneurs nommés par décret.",
  "- Il n'existe pas de lien hiérarchique entre la région et la commune.",
  "## Hiérarchie et tutelle",
  "- Pouvoir hiérarchique : le supérieur peut annuler, réformer, donner des ordres ; il s'exerce sans texte.",
  "- Tutelle : contrôle limité, prévu par les textes, sur les actes des collectivités (approbation, annulation pour illégalité)."
  ],
  retenir:["Déconcentration = hiérarchie ; décentralisation = tutelle.","Loi 2014-451 : trois niveaux.","31 régions, 201 communes, 14 districts."],
  exo:{tag:"da1", n:10, ecrit:"da"} },

{ id:"a2", m:"da", titre:"Droit administratif 2 : le régime juridique des actes administratifs", min:60,
  tech:[
  "## Pourquoi cette leçon est prioritaire",
  "Le sujet du cycle supérieur de juin 2025 était exactement : « Le régime juridique des actes administratifs ». Les grands thèmes du programme reviennent ; maîtrisez-les à fond.",
  "## Plan possible pour ce sujet",
  "- I. L'élaboration et l'entrée en vigueur des actes : A. Les conditions de légalité (compétence, forme, procédure, motifs, but). B. L'entrée en vigueur (publication, notification, non-rétroactivité).",
  "- II. La vie et la disparition des actes : A. Le privilège du préalable et l'exécution d'office. B. Le retrait et l'abrogation, sous le contrôle du juge."
  ],
  fond:[
  "## Définitions",
  "- Acte administratif unilatéral : décision prise par une autorité administrative qui modifie l'ordonnancement juridique sans le consentement des destinataires (décret, arrêté, décision).",
  "- Acte réglementaire : général et impersonnel. Acte individuel : vise une ou plusieurs personnes nommément désignées.",
  "## Conditions de légalité",
  "- Légalité externe : compétence de l'auteur, respect des formes et de la procédure.",
  "- Légalité interne : exactitude des motifs, respect de la règle de droit, absence de détournement de pouvoir (but étranger à l'intérêt général).",
  "## Entrée en vigueur",
  "- Acte réglementaire : publication. Acte individuel : notification à l'intéressé.",
  "- Principe de non-rétroactivité des actes administratifs.",
  "## Effets",
  "- Privilège du préalable : l'acte est présumé légal et exécutoire dès son entrée en vigueur.",
  "- Le recours n'est en principe pas suspensif.",
  "## Disparition",
  "- Retrait : disparition rétroactive, enfermée dans des conditions strictes (acte illégal, délai) pour les actes créateurs de droits.",
  "- Abrogation : disparition pour l'avenir.",
  "## Contrôle",
  "- Recours pour excès de pouvoir : annulation d'un acte illégal ; juge suprême de l'ordre administratif : le Conseil d'État.",
  "- Jurisprudences classiques : Blanco (1873, autonomie de la responsabilité administrative), Pelletier (1873, faute personnelle et faute de service)."
  ],
  retenir:["Légalité externe (compétence, forme, procédure) et interne (motifs, but).","Publication ou notification ; non-rétroactivité.","Retrait = rétroactif ; abrogation = pour l'avenir."],
  exo:{tag:"da2", n:10, ecrit:"da"} },

{ id:"a3", m:"da", titre:"Droit administratif 3 : service public, police et responsabilité", min:60,
  tech:[
  "## Sujets probables",
  "Continuité du service public, police administrative, responsabilité de l'administration, contrats administratifs, domaine public. Préparez un plan type pour chacun."
  ],
  fond:[
  "## Le service public",
  "- Activité d'intérêt général assurée ou contrôlée par une personne publique.",
  "- Lois de Rolland : continuité, mutabilité (adaptation), égalité. On y ajoute souvent la neutralité.",
  "- Modes de gestion : régie, établissement public, délégation (concession, affermage).",
  "## La police administrative",
  "- But préventif : maintien de l'ordre public (sécurité, tranquillité, salubrité).",
  "- Distincte de la police judiciaire, répressive (constater les infractions, rechercher les auteurs).",
  "- Les mesures de police doivent être nécessaires et proportionnées.",
  "## La responsabilité administrative",
  "- Responsabilité pour faute : faute de service (engage l'administration) et faute personnelle (détachable du service, engage l'agent).",
  "- Responsabilité sans faute : risque (activités dangereuses), rupture d'égalité devant les charges publiques.",
  "## Les biens publics",
  "- Domaine public : inaliénable et imprescriptible."
  ],
  retenir:["Continuité, mutabilité, égalité.","Police administrative = prévention et proportionnalité.","Faute de service / faute personnelle."],
  exo:{tag:"da3", n:10, ecrit:"da"} },

{ id:"f1", m:"fp", titre:"Finances publiques (bonus EGEF) : budget et dépense publique", min:45,
  tech:[
  "## Pourquoi ce bonus",
  "Les finances publiques ne sont pas une épreuve d'admissibilité, mais elles nourrissent les copies de PES et l'oral, et elles préparent la formation de l'École de gestion économique et financière (EGEF)."
  ],
  fond:[
  "## Principes budgétaires",
  "- Annualité, unité, universalité (non-compensation, non-affectation), spécialité, sincérité.",
  "## Lois de finances",
  "- Loi de finances initiale, lois de finances rectificatives, loi de règlement (constate l'exécution).",
  "## Budget-programme",
  "- Directives UEMOA de 2009 : budgets présentés par programmes, avec objectifs et indicateurs de performance, sous la responsabilité de responsables de programme.",
  "## Exécution de la dépense",
  "- Phase administrative (ordonnateur) : engagement, liquidation, ordonnancement.",
  "- Phase comptable (comptable public) : paiement, après contrôle de régularité.",
  "- Séparation des ordonnateurs et des comptables.",
  "## Contrôle",
  "- Contrôle administratif (contrôle financier), juridictionnel (Cour des comptes), parlementaire (vote de la loi de règlement)."
  ],
  retenir:["Engagement, liquidation, ordonnancement, paiement.","Ordonnateur ≠ comptable.","Loi de règlement = exécution constatée."],
  exo:{tag:"fp", n:8} },

{ id:"o1", m:"oral", titre:"Oral 1 : se présenter et convaincre le jury", min:45,
  tech:[
  "## Le déroulement",
  "Les sources de préparation décrivent un entretien devant un jury de hauts cadres : exposé sur un sujet tiré au sort (souvent une question d'actualité nationale et une internationale), puis questions. Le jury apprécie, selon l'ENA (communiqué d'août 2026) : la personnalité (maîtrise de soi, humilité, ouverture d'esprit, prestance), la rhétorique (qualité de l'expression, rigueur de l'argumentation), la réactivité et la culture générale.",
  "> Coefficient : 3 selon la présentation de la session 2026 ; des sources plus anciennes indiquent 5. Vérifiez dans le communiqué de votre session.",
  "## La présentation de soi (2 à 3 minutes)",
  "- Qui je suis : formation, parcours, responsabilités.",
  "- Ce que j'ai appris : deux réalisations concrètes, chiffrées si possible.",
  "- Pourquoi l'ENA : le service de l'État, le besoin de compétences publiques.",
  "- Mon projet : le corps visé et ce que j'y apporterai.",
  "## L'exposé sur sujet tiré",
  "- Introduction courte avec problématique, deux parties annoncées, conclusion avec ouverture.",
  "- Parlez lentement, regardez chaque membre du jury, n'apprenez pas par cœur.",
  "## Tenue et posture (exigences publiées pour la session 2026)",
  "- Hommes : costume sombre uni, chemise blanche, cravate sombre assortie, chaussures et chaussettes noires, barbe rasée.",
  "- Femmes : tailleur ou robe tailleur sombre uni, maquillage discret, chaussures noires.",
  "- Aucun signe religieux ou politique."
  ],
  fond:[
  "## Les questions qui reviennent",
  "- Pourquoi la fonction publique plutôt que le privé ?",
  "- Quelles sont les valeurs du fonctionnaire ? (légalité, neutralité, probité, loyauté, devoir de réserve)",
  "- Que feriez-vous face à un ordre manifestement illégal ?",
  "- Que pensez-vous de la décentralisation, de l'emploi des jeunes, du numérique dans l'administration ?",
  "## Votre profil est un atout, à présenter avec neutralité",
  "- Expérience d'analyse financière de projets : rigueur, sens de l'intérêt public, connaissance des politiques d'emploi.",
  "- Engagements associatifs et représentatifs : sens du terrain et du dialogue. Présentez-les sans connotation partisane : le devoir de réserve du fonctionnaire sera évoqué."
  ],
  retenir:["Personnalité, rhétorique, réactivité, culture générale.","Présentation : qui, quoi, pourquoi l'ENA, quel projet.","Neutralité et tenue sobre."],
  exo:{tag:"oral", n:5, oral:true} }
);

QUESTIONS.push(
["sog","sog1","La consigne « commentez et discutez » demande :",["d'expliquer l'idée puis d'en montrer les limites","de résumer l'assertion","de donner seulement son avis","d'énumérer des exemples"],0,"Commenter = expliquer et justifier ; discuter = nuancer, montrer les limites."],
["sog","sog1","Une bonne problématique :",["contient une tension et appelle une réponse nuancée","reprend le sujet mot pour mot","se répond par oui ou non sans réflexion","annonce le plan"],0,"La problématique fait apparaître le problème que pose le sujet."],
["sog","sog1","Combien de temps consacrer à l'analyse et au brouillon d'idées sur 4 heures ?",["Environ 30 minutes","5 minutes","2 heures","Aucun : on rédige directement"],0,"Une analyse de 25 à 30 minutes évite le hors-sujet."],
["sog","sog1","Le sujet « Les élections sont un levier pertinent de la paix » a été donné au cycle supérieur en :",["2025 (session de juin)","2009","2019","2022"],0,"Sujet d'ordre général de la deuxième étape d'admissibilité, juin 2025."],
["sog","sog1","Dans « Analysez cette assertion », le verbe analyser invite surtout à :",["expliquer les mécanismes et les causes","réfuter l'assertion","raconter l'histoire du thème","donner des chiffres"],0,"Analyser : décomposer et expliquer."],
["sog","sog1","Le sujet de 2009 « La mondialisation accentuera la pauvreté des pays du tiers monde » demandait :",["les réflexions qu'inspire cette opinion","un résumé","une note de synthèse","un commentaire de texte"],0,"Libellé : « Quelles réflexions vous inspire cette opinion ? »."],
["sog","sog2","Selon la charte des préparateurs, un argument doit compter :",["5 à 7 phrases","1 à 2 phrases","10 à 15 phrases","20 phrases"],0,"Idée, explication, exemple, mini-conclusion."],
["sog","sog2","L'introduction recommandée compte :",["10 à 15 phrases","3 phrases","une page entière obligatoirement","30 phrases"],0,"Accroche, définitions, problématique, annonce du plan."],
["sog","sog2","Le plan le plus adapté à une assertion à discuter est :",["dialectique","chronologique","descriptif","alphabétique"],0,"Thèse, antithèse, éventuellement synthèse."],
["sog","sog2","Si le temps manque en fin d'épreuve, il faut :",["raccourcir le dernier argument et garder la conclusion","supprimer la conclusion","rendre le brouillon","écrire en abrégé"],0,"Une copie sans conclusion est lourdement sanctionnée."],
["sog","sog2","Le chapeau d'une partie sert à :",["annoncer les sous-parties en 1 à 2 phrases","conclure la copie","citer un auteur","donner un exemple"],0,"Il guide le correcteur."],
["sog","sog2","Combien de lignes sauter entre l'introduction et le développement selon la charte ?",["2 lignes","Aucune","5 lignes","1 page"],0,"2 lignes entre grandes articulations, 1 ligne entre sous-parties."],
["pes","pes","Le sujet de PES du cycle supérieur de juin 2025 portait sur :",["les dispositifs d'inclusion sociale et la lutte contre la pauvreté","l'inflation","la dette publique","le cacao"],0,"« Les dispositifs actuels d'inclusion sociale en Côte d'Ivoire permettent-ils de lutter efficacement contre la pauvreté ? »"],
["pes","pes","Le sujet de PES du cycle moyen supérieur de juillet 2025 portait sur :",["l'économie informelle, levier ou frein","la monnaie unique","le budget-programme","l'énergie solaire"],0,"« L'économie informelle est-elle un levier ou un frein à la croissance et à l'inclusion ? »"],
["pes","pes","La CMU a été instituée en Côte d'Ivoire par :",["la loi du 24 mars 2014","la Constitution de 2016","un décret de 2020","le PND 2026-2030"],0,"Loi n° 2014-131 du 24 mars 2014 instituant la couverture maladie universelle."],
["pes","pes","La pauvreté multidimensionnelle mesure :",["des privations en santé, éducation et conditions de vie","le seul revenu monétaire","le PIB par habitant","l'inflation"],0,"Elle complète la pauvreté monétaire."],
["pes","pes","Les filets sociaux sont :",["des transferts ciblés vers les ménages pauvres","des impôts sur les ménages","des prêts aux entreprises","des subventions à l'exportation"],0,"Transferts monétaires ou en nature ciblés."],
["pes","pes","Le sous-emploi désigne notamment :",["le temps partiel subi ou l'emploi peu productif","l'absence totale d'emploi","l'emploi public","la retraite anticipée"],0,"Il est massif dans l'économie informelle."],
["pes","pes","Selon le BIT, une personne est au chômage si elle est :",["sans emploi, disponible et en recherche active","inscrite à une agence","sans diplôme","au foyer"],0,"Trois critères cumulatifs."],
["pes","pes","Quelle règle d'or s'applique aux chiffres dans une copie de PES ?",["N'utiliser que des chiffres sûrs ; sinon un ordre de grandeur prudent","Inventer des chiffres plausibles","Ne jamais citer de chiffre","Arrondir à la centaine"],0,"Un chiffre faux décrédibilise la copie."],
["pes","pes","Le PND 2026-2030 a été adopté en Conseil des ministres le :",["4 février 2026","7 août 2025","1er janvier 2026","8 novembre 2016"],0,"Coût annoncé : 114 838,5 milliards de FCFA."],
["pes","pes","L'économie informelle peut être un « amortisseur » parce qu'elle :",["procure des revenus à ceux que l'économie formelle n'emploie pas","paie beaucoup d'impôts","offre une protection sociale complète","exporte massivement"],0,"Mais elle prive l'État de recettes et les travailleurs de protection."],
["pes","pes2","Le pacte de convergence de l'UEMOA fixe le plafond de dette publique à :",["70 % du PIB","60 % du PIB","3 % du PIB","100 % du PIB"],0,"Avec −3 % de solde budgétaire et 3 % d'inflation."],
["pes","pes2","Avec une propension marginale à consommer de 0,8, le multiplicateur vaut :",["5","1,25","8","0,2"],0,"1 / (1 − 0,8) = 5."],
["pes","pes2","Qui a défendu la protection temporaire des industries naissantes ?",["Friedrich List","David Ricardo","Adam Smith","Jean-Baptiste Say"],0,"List (XIXᵉ siècle) : protectionnisme éducateur."],
["pes","pes2","La théorie des avantages comparatifs est due à :",["David Ricardo","Keynes","Marx","Malthus"],0,"Ricardo, 1817."],
["pes","pes2","L'inflation importée provient notamment :",["de la hausse des prix des produits importés (énergie, céréales)","de la baisse des impôts","de la hausse de l'épargne","de la baisse des salaires"],0,"Elle pèse particulièrement sur les ménages urbains."],
["pes","pes2","La BCEAO agit principalement sur l'économie par :",["ses taux directeurs","le budget de l'État","les droits de douane","les salaires des fonctionnaires"],0,"Instruments de politique monétaire."],
["pes","pes2","Une croissance inclusive est une croissance :",["qui profite largement à la population, notamment par l'emploi","sans inflation","portée par les seules exportations","financée par la dette"],0,"Elle réduit pauvreté et inégalités."],
["pes","pes2","L'effet d'éviction signifie que :",["l'emprunt public peut réduire l'investissement privé","l'État évince les fonctionnaires","les importations chassent les exportations","l'inflation chasse l'épargne"],0,"La hausse des taux d'intérêt renchérit le crédit privé."],
["pes","pes2","L'IDH du PNUD combine :",["santé, éducation et niveau de vie","PIB, dette et inflation","emploi, logement et transport","exportations et importations"],0,"Espérance de vie, scolarisation, revenu national par habitant."],
["pes","pes2","La loi de Say affirme que :",["l'offre crée sa propre demande","la demande crée l'offre","l'inflation est toujours monétaire","la population croît plus vite que les ressources"],0,"Keynes la critiquera."],
["ct","ct","Pour un résumé demandé en 250 mots avec ± 10 %, la fourchette autorisée est :",["225 à 275 mots","200 à 300 mots","240 à 260 mots","250 mots exactement"],0,"250 × 0,9 = 225 et 250 × 1,1 = 275."],
["ct","ct","Pour un résumé en 200 mots ± 10 %, combien de mots au maximum ?",["220","210","250","200"],0,"200 × 1,1 = 220."],
["ct","ct","Dans un résumé, on écrit :",["à la place de l'auteur, sans « l'auteur dit »","à la troisième personne en citant l'auteur","en donnant son avis","en recopiant les meilleures phrases"],0,"On respecte le système d'énonciation du texte."],
["ct","ct","Que supprime-t-on en priorité ?",["Les exemples et les répétitions","Les connecteurs logiques","La thèse","Les arguments"],0,"On garde thèse, arguments et liens logiques."],
["ct","ct","L'ordre des idées dans le résumé doit :",["suivre l'ordre du texte","être réorganisé librement","commencer par la conclusion","être alphabétique"],0,"Le résumé reproduit la progression du texte."],
["ct","ct","Que doit-on indiquer à la fin du résumé ?",["le nombre de mots","le titre du texte","la note espérée","sa signature"],0,"Le correcteur vérifie le décompte."],
["ns","ns","La note de synthèse du cycle supérieur en juin 2025 était limitée à :",["4 pages, sans intercalaire","2 pages","10 pages","une page par document"],0,"À partir d'un dossier de 13 pages."],
["ns","ns","Dans une note de synthèse, on peut :",["uniquement utiliser les informations du dossier","ajouter ses connaissances personnelles","donner son opinion en conclusion","citer des documents absents du dossier"],0,"Neutralité et fidélité au dossier."],
["ns","ns","Le tableau de synthèse croise :",["les idées et les documents","les dates et les auteurs","les pages et les mots","les parties et les conclusions"],0,"Idées en lignes, documents en colonnes."],
["ns","ns","Le plan de la note doit être :",["apparent, en deux parties et sous-parties titrées","implicite","en cinq parties","calqué sur l'ordre des documents"],0,"Le plan est thématique, pas document par document."],
["ns","ns","Combien de temps consacrer à la lecture du dossier sur 5 heures ?",["Environ 1 heure à 1 h 15","10 minutes","3 heures","Aucun : on lit en rédigeant"],0,"La lecture approfondie conditionne tout le reste."],
["ns","ns","Faut-il appliquer systématiquement le plan causes / conséquences / solutions ?",["Non, le dossier doit dicter le plan","Oui, toujours","Seulement pour l'économie","Oui, c'est imposé"],0,"Mise en garde des chartes de préparation."],
["dc","dc1","Les trois éléments constitutifs de l'État sont :",["population, territoire, puissance publique","Président, Parlement, juges","langue, religion, culture","impôt, armée, monnaie"],0,"Définition classique."],
["dc","dc1","La Côte d'Ivoire est un État :",["unitaire","fédéral","confédéral","régional"],0,"Un seul centre d'impulsion politique."],
["dc","dc1","Dans un régime parlementaire, le Gouvernement est :",["responsable devant le Parlement","irresponsable","élu par le peuple","nommé à vie"],0,"Responsabilité politique et droit de dissolution."],
["dc","dc1","L'exemple type du régime présidentiel est :",["les États-Unis","le Royaume-Uni","l'Allemagne","l'Italie"],0,"Séparation stricte des pouvoirs."],
["dc","dc1","Une constitution rigide :",["se révise selon une procédure renforcée","ne peut jamais être révisée","n'est pas écrite","est adoptée par décret"],0,"La rigidité tient à la procédure de révision."],
["dc","dc1","La pyramide des normes est associée à :",["Hans Kelsen","Max Weber","Montesquieu","Carl Schmitt"],0,"Théorie pure du droit."],
["dc","dc1","Le sujet de droit constitutionnel du cycle moyen supérieur de juillet 2025 était :",["Quels sont les rapports entre les pouvoirs législatif et exécutif ?","Le bicamérisme","La souveraineté nationale","Le référendum"],0,"Sujet de la deuxième étape d'admissibilité, session de juillet 2025."],
["dc","dc1","Le pouvoir constituant dérivé :",["révise la constitution en vigueur","crée une constitution nouvelle","exécute les lois","juge les ministres"],0,"Le pouvoir originaire crée une constitution nouvelle."],
["dc","dc1","Le référendum relève de la démocratie :",["semi-directe","représentative pure","directe pure","censitaire"],0,"Le peuple tranche directement certains textes."],
["dc","dc1","Le contrôle de constitutionnalité a priori intervient :",["avant la promulgation de la loi","après son application","lors d'un procès pénal","après la révision constitutionnelle"],0,"A posteriori : sur une loi en vigueur."],
["dc","dc2","La Constitution ivoirienne actuelle a été promulguée le :",["8 novembre 2016","30 octobre 2016","1er août 2000","19 mars 2020"],0,"Référendum le 30 octobre, promulgation le 8 novembre 2016."],
["dc","dc2","Le Président de la République est élu pour :",["5 ans, rééligible une fois","7 ans, rééligible une fois","5 ans, non rééligible","6 ans, rééligible"],0,"Suffrage universel direct."],
["dc","dc2","L'âge minimum pour être candidat à l'élection présidentielle est :",["35 ans","40 ans","30 ans","45 ans"],0,"La limite d'âge maximale a été supprimée en 2016."],
["dc","dc2","Les sénateurs sont :",["pour deux tiers élus indirectement, pour un tiers désignés par le Président","tous élus au suffrage direct","tous nommés","élus par les députés"],0,"Composition fixée en 2016."],
["dc","dc2","Depuis la révision du 19 mars 2020, le vice-président est :",["désigné par le Président de la République","élu en ticket avec le Président","élu par le Parlement","élu par le Sénat"],0,"Le ticket a été supprimé en 2020."],
["dc","dc2","La révision de 2020 a remplacé la Cour suprême par :",["la Cour de cassation, le Conseil d'État et la Cour des comptes","le Conseil constitutionnel seul","la Haute Cour de justice","une Cour administrative unique"],0,"Trois juridictions suprêmes distinctes."],
["dc","dc2","Réuni en Congrès, le Parlement adopte une révision constitutionnelle à la majorité :",["des deux tiers de ses membres","simple","des trois cinquièmes des votants","absolue des suffrages exprimés"],0,"Hors cas où un référendum est obligatoire."],
["dc","dc2","Le contentieux de l'élection présidentielle relève :",["du Conseil constitutionnel","de la Cour de cassation","du Conseil d'État","de la Commission électorale"],0,"Le Conseil constitutionnel proclame les résultats définitifs."],
["dc","dc2","Le Gouvernement est responsable devant :",["le Président de la République","l'Assemblée nationale seule","le Sénat","le Conseil constitutionnel"],0,"Trait du régime présidentiel ivoirien."],
["dc","dc2","Les députés sont élus pour :",["5 ans au suffrage universel direct","7 ans au suffrage indirect","4 ans au suffrage direct","6 ans au suffrage indirect"],0,"Mandat de cinq ans."],
["dc","dc2","La Haute Cour de justice juge notamment :",["le Président pour haute trahison","les litiges administratifs","les élections municipales","les comptes publics"],0,"Ainsi que les membres du Gouvernement pour les infractions commises dans leurs fonctions."],
["dc","dc2","Laquelle de ces institutions n'est pas une juridiction ?",["Le Médiateur de la République","La Cour des comptes","Le Conseil d'État","La Cour de cassation"],0,"Le Médiateur règle à l'amiable les différends entre administration et usagers."],
["da","da1","La déconcentration se caractérise par :",["des agents de l'État soumis au pouvoir hiérarchique","des collectivités élues","l'absence de tout contrôle","la privatisation"],0,"Préfets et sous-préfets."],
["da","da1","La décentralisation se caractérise par :",["la personnalité morale, des organes élus et la tutelle","le pouvoir hiérarchique du ministre","des agents nommés","l'absence de budget propre"],0,"Régions et communes."],
["da","da1","Combien de communes compte la Côte d'Ivoire ?",["201","197","31","14"],0,"201 communes depuis 2018."],
["da","da1","La loi d'orientation de l'administration territoriale est :",["la loi n° 2014-451 du 5 août 2014","la loi n° 2014-131","la Constitution de 2016","le décret de 2021"],0,"Elle distingue administration déconcentrée, décentralisée et districts autonomes."],
["da","da1","Les gouverneurs des districts autonomes sont :",["nommés par décret","élus au suffrage direct","élus par les maires","désignés par le Sénat"],0,"Ils ont rang de ministre."],
["da","da1","La tutelle se distingue du pouvoir hiérarchique car elle :",["est limitée et doit être prévue par un texte","permet de donner tout ordre","s'exerce sans texte","porte sur l'opportunité de toute décision"],0,"« Pas de tutelle sans texte. »"],
["da","da1","Entre la région et la commune, il existe :",["aucun lien hiérarchique","un lien hiérarchique","une tutelle de la région","une tutelle de la commune"],0,"Ce sont deux collectivités autonomes."],
["da","da1","Le sous-préfet appartient à :",["l'administration déconcentrée","l'administration décentralisée","l'administration judiciaire","le Parlement"],0,"Représentant de l'État."],
["da","da1","Le maire est :",["élu par le conseil municipal","nommé par décret","élu au suffrage indirect par le Sénat","désigné par le préfet"],0,"Il est élu par le conseil municipal."],
["da","da1","La région est dirigée par :",["un conseil régional élu","un préfet de région seul","un gouverneur de district","un maire"],0,"Le conseil régional, organe délibérant élu."],
["da","da2","Le sujet de droit administratif du cycle supérieur de juin 2025 était :",["Le régime juridique des actes administratifs","La décentralisation","Le service public","La police administrative"],0,"Sujet de la deuxième étape d'admissibilité."],
["da","da2","Un acte réglementaire entre en vigueur par :",["sa publication","sa notification individuelle","sa signature seule","le vote du Parlement"],0,"L'acte individuel, lui, est notifié."],
["da","da2","Le détournement de pouvoir est un vice de :",["légalité interne (but)","forme","compétence","procédure"],0,"L'acte poursuit un but étranger à l'intérêt général."],
["da","da2","Le privilège du préalable signifie que l'acte :",["est présumé légal et exécutoire","doit être validé par le juge","ne s'applique qu'après recours","est rétroactif"],0,"Le recours n'est en principe pas suspensif."],
["da","da2","Le retrait d'un acte le fait disparaître :",["rétroactivement","pour l'avenir seulement","après 10 ans","jamais"],0,"L'abrogation vaut pour l'avenir."],
["da","da2","L'incompétence de l'auteur d'un acte est un vice de :",["légalité externe","légalité interne","opportunité","fond"],0,"Légalité externe : compétence, forme, procédure."],
["da","da2","Un acte administratif peut-il en principe être rétroactif ?",["Non, principe de non-rétroactivité","Oui, toujours","Oui, s'il est réglementaire","Seulement le dimanche"],0,"Principe général du droit."],
["da","da2","L'arrêt Blanco (1873) a été rendu par :",["le Tribunal des conflits","le Conseil d'État","la Cour de cassation","le Conseil constitutionnel"],0,"Il fonde l'autonomie de la responsabilité administrative."],
["da","da2","Le recours pour excès de pouvoir tend à :",["l'annulation d'un acte illégal","l'indemnisation","la sanction pénale de l'agent","la révision de la loi"],0,"Recours objectif."],
["da","da2","Un arrêté est :",["un acte administratif unilatéral","un contrat","un jugement","une loi"],0,"Décision d'une autorité administrative."],
["da","da3","Les lois de Rolland sont :",["continuité, mutabilité, égalité","gratuité, neutralité, rentabilité","légalité, opportunité, efficacité","laïcité, gratuité, obligation"],0,"Principes du service public."],
["da","da3","La police administrative est :",["préventive","répressive","judiciaire","militaire"],0,"Elle prévient les troubles à l'ordre public."],
["da","da3","Une mesure de police doit être :",["nécessaire et proportionnée","la plus sévère possible","générale et absolue","prise par un juge"],0,"Contrôle de proportionnalité."],
["da","da3","La faute personnelle de l'agent engage :",["l'agent lui-même","toujours l'État","le juge","le maire"],0,"Arrêt Pelletier, 1873."],
["da","da3","Le domaine public est :",["inaliénable et imprescriptible","librement vendable","saisissable","acquis par prescription"],0,"Protection de l'affectation."],
["da","da3","La concession est un mode de :",["gestion déléguée d'un service public","police","contrôle juridictionnel","décentralisation"],0,"Le concessionnaire se rémunère sur les usagers."],
["da","da3","La responsabilité sans faute peut reposer sur :",["le risque ou la rupture d'égalité devant les charges publiques","la faute lourde","la faute personnelle","le détournement de pouvoir"],0,"Régimes jurisprudentiels."],
["da","da3","La police judiciaire a pour but :",["de constater les infractions et rechercher leurs auteurs","de prévenir les troubles","d'organiser les élections","de gérer le domaine public"],0,"Elle est répressive."],
["fp","fp","Les phases de la dépense publique sont :",["engagement, liquidation, ordonnancement, paiement","paiement, engagement, liquidation, ordonnancement","liquidation, paiement, engagement, ordonnancement","ordonnancement, engagement, paiement, liquidation"],0,"Trois phases administratives, une comptable."],
["fp","fp","Qui paie la dépense publique ?",["Le comptable public","L'ordonnateur","Le Parlement","Le ministre"],0,"Séparation ordonnateur / comptable."],
["fp","fp","La loi de règlement :",["constate l'exécution du budget","autorise les dépenses futures","révise la Constitution","fixe les salaires"],0,"Elle arrête les montants définitifs."],
["fp","fp","Le principe de non-affectation interdit :",["d'affecter une recette à une dépense précise, sauf exception","de voter le budget","de prélever l'impôt","de publier les comptes"],0,"Corollaire de l'universalité."],
["fp","fp","Le budget-programme est généralisé dans l'UEMOA par :",["les directives de 2009","le traité de 1994","la Constitution de 2016","le pacte de 2015"],0,"Gestion axée sur les résultats."],
["fp","fp","Le juge des comptes en Côte d'Ivoire est :",["la Cour des comptes","le Conseil d'État","le Conseil constitutionnel","la Cour de cassation"],0,"Elle contrôle les comptables publics."],
["fp","fp","Le taux de pression fiscale rapporte :",["les recettes fiscales au PIB","la dette au PIB","les dépenses aux recettes","l'impôt direct à l'impôt indirect"],0,"Indicateur de mobilisation des recettes."],
["fp","fp","Lequel est un impôt indirect ?",["La TVA","L'impôt sur les bénéfices","L'impôt sur les salaires","L'impôt foncier"],0,"Supporté par le consommateur final."]
);

// ============ SUJETS D'ÉCRIT ============
// src : "officiel" = relevé sur un sujet ENA publié (année, cycle) ; "original" = sujet d'entraînement rédigé pour l'appli.
const EPREUVES = {
  sog: { label:"Sujet d'ordre général", duree:240, coef:4, cycles:"CMS · CS",
    grille:["Le sujet est défini mot par mot dans l'introduction.","La problématique contient une tension et une seule question.","Le plan est annoncé et suivi (deux ou trois parties équilibrées).","Chaque argument contient idée, explication, exemple précis, mini-conclusion.","Les exemples sont ivoiriens ou africains, datés et exacts.","Des transitions relient les parties.","La conclusion répond à la problématique et ouvre.","Orthographe et accords relus."] },
  pes: { label:"Problèmes économiques et sociaux", duree:180, coef:3, cycles:"CMS · CS",
    grille:["Les notions économiques sont définies précisément.","Un diagnostic est posé (situation, causes, acteurs).","Au moins un mécanisme cause → effet par partie.","Les politiques publiques ivoiriennes sont citées et évaluées.","Aucun chiffre incertain ; ordres de grandeur prudents.","Des recommandations réalistes concluent la copie.","Introduction et conclusion de 10 à 15 phrases."] },
  ct:  { label:"Résumé (contraction) de texte", duree:180, coef:3, cycles:"CMS",
    grille:["Le nombre de mots est dans la fourchette ± 10 % et indiqué à la fin.","L'ordre des idées du texte est respecté.","Pas de « l'auteur dit » : on écrit à sa place.","La thèse et tous les arguments sont présents.","Les exemples et répétitions sont supprimés.","Aucune phrase du texte n'est recopiée.","Les connecteurs logiques sont conservés."] },
  dc:  { label:"Droit constitutionnel", duree:180, coef:3, cycles:"CMS",
    grille:["Les termes juridiques sont définis.","Les articles ou principes constitutionnels pertinents sont mobilisés.","Plan I/A/B – II/A/B avec titres apparents.","Chapeaux et transitions présents.","Droit comparé utilisé à bon escient.","Aucune prise de position militante."] },
  ns:  { label:"Note de synthèse", duree:300, coef:5, cycles:"CS",
    grille:["Aucune connaissance extérieure ni opinion personnelle.","Tous les documents sont exploités et cités (Doc. n).","Plan apparent en deux parties et sous-parties, thématique.","Introduction : contexte, problématique, annonce du plan.","Longueur respectée (4 pages maximum).","Style neutre et précis."] },
  da:  { label:"Droit administratif", duree:180, coef:3, cycles:"CS",
    grille:["Les notions sont définies et distinguées (ex. retrait / abrogation).","Jurisprudence et textes ivoiriens mobilisés avec exactitude.","Plan juridique I/A/B – II/A/B.","Exemples concrets d'administration ivoirienne.","Conclusion qui répond au sujet."] }
};

const SUJETS = [
// ---------- OFFICIELS (relevés sur les sujets publiés) ----------
{ e:"sog", src:"officiel", ref:"Cycle supérieur · juin 2025 (entrée 2026)", t:"« Les élections sont un levier pertinent de la paix ». Commentez et discutez cette assertion.",
  plan:["Problématique : le vote, censé départager pacifiquement les ambitions, suffit-il à garantir la paix, alors que des élections ont été l'occasion de crises ?","I. Les élections, instrument de pacification de la compétition politique : A. Elles substituent le bulletin à la force et confèrent une légitimité au pouvoir. B. Elles permettent l'alternance et l'expression des minorités, ce qui réduit la tentation de la violence.","II. Un levier qui ne fonctionne qu'à certaines conditions : A. Sans règles consensuelles (liste électorale, organe électoral, juge indépendant), le scrutin peut devenir source de contestation. B. La paix exige aussi la cohésion sociale, la justice et le développement : l'élection en est un levier parmi d'autres.","Conclusion : levier nécessaire mais non suffisant ; ouverture sur la culture démocratique et le dialogue politique."] },
{ e:"pes", src:"officiel", ref:"Cycle supérieur · juin 2025 (entrée 2026)", t:"Les dispositifs actuels d'inclusion sociale en Côte d'Ivoire permettent-ils de lutter efficacement contre la pauvreté ?",
  plan:["Définitions : inclusion sociale, pauvreté monétaire et multidimensionnelle, dispositifs (CMU, filets sociaux, programmes sociaux du Gouvernement, insertion des jeunes).","I. Des dispositifs qui contribuent réellement au recul de la pauvreté : A. Protection contre les chocs (CMU instituée en 2014, transferts monétaires aux ménages vulnérables). B. Accès à l'emploi et au revenu (financement de projets de jeunes, stages, travaux à haute intensité de main-d'œuvre).","II. Une efficacité encore limitée : A. Couverture et ciblage imparfaits, poids de l'informel, disparités régionales. B. Financement, coordination et évaluation insuffisants.","Recommandations : registre social unifié, extension de la CMU à l'informel, évaluation d'impact, articulation avec le PND 2026-2030."] },
{ e:"da", src:"officiel", ref:"Cycle supérieur · juin 2025 (entrée 2026)", t:"Le régime juridique des actes administratifs.",
  plan:["I. L'élaboration et l'entrée en vigueur : A. Les conditions de légalité externe et interne. B. Publication, notification, non-rétroactivité.","II. Les effets et la disparition : A. Privilège du préalable et caractère exécutoire. B. Retrait, abrogation et contrôle du juge (recours pour excès de pouvoir)."] },
{ e:"ns", src:"officiel", ref:"Cycle supérieur · juin 2025 (entrée 2026)", t:"À partir d'un dossier de 13 pages (thème relevé : le financement de l'agriculture), rédigez une note de synthèse de 4 pages maximum, sans intercalaire.",
  plan:["Entraînez-vous avec le dossier fictif de l'appli ou avec 8 à 10 articles de presse ivoirienne sur le financement agricole, puis appliquez la méthode : tableau idées/documents, plan thématique en deux parties."] },
{ e:"sog", src:"officiel", ref:"Cycle supérieur · septembre 2024 (entrée 2025)", t:"Une assertion selon laquelle le sport permet de bâtir un monde inclusif et plus pacifique. Commentez et discutez. (Énoncé relevé partiellement sur un document numérisé.)",
  plan:["I. Le sport, vecteur d'inclusion et de paix : A. Il rassemble au-delà des origines et des conditions (CAN 2023, équipes nationales). B. Il insère les jeunes et diffuse des valeurs (règle, respect, effort).","II. Des limites réelles : A. Violences, nationalismes, discriminations, corruption. B. Le sport ne remplace pas les politiques de cohésion et de développement."] },
{ e:"ns", src:"officiel", ref:"Cycle supérieur · septembre 2024 (entrée 2025)", t:"À partir d'un dossier de 14 pages, rédigez une note de synthèse de 4 pages maximum, sans intercalaire.", plan:[] },
{ e:"sog", src:"officiel", ref:"Cycle moyen supérieur · juillet 2025 (entrée 2026)", t:"« L'action incontrôlée de l'homme contribue à la transformation de l'environnement. » Analysez cette assertion.",
  plan:["I. Les mécanismes de la transformation : A. Déforestation liée aux cultures de rente et à l'urbanisation. B. Pollutions, orpaillage clandestin, érosion côtière.","II. Les conséquences et les réponses : A. Effets sur le climat, la santé, l'agriculture. B. Réglementation, reboisement, engagements internationaux (Accord de Paris), éducation."] },
{ e:"pes", src:"officiel", ref:"Cycle moyen supérieur · juillet 2025 (entrée 2026)", t:"L'économie informelle est-elle un levier ou un frein à la croissance et à l'inclusion ?",
  plan:["I. Un levier : A. Amortisseur social, source de revenus et d'emplois. B. Vivier d'entrepreneuriat et de savoir-faire.","II. Un frein : A. Faible productivité, manque de recettes fiscales, précarité et absence de protection sociale. B. Obstacle au financement et à la croissance des entreprises.","Ouverture : formalisation progressive et incitative (régimes simplifiés, protection sociale des indépendants)."] },
{ e:"dc", src:"officiel", ref:"Cycle moyen supérieur · juillet 2025 (entrée 2026)", t:"Quels sont les rapports entre les pouvoirs législatif et exécutif ?",
  plan:["I. Des pouvoirs séparés et qui se contrôlent : A. Le Parlement vote la loi, consent l'impôt, contrôle le Gouvernement. B. L'exécutif dispose de l'initiative, du pouvoir réglementaire et de la promulgation.","II. Une collaboration déséquilibrée au profit de l'exécutif : A. Prépondérance du Président dans la Constitution de 2016. B. Instruments de collaboration et limites du contrôle parlementaire."] },
{ e:"ct", src:"officiel", ref:"Cycle moyen supérieur · juillet 2025 (entrée 2026)", t:"Résumez en 250 mots (± 10 %) un texte sur la fin de la présence française en Afrique. Texte non reproduit dans l'appli : utilisez le texte d'entraînement ci-dessous avec la même consigne.", plan:[] },
{ e:"sog", src:"officiel", ref:"Cycle moyen supérieur · septembre 2019 (entrée 2020)", t:"Un jeune Africain en quête d'un premier emploi, après avoir tenté plusieurs concours, déclare qu'il ne lui reste plus qu'à tenter l'aventure de l'émigration clandestine. Appréciez ces propos. (Énoncé reformulé à partir du sujet numérisé.)",
  plan:["I. Un désarroi compréhensible : A. Chômage des diplômés, concours très sélectifs. B. Attrait de l'ailleurs et pression sociale.","II. Une issue dangereuse et non fatale : A. Risques mortels, exploitation, illusions. B. Alternatives : entrepreneuriat accompagné, formation qualifiante, dispositifs publics d'insertion, migration régulière."] },
{ e:"dc", src:"officiel", ref:"Cycle moyen supérieur · septembre 2019 (entrée 2020)", t:"Le contrôle de constitutionnalité des lois avant leur promulgation.",
  plan:["I. Un contrôle a priori protecteur de la Constitution : A. Saisine et office du Conseil constitutionnel. B. Effets : une disposition déclarée inconstitutionnelle ne peut être promulguée.","II. Un contrôle aux limites certaines : A. Saisine restreinte aux autorités politiques. B. Complément nécessaire du contrôle a posteriori (exception d'inconstitutionnalité)."] },
{ e:"ct", src:"officiel", ref:"Cycle moyen supérieur · septembre 2019 (entrée 2020)", t:"Résumez en 200 mots (± 10 %) un texte sur le capital humain (investir dans l'éducation et la santé plutôt que seulement dans les infrastructures). Texte non reproduit.", plan:[] },
{ e:"pes", src:"officiel", ref:"Cycle moyen supérieur · septembre 2019 (entrée 2020)", t:"Le libre-échange prôné par la mondialisation est-il profitable à tous ? (Début de l'énoncé partiellement lisible.)",
  plan:["I. Des gains réels : avantages comparatifs (Ricardo), accès aux marchés, transferts de technologie.","II. Des gains inégalement répartis : spécialisation primaire, chocs sur les industries naissantes (List), nécessité de politiques d'accompagnement et d'intégration régionale (ZLECAf)."] },
{ e:"sog", src:"officiel", ref:"Cycle moyen · juillet 2026 (entrée 2027)", t:"Deux citations sur la rareté de l'honnêteté, l'une attribuée à Shakespeare, l'autre à Sembène Ousmane. Commentez, puis discutez ces assertions.",
  plan:["I. Un constat pessimiste qui a des fondements : corruption, recherche du gain rapide, impunité.","II. Un constat à nuancer : l'honnêteté reste une valeur vivante et institutionnalisée (contrôles, éducation civique, exemplarité), et elle conditionne la confiance et le développement."] },
{ e:"sog", src:"officiel", ref:"Cycle moyen supérieur · 2009", t:"« La mondialisation accentuera la pauvreté des pays du tiers monde. » Quelles réflexions vous inspire cette opinion ?",
  plan:["I. Une crainte fondée : dépendance aux matières premières, concurrence, fuite des capitaux.","II. Une fatalité contestable : pays émergents, intégration régionale, transformation locale, rôle des politiques publiques."] },
// ---------- ORIGINAUX ----------
{ e:"sog", src:"original", ref:"Entraînement", t:"La jeunesse est-elle une chance ou un défi pour le développement de la Côte d'Ivoire ?", plan:[] },
{ e:"sog", src:"original", ref:"Entraînement", t:"« Le numérique rapproche l'administration du citoyen. » Commentez et discutez.", plan:[] },
{ e:"sog", src:"original", ref:"Entraînement", t:"La cohésion sociale peut-elle se décréter ?", plan:[] },
{ e:"sog", src:"original", ref:"Entraînement", t:"« Le diplôme ne garantit plus l'emploi. » Analysez cette assertion.", plan:[] },
{ e:"pes", src:"original", ref:"Entraînement", t:"L'entrepreneuriat des jeunes peut-il réduire durablement le chômage en Côte d'Ivoire ?", plan:[] },
{ e:"pes", src:"original", ref:"Entraînement", t:"La transformation locale des matières premières agricoles est-elle la clé de l'émergence ?", plan:[] },
{ e:"pes", src:"original", ref:"Entraînement", t:"Inflation et pouvoir d'achat dans l'UEMOA : quels leviers pour les États ?", plan:[] },
{ e:"dc", src:"original", ref:"Entraînement", t:"Le bicamérisme dans la Constitution ivoirienne de 2016.", plan:[] },
{ e:"dc", src:"original", ref:"Entraînement", t:"Le Président de la République dans la Constitution de 2016.", plan:[] },
{ e:"da", src:"original", ref:"Entraînement", t:"La décentralisation en Côte d'Ivoire.", plan:[] },
{ e:"da", src:"original", ref:"Entraînement", t:"Le principe de continuité du service public.", plan:[] },
{ e:"da", src:"original", ref:"Entraînement", t:"La responsabilité de l'administration du fait de ses agents.", plan:[] },
{ e:"ct", src:"original", ref:"Entraînement", t:"Résumez le texte « Le travail des jeunes, une affaire de tous » en 150 mots (± 10 %).", plan:[], texte:true },
{ e:"ns", src:"original", ref:"Entraînement", t:"Dossier « La dématérialisation des services publics » : note de synthèse de 2 pages maximum.", plan:[], dossier:true }
];

const TEXTE_CONTRACTION = `Chaque année, des dizaines de milliers de jeunes quittent l'école ou l'université avec l'espoir légitime de trouver leur place dans l'économie. Pour beaucoup d'entre eux, cette entrée dans la vie active ressemble pourtant à un long parcours d'obstacles. Le premier emploi se fait attendre, les stages se succèdent sans déboucher sur un contrat, et le recours aux petits métiers informels devient, faute de mieux, la règle plutôt que l'exception. Il serait commode d'en conclure que la jeunesse manque de volonté. Ce serait une erreur de diagnostic, et une erreur coûteuse.

Le problème tient d'abord à un décalage. Les formations proposées ne correspondent pas toujours aux besoins des entreprises, qui réclament des compétences techniques et pratiques que l'enseignement général prépare mal. Le jeune diplômé maîtrise des savoirs, mais il lui manque souvent l'expérience, le réseau et la connaissance du monde professionnel qui font la différence lors d'un recrutement. L'entreprise, de son côté, hésite à investir dans un débutant qu'il faudra former.

Ce décalage n'est pas une fatalité. Là où l'école et l'entreprise se parlent, les résultats suivent. L'apprentissage, l'alternance, les stages encadrés et les chantiers-écoles permettent au jeune d'acquérir un savoir-faire tout en se constituant une première expérience. Ces dispositifs exigent cependant une organisation rigoureuse : un tuteur disponible dans l'entreprise, un suivi par l'établissement de formation, et une reconnaissance des compétences acquises.

L'auto-emploi constitue une deuxième voie, souvent présentée comme une solution miracle. Créer son activité peut en effet transformer un jeune sans emploi en employeur. Mais l'expérience montre qu'un financement accordé sans accompagnement aboutit fréquemment à l'échec. Le porteur de projet a besoin d'une formation à la gestion, d'un appui pour accéder au marché et d'un suivi pendant les premières années, qui sont les plus fragiles. Le crédit n'est qu'un outil ; c'est la capacité à le rembourser par une activité rentable qui fait la réussite.

Reste la question des territoires. L'essentiel des opportunités se concentre dans les grandes villes, ce qui pousse les jeunes des régions à l'exode, avec son cortège de déracinement et de précarité urbaine. Développer les filières locales, transformer sur place les productions agricoles et rapprocher les services d'emploi des populations permettrait de fixer une partie de cette jeunesse là où elle est née.

Aucun acteur ne peut relever seul ce défi. L'État définit le cadre et finance une partie des dispositifs, les collectivités connaissent les réalités du terrain, les entreprises offrent l'expérience et les emplois, les organisations de jeunesse mobilisent et orientent. C'est leur coopération, bien plus que la multiplication des programmes, qui fera de l'insertion des jeunes non plus une promesse renouvelée à chaque génération, mais une réalité vécue.`;

const DOSSIER_SYNTHESE = {
  consigne:"Vous êtes attaché(e) au cabinet du ministre chargé de la Modernisation de l'administration. À l'aide des seuls documents ci-dessous, rédigez une note de synthèse de deux pages au maximum sur les conditions de réussite de la dématérialisation des services publics. Documents fictifs, rédigés pour l'entraînement.",
  docs:[
    { t:"Doc. 1 — Extrait d'un rapport d'audit administratif", c:"L'audit de dix procédures en ligne révèle des résultats contrastés. Les délais moyens de délivrance des actes ont baissé de moitié lorsque la procédure est entièrement dématérialisée. En revanche, lorsque l'usager doit encore se déplacer pour déposer un original, le gain est presque nul. L'audit souligne aussi que plusieurs plateformes ne communiquent pas entre elles, obligeant l'usager à fournir plusieurs fois les mêmes pièces." },
    { t:"Doc. 2 — Tribune d'un responsable associatif", c:"Dans nos villages, beaucoup de citoyens n'ont ni ordinateur ni connexion stable. Le smartphone se répand, mais le coût des données reste élevé et les interfaces sont conçues pour des personnes à l'aise avec l'écrit. Dématérialiser sans maintenir un guichet humain, c'est exclure les plus vulnérables. Nous proposons des points d'accès accompagnés dans les mairies et les centres sociaux." },
    { t:"Doc. 3 — Note d'une direction informatique", c:"La sécurité des données personnelles est la condition de la confiance. Chaque nouveau service doit faire l'objet d'une analyse de risques, d'un hébergement maîtrisé et de sauvegardes régulières. La direction recommande un identifiant numérique unique pour l'usager, permettant le principe « dites-le-nous une fois » : une pièce fournie à une administration n'a plus à être redemandée par une autre." },
    { t:"Doc. 4 — Compte rendu d'un atelier avec des agents", c:"Les agents se disent favorables à la modernisation mais regrettent d'avoir été peu associés aux projets. Ils demandent des formations pratiques et redoutent une surcharge de travail pendant la période de transition, où papier et numérique coexistent. Les participants insistent sur la nécessité d'indicateurs simples pour mesurer la satisfaction des usagers." }
  ]
};

const ORAL = [
  ["Présentez-vous en trois minutes et dites pourquoi vous voulez intégrer l'ENA.","Parcours, réalisations, motivation de service public, projet précis. Pas de récitation du CV."],
  ["Votre expérience d'analyste financier dans une agence publique vous prépare-t-elle à la haute fonction publique ?","Rigueur, évaluation de projets, sens de l'intérêt général ; ce que l'ENA vous apportera en plus."],
  ["Qu'est-ce qu'un bon fonctionnaire ?","Légalité, neutralité, probité, loyauté, sens du service, efficacité, devoir de réserve."],
  ["Que feriez-vous face à un ordre manifestement illégal de votre supérieur ?","Obéissance hiérarchique et ses limites ; signalement écrit ; loyauté sans complicité."],
  ["Les élections sont-elles un facteur de paix en Afrique ?","Conditions d'un scrutin apaisé : règles consensuelles, arbitres crédibles, culture démocratique. Restez neutre."],
  ["Comment l'administration peut-elle mieux répondre au chômage des jeunes ?","Diagnostic, dispositifs existants, coordination, évaluation."],
  ["La décentralisation a-t-elle tenu ses promesses en Côte d'Ivoire ?","Principes, moyens transférés, capacités locales. Nuance et faits."],
  ["Que vous inspire la lutte contre la corruption ?","Prévention, contrôle, numérique, exemplarité ; pas d'accusation générale."],
  ["Usager ou client : quelle différence ?","Égalité, continuité, intérêt général contre rentabilité."],
  ["Le numérique peut-il moderniser l'administration ?","Gains, risques (exclusion, sécurité), conditions de réussite."],
  ["Quels enjeux l'UEMOA et la CEDEAO représentent-elles pour la Côte d'Ivoire ?","Marché, monnaie, sécurité, libre circulation ; posture neutre."],
  ["Comment concilier engagement associatif et devoir de réserve ?","Liberté d'opinion, réserve dans l'expression, prévention des conflits d'intérêts."],
  ["Une réforme pour l'administration : laquelle ?","Une réforme précise, son diagnostic, sa mise en œuvre, ses indicateurs."],
  ["Le sport peut-il bâtir un monde plus inclusif ?","Atouts (cohésion, insertion) et limites (violences, corruption)."],
  ["Quelles sont vos qualités et vos défauts ?","Qualités prouvées par des exemples ; un défaut réel et la façon dont vous le corrigez."]
];

// ============ ÉPREUVES ÉCRITES DES CONCOURS INFJ ET FONCTION PUBLIQUE ============
// Durées et coefficients : arrêtés INFJ du 9 janvier 2026 (voir concours.js).
const GRILLE_JURIDIQUE = ["Les termes du sujet sont définis et le champ de l'étude est délimité.","Une problématique juridique claire est posée.","Le plan en deux parties et deux sous-parties est annoncé et équilibré.","Chaque argument s'appuie sur un texte ou un principe juridique précis.","Les références au droit ivoirien (Constitution, lois, décrets) sont exactes.","Des transitions relient les parties.","La conclusion répond à la problématique.","Vocabulaire juridique, orthographe et accords maîtrisés."];
Object.assign(EPREUVES, {
  oj:   { label:"Organisation judiciaire", duree:180, coef:3, cycles:"INFJ", grille:GRILLE_JURIDIQUE },
  denf: { label:"Droits de l'enfant", duree:240, coef:4, cycles:"INFJ · PJEJ", grille:GRILLE_JURIDIQUE },
  sfp:  { label:"Statut et déontologie de la fonction publique", duree:180, coef:3, cycles:"INFJ · PJEJ", grille:GRILLE_JURIDIQUE },
  opaj: { label:"Organisation politique, administrative et judiciaire", duree:180, coef:3, cycles:"INFJ · Fonction publique", grille:GRILLE_JURIDIQUE },
  pen:  { label:"Organisation du système pénitentiaire", duree:180, coef:3, cycles:"INFJ · pénitentiaire", grille:GRILLE_JURIDIQUE },
  dciv: { label:"Droit civil ou droit commercial général", duree:180, coef:3, cycles:"INFJ · greffes", grille:GRILLE_JURIDIQUE }
});
SUJETS.push(
  { e:"oj", src:"original", ref:"Entraînement", t:"Le double degré de juridiction : une garantie pour le justiciable ?", plan:["I. Un principe protecteur du justiciable : A. le droit à un nouvel examen de l'affaire ; B. le contrôle exercé sur les premiers juges.","II. Un principe aménagé : A. les décisions rendues en premier et dernier ressort ; B. les contraintes de délais et de coût qui limitent son usage."] },
  { e:"oj", src:"original", ref:"Entraînement", t:"L'indépendance du pouvoir judiciaire en Côte d'Ivoire.", plan:["I. Une indépendance proclamée : A. les garanties constitutionnelles du pouvoir judiciaire ; B. le rôle du Conseil supérieur de la magistrature.","II. Une indépendance à consolider : A. les liens entre le parquet et l'exécutif ; B. les moyens matériels et humains de la justice."] },
  { e:"denf", src:"original", ref:"Entraînement", t:"L'intérêt supérieur de l'enfant.", plan:["I. Un principe directeur : A. sa consécration par les textes internationaux ; B. sa traduction en droit interne.","II. Un principe difficile à mettre en œuvre : A. une notion au contenu variable, appréciée au cas par cas ; B. la conciliation avec les droits des parents et l'intérêt de la société."] },
  { e:"denf", src:"original", ref:"Entraînement", t:"La justice des mineurs : punir ou éduquer ?", plan:["I. La primauté de l'éducatif : A. une responsabilité pénale atténuée ; B. des mesures éducatives et des juridictions spécialisées.","II. La place maintenue de la sanction : A. les peines encourues par le mineur ; B. la recherche d'un équilibre entre protection de la société et réinsertion."] },
  { e:"sfp", src:"original", ref:"Entraînement", t:"La neutralité du fonctionnaire.", plan:["I. Une obligation fondamentale : A. le fondement : égalité des usagers devant le service public ; B. le contenu : neutralité politique, religieuse et philosophique dans le service.","II. Une obligation conciliée avec les libertés : A. la liberté d'opinion du fonctionnaire ; B. le devoir de réserve et ses limites."] },
  { e:"sfp", src:"original", ref:"Entraînement", t:"Droits et obligations du fonctionnaire : un équilibre ?", plan:["I. Des droits qui protègent l'agent : A. droits pécuniaires et sociaux ; B. libertés et protection fonctionnelle.","II. Des obligations qui protègent le service : A. obligations de service et d'obéissance ; B. probité, discrétion et sanction disciplinaire."] },
  { e:"opaj", src:"original", ref:"Entraînement", t:"Déconcentration et décentralisation en Côte d'Ivoire.", plan:["I. Deux modes distincts d'organisation administrative : A. la déconcentration, délégation de l'État à ses représentants ; B. la décentralisation, transfert de compétences à des collectivités dotées de la personnalité morale.","II. Deux modes complémentaires : A. l'articulation entre représentants de l'État et élus locaux ; B. les enjeux : proximité, développement local, contrôle de légalité."] },
  { e:"opaj", src:"original", ref:"Entraînement", t:"Le Président de la République dans la Constitution de 2016.", plan:["I. La clé de voûte des institutions : A. mode d'élection et mandat ; B. pouvoirs propres et pouvoirs partagés.","II. Une prééminence encadrée : A. les rapports avec le Gouvernement et le Parlement ; B. les mécanismes de contrôle et de responsabilité."] },
  { e:"pen", src:"original", ref:"Entraînement", t:"La prison peut-elle réinsérer ?", plan:["I. La réinsertion, mission affirmée de l'administration pénitentiaire : A. les fonctions de la peine ; B. les outils : travail, formation, suivi social.","II. Une mission difficile à remplir : A. surpopulation et manque de moyens ; B. les pistes : aménagements de peine, partenariats, peines alternatives."] },
  { e:"pen", src:"original", ref:"Entraînement", t:"Les droits du détenu.", plan:["I. Des droits reconnus : A. le respect de la dignité et de l'intégrité ; B. le maintien des liens familiaux, l'accès aux soins et à la défense.","II. Des droits encadrés : A. les restrictions liées à la sécurité et à la discipline ; B. les mécanismes de contrôle et de recours."] },
  { e:"dciv", src:"original", ref:"Entraînement", t:"La force obligatoire du contrat.", plan:["I. Le principe : A. le contrat fait la loi des parties ; B. les sanctions de l'inexécution.","II. Les tempéraments : A. la révision ou l'anéantissement du contrat ; B. le rôle du juge et de la loi d'ordre public."] },
  { e:"dciv", src:"original", ref:"Entraînement", t:"Le commerçant dans l'espace OHADA.", plan:["I. La qualité de commerçant : A. l'accomplissement d'actes de commerce à titre de profession habituelle ; B. les incompatibilités et incapacités.","II. Le statut du commerçant : A. les obligations, dont l'immatriculation au RCCM et la tenue d'une comptabilité ; B. les droits et la protection du commerçant."] }
);

// ============ ÉPREUVES ÉCRITES AJOUTÉES (ENA cycle moyen, Fonction publique, INFJ) ============
const GRILLE_CULTURE = ["Les termes du sujet sont définis et situés dans le temps et l'espace.","Une problématique claire est posée.","Le plan est annoncé, équilibré et suivi.","Chaque argument s'appuie sur un exemple précis, daté et localisé (Afrique, Côte d'Ivoire, monde).","Les faits, dates et chiffres cités sont exacts ; en cas de doute, ordres de grandeur prudents.","Des transitions relient les parties.","La conclusion répond à la problématique et ouvre une perspective.","Orthographe, accords et ponctuation relus."];
const GRILLE_REDAC = ["Le type de document est le bon (lettre, note, compte rendu, rapport…).","Toutes les mentions obligatoires sont présentes (timbre, numéro, lieu et date, objet, références, destinataire, signature).","Le plan est clair : rappel des faits ou de l'objet, développement, conclusion ou décision.","Le style est neutre, précis, concis et courtois ; pas de « je » sauf dans la lettre signée par l'autorité.","Les formules d'appel et de politesse correspondent au destinataire et à la hiérarchie.","Aucune faute d'orthographe, de grammaire ou de ponctuation.","La présentation est soignée : paragraphes aérés, alignements, abréviations correctes."];
const GRILLE_MOP = ["Les notions de management sont définies avec précision.","La spécificité du secteur public (intérêt général, usager, règles budgétaires) est prise en compte.","L'analyse s'appuie sur un exemple concret d'administration ivoirienne ou d'une situation professionnelle.","Les propositions sont réalistes, hiérarchisées et assorties d'indicateurs de suivi.","Le plan est annoncé et suivi.","L'expression est claire et sans faute."];
const GRILLE_CIVIQUE = ["La question est comprise et les notions sont définies.","Les réponses s'appuient sur les règles et les institutions ivoiriennes exactes.","Des exemples concrets de la vie quotidienne illustrent les idées.","La réflexion morale est argumentée et nuancée.","Le plan est simple et visible (introduction, développement, conclusion).","Orthographe et accords relus."];
Object.assign(EPREUVES, {
  cmc:  { label:"Connaissance du monde contemporain", duree:180, coef:3, cycles:"ENA · cycle moyen", grille:GRILLE_CULTURE, note:"Durée d'entraînement : la durée officielle n'est pas publiée dans les sources consultées." },
  redac:{ label:"Rédaction administrative et mise au net", duree:60, coef:2, cycles:"Fonction publique", grille:GRILLE_REDAC },
  mop:  { label:"Management des organisations publiques", duree:60, coef:2, cycles:"Fonction publique · professionnels", grille:GRILLE_MOP },
  dpen: { label:"Droit pénal", duree:180, coef:3, cycles:"INFJ · magistrature (4 h), administrateur pénitentiaire (3 h)", grille:GRILLE_JURIDIQUE },
  ecm:  { label:"Éducation civique et morale", duree:120, coef:2, cycles:"INFJ · agents pénitentiaires", grille:GRILLE_CIVIQUE }
});
SUJETS.push(
  { e:"cmc", src:"original", ref:"Entraînement", t:"L'Afrique est-elle devenue un acteur majeur des relations internationales ?", plan:["I. Une affirmation réelle : A. le poids démographique et les ressources du continent ; B. une voix collective portée par l'Union africaine et les organisations régionales.","II. Une influence encore limitée : A. la dépendance économique et financière ; B. l'insécurité et la faible représentation dans les instances de décision mondiales, dont le Conseil de sécurité."] },
  { e:"cmc", src:"original", ref:"Entraînement", t:"Le numérique, chance ou menace pour les sociétés africaines ?", plan:["I. Une chance : A. l'inclusion financière par le paiement mobile ; B. l'accès au savoir, à l'information et aux services publics en ligne.","II. Des menaces à maîtriser : A. la fracture numérique entre villes et campagnes ; B. la désinformation, la cybercriminalité et la protection des données personnelles."] },
  { e:"redac", src:"original", ref:"Entraînement", t:"Le directeur régional vous charge de rédiger, pour sa signature, une lettre au maire de la commune l'invitant à une réunion de concertation sur l'organisation de la rentrée administrative, en précisant la date, le lieu, l'ordre du jour et la liste des participants attendus.", plan:["En-tête : timbre du service, numéro, lieu et date, destinataire (« Monsieur le Maire de la commune de … »), objet, références éventuelles.","Corps : formule d'appel ; objet de la réunion ; date, heure, lieu ; ordre du jour en points numérotés ; participants attendus.","Conclusion : demande de confirmation, formule de politesse adaptée à une autorité élue, signature et qualité du signataire."] },
  { e:"redac", src:"original", ref:"Entraînement", t:"Rédigez une note de service du chef de service informant l'ensemble des agents de la mise en place d'un registre de présence à l'entrée du bâtiment à compter du premier jour du mois prochain, en expliquant les raisons de la mesure et ses modalités.", plan:["En-tête : timbre, numéro, « Note de service », destinataires (« À l'ensemble du personnel »), objet.","Corps : motif de la mesure (ponctualité, sécurité) ; modalités (heure d'arrivée et de départ, signature, contrôle) ; date d'entrée en vigueur.","Fin : appel au respect de la mesure ; signature du chef de service ; ampliations éventuelles."] },
  { e:"mop", src:"original", ref:"Entraînement", t:"Nommé chef d'un service qui accumule les retards dans le traitement des dossiers des usagers, vous proposez un plan d'action pour améliorer la qualité du service.", plan:["I. Le diagnostic : A. mesurer les délais et identifier les étapes qui bloquent ; B. écouter les agents et les usagers.","II. Le plan d'action : A. réorganiser le circuit des dossiers et fixer des objectifs mesurables ; B. former, motiver, suivre des indicateurs et rendre compte."] },
  { e:"mop", src:"original", ref:"Entraînement", t:"La gestion axée sur les résultats peut-elle s'appliquer à l'administration publique ?", plan:["I. Une démarche adaptée : A. des objectifs et des indicateurs au service de l'intérêt général ; B. la logique du budget-programme et de la redevabilité.","II. Des limites à surmonter : A. des résultats parfois difficiles à mesurer dans le service public ; B. la nécessaire évolution des pratiques et de la culture administrative."] },
  { e:"dpen", src:"original", ref:"Entraînement", t:"Le principe de la légalité des délits et des peines.", plan:["I. Un principe fondamental : A. son contenu (pas d'infraction ni de peine sans texte) ; B. sa valeur constitutionnelle et internationale.","II. Un principe aux conséquences étendues : A. l'interprétation stricte de la loi pénale ; B. la non-rétroactivité de la loi pénale plus sévère et l'application immédiate de la loi plus douce."] },
  { e:"dpen", src:"original", ref:"Entraînement", t:"La complicité en droit pénal.", plan:["I. Les conditions de la complicité : A. un fait principal punissable ; B. un acte de complicité (aide, assistance, provocation, instructions) accompli en connaissance de cause.","II. La répression de la complicité : A. le principe de l'emprunt de criminalité ; B. ses limites et ses aménagements."] },
  { e:"ecm", src:"original", ref:"Entraînement", t:"Pourquoi le respect du bien public est-il un devoir de chaque citoyen ? Illustrez votre réponse par des exemples de la vie quotidienne.", plan:["Introduction : définir le bien public (routes, écoles, hôpitaux, éclairage, mobilier urbain).","I. Le bien public appartient à tous et sert à tous : il est financé par l'impôt.","II. Le détériorer pénalise la collectivité : exemples concrets et solutions (civisme, signalement, entretien).","Conclusion : le civisme, condition du développement."] },
  { e:"ecm", src:"original", ref:"Entraînement", t:"La tolérance est-elle indispensable à la cohésion sociale ?", plan:["I. La tolérance, fondement du vivre-ensemble : respect des différences religieuses, ethniques, d'opinion.","II. La tolérance a des limites : elle n'accepte ni la violence, ni la discrimination, ni l'atteinte aux lois.","Conclusion : tolérance, dialogue et respect de la loi, conditions de la paix."] }
);

// ============ PROGRAMME À NIVEAUX ============
// Chaque matière se parcourt dans l'ordre. Un niveau = une leçon (technique, cours, à retenir) + une évaluation.
// [identifiant, titre, objectifs (pour la production des contenus), leçon intégrée éventuelle]
const PROGRAMME = [
 { k:"fr", label:"Français : orthographe, grammaire, conjugaison, vocabulaire", court:"Français", phase:"Présélection", qcm:true, levels:[
  ["fr01","Stratégie de la présélection : le barème qui pénalise","Barème +1/0/-1 et +2/0/-2, gestion du temps, quand s'abstenir","p0"],
  ["fr02","Synonymes, antonymes, paronymes, intrus","Les quatre familles d'exercices d'aptitude verbale de l'ENA","p1"],
  ["fr03","Accords, pluriels et conjugaison : le panorama","Vue d'ensemble des pièges grammaticaux des QCM","p2"],
  ["fr04","Nature et fonction des mots","Classes grammaticales, fonctions sujet, COD, COI, attribut, complément circonstanciel"],
  ["fr05","L'accord du verbe avec son sujet","Sujets inversés, collectifs, « l'un et l'autre », « ni... ni », « c'est / ce sont », pourcentages"],
  ["fr06","L'accord de l'adjectif ; les adjectifs de couleur","Accord en genre et nombre, adjectifs composés, couleurs simples et composées, « demi », « nu », « feu »"],
  ["fr07","Le participe passé avec être et avec avoir","Règle du COD placé avant, « en », participe suivi d'un infinitif, « fait » + infinitif"],
  ["fr08","Le participe passé des verbes pronominaux","Essentiellement pronominaux, réfléchis et réciproques, « se sont succédé », « se sont plu »"],
  ["fr09","Le pluriel des noms simples et composés","-al, -ail, -ou, -eu, noms étrangers, noms composés (nom+nom, verbe+nom, mot invariable)"],
  ["fr10","Numéraux, tout, même, quelque, demi","Vingt et cent, mille, « tout » adverbe, « quelque » et « quel que », « même »"],
  ["fr11","Les homophones grammaticaux","a/à, ou/où, ces/ses/c'est/s'est, quand/quant/qu'en, leur/leurs, sans/s'en, quelquefois/quelques fois"],
  ["fr12","Conjugaison 1 : présent et passé simple des verbes difficiles","Verbes en -indre, -soudre, -cevoir, acquérir, mouvoir ; passé simple des verbes du 3e groupe"],
  ["fr13","Conjugaison 2 : futur, conditionnel, concordance des temps","Futur et conditionnel (courir, mourir, envoyer), « si » + imparfait, concordance au passé"],
  ["fr14","Conjugaison 3 : le subjonctif","Formes du subjonctif présent et imparfait, après « bien que », « avant que » ; indicatif après « après que »"],
  ["fr15","Orthographe d'usage : les mots pièges","Doubles consonnes, accents, mots fréquemment mal orthographiés, mots en -tion/-ssion"],
  ["fr16","Vocabulaire administratif et juridique","Termes de l'administration, des actes, des finances publiques, du droit"],
  ["fr17","Paronymes et impropriétés","Conjecture/conjoncture, éminent/imminent, prolongation/prolongement, etc."],
  ["fr18","Expressions, locutions et proverbes","Sens et emploi des locutions courantes et des proverbes"],
  ["fr19","Analogies et séries de mots","Raisonnement par analogie verbale, intrus, séries sémantiques"],
  ["fr20","Ponctuation, majuscules et abréviations","Virgule, majuscules des institutions, abréviations officielles"],
  ["fr21","Syntaxe : la phrase complexe et le discours rapporté","Propositions subordonnées, discours direct et indirect, transformations"],
  ["fr22","Figures de style et registres de langue","Métaphore, litote, euphémisme, hyperbole, antithèse ; registres soutenu, courant, familier"],
  ["fr23","Pléonasmes, barbarismes, anglicismes","Fautes de langue courantes et leurs corrections"],
  ["fr24","Révision générale de français","Test de niveau sur tout le programme"]
 ]},
 { k:"ang", label:"Anglais", court:"Anglais", phase:"Présélection", qcm:true, levels:[
  ["an01","Les temps et les structures piégées","Temps de base et structures fréquentes des QCM","p5"],
  ["an02","Vocabulaire administratif et faux amis","Vocabulaire de l'administration et faux amis","p6"],
  ["an03","Present simple et present continuous","Emplois, verbes d'état, marqueurs de temps"],
  ["an04","Past simple, present perfect, for et since","Emplois comparés, ago, already, yet, just"],
  ["an05","Past perfect et expression du futur","Past perfect, will, going to, present continuous à valeur de futur"],
  ["an06","Les modaux","Must, have to, should, may, might, can, could, needn't"],
  ["an07","Les conditionnelles et wish","Conditionnels 0, 1, 2, 3 ; I wish, if only"],
  ["an08","La voix passive","Formation à tous les temps, by, passif des verbes à deux compléments"],
  ["an09","Le discours rapporté","Say/tell, concordance des temps, questions rapportées"],
  ["an10","Articles, dénombrables et indénombrables","A/an/the/zéro, much/many, few/little, some/any"],
  ["an11","Comparatifs, superlatifs, so/such, too/enough","Formation et pièges"],
  ["an12","Pluriels et féminins irréguliers, nationalités","Pluriels irréguliers, noms de nationalité"],
  ["an13","Pronoms et propositions relatives","Who, whom, whose, which, that ; pronoms réfléchis"],
  ["an14","Prépositions et verbes à particule essentiels","In/on/at, prépositions de lieu et de temps, phrasal verbs courants"],
  ["an15","Gérondif ou infinitif","Verbes suivis de -ing, de to, ou des deux avec changement de sens"],
  ["an16","Question tags, ordre des mots, inversion","Tags, place des adverbes, inversion après never/rarely"],
  ["an17","Les verbes irréguliers","Base verbale, prétérit, participe passé des verbes irréguliers courants"],
  ["an18","Formation des mots","Préfixes, suffixes, noms, adjectifs et adverbes dérivés"],
  ["an19","Vocabulaire : gouvernement, économie, organisations internationales","Lexique institutionnel et économique"],
  ["an20","Compréhension écrite","Stratégies de lecture et questions de compréhension"],
  ["an21","Révision générale d'anglais","Test de niveau sur tout le programme"]
 ]},
 { k:"cg", label:"Culture générale : Côte d'Ivoire, Afrique, Europe, Amériques, Asie, monde", court:"Culture générale", phase:"Présélection", qcm:true, levels:[
  ["cg01","La Côte d'Ivoire : repères essentiels","Repères institutionnels, géographiques et historiques","p3"],
  ["cg02","Le monde et les organisations internationales","Grandes organisations et repères mondiaux","p4"],
  ["cg03","Côte d'Ivoire : histoire précoloniale et coloniale","Royaumes, peuplement, colonisation, figures historiques"],
  ["cg04","Côte d'Ivoire : de l'indépendance à nos jours","Présidents, constitutions, grandes étapes politiques"],
  ["cg05","Côte d'Ivoire : géographie et organisation du territoire","Relief, fleuves, climat, districts, régions"],
  ["cg06","Côte d'Ivoire : économie","Cacao, café, anacarde, pétrole, ports, PND 2026-2030"],
  ["cg07","Côte d'Ivoire : culture, arts et personnalités","Littérature, musique, sport, patrimoine UNESCO"],
  ["cg08","Afrique de l'Ouest : CEDEAO, UEMOA, AES","Pays membres, sièges, dates, institutions"],
  ["cg09","Afrique : indépendances, panafricanisme, Union africaine","Pères des indépendances, OUA, UA, Agenda 2063"],
  ["cg10","Afrique : pays, capitales et grands dirigeants","Afrique du Nord, centrale, de l'Est, australe"],
  ["cg11","Afrique : géographie physique","Fleuves, lacs, montagnes, déserts, records"],
  ["cg12","Europe : Union européenne et institutions","Traités, institutions, élargissements, euro"],
  ["cg13","Europe : pays, capitales et histoire","Géographie, monarchies et républiques, grandes dates"],
  ["cg14","Amérique du Nord : États-Unis et Canada","Institutions américaines, grandes dates, géographie"],
  ["cg15","Amérique latine et Caraïbes","Pays, capitales, indépendances, organisations régionales"],
  ["cg16","Asie et Moyen-Orient","Chine, Inde, Japon, Asie du Sud-Est, Moyen-Orient"],
  ["cg17","Océanie, pôles et océans","Pays, géographie, traités sur l'Antarctique"],
  ["cg18","L'ONU et le système des Nations unies","Organes, agences, sièges, secrétaires généraux"],
  ["cg19","Institutions financières et économiques","FMI, Banque mondiale, BAD, BCEAO, BOAD, OMC"],
  ["cg20","Histoire contemporaine : 1914-1945","Guerres mondiales, entre-deux-guerres, traités"],
  ["cg21","Guerre froide, décolonisation, mondialisation","Blocs, décolonisation, fin de l'URSS"],
  ["cg22","Climat, environnement et développement durable","COP, accords, ODD, biodiversité"],
  ["cg23","Sciences, techniques et grandes découvertes","Inventeurs, découvertes, espace, santé"],
  ["cg24","Littérature africaine et mondiale","Auteurs, œuvres, prix littéraires"],
  ["cg25","Arts, musique et cinéma","Mouvements artistiques, FESPACO, grandes œuvres"],
  ["cg26","Sport","CAN, Coupe du monde, Jeux olympiques, grandes figures"],
  ["cg27","Prix et distinctions","Prix Nobel, prix africains"],
  ["cg28","Sigles et acronymes","Sigles nationaux et internationaux"],
  ["cg29","Actualité nationale et internationale","Faits vérifiés des derniers mois"],
  ["cg30","Révision générale de culture générale","Test de niveau sur tout le programme"]
 ]},
 { k:"log", label:"Logique et aptitude numérique", court:"Logique", phase:"Présélection", qcm:true, levels:[
  ["lo01","Suites, proportions et pourcentages","Bases du calcul de présélection","p7"],
  ["lo02","Le test d'organisation","Problèmes à contraintes","p8"],
  ["lo03","Fractions et calcul mental","Opérations sur fractions, priorités, astuces de calcul mental"],
  ["lo04","Pourcentages avancés","Hausses et baisses successives, taux réciproque, TVA, remises"],
  ["lo05","Proportionnalité, règle de trois, échelles","Grandeurs proportionnelles et inversement proportionnelles"],
  ["lo06","Vitesse, distance, temps et débits","Mouvements, croisements, robinets"],
  ["lo07","Intérêts simples et composés","Calculs financiers de base"],
  ["lo08","Moyennes et statistiques simples","Moyenne pondérée, médiane, étendue"],
  ["lo09","Âges, partages et mélanges","Problèmes classiques"],
  ["lo10","Suites numériques avancées","Suites croisées, carrés, différences de second ordre"],
  ["lo11","Suites de lettres et alphanumériques","Rangs alphabétiques, décalages"],
  ["lo12","Logique propositionnelle et syllogismes","Implication, négation, syllogismes"],
  ["lo13","Dénombrement et probabilités simples","Arrangements, combinaisons simples, probabilités"],
  ["lo14","Calendriers, horloges et dates","Jours de la semaine, angles des aiguilles, fuseaux"],
  ["lo15","Géométrie : périmètres, aires, volumes","Formules usuelles"],
  ["lo16","Lecture de tableaux et de graphiques","Interpréter des données chiffrées"],
  ["lo17","Problèmes à contraintes avancés","Tableaux logiques, rangements, emplois du temps"],
  ["lo18","Révision générale de logique","Test de niveau sur tout le programme"]
 ]},
 { k:"pes", label:"Problèmes économiques et sociaux", court:"PES", phase:"Admissibilité", ecrit:"pes", levels:[
  ["pe01","La méthode du devoir de PES","Méthode de la dissertation économique","e1"],
  ["pe02","Croissance, emploi, inflation et UEMOA","Notions économiques de base","e2"],
  ["pe03","Le pacte de convergence de l'UEMOA","Critères et enjeux","L20261012"],
  ["pe04","Comptabilité nationale : PIB et agrégats","PIB, valeur ajoutée, croissance réelle et nominale"],
  ["pe05","Politique budgétaire et dette publique","Déficit, dette, soutenabilité"],
  ["pe06","Monnaie, BCEAO et politique monétaire","Franc CFA, réformes, taux directeurs"],
  ["pe07","Commerce international et ZLECAf","Balance des paiements, intégration commerciale"],
  ["pe08","Emploi, chômage, jeunesse et informel","Concepts, politiques d'emploi, économie informelle"],
  ["pe09","Pauvreté, inégalités et inclusion sociale","Mesures, filets sociaux, politiques publiques"],
  ["pe10","Agriculture et sécurité alimentaire","Filières, transformation locale, autosuffisance"],
  ["pe11","Industrialisation, énergie et infrastructures","Transformation structurelle"],
  ["pe12","Éducation, formation et capital humain","Politiques éducatives, formation professionnelle"],
  ["pe13","Santé et protection sociale","CMU, financement de la santé"],
  ["pe14","Urbanisation, logement et transports","Villes, mobilité, logement social"],
  ["pe15","Environnement, climat et transition","Économie verte, adaptation"],
  ["pe16","Développement : PND 2026-2030 et ODD","Planification et financement du développement"],
  ["pe17","Numérique et innovation","Économie numérique, inclusion financière"],
  ["pe18","Révision : sujet blanc de PES","Épreuve complète en conditions"]
 ]},
 { k:"dc", label:"Droit constitutionnel", court:"Droit constitutionnel", phase:"Admissibilité CMS", ecrit:"dc", levels:[
  ["dc01","L'État, la Constitution, les régimes politiques","Notions fondamentales","d1"],
  ["dc02","Les institutions de la Constitution de 2016","Panorama institutionnel","d2"],
  ["dc03","La Constitution de 2016, article par article","Articles clés","L20261011"],
  ["dc04","Histoire constitutionnelle de la Côte d'Ivoire","1960, 2000, 2016, révision de 2020"],
  ["dc05","Le Président de la République et le Vice-Président","Élection, pouvoirs, intérim"],
  ["dc06","Le Gouvernement et les rapports entre pouvoirs","Responsabilité, moyens d'action réciproques"],
  ["dc07","Le Parlement et la procédure législative","Assemblée nationale, Sénat, navette, lois organiques"],
  ["dc08","Le Conseil constitutionnel et le contrôle de constitutionnalité","Saisine, contrôle a priori, exception"],
  ["dc09","Le pouvoir judiciaire","Organisation juridictionnelle, Conseil supérieur de la magistrature"],
  ["dc10","Droits, libertés et devoirs","Titre I de la Constitution"],
  ["dc11","Élections, partis politiques et CEI","Droit électoral"],
  ["dc12","Les autres institutions constitutionnelles","CESEC, Médiateur, Chambre des rois et chefs traditionnels"],
  ["dc13","Révision de la Constitution et traités","Procédure de révision, engagements internationaux"],
  ["dc14","Les grands régimes étrangers","France, États-Unis, Royaume-Uni"],
  ["dc15","Révision : sujet blanc de droit constitutionnel","Épreuve complète en conditions"]
 ]},
 { k:"da", label:"Droit administratif et finances publiques", court:"Droit administratif", phase:"Admissibilité CS", ecrit:"da", levels:[
  ["da01","L'organisation administrative de la Côte d'Ivoire","Panorama","a1"],
  ["da02","Le régime juridique des actes administratifs","Actes unilatéraux","a2"],
  ["da03","Service public, police et responsabilité","Notions clés","a3"],
  ["da04","Budget et dépense publique","Finances publiques de base","f1"],
  ["da05","Les sources du droit administratif et la légalité","Hiérarchie des normes, principe de légalité"],
  ["da06","Centralisation, déconcentration, décentralisation","Notions et applications ivoiriennes"],
  ["da07","Les collectivités territoriales","Régions, communes, districts autonomes"],
  ["da08","Contrats administratifs et marchés publics","Critères, procédures, code des marchés"],
  ["da09","La fonction publique","Statut général, droits et obligations"],
  ["da10","Domaine public et expropriation","Régime des biens publics"],
  ["da11","Le contentieux administratif","Recours pour excès de pouvoir, plein contentieux"],
  ["da12","Lois de finances et budget-programme","LOLF, directives UEMOA"],
  ["da13","Recettes, dépenses et comptabilité publique","Ordonnateur, comptable, phases de la dépense"],
  ["da14","Le contrôle des finances publiques","Cour des comptes, contrôle parlementaire"],
  ["da15","Révision : sujet blanc de droit administratif","Épreuve complète en conditions"]
 ]},
 { k:"ct", label:"Résumé de texte", court:"Résumé", phase:"Admissibilité CMS", ecrit:"ct", levels:[
  ["ct01","La technique ENA du résumé","Méthode complète","c1"],
  ["ct02","Lire et dégager la structure d'un texte","Thèse, arguments, connecteurs, plan du texte"],
  ["ct03","Reformuler sans paraphraser","Condenser, généraliser, supprimer les exemples"],
  ["ct04","Compter les mots et tenir la fourchette","Règles de décompte et ajustement"],
  ["ct05","Résumer un texte économique","Entraînement guidé"],
  ["ct06","Résumer un texte de société","Entraînement guidé"],
  ["ct07","Résumé chronométré","Épreuve en conditions"],
  ["ct08","Révision : résumé blanc","Épreuve complète en conditions"]
 ]},
 { k:"sog", label:"Sujet d'ordre général", court:"SOG", phase:"Admissibilité", ecrit:"sog", levels:[
  ["so01","Analyser le sujet et trouver la problématique","Méthode d'analyse","s1"],
  ["so02","Construire le plan et rédiger","Méthode du plan","s2"],
  ["so03","L'introduction en quatre temps","Accroche, définition, problématique, annonce"],
  ["so04","Argumenter : idée, explication, exemple","Paragraphe argumentatif"],
  ["so05","Transitions et conclusion","Lier les parties, conclure et ouvrir"],
  ["so06","Thèmes : paix, cohésion sociale, sécurité","Idées et exemples vérifiés"],
  ["so07","Thèmes : démocratie, élections, citoyenneté","Idées et exemples vérifiés"],
  ["so08","Thèmes : jeunesse, emploi, éducation","Idées et exemples vérifiés"],
  ["so09","Thèmes : environnement et développement durable","Idées et exemples vérifiés"],
  ["so10","Thèmes : éthique, gouvernance, lutte contre la corruption","Idées et exemples vérifiés"],
  ["so11","Thèmes : mondialisation, numérique, culture","Idées et exemples vérifiés"],
  ["so12","Révision : SOG blanc","Épreuve complète en conditions"]
 ]},
 { k:"ns", label:"Note de synthèse (cycle supérieur)", court:"Synthèse", phase:"Admissibilité CS", ecrit:"ns", levels:[
  ["ns01","La méthode des 5 heures","Méthode complète","n1"],
  ["ns02","Lire et classer un dossier","Tableau de dépouillement"],
  ["ns03","Bâtir le plan de la note","Plan thématique, titres"],
  ["ns04","Rédiger une note objective","Neutralité, citations des documents"],
  ["ns05","Note chronométrée","Épreuve en conditions"],
  ["ns06","Révision : note de synthèse blanche","Épreuve complète en conditions"]
 ]},
 { k:"oral", label:"Oral d'admission", court:"Oral", phase:"Admission", levels:[
  ["or01","Se présenter et convaincre le jury","Présentation","o1"],
  ["or02","Les questions de motivation","Pourquoi l'ENA, projet professionnel"],
  ["or03","Culture et actualité devant le jury","Réponses structurées sur l'actualité"],
  ["or04","L'administration ivoirienne en questions","Connaître l'État que l'on veut servir"],
  ["or05","Posture, voix et gestion du stress","Communication non verbale"],
  ["or06","Mises en situation administratives","Cas pratiques de l'oral"],
  ["or07","Simulation complète de l'oral","Oral blanc"]
 ]},
 { k:"oj", label:"Organisation judiciaire de la Côte d'Ivoire", court:"Organisation judiciaire", phase:"INFJ", ecrit:"oj", levels:[
  ["oj01","Méthode de l'épreuve d'organisation judiciaire","Dissertation juridique et sujet de cours : analyser, problématiser, construire un plan en deux parties"],
  ["oj02","Les sources et les principes de l'organisation judiciaire","Constitution, lois d'organisation judiciaire ; indépendance, gratuité, double degré de juridiction, collégialité"],
  ["oj03","Le pouvoir judiciaire dans la Constitution","Titre de la Constitution consacré au pouvoir judiciaire, Conseil supérieur de la magistrature"],
  ["oj04","Les juridictions du premier degré","Tribunaux de première instance et sections de tribunal, compétences"],
  ["oj05","Les cours d'appel","Organisation, chambres, compétences"],
  ["oj06","Les juridictions suprêmes","Cour de cassation, Conseil d'État, Cour des comptes : rôle et saisine"],
  ["oj07","Les juridictions spécialisées","Tribunaux de commerce, juridictions pour mineurs, juridictions militaires, autres"],
  ["oj08","Le ministère public et les magistrats","Parquet, siège, statut de la magistrature"],
  ["oj09","Les auxiliaires de justice","Greffiers, avocats, huissiers, notaires, experts"],
  ["oj10","La Haute Cour de justice et la justice constitutionnelle","Responsabilité pénale des gouvernants, Conseil constitutionnel"],
  ["oj11","L'accès à la justice","Aide juridictionnelle, médiation, justice de proximité"],
  ["oj12","Révision : organisation judiciaire","Test de niveau et sujet blanc"]
 ]},
 { k:"denf", label:"Droits de l'enfant", court:"Droits de l'enfant", phase:"INFJ · protection de l'enfance", ecrit:"denf", levels:[
  ["de01","Méthode de l'épreuve de droits de l'enfant","Dissertation et cas pratique : qualifier, citer la règle, raisonner"],
  ["de02","La notion d'enfant et l'intérêt supérieur de l'enfant","Définitions, principe directeur"],
  ["de03","La Convention relative aux droits de l'enfant","Adoption, principes, droits garantis, Comité des droits de l'enfant"],
  ["de04","La Charte africaine des droits et du bien-être de l'enfant","Spécificités, comité africain d'experts"],
  ["de05","Les droits civils de l'enfant","Nom, nationalité, état civil, filiation"],
  ["de06","L'enfant dans la famille","Autorité parentale, garde, adoption, placement"],
  ["de07","La protection de l'enfant contre les violences","Maltraitance, exploitation, mariage précoce"],
  ["de08","Le travail des enfants et la traite","Normes internationales et législation ivoirienne"],
  ["de09","L'enfant en conflit avec la loi","Responsabilité pénale, mesures éducatives, juridictions pour mineurs"],
  ["de10","L'enfant en danger et la protection judiciaire","Mesures d'assistance éducative, rôle des services de la PJEJ"],
  ["de11","Le droit à l'éducation et à la santé","Obligations de l'État"],
  ["de12","Les institutions de protection de l'enfance","Acteurs nationaux et internationaux"],
  ["de13","Révision : droits de l'enfant","Test de niveau et sujet blanc"]
 ]},
 { k:"sfp", label:"Statut et déontologie de la fonction publique", court:"Statut de la fonction publique", phase:"INFJ", ecrit:"sfp", levels:[
  ["sf01","Méthode de l'épreuve de statut de la fonction publique","Dissertation et sujet de cours appliqués au droit de la fonction publique"],
  ["sf02","La notion de fonction publique et ses sources","Constitution, statut général, statuts particuliers"],
  ["sf03","L'accès à la fonction publique","Conditions, concours, stage, titularisation"],
  ["sf04","La carrière du fonctionnaire","Catégories, grades, avancement, positions"],
  ["sf05","Les droits du fonctionnaire","Rémunération, congés, liberté d'opinion, droit syndical, protection"],
  ["sf06","Les obligations du fonctionnaire","Service, obéissance, discrétion, neutralité, probité"],
  ["sf07","La déontologie et l'éthique","Conflits d'intérêts, intégrité, lutte contre la corruption"],
  ["sf08","Le régime disciplinaire","Fautes, sanctions, procédure, garanties"],
  ["sf09","La cessation des fonctions","Démission, retraite, licenciement, révocation"],
  ["sf10","Révision : statut et déontologie","Test de niveau et sujet blanc"]
 ]},
 { k:"opaj", label:"Organisation politique, administrative et judiciaire", court:"OPAJ", phase:"INFJ · Fonction publique", ecrit:"opaj", levels:[
  ["op01","Méthode de l'épreuve d'OPAJ","Sujet de cours : définir, organiser, illustrer par le droit positif ivoirien"],
  ["op02","L'organisation politique : l'État et la Constitution","Forme de l'État, souveraineté, régime"],
  ["op03","Le pouvoir exécutif","Président, Vice-Président, Gouvernement"],
  ["op04","Le pouvoir législatif","Parlement, procédure législative"],
  ["op05","Les institutions consultatives et de contrôle","Conseil constitutionnel, CESEC, Médiateur, autres"],
  ["op06","L'administration centrale","Ministères, directions, établissements publics"],
  ["op07","L'administration territoriale","Déconcentration : districts, régions, départements, sous-préfectures"],
  ["op08","La décentralisation","Collectivités territoriales, tutelle"],
  ["op09","L'organisation judiciaire","Juridictions de l'ordre judiciaire et administratif"],
  ["op10","Révision : OPAJ","Test de niveau et sujet blanc"]
 ]},
 { k:"pen", label:"Organisation du système pénitentiaire", court:"Système pénitentiaire", phase:"INFJ · pénitentiaire", ecrit:"pen", levels:[
  ["pn01","Méthode de l'épreuve sur le système pénitentiaire","Dissertation et sujet de cours appliqués au droit pénitentiaire"],
  ["pn02","Les finalités de la peine et de l'administration pénitentiaire","Garde, réinsertion, sécurité"],
  ["pn03","L'organisation de l'administration pénitentiaire","Direction, services, personnels"],
  ["pn04","Les établissements pénitentiaires","Catégories, régimes"],
  ["pn05","La situation juridique des détenus","Prévenus, condamnés, droits et obligations"],
  ["pn06","Les normes internationales","Règles Nelson Mandela, règles de Bangkok, autres standards"],
  ["pn07","La discipline et la sécurité","Régime disciplinaire, contrôle, prévention des évasions"],
  ["pn08","La réinsertion sociale","Travail, formation, aménagements de peine"],
  ["pn09","Le contrôle des établissements","Contrôles juridictionnels et administratifs"],
  ["pn10","Révision : système pénitentiaire","Test de niveau et sujet blanc"]
 ]},
 { k:"dciv", label:"Droit civil et droit commercial général", court:"Droit civil et commercial", phase:"INFJ · cycle supérieur", ecrit:"dciv", levels:[
  ["dv01","Méthode du droit civil et commercial","Cas pratique et dissertation : faits, qualification, règle, solution"],
  ["dv02","Les personnes","Personnalité juridique, capacité, état civil"],
  ["dv03","La famille","Mariage, filiation, régimes matrimoniaux"],
  ["dv04","Les biens","Classification, propriété, possession"],
  ["dv05","Les obligations : le contrat","Formation, validité, effets"],
  ["dv06","La responsabilité civile","Faute, dommage, lien de causalité"],
  ["dv07","Le droit OHADA","Organisation, actes uniformes, CCJA"],
  ["dv08","Le commerçant et les actes de commerce","Définitions, obligations, RCCM"],
  ["dv09","Le fonds de commerce et le bail commercial","Éléments, opérations"],
  ["dv10","Les intermédiaires de commerce et la vente commerciale","Régimes"],
  ["dv11","Révision : droit civil et commercial","Test de niveau et sujet blanc"]
 ]},
 { k:"info", label:"Informatique et bureautique", court:"Informatique", phase:"INFJ · greffes", levels:[
  ["in01","Méthode de l'épreuve d'informatique et de bureautique","Ce qui est attendu, gestion du temps, vocabulaire"],
  ["in02","L'ordinateur et ses composants","Matériel, périphériques, unités de mesure"],
  ["in03","Systèmes d'exploitation et gestion des fichiers","Dossiers, extensions, sauvegarde"],
  ["in04","Le traitement de texte","Mise en forme, styles, tableaux, publipostage"],
  ["in05","Le tableur","Formules, fonctions usuelles, graphiques"],
  ["in06","Internet et messagerie","Navigation, recherche, courriel"],
  ["in07","Sécurité informatique","Mots de passe, virus, hameçonnage, sauvegardes"],
  ["in08","Présentation et outils collaboratifs","Diaporama, partage de documents"],
  ["in09","L'informatique dans l'administration et la justice","Dématérialisation, protection des données"],
  ["in10","Révision : informatique et bureautique","Test de niveau"]
 ]},
 { k:"cmc", label:"Connaissance du monde contemporain", court:"Monde contemporain", phase:"ENA · cycle moyen", ecrit:"cmc", levels:[
  ["cm01","Méthode de l'épreuve de connaissance du monde contemporain","Ce qu'attend le jury, sujets types, plan, exemples datés et localisés"],
  ["cm02","L'ordre mondial depuis 1945","Guerre froide, décolonisation, fin de la bipolarité, monde multipolaire"],
  ["cm03","L'Organisation des Nations unies et le multilatéralisme","Organes de l'ONU, Conseil de sécurité, maintien de la paix, réforme"],
  ["cm04","L'Afrique dans le monde : Union africaine et intégration régionale","UA, Agenda 2063, CEDEAO, UEMOA, ZLECAf"],
  ["cm05","Les grandes puissances et les puissances émergentes","États-Unis, Chine, Union européenne, Russie, BRICS"],
  ["cm06","La mondialisation économique","Commerce international, OMC, firmes transnationales, dette, aide au développement"],
  ["cm07","Climat, environnement et développement durable","Accords sur le climat, ODD, déforestation, transition énergétique"],
  ["cm08","Population, urbanisation et migrations","Croissance démographique africaine, villes, migrations internationales"],
  ["cm09","Sécurité et conflits contemporains","Terrorisme au Sahel, cybersécurité, prolifération, conflits régionaux"],
  ["cm10","Le numérique et les mutations de la société","Révolution numérique, réseaux sociaux, intelligence artificielle, fracture numérique"],
  ["cm11","La Côte d'Ivoire dans le monde contemporain","Diplomatie, économie, intégration régionale, défis sociaux"],
  ["cm12","Révision : monde contemporain","Test de niveau"]
 ]},
 { k:"redac", label:"Rédaction administrative et mise au net", court:"Rédaction administrative", phase:"Fonction publique", ecrit:"redac", levels:[
  ["rd01","Méthode : le style administratif et l'épreuve de mise au net","Qualités du style administratif, épreuve de rédaction, épreuve de mise au net"],
  ["rd02","La lettre administrative","Mentions obligatoires, présentation, formules d'appel et de politesse"],
  ["rd03","La note de service et la note d'information","Destinataires, objet, structure, signature"],
  ["rd04","Le compte rendu et le procès-verbal","Différences, plan, temps et style"],
  ["rd05","Le rapport administratif","Introduction, constat, analyse, propositions"],
  ["rd06","Décision, arrêté et circulaire","Visas, considérants, dispositif, articles"],
  ["rd07","Le bordereau d'envoi et le soit-transmis","Usage, présentation"],
  ["rd08","La mise au net : corriger et présenter un brouillon","Orthographe, ponctuation, abréviations, présentation, signes de correction"],
  ["rd09","Le protocole et les formules de politesse","Titres, hiérarchie, appellations, formules selon le destinataire"],
  ["rd10","Révision : rédaction administrative","Test de niveau"]
 ]},
 { k:"mop", label:"Management des organisations publiques", court:"Management public", phase:"Fonction publique · professionnels", ecrit:"mop", levels:[
  ["mp01","Méthode de l'épreuve de management des organisations publiques","Ce qui est attendu, sujets de réflexion et cas pratiques, gestion du temps"],
  ["mp02","Organisation, administration et management","Définitions, spécificités du secteur public, usager et intérêt général"],
  ["mp03","Les fonctions du management","Planifier, organiser, diriger, contrôler"],
  ["mp04","La gestion axée sur les résultats et le budget-programme","Objectifs, indicateurs, performance, redevabilité"],
  ["mp05","La gestion des ressources humaines publiques","Recrutement, évaluation, formation, motivation"],
  ["mp06","Leadership, motivation et conduite d'équipe","Styles de direction, délégation, gestion des conflits"],
  ["mp07","Communication et prise de décision","Communication interne et externe, réunion, décision"],
  ["mp08","Qualité du service public et relation avec l'usager","Accueil, délais, simplification, numérique"],
  ["mp09","Éthique, conduite du changement et modernisation","Réformes, résistance au changement, bonne gouvernance"],
  ["mp10","Révision : management public","Test de niveau"]
 ]},
 { k:"dpen", label:"Droit pénal et procédure pénale", court:"Droit pénal", phase:"INFJ · magistrature, pénitentiaire", ecrit:"dpen", levels:[
  ["dp01","Méthode de l'épreuve de droit pénal","Dissertation et cas pratique, qualification des faits"],
  ["dp02","Les principes du droit pénal","Légalité des délits et des peines, non-rétroactivité, interprétation stricte"],
  ["dp03","L'infraction et ses éléments","Élément légal, matériel, moral ; classification des infractions"],
  ["dp04","La tentative et la complicité","Commencement d'exécution, désistement volontaire, actes de complicité"],
  ["dp05","La responsabilité pénale","Imputabilité, causes d'irresponsabilité, faits justificatifs, mineurs"],
  ["dp06","Les peines et leur exécution","Peines principales et complémentaires, sursis, récidive"],
  ["dp07","Les infractions contre les personnes","Atteintes à la vie et à l'intégrité physique"],
  ["dp08","Les infractions contre les biens","Vol, escroquerie, abus de confiance"],
  ["dp09","La procédure pénale : acteurs et étapes","Police judiciaire, ministère public, instruction, jugement, voies de recours"],
  ["dp10","Révision : droit pénal","Test de niveau"]
 ]},
 { k:"ecm", label:"Éducation civique et morale", court:"Éducation civique", phase:"INFJ · agents pénitentiaires", ecrit:"ecm", levels:[
  ["ec01","Méthode de l'épreuve d'éducation civique et morale","Questions de cours, sujets de réflexion, exemples concrets"],
  ["ec02","La nation ivoirienne et ses symboles","Drapeau, hymne, devise, armoiries, fête nationale"],
  ["ec03","La Constitution, les droits et les devoirs du citoyen","Libertés, égalité, devoirs civiques"],
  ["ec04","Les institutions de la République","Président, Gouvernement, Parlement, justice, institutions consultatives"],
  ["ec05","La citoyenneté et les élections","Droit de vote, élections, partis, participation"],
  ["ec06","Le civisme au quotidien","Respect du bien public, code de la route, impôt, salubrité"],
  ["ec07","Les droits humains","Déclaration universelle, droits de l'enfant, égalité femmes-hommes"],
  ["ec08","Bonne gouvernance et lutte contre la corruption","Transparence, intégrité, institutions de contrôle"],
  ["ec09","Morale, tolérance et cohésion sociale","Paix, dialogue, refus des discriminations, solidarité"],
  ["ec10","Révision : éducation civique et morale","Test de niveau"]
 ]}
];
// ============ CATALOGUE DES CONCOURS ============
// Conditions et épreuves relevées sur les textes officiels de la session 2026 (arrêtés INFJ du 9 janvier 2026,
// communiqué ENA du 13 mars 2026, communiqué Fonction publique). niv : diplôme minimal (1 CEPE … 8 doctorat) ; acces : direct ou pro (fonctionnaires) ; ageRef : date de référence de la limite d'âge en 2026.
const CSRC = {
  ena: {t:"ENA, communiqué n°063 du 13 mars 2026 (concours d'entrée en 2027)", u:"https://gucaci.ciconcours.com/uploads/communiques/6/Communique_ENA_2026.pdf"},
  enaCms: {t:"Ablanian, fiche du concours direct ENA cycle moyen supérieur 2026", u:"https://ablanian.ci/concours_admin/view.php?slug=enacmsdirect"},
  enaCs: {t:"Ablanian, fiche du concours direct ENA cycle supérieur 2026", u:"https://ablanian.ci/concours_admin/view.php?slug=enacs"},
  infjList: {t:"INFJ, liste et arrêtés des concours directs 2026", u:"https://infj.ciconcours.com/details/1"},
  ces: {t:"Arrêté n°0014/MJDH/CAB du 9 janvier 2026 (Conseiller de la protection judiciaire de l'enfance et de la jeunesse)", u:"https://infj.ciconcours.com/uploads/communiques/1/CONSEILLER%20D%20EDUCATION%20SURVEILLEE%20-%20DIRECT.pdf"},
  ies: {t:"Arrêté n°0016/MJDH/CAB du 9 janvier 2026 (Inspecteur de la protection judiciaire de l'enfance et de la jeunesse)", u:"https://infj.ciconcours.com/uploads/communiques/1/INSPECTEUR%20D%20EDUCATION%20SURVEILLEE%20-%20DIRECT.pdf"},
  agp: {t:"Arrêté n°0029/MJDH/CAB du 9 janvier 2026 (Attachés des greffes et parquets)", u:"https://infj.ciconcours.com/uploads/communiques/1/ATTACHES%20DES%20GREFFES%20ET%20PARQUETS%20-%20GREFFES.pdf"},
  agpa: {t:"Arrêté n°0030/MJDH/CAB du 9 janvier 2026 (Administrateurs des greffes et parquets)", u:"https://infj.ciconcours.com/uploads/communiques/1/ADMINISTRATEURS%20DES%20GREFFES%20ET%20PARQUETS%20-%20GREFFES.pdf"},
  asp: {t:"Arrêté n°0015/MJDH/CAB du 9 janvier 2026 (Attachés des services pénitentiaires)", u:"https://infj.ciconcours.com/uploads/communiques/1/ATTACHES%20DES%20SERVICES%20PENITENTIAIRES%20-%20EPP.pdf"},
  sa: {t:"Fonction publique, communiqué du concours direct de Secrétaire administratif 2026", u:"https://gucaci.ciconcours.com/uploads/communiques/1/CD%20SECRETAIRE%20ADMINISTRATIF.PDF"},
  enaCm: {t:"Ablanian, fiche du concours direct ENA cycle moyen 2026", u:"https://ablanian.ci/concours_admin/view.php?slug=enacmdirect"},
  mag: {t:"Arrêté n°0035/MJDH/CAB du 9 janvier 2026 (concours d'accès à la magistrature)", u:"https://infj.ciconcours.com/uploads/communiques/1/magistrature.pdf"},
  sgp: {t:"Arrêté n°0028/MJDH/CAB du 9 janvier 2026 (Secrétaires des greffes et parquets)", u:"https://infj.ciconcours.com/uploads/communiques/1/SECRETAIRES%20DES%20GREFFES%20ET%20PARQUETS%20-%20GREFFES.pdf"},
  aeep: {t:"Arrêté n°0011/MJDH/CAB du 9 janvier 2026 (Agents d'encadrement des établissements pénitentiaires)", u:"https://infj.ciconcours.com/uploads/communiques/1/AGENTS%20D%20ENCADREMENTS%20DES%20ETABLISSEMENTS%20PENITENTIAIRES%20-%20EPP.pdf"},
  cep: {t:"Arrêté n°0013/MJDH/CAB du 9 janvier 2026 (Contrôleurs des établissements pénitentiaires)", u:"https://infj.ciconcours.com/uploads/communiques/1/CONTROLEURS%20DES%20ETABLISSEMENTS%20%20PENITENTIAIRES%20-%20EPP.pdf"},
  adsp: {t:"Arrêté n°0017/MJDH/CAB du 9 janvier 2026 (Administrateurs des services pénitentiaires)", u:"https://infj.ciconcours.com/uploads/communiques/1/ADMINISTRATEUR%20DES%20SERVICES%20PENITENTIAIRES%20-%20EPP.pdf"},
  liste: {t:"Liste officielle des concours administratifs 2026", u:"https://gucaci.ciconcours.com/uploads/communiques/LISTE_CONCOURS_ADMINISTRATIFS_OUVERTS_2026.pdf"}
};
const CONCOURS = [
 { id:"ena-cms", niv:4, acces:"direct", ageRef:"2025-12-31", nom:"ENA, cycle moyen supérieur (direct)", org:"ENA", prio:1,
   conditions:"Nationalité ivoirienne ; 18 à 40 ans au 31 décembre 2025 (session 2026) ; diplôme de fin de premier cycle universitaire, BTS ou DUT.", age:{max:40, ref:"31/12"},
   epreuves:[["Présélection : culture générale et aptitude verbale, anglais, logique (QCM)","1 h chacune · coef. 2",["fr","cg","ang","log"]],["Sujet d'ordre général","4 h · coef. 4",["sog"]],["Problèmes économiques et sociaux","3 h · coef. 3",["pes"]],["Résumé de texte","3 h · coef. 3",["ct"]],["Droit constitutionnel","3 h · coef. 3",["dc"]],["Oral avec le jury","coef. 3",["oral"]]],
   tracks:["fr","ang","cg","log","pes","dc","ct","sog","oral","da"], src:["ena","enaCms"], session2026:"Inscriptions du 16 mars au 30 avril 2026" },
 { id:"infj-ces", niv:4, acces:"direct", ageRef:"2026-12-31", nom:"INFJ, Conseiller de la protection judiciaire de l'enfance et de la jeunesse (direct)", court:"INFJ · Conseiller PJEJ", org:"INFJ", prio:2,
   conditions:"Nationalité ivoirienne ; 18 à 45 ans au 31 décembre 2026 ; DEUG, licence, BTS, DUT ou équivalent.", age:{max:45, ref:"31/12"},
   epreuves:[["Sujet d'ordre général","4 h · coef. 4",["sog"]],["Droits de l'enfant","4 h · coef. 4",["denf"]],["Organisation judiciaire","3 h · coef. 3",["oj"]],["Statut et déontologie de la fonction publique","3 h · coef. 3",["sfp"]],["Oral : exposé de culture générale (10 min de préparation)","coef. 3",["oral","cg"]]],
   tracks:["sog","denf","oj","sfp","oral","cg","fr"], src:["ces"], session2026:"Inscriptions du 21 janvier au 27 mars 2026 ; écrits les 22 et 23 août 2026", note:"Une note inférieure ou égale à 5/20 à une épreuve écrite est éliminatoire, sauf délibération motivée du jury." },
 { id:"infj-agp", niv:4, acces:"direct", ageRef:"2026-01-01", nom:"INFJ, Attaché des greffes et parquets (direct)", court:"INFJ · Attaché des greffes", org:"INFJ", prio:3,
   conditions:"Nationalité ivoirienne ; 18 à 40 ans au 1er janvier 2026 ; DEUG 2 ou équivalent ; aptitude physique (visite médicale).", age:{max:40, ref:"01/01"},
   epreuves:[["Sujet d'ordre général","4 h · coef. 4",["sog"]],["Organisation politique, administrative et judiciaire","3 h · coef. 3",["opaj"]],["Droit administratif","3 h · coef. 3",["da"]],["Informatique et bureautique","2 h · coef. 2",["info"]],["Oral : exposé (15 min de préparation, 20 min)","coef. 3",["oral","cg"]]],
   tracks:["sog","opaj","da","info","oral","cg","fr"], src:["agp"], session2026:"Inscriptions du 19 janvier au 1er mars 2026 ; écrits les 1er et 2 août 2026", note:"Une note inférieure ou égale à 5/20 à une épreuve écrite est éliminatoire, sauf délibération motivée du jury." },
 { id:"infj-asp", niv:4, acces:"direct", ageRef:"2026-12-31", nom:"INFJ, Attaché des services pénitentiaires (direct)", court:"INFJ · Attaché pénitentiaire", org:"INFJ", prio:4,
   conditions:"Nationalité ivoirienne ; 18 à 40 ans au 31 décembre 2026 ; DEUG 2, licence ou équivalent ; visite médicale paramilitaire.", age:{max:40, ref:"31/12"},
   epreuves:[["Sujet d'ordre général","4 h · coef. 4",["sog"]],["Organisation du système pénitentiaire de Côte d'Ivoire","3 h · coef. 3",["pen"]],["Droit administratif","3 h · coef. 3",["da"]],["Organisation judiciaire de Côte d'Ivoire","3 h · coef. 3",["oj"]],["Oral : exposé de culture générale (10 min de préparation, 20 min)","coef. 3",["oral","cg"]]],
   tracks:["sog","pen","da","oj","oral","cg","fr"], src:["asp"], session2026:"Inscriptions du 19 janvier au 1er mars 2026 ; écrits les 8 et 9 août 2026", note:"Une note inférieure ou égale à 5/20 à une épreuve écrite est éliminatoire, sauf délibération motivée du jury." },
 { id:"fp-sa", niv:5, acces:"direct", ageRef:"2025-12-31", nom:"Fonction publique, Secrétaire administratif (direct, B3)", court:"Secrétaire administratif", org:"Fonction publique", prio:5,
   conditions:"Nationalité ivoirienne ; licence ; 18 à 42 ans au 31 décembre 2025 (session 2026) ; 100 postes en 2026.", age:{max:42, ref:"31/12"},
   epreuves:[["Logique","1 h · coef. 1",["log"]],["Organisation politique, administrative et judiciaire (OPAJ)","1 h · coef. 2",["opaj"]],["Sujet d'ordre général (dissertation)","1 h · coef. 3",["sog"]]],
   tracks:["log","opaj","sog","fr","cg"], src:["sa"], session2026:"Inscriptions du 16 mars au 30 avril 2026 ; prise de vue dans les directions régionales de la Fonction publique" },
 { id:"ena-cs", niv:7, acces:"direct", ageRef:"2025-12-31", nom:"ENA, cycle supérieur (direct)", org:"ENA", prio:6,
   conditions:"Nationalité ivoirienne ; 18 à 43 ans au 31 décembre 2025 ; diplôme de fin de second cycle de l'enseignement supérieur (Master).", age:{max:43, ref:"31/12"},
   epreuves:[["Présélection : culture générale, anglais, logique (QCM)","",["fr","cg","ang","log"]],["Note de synthèse","5 h · coef. 5",["ns"]],["Sujet d'ordre général","4 h · coef. 4",["sog"]],["Problèmes économiques et sociaux","3 h · coef. 3",["pes"]],["Droit administratif","3 h · coef. 3",["da"]],["Oral avec le jury","coef. 3",["oral"]]],
   tracks:["fr","ang","cg","log","ns","sog","pes","da","oral"], src:["ena","enaCs"], note:"Une maîtrise obtenue au plus tard en 2016 est aussi acceptée (communiqué ENA)." },
 { id:"infj-ies", niv:6, acces:"direct", ageRef:"2026-12-31", nom:"INFJ, Inspecteur de la protection judiciaire de l'enfance et de la jeunesse (direct)", court:"INFJ · Inspecteur PJEJ", org:"INFJ", prio:7,
   conditions:"Nationalité ivoirienne ; 18 à 45 ans au 31 décembre 2026 ; maîtrise, master ou équivalent.", age:{max:45, ref:"31/12"},
   epreuves:[["Sujet d'ordre général","4 h · coef. 4",["sog"]],["Droits de l'enfant","4 h · coef. 4",["denf"]],["Organisation judiciaire","3 h · coef. 3",["oj"]],["Statut et déontologie de la fonction publique","3 h · coef. 3",["sfp"]],["Oral : exposé de culture générale","coef. 3",["oral","cg"]]],
   tracks:["sog","denf","oj","sfp","oral","cg","fr"], src:["ies"] },
 { id:"infj-agpa", niv:6, acces:"direct", ageRef:"2026-01-01", nom:"INFJ, Administrateur des greffes et parquets (direct)", court:"INFJ · Administrateur des greffes", org:"INFJ", prio:8,
   conditions:"Nationalité ivoirienne ; 18 à 40 ans au 1er janvier 2026 ; maîtrise, master ou équivalent.", age:{max:40, ref:"01/01"},
   epreuves:[["Sujet d'ordre général","4 h · coef. 4",["sog"]],["Droit administratif","3 h · coef. 3",["da"]],["Droit civil ou droit commercial général","3 h · coef. 3",["dciv"]],["Organisation judiciaire","2 h · coef. 2",["oj"]],["Informatique et bureautique","2 h · coef. 2",["info"]],["Oral : sujet de culture générale (20 min)","coef. 3",["oral","cg"]]],
   tracks:["sog","da","dciv","oj","info","oral","cg","fr"], src:["agpa"] },
 { id:"ena-cm", niv:3, acces:"direct", ageRef:"2025-12-31", nom:"ENA, cycle moyen (direct)", court:"ENA · cycle moyen", org:"ENA", prio:2,
   conditions:"Nationalité ivoirienne ; 18 à 35 ans au 31 décembre 2025 (session 2026) ; baccalauréat ou brevet de technicien (BT), toutes spécialités.", age:{max:35},
   epreuves:[["Présélection : culture générale, anglais, logique et aptitude verbale (QCM)","",["fr","cg","ang","log"]],["Sujet d'ordre général","coef. 4",["sog"]],["Connaissance du monde contemporain","coef. 3",["cmc"]],["Oral : entretien avec le jury (personnalité, culture générale, motivation)","coef. 3",["oral"]]],
   tracks:["fr","cg","ang","log","sog","cmc","oral"], src:["ena","enaCm"], session2026:"Inscriptions du 16 mars au 30 avril 2026", note:"Les durées des épreuves d'admission ne figurent pas dans les sources consultées : je ne peux pas les confirmer." },
 { id:"infj-mag", niv:6, dom:"droit", acces:"direct", ageRef:"2026-01-01", nom:"INFJ, concours d'accès à la magistrature (direct)", court:"INFJ · Magistrature", org:"INFJ", prio:9,
   conditions:"Nationalité ivoirienne ; 18 à 45 ans au 1er janvier 2026 ; Master ou maîtrise en droit.", age:{max:45},
   epreuves:[["Présélection écrite : principes de la justice, système judiciaire, droit civil, commercial, pénal, administratif, informatique","",["oj","dciv","dpen","da","info"]],["Sujet d'ordre général","4 h · coef. 4",["sog"]],["Droit civil","4 h · coef. 4",["dciv"]],["Droit commercial","4 h · coef. 4",["dciv"]],["Droit pénal","4 h · coef. 4",["dpen"]],["Droit administratif","4 h · coef. 4",["da"]],["Oraux : organisation judiciaire ; procédure civile ou pénale ; grand jury ou culture générale","20 min chacun · coef. 1",["oj","dpen","oral","cg"]]],
   tracks:["sog","dciv","dpen","da","oj","info","oral","cg","fr"], src:["mag"], session2026:"Présélection le 25 avril 2026 ; écrits du 29 juin au 3 juillet 2026" },
 { id:"infj-sgp", niv:3, acces:"direct", ageRef:"2026-01-01", nom:"INFJ, Secrétaire des greffes et parquets (direct)", court:"INFJ · Secrétaire des greffes", org:"INFJ", prio:10,
   conditions:"Nationalité ivoirienne ; 18 à 40 ans au 1er janvier 2026 ; baccalauréat ou équivalent.", age:{max:40},
   epreuves:[["Dissertation","4 h · coef. 4",["sog"]],["Organisation judiciaire","3 h · coef. 3",["oj"]],["Organisation politique, économique et administrative","3 h · coef. 3",["opaj"]],["Informatique et bureautique","2 h · coef. 2",["info"]],["Oral : exposé de culture générale (15 min de préparation, 20 min)","coef. 3",["oral","cg"]]],
   tracks:["sog","oj","opaj","info","oral","cg","fr"], src:["sgp"], session2026:"Épreuves les 29 et 30 août 2026", note:"Une note inférieure ou égale à 5/20 à une épreuve écrite est éliminatoire." },
 { id:"infj-aeep", niv:2, acces:"direct", ageRef:"2026-12-31", nom:"INFJ, Agent d'encadrement des établissements pénitentiaires (direct)", court:"INFJ · Agent pénitentiaire", org:"INFJ", prio:11,
   conditions:"Nationalité ivoirienne ; 18 à 30 ans au 31 décembre 2026 ; BEPC ou équivalent ; visite médicale paramilitaire.", age:{max:30},
   epreuves:[["Composition d'étude de texte","3 h · coef. 3",["ct","fr"]],["Éducation civique et morale","2 h · coef. 2",["ecm"]],["Organisation politique, administrative et judiciaire de la Côte d'Ivoire","2 h · coef. 2",["opaj"]]],
   tracks:["fr","ct","ecm","opaj"], src:["aeep"], session2026:"Épreuves les 19 et 20 septembre 2026", note:"Épreuves écrites uniquement, pas d'oral. Une note inférieure ou égale à 5/20 est éliminatoire." },
 { id:"infj-cep", niv:3, acces:"direct", ageRef:"2026-12-31", nom:"INFJ, Contrôleur des établissements pénitentiaires (direct)", court:"INFJ · Contrôleur pénitentiaire", org:"INFJ", prio:12,
   conditions:"Nationalité ivoirienne ; 18 à 35 ans au 31 décembre 2026 ; baccalauréat général, technique ou professionnel, ou équivalent.", age:{max:35},
   epreuves:[["Dissertation","4 h · coef. 4",["sog"]],["Organisation politique, administrative et judiciaire de la Côte d'Ivoire","3 h · coef. 3",["opaj"]],["Organisation et fonctionnement de l'administration pénitentiaire","3 h · coef. 3",["pen"]],["Oral : exposé (10 min de préparation, 20 min)","coef. 3",["oral","cg"]]],
   tracks:["sog","opaj","pen","oral","cg","fr"], src:["cep"], session2026:"Épreuves les 5 et 6 septembre 2026", note:"Une note inférieure ou égale à 5/20 à une épreuve écrite est éliminatoire." },
 { id:"infj-adsp", niv:6, acces:"direct", ageRef:"2026-12-31", nom:"INFJ, Administrateur des services pénitentiaires (direct)", court:"INFJ · Administrateur pénitentiaire", org:"INFJ", prio:13,
   conditions:"Nationalité ivoirienne ; 18 à 45 ans au 31 décembre 2026 ; maîtrise, Master ou équivalent.", age:{max:45},
   epreuves:[["Sujet d'ordre général","4 h · coef. 4",["sog"]],["Organisation du système pénitentiaire de la Côte d'Ivoire","3 h · coef. 3",["pen"]],["Droit pénal","3 h · coef. 3",["dpen"]],["Organisation judiciaire de la Côte d'Ivoire","3 h · coef. 3",["oj"]],["Oral : exposé de culture générale (10 min de préparation, 20 min)","coef. 3",["oral","cg"]]],
   tracks:["sog","pen","dpen","oj","oral","cg","fr"], src:["adsp"], session2026:"Épreuves les 18 et 19 juillet 2026", note:"Une note inférieure ou égale à 5/20 à une épreuve écrite est éliminatoire." },
 { id:"ena-pro-cm", niv:0, acces:"pro", pro:{grades:["B1","C1","C2","C3"], ans:3, txt:"fonctionnaire ayant au moins 3 ans dans le grade B1 ou dans la catégorie C"}, ageRef:"2025-12-31", nom:"ENA, cycle moyen (concours professionnel)", court:"ENA · CM professionnel", org:"ENA", prio:20,
   conditions:"Fonctionnaire ; 45 ans au plus au 31 décembre 2025 ; au moins 3 ans d'ancienneté dans le grade B1 ou dans la catégorie C.", age:{max:45},
   epreuves:[["Épreuves du concours professionnel : non détaillées dans le communiqué. Le parcours reprend les matières du cycle moyen direct.","",["fr","cg","log","sog","cmc","oral"]]],
   tracks:["fr","cg","log","sog","cmc","oral"], src:["ena"], note:"Je ne peux pas confirmer les épreuves du concours professionnel : vérifiez-les dans le communiqué de la prochaine session." },
 { id:"ena-pro-cms", niv:0, acces:"pro", pro:{grades:["B3"], ans:3, txt:"fonctionnaire ayant au moins 3 ans dans le grade B3"}, ageRef:"2025-12-31", nom:"ENA, cycle moyen supérieur (concours professionnel)", court:"ENA · CMS professionnel", org:"ENA", prio:21,
   conditions:"Fonctionnaire ; 45 ans au plus au 31 décembre 2025 ; au moins 3 ans d'ancienneté dans le grade B3.", age:{max:45},
   epreuves:[["Épreuves du concours professionnel : non détaillées dans le communiqué. Le parcours reprend les matières du cycle moyen supérieur direct.","",["fr","cg","log","sog","pes","ct","dc","oral"]]],
   tracks:["fr","cg","log","sog","pes","ct","dc","da","oral"], src:["ena"], note:"Je ne peux pas confirmer les épreuves du concours professionnel : vérifiez-les dans le communiqué de la prochaine session." },
 { id:"ena-pro-cs", niv:0, acces:"pro", pro:{grades:["A3"], ans:3, txt:"fonctionnaire ayant au moins 3 ans dans le grade A3"}, ageRef:"2025-12-31", nom:"ENA, cycle supérieur (concours professionnel)", court:"ENA · CS professionnel", org:"ENA", prio:22,
   conditions:"Fonctionnaire ; 50 ans au plus au 31 décembre 2025 ; au moins 3 ans d'ancienneté dans le grade A3.", age:{max:50},
   epreuves:[["Épreuves du concours professionnel : non détaillées dans le communiqué. Le parcours reprend les matières du cycle supérieur direct.","",["fr","cg","log","ns","sog","pes","da","oral"]]],
   tracks:["fr","cg","log","ns","sog","pes","da","oral"], src:["ena"], note:"Je ne peux pas confirmer les épreuves du concours professionnel : vérifiez-les dans le communiqué de la prochaine session." }
];
// Identifiants du catalogue de la Fonction publique déjà détaillés ci-dessus
const CAT_DUP = {"fp1-secretaire-administratif":"fp-sa"};

// ============ CAP ENA — APPLICATION ============
(function(){
"use strict";
const $ = (s)=>document.querySelector(s);
const APP_VERSION = "v28 du 29/11/2026";
function h(tag, attrs, ...kids){
  const el = document.createElement(tag);
  if (attrs) for (const k in attrs){
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === "class") el.className = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if ((k === "href" || k === "src") && !/^(https?:|mailto:|tel:|blob:|data:image\/|#|[a-z0-9_.\/-]+$)/i.test(String(v).trim())) continue;
    else el.setAttribute(k, v === true ? "" : v);
  }
  for (const kid of kids.flat(Infinity)){
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}
const shuffle = (a)=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; };
const pad = (n)=>String(n).padStart(2,"0");
const ymd = (d)=>d.getFullYear()+"-"+pad(d.getMonth()+1)+"-"+pad(d.getDate());
const parseYmd = (s)=>{ const [y,m,d]=s.split("-").map(Number); return new Date(y,m-1,d); };
const addDays = (s,n)=>{ const d=parseYmd(s); d.setDate(d.getDate()+n); return ymd(d); };
const frDate = (s)=>{ if(!s) return ""; const d=parseYmd(s); return d.getDate()+" "+["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."][d.getMonth()]+" "+d.getFullYear(); };
const fmtTime = (s)=>{ s=Math.max(0,Math.round(s)); const hh=Math.floor(s/3600), mm=Math.floor(s%3600/60), ss=s%60; return (hh? hh+":"+pad(mm) : mm)+":"+pad(ss); };
const words = (t)=>(t.trim().match(/[^\s'’]+/g)||[]).length;
const JOURS = ["Dimanche","Lundi","Mardi","Mercredi","Jeudi","Vendredi","Samedi"];
const hash = (s)=>{ let x=5381; for (let i=0;i<s.length;i++) x=((x<<5)+x+s.charCodeAt(i))|0; return (x>>>0).toString(36); };
const toMin = (s)=>{ const [a,b]=s.split(":").map(Number); return a*60+b; };
const nowMin = ()=>{ const d=new Date(); return d.getHours()*60+d.getMinutes(); };
const today = ()=>ymd(new Date());
const fr1 = (x)=>String(x).replace(".",",");
function toast(msg){ const t=$("#toast"); t.textContent=msg; t.hidden=false; clearTimeout(toast._t); toast._t=setTimeout(()=>{t.hidden=true},3200); }

// ---------- Matières ----------
const TRACKS = Object.fromEntries(PROGRAMME.map(t=>[t.k,t]));
const LEVELS = []; const LVMAP = {};
PROGRAMME.forEach(t=>t.levels.forEach((L,i)=>{ const lv={id:L[0],t:L[1],obj:L[2],lesson:L[3]||null,track:t.k,idx:i,last:i===t.levels.length-1}; LEVELS.push(lv); LVMAP[lv.id]=lv; }));
const SLOT_KINDS = { libre:{court:"Séance Cap ENA (1 niveau)", label:"Un niveau : leçon puis évaluation, dans la matière la moins avancée"}, rappel:{court:"Rappel du jour (10 min)", label:"Rappels de mémorisation dus aujourd'hui"}, blanc:{court:"Présélection blanche", label:"Présélection blanche (45 questions, 45 min)"}, revision:{court:"Rattrapages et révision", label:"Rattrapages, puis révision des erreurs"}, ecrit:{court:"Écrit en conditions", label:"Copie complète en conditions d'examen"}, "rot-ecrit":{court:"Matières écrites (en alternance)", label:"Une matière écrite par semaine, à tour de rôle"} };
const kindLabel = (k)=> TRACKS[k] ? TRACKS[k].court : (SLOT_KINDS[k] ? SLOT_KINDS[k].court : k);
const METHOD_LEVEL = {sog:"so02", pes:"pe01", ct:"ct01", dc:"dc02", da:"da02", ns:"ns01", oj:"oj01", denf:"de01", sfp:"sf01", opaj:"op01", pen:"pn01", dciv:"dv01", cmc:"cm01", redac:"rd01", mop:"mp01", dpen:"dp01", ecm:"ec01"};
const CMAP = Object.fromEntries(CONCOURS.map(c=>[c.id,c]));
// matière d'une question : d'abord le niveau de sa leçon, sinon son code
function trackOfQ(q){
  if (TAG2LV[q.tag]) return LVMAP[TAG2LV[q.tag]].track;
  if (q.m === "fr" || /^(voc|gram|orth|conj|fr)/.test(q.tag||"")) return "fr";
  if (TRACKS[q.m]) return q.m;
  return {fp:"da"}[q.m] || "cg";
}
const weight = (q)=> (q.m==="log" || trackOfQ(q)==="log") ? 2 : 1;

let BANK = QUESTIONS.map(r=>({id:"q"+hash(r[2]), m:r[0], tag:r[1], q:r[2], o:r[3], a:r[4], e:r[5], src:"Cap ENA"}));
let LMAP = Object.fromEntries(LESSONS.map(l=>[l.id,l]));
const NIV2L = {}; const TAG2LV = {};
function indexLevels(){
  for (const lv of LEVELS){
    const l = lessonOf(lv);
    if (l && l.exo && l.exo.tag) TAG2LV[l.exo.tag] = lv.id;
  }
}
function lessonOf(lv){ const l = (lv.lesson && LMAP[lv.lesson]) || NIV2L[lv.id] || null; if (l || !lv.last || lv.track==="oral") return l; return bilanLesson(lv); }

// ---------- Contenus publiés chaque nuit ----------
let VEILLE = null;   // veille du concours (content/veille.json), mise à jour chaque jour
const CONTENT = {loaded:false, updated:null, packs:0, added:{q:0,l:0,s:0}, today:{q:0,l:0,s:0}, offline:false};
function repoInfo(){
  const m = location.hostname.match(/^([^.]+)\.github\.io$/i);
  if (!m) return null;
  const repo = location.pathname.split("/").filter(Boolean)[0] || (m[1] + ".github.io");
  return {user:m[1], repo};
}
function mergePack(p, isToday){
  const known = new Set(BANK.map(q=>q.id));
  for (const q of (p.questions||[])){
    if (!q || !Array.isArray(q.o) || !(q.a>=0 && q.a<q.o.length)) continue;
    if (known.has(q.id)){
      const old = BANK.find(x=>x.id===q.id);
      if (old && (q.rev||0) > (old.rev||0)) Object.assign(old, {q:q.q, o:q.o, a:q.a, e:q.e||old.e, ed:Array.isArray(q.ed) ? q.ed : old.ed, rev:q.rev, ref:q.src||old.ref});
      continue;
    }
    BANK.push({id:q.id, m:q.m, tag:q.tag||("pack-"+q.m), q:q.q, o:q.o, a:q.a, e:q.e||"", ed:Array.isArray(q.ed) ? q.ed : null, rev:q.rev||0, src:"Nouveau", ref:q.src||null, date:p.date});
    known.add(q.id); CONTENT.added.q++; if (isToday) CONTENT.today.q++;
  }
  for (const l of (p.lessons||[])){
    if (!l || !Array.isArray(l.tech) || !Array.isArray(l.fond)) continue;
    if (LMAP[l.id]){
      const old = LMAP[l.id];
      if ((l.rev||0) <= (old.rev||0)) continue;
      // version améliorée d'une leçon existante : même identifiant, même niveau, mêmes questions
      l.exo = l.exo || old.exo; l.date = p.date; l.revised = true;
      const i = LESSONS.indexOf(old); if (i >= 0) LESSONS[i] = l; LMAP[l.id] = l;
      for (const k in NIV2L) if (NIV2L[k] === old) NIV2L[k] = l;
      continue;
    }
    l.date = p.date; l.fresh = true; LESSONS.push(l); LMAP[l.id] = l;
    if (l.niv && LVMAP[l.niv] && !NIV2L[l.niv]) NIV2L[l.niv] = l;
    CONTENT.added.l++; if (isToday) CONTENT.today.l++;
  }
  for (const a of (p.analyses||[])){
    if (!a || !a.id || !a.titre || !Array.isArray(a.corps)) continue;
    const i = ANALYSES.findIndex(x=>x.id===a.id);
    if (i >= 0){ if ((a.rev||0) > (ANALYSES[i].rev||0)) ANALYSES[i] = Object.assign({date:p.date}, a); continue; }
    ANALYSES.push(Object.assign({date:p.date}, a));
  }
  for (const s of (p.sujets||[])){
    if (!s || !EPREUVES[s.e] || SUJETS.some(x=>x.t===s.t)) continue;
    SUJETS.push(Object.assign({plan:[]}, s, {fresh:true, date:p.date}));
    CONTENT.added.s++; if (isToday) CONTENT.today.s++;
  }
}
async function loadContent(){
  try {
    const idx = await fetch("content/index.json", {cache:"no-cache"}).then(r=>{ if(!r.ok) throw 0; return r.json(); });
    const retired = new Set(idx.retired || []);
    const td = today();
    for (const pk of (idx.packs||[])){
      try {
        const p = await fetch("content/" + pk.file + "?v=" + encodeURIComponent(pk.v||""), {cache:"no-cache"}).then(r=>r.json());
        for (const day of (p.days || [p])) mergePack(day, day.date === td);
        CONTENT.packs++;
      } catch(e){}
    }
    if (retired.size){ BANK = BANK.filter(q=>!retired.has(q.id)); for (const id of retired){ delete state.wrong[id]; } }
    CONTENT.loaded = true; CONTENT.updated = idx.updated || null;
  } catch(e){ CONTENT.offline = true; }
  try { const v = await fetch("content/veille.json", {cache:"no-cache"}).then(r=>{ if(!r.ok) throw 0; return r.json(); }); if (v && v.updated) { VEILLE = v; try { localStorage.setItem("capena.veille", JSON.stringify(v)); } catch(e){} } } catch(e){}
  if (!VEILLE) { try { VEILLE = JSON.parse(localStorage.getItem("capena.veille") || "null"); } catch(e){} }
  indexLevels();
  if (!state.exam && !inExamView()) render();
}
function reportUrl(it){
  const r = repoInfo(); if (!r) return null;
  const title = "Erreur signalée : " + it.q.slice(0,60);
  const body = "Question (id " + it.id + ") :\n" + it.q + "\n\nPropositions : " + it.o.join(" | ") + "\nRéponse donnée comme juste : " + it.o[it.a] + "\n\nCe qui me semble faux :\n";
  return "https://github.com/" + r.user + "/" + r.repo + "/issues/new?labels=erreur&title=" + encodeURIComponent(title) + "&body=" + encodeURIComponent(body);
}


// ---------- État ----------
const KEY = "capena.v3";
const DEFAULT_PLANNING = [
  {id:"lun-m", jour:1, debut:"12:30", fin:"13:00", k:"fr"},
  {id:"lun-s", jour:1, debut:"21:00", fin:"22:00", k:"ang"},
  {id:"mar-m", jour:2, debut:"12:30", fin:"13:00", k:"cg"},
  {id:"mar-s", jour:2, debut:"21:00", fin:"22:00", k:"log"},
  {id:"mer-m", jour:3, debut:"12:30", fin:"13:00", k:"fr"},
  {id:"mer-s", jour:3, debut:"21:00", fin:"22:00", k:"ang"},
  {id:"jeu-m", jour:4, debut:"12:30", fin:"13:00", k:"cg"},
  {id:"jeu-s", jour:4, debut:"21:00", fin:"22:00", k:"log"},
  {id:"ven-m", jour:5, debut:"12:30", fin:"13:00", k:"fr"},
  {id:"ven-s", jour:5, debut:"21:00", fin:"22:00", k:"revision"},
  // week-end : les matières écrites, de 10 h à 12 h
  {id:"sam-m", jour:6, debut:"10:00", fin:"12:00", k:"rot-ecrit"},
  {id:"sam-a", jour:6, debut:"16:00", fin:"17:30", k:"blanc"},
  {id:"dim-m", jour:0, debut:"10:00", fin:"12:00", k:"ecrit"},
  {id:"dim-a", jour:0, debut:"17:00", fin:"18:00", k:"oral"}
];
const defaults = ()=>({v:3, xp:0, stats:{}, wrong:{}, seen:{}, lv:{}, valHist:[], copies:[], oral:0, custom:[], cycle:"CMS",
  planning: DEFAULT_PLANNING.map(s=>Object.assign({},s)), done:{}, missed:[], lastProc:null, sanctions:[], exam:null, blockUntil:0, pendingSanction:null, interrupt:null, jokers:[], urgences:[], veilleSeen:null, concours:["ena-cms"], concoursPrin:"ena-cms", ttsRate:1, dossierInfj:{}, catSel:{}, dossierFp:{}, rev:{}, mentors:[], questions:[], annales:[], ecritMode:"clavier", onboarded:false,
  profile:{nom:"", prenoms:"", naissance:"", niv:"", domaine:"", statutAdm:"", grade:"", anciennete:"", ville:"", email:""}, dossier:{}, days:{}, created:today(), tuto3:null, blancs:0});
let state = defaults();
(function load(){
  try {
    const raw = localStorage.getItem(KEY);
    if (raw){
      const o = JSON.parse(raw);
      if (o.onboarded == null) o.onboarded = true;          // installation antérieure : pas d'accueil, code d'origine conservé
      state = Object.assign(defaults(), o);
      state.profile = Object.assign(defaults().profile, state.profile);
      // ancien champ libre « Diplôme » : reprise du niveau quand il est explicite
      const pr = state.profile, dt = String(pr.diplome||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
      if (pr.niv === "" && dt){ const m = [[/doctorat/,8],[/master|ingenieur|dess|dea\b/,7],[/maitrise/,6],[/licence/,5],[/bts|dut|deug/,4],[/bac|\bbt\b/,3],[/bepc|cap\b|bep\b/,2],[/cepe/,1]].find(([r])=>r.test(dt)); if (m) pr.niv = m[1]; }
      const stt = String(pr.statut||"").toLowerCase();
      if (!pr.statutAdm && /non[- ]fonctionnaire|pas fonctionnaire/.test(stt)) pr.statutAdm = "non";
      return;
    }
    const old = localStorage.getItem("capena.v2");
    if (old){
      state.onboarded = true;
      const o = JSON.parse(old);
      state.xp = o.xp||0; state.stats = o.stats||{}; state.wrong = o.wrong||{}; state.seen = o.seen||{}; state.copies = o.copies||[]; state.oral = o.oral||0; state.custom = o.custom||[]; state.cycle = o.cycle||"CMS";
      // leçons déjà réussies (au moins 70 %) : niveau validé
      for (const lv of LEVELS){ const r = lv.lesson && o.lessons && o.lessons[lv.lesson]; if (r && r.best >= 70){ state.lv[lv.id] = {ok:r.done||today(), best:r.best, tries:1, read:true}; state.valHist.push(lv.id); } }
    }
  } catch(e){}
})();
if (!state.lastProc) state.lastProc = addDays(today(), -1);   // les séances ne comptent qu'à partir de l'installation de cette version
function save(){ try { localStorage.setItem(KEY, JSON.stringify(state)); } catch(e){ toast("Impossible d'enregistrer : mémoire du téléphone pleine."); } }
function allQ(){ return BANK.concat(state.custom.map(q=>Object.assign({src:"Mes annales"},q))); }

// Grade : palier de l'indice de préparation (programme acquis, qualité, assiduité, dossier), et non de l'XP.
// L'XP mesure l'activité ; le grade doit refléter le niveau réellement atteint.
const NIVEAUX = [[0,"Candidat inscrit"],[25,"Présélectionné"],[50,"Admissible"],[70,"Admis"],[85,"Élève fonctionnaire"],[95,"Major de promotion"]];
function niveau(xp){ let cur=NIVEAUX[0], next=NIVEAUX[1]; for (let i=0;i<NIVEAUX.length;i++){ if (xp>=NIVEAUX[i][0]) { cur=NIVEAUX[i]; next=NIVEAUX[i+1]||null; } } return {cur, next}; }
function grade(ind){ return niveau((ind || indice()).total); }
function addXP(n){ state.xp = Math.max(0, state.xp + n); }
function markDay(){ const d = today(); state.days[d] = (state.days[d]||0) + 1; }
function precision(){ let ok=0,n=0; for (const k in state.stats){ ok+=state.stats[k].ok; n+=state.stats[k].n; } return n ? Math.round(ok/n*100) : null; }

// Remise à zéro des séances à rattraper (demandée le 7 novembre 2026), appliquée une seule fois
if (!state.rattReset){ for (const m of (state.missed||[])) if (m.st === "due") m.st = "annule"; if (state.onboarded && (!state.lastProc || state.lastProc < addDays(today(), -1))) state.lastProc = addDays(today(), -1); state.rattReset = today(); save(); }


// ---------- Concours choisis et matières actives ----------
function myConcours(){ const l = (state.concours||[]).map(concoursById).filter(Boolean); return l.length ? l : [CMAP["ena-cms"]]; }
function activeTracks(){
  const set = new Set(); for (const c of myConcours()) for (const k of c.tracks) set.add(k);
  return [...set].filter(k=>TRACKS[k]);
}
function concoursOfTrack(k){ return myConcours().filter(c=>c.tracks.includes(k)); }

// ---------- Parcours : niveaux ----------
const PASS = 14;          // note minimale sur 20 pour valider un niveau ou un rattrapage QCM
const PASS_ECRIT = 10;    // note minimale de la copie (auto-évaluation)
const lvState = (id)=> state.lv[id] || {};
const isValid = (id)=> !!lvState(id).ok;
function poolOf(lv){ if (lv.last && lv.track!=="oral") return trackPool(lv.track, false); const l = lessonOf(lv); if (!l || !l.exo || !l.exo.tag) return []; return allQ().filter(q=>q.tag===l.exo.tag); }
function isAvailable(lv){ const l = lessonOf(lv); if (!l) return false; if (lv.track==="oral") return true; return poolOf(lv).length >= (lv.last ? 20 : 5); }
function currentLevel(k){ return TRACKS[k].levels.map(L=>LVMAP[L[0]]).find(lv=>!isValid(lv.id)) || null; }
function levelStatus(lv){
  if (isValid(lv.id)) return "ok";
  const cur = currentLevel(lv.track);
  if (cur && cur.id === lv.id) return isAvailable(lv) ? "cur" : "prep";
  return "lock";
}
function trackProgress(k){ const ids = TRACKS[k].levels.map(L=>L[0]); const n = ids.filter(isValid).length; return {n, total:ids.length, pct: Math.round(n/ids.length*100)}; }
// exercice écrit exigé pour valider un niveau d'une matière d'écrit (après le QCM)
function ecritNeeded(lv){
  const t = TRACKS[lv.track];
  if (!t.ecrit) return null;
  const l = lessonOf(lv);
  if (!lv.last && !(l && l.exo && l.exo.ecrit)) return null;
  const E = EPREUVES[t.ecrit]; if (!E) return null;
  const court = {sog:30, pes:30, dc:30, da:30, ct:60, ns:60}[t.ecrit] || 30;
  return {e:t.ecrit, dur: lv.last ? E.duree*60 : court*60, full: !!lv.last};
}
function validateLevel(id, note){
  const s = state.lv[id] || (state.lv[id] = {});
  if (!s.ok){ s.ok = today(); state.valHist.push(id); addXP(60); memNew(id); }
  s.best = Math.max(s.best||0, note);
  save();
  const lv = LVMAP[id]; const nx = currentLevel(lv.track);
  toast("Niveau validé : « " + lv.t + " »" + (nx ? ". Niveau suivant déverrouillé." : ". Matière terminée !"));
}
// questions des niveaux déjà validés (et du niveau en cours) d'une matière
function trackPool(k, withCurrent){
  const ids = new Set();
  const cur = currentLevel(k);
  for (const L of TRACKS[k].levels){ const lv = LVMAP[L[0]]; if (lv.last) continue; if (isValid(lv.id) || (withCurrent && cur && cur.id===lv.id)){ const l = lessonOf(lv); if (l && l.exo && l.exo.tag) ids.add(l.exo.tag); } }
  return allQ().filter(q=>ids.has(q.tag) || (trackOfQ(q)===k && !TAG2LV[q.tag] && q.src!=="Mes annales" && isValid(TRACKS[k].levels[0][0])));
}

// ---------- Emploi du temps et séances ----------
// Créneau « matières écrites en alternance » : une matière écrite différente chaque semaine (résumé, SOG, puis les autres)
const ROT = "rot-ecrit";
const isEcritTrack = (k)=> !!(TRACKS[k] && TRACKS[k].ecrit && EPREUVES[TRACKS[k].ecrit]);
function rotTracks(){
  const pri = ["ct","sog"], rk = (k)=> pri.includes(k) ? pri.indexOf(k) : 9, pk = (k)=> PROGRAMME.findIndex(t=>t.k===k);
  const all = focusTracks().filter(isEcritTrack).sort((a,b)=>rk(a)-rk(b) || pk(a)-pk(b));
  const open = all.filter(k=>currentLevel(k));
  return open.length ? open : all;
}
function rotTrack(date){
  const l = rotTracks(); if (!l.length) return "revision";
  const w = Math.floor(Math.round((parseYmd(date) - parseYmd("2026-11-02"))/86400000)/7);   // semaines comptées à partir du lundi 2 novembre 2026 (résumé en premier)
  return l[((w % l.length) + l.length) % l.length];
}
const slotsOn = (date)=>{ const wd = parseYmd(date).getDay(); return state.planning.filter(s=>s.jour===wd).map(s=>s.k===ROT ? Object.assign({}, s, {k:rotTrack(date), rot:true}) : s).sort((a,b)=>toMin(a.debut)-toMin(b.debut)); };
const slotMin = (s)=> Math.max(0, toMin(s.fin)-toMin(s.debut));
const doneOn = (date)=> state.done[date] || [];
function slotDone(date, s){ return doneOn(date).includes(s.id); }
function slotLabel(s){ return kindLabel(s.k) + (s.rot ? " (écrit de la semaine)" : ""); }
function slotDetail(s){
  if (TRACKS[s.k]){ const cur = currentLevel(s.k); if (!cur) return "Matière terminée : révision"; return (levelStatus(cur)==="prep" ? "Révision (niveau suivant en préparation)" : "Niveau " + (cur.idx+1) + " : " + cur.t); }
  return SLOT_KINDS[s.k] ? SLOT_KINDS[s.k].label : "";
}
// Une séance est créditée quand une activité de sa matière est terminée le jour même.
// Date du téléphone antérieure à la dernière utilisation : aucune séance n'est comptée tant qu'elle n'est pas corrigée.
function clockBack(){ return !!state.maxDate && today() < state.maxDate; }
function noteDate(){ if (!state.maxDate || today() > state.maxDate){ state.maxDate = today(); save(); } }
function creditSeance(kind){
  if (clockBack()){ toast("La date du téléphone a reculé : séance non comptée. Corrigez la date et l'heure du téléphone."); return false; }
  if (anticip && anticip !== addDays(today(), 1)) anticip = null;
  const d = anticip || today(); const list = slotsOn(d); const done = state.done[d] || (state.done[d] = []);
  let s = list.find(x=>x.k===kind && !done.includes(x.id));
  if (!s && kind !== "blanc" && kind !== "ecrit" && kind !== "oral" && kind !== "rappel") s = list.find(x=>x.k==="libre" && !done.includes(x.id)) || list.find(x=>x.k==="revision" && !done.includes(x.id));
  if (s){ done.push(s.id); save(); toast("Séance « " + slotLabel(s) + " » validée pour " + (anticip ? "demain (" + frDate(d) + ")" : "aujourd'hui") + "."); if (anticip && list.every(x=>done.includes(x.id))) anticip = null; return true; }
  return false;
}
// Passage en revue des jours écoulés : chaque séance non faite retire des points (2 XP par minute prévue).
function processMissed(){
  if (clockBack()) return {n:0, lost:0};
  noteDate();
  const y = addDays(today(), -1);
  let d = state.lastProc ? addDays(state.lastProc, 1) : y;
  if (parseYmd(d) < parseYmd(addDays(y, -60))) d = addDays(y, -60);
  let lost = 0, n = 0;
  while (parseYmd(d) <= parseYmd(y)){
    if (modeHebdo()){ d = addDays(d, 1); continue; }
    for (const s of slotsOn(d)){
      if (slotDone(d, s)) continue;
      const id = d + "_" + s.id;
      if (state.missed.some(m=>m.id===id)) continue;
      const pts = slotMin(s) * 2;
      const before = state.xp; addXP(-pts);
      state.missed.push({id, date:d, k:s.k, debut:s.debut, fin:s.fin, pts, lost: before - state.xp, st:"due", limit: addDays(d, 14)});
      lost += before - state.xp; n++;
    }
    d = addDays(d, 1);
  }
  state.lastProc = y;
  bilanSemaines();
  // rattrapages expirés
  for (const m of state.missed) if (m.st==="due" && parseYmd(m.limit) < parseYmd(today())) m.st = "perdu";
  save();
  return {n, lost};
}
// Une séance à rattraper ne compte que si elle porte sur l'étape en cours (préparation par étape)
function horsEtape(k){
  if (!etapeCourante()) return false;
  const f = focusTracks();
  if (TRACKS[k]) return !f.includes(k);
  if (k === "ecrit" || k === ROT) return !f.some(isEcritTrack);
  if (k === "blanc") return !f.some(x=>["fr","cg","ang","log"].includes(x));
  return false;
}
function retirerHorsEtape(){ let n = 0; for (const m of state.missed) if (m.st === "due" && horsEtape(m.k)){ m.st = "hors"; n++; } if (n) save(); return n; }
const dueMissed = ()=> state.missed.filter(m=>m.st==="due" && !horsEtape(m.k)).sort((a,b)=>a.date<b.date?-1:1);
function restoreMissed(id){
  const m = state.missed.find(x=>x.id===id); if (!m || m.st!=="due") return;
  m.st = "ok"; m.on = today(); addXP(m.pts); markDay(); save();
  toast("Rattrapage réussi : +" + m.pts + " XP récupérés.");
}

// ---------- Indice de préparation (indicateur interne, pas une probabilité) ----------
function indice(){
  const act = activeTracks();
  const tracks = PROGRAMME.filter(t=>act.includes(t.k));
  const all = LEVELS.filter(lv=>tracks.some(t=>t.k===lv.track));
  // un niveau « à réapprendre » ne compte plus dans le programme acquis
  const val = all.filter(lv=>isValid(lv.id) && !lvState(lv.id).relearn && !lvState(lv.id).ecritRedo);
  const couverture = all.length ? val.length/all.length : 0;
  // qualité : moitié notes (meilleures notes rapportées au programme), moitié mémorisation (rappels espacés réussis sur 90 jours)
  const notes = all.length ? val.reduce((a,lv)=>a+Math.min(20,lvState(lv.id).best||0)/20,0)/all.length : 0;
  const ms = memStats();
  const qualite = ms.taux == null ? notes : (notes + couverture*ms.taux/100)/2;
  // assiduité sur 28 jours (0 tant qu'aucune séance n'était prévue)
  let due = 0, ok = 0;
  for (let i=1;i<=28;i++){ const d = addDays(today(), -i); if (parseYmd(d) < parseYmd(state.created)) break; for (const s of slotsOn(d)){ due++; const m = state.missed.find(x=>x.id===d+"_"+s.id); if (slotDone(d,s) || (m && m.st==="ok")) ok++; } }
  const assiduite = modeHebdo() ? assiduiteHebdo() : (due ? ok/due : 0);
  const dos = dossierProgress();
  const parts = {couverture: Math.round(couverture*40), maitrise: Math.round(qualite*20), assiduite: Math.round(assiduite*25), dossier: Math.round(dos.pct/100*15)};
  return {total: parts.couverture+parts.maitrise+parts.assiduite+parts.dossier, parts, due, ok};
}


// ---------- Mémorisation durable : rappels espacés, bilans cumulatifs ----------
// Principe : un niveau validé n'est pas « acquis » pour toujours. Il revient en rappel (questions de récupération en mémoire)
// à intervalles croissants : 1, 3, 7, 16, 35 puis 90 jours. Rappel réussi : l'intervalle s'allonge. Rappel raté : retour à 1 jour.
// Deux rappels ratés de suite : le niveau est « à réapprendre » (relire la leçon et repasser l'évaluation à 14/20).
const REV_INT = [1, 3, 7, 16, 35, 90];
const REV_Q = 3;            // questions par niveau dans un rappel
const REV_MAX_LV = 8;       // niveaux au plus par rappel (24 questions)
const ANCRE_BOX = 4;        // niveau « ancré » : rappel réussi après 16 jours ou plus
function revOf(id){
  if (!state.rev) state.rev = {};
  let r = state.rev[id];
  if (!r && isValid(id)){
    // niveaux validés avant cette version : premier rappel étalé sur les prochains jours
    const n = Object.keys(state.rev).length;
    r = state.rev[id] = {box:0, due: addDays(today(), n % 4), cons:0, hist:[]};
  }
  return r || null;
}
function memNew(id){ if (!state.rev) state.rev = {}; state.rev[id] = {box:0, due: addDays(today(), REV_INT[0]), cons:0, hist:[]}; }
const relearn = (id)=> !!lvState(id).relearn;
const revPool = (lv)=> lv.last ? [] : poolOf(lv);
// niveaux dont le rappel est dû (matières des concours choisis)
function dueLevels(k){
  const act = focusTracks(), td = today();
  return LEVELS.filter(lv=>(k ? lv.track===k : act.includes(lv.track)) && isValid(lv.id) && !relearn(lv.id) && lv.track!=="oral" && revPool(lv).length >= REV_Q)
    .filter(lv=>{ const r = revOf(lv.id); return r && r.due <= td; })
    .sort((a,b)=>revOf(a.id).due.localeCompare(revOf(b.id).due) || a.idx-b.idx);
}
const toRelearn = ()=> LEVELS.filter(lv=>activeTracks().includes(lv.track) && relearn(lv.id));
function startRappel(k, then){
  const lvs = dueLevels(k).slice(0, REV_MAX_LV);
  if (!lvs.length){ if (then) return then(); return toast("Aucun rappel dû aujourd'hui."); }
  const items = shuffle(lvs.flatMap(lv=>pick(revPool(lv), REV_Q).map(q=>Object.assign({}, q, {revLv: lv.id}))));
  const n = items.length;
  conditions({title: k ? "Rappel avant la séance · " + TRACKS[k].court : "Rappel du jour",
    desc: n + " questions sur " + lvs.length + " niveau" + (lvs.length>1?"x":"") + " déjà validé" + (lvs.length>1?"s":"") + ", mélangées, en " + n + " minutes, barème officiel. Pour chaque niveau : 2 bonnes réponses sur 3 pour allonger l'intervalle de révision ; sinon le niveau revient demain. Deux rappels ratés de suite : le niveau est à réapprendre.",
    start: ()=>startQCM({items, title: k ? "Rappel · " + TRACKS[k].court : "Rappel du jour", kind:"rappel", track:k||null, lvs:lvs.map(l=>l.id), then: then ? "track:" + k : null, chrono: n*60})});
}
// correction d'un rappel : niveau par niveau
function gradeRappel(q){
  const res = [];
  for (const id of q.lvs){
    const its = q.items.filter(it=>it.revLv===id), ok = its.filter(it=>it.pick===it.a).length;
    const r = revOf(id), pass = ok >= Math.ceil(its.length*2/3);
    r.hist = (r.hist||[]).concat([[today(), ok, its.length]]).slice(-12);
    if (pass){ r.box = Math.min(REV_INT.length-1, r.box+1); r.cons = 0; r.due = addDays(today(), REV_INT[r.box]); }
    else {
      r.box = 0; r.cons = (r.cons||0) + 1; r.due = addDays(today(), REV_INT[0]);
      if (r.cons >= 2){ const s = state.lv[id] || (state.lv[id] = {}); s.relearn = today(); s.read = false; s.qcm = false; }
    }
    res.push({id, ok, n:its.length, pass, relearn: relearn(id), next:r.due});
  }
  q.rappel = res;
  const okN = res.filter(x=>x.pass).length;
  addXP(okN*5);
  if (!creditSeance("rappel")){ if (q.track) creditSeance(q.track); else creditSeance("revision"); }
}
// un niveau à réapprendre est de nouveau réussi (évaluation à 14/20 après relecture)
function relearnDone(id){
  const s = state.lv[id]; if (!s) return;
  delete s.relearn; s.read = true;
  memNew(id);
  toast("Niveau reconsolidé : il revient en rappel demain.");
}
// statistiques de mémorisation (90 derniers jours)
function memStats(){
  const lim = addDays(today(), -90); let ok = 0, n = 0;
  for (const id in (state.rev||{})) for (const [d, a, b] of (state.rev[id].hist||[])) if (d >= lim){ n++; if (a >= Math.ceil(b*2/3)) ok++; }
  const act = activeTracks();
  const val = LEVELS.filter(lv=>act.includes(lv.track) && isValid(lv.id) && !lv.last);
  const ancres = val.filter(lv=>(revOf(lv.id)||{}).box >= ANCRE_BOX && !relearn(lv.id)).length;
  return {taux: n ? Math.round(ok/n*100) : null, n, ancres, valides: val.length, dus: dueLevels().length, relearn: toRelearn().length};
}
// Bilan cumulatif : le dernier niveau de chaque matière reprend tous les niveaux précédents
function bilanLesson(lv){
  const t = TRACKS[lv.track];
  const prev = t.levels.slice(0, -1).map(L=>LVMAP[L[0]]);
  const fond = [];
  for (const p of prev){ const l = lessonOf(p); if (l && Array.isArray(l.retenir) && l.retenir.length){ fond.push("## " + (p.idx+1) + ". " + (l.titre || p.t)); for (const r of l.retenir) fond.push("- " + r); } }
  return {id:"bilan-" + lv.id, titre: "Bilan cumulatif : " + t.label, bilan:true, min:30,
    tech: ["## Le principe du bilan",
      "Ce dernier niveau vérifie que vous avez retenu toute la matière, pas seulement la dernière leçon. L'évaluation tire ses questions de tous les niveaux précédents, mélangées, comme le jour du concours.",
      "## Comment le préparer",
      "- Relisez la fiche de synthèse (étape suivante) en vous interrogeant : cachez chaque point et redites-le de mémoire avant de le lire.",
      "- Revoyez vos erreurs de la matière dans Entraînement > Révision des erreurs.",
      "- Il faut 14/20 sur 20 questions." + (t.ecrit ? " Une copie complète, dans la durée officielle de l'épreuve, termine la matière." : "")],
    fond: fond.length ? fond : ["Les fiches « À retenir » des niveaux précédents s'afficheront ici."],
    retenir: ["Interrogez-vous de mémoire avant de relire : c'est ce qui fixe les connaissances.", "Les questions du bilan couvrent toute la matière.", "Note minimale : 14/20 sur 20 questions."],
    exo: {n: 20}};
}

// ---------- Écrans ----------
function memCard(){
  const due = dueLevels(), rl = toRelearn(), ms = memStats();
  if (!due.length && !rl.length && !ms.valides) return null;
  const n = Math.min(due.length, REV_MAX_LV) * REV_Q;
  return card("stack" + (due.length || rl.length ? " feature" : ""),
    h("div",{class:"row spread"}, h("h2",null,"Mémorisation"), h("span",{class:"meta"}, ms.ancres + "/" + ms.valides + " niveaux ancrés")),
    due.length ? h("p",null, due.length + " niveau" + (due.length>1?"x":"") + " à rappeler aujourd'hui (" + n + " questions, " + n + " min). Les rappels sont faits automatiquement au début de chaque séance de la matière ; vous pouvez aussi les faire tous maintenant.") : h("p",{class:"muted small"},"Aucun rappel dû aujourd'hui." + (ms.taux != null ? " Rappels réussis sur 90 jours : " + ms.taux + " %." : "")),
    rl.length ? h("p",{class:"box warn"}, rl.length + " niveau" + (rl.length>1?"x":"") + " à réapprendre (deux rappels ratés de suite) : " + rl.slice(0,3).map(lv=>"« " + lv.t + " »").join(", ") + (rl.length>3?"…":"") + ". Relisez la leçon et repassez l'évaluation.") : null,
    h("div",{class:"row"},
      due.length ? h("button",{class:"btn primary",type:"button",onclick:()=>startRappel(null)},"Faire le rappel du jour") : null,
      rl.length ? h("button",{class:"btn",type:"button",onclick:()=>openLevel(rl[0].id)},"Réapprendre") : null,
      h("button",{class:"btn ghost",type:"button",onclick:()=>go("fiches")},"Mes fiches")));
}
function vRappelResult(){
  const r = quiz.res, res = quiz.rappel || [];
  const okN = res.filter(x=>x.pass).length;
  const cont = quiz.then && quiz.then.startsWith("track:") ? quiz.then.slice(6) : null;
  return h("div",{class:"stack"},
    card("result",
      h("p",{class:"lbl"}, quiz.title + (quiz.timeout ? " · temps écoulé" : "")),
      h("p",{class:"note-big"}, okN + " / " + res.length),
      h("p",{class:"muted"}, "niveau" + (res.length>1?"x":"") + " retenu" + (okN>1?"s":"") + " · " + r.ok + " bonne(s) réponse(s) sur " + quiz.items.length)),
    card("stack", h("h2",null,"Niveau par niveau"),
      h("div",{class:"list"}, res.map(x=>{ const lv = LVMAP[x.id]; return h("div",{class:"item"},
        h("span",{class:"grow"}, lv.t, h("span",{class:"muted small block"}, TRACKS[lv.track].court + " · " + x.ok + "/" + x.n)),
        h("span",{class:"pill " + (x.pass ? "ok" : x.relearn ? "late" : "cur")}, x.pass ? "Prochain rappel " + frDate(x.next) : x.relearn ? "À réapprendre" : "Revient demain")); }))),
    res.some(x=>!x.pass) ? h("p",{class:"box warn"},"Relisez la fiche « À retenir » des niveaux ratés (Mes fiches) : ils reviennent demain. Deux rappels ratés de suite obligent à refaire la leçon.") : h("p",{class:"box"},"Tout est retenu : les intervalles de révision s'allongent."),
    card("stack", h("h2",null,"Correction"),
      quiz.items.map((x,i)=>h("div",{class:"miss"},
        h("p",{class:"q-s"}, (i+1) + ". " + x.q),
        h("p",null, x.pick===x.a ? h("span",{class:"good"},"✓ ") : x.pick==null||x.pick===-1 ? h("span",{class:"muted"},"— ") : h("span",{class:"bad"},"✗ "), "Réponse : ", h("b",null, x.o[x.a])),
        x.e ? h("p",{class:"muted small"}, x.e) : null))),
    h("div",{class:"row"},
      cont ? h("button",{class:"btn primary",type:"button",onclick:()=>openTrackSession(cont, false, true)},"Continuer la séance") : null,
      h("button",{class:"btn",type:"button",onclick:()=>go("home")},"Aujourd'hui")));
}
// Fiches « À retenir » des niveaux validés, à se réciter de mémoire avant de les afficher
let ficheTrack = null;
function vFiches(){
  const act = trackOrder();
  if (!ficheTrack || !act.includes(ficheTrack)) ficheTrack = act.find(k=>TRACKS[k].levels.some(L=>isValid(L[0]))) || act[0];
  const t = TRACKS[ficheTrack];
  const lvs = t ? t.levels.map(L=>LVMAP[L[0]]).filter(lv=>isValid(lv.id) && !lv.last) : [];
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Révision active"), h("h1",null,"Mes fiches")),
    h("p",{class:"muted"},"Pour chaque niveau validé : essayez d'abord de redire de mémoire ce qu'il faut retenir, puis touchez la fiche pour vérifier. Se tester ainsi fixe bien mieux les connaissances que relire."),
    h("label",{class:"field"}, h("span",{class:"lbl"},"Matière"),
      h("select",{onchange:(ev)=>{ ficheTrack = ev.target.value; render(); }}, act.map(k=>h("option",{value:k,selected:k===ficheTrack||null}, TRACKS[k].court + " (" + TRACKS[k].levels.filter(L=>isValid(L[0])).length + ")")))),
    lvs.length ? h("div",{class:"stack tight"}, lvs.map(lv=>{
      const l = lessonOf(lv), r = revOf(lv.id), s = lvState(lv.id);
      const pts = (l && l.retenir) || [];
      return h("details",{class:"card fiche"},
        h("summary",null, h("b",null, (lv.idx+1) + ". " + ((l && l.titre) || lv.t)), h("span",{class:"muted small block"}, s.relearn ? "À réapprendre" : r ? (r.due <= today() ? "Rappel dû" : "Prochain rappel " + frDate(r.due)) : "")),
        pts.length ? h("ul",{class:"pts big"}, pts.map(x=>h("li",null,x))) : h("p",{class:"muted"},"Pas de fiche pour ce niveau."),
        pts.length ? ttsControls(pts, "fiche:" + lv.id) : null);
    })) : h("p",{class:"muted"},"Aucun niveau validé dans cette matière pour l'instant."));
}


// ---------- Navigation (déclarations utilisées par les épreuves) ----------
let view = "home", quiz = null, lesson = null, ecrit = null, oralS = null, timers = [], pre = null, trackView = null;
function clearTimers(){ timers.forEach(t=>clearInterval(t)); timers = []; }
// Historique de navigation : bouton « Retour » de l'appli et bouton retour d'Android
let NAV = [];
const TRANSIENT = new Set(["conditions","quiz","ecrit","oral","interruption","urgence","sanction","tuto","accueil"]);
function go(v, opts){
  const back = opts && opts.back;
  if (!back && v !== view && !TRANSIENT.has(view)){ NAV.push(view); if (NAV.length > 40) NAV.shift(); try { history.pushState({cap:1}, ""); } catch(e){} }
  if (TTS.on) ttsStop();
  view = v; clearTimers(); render(); window.scrollTo({top:0});
}
function goBack(){
  if (state.exam || state.interrupt || (state.blockUntil > Date.now())) return;
  const v = NAV.pop();
  if (v) go(v, {back:true}); else if (view !== "home") go("home", {back:true});
}
function canGoBack(){ return NAV.length > 0 && !state.exam && !state.interrupt && !(state.blockUntil > Date.now()) && !document.body.classList.contains("locked"); }
function backClick(){ if (!canGoBack()) return; try { history.back(); } catch(e){ goBack(); } }
const inExamView = ()=> ["quiz","ecrit","oral","conditions"].includes(view) && !!state.exam;

// ---------- Surveillance des épreuves ----------
// Pendant une évaluation, quitter l'appli (autre appli, écran d'accueil, verrouillage, appel, rechargement) annule l'épreuve.
// Au retour, le candidat déclare la cause : appel entrant ou urgence (3 interruptions justifiées par 30 jours, sans sanction),
// ou sortie volontaire : sanction (les deux derniers niveaux validés sont reverrouillés, −150 XP, appli bloquée 3 minutes).
// Le bouton « Urgence » de l'épreuve permet de sortir sans sanction pour appeler les secours.
let wakeLock = null;
async function wake(on){ try { if (on && "wakeLock" in navigator){ wakeLock = await navigator.wakeLock.request("screen"); } else if (!on && wakeLock){ await wakeLock.release(); wakeLock = null; } } catch(e){} }
function examBegin(info){
  state.exam = Object.assign({start:Date.now()}, info); save();
  wake(true); document.body.classList.add("inexam");
  try { history.pushState({exam:1}, ""); } catch(e){}
}
function examFinish(){ state.exam = null; save(); wake(false); document.body.classList.remove("inexam"); }
window.addEventListener("popstate", ()=>{
  if (state.exam){ try { history.pushState({exam:1}, ""); } catch(e){} toast("Épreuve en cours : impossible de quitter. Remettez votre copie ou abandonnez."); return; }
  if (document.body.classList.contains("locked")) return;
  goBack();
});
document.addEventListener("visibilitychange", ()=>{
  if (document.hidden){ if (state.exam) interruptExam(); }
  else {
    if (state.exam) wake(true);
    if ((state.pendingSanction || state.interrupt) && !document.body.classList.contains("locked")) showLock();
  }
});
window.addEventListener("pagehide", ()=>{ if (state.exam) interruptExam(); });
// Écran partagé ou fenêtre flottante : l'appli reste visible mais perd le focus. Au-delà de 15 secondes, c'est une sortie.
let blurT = null;
window.addEventListener("blur", ()=>{ if (!state.exam) return; clearTimeout(blurT); blurT = setTimeout(()=>{ if (state.exam && !document.hasFocus()){ interruptExam(); showLock(); } }, 15000); });
window.addEventListener("focus", ()=>{ clearTimeout(blurT); });
const JOKERS = 3;
function jokersLeft(){ const lim = Date.now() - 30*86400000; return Math.max(0, JOKERS - (state.jokers||[]).filter(t=>t>lim).length); }
function resetExamUI(){ quiz = null; ecrit = null; oralS = null; pre = null; clearTimers(); wake(false); document.body.classList.remove("inexam"); }
function interruptExam(){
  const ex = state.exam; if (!ex) return;
  state.exam = null; state.interrupt = Object.assign({}, ex, {at: Date.now()});
  save(); resetExamUI(); view = "interruption";
}
function justifyInterrupt(){
  state.jokers = (state.jokers||[]).concat([Date.now()]); state.interrupt = null; save();
  toast("Interruption justifiée : épreuve annulée sans sanction. À recommencer avec d'autres questions.");
  go("home");
}
function urgentExit(){
  const ex = state.exam; if (!ex) return;
  state.exam = null; state.urgences = (state.urgences||[]).concat([{at:Date.now(), what: ex.title||""}]);
  save(); resetExamUI(); go("urgence");
}
function urgenceButton(){
  return h("button",{class:"btn ghost small urg",type:"button",onclick:(ev)=>{ if (!ev.target.dataset.c){ ev.target.dataset.c = "1"; ev.target.textContent = "Confirmer : suspendre l'épreuve pour une urgence"; return; } urgentExit(); }},"Urgence (appel des secours)");
}
function sanction(reason, exArg){
  const ex = exArg || state.exam; if (!ex) return;
  state.exam = null; state.interrupt = null;
  const reverted = [];
  for (let i=0; i<2 && state.valHist.length; i++){
    const id = state.valHist.pop();
    if (state.lv[id]){ delete state.lv[id].ok; delete state.lv[id].qcm; state.lv[id].read = false; }
    reverted.push(id);
  }
  // un niveau dont le QCM était acquis (écrit en attente) perd aussi ce QCM
  if (ex.lv && state.lv[ex.lv]) { delete state.lv[ex.lv].qcm; state.lv[ex.lv].read = false; }
  const before = state.xp; addXP(-150);
  const s = {date:today(), at:Date.now(), reason, what: ex.title || "", reverted, xp: before - state.xp};
  state.sanctions.push(s); state.pendingSanction = s; state.blockUntil = Date.now() + 3*60*1000;
  save();
  resetExamUI();
  view = "sanction";
}

// ---------- Écran « conditions d'examen » avant chaque évaluation ----------
function conditions(opts){ pre = opts; go("conditions"); }
function vConditions(){
  if (!pre) return vHome();
  const ok = h("input",{type:"checkbox",id:"engage"});
  const btn = h("button",{class:"btn primary",type:"button",disabled:true,onclick:()=>{ const f = pre.start; pre = null; f(); }}, "Commencer l'épreuve");
  ok.addEventListener("change", ()=>{ btn.disabled = !ok.checked; });
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Conditions d'examen"), h("h1",{class:"h-l"}, pre.title)),
    card("stack",
      h("p",null, pre.desc),
      h("ul",{class:"pts"},
        h("li",null,"Activez le mode « Ne pas déranger » et coupez la sonnerie des appels."),
        h("li",null, h("b",null,"Ne quittez pas l'appli"), " : changer d'appli, revenir à l'écran d'accueil, éteindre l'écran, recevoir un appel ou recharger la page annule l'épreuve."),
        h("li",null,"Sortie volontaire : les deux derniers niveaux validés sont reverrouillés, −150 XP, appli bloquée 3 minutes."),
        h("li",null,"Appel entrant : à votre retour, déclarez-le. L'épreuve est annulée sans sanction et sera recommencée avec d'autres questions (3 interruptions justifiées par période de 30 jours ; il vous en reste " + jokersLeft() + ")."),
        h("li",null,"Urgence : le bouton « Urgence » en bas de l'épreuve suspend l'épreuve sans sanction et affiche les numéros des secours."),
        h("li",null,"Aucune correction pendant l'épreuve : elle s'affiche quand vous remettez votre copie."),
        pre.extra ? h("li",null, pre.extra) : null),
      pre.node || null,
      h("label",{class:"chk"}, ok, h("span",null,"Je m'engage à composer seul, sans document ni aide extérieure.")),
      h("div",{class:"row spread"}, h("button",{class:"btn ghost",type:"button",onclick:()=>{ pre = null; go("home"); }},"Plus tard"), btn))
  );
}

// ---------- QCM ----------
function pick(pool, n){ return shuffle(pool).map(q=>({q, s:(state.wrong[q.id]||0)*3 + (state.seen[q.id]?0:2) + Math.random()})).sort((a,b)=>b.s-a.s).slice(0,n).map(x=>x.q); }
function prep(q){ const order = shuffle(q.o.map((_,i)=>i)); return Object.assign({}, q, {o: order.map(i=>q.o[i]), a: order.indexOf(q.a), ed: Array.isArray(q.ed) ? order.map(i=>q.ed[i]||null) : null, pick:null}); }
// mode "exam" : conditions strictes ; mode "train" : correction immédiate, sans enjeu
function startQCM(o){
  const items = o.items.map(prep);
  quiz = Object.assign({i:0, done:false, start:Date.now(), mode:"exam"}, o, {items});
  if (quiz.mode === "exam") examBegin({kind:"qcm", title:o.title, lv:o.lv||null});
  go("quiz");
  if (quiz.chrono) startQuizTimer();
}
function startQuizTimer(){
  timers.push(setInterval(()=>{
    if (!quiz || quiz.done) return;
    const left = quiz.chrono - (Date.now()-quiz.start)/1000; const t = document.getElementById("qtimer");
    if (t){ t.textContent = fmtTime(left); t.classList.toggle("low", left<60); }
    if (left <= 0){ clearTimers(); finishQCM(true); }
  }, 1000));
}
function finishQCM(timeout){
  if (!quiz || quiz.done) return;
  clearTimers(); quiz.done = true; quiz.timeout = timeout;
  let pts=0, max=0, ok=0, ko=0, sk=0;
  for (const it of quiz.items){
    const w = weight(it); max += w;
    const k = trackOfQ(it); const st = state.stats[k] || (state.stats[k] = {ok:0,n:0});
    state.seen[it.id] = 1;
    if (it.pick == null || it.pick === -1){ sk++; continue; }
    st.n++;
    if (it.pick === it.a){ pts += w; ok++; st.ok++; if (state.wrong[it.id]){ state.wrong[it.id]--; if (!state.wrong[it.id]) delete state.wrong[it.id]; } }
    else { pts -= w; ko++; state.wrong[it.id] = Math.min(5,(state.wrong[it.id]||0)+1); }
  }
  const note = max ? Math.max(0, Math.round(pts/max*200)/10) : 0;
  quiz.res = {pts, max, ok, ko, sk, note};
  if (quiz.mode === "exam"){
    examFinish(); addXP(ok*10); markDay();
    afterQCM(quiz);
  } else if (quiz.kind === "train" && quiz.items.length >= 8) creditSeance("revision");
  save(); render(); window.scrollTo({top:0});
}
function afterQCM(q){
  const note = q.res.note;
  if (q.kind === "rappel"){ gradeRappel(q); return; }
  if (q.kind === "level"){
    const lv = LVMAP[q.lv]; const s = state.lv[lv.id] || (state.lv[lv.id] = {});
    s.tries = (s.tries||0) + 1; s.last = note;
    creditSeance(lv.track);
    if (s.relearn){ if (note >= PASS){ s.best = Math.max(s.best||0, note); relearnDone(lv.id); q.verdict = "relearn-ok"; } else { s.read = "retenir"; q.verdict = "fail"; } return; }
    if (note >= PASS){
      s.qcmNote = note;
      if (ecritNeeded(lv) || lv.track==="oral"){ s.qcm = true; q.verdict = "qcm"; }
      else { validateLevel(lv.id, note); q.verdict = "valid"; }
    } else { s.read = "retenir"; q.verdict = "fail"; }
  } else if (q.kind === "blanc"){
    state.blancs = (state.blancs||0) + 1; creditSeance("blanc"); addXP(40);
    if (q.ratt && note >= 10){ restoreMissed(q.ratt); q.verdict = "ratt-ok"; } else if (q.ratt) q.verdict = "ratt-ko";
  } else if (q.kind === "ratt"){
    creditSeance("revision");
    if (note >= 12){ restoreMissed(q.ratt); q.verdict = "ratt-ok"; } else q.verdict = "ratt-ko";
  } else if (q.kind === "revision"){
    creditSeance(q.track);
  } else if (q.kind === "erreurs"){
    creditSeance("revision");
  }
}

// ---------- Écrits en conditions ----------
function sujetId(s){ return "s"+hash(s.t); }
function pickSujet(e, full){
  const list = SUJETS.filter(s=>s.e===e);
  const done = new Set(state.copies.map(c=>c.sid));
  return list.find(x=>x.src==="officiel" && !done.has(sujetId(x))) || list.find(x=>!done.has(sujetId(x))) || shuffle(list)[0] || null;
}
function startEcrit(s, o){
  const E = EPREUVES[s.e];
  const dur = o.dur || E.duree*60;
  conditions({title: E.label + " · " + fmtTime(dur).replace(/:00$/,"") + (dur>=3600 ? " h" : " min"),
    desc: (dur < E.duree*60 ? "Exercice en temps réduit : " + Math.round(dur/60) + " minutes (introduction et plan détaillé). " : "Épreuve complète : " + (E.duree/60) + " heures, comme au concours. ") + "Le chrono démarre dès que vous commencez et ne s'arrête pas. À la fin du temps, la copie est ramassée automatiquement.",
    extra: "Le plan corrigé n'est visible qu'après la remise de la copie et votre auto-évaluation.",
    node: h("div",{class:"stack tight"}, h("p",{class:"lbl"},"Je compose"),
      h("label",{class:"chk"}, h("input",{type:"radio",name:"emode",value:"clavier",checked:state.ecritMode!=="papier"||null,onchange:()=>{ state.ecritMode = "clavier"; save(); }}), h("span",null,"Au clavier, dans l'appli")),
      h("label",{class:"chk"}, h("input",{type:"radio",name:"emode",value:"papier",checked:state.ecritMode==="papier"||null,onchange:()=>{ state.ecritMode = "papier"; save(); }}), h("span",null,"Sur papier, comme au concours (écran allumé, téléphone posé ; à la fin, vous pouvez photographier la copie si vous voulez la faire corriger)"))),
    start: ()=>{
      ecrit = Object.assign({s, text:"", dur, start:Date.now(), phase:"write", checks:{}, papier: state.ecritMode==="papier", cid:"c" + Date.now(), photos:[]}, o);
      examBegin({kind:"ecrit", title:E.label, lv:o.lv||null});
      go("ecrit");
    }});
}
function endWriting(timeout){
  if (!ecrit || ecrit.phase !== "write") return;
  clearTimers(); ecrit.phase = "grade"; ecrit.timeout = timeout; ecrit.realDur = Math.round((Date.now()-ecrit.start)/1000);
  examFinish(); save(); render(); window.scrollTo({top:0});
}
function gradeEcrit(){
  const E = EPREUVES[ecrit.s.e]; const n = E.grille.filter((_,i)=>ecrit.checks[i]).length;
  const noteAuto = Math.round(n / E.grille.length * 200)/10;
  // auto-notation corrigée de l'écart mesuré avec les correcteurs fiables
  const bias = autoBias(), cut = bias && bias > 0 ? bias : 0;
  const note = Math.max(0, Math.round((noteAuto - cut)*10)/10);
  const mots = words(ecrit.text);
  const copy = {id:ecrit.cid, sid:sujetId(ecrit.s), e:ecrit.s.e, t:ecrit.s.t.slice(0,90), date:today(), mots, note, noteAuto, biasApplied:cut||0, dur:ecrit.realDur, durOff:Math.round(ecrit.dur/60), text:ecrit.text, papier:!!ecrit.papier, pages:(ecrit.photos||[]).length, lv:ecrit.lv||null, corr:[]};
  state.copies.push(copy);
  // le texte des copies anciennes est allégé pour ne pas saturer le stockage du téléphone
  state.copies = state.copies.slice(-60); state.copies.slice(0, -30).forEach(c=>{ if (c.text && !(c.corr||[]).length) c.text = ""; });
  if (ecrit.papier && ecrit.photos.length) pagesPut(copy.id, ecrit.photos).catch(()=>toast("Photos non enregistrées : mémoire insuffisante."));
  ecrit.note = note; ecrit.noteAuto = noteAuto; ecrit.cut = cut; ecrit.phase = "done"; addXP(50); markDay();
  const trk = PROGRAMME.find(t=>t.ecrit===ecrit.s.e); const tr = trk ? trk.k : null;
  if (ecrit.dur >= 3600) creditSeance("ecrit");
  creditSeance(tr);
  // une copie ne valide un niveau que si elle montre un vrai travail : texte suffisant, ou photos des pages en mode papier
  const minW = ecrit.dur >= 3600*2 ? 600 : ecrit.dur >= 3600 ? 350 : 150;
  const evidence = ecrit.papier ? (ecrit.photos||[]).length > 0 : mots >= minW;
  ecrit.noEvidence = !evidence;
  if (!evidence && (ecrit.lv || ecrit.ratt)){
    ecrit.verdict = "evidence";
  } else if (ecrit.lv && ecrit.redo){
    const ls = state.lv[ecrit.lv] || (state.lv[ecrit.lv] = {});
    if (note >= PASS_ECRIT){ delete ls.ecritRedo; copy.validated = true; ecrit.verdict = "redo-ok"; } else ecrit.verdict = "fail";
  } else if (ecrit.lv){
    if (note >= PASS_ECRIT) copy.validated = true;
    if (note >= PASS_ECRIT){ validateLevel(ecrit.lv, Math.min(20, Math.round(((state.lv[ecrit.lv].qcmNote||note)+note)/2*10)/10)); ecrit.verdict = "valid"; }
    else ecrit.verdict = "fail";
  }
  if (ecrit.ratt && evidence){ if (note >= PASS_ECRIT){ restoreMissed(ecrit.ratt); ecrit.verdict = "ratt-ok"; } else ecrit.verdict = "ratt-ko"; }
  save(); render(); window.scrollTo({top:0});
}

// ---------- Oral en conditions ----------
const GRILLE_ORAL = ["Introduction claire avec une problématique","Deux idées structurées, annoncées","Exemples précis et exacts","Ton posé, débit lent, regard vers le jury","Neutralité sur les sujets politiques","Conclusion avec ouverture","Réponse dans le temps imparti"];
function startOral(o){
  conditions({title:"Simulation d'oral · 2 questions", desc:"Pour chaque question : 2 minutes de préparation, puis 5 minutes de réponse à voix haute. Vous vous évaluez ensuite avec la grille du jury.", extra:"Parlez réellement à voix haute ; enregistrez-vous si possible avec un second appareil.",
    start: ()=>{ const qs = shuffle(ORAL.map((_,i)=>i)).slice(0,2); oralS = Object.assign({qs, j:0, phase:"prep", start:Date.now(), notes:"", checks:[{},{}]}, o||{}); examBegin({kind:"oral", title:"Oral", lv:(o&&o.lv)||null}); go("oral"); }});
}
function oralNext(){
  if (oralS.phase === "prep"){ oralS.phase = "rep"; oralS.start = Date.now(); }
  else if (oralS.j === 0){ oralS.j = 1; oralS.phase = "prep"; oralS.start = Date.now(); oralS.notes = ""; }
  else {
    examFinish();
    const sc = oralS.checks.map(c=>Object.values(c).filter(Boolean).length);
    const note = Math.round((sc[0]+sc[1])/2/GRILLE_ORAL.length*200)/10;
    oralS.phase = "done"; oralS.note = note; state.oral++; addXP(30); markDay();
    creditSeance("oral");
    if (oralS.lv){ if (note >= PASS_ECRIT){ validateLevel(oralS.lv, Math.min(20, Math.round(((state.lv[oralS.lv].qcmNote||note)+note)/2*10)/10)); oralS.verdict="valid"; } else oralS.verdict="fail"; }
    if (oralS.ratt){ if (note >= PASS_ECRIT){ restoreMissed(oralS.ratt); oralS.verdict="ratt-ok"; } else oralS.verdict="ratt-ko"; }
    save();
  }
  clearTimers(); render(); window.scrollTo({top:0});
}


// ---------- Correction des copies par un humain, avis d'une IA, échanges avec des formateurs ----------
// Aucune donnée ne passe par un serveur de l'appli : la copie voyage dans un lien (partie après #, jamais envoyée au site),
// le correcteur la note sur correction.html et renvoie un lien de retour que l'appli importe.
const QUALITES = [["formateur","Formateur ou enseignant"],["admis","Ancien admis ou fonctionnaire du corps visé"],["pro","Juriste ou professionnel du domaine"],["candidat","Autre candidat (correction croisée)"],["autre","Autre"]];
const FIABLES = ["formateur","admis","pro"];      // correcteurs pris en compte pour corriger l'auto-notation
const qualLabel = (k)=> (QUALITES.find(x=>x[0]===k)||["","Correcteur"])[1];

// --- encodage compact des liens (deflate + base64url) ---
const b64u = (bytes)=>{ let s = ""; const a = new Uint8Array(bytes); for (let i=0;i<a.length;i+=0x8000) s += String.fromCharCode.apply(null, a.subarray(i, i+0x8000)); return btoa(s).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,""); };
const unb64u = (s)=>{ s = s.replace(/-/g,"+").replace(/_/g,"/"); while (s.length % 4) s += "="; return Uint8Array.from(atob(s), c=>c.charCodeAt(0)); };
async function packData(obj){
  const raw = new TextEncoder().encode(JSON.stringify(obj));
  if (window.CompressionStream){ const buf = await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("deflate-raw"))).arrayBuffer(); return "z" + b64u(buf); }
  return "j" + b64u(raw);
}
async function unpackData(s){
  const kind = s[0], bytes = unb64u(s.slice(1));
  if (kind === "z"){ const buf = await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer(); return JSON.parse(new TextDecoder().decode(buf)); }
  return JSON.parse(new TextDecoder().decode(bytes));
}
const appBase = ()=> location.origin + location.pathname.replace(/[^/]*$/, "");

// --- photos des copies manuscrites (IndexedDB : trop lourdes pour le stockage ordinaire) ---
function idb(){ return new Promise((res, rej)=>{ const r = indexedDB.open("capena-copies", 1); r.onupgradeneeded = ()=>r.result.createObjectStore("pages"); r.onsuccess = ()=>res(r.result); r.onerror = ()=>rej(r.error); }); }
async function pagesPut(id, blobs){ const db = await idb(); return new Promise((res, rej)=>{ const t = db.transaction("pages","readwrite"); t.objectStore("pages").put(blobs, id); t.oncomplete = ()=>res(true); t.onerror = ()=>rej(t.error); }); }
async function pagesGet(id){ try { const db = await idb(); return await new Promise((res)=>{ const r = db.transaction("pages").objectStore("pages").get(id); r.onsuccess = ()=>res(r.result || []); r.onerror = ()=>res([]); }); } catch(e){ return []; } }
async function shrinkPhoto(file){
  const img = await new Promise((res, rej)=>{ const i = new Image(); i.onload = ()=>res(i); i.onerror = rej; i.src = URL.createObjectURL(file); });
  const k = Math.min(1, 1600 / Math.max(img.width, img.height));
  const c = document.createElement("canvas"); c.width = Math.round(img.width*k); c.height = Math.round(img.height*k);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height); URL.revokeObjectURL(img.src);
  return await new Promise(res=>c.toBlob(res, "image/jpeg", 0.72));
}

// --- copies ---
const copyById = (id)=> (state.copies||[]).find(c=>c.id===id);
const humanCorr = (c)=> (c.corr||[]).filter(x=>x.src==="humain");
const trustedCorr = (c)=> humanCorr(c).filter(x=>FIABLES.includes(x.qual));
// note retenue : dernière correction d'un correcteur fiable, sinon note d'auto-évaluation corrigée
function noteRetenue(c){ const t = trustedCorr(c); return t.length ? t[t.length-1].note : c.note; }
// écart moyen entre votre auto-notation et vos correcteurs fiables (5 dernières copies corrigées)
function autoBias(){
  const pairs = (state.copies||[]).filter(c=>c.noteAuto != null && trustedCorr(c).length).slice(-5).map(c=>c.noteAuto - trustedCorr(c).slice(-1)[0].note);
  if (pairs.length < 2) return null;
  return Math.round(pairs.reduce((a,b)=>a+b,0)/pairs.length*10)/10;
}
function copyStatus(c){
  if (trustedCorr(c).length || humanCorr(c).length) return ["Corrigée", "ok"];
  if (c.sent) return ["Envoyée, en attente", "cur"];
  if ((c.corr||[]).some(x=>x.src==="ia")) return ["Avis IA reçu", "cur"];
  return ["Auto-évaluée", ""];
}
// Indicateurs automatiques d'une copie tapée (pas une note : des signaux à vérifier)
function diagnostic(text, e){
  if (!text || words(text) < 40) return [];
  const out = [], paras = text.split(/\n\s*\n|\n/).map(x=>x.trim()).filter(Boolean);
  const sentences = text.split(/[.!?…]+\s/).map(x=>x.trim()).filter(x=>words(x) > 2);
  const intro = paras.slice(0, Math.max(2, Math.ceil(paras.length*0.2))).join(" ");
  const fin = paras.slice(-1)[0] || "";
  const longS = sentences.filter(x=>words(x) > 40).length;
  out.push([paras.length >= 5 ? "ok" : "warn", paras.length + " paragraphe(s)" + (paras.length < 5 ? " : une copie structurée en compte au moins 5 (introduction, parties, transitions, conclusion)." : ".")]);
  out.push([/\?/.test(intro) ? "ok" : "warn", /\?/.test(intro) ? "Une question figure dans l'introduction (problématique probable)." : "Aucune question dans l'introduction : la problématique est-elle posée ?"]);
  out.push([/(premi[eè]re partie|dans un premier temps|nous verrons|d'abord|ensuite|enfin|I\.|II\.)/i.test(intro) ? "ok" : "warn", /(premi[eè]re partie|dans un premier temps|nous verrons|d'abord|I\.)/i.test(intro) ? "Le plan semble annoncé dans l'introduction." : "Annonce du plan non repérée dans l'introduction."]);
  out.push([/(en d[ée]finitive|en conclusion|au total|au terme|ainsi|en somme)/i.test(fin) ? "ok" : "warn", /(en d[ée]finitive|en conclusion|au total|au terme|ainsi|en somme)/i.test(fin) ? "Le dernier paragraphe ressemble à une conclusion." : "La conclusion n'est pas clairement marquée."]);
  out.push([longS ? "warn" : "ok", longS ? longS + " phrase(s) de plus de 40 mots : à couper pour la clarté." : "Pas de phrase trop longue."]);
  const conn = (text.match(/\b(cependant|toutefois|néanmoins|en effet|par conséquent|ainsi|d'une part|d'autre part|en outre|de plus|or|donc|certes)\b/gi)||[]).length;
  out.push([conn >= 6 ? "ok" : "warn", conn + " connecteur(s) logique(s)" + (conn < 6 ? " : l'argumentation gagnerait à être articulée (cependant, en effet, par conséquent…)." : ".")]);
  const stop = new Set("le la les un une des de du d l et à au aux en dans par pour sur que qui quoi ne pas plus est sont il elle ils elles on se sa son ses leur leurs ce cet cette ces qu c s n y a été être avec comme mais ou où dont tout tous toute toutes très aussi si sans entre".split(" "));
  const freq = {}; for (const w of text.toLowerCase().match(/[a-zàâçéèêëîïôûùüÿœ]{4,}/g)||[]) if (!stop.has(w)) freq[w] = (freq[w]||0) + 1;
  const rep = Object.entries(freq).filter(([,n])=>n >= Math.max(6, words(text)/120)).sort((a,b)=>b[1]-a[1]).slice(0,4);
  if (rep.length) out.push(["warn", "Mots très répétés : " + rep.map(([w,n])=>w + " (" + n + ")").join(", ") + ". Variez le vocabulaire."]);
  return out;
}

// --- lien de correction ---
async function correctionLink(c){
  const s = SUJETS.find(x=>sujetId(x)===c.sid), E = EPREUVES[c.e];
  const p = state.profile;
  const data = {v:1, id:c.id, app:appBase(), cand:(p.prenoms||"").split(" ")[0] || "", ep:E.label, dur:c.durOff || E.duree, coef:E.coef, sujet: s ? s.t : c.t, plan: s && s.plan ? s.plan : null,
    grille:E.grille, text:c.text||"", papier:!!c.papier, pages:c.pages||0, date:c.date, mots:c.mots, temps:c.dur, noteAuto:c.noteAuto};
  return appBase() + "correction.html#d=" + await packData(data);
}
async function shareCopy(c, mentor){
  const url = await correctionLink(c);
  const E = EPREUVES[c.e];
  const msg = "Bonjour" + (mentor ? " " + mentor.nom : "") + ", pourriez-vous corriger ma copie de « " + E.label + " » (sujet : " + c.t + ") ? Le lien ouvre la copie, la grille du jury et un formulaire de correction ; à la fin, le bouton « Renvoyer la correction » me la retourne. Merci !" + (c.papier ? " Les pages de ma copie manuscrite suivent en photos." : "");
  c.sent = today(); if (mentor) c.sentTo = mentor.nom; save();
  const files = c.papier ? (await pagesGet(c.id)).map((b,i)=>new File([b], "copie-" + (i+1) + ".jpg", {type:"image/jpeg"})) : [];
  if (mentor && mentor.tel){
    location.href = "https://wa.me/" + mentor.tel.replace(/[^0-9]/g,"") + "?text=" + encodeURIComponent(msg + "\n" + url);
    if (files.length) toast("Envoyez ensuite les photos de la copie dans la même conversation (bouton « Partager les photos »).");
    return;
  }
  if (mentor && mentor.email){ location.href = "mailto:" + mentor.email + "?subject=" + encodeURIComponent("Correction de ma copie : " + E.label) + "&body=" + encodeURIComponent(msg + "\n\n" + url); return; }
  try {
    if (files.length && navigator.canShare && navigator.canShare({files})) { await navigator.share({title:"Correction de ma copie", text: msg + "\n" + url, files}); return; }
    if (navigator.share){ await navigator.share({title:"Correction de ma copie", text: msg, url}); return; }
  } catch(e){ if (e && e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(msg + "\n" + url); toast("Lien copié : collez-le dans WhatsApp ou un e-mail."); } catch(e){ prompt("Copiez ce lien :", url); }
}
async function sharePhotos(c){
  const files = (await pagesGet(c.id)).map((b,i)=>new File([b], "copie-" + (i+1) + ".jpg", {type:"image/jpeg"}));
  if (!files.length) return toast("Aucune photo pour cette copie.");
  try { if (navigator.canShare && navigator.canShare({files})) return await navigator.share({files, title:"Pages de ma copie"}); } catch(e){ if (e && e.name === "AbortError") return; }
  files.forEach((f,i)=>{ const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.append(a); a.click(); setTimeout(()=>a.remove(), 500); });
}

// --- avis d'une IA (Claude) : invite prête à coller, réponse recollée dans l'appli ---
function iaPrompt(c){
  const s = SUJETS.find(x=>sujetId(x)===c.sid), E = EPREUVES[c.e];
  return ["Tu es membre du jury d'un concours administratif de Côte d'Ivoire (" + (E.cycles || "ENA") + "). Corrige cette copie avec l'exigence d'un vrai jury, sans complaisance.",
    "", "ÉPREUVE : " + E.label + " (" + Math.round(E.duree/60*10)/10 + " h, coefficient " + E.coef + ")", "SUJET : " + (s ? s.t : c.t),
    "GRILLE DU JURY :", ...E.grille.map((g,i)=>(i+1) + ". " + g),
    "", "CONSIGNES DE CORRECTION :",
    "- Pour chaque critère de la grille : acquis, partiel ou non acquis, avec une justification qui cite la copie entre guillemets.",
    "- Relève les défauts de raisonnement : hors-sujet, problématique absente ou mal posée, plan déséquilibré, affirmations sans preuve, exemples imprécis.",
    "- Relève les fautes d'orthographe, de grammaire et de style en citant les passages exacts et en donnant la correction.",
    "- Réécris le paragraphe le plus faible pour montrer ce qui est attendu.",
    "- N'invente aucun fait, aucune date, aucun article de loi. Si la copie cite un fait que tu ne peux pas vérifier, écris « à vérifier ».",
    "- Termine par trois conseils concrets pour la prochaine copie, puis une ligne exactement au format : NOTE : x/20",
    "", "COPIE DU CANDIDAT (" + c.mots + " mots, rédigée en " + Math.round((c.dur||0)/60) + " minutes) :", "", c.text || "(copie manuscrite : je joins les photos des pages)"].join("\n");
}
async function askIA(c){
  const txt = iaPrompt(c);
  try { await navigator.clipboard.writeText(txt); toast("Demande copiée. Collez-la dans Claude" + (c.papier ? ", avec les photos de votre copie." : ".")); }
  catch(e){ download("demande-correction.txt", txt, "text/plain"); toast("Demande enregistrée dans un fichier : ouvrez-le et copiez son contenu dans Claude."); }
  window.open("https://claude.ai/new", "_blank", "noopener");
}

// --- import d'une correction reçue (lien #corr=…) ---
const INBOX = "capena.inbox";
function captureInbox(){
  const m = location.hash.match(/^#corr=(.+)$/);
  if (!m) return;
  try { const l = JSON.parse(localStorage.getItem(INBOX) || "[]"); l.push(m[1]); localStorage.setItem(INBOX, JSON.stringify(l)); } catch(e){}
  try { history.replaceState(null, "", location.pathname + location.search); } catch(e){}
}
async function processInbox(){
  let l = []; try { l = JSON.parse(localStorage.getItem(INBOX) || "[]"); } catch(e){}
  if (!l.length) return;
  localStorage.removeItem(INBOX);
  let last = null;
  for (const s of l){
    try { const d = await unpackData(s); if (addCorrection(d)) last = d.id; } catch(e){ toast("Lien de correction illisible : demandez au correcteur de le renvoyer en entier."); }
  }
  if (last && !state.exam){ copieView = last; go("copie"); }
}
function addCorrection(d, src){
  const c = copyById(d.id);
  if (!c){ toast("Correction reçue pour une copie absente de ce téléphone."); return false; }
  c.corr = c.corr || [];
  // une correction remplie sur ce même téléphone (ou ce navigateur) n'est pas une correction extérieure
  const self = k0(d);
  const k = src || (self ? "auto" : "humain");
  const str = (x, n)=> String(x == null ? "" : x).slice(0, n || 4000);
  const paras = {}; if (d.paras && typeof d.paras === "object") for (const i of Object.keys(d.paras).slice(0, 80)) if (/^\d+$/.test(i)) paras[i] = str(d.paras[i], 1500);
  d = {id:d.id, note:d.note, by:str(d.by, 80), qual: QUALITES.some(q=>q[0]===d.qual) || d.qual==="ia" ? d.qual : "autre", date: /^\d{4}-\d{2}-\d{2}$/.test(d.date||"") ? d.date : today(),
    crit: Array.isArray(d.crit) ? d.crit.slice(0, 20).map(x=>[0,1,2].includes(x) ? x : null) : [], forts:str(d.forts), raison:str(d.raison), style:str(d.style), conseils:str(d.conseils), paras, texte:str(d.texte, 20000)};
  if (self) toast("Cette correction a été remplie sur votre propre téléphone : elle est enregistrée comme auto-correction, sans effet sur la note retenue.");
  if (c.corr.some(x=>x.src===k && x.date===d.date && x.by===d.by && x.note===d.note)) { toast("Cette correction est déjà enregistrée."); return true; }
  c.corr.push({src:k, note:Math.max(0, Math.min(20, Number(d.note)||0)), by:d.by||"", qual:d.qual||"autre", date:d.date||today(), crit:d.crit||[], forts:d.forts||"", raison:d.raison||"", style:d.style||"", conseils:d.conseils||"", paras:d.paras||{}, texte:d.texte||""});
  // une copie qui avait validé un niveau et qu'un correcteur fiable juge insuffisante : écrit à refaire
  if (k === "humain" && FIABLES.includes(d.qual) && c.lv && c.validated && Number(d.note) < PASS_ECRIT){
    const s = state.lv[c.lv] || (state.lv[c.lv] = {}); s.ecritRedo = today();
    toast("Le correcteur juge la copie insuffisante (" + fr1(d.note) + "/20) : l'écrit de ce niveau est à refaire.");
  } else toast("Correction enregistrée : " + fr1(d.note) + "/20.");
  save();
  return true;
}

function k0(d){ return !!d.self || (!!d.dev && d.dev === devId()); }
function devId(){ try { let v = localStorage.getItem("capena.dev"); if (!v){ v = b64u(crypto.getRandomValues(new Uint8Array(9))); localStorage.setItem("capena.dev", v); } return v; } catch(e){ return ""; } }

// --- correcteurs, formateurs, mentors ---
function mentorPicker(onPick, purpose){
  const ms = state.mentors || [];
  return h("div",{class:"stack tight"},
    ms.length ? h("div",{class:"list"}, ms.map(m=>h("button",{class:"item",type:"button",onclick:()=>onPick(m)}, h("span",{class:"grow"}, m.nom, h("span",{class:"muted small block"}, qualLabel(m.qual) + (m.mat ? " · " + m.mat : ""))), h("span",{class:"meta"}, m.tel ? "WhatsApp" : m.email ? "E-mail" : "")))) : h("p",{class:"muted small"},"Aucun contact enregistré : ajoutez vos correcteurs et formateurs pour leur écrire en un geste."),
    h("div",{class:"row"},
      h("button",{class:"btn",type:"button",onclick:()=>onPick(null)}, purpose === "copie" ? "Partager le lien (autre application)" : "Partager (autre application)"),
      h("button",{class:"btn ghost",type:"button",onclick:()=>go("mentors")},"Gérer mes contacts")));
}
function vMentors(){
  const nom = h("input",{type:"text",placeholder:"Nom"}), tel = h("input",{type:"tel",class:"fld",placeholder:"WhatsApp avec indicatif, ex. 2250700000000"}), mail = h("input",{type:"email",class:"fld",placeholder:"E-mail (facultatif)"}), mat = h("input",{type:"text",placeholder:"Matières, ex. SOG, droit"});
  const qual = h("select",null, QUALITES.map(([v,l])=>h("option",{value:v}, l)));
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Échanges"), h("h1",null,"Mes correcteurs et formateurs")),
    h("p",{class:"muted"},"Les personnes à qui vous envoyez vos copies et vos questions : anciens admis, enseignants, juristes, formateurs, ou d'autres candidats pour une correction croisée. Leurs coordonnées restent dans votre téléphone."),
    (state.mentors||[]).length ? h("div",{class:"list"}, state.mentors.map(m=>h("div",{class:"item"}, h("span",{class:"grow"}, m.nom, h("span",{class:"muted small block"}, qualLabel(m.qual) + (m.mat ? " · " + m.mat : "") + (m.tel ? " · " + m.tel : "") + (m.email ? " · " + m.email : ""))),
      h("button",{class:"btn small ghost",type:"button",onclick:()=>{ state.mentors = state.mentors.filter(x=>x.id!==m.id); save(); render(); }},"Retirer")))) : null,
    card("stack", h("h2",null,"Ajouter un contact"), h("div",{class:"grid2"},
      h("label",{class:"field"}, h("span",{class:"lbl"},"Nom"), nom), h("label",{class:"field"}, h("span",{class:"lbl"},"Qualité"), qual),
      h("label",{class:"field"}, h("span",{class:"lbl"},"WhatsApp"), tel), h("label",{class:"field"}, h("span",{class:"lbl"},"E-mail"), mail), h("label",{class:"field"}, h("span",{class:"lbl"},"Matières"), mat)),
      h("button",{class:"btn primary",type:"button",onclick:()=>{ if (!nom.value.trim()) return toast("Indiquez au moins un nom."); if (!tel.value.trim() && !mail.value.trim()) return toast("Indiquez un numéro WhatsApp ou un e-mail.");
        state.mentors = (state.mentors||[]).concat([{id:"m"+Date.now(), nom:nom.value.trim(), qual:qual.value, tel:tel.value.trim(), email:mail.value.trim(), mat:mat.value.trim()}]); save(); toast("Contact ajouté."); render(); }},"Ajouter")),
    card("stack soft", h("h2",null,"Où trouver des correcteurs ?"),
      h("ul",{class:"pts"},
        h("li",null,"Anciens admis du concours visé et fonctionnaires du corps : ce sont eux qui connaissent le mieux les attentes."),
        h("li",null,"Enseignants de lettres, de droit ou d'économie de votre entourage, pour la méthode et la langue."),
        h("li",null,"D'autres candidats : la correction croisée (vous corrigez sa copie, il corrige la vôtre avec la grille du jury) fait progresser les deux. Les associations de jeunesse et les groupes d'étude sont un bon point de départ."),
        h("li",null,"Les cours en ligne de l'ENA : en 2026, une plateforme permettait de poser des questions aux formateurs à partir du 11 mai (espace candidat sur ena.ci).")),
      h("p",{class:"muted small"},"Seules les corrections d'un formateur, d'un ancien admis ou d'un professionnel servent à recalibrer votre auto-notation et peuvent exiger de refaire un écrit.")));
}

// --- questions aux formateurs ---
let questionCtx = null;
function askQuestion(ctx){ questionCtx = ctx; go("question"); }
function ctxText(ctx){
  if (!ctx) return "";
  if (ctx.type === "qcm") return "Question de QCM (" + ctx.mat + ") : « " + ctx.q + " »\nRéponse attendue : " + ctx.rep + (ctx.mine ? "\nMa réponse : " + ctx.mine : "") + (ctx.e ? "\nExplication de l'appli : " + ctx.e : "");
  if (ctx.type === "lecon") return "Leçon : « " + ctx.titre + " » (" + ctx.mat + ", niveau " + ctx.niv + ")";
  if (ctx.type === "copie") return "Ma copie de " + ctx.ep + " sur le sujet : « " + ctx.sujet + " »";
  return "";
}
function vQuestion(){
  const ctx = questionCtx;
  const ta = h("textarea",{rows:"5",placeholder:"Votre question, le plus précisément possible : ce que vous ne comprenez pas, ce que vous avez déjà compris, l'exemple qui vous pose problème."});
  const full = ()=> (ctxText(ctx) ? ctxText(ctx) + "\n\n" : "") + "Ma question : " + ta.value.trim();
  const record = (dest)=>{ const q = {id:"q"+Date.now(), date:today(), ctx, texte:ta.value.trim(), dest, rep:""}; state.questions = (state.questions||[]).concat([q]).slice(-100); save(); return q; };
  const check = ()=>{ if (ta.value.trim().length < 10){ toast("Écrivez votre question (au moins une phrase)."); return false; } return true; };
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Échanges"), h("h1",null,"Poser une question")),
    ctx ? card("soft", h("p",{class:"small",style:"white-space:pre-line"}, ctxText(ctx))) : null,
    ta,
    card("stack", h("h2",null,"À un formateur ou un correcteur"),
      mentorPicker(async(m)=>{ if (!check()) return; record(m ? m.nom : "partage");
        const msg = "Bonjour" + (m ? " " + m.nom : "") + ", je prépare un concours administratif et j'ai une question.\n\n" + full();
        if (m && m.tel) location.href = "https://wa.me/" + m.tel.replace(/[^0-9]/g,"") + "?text=" + encodeURIComponent(msg);
        else if (m && m.email) location.href = "mailto:" + m.email + "?subject=" + encodeURIComponent("Question de préparation au concours") + "&body=" + encodeURIComponent(msg);
        else { try { await navigator.share({text: msg}); } catch(e){ try { await navigator.clipboard.writeText(msg); toast("Question copiée."); } catch(_){} } }
        toast("Question enregistrée dans « Mes questions » : notez-y la réponse quand vous la recevez."); })),
    card("stack", h("h2",null,"À Claude (réponse immédiate)"),
      h("p",{class:"muted small"},"L'appli copie votre question avec son contexte et ouvre Claude : collez-la. Une IA peut se tromper : vérifiez sur le cours ou auprès d'un formateur toute réponse qui contredit la leçon."),
      h("button",{class:"btn",type:"button",onclick:async()=>{ if (!check()) return; record("Claude");
        const txt = "Je prépare un concours administratif de Côte d'Ivoire. Explique-moi clairement, avec un exemple, et signale « je ne peux pas confirmer » pour tout fait que tu ne peux pas vérifier.\n\n" + full();
        try { await navigator.clipboard.writeText(txt); toast("Question copiée : collez-la dans Claude."); } catch(e){}
        window.open("https://claude.ai/new", "_blank", "noopener"); }},"Copier et ouvrir Claude")));
}
function vQuestions(){
  const qs = (state.questions||[]).slice().reverse();
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Échanges"), h("h1",null,"Mes questions")),
    h("p",{class:"muted"},"Notez la réponse reçue : elle s'affiche ensuite dans la leçon concernée, à côté de votre fiche."),
    h("button",{class:"btn primary",type:"button",onclick:()=>askQuestion(null)},"Nouvelle question"),
    qs.length ? qs.map(q=>{ const ta = h("textarea",{rows:"3",placeholder:"Réponse reçue"}); ta.value = q.rep || "";
      return card("stack tight", h("div",{class:"row spread"}, h("span",{class:"muted small"}, frDate(q.date) + " · à " + q.dest), h("span",{class:"pill " + (q.rep ? "ok" : "cur")}, q.rep ? "Répondue" : "En attente")),
        q.ctx ? h("p",{class:"muted small"}, ctxText(q.ctx).split("\n")[0]) : null, h("p",null, h("b",null, q.texte)), ta,
        h("button",{class:"btn small",type:"button",onclick:()=>{ q.rep = ta.value.trim(); save(); toast("Réponse enregistrée."); render(); }},"Enregistrer la réponse")); }) : h("p",{class:"muted"},"Aucune question pour l'instant."));
}
// réponses reçues sur une leçon : affichées dans la leçon
function lessonNotes(lvId){
  const qs = (state.questions||[]).filter(q=>q.rep && q.ctx && q.ctx.lv === lvId);
  return qs.length ? card("stack tight soft", h("h3",null,"Mes questions sur ce niveau"), qs.map(q=>h("div",null, h("p",{class:"small"}, h("b",null, q.texte)), h("p",{class:"small"}, "Réponse (" + q.dest + ") : " + q.rep)))) : null;
}

// --- écrans des copies ---
let copieView = null;
function vCopies(){
  const cs = (state.copies||[]).slice().reverse(), bias = autoBias();
  const redo = LEVELS.filter(lv=>lvState(lv.id).ecritRedo && activeTracks().includes(lv.track));
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Écrits"), h("h1",null,"Mes copies et corrections")),
    card("stack tight",
      h("p",null,"Faites corriger vos copies par un formateur, un ancien admis ou un autre candidat : l'appli leur envoie un lien qui contient la copie, le sujet et la grille du jury ; ils vous renvoient leur note et leurs remarques en un geste."),
      bias != null ? h("p",{class:"box" + (bias > 1 ? " warn" : "")}, "Écart entre votre auto-notation et vos correcteurs : " + (bias > 0 ? "+" : "") + fr1(bias) + " point(s). " + (bias > 1 ? "Vous vous surnotez : l'appli retire désormais " + fr1(bias) + " point(s) à vos auto-évaluations." : "Votre auto-notation est fiable.")) : h("p",{class:"muted small"},"Dès que deux copies auront été corrigées par un formateur, un ancien admis ou un professionnel, l'appli mesurera l'écart avec votre auto-notation et le corrigera."),
      h("div",{class:"row"}, h("button",{class:"btn",type:"button",onclick:()=>go("mentors")},"Mes correcteurs"), h("button",{class:"btn",type:"button",onclick:()=>go("questions")},"Mes questions"))),
    redo.length ? card("stack warnc", h("h2",null, redo.length + " écrit(s) à refaire"), redo.map(lv=>h("button",{class:"item",type:"button",onclick:()=>redoEcrit(lv)}, h("span",{class:"grow"}, lv.t, h("span",{class:"muted small block"}, TRACKS[lv.track].court + " · copie jugée insuffisante par un correcteur")), h("span",{class:"meta"},"Refaire")))) : null,
    cs.length ? h("div",{class:"list"}, cs.map(c=>{ const st = copyStatus(c); return h("button",{class:"item",type:"button",onclick:()=>{ copieView = c.id || null; if (!c.id) return toast("Copie antérieure à cette version : son texte n'a pas été conservé."); go("copie"); }},
      h("span",{class:"grow"}, (EPREUVES[c.e]||{label:c.e}).label, h("span",{class:"muted small block"}, frDate(c.date) + " · " + c.t)),
      h("span",{class:"right"}, h("b",null, fr1(noteRetenue(c)) + "/20"), h("span",{class:"pill " + st[1] + " block"}, st[0]))); })) : h("p",{class:"muted"},"Aucune copie pour l'instant : les copies se font dans le parcours (matières d'écrit) ou dans Entraînement."));
}
function redoEcrit(lv){
  const t = TRACKS[lv.track], s = pickSujet(t.ecrit); if (!s) return toast("Aucun sujet disponible.");
  const nd = ecritNeeded(lv); avecLecon(lv, "copie à refaire", ()=>startEcrit(s, {lv:lv.id, redo:true, dur: nd ? nd.dur : EPREUVES[t.ecrit].duree*60}));
}
function vCopie(){
  const c = copyById(copieView); if (!c) return vCopies();
  const E = EPREUVES[c.e], s = SUJETS.find(x=>sujetId(x)===c.sid), st = copyStatus(c);
  const gal = h("div",{class:"pages"});
  if (c.papier) pagesGet(c.id).then(bs=>{ gal.replaceChildren(...bs.map((b,i)=>h("a",{href:URL.createObjectURL(b),target:"_blank",rel:"noopener"}, h("img",{src:URL.createObjectURL(b),alt:"Page " + (i+1) + " de la copie"})))); if (!bs.length) gal.replaceChildren(h("p",{class:"muted small"},"Pas de photo enregistrée.")); });
  const paste = h("textarea",{rows:"4",placeholder:"Collez ici la réponse complète de Claude (elle doit se terminer par « NOTE : x/20 »)"});
  const link = h("input",{type:"text",placeholder:"…ou collez le lien de correction reçu"});
  const man = {note:h("input",{type:"number",min:"0",max:"20",step:"0.5",class:"fld",placeholder:"Note /20"}), by:h("input",{type:"text",placeholder:"Nom du correcteur"}), qual:h("select",null, QUALITES.map(([v,l])=>h("option",{value:v}, l))), rem:h("textarea",{rows:"3",placeholder:"Remarques du correcteur"})};
  const diag = c.text ? diagnostic(c.text, c.e) : [];
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"}, E.label + " · " + frDate(c.date)), h("h1",{class:"h-l"}, c.t)),
    card("stack tight", h("div",{class:"row spread"}, h("span",{class:"pill " + st[1]}, st[0]), h("b",null,"Note retenue : " + fr1(noteRetenue(c)) + "/20")),
      h("p",{class:"muted small"}, "Auto-évaluation : " + fr1(c.noteAuto != null ? c.noteAuto : c.note) + "/20" + (c.biasApplied ? " (−" + fr1(c.biasApplied) + " pour l'écart mesuré : " + fr1(c.note) + "/20)" : "") + " · " + (c.papier ? "copie manuscrite, " + (c.pages||0) + " page(s)" : c.mots + " mots") + " · " + Math.round((c.dur||0)/60) + " min")),
    (c.corr||[]).slice().reverse().map(x=>corrCard(c, x)),
    card("stack", h("h2",null,"Faire corriger cette copie"),
      h("p",{class:"muted small"},"Le lien contient la copie, le sujet, le plan indicatif et la grille. Il n'est pas envoyé au site de l'appli : seul votre correcteur le reçoit."),
      mentorPicker((m)=>shareCopy(c, m), "copie"),
      c.papier ? h("button",{class:"btn ghost",type:"button",onclick:()=>sharePhotos(c)},"Partager les photos de la copie") : null),
    card("stack", h("h2",null,"Avis immédiat de Claude"),
      h("p",{class:"muted small"},"L'appli prépare une demande de correction stricte (grille du jury, citations de votre copie, défauts de raisonnement, fautes, paragraphe réécrit, note). Collez-la dans Claude" + (c.papier ? " avec les photos des pages" : "") + ", puis recollez sa réponse ici. Cet avis aide à progresser ; il ne remplace pas un correcteur humain et ne modifie pas la note retenue."),
      h("button",{class:"btn",type:"button",onclick:()=>askIA(c)},"Copier la demande et ouvrir Claude"),
      paste, h("button",{class:"btn small",type:"button",onclick:()=>{ const t = paste.value.trim(); const m = t.match(/NOTE\s*(?:GLOBALE|FINALE)?\s*:\s*(\d{1,2}(?:[.,]\d+)?)\s*\/\s*20/i); if (!m) return toast("Note introuvable : la réponse doit contenir « NOTE : x/20 »."); addCorrection({id:c.id, note:Number(m[1].replace(",",".")), by:"Claude (IA)", qual:"ia", date:today(), texte:t}, "ia"); render(); }},"Enregistrer l'avis de Claude")),
    card("stack", h("h2",null,"Saisir une correction reçue"),
      link, h("button",{class:"btn small",type:"button",onclick:async()=>{ const m = link.value.match(/#corr=([A-Za-z0-9_-]+)/); if (!m) return toast("Lien de correction non reconnu."); try { addCorrection(await unpackData(m[1])); render(); } catch(e){ toast("Lien illisible."); } }},"Importer le lien"),
      h("p",{class:"muted small"},"Correction sur papier ou par message : saisissez-la vous-même."),
      h("div",{class:"grid2"}, h("label",{class:"field"}, h("span",{class:"lbl"},"Note"), man.note), h("label",{class:"field"}, h("span",{class:"lbl"},"Correcteur"), man.by), h("label",{class:"field"}, h("span",{class:"lbl"},"Qualité"), man.qual)), man.rem,
      h("button",{class:"btn small",type:"button",onclick:()=>{ const n = Number(man.note.value); if (man.note.value === "" || n < 0 || n > 20) return toast("Note entre 0 et 20."); addCorrection({id:c.id, note:n, by:man.by.value.trim(), qual:man.qual.value, date:today(), conseils:man.rem.value.trim()}); render(); }},"Enregistrer")),
    diag.length ? card("stack", h("h2",null,"Indicateurs automatiques"), h("p",{class:"muted small"},"Signaux calculés sur le texte : ils ne remplacent pas une correction."), h("ul",{class:"pts"}, diag.map(([k,t])=>h("li",{class:k==="ok"?"good":"bad"}, t)))) : null,
    card("stack read", h("h3",null,"Sujet"), h("p",{class:"sujet"}, s ? s.t : c.t), c.text ? h("div",{class:"reading"}, c.text) : gal),
    s && s.plan ? card("stack read", h("h3",null,"Plan indicatif"), blocks(s.plan.map(p=>"- "+p))) : null,
    h("button",{class:"btn ghost",type:"button",onclick:()=>askQuestion({type:"copie", ep:E.label, sujet: s ? s.t : c.t})},"Poser une question sur ce sujet"));
}
function corrCard(c, x){
  const E = EPREUVES[c.e], lab = ["Non acquis","Partiel","Acquis"];
  return card("stack tight corr",
    h("div",{class:"row spread"}, h("h2",null, x.src==="ia" ? "Avis de Claude (IA)" : x.src==="auto" ? "Auto-correction (remplie sur ce téléphone)" : "Correction de " + (x.by || "votre correcteur")), h("b",{class:"big-n"}, fr1(x.note) + "/20")),
    h("p",{class:"muted small"}, (x.src==="ia" || x.src==="auto" ? "Indicatif, non pris en compte dans la note retenue" : qualLabel(x.qual)) + " · " + frDate(x.date)),
    x.crit && x.crit.length ? h("div",{class:"eplist"}, E.grille.map((g,i)=>h("div",{class:"eprow"}, h("span",{class:"grow small"}, g), h("span",{class:"pill " + (["late","cur","ok"][x.crit[i]]||"")}, lab[x.crit[i]] || "—")))) : null,
    x.forts ? h("p",null, h("b",null,"Points forts : "), x.forts) : null,
    x.raison ? h("p",null, h("b",null,"Raisonnement et plan : "), x.raison) : null,
    x.style ? h("p",null, h("b",null,"Style et langue : "), x.style) : null,
    x.conseils ? h("p",null, h("b",null,"Conseils : "), x.conseils) : null,
    x.paras && Object.keys(x.paras).length && c.text ? h("details",null, h("summary",null,"Remarques paragraphe par paragraphe (" + Object.keys(x.paras).length + ")"),
      c.text.split(/\n\s*\n|\n/).map(p=>p.trim()).filter(Boolean).map((p,i)=>x.paras[i] ? h("div",{class:"pcom"}, h("p",{class:"small muted"}, "§" + (i+1) + " « " + p.slice(0,120) + (p.length>120?"…":"") + " »"), h("p",{class:"small"}, "→ " + x.paras[i])) : null)) : null,
    x.texte ? h("details",null, h("summary",null,"Réponse complète"), h("div",{class:"reading small"}, x.texte)) : null);
}


// ---------- Anciens sujets : dépôt de fichiers (images, PDF, Word) ----------
// Les fichiers restent dans l'appareil (IndexedDB). Pour enrichir les cours, ils sont partagés vers le dossier
// Google Drive de mise à jour, que la production de nuit lit : elle transcrit les énoncés, les ajoute à la banque
// de sujets et s'en sert pour les leçons et les exercices. content/annales_index.json liste les fichiers traités.
const ANN_DRIVE = "https://drive.google.com/drive/folders/14fMAuS7_sm3onbo5agp_MZThDgsqni-l";
const ANN_MAX = 25 * 1024 * 1024;
const ANN_ACCEPT = "image/*,.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";
let ANN_INDEX = null;
function annDb(){ return new Promise((res, rej)=>{ const r = indexedDB.open("capena-annales", 1); r.onupgradeneeded = ()=>r.result.createObjectStore("files"); r.onsuccess = ()=>res(r.result); r.onerror = ()=>rej(r.error); }); }
async function annPut(id, blob){ const db = await annDb(); return new Promise((res, rej)=>{ const t = db.transaction("files","readwrite"); t.objectStore("files").put(blob, id); t.oncomplete = ()=>res(true); t.onerror = ()=>rej(t.error); }); }
async function annGet(id){ try { const db = await annDb(); return await new Promise((res)=>{ const r = db.transaction("files").objectStore("files").get(id); r.onsuccess = ()=>res(r.result || null); r.onerror = ()=>res(null); }); } catch(e){ return null; } }
async function annDel(id){ try { const db = await annDb(); await new Promise((res)=>{ const t = db.transaction("files","readwrite"); t.objectStore("files").delete(id); t.oncomplete = res; t.onerror = res; }); } catch(e){} }
async function annLoadIndex(){
  if (ANN_INDEX) return ANN_INDEX;
  try { ANN_INDEX = await fetch("content/annales_index.json", {cache:"no-cache"}).then(r=>{ if (!r.ok) throw 0; return r.json(); }); } catch(e){ ANN_INDEX = {traites:[]}; }
  return ANN_INDEX;
}
const annSlug = (s)=> String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^A-Za-z0-9.]+/g,"-").replace(/^-+|-+$/g,"");
// Nom du fichier envoyé : il porte le concours, l'année et l'épreuve, que la production de nuit relit
function annNom(a){ const c = concoursById(a.concours); return [annSlug(c ? (c.court||c.nom) : "concours"), a.annee || "annee-inconnue", a.epreuve || "epreuve-inconnue", annSlug(a.name)].join("_"); }
function annRecu(a){ const l = (ANN_INDEX && ANN_INDEX.recus) || []; return l.includes(annNom(a)); }
function annTraite(a){ const l = (ANN_INDEX && ANN_INDEX.traites) || []; return l.find(x=>x.fichier === annNom(a)) || null; }
async function annAjouter(files, meta){
  state.annales = state.annales || [];
  let n = 0;
  for (const f of files){
    if (f.size > ANN_MAX){ toast("« " + f.name + " » dépasse 25 Mo : non ajouté."); continue; }
    const id = "a" + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
    try { await annPut(id, f); } catch(e){ toast("Mémoire du téléphone insuffisante pour « " + f.name + " »."); continue; }
    state.annales.push(Object.assign({id, name:f.name, type:f.type || "", size:f.size, added:today(), envoye:null}, meta));
    n++;
  }
  save(); if (n) toast(n + " fichier" + (n>1?"s":"") + " ajouté" + (n>1?"s":"") + ".");
  render();
}
// Envoi par lots de 10 : un partage de dizaines de fichiers d'un coup échoue souvent sans prévenir
const ANN_LOT = 10;
async function annEnvoyer(all){
  const list = all.slice(0, ANN_LOT);
  const files = [];
  for (const a of list){ const b = await annGet(a.id); if (b) files.push(new File([b], annNom(a), {type: a.type || b.type || "application/octet-stream"})); }
  if (!files.length) return toast("Fichiers introuvables sur cet appareil.");
  if (navigator.canShare && navigator.canShare({files})){
    try {
      await navigator.share({files, title:"Anciens sujets Cap ENA", text:"À enregistrer dans le dossier Google Drive « Cap ENA - Anciens sujets »."});
      for (const a of list) a.envoye = today(); save(); render();
      toast(list.length + " fichier(s) partagé(s). Vérifiez dans Google Drive qu'ils sont bien dans le dossier « Cap ENA - Anciens sujets »." + (all.length > list.length ? " Puis envoyez le lot suivant." : ""));
    } catch(e){ if (e && e.name !== "AbortError") toast("Partage impossible : utilisez « Ouvrir le dossier Drive »."); }
    return;
  }
  // ordinateur sans partage de fichiers : téléchargement, puis dépôt dans le dossier Drive
  for (const f of files){ const u = URL.createObjectURL(f); const x = h("a",{href:u,download:f.name}); document.body.append(x); x.click(); x.remove(); setTimeout(()=>URL.revokeObjectURL(u), 4000); }
  for (const a of list) a.envoye = today(); save(); render();
  window.open(ANN_DRIVE, "_blank", "noopener");
  toast("Fichiers téléchargés : glissez-les dans le dossier Drive qui vient de s'ouvrir.");
}
async function annOuvrir(a){ const b = await annGet(a.id); if (!b) return toast("Fichier introuvable sur cet appareil."); const u = URL.createObjectURL(b); window.open(u, "_blank", "noopener"); setTimeout(()=>URL.revokeObjectURL(u), 60000); }
function annStats(){ const l = state.annales || []; return {n:l.length, env:l.filter(a=>annRecu(a) || annTraite(a)).length, ok:l.filter(a=>annTraite(a)).length}; }
function annalesCard(){
  const s = annStats();
  return card("stack", h("h2",null,"Anciens sujets"),
    h("p",{class:"muted small"}, s.n ? s.n + " fichier" + (s.n>1?"s":"") + " déposé" + (s.n>1?"s":"") + " · " + s.env + " reçu" + (s.env>1?"s":"") + " dans le dossier Drive · " + s.ok + " intégré" + (s.ok>1?"s":"") + " aux cours." : "Déposez vos anciens sujets (photos, PDF, Word) : ils serviront à enrichir les cours, les exercices et la banque de sujets d'écrit."),
    h("button",{class:"btn",type:"button",onclick:()=>go("annales")},"Mes anciens sujets"));
}
function vAnnales(){
  state.annales = state.annales || [];
  annLoadIndex().then(()=>{ if (view === "annales" && !vAnnales.ok){ vAnnales.ok = true; render(); } });
  const tracks = PROGRAMME.filter(t=>activeTracks().includes(t.k));
  const fAnnee = h("input",{type:"number",min:"1990",max:"2030",placeholder:"Année (ex. 2019)",class:"fld"});
  const fEp = h("select",{class:"fld","aria-label":"Épreuve"}, h("option",{value:""},"Épreuve : plusieurs ou non précisée"), tracks.map(t=>h("option",{value:t.k}, t.court)));
  const fCo = h("select",{class:"fld","aria-label":"Concours"}, myConcours().map(c=>h("option",{value:c.id}, c.court || c.nom)), h("option",{value:""},"Autre concours"));
  const fFile = h("input",{type:"file",multiple:true,accept:ANN_ACCEPT,class:"fld"});
  const list = state.annales.slice().reverse();
  // à envoyer : jamais partagés, ou partagés mais absents du dossier lors d'une vérification postérieure au partage
  const verif = (ANN_INDEX && ANN_INDEX.verifie) || "";
  const aEnvoyer = state.annales.filter(a=>!annRecu(a) && !annTraite(a) && (!a.envoye || (verif && verif > a.envoye))).sort((x,y)=>(x.envoye?1:0)-(y.envoye?1:0));
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Entraînement"), h("h1",null,"Anciens sujets et liens")),
    card("stack",
      h("h2",null,"Ajouter des fichiers"),
      h("p",{class:"muted small"},"Photos, PDF ou Word (25 Mo au plus par fichier). Indiquez l'année et l'épreuve : elles aident à classer le sujet. Les fichiers restent dans cet appareil tant que vous ne les envoyez pas."),
      h("div",{class:"grid2"}, fAnnee, fEp), fCo, fFile,
      h("button",{class:"btn primary",type:"button",onclick:()=>{ const fs = [...(fFile.files||[])]; if (!fs.length) return toast("Choisissez au moins un fichier."); annAjouter(fs, {annee:(fAnnee.value||"").trim(), epreuve:fEp.value, concours:fCo.value}); }},"Ajouter")),
    card("stack tight soft",
      h("h2",null,"Comment vos sujets enrichissent l'appli"),
      h("ul",{class:"pts small"},
        h("li",null,"1. Touchez « Envoyer pour la mise à jour » puis choisissez Google Drive et le dossier « Cap ENA - Anciens sujets » (sur ordinateur, les fichiers se téléchargent et le dossier s'ouvre : glissez-les dedans)."),
        h("li",null,"2. Chaque nuit, la mise à jour lit les nouveaux fichiers, transcrit les énoncés et les ajoute à la banque de sujets d'écrit, avec un plan corrigé rédigé pour l'appli."),
        h("li",null,"3. Elle repère les thèmes et les types de questions qui reviennent, puis renforce les leçons et les exercices des niveaux concernés."),
        h("li",null,"4. Un fichier traité apparaît ici comme « Intégré ».")),
      h("p",{class:"muted small"},"Le dossier Drive appartient au compte de l'administrateur de l'appli. Les corrigés rédigés par des centres de préparation ne sont pas recopiés : seuls les énoncés officiels sont repris."),
      h("div",{class:"row"},
        h("button",{class:"btn primary",type:"button",disabled:!aEnvoyer.length||null,onclick:()=>annEnvoyer(aEnvoyer)}, aEnvoyer.length ? "Envoyer " + Math.min(ANN_LOT, aEnvoyer.length) + " fichier(s) (" + aEnvoyer.length + " à envoyer)" : "Tout est reçu"),
        h("a",{class:"btn ghost",href:ANN_DRIVE,target:"_blank",rel:"noopener"},"Ouvrir le dossier Drive"))),
    list.length ? card("stack", h("h2",null, list.length + " fichier" + (list.length>1?"s":"")),
      h("div",{class:"list"}, list.map(a=>{
        const t = annTraite(a), c = concoursById(a.concours);
        const st = t ? ["Intégré","ok"] : annRecu(a) ? ["Reçu dans le dossier, traitement à venir","cur"] : a.envoye ? ["Partagé le " + frDate(a.envoye) + ", pas encore reçu dans le dossier","late"] : ["Pas encore envoyé",""];
        return h("div",{class:"item"},
          h("span",{class:"grow"}, h("b",null, a.name),
            h("span",{class:"muted small block"}, [c ? (c.court||c.nom) : null, a.annee || null, a.epreuve && TRACKS[a.epreuve] ? TRACKS[a.epreuve].court : null, Math.max(1, Math.round(a.size/1024)) + " Ko"].filter(Boolean).join(" · ")),
            h("span",{class:"pill " + st[1]}, st[0]),
            t && t.resultat ? h("span",{class:"muted small block"}, t.resultat) : null),
          h("button",{class:"link",type:"button",onclick:()=>annOuvrir(a)},"Ouvrir"),
          a.envoye && !t ? h("button",{class:"link",type:"button",onclick:()=>annEnvoyer([a])},"Renvoyer") : null,
          h("button",{class:"link",type:"button",onclick:async()=>{ await annDel(a.id); state.annales = state.annales.filter(x=>x.id!==a.id); save(); render(); }},"Retirer"));
      }))) : null,
    liensCard(),
    h("p",{class:"note"},"Les fichiers ne font pas partie de la sauvegarde envoyée vers un autre appareil : seule leur liste y figure. Gardez vos originaux.")
  );
}

// ---------- Liens à suivre (sites, pages Facebook) ----------
// Les mises à jour lisent le document Google « Cap ENA - Liens à suivre » : l'appli prépare les liens,
// les copie et ouvre le document, où il suffit de coller.
const LIENS_DOC = "https://docs.google.com/document/d/1P1Qm3v6iQbXvqjuz2RGYrqmnipBP-81qsUo-1ivHu78/edit";
function lienValide(u){ try { const x = new URL(u); return /^https?:$/.test(x.protocol) && x.hostname.includes("."); } catch(e){ return false; } }
async function liensTransmettre(list){
  const txt = list.map(l=>l.u + (l.note ? " : " + l.note : "")).join("\n");
  let ok = false;
  try { await navigator.clipboard.writeText(txt); ok = true; } catch(e){}
  for (const l of list) l.envoye = today(); save(); render();
  window.open(LIENS_DOC, "_blank", "noopener");
  toast(ok ? "Liens copiés : collez-les sous « LIENS » dans le document qui s'ouvre." : "Copie impossible : recopiez les liens affichés dans le document.");
}
function liensCard(){
  state.liens = state.liens || [];
  const fu = h("input",{type:"url",class:"fld",placeholder:"Adresse (https://…)",autocomplete:"off"});
  const fn = h("input",{type:"text",class:"fld",placeholder:"Note (facultatif) : ce qu'on y trouve"});
  const att = state.liens.filter(l=>!l.envoye);
  return card("stack",
    h("h2",null,"Sites et pages à suivre"),
    h("p",{class:"muted small"},"Ajoutez l'adresse d'un site ou d'une page Facebook utile (communiqués, annales, méthodes, actualité des concours). La veille, la production de nuit et les compléments de l'après-midi visitent ces liens à chaque passage."),
    fu, fn,
    h("button",{class:"btn",type:"button",onclick:()=>{ let u = fu.value.trim(); if (u && !/^https?:\/\//i.test(u)) u = "https://" + u; if (!lienValide(u)) return toast("Adresse invalide."); if (state.liens.some(l=>l.u===u)) return toast("Ce lien est déjà dans la liste."); state.liens.push({u, note:fn.value.trim(), added:today(), envoye:null}); save(); render(); }},"Ajouter le lien"),
    state.liens.length ? h("div",{class:"list"}, state.liens.slice().reverse().map(l=>h("div",{class:"item"},
      h("span",{class:"grow"}, h("b",{class:"small"}, l.u), l.note ? h("span",{class:"muted small block"}, l.note) : null, h("span",{class:"pill " + (l.envoye ? "ok" : "")}, l.envoye ? "Transmis le " + frDate(l.envoye) : "À transmettre")),
      h("button",{class:"link",type:"button",onclick:()=>{ state.liens = state.liens.filter(x=>x!==l); save(); render(); }},"Retirer")))) : null,
    h("div",{class:"row"},
      h("button",{class:"btn primary",type:"button",disabled:!att.length||null,onclick:()=>liensTransmettre(att)}, att.length ? "Transmettre (" + att.length + ")" : "Tout est transmis"),
      h("a",{class:"btn ghost",href:LIENS_DOC,target:"_blank",rel:"noopener"},"Ouvrir le document")),
    h("p",{class:"muted small"},"Une information n'entre dans l'appli que si elle est confirmée par une page réellement lue. Beaucoup de pages Facebook demandent une connexion et peuvent rester illisibles pour les mises à jour : dans ce cas, elles servent seulement de piste de recherche."));
}


// ---------- Analyse du jour : enjeux contemporains (champ "analyses" des packs, publiée par la veille du matin) ----------
let ANALYSES = [];
function analyseDuJour(){
  const td = today(), lu = state.analysesLues || {};
  const dispo = ANALYSES.filter(a=>a.date <= td).sort((a,b)=>a.date<b.date?1:-1);
  return dispo.find(a=>a.date === td) || dispo.find(a=>!lu[a.id]) || null;
}
function analyseCard(){
  const a = analyseDuJour(); if (!a) return null;
  const lu = (state.analysesLues||{})[a.id];
  return card("stack tight " + (lu ? "soft" : "feature"),
    h("p",{class:"lbl"}, "Analyse du jour · enjeux contemporains" + (a.theme ? " · " + a.theme : "")),
    h("h2",null, a.titre),
    a.chapeau ? h("p",{class:"small"}, a.chapeau) : null,
    h("div",{class:"row"}, h("button",{class:"btn " + (lu ? "" : "primary"),type:"button",onclick:()=>{ analyseId = a.id; go("analyse"); }}, lu ? "Relire" : "Lire l'analyse"),
      h("button",{class:"link",type:"button",onclick:()=>{ analyseId = null; go("analyses"); }},"Toutes les analyses")));
}
let analyseId = null;
function vAnalyse(){
  const a = ANALYSES.find(x=>x.id===analyseId) || analyseDuJour();
  if (!a) return h("div",{class:"stack"}, h("h1",null,"Analyse du jour"), card("soft", h("p",null,"Aucune analyse publiée pour le moment.")));
  const lu = (state.analysesLues||{})[a.id];
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"}, "Enjeux contemporains · " + frDate(a.date) + (a.theme ? " · " + a.theme : "")), h("h1",null, a.titre)),
    a.chapeau ? h("p",{class:"lead"}, a.chapeau) : null,
    card("stack lesson-body", blocks(a.corps)),
    (a.retenir||[]).length ? card("stack", h("h2",null,"À retenir pour l'épreuve"), h("ul",{class:"pts"}, a.retenir.map(x=>h("li",null,x)))) : null,
    (a.sujets||[]).length ? card("stack tight", h("h2",null,"Sujets possibles sur ce thème"), h("ul",{class:"pts"}, a.sujets.map(x=>h("li",null,x)))) : null,
    (a.sources||[]).length ? card("stack tight soft", h("h2",null,"Sources"), h("ul",{class:"pts small"}, a.sources.map(s=>h("li",null, h("a",{href:s.u,target:"_blank",rel:"noopener"}, s.t))))) : null,
    lu ? h("p",{class:"muted small"},"Lue le " + frDate(lu) + ".") : h("button",{class:"btn primary",type:"button",onclick:()=>{ state.analysesLues = state.analysesLues || {}; state.analysesLues[a.id] = today(); addXP(15); save(); toast("Analyse lue : +15 XP."); render(); }},"J'ai lu cette analyse"));
}
function vAnalyses(){
  const lu = state.analysesLues || {};
  const l = ANALYSES.filter(a=>a.date <= today()).sort((a,b)=>a.date<b.date?1:-1);
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Culture générale"), h("h1",null,"Analyses des enjeux contemporains")),
    h("p",{class:"muted"},"Une analyse par jour sur un enjeu de société, d'économie ou de politique publique (Côte d'Ivoire, Afrique, monde), rédigée pour nourrir le sujet d'ordre général et l'oral. Chaque fait est sourcé."),
    l.length ? h("div",{class:"list"}, l.map(a=>h("button",{class:"item",type:"button",onclick:()=>{ analyseId = a.id; go("analyse"); }},
      h("span",{class:"grow"}, h("b",null, a.titre), h("span",{class:"muted small block"}, frDate(a.date) + (a.theme ? " · " + a.theme : ""))),
      h("span",{class:"pill " + (lu[a.id] ? "ok" : "")}, lu[a.id] ? "Lue" : "À lire")))) : card("soft", h("p",null,"Aucune analyse publiée pour le moment : la première arrivera avec la prochaine veille du matin.")));
}

// ---------- Leçons spéciales : remédiation des questions ratées ----------
// Pour chaque niveau où des questions ont été ratées : rappel du cours du niveau, puis chaque question ratée
// expliquée (bonne réponse, pourquoi, pourquoi les autres réponses sont fausses), puis exercice ciblé.
function remedNiveaux(){
  const out = [];
  for (const lv of LEVELS){
    if (lv.last || !focusTracks().includes(lv.track)) continue;
    const l = lessonOf(lv); if (!l || !l.exo || !l.exo.tag) continue;
    const qs = allQ().filter(q=>q.tag===l.exo.tag && state.wrong[q.id] > 0);
    if (qs.length) out.push({lv, l, qs, n: qs.reduce((a,q)=>a+state.wrong[q.id],0)});
  }
  return out.sort((a,b)=>b.n-a.n);
}
function remedCard(){
  const r = remedNiveaux(); if (!r.length) return null;
  const nq = r.reduce((a,x)=>a+x.qs.length,0);
  return card("stack tight",
    h("div",{class:"row spread"}, h("h2",null,"Leçons spéciales"), h("span",{class:"muted small"}, nq + " question" + (nq>1?"s":"") + " ratée" + (nq>1?"s":""))),
    h("p",{class:"small"}, "Une leçon ciblée sur vos erreurs, en commençant par « " + r[0].lv.t + " » (" + TRACKS[r[0].lv.track].court + ")."),
    h("div",{class:"row"}, h("button",{class:"btn primary",type:"button",onclick:()=>{ remedLv = r[0].lv.id; go("remed"); }},"Ouvrir la leçon spéciale"),
      r.length > 1 ? h("button",{class:"link",type:"button",onclick:()=>{ remedLv = null; go("remeds"); }}, "Toutes (" + r.length + ")") : null));
}
let remedLv = null;
function vRemeds(){
  const r = remedNiveaux();
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Remédiation"), h("h1",null,"Leçons spéciales")),
    h("p",{class:"muted"},"Chaque leçon spéciale reprend le cours du niveau, explique une à une les questions que vous avez ratées, puis vous fait vous exercer dessus. Une question réussie sort de la liste."),
    r.length ? h("div",{class:"list"}, r.map(x=>h("button",{class:"item",type:"button",onclick:()=>{ remedLv = x.lv.id; go("remed"); }},
      h("span",{class:"grow"}, h("b",null, x.lv.t), h("span",{class:"muted small block"}, TRACKS[x.lv.track].court + " · niveau " + (x.lv.idx+1))),
      h("span",{class:"pill late"}, x.qs.length + " erreur" + (x.qs.length>1?"s":""))))) : card("soft", h("p",null,"Aucune question ratée : rien à reprendre pour le moment.")));
}
function vRemed(){
  const r = remedNiveaux(), x = r.find(y=>y.lv.id===remedLv) || r[0];
  if (!x) return vRemeds();
  const {lv, l, qs} = x;
  const autres = shuffle(poolOf(lv).filter(q=>!state.wrong[q.id] && !state.seen[q.id])).concat(shuffle(poolOf(lv).filter(q=>!state.wrong[q.id] && state.seen[q.id])));
  const items = qs.slice(0, 10).concat(autres.slice(0, Math.max(3, 12 - Math.min(10, qs.length))));
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"}, "Leçon spéciale · " + TRACKS[lv.track].court + " · niveau " + (lv.idx+1)), h("h1",null, lv.t)),
    h("p",{class:"muted"}, qs.length + " question" + (qs.length>1?"s":"") + " ratée" + (qs.length>1?"s":"") + " sur ce niveau. Lisez d'abord le rappel du cours, puis l'explication de chaque erreur, et seulement ensuite l'exercice."),
    card("stack", h("h2",null,"1. Rappel du cours"), blocks(l.tech || []), (l.retenir||[]).length ? h("div",{class:"box obj"}, h("b",null,"À retenir : "), h("ul",{class:"pts"}, l.retenir.map(t=>h("li",null,t)))) : null),
    card("stack", h("h2",null,"2. Vos erreurs expliquées"),
      qs.map((q, i)=>h("div",{class:"exo"},
        h("p",null, h("b",null, (i+1) + ". "), q.q),
        h("p",{class:"small"}, h("b",null,"Bonne réponse : "), q.o[q.a]),
        q.e ? h("p",{class:"small"}, h("b",null,"Pourquoi : "), q.e) : null,
        Array.isArray(q.ed) && q.ed.some(Boolean) ? h("ul",{class:"pts small"}, q.o.map((o, j)=> j !== q.a && q.ed[j] ? h("li",null, h("b",null, "« " + o + " » : "), q.ed[j]) : null)) : null,
        h("p",{class:"muted small"}, "Ratée " + state.wrong[q.id] + " fois.")))),
    card("stack", h("h2",null,"3. S'exercer"),
      h("p",{class:"small"}, items.length + " questions : vos erreurs et d'autres questions du même niveau, avec correction immédiate. Une question réussie sort de la liste des erreurs."),
      h("button",{class:"btn primary",type:"button",onclick:()=>startQCM({items: shuffle(items), title:"Leçon spéciale · " + lv.t, kind:"train", mode:"train"})},"Commencer l'exercice")),
    h("button",{class:"btn ghost",type:"button",onclick:()=>openLevel(lv.id)},"Relire la leçon complète du niveau"));
}

// ---------- Anciens sujets : message unique après leur traitement par la mise à jour ----------
let annNotice = null;
async function annCheckNotice(){
  const l = (state.annales||[]).filter(a=>a.envoye && !a.notifie);
  if (!l.length) return;
  ANN_INDEX = null; await annLoadIndex();
  const traites = l.map(a=>({a, t: annTraite(a)})).filter(x=>x.t);
  if (!traites.length) return;
  const nonPris = (t)=> /^\s*non pris en compte|illisible/i.test(t.resultat || "");
  annNotice = {ok: traites.filter(x=>!nonPris(x.t)), ko: traites.filter(x=>nonPris(x.t))};
  for (const x of traites) x.a.notifie = today();
  save();
  if (view === "home" && !inExamView()) render();
}
function annNoticeCard(){
  if (!annNotice) return null;
  const {ok, ko} = annNotice;
  const li = (x)=>h("li",null, h("b",null, x.a.name), x.t.resultat ? " : " + x.t.resultat : "");
  return card("stack " + (ko.length && !ok.length ? "warnc" : "feature"),
    h("h2",null,"Vos anciens sujets ont été traités"),
    ok.length ? h("div",null, h("p",{class:"small"}, ok.length + " fichier" + (ok.length>1?"s":"") + " pris en compte par la mise à jour :"), h("ul",{class:"pts small"}, ok.map(li))) : null,
    ko.length ? h("div",null, h("p",{class:"small"}, ko.length + " fichier" + (ko.length>1?"s":"") + " non pris en compte :"), h("ul",{class:"pts small"}, ko.map(li)), h("p",{class:"muted small"},"Vous pouvez renvoyer une version plus lisible (photo nette, PDF) depuis « Anciens sujets ».")) : null,
    h("button",{class:"btn",type:"button",onclick:()=>{ annNotice = null; render(); }},"J'ai compris"));
}

// ---------- Anticiper la journée de demain ----------
// Possible quand aucun rattrapage n'est en attente et que toutes les séances du jour sont faites.
let anticip = null;   // date de demain pendant une séance anticipée
function peutAnticiper(){
  if (clockBack() || dueMissed().length) return false;
  const td = today();
  if (!slotsOn(td).every(s=>slotDone(td, s))) return false;
  const dm = addDays(td, 1);
  return slotsOn(dm).some(s=>!slotDone(dm, s));
}
function anticipCard(){
  if (modeHebdo()) return null;
  const dm = addDays(today(), 1), l = slotsOn(dm);
  if (!l.length || !(peutAnticiper() || l.some(s=>slotDone(dm, s)))) return null;
  const reste = l.filter(s=>!slotDone(dm, s));
  return card("stack",
    h("div",{class:"row spread"}, h("h2",null,"Anticiper demain"), h("span",{class:"muted small"}, JOURS[parseYmd(dm).getDay()] + " " + frDate(dm))),
    h("p",{class:"small"}, reste.length ? "Tout est fait pour aujourd'hui et aucun rattrapage n'est en attente. Si une contrainte vous empêchera de travailler demain à l'heure prévue, faites dès maintenant les séances de demain : elles seront comptées pour demain." : "Toutes les séances de demain sont déjà faites : rien ne vous sera retiré demain."),
    h("div",{class:"list"}, l.map(s=>{ const done = slotDone(dm, s);
      return h("div",{class:"slotrow"},
        h("div",{class:"tcol"}, h("time",null, s.debut), h("small",null, s.fin)),
        h("div",{class:"grow"}, h("b",null, slotLabel(s)), h("span",{class:"muted small block"}, slotDetail(s)), h("span",{class:"pill " + (done ? "ok" : "")}, done ? "Fait en avance" : "Demain")),
        done ? null : h("button",{class:"btn small primary",type:"button",onclick:()=>{ anticip = dm; toast("Séance de demain : elle sera comptée pour le " + frDate(dm) + "."); runSlot(s); }},"Faire maintenant")); })));
}

// ---------- Préparation par étape (concours ENA) ----------
// L'échec à une étape élimine pour la suivante : on prépare d'abord la présélection (QCM), puis, dès le lendemain
// de la présélection, les écrits d'admissibilité, puis l'oral. Dates : calendrier 2026 reporté d'un an (même jour de
// la semaine), remplacé par la date officielle dès que la veille la publie. Les autres matières restent consultables.
const ETAPES_ENA = [
  {id:"presel", lbl:"Présélection (QCM)", court:"la présélection", a:"à la présélection", fin:"ena-presel", tracks:["fr","cg","ang","log"]},
  {id:"ecrits", lbl:"Écrits d'admissibilité", court:"les écrits", a:"aux écrits", fin:"ena-ecritsf", tracks:null},
  {id:"oral", lbl:"Oral d'admission", court:"l'oral", a:"à l'oral", fin:"ena-result", tracks:["oral","cg"]}
];
function etapeCourante(){
  if (state.parEtapes === false) return null;
  const c = concoursById(state.concoursPrin); if (!c || c.org !== "ENA") return null;
  const td = today();
  for (const e of ETAPES_ENA){ const d = echDate(e.fin); if (td <= d.d) return Object.assign({}, e, {date:d, c}); }
  return null;
}
function etapeTracks(e){
  const act = activeTracks();
  if (!e) return act;
  let t = e.tracks;
  if (!t){ const ep = e.c.epreuves.filter(x=>!/présélection|oral/i.test(x[0])); t = ep.flatMap(x=>x[2]); }
  const f = act.filter(k=>t.includes(k));
  return f.length ? f : act;
}
function focusTracks(){ return etapeTracks(etapeCourante()); }
let etapeNotice = null;
// Au passage d'une étape à la suivante : emploi du temps adapté, message affiché une fois
function checkEtape(){
  const e = etapeCourante(), id = e ? e.id : "aucune";
  if (state.etapeVue === id) return;
  const premiere = state.etapeVue === undefined;
  if (state.onboarded){ processMissed(); state.planning = buildPlanning(); }
  if (e || !premiere) etapeNotice = {e, premiere};
  state.etapeVue = id; state.agendaAJour = false; save();
}
function etapeCard(){
  const e = etapeCourante(); if (!e) return null;
  const j = Math.round((parseYmd(e.date.d) - parseYmd(today()))/86400000);
  const idx = ETAPES_ENA.findIndex(x=>x.id===e.id), suiv = ETAPES_ENA[idx+1];
  const mats = focusTracks().map(k=>TRACKS[k].court).join(", ");
  const n = etapeNotice;
  return card("stack tight " + (n ? "feature" : "soft"),
    h("div",{class:"row spread"}, h("h2",null,"Étape en cours : " + e.lbl), h("span",{class:"pill cur"}, j > 0 ? "J-" + j : "aujourd'hui")),
    n ? h("p",{class:"small"}, n.premiere ? "La préparation se fait désormais étape par étape : un échec " + e.a + " éliminerait pour la suite, donc tout l'effort porte sur elle. L'emploi du temps a été adapté." : "Nouvelle étape : l'emploi du temps est passé " + e.a + ".") : null,
    h("p",{class:"small"}, "Matières travaillées : " + mats + ". Séances, rappels de mémorisation et leçons spéciales portent sur ces matières ; l'analyse du jour continue."),
    h("p",{class:"muted small"}, (e.date.officiel ? "Date officielle : " : "Date estimée d'après la session 2026 (" + ECHEANCES[e.fin].ref + ") : ") + frDate(e.date.d) + "." + (suiv ? " Dès le lendemain, la préparation passera " + suiv.a + "." : "") + (e.date.officiel ? "" : " À vérifier dans le communiqué officiel.")),
    n ? h("button",{class:"btn",type:"button",onclick:()=>{ etapeNotice = null; render(); }},"J'ai compris") : null);
}

// ---------- Rythme « objectif hebdomadaire » (v26) ----------
// Pour qui ne peut pas tenir des horaires fixes : un nombre de niveaux à valider chaque semaine (lundi au dimanche),
// faits quand on peut. Les séances de l'agenda deviennent des suggestions, sans pénalité ; seul l'objectif
// manqué à la fin de la semaine retire des points. Le rappel du jour (10 min) reste le geste quotidien.
const modeHebdo = ()=> state.rythme === "hebdo";
const cibleHebdo = ()=> Math.max(1, Math.min(20, parseInt(state.cibleHebdo, 10) || 7));
function lundiDe(d){ const x = parseYmd(d); const k = (x.getDay() + 6) % 7; return addDays(d, -k); }
function niveauxValides(du, au){ return LEVELS.filter(lv=>{ const o = lvState(lv.id).ok; return o && o >= du && o <= au; }).length; }
function semaineCourante(){ const l = lundiDe(today()); return {lundi:l, dimanche:addDays(l, 6), fait:niveauxValides(l, today()), cible:cibleHebdo()}; }
function restantsEtape(){ return LEVELS.filter(lv=>focusTracks().includes(lv.track) && !isValid(lv.id)).length; }
// Rythme réel : moyenne des 4 dernières semaines complètes depuis l'adoption du mode (à défaut, l'objectif)
function rythmeReel(){
  const l = lundiDe(today()), depuis = state.rythmeDepuis || l, out = [];
  for (let i=1;i<=4;i++){ const a = addDays(l, -7*i); if (a < depuis) break; out.push(niveauxValides(a, addDays(a, 6))); }
  return out.length ? out.reduce((s,x)=>s+x,0)/out.length : null;
}
function projectionFin(){
  const r = rythmeReel(), base = r || cibleHebdo(), n = restantsEtape();
  if (!n) return {n, date:null, r};
  return {n, r, date: addDays(today(), Math.ceil(n / Math.max(base, 0.5) * 7))};
}
// Bilan des semaines écoulées : objectif manqué = 30 XP retirés par niveau manquant (enregistré une seule fois)
function bilanSemaines(){
  if (!modeHebdo()) return;
  state.semaines = state.semaines || {};
  const cur = lundiDe(today());
  const dep = state.rythmeDepuis || cur;
  let l = lundiDe(dep) === dep ? dep : addDays(lundiDe(dep), 7);
  for (let i=0;i<60 && l < cur;i++){
    if (!state.semaines[l]){
      const fait = niveauxValides(l, addDays(l, 6)), cible = cibleHebdo(), manque = Math.max(0, cible - fait);
      const before = state.xp; if (manque) addXP(-30 * manque);
      state.semaines[l] = {fait, cible, xp: state.xp - before};
    }
    l = addDays(l, 7);
  }
}
function assiduiteHebdo(){
  const ws = Object.entries(state.semaines || {}).sort((a,b)=>a[0]<b[0]?1:-1).slice(0, 4).map(x=>x[1]);
  if (!ws.length){ const s = semaineCourante(); return Math.min(1, s.fait / s.cible); }
  return ws.reduce((a,w)=>a + Math.min(1, w.fait / w.cible), 0) / ws.length;
}
// Séances suggérées (agenda du téléphone) : 4 soirs, samedi, dimanche, et le rappel quotidien de 10 minutes
// Du lundi au vendredi uniquement (week-end libre), aux heures choisies dans le Profil.
const JOURS_OUVRES = [1,2,3,4,5];
const heureSeance = ()=> /^\d\d:\d\d$/.test(state.heureSeance||"") ? state.heureSeance : "20:30";
const heureRappel = ()=> /^\d\d:\d\d$/.test(state.heureRappel||"") ? state.heureRappel : "12:45";
const dureeSeance = ()=> [30,45,60,75,90].includes(+state.dureeSeance) ? +state.dureeSeance : 60;
const plusMin = (hm, n)=>{ const t = Math.min(23*60+59, toMin(hm) + n); return pad(Math.floor(t/60)) + ":" + pad(t%60); };
function planningHebdo(){
  const r = heureRappel(), sc = heureSeance();
  return JOURS_OUVRES.flatMap(j=>[
    {id:"h-rap"+j, jour:j, debut:r, fin:plusMin(r, 10), k:"rappel"},
    {id:"h-sea"+j, jour:j, debut:sc, fin:plusMin(sc, dureeSeance()), k:"libre"}]);
}
function appliquerHoraires(){ state.planning = buildPlanning(); state.agendaAJour = false; save(); render(); toast("Horaires enregistrés : mettez à jour l'agenda du téléphone."); }
// Passage au programme sans week-end (une seule fois)
let semaineNotice = false;
function semaineOuvreeV1(){
  if (state.semaineOuvree || !modeHebdo()) return;
  state.semaineOuvree = today(); state.planning = buildPlanning(); state.agendaAJour = false; semaineNotice = true; save();
}
function semaineNoticeCard(){
  if (!semaineNotice) return null;
  return card("stack tight soft",
    h("h2",null,"Week-end libre"),
    h("p",{class:"small"},"Le programme se fait désormais du lundi au vendredi : un rappel de 10 minutes à " + heureRappel() + " et une séance d'un niveau à " + heureSeance() + " (" + dureeSeance() + " min). Choisissez vos heures dans Profil > Emploi du temps et rappels, puis mettez à jour l'agenda du téléphone."),
    h("div",{class:"row"}, h("button",{class:"btn primary",type:"button",onclick:()=>{ semaineNotice = false; go("profil"); }},"Choisir mes heures"), h("button",{class:"btn ghost",type:"button",onclick:()=>{ semaineNotice = false; render(); }},"Garder ces heures")));
}
// Séance libre : la matière de l'étape la moins avancée (à égalité, l'ordre du programme)
function matiereMoinsAvancee(){
  const ks = focusTracks().filter(k=>currentLevel(k));
  if (!ks.length) return null;
  const pct = (k)=>{ const t = TRACKS[k]; const v = t.levels.filter(L=>isValid(L[0])).length; return v / t.levels.length; };
  return ks.slice().sort((a,b)=>pct(a)-pct(b))[0];
}
function lancerLibre(){ const k = matiereMoinsAvancee(); if (!k) return toast("Toutes les leçons de l'étape sont faites : passez aux révisions (présélection blanche, leçons spéciales)."); openTrackSession(k); }
function lancerRappel(){ startRappel(null); }
function hebdoCard(){
  if (!modeHebdo()) return null;
  const s = semaineCourante(), pr = projectionFin();
  const jours = Math.round((parseYmd(s.dimanche) - parseYmd(today()))/86400000) + 1;
  const reste = Math.max(0, s.cible - s.fait);
  const et = etapeCourante();
  const enRetard = pr.date && et && et.id === "presel" && pr.date > "2027-02-28";
  return card("feature stack tight",
    h("div",{class:"row spread"}, h("h2",null,"Objectif de la semaine"), h("b",{class:"big-n"}, s.fait + " / " + s.cible)),
    bar(Math.min(100, s.fait / s.cible * 100), reste > 0 && jours <= 2),
    (()=>{ const dep = state.rythmeDepuis || today(); const essai = lundiDe(dep) !== dep && lundiDe(today()) === lundiDe(dep);
      return h("p",{class:"small"}, essai ? "Semaine de démarrage, non comptée : l'objectif s'applique à partir du lundi " + frDate(addDays(lundiDe(dep), 7)) + ". Profitez-en pour prendre le rythme."
        : reste ? (reste + " niveau" + (reste>1?"x":"") + " à valider d'ici dimanche soir (" + jours + " jour" + (jours>1?"s":"") + "), quand vous voulez. Les horaires de l'agenda sont des suggestions.") : "Objectif atteint pour cette semaine. Vous pouvez avancer davantage ou réviser."); })(),
    pr.n ? h("p",{class:"muted small"}, pr.n + " niveau" + (pr.n>1?"x":"") + " restant" + (pr.n>1?"s":"") + " pour l'étape en cours. " + (pr.r != null ? "À votre rythme réel (" + (Math.round(pr.r*10)/10) + " par semaine)" : "À " + s.cible + " par semaine") + ", fin des leçons vers le " + frDate(pr.date) + ".") : h("p",{class:"muted small"},"Toutes les leçons de l'étape sont faites : place aux révisions générales."),
    enRetard ? h("p",{class:"small bad"},"À ce rythme, les leçons finiraient après le 28 février : augmentez l'objectif ou la durée des séances dans Profil.") : null,
    h("div",{class:"row"},
      h("button",{class:"btn primary",type:"button",onclick:lancerLibre},"Faire un niveau maintenant"),
      h("button",{class:"btn",type:"button",onclick:lancerRappel},"Rappel du jour (10 min)")));
}
let rythmeNotice = false;
function rythmeNoticeCard(){
  if (!rythmeNotice) return null;
  return card("stack tight soft",
    h("h2",null,"Nouveau rythme : objectif hebdomadaire"),
    h("p",{class:"small"},"Plus d'horaires imposés : validez " + cibleHebdo() + " niveaux par semaine, quand vous pouvez. Les séances manquées ne retirent plus de points ; seul un objectif de semaine manqué en retire (30 XP par niveau manquant). Faites au minimum le rappel du jour, même les jours chargés."),
    h("p",{class:"small"},"Mettez à jour l'agenda de votre téléphone avec le bouton « Mettre à jour l'agenda ». Vous pouvez changer l'objectif ou revenir aux horaires fixes dans le Profil."),
    h("button",{class:"btn",type:"button",onclick:()=>{ rythmeNotice = false; render(); }},"J'ai compris"));
}
function activerRythmeV1(){
  if (state.rythmeV1 || !state.onboarded) return;
  state.rythmeV1 = today(); state.cibleHebdo = state.cibleHebdo || 7;
  choisirRythme(true); rythmeNotice = true;
}
function choisirRythme(hebdo){
  processMissed();
  state.rythme = hebdo ? "hebdo" : "horaires";
  if (hebdo && !state.rythmeDepuis) state.rythmeDepuis = today();
  if (hebdo) state.semaines = state.semaines || {};
  state.planning = buildPlanning();
  state.agendaAJour = false;
  save();
}

// ---------- Rendu ----------
const TABS = [["home","Aujourd'hui"],["parcours","Parcours"],["train","Entraînement"],["candidature","Candidature"],["profil","Profil"]];
const PARENT = {analyse:"home", analyses:"home", remed:"train", remeds:"train", annales:"train", copies:"train", copie:"train", mentors:"train", question:"train", questions:"train", fiches:"train", concours:"parcours", quiz:"parcours", lesson:"parcours", track:"parcours", ecrit:"train", oral:"train", conditions:"home", rattrapages:"home", semaine:"home", choixecrit:"home", planning:"profil", tuto:"home", sanction:"home", interruption:"home", urgence:"home"};
function renderNav(){
  const n = $("#nav"); n.replaceChildren();
  const parent = PARENT[view] || view;
  for (const [k,l] of TABS) n.append(h("button",{type:"button","aria-current":parent===k?"page":null,onclick:()=>go(k)}, h("span",{class:"ic ic-"+k,"aria-hidden":"true"}), h("span",null,l)));
  $("#chipLevel").textContent = state.xp + " XP";
  const ind = indice(), g = grade(ind).cur[1];
  $("#chipStreak").textContent = "Indice " + ind.total;
  if (state.gradeVu && state.gradeVu !== g && state.onboarded){ const up = NIVEAUX.findIndex(x=>x[1]===g) > NIVEAUX.findIndex(x=>x[1]===state.gradeVu); toast((up ? "Nouveau grade : " : "Grade en baisse : ") + g); }
  if (state.gradeVu !== g){ state.gradeVu = g; save(); }
}
function render(){
  if (document.body.classList.contains("locked")) return;
  if (state.blockUntil > Date.now() && view !== "sanction") view = "sanction";
  else if (state.interrupt && view !== "interruption") view = "interruption";
  document.body.classList.toggle("blocked", (view==="sanction" && state.blockUntil > Date.now()) || view==="interruption");
  renderNav();
  const v = $("#view"); v.replaceChildren();
  const lo = $("#logoutBtn"); if (lo) lo.onclick = logout;
  if (canGoBack() && !(view==="quiz" && quiz && !quiz.done) && !(view==="ecrit" && ecrit && ecrit.phase==="write")) v.append(h("button",{class:"backbtn",type:"button",onclick:backClick}, "← Retour"));
  const fn = {home:vHome, parcours:vParcours, track:vTrack, lesson:vLesson, quiz:vQuiz, train:vTrain, ecrit:vEcrit, oral:vOral, conditions:vConditions,
    candidature:vCandidature, profil:vProfil, planning:vPlanning, rattrapages:vRattrapages, semaine:vSemaine, choixecrit:vChoixEcrit, tuto:vTuto, sanction:vSanction, concours:vConcours, fiches:vFiches, copies:vCopies, copie:vCopie, mentors:vMentors, question:vQuestion, questions:vQuestions, interruption:vInterruption, annales:vAnnales, analyse:vAnalyse, analyses:vAnalyses, remed:vRemed, remeds:vRemeds, urgence:vUrgence}[view] || vHome;
  v.append(fn());
}
const card = (cls, ...kids)=>h("section",{class:"card "+(cls||"")}, ...kids);
const kpi = (l, v, sub)=>h("div",{class:"kpi"}, h("span",{class:"lbl"},l), h("b",null,v), sub ? h("span",{class:"sub"},sub) : null);
function blocks(arr){
  const out = []; let ul = null;
  for (const raw of (arr||[])){
    if (raw.startsWith("- ")) { if (!ul) { ul = h("ul",{class:"pts"}); out.push(ul); } ul.append(h("li",null,raw.slice(2))); continue; }
    ul = null;
    if (raw.startsWith("## ")) out.push(h("h3",{class:"sub-h"},raw.slice(3)));
    else if (raw.startsWith("> ")) out.push(h("p",{class:"box"},raw.slice(2)));
    else if (raw.startsWith("! ")) out.push(h("p",{class:"box warn"},h("b",null,"Piège : "),raw.slice(2)));
    else if (raw.startsWith("~ ")) out.push(h("p",{class:"ex"},raw.slice(2)));
    else if (raw.startsWith("= ")) out.push(h("p",{class:"box obj"}, h("b",null,"Objectif : "), raw.slice(2)));
    else if (raw.startsWith("? ")){
      const [qq, rr] = raw.slice(2).split("||").map(x=>x.trim());
      const ans = h("div",{class:"exo-a",hidden:true}, h("b",null,"Correction : "), rr || "");
      const btn = h("button",{class:"btn small",type:"button",onclick:()=>{ ans.hidden = false; btn.remove(); }},"Voir la correction");
      out.push(h("div",{class:"exo"}, h("p",null, h("b",null,"À vous : "), qq), h("p",{class:"muted small"},"Cherchez la réponse de tête ou sur un brouillon avant de l'afficher."), btn, ans));
    }
    else out.push(h("p",{class:"para"},raw));
  }
  return out;
}
const bar = (pct, warn)=>h("div",{class:"bar"+(warn?" o":"")}, h("i",{style:"width:"+Math.max(0,Math.min(100,pct))+"%"}));
const trackOrder = ()=>{ const act = focusTracks(); const seen = []; for (const d of [1,2,3,4,5,6,0]) for (const s of state.planning.filter(x=>x.jour===d).sort((a,b)=>toMin(a.debut)-toMin(b.debut))) { for (const k of (s.k===ROT ? rotTracks() : [s.k])) if (TRACKS[k] && act.includes(k) && !seen.includes(k)) seen.push(k); } for (const t of PROGRAMME) if (act.includes(t.k) && !seen.includes(t.k)) seen.push(t.k); return seen; };
const slotless = ()=>{ if (modeHebdo()) return []; const inPlan = new Set(state.planning.flatMap(s=>s.k===ROT ? focusTracks().filter(isEcritTrack) : [s.k])); return focusTracks().filter(k=>!inPlan.has(k)); };

// ---------- Démarrer une séance ----------
function runSlot(s){
  if (s.k === "libre") return lancerLibre();
  if (s.k === "rappel") return lancerRappel();
  if (TRACKS[s.k]) return openTrackSession(s.k);
  if (s.k === "blanc") return startBlanc();
  if (s.k === "revision") return go("rattrapages");
  if (s.k === "ecrit") return go("choixecrit");
}
function openTrackSession(k, ratt, skipRappel){
  if (!ratt && !skipRappel && dueLevels(k).length) return startRappel(k, ()=>openTrackSession(k, false, true));
  const rl = !ratt && toRelearn().find(lv=>lv.track===k);
  if (rl) return openLevel(rl.id);
  const cur = currentLevel(k);
  if (cur && levelStatus(cur) === "cur" && !ratt) return openLevel(cur.id);
  return startRevision(k, ratt);
}
function startRevision(k, ratt, lu){
  if (!lu) return avecLecon(rattLevel(k) || leconFaible([k]), "révision · " + TRACKS[k].court, ()=>startRevision(k, ratt, true));
  const t = TRACKS[k];
  const pool = trackPool(k, !!ratt);
  if (pool.length < 5){
    if (t.ecrit){ const s = pickSujet(t.ecrit); if (s) return startEcrit(s, {dur: ({ct:3600, ns:3600}[t.ecrit] || 1800), ratt}); }
    if (k === "oral") return startOral({ratt});
    toast("Pas encore assez de questions validées dans cette matière : faites d'abord le niveau en cours."); return openLevel(currentLevel(k).id);
  }
  const n = Math.min(15, pool.length);
  conditions({title: (ratt ? "Rattrapage · " : "Révision · ") + t.court, desc: n + " questions des niveaux déjà travaillés, " + n + " minutes, barème officiel." + (ratt ? " Note minimale pour récupérer les points : 12/20." : ""),
    start: ()=>startQCM({items: pick(pool, n), title:(ratt ? "Rattrapage · " : "Révision · ") + t.court, kind: ratt ? "ratt" : "revision", ratt, track:k, chrono: n*60})});
}
function startBlanc(ratt, lu){
  let pool = ["fr","ang","cg","log"].flatMap(k=>trackPool(k, true));
  if (pool.length < 30){
    const ids = new Set(pool.map(q=>q.id));
    for (const k of ["fr","ang","cg","log"]){ const cur = currentLevel(k); if (cur && !cur.last) for (const q of poolOf(cur)) if (!ids.has(q.id)){ ids.add(q.id); pool.push(q); } }
  }
  if (pool.length < 10){ toast("Pas encore assez de questions de présélection publiées (" + pool.length + ")."); return; }
  if (!lu) return avecLecon(leconFaible(QCM_TRACKS) || currentLevel("fr"), "présélection blanche", ()=>startBlanc(ratt, true));
  const by = (k)=>pick(pool.filter(q=>trackOfQ(q)===k), k==="fr"||k==="cg" ? 12 : 11);
  const items = shuffle([].concat(by("fr"), by("cg"), by("ang"), by("log"))).slice(0,45);
  conditions({title:"Présélection blanche", desc: items.length + " questions mêlant français, culture générale, anglais et logique, en " + items.length + " minutes, barème officiel (+1/0/−1, logique +2/0/−2).",
    start: ()=>startQCM({items, title:"Présélection blanche", kind:"blanc", ratt, chrono: items.length*60})});
}
function startErreurs(lu){
  if (!lu && allQ().filter(q=>state.wrong[q.id]>0).length >= 5) return avecLecon(leconFaible(focusTracks()), "révision des erreurs", ()=>startErreurs(true));
  const items = allQ().filter(q=>state.wrong[q.id]>0);
  if (items.length < 5){ toast("Moins de 5 erreurs à revoir : faites plutôt une révision de matière."); return; }
  const n = Math.min(20, items.length);
  conditions({title:"Révision des erreurs", desc: n + " questions que vous avez déjà ratées, en " + n + " minutes, barème officiel.",
    start: ()=>startQCM({items: pick(items, n), title:"Révision des erreurs", kind:"erreurs", chrono:n*60})});
}

// ---------- Aujourd'hui ----------
function vHome(){
  anticip = null; checkEtape(); activerRythmeV1(); retirerHorsEtape();
  if (modeHebdo()){ annulerRattrapagesHebdo(); semaineOuvreeV1(); return vHomeHebdo(); }
  const td = today(), slots = slotsOn(td), m = nowMin();
  const ind = indice(), due = dueMissed(), nv = grade(ind);
  const hr = new Date().getHours();
  const dp = dossierProgress();
  const p = state.profile;
  return h("div",{class:"stack"},
    h("div",{class:"hello"}, h("button",{class:"avbtn",type:"button","aria-label":"Mon profil",onclick:()=>go("profil")}, avatar(52)), h("div",null, h("p",{class:"lbl"}, JOURS[new Date().getDay()] + " " + frDate(td) + " · " + ((CMAP[state.concoursPrin]||{}).court || (CMAP[state.concoursPrin]||{}).nom || "")), h("h1",null, (hr<18?"Bonjour ":"Bonsoir ") + (p.prenoms || "") ))),
    card("feature stack",
      h("div",{class:"row spread"}, h("div",null, h("p",{class:"lbl"},"Indice de préparation"), h("b",{class:"big-n"}, ind.total + " / 100")), h("div",{class:"right"}, h("p",{class:"lbl"},"Grade"), h("b",null, nv.cur[1]))),
      bar(ind.total, ind.total<40),
      h("p",{class:"muted small"}, "Programme " + ind.parts.couverture + "/40 · qualité " + ind.parts.maitrise + "/20 · assiduité " + ind.parts.assiduite + "/25 · dossier " + ind.parts.dossier + "/15. " + (modeHebdo() ? "L'assiduité suit l'atteinte de l'objectif hebdomadaire (4 dernières semaines)." : "Chaque séance manquée fait baisser l'assiduité et retire des points."))),
    clockBack() ? card("stack warnc", h("h2",null,"Date du téléphone incorrecte"), h("p",{class:"small"},"La date du téléphone (" + frDate(today()) + ") est antérieure à votre dernière utilisation (" + frDate(state.maxDate) + "). Tant qu'elle n'est pas corrigée, aucune séance n'est comptée. Réglez la date et l'heure automatiques dans les paramètres du téléphone.")) : null,
    rythmeNoticeCard(),
    agendaBanner(),
    annNoticeCard(),
    hebdoCard(),
    etapeCard(),
    analyseCard(),
    memCard(),
    remedCard(),
    card("soft stack tight", h("div",{class:"row spread"}, h("h2",null,"Anciens sujets"), h("span",{class:"muted small"}, (state.annales||[]).length + " déposé" + ((state.annales||[]).length>1?"s":""))),
      h("p",{class:"small"},"Déposez vos anciens sujets (photos, PDF, Word) et les sites ou pages Facebook à suivre : ils enrichissent les cours, les exercices et la banque de sujets."),
      h("button",{class:"btn primary",type:"button",onclick:()=>go("annales")},"Déposer des sujets ou des liens")),
    (()=>{ const redo = LEVELS.filter(lv=>lvState(lv.id).ecritRedo && activeTracks().includes(lv.track)); return redo.length ? card("stack warnc", h("h2",null, redo.length + " écrit(s) à refaire"), h("p",{class:"small"},"Un correcteur a jugé insuffisante une copie qui avait validé un niveau. Refaites l'écrit, puis faites-le corriger."), h("button",{class:"btn accent",type:"button",onclick:()=>go("copies")},"Voir")) : null; })(),
    profilComplet() ? null : card("stack tight soft", h("h2",null,"Complétez votre profil"), h("p",{class:"small"},"Indiquez votre diplôme le plus élevé et votre situation (fonctionnaire ou non) : l'appli vous montrera tous les concours auxquels vous pouvez vous présenter, du BEPC au doctorat."), h("button",{class:"btn primary",type:"button",onclick:()=>go("concours")},"Compléter et voir mes concours")),
    veilleBanner(),
    planV2Card(),
    echBanner(),
    due.length ? card("warnc stack",
      h("h2",null, due.length + " séance" + (due.length>1?"s":"") + " à rattraper"),
      h("p",null, due.reduce((a,x)=>a+x.pts,0) + " XP perdus, récupérables. Prochaine échéance : " + frDate(due[0].limit) + "."),
      h("button",{class:"btn accent",type:"button",onclick:()=>go("rattrapages")},"Voir mes rattrapages")) : null,
    card("stack",
      h("div",{class:"row spread"}, h("h2",null,"Emploi du temps du jour"), h("button",{class:"link",type:"button",onclick:()=>go("semaine")},"Ma semaine")),
      slots.length ? h("div",{class:"list"}, slots.map(s=>{
        const done = slotDone(td, s), cur = m>=toMin(s.debut) && m<toMin(s.fin), past = m>=toMin(s.fin);
        const st = done ? ["Fait","ok"] : cur ? ["En cours","cur"] : past ? (modeHebdo() ? ["Suggestion, sans pénalité",""] : ["À faire avant minuit","late"]) : [modeHebdo() ? "Suggéré" : "À venir",""];
        return h("div",{class:"slotrow"+(cur?" now":"")},
          h("div",{class:"tcol"}, h("time",null, s.debut), h("small",null, s.fin)),
          h("div",{class:"grow"}, h("b",null, slotLabel(s)), h("span",{class:"muted small block"}, slotDetail(s)), h("span",{class:"pill "+st[1]}, st[0])),
          done ? null : h("button",{class: "btn small " + (cur||past ? "primary" : ""),type:"button",onclick:()=>runSlot(s)}, cur ? "Commencer" : "Faire"));
      })) : h("p",{class:"muted"},"Aucune séance prévue aujourd'hui. Vous pouvez avancer dans le parcours ou faire vos rattrapages."),
      h("p",{class:"note"}, modeHebdo() ? "Rythme hebdomadaire : ces horaires sont des suggestions, synchronisées avec l'agenda du téléphone. Seul compte l'objectif de niveaux de la semaine." : "Une séance est validée quand l'évaluation (ou la copie) de sa matière est terminée le jour même. Une séance non faite à minuit retire 2 XP par minute prévue ; elle se rattrape dans les 14 jours.")),
    anticipCard(),
    card("stack",
      h("div",{class:"row spread"}, h("h2",null,"Mon dossier de candidature"), h("b",null, dp.ok + "/" + dp.total)),
      bar(dp.pct, dp.pct<50),
      dp.next ? h("p",null, h("span",{class:"muted"},"Prochaine pièce : "), dp.next.t) : h("p",null,"Toutes les pièces sont prêtes."),
      h("button",{class:"btn",type:"button",onclick:()=>go("candidature")},"Ouvrir mon dossier")),
    newsCard(),
    installCard()
  );
}
// ---------- Accueil du rythme hebdomadaire (v27) ----------
// Une seule logique : l'objectif de la semaine. L'écran se lit de haut en bas :
// 1. alertes (seulement s'il y en a) ; 2. la semaine et le bouton « Faire un niveau » ;
// 3. les gestes courts du jour (rappel, analyse, leçon spéciale) ; 4. la progression (étape, indice, grade) ;
// 5. le reste (dossier, anciens sujets, horaires suggérés, nouveautés) replié.
// En rythme hebdomadaire, une séance manquée ne coûte rien : les rattrapages encore ouverts sont annulés
// et les points rendus (une seule fois).
function annulerRattrapagesHebdo(){
  let n = 0, pts = 0;
  for (const m of (state.missed||[])) if (m.st === "due"){ m.st = "annule"; addXP(m.lost != null ? m.lost : m.pts); pts += (m.lost != null ? m.lost : m.pts); n++; }
  if (n){ save(); toast(n + " ancienne" + (n>1?"s":"") + " séance" + (n>1?"s":"") + " à rattraper annulée" + (n>1?"s":"") + " : +" + pts + " XP rendus."); }
}
let homePlus = false;
function rappelFaitAujourdhui(){ const td = today(); return Object.values(state.rev||{}).some(r=>(r.hist||[]).some(x=>x[0]===td)); }
function geste(fait, titre, detail, btn){
  return h("div",{class:"item"},
    h("span",{class:"lvi" + (fait ? " fait" : ""),"aria-hidden":"true"}, fait ? "✓" : ""),
    h("span",{class:"grow"}, h("b",null, titre), detail ? h("span",{class:"muted small block"}, detail) : null),
    btn);
}
function semaineBloc(){
  const s = semaineCourante(), pr = projectionFin();
  const wd = new Date().getDay(), weekend = wd === 0 || wd === 6;
  const jours = weekend ? 0 : 6 - wd;
  const reste = Math.max(0, s.cible - s.fait);
  const dep = state.rythmeDepuis || today();
  const essai = lundiDe(dep) !== dep && lundiDe(today()) === lundiDe(dep);
  const et = etapeCourante();
  const enRetard = pr.date && et && et.id === "presel" && pr.date > "2027-02-28";
  const k = matiereMoinsAvancee(), lv = k ? currentLevel(k) : null;
  const prep = lv && levelStatus(lv) === "prep";
  return card("feature stack tight",
    h("div",{class:"row spread"}, h("div",null, h("p",{class:"lbl"},"Cette semaine"), h("h2",null,"Objectif : " + s.cible + " niveaux")), h("b",{class:"big-n"}, s.fait + " / " + s.cible)),
    bar(Math.min(100, s.fait / s.cible * 100), !essai && reste > 0 && jours <= 1),
    h("p",{class:"small"}, essai ? "Semaine de démarrage, non comptée. L'objectif s'applique à partir du lundi " + frDate(addDays(lundiDe(dep), 7)) + "."
      : reste && weekend ? "Week-end libre. Il manque " + reste + " niveau" + (reste>1?"x":"") + " pour l'objectif : vous pouvez les faire d'ici dimanche soir si vous le souhaitez, sinon 30 XP sont retirés par niveau manquant."
      : reste ? reste + " niveau" + (reste>1?"x":"") + " à valider d'ici vendredi soir (" + jours + " jour" + (jours>1?"s":"") + " de travail restant" + (jours>1?"s":"") + "), à l'heure qui vous arrange."
      : "Objectif atteint. Vous pouvez avancer davantage ou réviser."),
    lv ? h("button",{class:"btn primary",type:"button",onclick:lancerLibre}, prep ? "Réviser " + TRACKS[k].court + " (niveau suivant en préparation)" : "Faire un niveau : " + TRACKS[k].court + ", niveau " + (lv.idx+1))
       : h("p",{class:"small"},"Toutes les leçons de l'étape sont faites : place à la présélection blanche et aux révisions (onglet Entraînement)."),
    lv && !prep ? h("p",{class:"muted small"}, "« " + lv.t + " ». La matière la moins avancée de l'étape est proposée en premier ; les autres sont dans Parcours.") : null,
    enRetard ? h("p",{class:"small bad"},"À ce rythme, les leçons finiraient après le 28 février : augmentez l'objectif ou la durée des séances dans Profil.") : null);
}
function gestesBloc(){
  const due = dueLevels(), rl = toRelearn(), rf = rappelFaitAujourdhui();
  const a = analyseDuJour(), alu = a && (state.analysesLues||{})[a.id];
  const r = remedNiveaux(), nq = r.reduce((x,y)=>x+y.qs.length,0);
  const nRap = Math.min(due.length, REV_MAX_LV) * REV_Q;
  return card("stack tight",
    h("div",null, h("p",{class:"lbl"},"Aujourd'hui, même les jours chargés"), h("h2",null,"Les gestes courts")),
    h("div",{class:"list"},
      geste(!due.length, "Rappel du jour", due.length ? nRap + " questions sur " + due.length + " niveau" + (due.length>1?"x":"") + " déjà validé" + (due.length>1?"s":"") + " (" + nRap + " min). C'est ce qui fixe la mémoire." : rf ? "Fait aujourd'hui." : "Aucun rappel dû aujourd'hui.",
        due.length ? h("button",{class:"btn small primary",type:"button",onclick:lancerRappel},"Faire") : null),
      rl.length ? geste(false, "À réapprendre", rl.length + " niveau" + (rl.length>1?"x":"") + " (deux rappels ratés de suite), dont « " + rl[0].t + " ».", h("button",{class:"btn small",type:"button",onclick:()=>openLevel(rl[0].id)},"Relire")) : null,
      a ? geste(!!alu, "Analyse du jour", a.titre + (alu ? " (lue)" : " · quelques minutes, utile pour la culture générale et l'oral."),
        h("button",{class:"btn small" + (alu ? "" : " primary"),type:"button",onclick:()=>{ analyseId = a.id; go("analyse"); }}, alu ? "Relire" : "Lire")) : null,
      r.length ? geste(false, "Leçon spéciale sur vos erreurs", nq + " question" + (nq>1?"s":"") + " ratée" + (nq>1?"s":"") + ", à commencer par « " + r[0].lv.t + " » (" + TRACKS[r[0].lv.track].court + ").",
        h("button",{class:"btn small",type:"button",onclick:()=>{ remedLv = r[0].lv.id; go("remed"); }},"Ouvrir")) : null));
}
function progressionBloc(){
  const e = etapeCourante(), ind = indice(), nv = grade(ind), pr = projectionFin();
  const j = e ? Math.round((parseYmd(e.date.d) - parseYmd(today()))/86400000) : null;
  const det = h("details",{class:"plain"}, h("summary",{class:"small"},"Comment l'indice est calculé"),
    h("p",{class:"muted small"}, "Programme " + ind.parts.couverture + "/40 · qualité " + ind.parts.maitrise + "/20 · assiduité " + ind.parts.assiduite + "/25 · dossier " + ind.parts.dossier + "/15. L'assiduité suit l'atteinte de l'objectif hebdomadaire sur les 4 dernières semaines. Le grade monte avec l'indice. Un objectif de semaine manqué retire 30 XP par niveau manquant."));
  return card("stack tight",
    h("div",null, h("p",{class:"lbl"},"Ma progression"), h("h2",null, e ? "Étape : " + e.lbl : "Préparation")),
    e ? h("p",{class:"small"}, (j > 0 ? "J-" + j : "Aujourd'hui") + " · " + (e.date.officiel ? "date officielle " : "date estimée ") + frDate(e.date.d) + (e.date.officiel ? "" : " (à vérifier dans le communiqué officiel)") + ". Matières : " + focusTracks().map(k=>TRACKS[k].court).join(", ") + ".") : null,
    etapeNotice ? h("p",{class:"box"}, "Nouvelle étape : la préparation passe " + e.a + ".", " ", h("button",{class:"link",type:"button",onclick:()=>{ etapeNotice = null; render(); }},"J'ai compris")) : null,
    pr.n ? h("p",{class:"small"}, pr.n + " niveau" + (pr.n>1?"x":"") + " restant" + (pr.n>1?"s":"") + " : fin des leçons vers le " + frDate(pr.date) + (pr.r != null ? " (à votre rythme réel de " + (Math.round(pr.r*10)/10) + " par semaine)." : " (à " + cibleHebdo() + " par semaine).")) : null,
    h("div",{class:"row spread"}, h("span",null, h("span",{class:"muted small"},"Indice de préparation "), h("b",null, ind.total + " / 100")), h("span",null, h("span",{class:"muted small"},"Grade "), h("b",null, nv.cur[1]))),
    bar(ind.total, ind.total<40),
    det);
}
function plusBloc(){
  const dp = dossierProgress(), na = (state.annales||[]).length;
  const lien = (t, d, f)=>h("button",{class:"item",type:"button",onclick:f}, h("span",{class:"grow"}, h("b",null,t), d ? h("span",{class:"muted small block"}, d) : null), h("span",{class:"meta"},"›"));
  const det = h("details",{class:"card",open:homePlus||null,ontoggle:(ev)=>{ homePlus = ev.target.open; }});
  det.append(h("summary",null,"Dossier, anciens sujets et réglages"),
    h("div",{class:"list"},
      lien("Mon dossier de candidature", dp.ok + "/" + dp.total + " pièces" + (dp.next ? " · prochaine : " + dp.next.t : " · tout est prêt"), ()=>go("candidature")),
      lien("Déposer des anciens sujets ou des liens", na + " fichier" + (na>1?"s":"") + " déposé" + (na>1?"s":""), ()=>go("annales")),
      lien("Horaires suggérés et agenda du téléphone", "Sans pénalité ; à synchroniser après chaque changement", ()=>go("planning")),
      lien("Changer l'objectif de la semaine", cibleHebdo() + " niveaux par semaine aujourd'hui", ()=>go("profil")),
      profilComplet() ? null : lien("Compléter mon profil", "Pour voir tous les concours accessibles", ()=>go("concours"))),
    newsCard() || "", installCard() || "");
  return det;
}
function vHomeHebdo(){
  const td = today(), hr = new Date().getHours(), p = state.profile;
  const redo = LEVELS.filter(lv=>lvState(lv.id).ecritRedo && activeTracks().includes(lv.track));
  return h("div",{class:"stack"},
    h("div",{class:"hello"}, h("button",{class:"avbtn",type:"button","aria-label":"Mon profil",onclick:()=>go("profil")}, avatar(52)), h("div",null, h("p",{class:"lbl"}, JOURS[new Date().getDay()] + " " + frDate(td) + " · " + ((CMAP[state.concoursPrin]||{}).court || (CMAP[state.concoursPrin]||{}).nom || "")), h("h1",null, (hr<18?"Bonjour ":"Bonsoir ") + (p.prenoms || "") ))),
    clockBack() ? card("stack warnc", h("h2",null,"Date du téléphone incorrecte"), h("p",{class:"small"},"La date du téléphone (" + frDate(today()) + ") est antérieure à votre dernière utilisation (" + frDate(state.maxDate) + "). Tant qu'elle n'est pas corrigée, aucun niveau n'est compté. Réglez la date et l'heure automatiques dans les paramètres du téléphone.")) : null,
    rythmeNoticeCard(), semaineNoticeCard(), annNoticeCard(), agendaBanner(), echBanner(),
    redo.length ? card("stack warnc", h("h2",null, redo.length + " écrit(s) à refaire"), h("p",{class:"small"},"Un correcteur a jugé insuffisante une copie qui avait validé un niveau. Refaites l'écrit, puis faites-le corriger."), h("button",{class:"btn accent",type:"button",onclick:()=>go("copies")},"Voir")) : null,
    semaineBloc(),
    gestesBloc(),
    progressionBloc(),
    veilleBanner(),
    plusBloc()
  );
}
function newsCard(){
  if (CONTENT.offline && !CONTENT.loaded) return card("soft", h("p",{class:"small"},"Hors connexion : vous travaillez avec les contenus déjà téléchargés. Les nouveautés arriveront à la prochaine connexion."));
  if (!CONTENT.loaded) return null;
  const t = CONTENT.today, a = CONTENT.added;
  return card("stack tight",
    h("div",{class:"row spread"}, h("h2",null,"Nouveautés"), h("span",{class:"muted small"}, CONTENT.updated ? "mis à jour le " + frDate(CONTENT.updated) : "")),
    h("p",{class:"small"}, (t.q||t.l||t.s) ? ("Cette nuit : " + t.l + " leçon(s), " + t.q + " question(s), " + t.s + " sujet(s), rangés dans le parcours.") : "Pas de nouveauté publiée cette nuit."),
    h("p",{class:"muted small"}, "Au total : " + a.l + " leçons, " + a.q + " questions et " + a.s + " sujets ajoutés, chacun vérifié (source citée, règle ou calcul contrôlé)."));
}
function vSemaine(){
  const days = [1,2,3,4,5,6,0];
  const start = (()=>{ const d = new Date(); const wd = d.getDay(); const diff = wd===0 ? -6 : 1-wd; d.setDate(d.getDate()+diff); return ymd(d); })();
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Emploi du temps"), h("h1",null,"Ma semaine")),
    h("div",{class:"week"}, days.map((wd,i)=>{
      const date = addDays(start, i); const list = slotsOn(date);
      return h("div",{class:"day"}, h("b",null, JOURS[wd], h("small",{class:"muted block"}, frDate(date))),
        h("div",{class:"stack tight"}, list.length ? list.map(s=>{
          const m = state.missed.find(x=>x.id===date+"_"+s.id);
          const st = slotDone(date,s) ? "Fait" : m ? (m.st==="ok" ? "Rattrapé" : m.st==="perdu" ? "Perdu" : "Manqué") : (date < today() ? "—" : "");
          return h("div",{class:"slot"+(date===today()?" cur":"")}, h("time",null, s.debut + "–" + s.fin), h("span",null, slotLabel(s)), st ? h("span",{class:"muted small"}, st) : null);
        }) : h("span",{class:"muted small"},"Repos")));
    })),
    h("button",{class:"btn",type:"button",onclick:()=>go("planning")},"Modifier mes horaires")
  );
}

// ---------- Rattrapages ----------
function vRattrapages(){
  const due = dueMissed(), old = state.missed.filter(m=>m.st!=="due").slice(-10).reverse();
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Séances manquées"), h("h1",null,"Rattrapages")),
    h("p",{class:"muted"},"Un rattrapage se fait en deux temps : d'abord la relecture complète du cours de la matière depuis le début (technique, cours, à retenir, avec les temps de lecture minimum), puis l'évaluation en conditions d'examen. Réussie (12/20 au QCM, 10/20 à l'écrit ou à l'oral), elle rend les points perdus. Délai : 14 jours."),
    due.length ? h("div",{class:"list"}, due.map(m=>h("div",{class:"item"},
      h("span",{class:"grow"}, h("b",null, kindLabel(m.k)), h("span",{class:"muted small block"}, JOURS[parseYmd(m.date).getDay()] + " " + frDate(m.date) + " · " + m.debut + "–" + m.fin + " · −" + m.pts + " XP · avant le " + frDate(m.limit))),
      h("button",{class:"btn small primary",type:"button",onclick:()=>startRattrapage(m)},"Rattraper")))) : card("soft", h("p",null,"Aucune séance à rattraper. Continuez ainsi.")),
    card("stack", h("h2",null,"Révision des erreurs"), h("p",{class:"muted small"}, Object.keys(state.wrong).length + " question(s) ratée(s) à retravailler."), h("button",{class:"btn",type:"button",onclick:()=>startErreurs()},"Lancer la révision des erreurs")),
    old.length ? card("stack", h("h2",null,"Historique"), h("div",{class:"list"}, old.map(m=>h("div",{class:"item"}, h("span",{class:"grow"}, kindLabel(m.k) + " · " + frDate(m.date)), h("span",{class:"meta"}, m.st==="ok" ? "rattrapé (+" + m.pts + ")" : m.st==="hors" ? "retiré (hors de l'étape en cours)" : m.st==="annule" ? "remis à zéro" : "perdu (−" + m.pts + ")"))))) : null
  );
}
// Rattrapage : on reprend d'abord le cours depuis le début (technique, cours, à retenir, avec les temps de lecture),
// puis seulement l'évaluation. Niveau repris : celui en cours dans la matière, sinon le dernier validé.
function rattLevel(k){
  const t = TRACKS[k]; if (!t) return null;
  const cur = currentLevel(k);
  if (cur && levelStatus(cur) === "cur" && lessonOf(cur)) return cur;
  const done = t.levels.map(L=>LVMAP[L[0]]).filter(lv=>isValid(lv.id) && lessonOf(lv) && !lv.last);
  return done.length ? done[done.length-1] : null;
}
function openRattLesson(lv, m, then){
  lesson = {id:lv.id, review:false, ratt:m.id, rattThen:then, step:0, maxStep:0, stepStart:Date.now()};
  go("lesson");
}
// Avant tout exercice (révision, présélection blanche, erreurs, série libre, écrit, oral, rattrapage) :
// relecture complète d'une leçon, avec ses temps de lecture. Seuls les rappels espacés font exception
// (se tester avant de relire est ce qui ancre la mémoire).
const QCM_TRACKS = ["fr","cg","ang","log"];
function avecLecon(lv, lbl, then){
  if (!lv || !lessonOf(lv)) return then();
  lesson = {id:lv.id, review:false, ratt:"pre", preLbl:lbl, rattThen:()=>{ state.preLu = state.preLu || {}; state.preLu[lv.id] = today(); save(); then(); }, step:0, maxStep:0, stepStart:Date.now()};
  go("lesson");
}
// Leçon à relire : parmi les niveaux travaillés de ces matières, celui où vous avez le plus d'erreurs ;
// à égalité, celui relu le moins récemment (pour ne pas relire toujours la même).
function leconFaible(tracks){
  const c = [];
  for (const k of tracks.filter(k=>activeTracks().includes(k))){ const t = TRACKS[k]; if (!t) continue;
    for (const L of t.levels){ const lv = LVMAP[L[0]]; if (!lv || lv.last || !lessonOf(lv)) continue;
      const st = levelStatus(lv); if (!(isValid(lv.id) || st === "cur")) continue;
      c.push({lv, n: poolOf(lv).reduce((a,q)=>a+(state.wrong[q.id]||0),0), d: (state.preLu||{})[lv.id] || ""}); } }
  c.sort((a,b)=>b.n-a.n || (a.d<b.d?-1:a.d>b.d?1:0));
  return c.length ? c[0].lv : null;
}
function oralLecon(){ const t = TRACKS.oral; if (!t) return null; const cur = currentLevel("oral"); if (cur && lessonOf(cur) && !cur.last) return cur; const v = t.levels.map(L=>LVMAP[L[0]]).filter(lv=>isValid(lv.id) && lessonOf(lv) && !lv.last); return v.length ? v[v.length-1] : null; }
function rattEcritEpreuve(){ return activeTracks().map(k=>TRACKS[k].ecrit).filter(Boolean).find(x=>isValid(METHOD_LEVEL[x])) || "sog"; }
function startRattrapage(m, afterLesson){
  if (!afterLesson){
    let lv = null;
    if (TRACKS[m.k] && m.k !== "oral") lv = rattLevel(m.k);
    else if (m.k === "oral") lv = LVMAP[TRACKS.oral.levels[0][0]];
    else if (m.k === "ecrit") lv = LVMAP[METHOD_LEVEL[rattEcritEpreuve()]];
    else if (m.k === "blanc" || m.k === "revision") lv = leconFaible(QCM_TRACKS);
    if (lv && lessonOf(lv)) return openRattLesson(lv, m, ()=>startRattrapage(m, true));
  }
  if (TRACKS[m.k] && m.k !== "oral") return startRevision(m.k, m.id, true);
  if (m.k === "blanc") return startBlanc(m.id, true);
  if (m.k === "oral") return startOral({ratt:m.id});
  if (m.k === "ecrit"){ const e = activeTracks().map(k=>TRACKS[k].ecrit).filter(Boolean).find(x=>isValid(METHOD_LEVEL[x])) || "sog"; const s = pickSujet(e); if (s) return startEcrit(s, {dur:3600, ratt:m.id}); }
  if (m.k === "revision"){
    const items = allQ().filter(q=>state.wrong[q.id]>0);
    const pool = items.length >= 10 ? items : ["fr","ang","cg","log"].flatMap(k=>trackPool(k,true));
    const n = Math.min(15, pool.length);
    if (n < 5){ toast("Pas encore assez de questions pour ce rattrapage : avancez d'abord dans le parcours."); return; }
    return conditions({title:"Rattrapage · révision", desc:n + " questions, " + n + " minutes, barème officiel. Note minimale : 12/20.", start: ()=>startQCM({items:pick(pool,n), title:"Rattrapage · révision", kind:"ratt", ratt:m.id, chrono:n*60})});
  }
}

// ---------- Parcours ----------
function vParcours(){
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Matières dans l'ordre de l'emploi du temps"), h("h1",null,"Mon parcours")),
    card("stack tight",
      h("div",{class:"row spread"}, h("h2",null,"Mes concours"), h("button",{class:"btn small",type:"button",onclick:()=>go("concours")},"Choisir mes concours")),
      h("div",{class:"row"}, myConcours().map(c=>h("span",{class:"tag"+(c.id===state.concoursPrin?" off":"")}, (c.court||c.nom) + (c.id===state.concoursPrin?" · prioritaire":""))))),
    slotless().length ? card("warnc stack tight", h("p",null, h("b",null,"Matières sans créneau : "), slotless().map(k=>TRACKS[k].court).join(", ") + ". Ajoutez-les à votre emploi du temps, sinon elles n'avanceront pas."), h("button",{class:"btn small",type:"button",onclick:()=>go("planning")},"Modifier mes horaires")) : null,
    h("p",{class:"muted"},"Chaque matière se franchit niveau par niveau : leçon (technique, cours, à retenir), puis évaluation en conditions d'examen. Il faut 14/20 pour déverrouiller le niveau suivant ; dans les matières d'écrit, une copie notée au moins 10/20 est aussi exigée."),
    trackOrder().map(k=>{
      const t = TRACKS[k], p = trackProgress(k), cur = currentLevel(k);
      const st = cur ? levelStatus(cur) : "done";
      const cs = concoursOfTrack(k).map(c=>c.court||c.nom.split(",")[0]).join(" · ");
      return h("button",{class:"card trackcard",type:"button",onclick:()=>{ trackView = k; go("track"); }},
        h("div",{class:"row spread"}, h("span",{class:"lbl"}, cs), h("b",null, p.n + "/" + p.total)),
        h("h2",null, t.label),
        bar(p.pct),
        h("p",{class:"small"}, cur ? (st==="prep" ? "Niveau " + (cur.idx+1) + " en préparation (publication de nuit)" : "Niveau " + (cur.idx+1) + " : " + cur.t) : "Matière terminée"));
    })
  );
}
function vTrack(){
  const t = TRACKS[trackView]; if (!t) return vParcours();
  const p = trackProgress(t.k);
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"}, t.phase + " · " + p.n + "/" + p.total + " niveaux"), h("h1",{class:"h-l"}, t.label)),
    bar(p.pct),
    h("ol",{class:"levels"}, t.levels.map(L=>{
      const lv = LVMAP[L[0]], st = levelStatus(lv), s = lvState(lv.id);
      const icon = s.relearn ? "↺" : {ok:"✓", cur:"▶", prep:"…", lock:"🔒"}[st];
      const cls = (st==="lock" ? "lk" : st) + (s.relearn ? " relearn" : "");
      const r = st==="ok" ? revOf(lv.id) : null;
      const meta = st==="ok" && s.ecritRedo ? "écrit à refaire" : st==="ok" && s.relearn ? "à réapprendre" : st==="ok" && r && r.due <= today() ? "rappel dû" : st==="ok" ? fr1(s.best) + "/20" + (r ? (r.box >= ANCRE_BOX ? " · ancré" : " · rappel " + frDate(r.due)) : "") : st==="cur" ? (s.qcm ? "écrit à rendre" : s.tries ? s.tries + " essai(s)" : "à faire") : st==="prep" ? "en préparation" : "verrouillé";
      return h("li",null, h("button",{class:"lvl "+cls,type:"button",onclick:()=>{
          if (st==="lock") return toast("Verrouillé : validez d'abord le niveau précédent.");
          if (st==="prep") return toast("Cette leçon sera publiée par la production de nuit. En attendant, faites une révision de la matière.");
          openLevel(lv.id);
        }}, h("span",{class:"lvi","aria-hidden":"true"}, icon), h("span",{class:"grow"}, h("span",{class:"muted small block"},"Niveau " + (lv.idx+1)), lv.t), h("span",{class:"meta"}, meta)));
    })),
    trackPool(t.k,false).length >= 5 ? h("button",{class:"btn",type:"button",onclick:()=>startRevision(t.k)},"Révision de la matière (niveaux validés)") : null,
    h("button",{class:"btn ghost",type:"button",onclick:()=>go("parcours")},"Toutes les matières")
  );
}

// ---------- Leçon d'un niveau ----------
function openLevel(id){
  const lv = LVMAP[id]; const s = lvState(id); const review = isValid(id) && !s.relearn;
  const step = review ? 0 : (s.read==="retenir" ? 2 : s.read===true ? 3 : 0);
  lesson = {id, review, step, maxStep: step, stepStart: Date.now()};
  go("lesson");
}
function minRead(arr, f){ const w = words((arr||[]).join(" ")); return Math.max(f==="r"?15:20, Math.min(f==="r"?90:240, Math.round(w*(f==="r"?0.25:0.2)))); }
function vLesson(){
  if (!lesson || !LVMAP[lesson.id]) return vParcours();
  const lv = LVMAP[lesson.id]; const l = lessonOf(lv);
  if (!l) return vTrack();
  const s = lvState(lv.id);
  const steps = [["Technique", l.tech, "t"], ["Cours", l.fond, "t"], ["À retenir", l.retenir, "r"], ["Évaluation", null]];
  const st = lesson.step;
  const ttsKey = lesson.id + ":" + st;
  if (TTS.on && TTS.key !== ttsKey) ttsStop();
  const dots = h("ol",{class:"steps"}, steps.map((x,i)=>h("li",{class: i===st?"cur": i<st?"done":""}, x[0])));
  let body;
  if (st < 2) body = card("stack read", blocks(steps[st][1]),
    st===1 && Array.isArray(l.sources) && l.sources.length ? h("div",{class:"srcs"}, h("p",{class:"lbl"},"Sources"), h("ul",{class:"pts"}, l.sources.map(x=>h("li",null, h("a",{href:x.u,target:"_blank",rel:"noopener"}, x.t||x.u))))) : null);
  else if (st === 2) body = card("stack read", h("ul",{class:"pts big"}, (l.retenir||[]).map(r=>h("li",null,r))));
  else body = evalCard(lv, l, s);
  // durée minimale de lecture (sauf en révision d'un niveau validé)
  let nextBtn = null;
  if (st < 3){
    const need = ((lesson.review && !lesson.ratt) || st < (lesson.maxStep||0)) ? 0 : minRead(steps[st][1], steps[st][2]);
    const left = ()=> Math.ceil(need - (Date.now()-lesson.stepStart)/1000);
    nextBtn = h("button",{class:"btn primary",type:"button",id:"nextStep",onclick:()=>{
      if (left() > 0) return toast("Lisez encore " + left() + " s avant de continuer.");
      lesson.maxStep = Math.max(lesson.maxStep||0, st+1); lesson.step++; lesson.stepStart = Date.now();
      if (lesson.step === 3 && !lesson.review && !lesson.ratt){ const x = state.lv[lv.id] || (state.lv[lv.id] = {}); x.read = true; save(); }
      render(); window.scrollTo({top:0});
    }}, "Suivant");
    if (left() > 0){
      const upd = ()=>{ const b = document.getElementById("nextStep"); if (!b) return; const r = left(); b.textContent = r > 0 ? "Suivant (" + r + " s)" : "Suivant"; b.classList.toggle("wait", r>0); };
      timers.push(setInterval(upd, 1000)); setTimeout(upd, 0);
    }
  }
  return h("div",{class:"stack"},
    h("div",null,h("p",{class:"lbl"}, TRACKS[lv.track].court + " · niveau " + (lv.idx+1) + (lesson.ratt === "pre" ? " · relecture avant l'exercice (" + lesson.preLbl + ")" : lesson.ratt ? " · rattrapage : relecture complète avant l'évaluation" : lesson.review ? " · révision" : "")),h("h1",{class:"h-l"},l.titre || lv.t)),
    dots,
    st < 3 ? ttsControls(st < 2 ? steps[st][1] : (l.retenir||[]), ttsKey) : null,
    body,
    st < 3 ? lessonNotes(lv.id) : null,
    st < 3 ? h("button",{class:"btn ghost small",type:"button",onclick:()=>askQuestion({type:"lecon", lv:lv.id, titre:l.titre||lv.t, mat:TRACKS[lv.track].court, niv:lv.idx+1})},"❓ Poser une question sur cette leçon") : null,
    h("div",{class:"row spread"},
      st>0 && (lesson.review || st<3) ? h("button",{class:"btn ghost",type:"button",onclick:()=>{lesson.maxStep = Math.max(lesson.maxStep||0, st); lesson.step--; render(); window.scrollTo({top:0});}},"Précédent") : h("button",{class:"btn ghost",type:"button",onclick:()=>{ trackView = lv.track; go("track"); }},"Niveaux"),
      nextBtn)
  );
}
function evalCard(lv, l, s){
  if (lesson.ratt === "pre"){ const then = lesson.rattThen; return card("stack", h("h2",null,"Leçon relue"), h("p",null,"Vous avez relu la leçon en entier : vous pouvez maintenant passer à l'exercice (" + lesson.preLbl + ")."), h("button",{class:"btn primary",type:"button",onclick:()=>{ lesson = null; then(); }},"Passer à l'exercice")); }
  if (lesson.ratt){ const then = lesson.rattThen; return card("stack", h("h2",null,"Évaluation de rattrapage"), h("p",null,"Vous avez relu le cours en entier : vous pouvez maintenant passer l'évaluation de rattrapage, en conditions d'examen. Réussie (12/20 au QCM, 10/20 à l'écrit ou à l'oral), elle rend les points perdus."), h("button",{class:"btn primary",type:"button",onclick:()=>{ lesson = null; then(); }},"Passer l'évaluation de rattrapage")); }
  if (lesson.review) return card("stack", h("p",null,"Niveau validé avec " + fr1(s.best||0) + "/20 le " + frDate(s.ok) + "."), h("p",{class:"muted small"},"Pour vous réentraîner sur cette matière, utilisez la révision de matière (Parcours) ou l'Entraînement."));
  const pool = poolOf(lv);
  const ec = ecritNeeded(lv);
  const oralLevel = lv.track === "oral";
  if (!s.qcm && pool.length >= 5){
    const n = lv.last ? Math.min(20, pool.length) : Math.min(12, Math.max(8, (l.exo && l.exo.n) || 10), pool.length);
    const chrono = n * (lv.track==="log" ? 90 : 60);
    return card("stack",
      h("h2",null,"Évaluation du niveau"),
      h("p",null, n + " questions, " + Math.round(chrono/60) + " minutes, barème officiel (mauvaise réponse : −1" + (lv.track==="log" ? ", −2 en logique" : "") + "). Il faut ", h("b",null,"14/20"), " pour valider" + (ec ? ", puis une copie écrite." : oralLevel ? ", puis une simulation d'oral." : ".")),
      s.tries ? h("p",{class:"muted small"}, "Essais : " + s.tries + " · dernière note " + fr1(s.last||0) + "/20. Chaque essai tire des questions différentes.") : null,
      h("button",{class:"btn primary",type:"button",onclick:()=>conditions({title:"Évaluation · " + lv.t, desc: n + " questions en " + Math.round(chrono/60) + " minutes. Note minimale : 14/20.", start: ()=>startQCM({items:pick(pool,n), title:lv.t, kind:"level", lv:lv.id, chrono})})},"Passer l'évaluation"));
  }
  if (oralLevel) return card("stack", h("h2",null,"Simulation d'oral"), h("p",null,"Deux questions de jury en conditions réelles. Note minimale : 10/20."), h("button",{class:"btn primary",type:"button",onclick:()=>startOral({lv:lv.id})},"Passer l'oral"));
  if (ec){
    const sj = pickSujet(ec.e);
    return card("stack", h("h2",null, s.qcm ? "QCM réussi : place à l'écrit" : "Épreuve écrite du niveau"),
      h("p",null, ec.full ? "Copie complète en " + (ec.dur/3600) + " h, comme au concours." : "Introduction et plan détaillé en " + Math.round(ec.dur/60) + " minutes, sur un sujet du concours ou d'entraînement.", " Note minimale : ", h("b",null,"10/20"), " (auto-évaluation honnête avec la grille du jury)."),
      sj ? h("button",{class:"btn primary",type:"button",onclick:()=>startEcrit(sj, {dur:ec.dur, lv:lv.id})},"Composer") : h("p",{class:"muted"},"Aucun sujet disponible pour cette épreuve."));
  }
  // pas assez de questions et pas d'écrit : validation à la lecture complète
  return card("stack", h("p",null,"Ce niveau n'a pas encore d'évaluation publiée."), h("button",{class:"btn primary",type:"button",onclick:()=>{ validateLevel(lv.id, 14); creditSeance(lv.track); trackView = lv.track; go("track"); }},"Valider la lecture"));
}

// ---------- Vue QCM ----------
function vQuiz(){
  if (!quiz) return vParcours();
  if (quiz.done) return vQuizResult();
  const total = quiz.items.length, it = quiz.items[quiz.i];
  const exam = quiz.mode === "exam";
  const answered = it.pick != null;
  const head = h("div",{class:"qhead"},
    h("div",null,h("p",{class:"lbl"},quiz.title),h("h2",null,"Question " + (quiz.i+1) + " / " + total)),
    quiz.chrono ? h("span",{class:"timer",id:"qtimer"}, fmtTime(quiz.chrono - (Date.now()-quiz.start)/1000)) : null);
  const grid = h("div",{class:"qgrid"}, quiz.items.map((x,i)=>h("button",{type:"button",class:(i===quiz.i?"cur ":"") + (x.pick==null ? "" : x.pick===-1 ? "skip" : (exam ? "ans" : (x.pick===x.a ? "ok" : "ko"))),"aria-label":"Question "+(i+1),onclick:()=>{ if (!exam && quiz.items[quiz.i].pick==null) return; quiz.i=i; render(); }}, String(i+1))));
  const opts = h("div",{class:"opts"}, it.o.map((o,i)=>{
    let cls = "opt";
    if (exam){ if (it.pick===i) cls += " sel"; }
    else if (answered){ if (i===it.a) cls+=" ok"; else if (i===it.pick) cls+=" ko"; }
    return h("button",{class:cls,type:"button",disabled: !exam && answered,onclick:()=>{ if (exam){ it.pick = (it.pick===i ? null : i); render(); } else { it.pick = i; render(); } }}, h("span",{class:"k"},"abcd"[i]+")"), h("span",null,o));
  }));
  const confirmBtn = h("button",{class:"btn primary",type:"button",onclick:(ev)=>{ if (!quiz.confirm){ quiz.confirm = true; ev.target.textContent = "Confirmer la remise (" + quiz.items.filter(x=>x.pick==null).length + " sans réponse)"; return; } finishQCM(false); }}, "Remettre ma copie");
  return h("div",{class:"stack"},
    head, grid,
    card("stack",
      h("div",{class:"row"}, h("span",{class:"tag"}, kindLabel(trackOfQ(it))), h("span",{class:"muted small"}, "+" + weight(it) + " / 0 / −" + weight(it))),
      h("p",{class:"question"}, it.q),
      opts,
      exam ? h("button",{class:"btn ghost"+(it.pick===-1?" on":""),type:"button",onclick:()=>{ it.pick = it.pick===-1 ? null : -1; render(); }}, it.pick===-1 ? "Sans réponse (0 point) ✓" : "Je ne réponds pas (0 point)")
           : (!answered ? h("button",{class:"btn ghost",type:"button",onclick:()=>{ it.pick=-1; render(); }},"Je ne réponds pas (0 point)") : null),
      !exam && answered ? h("div",{class:"expl"}, h("b",null, it.pick===-1 ? "Sans réponse. " : it.pick===it.a ? "Exact. " : "Inexact. "), it.e || "",
        it.ref && it.ref.u ? h("p",{class:"src"}, "Source : ", h("a",{href:it.ref.u,target:"_blank",rel:"noopener"}, it.ref.t || it.ref.u)) : null) : null),
    h("div",{class:"row spread"},
      h("button",{class:"btn ghost",type:"button",disabled:quiz.i===0,onclick:()=>{ quiz.i--; render(); }},"Précédente"),
      quiz.i < total-1 ? h("button",{class:"btn",type:"button",disabled:!exam && !answered,onclick:()=>{ quiz.i++; render(); window.scrollTo({top:0}); }},"Suivante") : (exam ? confirmBtn : h("button",{class:"btn primary",type:"button",disabled:!answered,onclick:()=>finishQCM(false)},"Voir mon résultat"))),
    exam && quiz.i < total-1 ? confirmBtn : null,
    exam ? h("button",{class:"btn ghost small",type:"button",onclick:(ev)=>{ if (!quiz.ab){ quiz.ab = true; ev.target.textContent = "Confirmer l'abandon (copie blanche, note 0)"; return; } quiz.items.forEach(x=>x.pick=null); finishQCM(false); }},"Abandonner l'épreuve") : null,
    exam ? urgenceButton() : null
  );
}
function vQuizResult(){
  const r = quiz.res, note = r.note;
  const pass = quiz.kind==="ratt" ? 12 : quiz.kind==="blanc" ? 10 : PASS;
  const cls = note>=pass ? "admis" : note>=10 ? "admissible" : "ajourne";
  if (quiz.kind === "rappel") return vRappelResult();
  const word = quiz.kind==="level" ? (quiz.verdict==="relearn-ok" ? "RECONSOLIDÉ" : 0) ||  (quiz.verdict==="qcm" ? "QCM RÉUSSI" : note>=PASS ? "VALIDÉ" : "NON VALIDÉ") : quiz.kind==="ratt" ? (note>=12 ? "RATTRAPÉ" : "ÉCHEC") : (note>=14 ? "ADMIS" : note>=10 ? "ADMISSIBLE" : "AJOURNÉ");
  const lv = quiz.lv ? LVMAP[quiz.lv] : null;
  const msg = {
    valid: "Niveau validé. Le niveau suivant est déverrouillé.",
    qcm: lv && lv.track==="oral" ? "QCM réussi. Pour valider le niveau, passez maintenant la simulation d'oral." : "QCM réussi. Pour valider le niveau, il reste la copie écrite.",
    "relearn-ok": "Niveau reconsolidé : il compte de nouveau dans votre programme acquis et revient en rappel demain.",
    fail: "Note insuffisante (14/20 exigés). Relisez « À retenir » puis repassez l'évaluation : les questions changeront.",
    "ratt-ok": "Rattrapage réussi : les points perdus vous sont rendus.",
    "ratt-ko": "Rattrapage échoué : vous pouvez réessayer avant la date limite."
  }[quiz.verdict];
  return h("div",{class:"stack"},
    card("result",
      h("p",{class:"lbl"}, quiz.title + (quiz.timeout ? " · temps écoulé" : "")),
      h("p",{class:"note-big"}, fr1(note) + " / 20"),
      h("p",{class:"muted"}, r.ok + " bonne(s) réponse(s), " + r.ko + " erreur(s), " + r.sk + " sans réponse · " + r.pts + " pt sur " + r.max),
      h("div",{class:"stampwrap"}, h("span",{class:"stamp " + cls}, word))),
    msg ? h("p",{class:"box"+(note>=pass?"":" warn")}, msg) : null,
    card("stack", h("h2",null,"Correction"),
      quiz.items.map((x,i)=>h("div",{class:"miss"},
        h("p",{class:"q-s"}, (i+1) + ". " + x.q),
        h("p",null, x.pick===x.a ? h("span",{class:"good"},"✓ ") : x.pick==null||x.pick===-1 ? h("span",{class:"muted"},"— ") : h("span",{class:"bad"},"✗ "), "Réponse : ", h("b",null, x.o[x.a]), x.pick!=null && x.pick>=0 && x.pick!==x.a ? h("span",{class:"muted"}, " (vous : " + x.o[x.pick] + ")") : null),
        x.pick!=null && x.pick>=0 && x.pick!==x.a && x.ed && x.ed[x.pick] ? h("p",{class:"small bad"}, "Pourquoi « " + x.o[x.pick] + " » est faux : " + x.ed[x.pick]) : null,
        x.e ? h("p",{class:"muted small"}, x.e) : null,
        h("button",{class:"link small",type:"button",onclick:()=>askQuestion({type:"qcm", lv: TAG2LV[x.tag] || null, mat: kindLabel(trackOfQ(x)), q:x.q, rep:x.o[x.a], mine: x.pick!=null && x.pick>=0 && x.pick!==x.a ? x.o[x.pick] : "", e:x.e||""})},"Poser une question"),
        x.ref && x.ref.u ? h("p",{class:"src"}, "Source : ", h("a",{href:x.ref.u,target:"_blank",rel:"noopener"}, x.ref.t || x.ref.u)) : null,
        reportUrl(x) ? h("p",{class:"src"}, h("a",{href:reportUrl(x),target:"_blank",rel:"noopener"},"Signaler une erreur")) : null))),
    h("div",{class:"row"},
      quiz.verdict==="qcm" && lv ? h("button",{class:"btn primary",type:"button",onclick:()=>openLevel(lv.id)}, lv.track==="oral" ? "Passer l'oral" : "Passer à l'écrit") : null,
      quiz.verdict==="fail" && lv ? h("button",{class:"btn primary",type:"button",onclick:()=>openLevel(lv.id)},"Relire « À retenir »") : null,
      quiz.verdict==="valid" && lv && currentLevel(lv.track) && levelStatus(currentLevel(lv.track))==="cur" ? h("button",{class:"btn primary",type:"button",onclick:()=>openLevel(currentLevel(lv.track).id)},"Niveau suivant") : null,
      h("button",{class:"btn",type:"button",onclick:()=>go("home")},"Aujourd'hui"))
  );
}

// ---------- Vue écrit ----------
function vEcrit(){
  if (!ecrit) return vTrain();
  const s = ecrit.s, E = EPREUVES[s.e];
  let target = null; const mt = s.t.match(/en (\d+) mots/); if (mt) target = Number(mt[1]);
  let support = null;
  if (s.texte) support = h("details",{class:"card",open:true}, h("summary",null,"Texte à résumer (" + words(TEXTE_CONTRACTION) + " mots, texte original d'entraînement)"), h("div",{class:"reading"}, TEXTE_CONTRACTION));
  if (s.dossier) support = h("div",{class:"stack tight"}, h("p",{class:"box"}, DOSSIER_SYNTHESE.consigne), DOSSIER_SYNTHESE.docs.map(d=>h("details",{class:"card"}, h("summary",null,d.t), h("p",{class:"para"}, d.c))));
  const headTitle = h("div",null,h("p",{class:"lbl"}, E.label + (ecrit.lv ? " · niveau " + (LVMAP[ecrit.lv].idx+1) : ecrit.ratt ? " · rattrapage" : "")), h("h2",null, s.src==="officiel" ? "Sujet officiel · " + s.ref : "Sujet d'entraînement"));
  if (ecrit.phase === "write"){
    const counter = h("span",{class:"muted"});
    const ta = h("textarea",{class:"copy",id:"copy","aria-label":"Votre copie",placeholder:"Rédigez ici. Le texte est conservé tant que l'épreuve dure.", spellcheck:"false", autocomplete:"off", autocorrect:"off"});
    ta.value = ecrit.text;
    const upd = ()=>{ const w = words(ta.value); if (target){ counter.textContent = w + " mots · fourchette " + Math.round(target*0.9) + " à " + Math.round(target*1.1); counter.className = (w>=target*0.9 && w<=target*1.1) ? "good" : "muted"; } else counter.textContent = w + " mots"; };
    ta.addEventListener("input",()=>{ ecrit.text = ta.value; upd(); }); upd();
    const tick = ()=>{ if (!ecrit || ecrit.phase!=="write") return; const left = ecrit.dur-(Date.now()-ecrit.start)/1000; const t=document.getElementById("etimer"); if(t){ t.textContent = fmtTime(left); t.classList.toggle("low",left<600);} if (left<=0){ endWriting(true); } };
    timers.push(setInterval(tick,1000)); setTimeout(tick,0);
    return h("div",{class:"stack"},
      h("div",{class:"qhead"}, headTitle, h("span",{class:"timer",id:"etimer"})),
      h("p",{class:"sujet"}, s.t), support,
      ecrit.papier ? card("stack soft", h("p",null, h("b",null,"Composition sur papier. "), "Rédigez sur des feuilles, sans brouillon visible ni document. Laissez le téléphone posé, écran allumé : quitter l'appli annule l'épreuve. À la fin, remettez la copie ici puis photographiez chaque page."), h("p",{class:"muted small"},"Numérotez vos pages et écrivez lisiblement : votre correcteur lira les photos.")) : [ta, counter],
      h("button",{class:"btn primary",type:"button",onclick:(ev)=>{ if (!ecrit.papier && words(ecrit.text) < 40) return toast("Rédigez au moins votre introduction et votre plan avant de remettre."); if (!ecrit.cf){ ecrit.cf = true; ev.target.textContent = "Confirmer la remise de la copie"; return; } endWriting(false); }},"Remettre ma copie"),
      h("button",{class:"btn ghost small",type:"button",onclick:(ev)=>{ if (!ecrit.ab){ ecrit.ab = true; ev.target.textContent = "Confirmer l'abandon (copie non notée)"; return; } examFinish(); ecrit = null; go("home"); }},"Abandonner l'épreuve"),
      urgenceButton());
  }
  if (ecrit.phase === "grade"){
    const grille = h("div",{class:"stack tight"}, E.grille.map((g,i)=>h("label",{class:"chk"}, h("input",{type:"checkbox",id:"g"+i,checked:ecrit.checks[i]||null,onchange:(ev)=>{ ecrit.checks[i]=ev.target.checked; }}), h("span",null,g))));
    return h("div",{class:"stack"},
      h("div",{class:"qhead"}, headTitle, h("span",{class:"pill"}, ecrit.timeout ? "Temps écoulé" : "Copie remise")),
      h("p",{class:"sujet"}, s.t),
      ecrit.papier ? card("stack", h("h3",null,"Photographiez votre copie (" + ecrit.photos.length + " page" + (ecrit.photos.length>1?"s":"") + ")"),
          h("p",{class:"muted small"},"Facultatif : utile seulement si vous voulez faire corriger cette copie. Une photo par page, à plat, bien éclairée ; elles restent dans le téléphone."),
          h("div",{class:"pages"}, ecrit.photos.map((b,i)=>h("img",{src:URL.createObjectURL(b),alt:"Page " + (i+1)}))),
          h("label",{class:"btn"}, "📷 Ajouter des pages", h("input",{type:"file",accept:"image/*",capture:"environment",multiple:true,hidden:true,onchange:async(ev)=>{ for (const f of ev.target.files){ try { ecrit.photos.push(await shrinkPhoto(f)); } catch(e){} } render(); }})))
        : card("stack read", h("h3",null,"Votre copie (" + words(ecrit.text) + " mots)"), h("div",{class:"reading"}, ecrit.text || "(vide)")),
      card("stack", h("h3",null,"Auto-évaluation"), autoBias() > 1 ? h("p",{class:"box warn"},"Vos correcteurs vous notent en moyenne " + fr1(autoBias()) + " point(s) de moins que vous : cet écart sera retiré de votre note.") : null, h("p",{class:"muted small"},"Cochez honnêtement ce que votre copie réussit vraiment. Le plan corrigé s'affiche ensuite."), grille,
        h("button",{class:"btn primary",type:"button",onclick:gradeEcrit},"Valider ma note")));
  }
  const cpy = copyById(ecrit.cid);
  const msg = {evidence: ecrit.papier ? "Copie enregistrée, mais elle ne peut pas valider le niveau sans au moins une photo des pages (preuve du travail). Recommencez en photographiant votre copie." : "Copie enregistrée, mais trop courte pour valider le niveau (au moins " + (ecrit.dur >= 7200 ? 600 : ecrit.dur >= 3600 ? 350 : 150) + " mots pour cette durée). Recommencez l'exercice.", "redo-ok":"Copie suffisante : l'écrit à refaire est levé. Vous pouvez la faire corriger si vous le souhaitez.", valid:"Copie suffisante : niveau validé.", fail:"Copie insuffisante (10/20 exigés) : recommencez l'exercice sur un autre sujet.", "ratt-ok":"Rattrapage réussi : points récupérés.", "ratt-ko":"Rattrapage échoué : réessayez avant la date limite."}[ecrit.verdict];
  return h("div",{class:"stack"},
    card("result", h("p",{class:"lbl"}, E.label), h("p",{class:"note-big"}, fr1(ecrit.note) + " / 20"), h("p",{class:"muted"}, (ecrit.papier ? "copie manuscrite · " + ecrit.photos.length + " page(s)" : words(ecrit.text) + " mots") + " · " + fmtTime(ecrit.realDur) + (ecrit.cut ? " · auto-évaluation " + fr1(ecrit.noteAuto) + " − " + fr1(ecrit.cut) + " d'écart mesuré" : ""))),
    msg ? h("p",{class:"box"+(ecrit.note>=10?"":" warn")}, msg) : null,
    h("div",{class:"row"},
      (ecrit.verdict==="fail" || ecrit.verdict==="evidence") && ecrit.lv ? h("button",{class:"btn primary",type:"button",onclick:()=>openLevel(ecrit.lv)},"Recommencer l'écrit") : null,
      ecrit.verdict==="valid" && ecrit.lv && currentLevel(LVMAP[ecrit.lv].track) ? h("button",{class:"btn primary",type:"button",onclick:()=>openLevel(currentLevel(LVMAP[ecrit.lv].track).id)},"Niveau suivant") : null,
      h("button",{class:"btn",type:"button",onclick:()=>{ ecrit = null; go("home"); }},"Aujourd'hui")),
    s.plan && s.plan.length ? card("stack read", h("h3",null,"Plan proposé (corrigé indicatif)"), blocks(s.plan.map(p=>"- "+p))) : card("soft", h("p",null,"Pas de plan corrigé pour ce sujet.")),
    cpy ? card("stack soft", h("div",{class:"row spread"}, h("h3",null,"Faire corriger cette copie"), h("span",{class:"pill"},"Facultatif")),
      h("p",{class:"small muted"},"Si vous le souhaitez, envoyez la copie à un correcteur (formateur, ancien admis, autre candidat) ou demandez un avis à Claude. Ce n'est pas une étape obligatoire : votre progression continue sans. La copie reste disponible dans Entraînement > Mes copies pour l'envoyer plus tard."),
      h("div",{class:"row"}, h("button",{class:"btn small",type:"button",onclick:()=>{ copieView = cpy.id; go("copie"); }},"Envoyer à un correcteur"), h("button",{class:"btn small ghost",type:"button",onclick:()=>askIA(cpy)},"Avis de Claude"))) : null,
  );
}
function vChoixEcrit(){
  const order = activeTracks().filter(k=>TRACKS[k].ecrit && EPREUVES[TRACKS[k].ecrit]).map(k=>TRACKS[k].ecrit);
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Séance d'écrit en conditions"), h("h1",null,"Choisir l'épreuve")),
    h("p",{class:"muted"},"Copie complète en temps réel, ou en 2 heures si votre créneau est plus court. Une épreuve s'ouvre quand son niveau de méthode est validé dans le parcours."),
    order.map(e=>{
      const E = EPREUVES[e], open = isValid(METHOD_LEVEL[e]), sj = pickSujet(e);
      if (!sj) return null;
      return card("stack tight"+(open?"":" dim"), h("p",{class:"lbl"}, E.duree/60 + " h · coef. " + E.coef), h("h2",null,E.label),
        open && sj ? h("div",{class:"row"}, h("button",{class:"btn primary small",type:"button",onclick:()=>avecLecon(LVMAP[METHOD_LEVEL[e]], "écrit en conditions", ()=>startEcrit(sj,{dur:E.duree*60}))},"Durée réelle (" + E.duree/60 + " h)"), h("button",{class:"btn small",type:"button",onclick:()=>avecLecon(LVMAP[METHOD_LEVEL[e]], "écrit en conditions", ()=>startEcrit(sj,{dur:7200}))},"2 heures"))
          : h("p",{class:"muted small"}, "🔒 Validez d'abord « " + LVMAP[METHOD_LEVEL[e]].t + " »."));
    }));
}

// ---------- Vue oral ----------
function vOral(){
  if (!oralS) return vTrain();
  if (oralS.phase === "done"){
    const msg = {valid:"Oral suffisant : niveau validé.", fail:"Oral insuffisant (10/20 exigés) : recommencez.", "ratt-ok":"Rattrapage réussi : points récupérés.", "ratt-ko":"Rattrapage échoué."}[oralS.verdict];
    return h("div",{class:"stack"}, card("result", h("p",{class:"lbl"},"Simulation d'oral"), h("p",{class:"note-big"}, fr1(oralS.note) + " / 20")), msg ? h("p",{class:"box"}, msg) : null,
      card("stack", h("h3",null,"Pistes du jury"), oralS.qs.map(i=>h("div",{class:"miss"}, h("p",{class:"q-s"}, ORAL[i][0]), h("p",{class:"muted small"}, ORAL[i][1])))),
      h("button",{class:"btn",type:"button",onclick:()=>{ oralS = null; go("home"); }},"Aujourd'hui"));
  }
  const [q] = ORAL[oralS.qs[oralS.j]];
  const dur = oralS.phase==="prep" ? 120 : 300;
  const tick = ()=>{ const left = dur-(Date.now()-oralS.start)/1000; const t=document.getElementById("otimer"); if(t){ t.textContent = left>0 ? fmtTime(left) : "Temps écoulé"; t.classList.toggle("low",left<30);} };
  timers.push(setInterval(tick,1000)); setTimeout(tick,0);
  const ta = h("textarea",{id:"oral-notes",rows:"5","aria-label":"Notes",placeholder: oralS.phase==="prep" ? "Vos idées : problématique, deux parties, exemples." : "Répondez à voix haute ; notez ici les points clés."});
  ta.value = oralS.notes; ta.addEventListener("input",()=>{ oralS.notes = ta.value; });
  const ck = oralS.checks[oralS.j];
  return h("div",{class:"stack"},
    h("div",{class:"qhead"}, h("div",null,h("p",{class:"lbl"},"Oral · question " + (oralS.j+1) + " / 2"),h("h1",null,"Face au jury")), h("span",{class:"timer",id:"otimer"})),
    card("stack",
      h("p",{class:"lbl"}, oralS.phase==="prep" ? "Préparation · 2 minutes" : "Réponse à voix haute · 5 minutes"),
      h("p",{class:"question"}, q), ta,
      oralS.phase==="rep" ? h("div",{class:"stack tight"}, h("h3",null,"Grille du jury (cochez ce que vous avez réussi)"), GRILLE_ORAL.map((g,i)=>h("label",{class:"chk"},h("input",{type:"checkbox",checked:ck[i]||null,onchange:(ev)=>{ck[i]=ev.target.checked;}}),h("span",null,g)))) : null,
      h("button",{class:"btn primary",type:"button",onclick:oralNext}, oralS.phase==="prep" ? "Je réponds" : oralS.j===0 ? "Question suivante" : "Terminer l'oral")),
    urgenceButton()
  );
}

// ---------- Entraînement ----------
let annalesOpen = false;
function vTrain(){
  const pre = ["fr","ang","cg","log"].flatMap(k=>trackPool(k,true)).length;
  return h("div",{class:"stack"},
    h("div",null,h("p",{class:"lbl"},"En plus du parcours"),h("h1",null,"Entraînement")),
    card("stack", h("h2",null,"Présélection blanche"), h("p",{class:"muted small"},"45 questions en 45 minutes, barème officiel, conditions d'examen. Questions tirées des niveaux débloqués (" + pre + " disponibles)."),
      h("button",{class:"btn accent",type:"button",disabled:pre<30,onclick:()=>startBlanc()}, pre<30 ? "S'ouvre à 30 questions débloquées" : "Lancer la présélection blanche")),
    annalesCard(),
    card("stack", h("h2",null,"Mes copies et corrections"), h("p",{class:"muted small"}, (()=>{ const cs = state.copies||[]; const corr = cs.filter(c=>humanCorr(c).length).length, att = cs.filter(c=>c.sent && !humanCorr(c).length).length; return cs.length + " copie(s) · " + corr + " corrigée(s) par un correcteur · " + att + " en attente"; })()),
      h("div",{class:"row"}, h("button",{class:"btn primary",type:"button",onclick:()=>go("copies")},"Mes copies"), h("button",{class:"btn",type:"button",onclick:()=>askQuestion(null)},"Poser une question"), h("button",{class:"btn ghost",type:"button",onclick:()=>go("mentors")},"Mes correcteurs"))),
    card("stack", h("h2",null,"Rappels espacés et fiches"), h("p",{class:"muted small"}, (()=>{ const m = memStats(); return m.dus + " niveau(x) à rappeler aujourd'hui · " + m.ancres + "/" + m.valides + " niveaux ancrés" + (m.taux != null ? " · " + m.taux + " % de rappels réussis (90 j)" : ""); })()),
      h("div",{class:"row"}, h("button",{class:"btn primary",type:"button",disabled:!dueLevels().length||null,onclick:()=>startRappel(null)},"Rappel du jour"), h("button",{class:"btn",type:"button",onclick:()=>go("fiches")},"Mes fiches"))),
    remedCard(), card("stack tight", h("h2",null,"Analyses des enjeux contemporains"), h("p",{class:"muted small"}, ANALYSES.length + " analyse(s) publiée(s), une par jour."), h("button",{class:"btn",type:"button",onclick:()=>go("analyses")},"Lire les analyses")),
    card("stack", h("h2",null,"Révision des erreurs"), h("p",{class:"muted small"}, Object.keys(state.wrong).length + " question(s) ratée(s)."), h("button",{class:"btn",type:"button",onclick:()=>startErreurs()},"Lancer")),
    card("stack", h("h2",null,"Séries libres (correction immédiate)"), h("p",{class:"muted small"},"Uniquement sur les niveaux déjà validés. Sans enjeu : elles ne valident ni niveau ni séance."),
      h("div",{class:"list"}, PROGRAMME.filter(t=>t.k!=="oral" && activeTracks().includes(t.k)).map(t=>{ const pool = trackPool(t.k,false); return h("button",{class:"item",type:"button",disabled:pool.length<5,onclick:()=>avecLecon(leconFaible([t.k]), "série libre · " + t.court, ()=>startQCM({items:pick(pool,Math.min(10,pool.length)), title:"Série libre · " + t.court, kind:"train", mode:"train"}))}, h("span",{class:"grow"}, t.court), h("span",{class:"meta"}, pool.length<5 ? "🔒" : pool.length + " q.")); }))),
    card("stack", h("h2",null,"Écrits en conditions"), h("p",{class:"muted small"},"Sujets officiels et sujets d'entraînement ; chaque épreuve s'ouvre avec son niveau de méthode."), h("button",{class:"btn",type:"button",onclick:()=>go("choixecrit")},"Choisir une épreuve")),
    card("stack", h("h2",null,"Simulation d'oral"), h("p",{class:"muted small"},"Deux questions de jury, préparation et réponse chronométrées."), h("button",{class:"btn",type:"button",disabled:!isValid("or01"),onclick:()=>avecLecon(oralLecon(), "simulation d'oral", ()=>startOral())}, isValid("or01") ? "Passer un oral" : "🔒 Après le niveau 1 de l'oral")),
    annalesSection()
  );
}
function annalesSection(){
  const det = h("details",{class:"card",open:annalesOpen||null, ontoggle:(ev)=>{annalesOpen = ev.target.open;}});
  det.append(h("summary",null,"Mes annales : ajouter des questions (" + state.custom.length + ")"));
  const sel = h("select",{id:"anM"}, [["fr","Français"],["cg","Culture générale"],["ang","Anglais"],["log","Logique"],["pes","PES"],["dc","Droit constitutionnel"],["da","Droit administratif"]].map(([k,l])=>h("option",{value:k},l)));
  const q = h("textarea",{id:"anQ",rows:"2",placeholder:"Énoncé de la question"});
  const opts = [0,1,2,3].map(i=>h("input",{type:"text",id:"anO"+i,placeholder:"Proposition " + "abcd"[i]}));
  const ans = h("select",{id:"anA"}, [0,1,2,3].map(i=>h("option",{value:String(i)},"Bonne réponse : " + "abcd"[i])));
  const ex = h("input",{type:"text",id:"anE",placeholder:"Explication ou source (facultatif)"});
  det.append(h("form",{class:"stack tight",onsubmit:(ev)=>{
    ev.preventDefault(); const o = opts.map(i=>i.value.trim());
    if (!q.value.trim() || o.some(x=>!x)) { toast("Remplissez l'énoncé et les quatre propositions."); return; }
    state.custom.push({id:"c"+Date.now().toString(36), m:sel.value, tag:"annales", q:q.value.trim(), o, a:Number(ans.value), e:ex.value.trim()});
    save(); annalesOpen = true; toast("Question ajoutée à la révision des erreurs et aux séries"); render();
  }},
    h("p",{class:"muted small"},"Ajoutez les questions des cours préparatoires officiels ou des annales. Elles entrent dans les séries libres."),
    sel, q, opts, ans, ex, h("button",{class:"btn primary",type:"submit"},"Ajouter")));
  if (state.custom.length) det.append(h("div",{class:"list"}, state.custom.slice().reverse().map(c=>h("div",{class:"item"},
    h("span",{class:"grow"}, c.q), h("button",{class:"link",type:"button",onclick:()=>{ state.custom = state.custom.filter(x=>x.id!==c.id); save(); annalesOpen=true; render(); }},"Retirer")))));
  return det;
}

// ---------- Sanction ----------
function vSanction(){
  const s = state.pendingSanction || state.sanctions[state.sanctions.length-1];
  const left = Math.ceil((state.blockUntil - Date.now())/1000);
  if (left > 0){ timers.push(setInterval(()=>{ const t = document.getElementById("blk"); const r = Math.ceil((state.blockUntil - Date.now())/1000); if (r<=0){ clearTimers(); render(); } else if (t) t.textContent = fmtTime(r); }, 1000)); }
  return h("div",{class:"stack sanction"},
    h("div",{class:"center"}, h("span",{class:"stamp ajourne"},"FRAUDE"), h("h1",null,"Épreuve annulée")),
    card("stack",
      h("p",null, s ? s.reason + (s.what ? " (« " + s.what + " »)" : "") + "." : "Sortie de l'appli pendant l'épreuve."),
      h("ul",{class:"pts"},
        h("li",null,"Épreuve annulée, aucune note enregistrée."),
        s && s.reverted.length ? h("li",null,"Niveaux reverrouillés : " + s.reverted.map(id=>"« " + LVMAP[id].t + " »").join(" et ") + ".") : h("li",null,"Aucun niveau validé à reverrouiller."),
        h("li",null,"Points retirés : −" + (s ? s.xp : 150) + " XP.")),
      left > 0 ? h("p",{class:"box warn"},"Appli bloquée encore ", h("b",{id:"blk"}, fmtTime(left)), ".")
        : h("button",{class:"btn primary",type:"button",onclick:()=>{ state.pendingSanction = null; save(); go("home"); }},"J'ai compris"))
  );
}

// ---------- Interruption et urgence ----------
function vInterruption(){
  const it = state.interrupt; if (!it) return vHome();
  const left = jokersLeft();
  const when = new Date(it.at); const hm = pad(when.getHours()) + " h " + pad(when.getMinutes());
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Épreuve interrompue à " + hm), h("h1",{class:"h-l"},"Vous avez quitté l'appli")),
    card("stack",
      h("p",null, "L'épreuve « " + (it.title||"") + " » est annulée : vous la recommencerez avec d'autres questions. Que s'est-il passé ?"),
      left > 0 ? h("button",{class:"btn primary",type:"button",onclick:justifyInterrupt},"Appel entrant ou urgence") : h("p",{class:"box warn"},"Vous avez déjà utilisé vos 3 interruptions justifiées des 30 derniers jours : cette sortie est sanctionnée."),
      left > 0 ? h("p",{class:"muted small"},"Déclaration sur l'honneur. Interruptions justifiées restantes sur 30 jours : " + left + " / " + JOKERS + ". Aucune sanction, mais l'épreuve est à refaire.") : null,
      h("button",{class: left > 0 ? "btn" : "btn primary",type:"button",onclick:()=>{ sanction("Sortie de l'appli pendant l'épreuve", state.interrupt); render(); }}, left > 0 ? "J'ai quitté l'appli pour une autre raison" : "Voir la sanction")),
    h("p",{class:"note"},"Pour éviter les interruptions : mode « Ne pas déranger » pendant les épreuves. Vous pouvez y autoriser vos contacts favoris ou les appels répétés, pour rester joignable en cas d'urgence familiale.")
  );
}
const SECOURS = [["Police secours","170"],["Police secours","110"],["Police secours","111"],["Sapeurs-pompiers","180"],["Assistance médicale","185"]];
function vUrgence(){
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Épreuve suspendue sans sanction"), h("h1",null,"Urgence")),
    card("stack",
      h("p",null,"Vous pouvez quitter l'appli librement. L'épreuve est annulée sans pénalité ; vous la recommencerez plus tard."),
      h("div",{class:"list"}, SECOURS.map(([l,n])=>h("a",{class:"item",href:"tel:"+n}, h("span",{class:"grow"}, h("b",null,l)), h("span",{class:"big-n"}, n)))),
      h("a",{class:"btn",href:"tel:"},"Ouvrir le téléphone"),
      h("p",{class:"src"},"Numéros d'urgence en Côte d'Ivoire : ", h("a",{href:"https://voyage.gc.ca/assistance/ambassades-consulats/cote-d-ivoire",target:"_blank",rel:"noopener"},"Gouvernement du Canada, voyage.gc.ca"))),
    h("button",{class:"btn ghost",type:"button",onclick:()=>go("home")},"Retour à l'accueil"));
}


// ---------- Lecture à voix haute des leçons (synthèse vocale du téléphone) ----------
const TTS = {on:false, paused:false, parts:[], idx:0, key:null};
const ttsSupported = ()=> "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
function ttsVoice(){
  try { const vs = speechSynthesis.getVoices(); return vs.find(v=>/^fr[-_]FR/i.test(v.lang) && /google/i.test(v.name)) || vs.find(v=>/^fr[-_]FR/i.test(v.lang)) || vs.find(v=>/^fr/i.test(v.lang)) || null; } catch(e){ return null; }
}
if (ttsSupported()) { try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = ()=>{}; } catch(e){} }
function ttsText(arr){
  return (arr||[]).map(s=>{
    if (s.startsWith("## ")) return s.slice(3) + ".";
    if (s.startsWith("- ")) return s.slice(2);
    if (s.startsWith("> ")) return s.slice(2);
    if (s.startsWith("! ")) return "Attention, piège : " + s.slice(2);
    if (s.startsWith("~ ")) return "Exemple : " + s.slice(2);
    if (s.startsWith("= ")) return "Objectif : " + s.slice(2);
    if (s.startsWith("? ")) return "Exercice : " + s.slice(2).split("||")[0] + " Cherchez la réponse, puis affichez la correction à l'écran.";
    return s;
  }).join(" ").replace(/\s+/g," ").replace(/ · /g,", ").replace(/→/g," donne ").replace(/±/g,"plus ou moins ").replace(/−/g,"moins ");
}
function ttsChunks(text){
  const sent = text.match(/[^.!?;:]+[.!?;:]*\s*/g) || [text];
  const out = []; let cur = "";
  for (const s of sent){ if ((cur + s).length > 220 && cur){ out.push(cur.trim()); cur = ""; } cur += s; }
  if (cur.trim()) out.push(cur.trim());
  return out;
}
function ttsSpeakNext(){
  if (!TTS.on || TTS.paused) return;
  if (TTS.idx >= TTS.parts.length){ ttsStop(); return; }
  const u = new SpeechSynthesisUtterance(TTS.parts[TTS.idx]);
  u.lang = "fr-FR"; const v = ttsVoice(); if (v) u.voice = v; u.rate = state.ttsRate || 1;
  u.onend = ()=>{ if (!TTS.on || TTS.paused) return; TTS.idx++; ttsSpeakNext(); };
  u.onerror = ()=>{ if (!TTS.on || TTS.paused) return; TTS.idx++; ttsSpeakNext(); };
  speechSynthesis.speak(u); ttsBar();
}
function ttsStart(arr, key){
  if (!ttsSupported()) return toast("La lecture à voix haute n'est pas disponible sur ce navigateur.");
  try { speechSynthesis.cancel(); } catch(e){}
  TTS.parts = ttsChunks(ttsText(arr)); TTS.idx = 0; TTS.on = true; TTS.paused = false; TTS.key = key;
  if (!state.exam) wake(true);
  ttsSpeakNext(); ttsBar();
}
function ttsPause(){ if (!TTS.on) return; TTS.paused = true; try { speechSynthesis.cancel(); } catch(e){} ttsBar(); }
function ttsResume(){ if (!TTS.on) return; TTS.paused = false; ttsSpeakNext(); ttsBar(); }
function ttsStop(){ const was = TTS.on; TTS.on = false; TTS.paused = false; TTS.key = null; try { if (ttsSupported()) speechSynthesis.cancel(); } catch(e){} if (was && !state.exam) wake(false); ttsBar(); }
document.addEventListener("visibilitychange", ()=>{ if (document.hidden && TTS.on && !TTS.paused) ttsPause(); });
function ttsBar(){
  const el = document.getElementById("ttsbar"); if (!el) return;
  const key = el.dataset.key, arr = TTS_SOURCES[key] || [];
  const mine = TTS.on && TTS.key === key;
  el.replaceChildren(...[
    !mine ? h("button",{class:"btn small primary",type:"button",onclick:()=>ttsStart(arr, key)},"🔊 Écouter")
      : TTS.paused ? h("button",{class:"btn small primary",type:"button",onclick:ttsResume},"▶ Reprendre")
      : h("button",{class:"btn small",type:"button",onclick:ttsPause},"⏸ Pause"),
    mine ? h("button",{class:"btn small ghost",type:"button",onclick:ttsStop},"⏹ Arrêter") : null,
    h("select",{class:"ttsrate","aria-label":"Vitesse de lecture",onchange:(ev)=>{ state.ttsRate = Number(ev.target.value); save(); if (mine && !TTS.paused){ ttsPause(); ttsResume(); } }},
      [["0.8","Lent"],["1","Normal"],["1.2","Rapide"],["1.4","Très rapide"]].map(([v,l])=>h("option",{value:v,selected:String(state.ttsRate||1)===v||null}, l))),
    mine ? h("span",{class:"muted small"}, "Passage " + Math.min(TTS.idx+1, TTS.parts.length) + "/" + TTS.parts.length) : null].filter(Boolean));
}
const TTS_SOURCES = {};
function ttsControls(arr, key){
  if (!ttsSupported()) return null;
  TTS_SOURCES[key] = arr;
  const el = h("div",{class:"ttsbar",id:"ttsbar","data-key":key});
  setTimeout(ttsBar, 0);
  return el;
}


// ---------- Profil ----------
function vProfil(){
  const p = state.profile, ind = indice(), nv = grade(ind);
  const pct = nv.next ? Math.round((ind.total-nv.cur[0])/(nv.next[0]-nv.cur[0])*100) : 100;
  const f = (k, label, type, ph)=>h("label",{class:"field"}, h("span",{class:"lbl"},label), h("input",{type:type||"text",value:p[k]||"",placeholder:ph||"",onchange:(ev)=>{ p[k]=ev.target.value.trim(); save(); render(); }}));
  const ms = PROGRAMME.map(t=>t.k).filter(k=>state.stats[k]);
  const rows = ms.map(k=>{ const st=state.stats[k]; const v = st.n?Math.round(st.ok/st.n*100):0; return h("div",{class:"mrow"}, h("span",null,kindLabel(k)), bar(v, v<50), h("span",null,v+" %")); });
  return h("div",{class:"stack"},
    h("div",null,h("p",{class:"lbl"},"Candidat"),h("h1",null, ((p.nom||"") + " " + (p.prenoms||"")).trim() || "Mon profil")),
    card("stack", photoCard()),
    card("stack",
      h("div",{class:"row spread"}, h("div",null,h("p",{class:"lbl"},"Grade"),h("h2",null,nv.cur[1])), h("b",{class:"big-n"}, "Indice " + ind.total)),
      bar(pct),
      h("p",{class:"muted small"}, (nv.next ? "Indice " + nv.next[0] + " pour « " + nv.next[1] + " » (encore " + (nv.next[0]-ind.total) + " points). " : "Grade maximal atteint. ") + "Le grade suit l'indice de préparation : programme acquis, qualité, assiduité et dossier."),
      h("p",{class:"muted small"}, state.xp + " XP : l'XP mesure votre activité. Bonne réponse en épreuve +10, niveau validé +60, copie +50, oral +30, présélection blanche +40. Séance manquée : −2 par minute ; sortie pendant une épreuve : −150.")),
    card("stack",
      h("h2",null,"Indice de préparation : " + ind.total + " / 100"),
      h("div",{class:"mrow"}, h("span",null,"Programme validé"), bar(ind.parts.couverture/40*100), h("span",null, ind.parts.couverture + "/40")),
      h("div",{class:"mrow"}, h("span",null,"Qualité (notes)"), bar(ind.parts.maitrise/20*100), h("span",null, ind.parts.maitrise + "/20")),
      h("div",{class:"mrow"}, h("span",null,"Assiduité (28 j)"), bar(ind.parts.assiduite/25*100, ind.parts.assiduite<15), h("span",null, ind.parts.assiduite + "/25")),
      h("div",{class:"mrow"}, h("span",null,"Dossier"), bar(ind.parts.dossier/15*100, ind.parts.dossier<8), h("span",null, ind.parts.dossier + "/15")),
      h("p",{class:"note"},"Indicateur interne de l'appli, pas une probabilité de réussite. Assiduité : " + ind.ok + " séance(s) faite(s) ou rattrapée(s) sur " + ind.due + " prévue(s) depuis 28 jours.")),
    card("stack",
      h("h2",null,"Identité"),
      h("div",{class:"grid2"}, f("nom","Nom"), f("prenoms","Prénoms"), f("naissance","Date de naissance","date"), f("ville","Ville")),
      profilFields(()=>render()),
      h("div",{class:"row spread"}, h("span",{class:"lbl"},"Concours préparés : " + myConcours().length), h("button",{class:"btn small",type:"button",onclick:()=>go("concours")},"Choisir mes concours")),
      h("p",{class:"muted small"},"Le diplôme, la situation et la date de naissance servent à vérifier les conditions d'accès aux concours. Ces informations restent dans votre téléphone.")),
    securityCard(),
    card("stack",
      h("h2",null,"Emploi du temps et rappels"),
      h("div",{class:"stack tight"},
        h("label",{class:"chk"}, h("input",{type:"radio",name:"rythme",checked:modeHebdo()||null,onchange:()=>{ choisirRythme(true); toast("Rythme hebdomadaire : mettez à jour l'agenda du téléphone."); render(); }}),
          h("span",null,"Objectif hebdomadaire (recommandé si vos horaires de travail varient)", h("span",{class:"muted small block"},"Un nombre de niveaux à valider chaque semaine, quand vous pouvez ; seul l'objectif manqué retire des points."))),
        modeHebdo() ? h("div",{class:"stack tight"},
          h("label",{class:"field"}, h("span",{class:"lbl"},"Niveaux à valider par semaine (du lundi au vendredi)"), h("input",{type:"number",min:"1",max:"20",value:String(cibleHebdo()),onchange:(ev)=>{ state.cibleHebdo = Math.max(1, Math.min(20, parseInt(ev.target.value,10)||7)); save(); render(); }})),
          h("div",{class:"grid2"},
            h("label",{class:"field"}, h("span",{class:"lbl"},"Heure de la séance"), h("input",{type:"time",value:heureSeance(),onchange:(ev)=>{ if (ev.target.value){ state.heureSeance = ev.target.value; appliquerHoraires(); } }})),
            h("label",{class:"field"}, h("span",{class:"lbl"},"Durée de la séance"), h("select",{onchange:(ev)=>{ state.dureeSeance = +ev.target.value; appliquerHoraires(); }}, [30,45,60,75,90].map(n=>h("option",{value:String(n),selected:n===dureeSeance()||null}, n + " min")))),
            h("label",{class:"field"}, h("span",{class:"lbl"},"Heure du rappel (10 min)"), h("input",{type:"time",value:heureRappel(),onchange:(ev)=>{ if (ev.target.value){ state.heureRappel = ev.target.value; appliquerHoraires(); } }}))),
          h("p",{class:"muted small"},"Samedi et dimanche restent libres. Pour une heure différente selon le jour, utilisez « Modifier mes horaires ».")) : null,
        h("label",{class:"chk"}, h("input",{type:"radio",name:"rythme",checked:!modeHebdo()||null,onchange:()=>{ choisirRythme(false); toast("Horaires fixes : mettez à jour l'agenda du téléphone."); render(); }}),
          h("span",null,"Horaires fixes", h("span",{class:"muted small block"},"Chaque séance prévue et non faite retire des points et se rattrape.")))),
      h("p",{class:"muted small"}, state.planning.length + " séances " + (modeHebdo() ? "suggérées" : "") + " par semaine, " + Math.round(state.planning.reduce((a,s)=>a+slotMin(s),0)/60*10)/10 + " h au total."),
      h("div",{class:"row"}, h("button",{class:"btn primary",type:"button",onclick:()=>go("planning")},"Modifier mes horaires"), h("button",{class:"btn",type:"button",onclick:()=>go("semaine")},"Voir ma semaine")),
      (()=>{ const c = concoursById(state.concoursPrin); if (!c || c.org !== "ENA") return null;
        return h("label",{class:"chk"}, h("input",{type:"checkbox",checked:state.parEtapes !== false || null,onchange:(ev)=>{ state.parEtapes = ev.target.checked; save(); checkEtape(); render(); toast(ev.target.checked ? "Préparation par étape activée : emploi du temps adapté." : "Préparation de toutes les épreuves à la fois : emploi du temps adapté."); }}),
          h("span",null,"Préparer étape par étape (présélection, puis écrits, puis oral)", h("span",{class:"muted small block"},"L'emploi du temps, les rappels et les leçons spéciales portent sur l'étape en cours ; il passe à l'étape suivante dès le lendemain de chaque épreuve."))); })()),
    card("stack", h("h2",null,"Réussite par matière"), rows.length ? rows : h("p",{class:"muted"},"Pas encore de résultats.")),
    state.copies.length ? card("stack", h("h2",null,"Mes copies"), h("div",{class:"list"}, state.copies.slice().reverse().slice(0,10).map(c=>h("div",{class:"item"}, h("span",{class:"grow"}, h("b",null,EPREUVES[c.e].label), " · ", c.t), h("span",{class:"meta"}, frDate(c.date) + " · " + fr1(c.note) + "/20"))))) : null,
    state.sanctions.length ? card("stack", h("h2",null,"Sanctions"), h("div",{class:"list"}, state.sanctions.slice().reverse().map(s=>h("div",{class:"item"}, h("span",{class:"grow"}, s.reason, h("span",{class:"muted small block"}, frDate(s.date) + (s.reverted.length ? " · " + s.reverted.length + " niveau(x) reverrouillé(s)" : ""))), h("span",{class:"meta"},"−" + s.xp))))) : null,
    backupCard(),
    card("stack", h("h2",null,"Tutoriel"), h("button",{class:"btn",type:"button",onclick:()=>openTuto(0)},"Revoir le tutoriel")),
    h("p",{class:"note"},"Version de l'appli : " + APP_VERSION + ". ", h("button",{class:"link",type:"button",onclick:()=>{ if (state.exam) return; location.reload(); }},"Recharger"))
  );
}
// Sauvegarde et transfert de la progression entre appareils (téléphone ↔ ordinateur) : rien ne passe par un serveur.
function parseBackup(text){ const o = JSON.parse(text); if (typeof o !== "object" || !o || o.v !== 3) throw 0; o.exam = null; o.interrupt = null; return o; }
function restoreState(o){ state = Object.assign(defaults(), o); state.profile = Object.assign(defaults().profile, state.profile||{}); save(); }
const backupName = ()=> "cap-ena-sauvegarde-" + today() + ".json";
async function shareBackup(){
  const file = new File([JSON.stringify(state)], backupName(), {type:"application/json"});
  try { if (navigator.canShare && navigator.canShare({files:[file]})) { await navigator.share({files:[file], title:"Sauvegarde Cap ENA"}); return; } } catch(e){ if (e && e.name === "AbortError") return; }
  download(backupName(), JSON.stringify(state), "application/json");
  toast("Sauvegarde téléchargée : envoyez ce fichier sur votre autre appareil (WhatsApp, e-mail, câble).");
}
function backupFileInput(onDone){
  return h("label",{class:"btn"}, "Restaurer depuis un fichier de sauvegarde", h("input",{type:"file",accept:".json,application/json",hidden:true,onchange:async(ev)=>{
    const f = ev.target.files && ev.target.files[0]; if (!f) return;
    try { onDone(parseBackup(await f.text())); } catch(e){ toast("Fichier invalide : choisissez un fichier « cap-ena-sauvegarde-….json »."); }
    ev.target.value = ""; }}));
}
function backupCard(){
  const imp = h("textarea",{id:"imp",rows:"3",placeholder:"…ou collez ici le contenu d'un fichier de sauvegarde"});
  const restore = (o)=>{ restoreState(o); toast("Progression restaurée."); render(); };
  return card("stack",
    h("h2",null,"Sauvegarde et transfert entre appareils"),
    h("p",{class:"muted small"},"La progression est enregistrée dans chaque appareil séparément : le téléphone et l'ordinateur ne se synchronisent pas tout seuls. Pour continuer sur un autre appareil, envoyez-y une sauvegarde puis restaurez-la. Faites-le aussi régulièrement par sécurité. Les photos des copies manuscrites ne sont pas incluses."),
    h("div",{class:"row"},
      h("button",{class:"btn primary",type:"button",onclick:shareBackup},"Envoyer ma sauvegarde"),
      h("button",{class:"btn",type:"button",onclick:()=>download(backupName(), JSON.stringify(state), "application/json")},"Télécharger")),
    backupFileInput(restore),
    imp,
    h("button",{class:"btn small",type:"button",onclick:()=>{ try { restore(parseBackup(imp.value)); } catch(e){ toast("Contenu invalide : collez le texte complet d'une sauvegarde."); } }},"Restaurer le texte collé"),
    h("p",{class:"muted small"},"Attention : restaurer remplace la progression de cet appareil par celle de la sauvegarde. Continuez ensuite sur un seul appareil, ou refaites un transfert à chaque changement."));
}
function download(name, text, type){ const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text],{type})); a.download = name; document.body.append(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},1000); }

// ---------- Emploi du temps modifiable ----------
let planDraft = null;
const KIND_OPTIONS = ()=>[["libre","Séance Cap ENA (1 niveau)"], ["rappel","Rappel du jour (10 min)"], ...PROGRAMME.map(t=>[t.k, t.court]), ["blanc","Présélection blanche"], ["revision","Rattrapages et révision"], ["ecrit","Écrit en conditions"], ["rot-ecrit","Matières écrites (une par semaine, en alternance)"]];
function vPlanning(){
  if (!planDraft) planDraft = state.planning.map(s=>Object.assign({},s));
  const rows = [1,2,3,4,5,6,0].flatMap(d=>planDraft.filter(s=>s.jour===d).sort((a,b)=>toMin(a.debut)-toMin(b.debut)));
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Emploi du temps"), h("h1",null,"Mes horaires d'étude")),
    h("p",{class:"muted"},"Adaptez vos créneaux quand vos horaires de travail changent. Les modifications s'appliquent à partir d'aujourd'hui ; les séances passées restent comptées selon l'ancien emploi du temps."),
    h("div",{class:"stack tight"}, rows.map(s=>h("div",{class:"card planrow"},
      h("select",{"aria-label":"Jour",onchange:(ev)=>{ s.jour = Number(ev.target.value); render(); }}, [1,2,3,4,5,6,0].map(d=>h("option",{value:String(d),selected:s.jour===d||null}, JOURS[d]))),
      h("input",{type:"time",value:s.debut,"aria-label":"Début",onchange:(ev)=>{ s.debut = ev.target.value; }}),
      h("input",{type:"time",value:s.fin,"aria-label":"Fin",onchange:(ev)=>{ s.fin = ev.target.value; }}),
      h("select",{"aria-label":"Matière",onchange:(ev)=>{ s.k = ev.target.value; }}, KIND_OPTIONS().map(([k,l])=>h("option",{value:k,selected:s.k===k||null}, l))),
      h("button",{class:"link",type:"button","aria-label":"Supprimer ce créneau",onclick:()=>{ planDraft = planDraft.filter(x=>x!==s); render(); }},"Supprimer")))),
    h("button",{class:"btn",type:"button",onclick:()=>{ planDraft.push({id:"c"+Date.now().toString(36), jour:new Date().getDay(), debut:"19:00", fin:"20:00", k:"fr"}); render(); }},"Ajouter un créneau"),
    h("div",{class:"row"},
      h("button",{class:"btn primary",type:"button",onclick:savePlanning},"Enregistrer"),
      h("button",{class:"btn ghost",type:"button",onclick:()=>{ planDraft = null; go("profil"); }},"Annuler"),
      h("button",{class:"btn ghost",type:"button",onclick:()=>{ planDraft = (modeHebdo() ? planningHebdo() : DEFAULT_PLANNING).map(s=>Object.assign({},s)); render(); }},"Revenir aux horaires d'origine")),
    remindersCard()
  );
}
function savePlanning(){
  for (const s of planDraft){
    if (!/^\d\d:\d\d$/.test(s.debut) || !/^\d\d:\d\d$/.test(s.fin) || toMin(s.fin) <= toMin(s.debut)) return toast("Un créneau a une heure de fin avant son début (" + JOURS[s.jour] + ").");
  }
  for (const d of [0,1,2,3,4,5,6]){
    const l = planDraft.filter(s=>s.jour===d).sort((a,b)=>toMin(a.debut)-toMin(b.debut));
    for (let i=1;i<l.length;i++) if (toMin(l[i].debut) < toMin(l[i-1].fin)) return toast("Deux créneaux se chevauchent le " + JOURS[d].toLowerCase() + ".");
  }
  if (!planDraft.length) return toast("Gardez au moins un créneau par semaine.");
  processMissed();   // les jours passés sont comptés avec l'ancien emploi du temps
  // un créneau d'aujourd'hui déjà fait reste fait
  state.planning = planDraft.map(s=>Object.assign({},s)); planDraft = null; save();
  state.agendaAJour = false; save();
  toast("Emploi du temps enregistré. Mettez à jour l'agenda du téléphone.");
  go("planning");
}

// ---------- Rappels (notifications du téléphone avec sonnerie, via l'agenda) ----------
const DAYCODE = ["SU","MO","TU","WE","TH","FR","SA"];
function nextDate(jour){ const d = new Date(); for (let i=0;i<8;i++){ if (d.getDay()===jour) break; d.setDate(d.getDate()+1); } return d; }
// Événements de l'agenda : les créneaux identiques (même type, même heure) sont regroupés en un seul
// événement répété sur leurs jours (ex. du lundi au vendredi à 20 h 30).
function agendaItems(){
  const g = {};
  for (const sl of state.planning){ const key = sl.k + "|" + sl.debut + "|" + sl.fin + "|" + (sl.k==="libre"||sl.k==="rappel" ? "" : sl.id); (g[key] = g[key] || []).push(sl); }
  return Object.values(g).map(l=>{
    const jours = l.map(x=>x.jour).sort((a,b)=>((a+6)%7)-((b+6)%7));
    const prem = jours.slice().sort((a,b)=>nextDate(a)-nextDate(b))[0];
    const id = l.length > 1 ? "g-" + l[0].k + "-" + l[0].debut.replace(":","") : l[0].id;
    return {s: Object.assign({}, l[0], {id, jour: prem}), jours};
  }).sort((a,b)=>(a.s.k==="rappel"?-1:0)-(b.s.k==="rappel"?-1:0) || ((a.jours[0]+6)%7)-((b.jours[0]+6)%7) || toMin(a.s.debut)-toMin(b.s.debut));
}
function joursLbl(js){
  const k = js.join(",");
  if (js.length === 7) return "Chaque jour";
  if (k === "1,2,3,4,5") return "Du lundi au vendredi";
  return js.map(j=>JOURS[j]).join(", ");
}
const rrule = (js)=> "RRULE:FREQ=WEEKLY;BYDAY=" + js.map(j=>DAYCODE[j]).join(",") + ";UNTIL=" + finAgenda();
function gcalLink(s, jours){
  const d = nextDate(s.jour); const ds = d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());
  const st = ds+"T"+s.debut.replace(":","")+"00", en = ds+"T"+s.fin.replace(":","")+"00";
  const desc = (s.k === "rappel" ? "Rappels de mémorisation du jour (10 minutes)." : modeHebdo() ? "Séance suggérée : un niveau (leçon puis évaluation). Objectif : " + cibleHebdo() + " niveaux par semaine." : "Séance Cap ENA.") + " Ouvrez l'appli : " + location.origin + location.pathname;
  return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent("Cap ENA - " + slotLabel(s)) + "&details=" + encodeURIComponent(desc) + "&dates=" + st + "/" + en + "&ctz=Africa/Abidjan&recur=" + encodeURIComponent(rrule(jours));
}
function finAgenda(){
  const et = etapeCourante();
  const d = et ? et.date.d : addDays(today(), 182);
  return d.replace(/-/g,"") + "T235959Z";
}
function icsText(){
  const stamp = new Date().toISOString().replace(/[-:]/g,"").replace(/\.\d+Z$/,"Z");
  const seq = (state.icsSeq || 0) + 1;
  const app = location.origin + location.pathname;
  const esc = (t)=> String(t).replace(/[\\;,]/g, (c)=>"\\"+c);
  const L = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Cap ENA//FR","CALSCALE:GREGORIAN","METHOD:PUBLISH","X-WR-CALNAME:Cap ENA","X-WR-TIMEZONE:Africa/Abidjan"];
  const uids = [];
  agendaItems().forEach(({s, jours})=>{
    const d = nextDate(s.jour); const ds = d.getFullYear()+pad(d.getMonth()+1)+pad(d.getDate());
    const uid = "capena-"+s.id+"@capena"; uids.push(uid);
    const rappel = s.k === "rappel";
    const desc = (rappel ? "Rappels de mémorisation du jour (10 minutes), même les jours chargés." : modeHebdo() ? "Séance suggérée : un niveau (leçon puis évaluation). Objectif : " + cibleHebdo() + " niveaux par semaine." : "Séance Cap ENA : " + slotDetail(s)) + " Ouvrir l'appli : " + app;
    L.push("BEGIN:VEVENT","UID:"+uid,"SEQUENCE:"+seq,"DTSTAMP:"+stamp,"DTSTART;TZID=Africa/Abidjan:"+ds+"T"+s.debut.replace(":","")+"00","DTEND;TZID=Africa/Abidjan:"+ds+"T"+s.fin.replace(":","")+"00",
      rrule(jours),"SUMMARY:"+esc("Cap ENA - "+slotLabel(s)),"DESCRIPTION:"+esc(desc),"URL:"+app,"STATUS:CONFIRMED",
      "BEGIN:VALARM","ACTION:DISPLAY","DESCRIPTION:"+esc("Cap ENA - "+slotLabel(s)),"TRIGGER:"+(rappel ? "PT0M" : "-PT10M"),"END:VALARM","END:VEVENT");
  });
  // séances retirées depuis le dernier export : annulées (même identifiant)
  for (const uid of (state.icsUids || [])) if (!uids.includes(uid))
    L.push("BEGIN:VEVENT","UID:"+uid,"SEQUENCE:"+seq,"DTSTAMP:"+stamp,"DTSTART;TZID=Africa/Abidjan:"+stamp.slice(0,8)+"T000000","SUMMARY:Cap ENA (séance supprimée)","STATUS:CANCELLED","END:VEVENT");
  L.push("END:VCALENDAR");
  return {texte: L.join("\r\n"), seq, uids};
}
function exporterAgenda(){
  const r = icsText();
  download("cap-ena-agenda.ics", r.texte, "text/calendar");
  state.icsSeq = r.seq; state.icsUids = r.uids; state.agendaAJour = true; save(); render();
  toast("Ouvrez le fichier téléchargé avec l'agenda du téléphone pour l'importer.");
}
function agendaBanner(){
  if (state.agendaAJour !== false) return null;
  return card("warnc stack tight", h("h2",null,"Agenda du téléphone à mettre à jour"),
    h("p",{class:"small"},"Votre emploi du temps a changé. Mettez à jour l'agenda pour que les rappels sonnent aux bons moments."),
    h("div",{class:"row"}, h("button",{class:"btn accent",type:"button",onclick:()=>go("planning")},"Mettre à jour l'agenda")));
}
function remindersCard(){
  const et = etapeCourante();
  return card("stack",
    h("h2",null,"Agenda du téléphone (rappels avec sonnerie)"),
    h("p",{class:"small"},"Les séances " + (modeHebdo() ? "suggérées " : "") + "et le rappel du jour vont dans l'agenda du téléphone : il sonne même appli fermée et sans connexion. Les événements se répètent chaque semaine" + (et ? " jusqu'à " + et.court + " (" + frDate(et.date.d) + ")" : "") + "."),
    state.agendaAJour === false ? h("p",{class:"small bad"},"Votre emploi du temps a changé depuis le dernier ajout à l'agenda.") : null,
    h("h3",null,"Téléphone Android avec Google Agenda"),
    h("ol",{class:"pts small"},
      h("li",null,"Si des événements « Cap ENA » existent déjà dans l'agenda, supprimez-les d'abord (ouvrez-en un, Supprimer, « Cet événement et les suivants »)."),
      h("li",null,"Touchez chaque séance ci-dessous, puis Enregistrer dans Google Agenda."),
      h("li",null,"Touchez « C'est fait » en bas : l'appli saura que l'agenda est à jour.")),
    h("div",{class:"list"}, agendaItems().map(({s, jours})=>h("a",{class:"item",href:gcalLink(s, jours),target:"_blank",rel:"noopener"}, h("span",{class:"grow"}, h("b",null, slotLabel(s)), h("span",{class:"muted small block"}, joursLbl(jours) + " · " + s.debut + " à " + s.fin)), h("span",{class:"meta"},"Ajouter")))),
    h("h3",null,"iPhone, agenda Samsung ou Outlook"),
    h("p",{class:"small"},"Téléchargez le fichier agenda et ouvrez-le : toutes les séances s'ajoutent d'un coup. Au changement suivant, le nouveau fichier remplace les séances et annule celles qui ont été retirées, dans les agendas qui gèrent ces mises à jour."),
    h("div",{class:"row"},
      h("button",{class:"btn",type:"button",onclick:exporterAgenda},"Télécharger le fichier agenda (.ics)"),
      h("button",{class:"btn primary",type:"button",onclick:()=>{ state.agendaAJour = true; save(); toast("Agenda marqué à jour."); render(); }},"C'est fait")),
    h("p",{class:"muted small"},"Pour la sonnerie : dans les réglages de notification de l'appli Agenda, activez le son des rappels d'événements (le chemin exact varie selon la marque du téléphone)."));
}

// ---------- Photo de profil (stockée dans le téléphone uniquement) ----------
function initials(){ const p = state.profile; return ((p.prenoms||"").trim()[0] || "") + ((p.nom||"").trim()[0] || "") || "?"; }
function avatar(size){
  const p = state.profile, st = "width:"+size+"px;height:"+size+"px;font-size:"+Math.round(size*0.38)+"px";
  return p.photo ? h("img",{class:"avatar",src:p.photo,alt:"Photo de profil",style:st}) : h("span",{class:"avatar ini",style:st,"aria-hidden":"true"}, initials().toUpperCase());
}
function pickPhoto(file){
  if (!file) return;
  if (!/^image\//.test(file.type)) return toast("Choisissez une image.");
  const url = URL.createObjectURL(file), img = new Image();
  img.onload = ()=>{
    const S = 320, c = document.createElement("canvas"); c.width = c.height = S;
    const m = Math.min(img.naturalWidth, img.naturalHeight);
    c.getContext("2d").drawImage(img, (img.naturalWidth-m)/2, (img.naturalHeight-m)/2, m, m, 0, 0, S, S);
    state.profile.photo = c.toDataURL("image/jpeg", 0.82); URL.revokeObjectURL(url); save(); render(); toast("Photo enregistrée.");
  };
  img.onerror = ()=>{ URL.revokeObjectURL(url); toast("Image illisible : essayez une autre photo."); };
  img.src = url;
}
function photoCard(){
  const inp = h("input",{type:"file",accept:"image/*",class:"hiddenfile",id:"photoIn",onchange:(ev)=>pickPhoto(ev.target.files[0])});
  return h("div",{class:"photorow"},
    avatar(84),
    h("div",{class:"stack tight"},
      h("label",{class:"btn small primary",for:"photoIn"}, state.profile.photo ? "Changer la photo" : "Ajouter ma photo"), inp,
      state.profile.photo ? h("button",{class:"btn small ghost",type:"button",onclick:()=>{ delete state.profile.photo; save(); render(); }},"Retirer la photo") : null,
      h("span",{class:"muted small"},"Galerie ou appareil photo. La photo reste dans le téléphone.")));
}

// ---------- Nouvel emploi du temps (écrits le week-end de 10 h à 12 h), proposé une fois aux utilisateurs existants ----------
function planV2Card(){
  if (modeHebdo()) return null;
  if (state.planV2 || !state.onboarded) return null;
  const decide = (apply)=>{
    if (apply){ processMissed(); state.planning = buildPlanning(); toast("Nouvel emploi du temps appliqué. Mettez à jour vos rappels."); }
    state.planV2 = apply ? "ok" : "non"; save(); render();
  };
  return card("feature stack tight",
    h("h2",null,"Nouvel emploi du temps : les écrits le week-end"),
    h("ul",{class:"pts small"},
      h("li",null,"Samedi de 10 h à 12 h : une matière écrite par semaine, à tour de rôle (résumé de texte, puis SOG, puis les autres épreuves écrites de vos concours)."),
      h("li",null,"Dimanche de 10 h à 12 h : écrit en conditions (copie complète)."),
      h("li",null,"Soirs de semaine : français, anglais, culture générale et logique (QCM)."),
      h("li",null,"Présélection blanche le samedi à 16 h et oral le dimanche à 17 h : inchangés.")),
    h("p",{class:"muted small"},"Vos horaires personnalisés seront remplacés ; les séances passées restent comptées selon l'ancien emploi du temps. Vous pourrez tout modifier dans Profil > Modifier mes horaires."),
    h("div",{class:"row"},
      h("button",{class:"btn primary",type:"button",onclick:()=>decide(true)},"Appliquer"),
      h("button",{class:"btn ghost",type:"button",onclick:()=>decide(false)},"Garder mes horaires")));
}


// ---------- Premier lancement : profil, concours, code personnel ----------
// L'appli sert à tout candidat : du BEPC au doctorat, fonctionnaire ou non.
let onbStep = 0;
const onbSel = new Set();
// Emploi du temps de départ : les créneaux types, répartis entre les matières des concours choisis
function buildPlanning(){
  if (modeHebdo()) return planningHebdo();
  const et = etapeCourante();
  if (et){
    const f = etapeTracks(et), pool = PROGRAMME.map(t=>t.k).filter(k=>f.includes(k));
    // présélection : présélection blanche le samedi et révision des erreurs le dimanche, de 10 h à 12 h
    const sp = et.id === "presel" ? {"ven-s":"revision", "sam-m":"blanc", "dim-m":"revision"}
      : et.id === "ecrits" ? {"ven-s":"revision", "sam-m":ROT, "dim-m":"ecrit"}
      : {"ven-s":"revision", "sam-m":"oral", "dim-m":"oral"};
    let i = 0;
    return DEFAULT_PLANNING.map(s=>{ const o = Object.assign({}, s); if (sp[s.id]) o.k = sp[s.id]; else { o.k = pool.length ? pool[i % pool.length] : "revision"; i++; } return o; });
  }
  const act = activeTracks().filter(k=>k!=="oral");
  const hasQcm = act.some(k=>["fr","cg","ang","log"].includes(k)), hasEcrit = act.some(isEcritTrack), hasOral = activeTracks().includes("oral");
  // en semaine : les matières hors écrit (QCM, informatique…) ; les matières écrites tournent le samedi de 10 h à 12 h
  const autres = PROGRAMME.map(t=>t.k).filter(k=>act.includes(k) && !isEcritTrack(k));
  const pool = autres.length ? autres : PROGRAMME.map(t=>t.k).filter(k=>act.includes(k));
  const specials = {"ven-s":"revision", "sam-m":ROT, "sam-a":"blanc", "dim-m":"ecrit", "dim-a":"oral"};
  let i = 0;
  return DEFAULT_PLANNING.map(s=>{
    const o = Object.assign({}, s);
    const sp = specials[s.id];
    if (sp === "revision" || (sp === "blanc" && hasQcm) || ((sp === ROT || sp === "ecrit") && hasEcrit) || (sp === "oral" && hasOral)) o.k = sp;
    else { o.k = pool.length ? pool[i % pool.length] : "revision"; i++; }
    return o;
  });
}
function onbSuggestions(){
  const det = CONCOURS.filter(c=>["ok","check"].includes(eligibility(c).st)).sort((a,b)=>(eligibility(a).st==="ok"?0:1)-(eligibility(b).st==="ok"?0:1) || a.prio-b.prio);
  const fp = CATALOGUE ? CATALOGUE.items.filter(e=>!CAT_DUP[e.id] && e.ep.length).map(catToConcours).filter(c=>{ const e = eligibility(c); return e.st==="ok" || (e.st==="check" && e.why.every(w=>/date de naissance/.test(w))); }).sort((a,b)=>(couverture(b)||0)-(couverture(a)||0)).slice(0, 8) : [];
  return {det, fp};
}
function vAccueil(){
  const steps = h("div",{class:"steps","aria-hidden":"true"}, [0,1,2].map(i=>h("span",{class:i<=onbStep?"on":""})));
  const p = state.profile;
  const head = (lbl, t)=>h("div",null, steps, h("p",{class:"lbl",style:"margin-top:14px"}, lbl), h("h1",null, t));
  if (onbStep === 0){
    const f = (k, label, type)=>h("label",{class:"field"}, h("span",{class:"lbl"},label), h("input",{type:type||"text",value:p[k]||"",onchange:(ev)=>{ p[k] = ev.target.value.trim(); save(); }}));
    return h("div",{class:"stack onb"},
      head("Bienvenue · étape 1 sur 3", "Votre profil de candidat"),
      h("p",{class:"muted"},"Cap ENA prépare aux concours administratifs de Côte d'Ivoire (ENA, INFJ, Fonction publique), quel que soit votre niveau. Votre diplôme, votre situation et votre âge permettent de vous montrer les concours auxquels vous pouvez vous présenter."),
      card("stack", h("div",{class:"grid2"}, f("nom","Nom"), f("prenoms","Prénoms"), f("naissance","Date de naissance","date")), profilFields(()=>drawAccueil())),
      h("p",{class:"muted small"},"Ces informations restent dans votre appareil."),
      card("stack tight soft", h("h3",null,"Vous utilisez déjà Cap ENA sur un autre appareil ?"),
        h("p",{class:"small muted"},"Sur l'autre appareil : Profil > « Envoyer ma sauvegarde ». Ici, choisissez le fichier reçu : votre progression sera reprise, puis vous créerez le code d'accès de cet appareil."),
        backupFileInput((o)=>{ o.onboarded = false; o.restoredPending = true; restoreState(o); toast("Progression reprise. Créez maintenant le code d'accès de cet appareil."); onbStep = 2; drawAccueil(true); })),
      h("button",{class:"btn primary big",type:"button",onclick:()=>{ if (!profilComplet()) return toast("Indiquez au moins votre diplôme et votre situation."); onbStep = 1; drawAccueil(true); }},"Suivant : mes concours"));
  }
  if (onbStep === 1){
    const box = h("div",{class:"stack"});
    const draw = ()=>{
      const {det, fp} = onbSuggestions();
      const row = (c)=>{ const el = eligibility(c); return h("label",{class:"item chk"}, h("input",{type:"checkbox",checked:onbSel.has(c.id)||null,onchange:(ev)=>{ if (ev.target.checked) onbSel.add(c.id); else onbSel.delete(c.id); if (c.fp){ state.catSel = state.catSel || {}; if (ev.target.checked) state.catSel[c.id] = c; } }}),
        h("span",{class:"grow"}, c.court || c.nom, h("span",{class:"muted small block"}, (el.st==="ok" ? "Conditions remplies" : "À vérifier : " + el.why[0]) + (couverture(c) != null ? " · " + couverture(c) + " % préparé dans l'appli" : "")))); };
      box.replaceChildren(...[
        det.length ? [h("h2",{class:"sec"},"Préparation complète (ENA, INFJ)"), h("div",{class:"list"}, det.map(row))] : null,
        h("h2",{class:"sec"},"Fonction publique"),
        CATALOGUE ? (fp.length ? h("div",{class:"list"}, fp.map(row)) : h("p",{class:"muted small"},"Aucun concours direct n'est ouvert sans condition particulière à votre profil : vous trouverez les recrutements sur titre et les concours professionnels dans le catalogue complet.")) : h("p",{class:"muted small"},"Chargement du catalogue officiel…"),
        !det.length && !fp.length && CATALOGUE ? h("p",{class:"box warn"},"Aucun concours suggéré ne correspond à votre profil. Vous pourrez parcourir les 460 concours du catalogue après l'accueil.") : null].flat().filter(Boolean));
    };
    loadCatalogue().then(()=>{ if (view === "accueil" && onbStep === 1) draw(); });
    draw();
    return h("div",{class:"stack onb"},
      head("Étape 2 sur 3", "Les concours que vous préparez"),
      h("p",{class:"muted"},"Voici les concours ouverts à votre profil (conditions de la session 2026). Cochez-en un ou plusieurs ; vous pourrez en ajouter d'autres à tout moment depuis « Mes concours », qui donne accès aux 460 concours du catalogue officiel."),
      box,
      h("div",{class:"row"},
        h("button",{class:"btn ghost",type:"button",onclick:()=>{ onbStep = 0; drawAccueil(true); }},"Précédent"),
        h("button",{class:"btn primary",type:"button",onclick:()=>{ onbStep = 2; drawAccueil(true); }}, "Suivant : mon code")));
  }
  const a = h("input",{type:"password",class:"fld",autocomplete:"new-password",placeholder:"Votre code (4 caractères au moins)"}), b = h("input",{type:"password",class:"fld",autocomplete:"new-password",placeholder:"Le même code, à nouveau"});
  const rem = h("input",{type:"checkbox"});
  const msg = h("p",{class:"small muted","aria-live":"polite"},"Choisissez un code que vous retiendrez : lettres et chiffres, majuscules et accents indifférents.");
  return h("div",{class:"stack onb"},
    head("Étape 3 sur 3", "Votre code d'accès"),
    h("p",{class:"muted"},"Le code protège votre progression et empêche quelqu'un d'autre de passer les épreuves à votre place. Vous pourrez ensuite activer l'empreinte digitale dans le profil."),
    h("form",{class:"card stack",onsubmit:async(ev)=>{
      ev.preventDefault();
      if (!codeValid(a.value)){ msg.textContent = "Le code doit compter au moins 4 lettres ou chiffres."; msg.className = "small err"; return; }
      if (normCode(a.value) !== normCode(b.value)){ msg.textContent = "Les deux saisies sont différentes."; msg.className = "small err"; return; }
      if (!(await setMyCode(a.value))){ msg.textContent = "Enregistrement impossible sur ce téléphone."; msg.className = "small err"; return; }
      finishOnboarding(rem.checked);
    }}, a, b, msg, h("label",{class:"chk"}, rem, h("span",null,"Ne pas demander le code à chaque ouverture sur ce téléphone")), h("button",{class:"btn primary big",type:"submit"},"Commencer")),
    h("button",{class:"btn ghost",type:"button",onclick:()=>{ onbStep = 1; drawAccueil(true); }},"Précédent"));
}
function finishOnboarding(remember){
  if (state.restoredPending){
    // progression reprise d'un autre appareil : on garde concours, emploi du temps et historique
    delete state.restoredPending; state.onboarded = true;
    if (!state.lastProc || state.lastProc > today()) state.lastProc = addDays(today(), -1);
    save(); if (remember) setRemember(true);
    document.body.classList.remove("locked"); view = "home";
    startApp(); return;
  }
  const ids = [...onbSel].filter(id=>concoursById(id));
  state.concours = ids;
  state.concoursPrin = ids[0] || null;
  for (const id of Object.keys(state.catSel||{})) if (!ids.includes(id)) delete state.catSel[id];
  state.planning = buildPlanning();
  state.onboarded = true; state.planV2 = "ok"; state.created = today(); state.lastProc = addDays(today(), -1);
  save();
  if (remember) setRemember(true);
  document.body.classList.remove("locked");
  view = "tuto"; tutoI = 0;
  startApp();
}
function showAccueil(){
  clearTimers(); document.body.classList.add("locked");
  if (state.restoredPending) onbStep = 2;
  view = "accueil"; drawAccueil(true);
}
function drawAccueil(top){ $("#view").replaceChildren(vAccueil()); if (top) window.scrollTo({top:0}); }


// ---------- Dossier de candidature ----------
// Pièces et étapes relevées sur les communiqués de la session 2026 (concours directs d'entrée à l'ENA en 2027).
// Les dates de la session suivante ne sont pas publiées : elles sont estimées d'après le calendrier 2026 et à vérifier.
const DSRC = {
  insc: {t:"Fraternité Matin, 31 mars 2026 : conditions et pièces d'inscription aux concours directs d'entrée à l'ENA en 2027", u:"https://www.fratmat.info/article/2640983/societe/concours-direct-dentree-a-lena-en-2027cycle-superieur-lage-maximum-fixe-a-43-ans"},
  phys: {t:"Fraternité Matin, juillet 2026 : résultats de la présélection et dossier physique des admissibles", u:"https://www.fratmat.info/article/2643052/societe/concours-directs-dentree-a-lena-en-2027-les-resultats-de-la-phase-de-preselection-disponibles-ce-lundi-6-juillet"},
  ecrits: {t:"Fraternité Matin, juillet 2026 : convocations et règles de la phase d'admissibilité", u:"https://www.fratmat.info/article/2643263/societe/concours-directs-dentree-a-lena-en-2027-les-convocations-pour-la-phase-dadmissibilite-disponibles-a-partir-de-ce-mercredi-15-juillet"},
  cms: {t:"Ablanian (site de préparation) : fiche du concours direct du cycle moyen supérieur, session 2026", u:"https://ablanian.ci/concours_admin/view.php?slug=enacmsdirect"}
};
const DOSSIER = [
  {ph:"Dès maintenant (octobre à décembre 2026)", items:[
    {id:"cni", t:"Carte nationale d'identité en cours de validité (ou passeport)", d:"Exigée à l'inscription et le jour des écrits. Vérifiez qu'elle restera valide jusqu'à la fin des épreuves (été 2027).", s:"insc"},
    {id:"bac", t:"Copie du baccalauréat (ou du BT reconnu)", d:"Exigée à l'inscription.", s:"insc"},
    {id:"lic", t:"Copie de la licence (diplôme exigé pour le cycle moyen supérieur)", d:"En 2026, les diplômes étaient authentifiés auprès des ministères concernés ; un diplôme obtenu à l'étranger exigeait une équivalence du ministère de l'Enseignement supérieur.", s:"insc"},
    {id:"ccc", t:"Copies certifiées conformes du baccalauréat et de la licence", d:"Exigées dans le dossier physique des admissibles. Faites-les certifier à l'avance.", s:"phys"},
    {id:"cmu", t:"Justificatif d'enrôlement à la CMU", d:"Exigé à l'inscription et dans le dossier physique.", s:"insc"},
    {id:"nat", t:"Certificat de nationalité de moins de 5 ans", d:"Exigé dans le dossier physique. S'il a plus de 5 ans à l'été 2027, refaites-le.", s:"phys", check:"nat"},
    {id:"nais", t:"Extrait d'acte de naissance récent (ou jugement supplétif)", d:"Règle 2026 : moins d'un an au 1er janvier de l'année des épreuves. Si elle est reconduite, un extrait délivré après le 1er janvier 2026 conviendra pour 2027.", s:"phys", check:"nais"}
  ]},
  {ph:"Janvier à février 2027", items:[
    {id:"casier", t:"Extrait de casier judiciaire", d:"Règle 2026 : délivré après le 1er janvier de l'année. Ne le demandez donc qu'à partir de janvier 2027.", s:"phys", check:"casier"},
    {id:"cv", t:"CV selon le modèle de l'ENA, certifié sincère", d:"Le modèle se télécharge sur le site de l'ENA (ena.ci).", s:"phys"},
    {id:"decl", t:"Déclaration sur l'honneur de non-fonctionnaire", d:"Le candidat déclare ne pas être fonctionnaire ni stagiaire de la fonction publique (organisme d'État, établissement public, collectivité). Un fonctionnaire doit fournir une démission approuvée.", s:"phys"},
    {id:"dem", t:"Demande manuscrite sur papier libre", d:"En 2026 : adressée au Ministre d'État, Ministre de la Fonction publique et de la Modernisation de l'Administration, avec votre adresse exacte et le cycle demandé. Vérifiez l'intitulé exact dans le communiqué de 2027.", s:"phys"}
  ]},
  {ph:"Inscription en ligne (en 2026 : du 16 mars au 30 avril)", items:[
    {id:"comm", t:"Lire le communiqué officiel d'ouverture des concours", d:"Sur ena.ci et fonctionpublique.gouv.ci. Il fixe les dates, l'âge limite et les pièces de la session : il prime sur cette liste.", s:"insc"},
    {id:"insc", t:"S'inscrire sur la plateforme unifiée des concours", d:"En 2026 : sur fonctionpublique.gouv.ci ou ena.ci.", s:"insc"},
    {id:"frais", t:"Payer les frais et garder les reçus", d:"Tarifs 2026 : 27 500 F d'inscription, 10 000 F de cours de préparation, 4 000 F de kit numérique, soit 41 500 F.", s:"insc"},
    {id:"photo", t:"Prise de vue sur rendez-vous", d:"En 2026 : à l'ENA ou dans une direction régionale de la Fonction publique.", s:"insc"},
    {id:"prepa", t:"Suivre les cours de préparation obligatoires", d:"En 2026, ils devaient être suivis avant la présélection.", s:"insc"}
  ]},
  {ph:"Après la présélection (en 2026 : dépôt du cycle moyen supérieur le 8 juillet)", items:[
    {id:"fiche", t:"Fiche de candidature imprimée depuis l'espace candidat", d:"Pièce du dossier physique.", s:"phys"},
    {id:"recus", t:"Reçus des frais de concours et des cours de préparation", d:"Pièces du dossier physique.", s:"phys"},
    {id:"poch", t:"Pochette de 2 000 F à régler à l'agence comptable de l'ENA", d:"Pièce du dossier physique (tarif 2026).", s:"phys"},
    {id:"depot", t:"Dépôt du dossier complet à l'ENA, le jour fixé pour le cycle", d:"En 2026, le dépôt avait lieu deux jours après les résultats, un seul jour par cycle, de 8 h à 16 h 30 : tout doit être prêt avant.", s:"phys"}
  ]},
  {ph:"Écrits d'admissibilité (en 2026 : 23 et 24 juillet pour le cycle moyen supérieur)", items:[
    {id:"conv", t:"Convocation téléchargée sur ena.ci", d:"À présenter avec la pièce d'identité. Arrivée au plus tard à 7 h le matin.", s:"ecrits"},
    {id:"kit", t:"Deux stylos à bille bleus et la tenue exigée", d:"Sacs et objets connectés interdits dans le centre d'examen.", s:"ecrits"}
  ]}
];
const DITEMS = DOSSIER.flatMap(p=>p.items.map(it=>Object.assign({ph:p.ph}, it)));
function dState(id){ return state.dossier[id] || {st:0}; }
function dWarn(it){
  const s = dState(it.id); if (!s.date) return null;
  if (it.check==="casier" && s.date < "2027-01-01") return "Délivré avant le 1er janvier 2027 : si la règle 2026 est reconduite, il faudra le refaire.";
  if (it.check==="nais" && s.date < "2026-01-01") return "Délivré avant le 1er janvier 2026 : trop ancien si la règle 2026 est reconduite.";
  if (it.check==="nat" && s.date < "2022-08-01") return "Plus de 5 ans à l'été 2027 : à refaire.";
  return null;
}
function dossierProgress(){
  const cs = (typeof myConcours === "function") ? myConcours() : [];
  const ena = !cs.length || cs.some(c=>c.org==="ENA"), infj = cs.some(c=>c.org==="INFJ"), fp = cs.some(c=>c.org==="Fonction publique");
  const items = [].concat(ena ? DITEMS.map(it=>({it, ok: dState(it.id).st===2 && !dWarn(it), st:dState(it.id).st})) : [],
                          infj ? DOSSIER_INFJ.map(it=>({it, ok: dInfj(it.id).st===2 && !infjWarn(it), st:dInfj(it.id).st})) : [],
                          fp ? DOSSIER_FP.map(it=>({it, ok: dFp(it.id).st===2 && !fpWarn(it), st:dFp(it.id).st})) : []);
  if (!items.length) return {ok:0, total:0, pct:0, next:null};
  const ok = items.filter(x=>x.ok).length, n = items.find(x=>x.st!==2);
  return {ok, total:items.length, pct: Math.round(ok/items.length*100), next: n ? n.it : null};
}
const DST = ["À faire","En cours","Prêt"];
function vCandidature(){
  const dp = dossierProgress();
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"}, myConcours().length + " concours préparé" + (myConcours().length>1?"s":"")), h("h1",null,"Ma candidature")),
    card("feature stack", h("div",{class:"row spread"}, h("h2",null,"Dossier prêt à " + dp.pct + " %"), h("b",null, dp.ok + "/" + dp.total)), bar(dp.pct, dp.pct<50),
      h("p",{class:"muted small"},"Se préparer ne sert à rien sans pouvoir s'inscrire : à l'ENA en 2026, les admissibles n'avaient que deux jours pour déposer leur dossier physique. Touchez une pièce pour changer son état et noter sa date de délivrance.")),
    echCard(),
    veilleCard(),
    myConcours().map(c=>concoursCard(c, true)),
    infjDossierCard(),
    fpDossierCard(),
    !myConcours().some(c=>c.org==="ENA") ? null : h("h2",{class:"sec"},"Dossier des concours de l'ENA"),
    !myConcours().some(c=>c.org==="ENA") ? null : DOSSIER.map(p=>card("stack",
      h("h2",null, p.ph),
      h("div",{class:"list"}, p.items.map(it=>{
        const s = dState(it.id), w = dWarn(it);
        const date = h("input",{type:"date",value:s.date||"","aria-label":"Date de délivrance",onchange:(ev)=>{ const x = state.dossier[it.id] || (state.dossier[it.id] = {st:0}); x.date = ev.target.value; save(); render(); }});
        return h("div",{class:"ditem"},
          h("button",{class:"dst s"+s.st,type:"button","aria-label":"État : " + DST[s.st],onclick:()=>{ const x = state.dossier[it.id] || (state.dossier[it.id] = {st:0}); x.st = (x.st+1)%3; save(); render(); }}, DST[s.st]),
          h("div",{class:"grow"}, h("b",null,it.t), h("p",{class:"muted small"}, it.d), s.st!==2 ? echNote(it, "ENA") : null, w ? h("p",{class:"small bad"}, w) : null,
            h("div",{class:"row"}, h("span",{class:"muted small"},"Délivré le"), date),
            h("p",{class:"src"}, "Source : ", h("a",{href:DSRC[it.s].u,target:"_blank",rel:"noopener"}, DSRC[it.s].t))));
      })))),
    h("p",{class:"note"},"Liste établie d'après les communiqués de la session 2026. Les dates, montants et pièces de la session suivante seront fixés par le communiqué officiel : vérifiez-le dès sa parution.")
  );
}
function ageAt(birth, y, m, d){ if (!birth) return null; const b = parseYmd(birth); let a = y - b.getFullYear(); if (m < b.getMonth()+1 || (m===b.getMonth()+1 && d < b.getDate())) a--; return a; }
function eligCard(){
  const p = state.profile;
  const a = ageAt(p.naissance, 2026, 12, 31);
  return card("stack",
    h("h2",null,"Conditions d'accès"),
    !p.naissance ? h("p",null,"Renseignez votre date de naissance dans votre profil pour vérifier la condition d'âge.", h("button",{class:"link",type:"button",onclick:()=>go("profil")}," Ouvrir le profil")) :
    h("ul",{class:"pts"},
      h("li",null,"Nationalité ivoirienne exigée."),
      h("li",null,"Votre âge au 31 décembre 2026 : ", h("b",null, a + " ans"), "."),
      h("li",null,"Cycle moyen supérieur : licence, BTS ou DUT, plus le baccalauréat. Limite d'âge de la session 2026 : 40 ans au 31 décembre 2025, selon Ablanian. Je ne peux pas confirmer ça sur un communiqué officiel : seul celui du cycle supérieur a été retrouvé."),
      h("li",null,"Cycle supérieur : diplôme de fin de second cycle de l'enseignement supérieur (master) ; 43 ans au plus au 31 décembre 2025 pour la session 2026 (communiqué officiel)."),
      h("li",null,"Les fonctionnaires qui passent un concours direct doivent fournir une démission approuvée.")),
    h("p",{class:"src"},"Sources : ", h("a",{href:DSRC.cms.u,target:"_blank",rel:"noopener"},"Ablanian"), " · ", h("a",{href:DSRC.insc.u,target:"_blank",rel:"noopener"},"Fraternité Matin"), " · ", h("a",{href:DSRC.phys.u,target:"_blank",rel:"noopener"},"Fraternité Matin (dossier physique)")));
}

// ---------- Veille du concours ----------
const STATUT = {officiel:["Officiel","ok"], estime:["Estimé","late"], passe:["Passé",""]};
function veilleDeadlines(){
  if (!VEILLE || !Array.isArray(VEILLE.calendrier)) return [];
  const td = today(), out = [];
  for (const c of VEILLE.calendrier){
    if (c.statut !== "officiel") continue;
    const d = c.fin || c.debut; if (!d || d < td) continue;
    const n = Math.round((parseYmd(d) - parseYmd(td))/86400000);
    if (n <= 30) out.push({c, n, d});
  }
  return out.sort((a,b)=>a.n-b.n);
}
function veilleBanner(){
  if (!VEILLE) return null;
  const dl = veilleDeadlines();
  const fresh = VEILLE.updated !== state.veilleSeen;
  if (!fresh && !dl.length) return null;
  return card("warnc stack tight",
    h("h2",null, fresh ? "Veille du concours : nouvelle information" : "Échéance du concours"),
    fresh ? h("p",{class:"small"}, VEILLE.resume || "") : null,
    dl.map(x=>h("p",null, h("b",null, x.c.etape), " : " + (x.c.fin ? "jusqu'au " : "le ") + frDate(x.d) + (x.n===0 ? " (aujourd'hui)" : " (dans " + x.n + " jour" + (x.n>1?"s":"") + ")"))),
    h("button",{class:"btn accent",type:"button",onclick:()=>go("candidature")},"Voir la veille et mon dossier"));
}
function veilleCard(){
  if (!VEILLE) return card("soft", h("p",{class:"small"},"Veille du concours : connectez-vous à Internet pour charger les dernières informations officielles."));
  state.veilleSeen = VEILLE.updated; save();
  const an = VEILLE.statut === "annonce";
  return card("feature stack",
    h("div",{class:"row spread"}, h("h2",null,"Veille du concours"), h("span",{class:"pill " + (an ? "ok" : "late")}, an ? "Session annoncée" : "Pas encore annoncée")),
    h("p",null, VEILLE.resume || ""),
    h("p",{class:"muted small"},"Sources officielles vérifiées le " + frDate(VEILLE.verifie_le || VEILLE.updated) + " (ena.ci, fonctionpublique.gouv.ci, presse officielle). Mise à jour automatique chaque jour."),
    Array.isArray(VEILLE.calendrier) && VEILLE.calendrier.length ? h("div",{class:"list"}, VEILLE.calendrier.map(c=>{
      const st = STATUT[c.statut] || STATUT.estime;
      const dates = c.debut ? (frDate(c.debut) + (c.fin && c.fin!==c.debut ? " au " + frDate(c.fin) : "")) : (c.prevision || "date non publiée");
      return h("div",{class:"vrow"},
        h("div",{class:"grow"}, h("b",null, c.etape), h("span",{class:"small block"}, dates), c.ref2026 ? h("span",{class:"muted small block"}, "En 2026 : " + c.ref2026) : null,
          c.source && c.source.u ? h("p",{class:"src"}, "Source : ", h("a",{href:c.source.u,target:"_blank",rel:"noopener"}, c.source.t || c.source.u)) : null),
        h("span",{class:"pill " + st[1]}, st[0]));
    })) : null,
    Array.isArray(VEILLE.autres) ? VEILLE.autres.filter(a=>!a.concours || a.concours.some(id=>(state.concours||[]).includes(id))).map(a=>h("div",{class:"stack tight vother"},
      h("div",{class:"row spread"}, h("h3",null, a.titre), h("span",{class:"pill " + (a.statut==="annonce" ? "ok" : "late")}, a.statut==="annonce" ? "Session annoncée" : "Pas encore annoncée")),
      a.resume ? h("p",{class:"small"}, a.resume) : null,
      (a.calendrier||[]).map(c=>{ const st = STATUT[c.statut] || STATUT.estime; const dates = c.debut ? (frDate(c.debut) + (c.fin && c.fin!==c.debut ? " au " + frDate(c.fin) : "")) : (c.prevision || "date non publiée");
        return h("div",{class:"vrow"}, h("div",{class:"grow"}, h("b",null,c.etape), h("span",{class:"small block"}, dates), c.ref2026 ? h("span",{class:"muted small block"}, "En 2026 : " + c.ref2026) : null, c.source && c.source.u ? h("p",{class:"src"}, "Source : ", h("a",{href:c.source.u,target:"_blank",rel:"noopener"}, c.source.t || c.source.u)) : null), h("span",{class:"pill " + st[1]}, st[0])); }))) : null,
    Array.isArray(VEILLE.actus) && VEILLE.actus.length ? h("details",null, h("summary",null,"Dernières informations (" + VEILLE.actus.length + ")"),
      h("div",{class:"stack tight"}, VEILLE.actus.map(a=>h("div",{class:"miss"}, h("p",{class:"small"}, h("b",null, frDate(a.date) + " · " + a.titre)), a.resume ? h("p",{class:"muted small"}, a.resume) : null,
        a.source && a.source.u ? h("p",{class:"src"}, "Source : ", h("a",{href:a.source.u,target:"_blank",rel:"noopener"}, a.source.t || a.source.u)) : null)))) : null);
}


// ---------- Profil du candidat et éligibilité ----------
const NIV_ETUDES = [[0,"Aucun diplôme"],[1,"CEPE"],[2,"BEPC, CAP, BEP ou CQP"],[3,"Baccalauréat ou BT"],[4,"BTS, DUT, DEUG (bac + 2)"],[5,"Licence (bac + 3)"],[6,"Maîtrise (bac + 4)"],[7,"Master, ingénieur, DEA, DESS (bac + 5)"],[8,"Doctorat"]];
const STATUTS = [["non","Pas fonctionnaire (étudiant, salarié du privé, contractuel d'un établissement…)"],["fonctionnaire","Fonctionnaire de l'État"],["contractuel","Agent contractuel d'un ministère"]];
const ACCES = {direct:"Concours direct", recrutement:"Recrutement sur titre", pro:"Concours professionnel", proexc:"Professionnel exceptionnel", sante:"Agents de santé", diaspora:"Diaspora", specifique:"Recrutement spécifique", contractuels:"Agents contractuels"};
const nivLabel = (n)=> (NIV_ETUDES.find(x=>x[0]===n)||[0,"?"])[1];
const profilComplet = ()=> state.profile.niv != null && state.profile.niv !== "" && !!state.profile.statutAdm;
function ageOn(birth, ref){ if (!birth) return null; const b = parseYmd(birth), r = parseYmd(ref); let a = r.getFullYear()-b.getFullYear(); if (r.getMonth()<b.getMonth() || (r.getMonth()===b.getMonth() && r.getDate()<b.getDate())) a--; return a; }
function ageCheck(c){
  const ref = c.ageRef, b = state.profile.naissance; if (!ref || !b || !c.age || !c.age.max) return null;
  const nextRef = (Number(ref.slice(0,4))+1) + ref.slice(4);
  const a1 = ageOn(b, ref), a2 = ageOn(b, nextRef);
  return {a1, a2, max:c.age.max, ref, nextRef, ok: a2 <= c.age.max};
}
// Verdict : ok (conditions remplies), check (à vérifier : diplôme précis, grade…), no (condition non remplie), unknown (profil incomplet)
function eligibility(c){
  const p = state.profile, why = [];
  if (!profilComplet()) return {st:"unknown", why:["Complétez votre profil (diplôme, situation) pour savoir si ce concours vous est ouvert."]};
  let st = "ok";
  const no = (t)=>{ st = "no"; why.push(t); }, chk = (t)=>{ if (st !== "no") st = "check"; why.push(t); };
  const niv = Number(p.niv), acc = c.acces || "direct";
  if (acc === "pro" || acc === "proexc"){
    if (p.statutAdm !== "fonctionnaire") no("Réservé aux fonctionnaires.");
    else if (c.pro){
      const g = (p.grade||"").toUpperCase().replace(/\s+/g,""), ans = Number(p.anciennete||0);
      if (!g) chk("Indiquez votre grade dans le profil.");
      else if (!c.pro.grades.includes(g)) no("Exige d'être " + c.pro.txt + " (votre grade : " + g + ").");
      else if (ans < c.pro.ans) no("Exige au moins " + c.pro.ans + " ans dans le grade (vous : " + ans + ").");
    } else chk("Vérifiez que votre corps, votre grade et votre ancienneté figurent dans les conditions.");
  } else if (acc === "contractuels"){
    if (p.statutAdm !== "contractuel") no("Réservé aux agents contractuels des ministères.");
    else chk("Vérifiez votre ministère et votre ancienneté dans le communiqué.");
  } else {
    if (acc === "diaspora") chk("Réservé aux Ivoiriens de la diaspora.");
    if (c.niv && niv < c.niv) no("Diplôme exigé : " + nivLabel(c.niv) + " au minimum (vous : " + nivLabel(niv) + ").");
    if (c.dom && !new RegExp(c.dom, "i").test(p.domaine||"")) chk("Le diplôme doit être " + (c.dom === "droit" ? "en droit" : "dans le domaine : " + c.dom) + ".");
    if (c.spec) chk("Diplôme ou spécialité précise exigée : relisez les conditions.");
  }
  const a = ageCheck(c);
  if (a && !a.ok) no("Limite d'âge : " + a.max + " ans ; vous aurez " + a.a2 + " ans à la date de référence de la prochaine session (si la règle est reconduite).");
  if (!a && c.age && c.age.max && !p.naissance) chk("Renseignez votre date de naissance pour vérifier la limite d'âge.");
  return {st, why};
}
const ELIG_PILL = {ok:["Accessible","ok"], check:["À vérifier","cur"], no:["Non accessible","late"], unknown:["Profil incomplet",""]};
function trackPct(keys){ let n=0, t=0; for (const k of keys){ if (!TRACKS[k]) continue; const p = trackProgress(k); n += p.n; t += p.total; } return t ? Math.round(n/t*100) : 0; }
function couverture(c){ const ep = c.epreuves || []; if (!ep.length) return null; return Math.round(ep.filter(e=>e[2] && e[2].some(k=>TRACKS[k])).length / ep.length * 100); }

// Champs du profil qui décident de l'éligibilité (profil et premier lancement)
function profilFields(onChange){
  const p = state.profile;
  const set = (k, v)=>{ p[k] = v; save(); if (onChange) onChange(); };
  const sel = (k, opts, label)=>h("label",{class:"field"}, h("span",{class:"lbl"},label),
    h("select",{onchange:(ev)=>set(k, ev.target.value === "" ? "" : (k==="niv" ? Number(ev.target.value) : ev.target.value))},
      h("option",{value:"",selected:(p[k]==null||p[k]==="")||null},"Choisir…"), opts.map(([v,l])=>h("option",{value:v,selected:String(p[k])===String(v)||null}, l))));
  const inp = (k, label, ph, type)=>h("label",{class:"field"}, h("span",{class:"lbl"},label), h("input",{type:type||"text",value:p[k]||"",placeholder:ph||"",onchange:(ev)=>set(k, ev.target.value.trim())}));
  return h("div",{class:"grid2"},
    sel("niv", NIV_ETUDES, "Diplôme le plus élevé"),
    inp("domaine","Domaine du diplôme","ex. droit, économie, lettres, comptabilité"),
    sel("statutAdm", STATUTS, "Situation"),
    p.statutAdm === "fonctionnaire" ? inp("grade","Grade actuel","ex. B3, A3") : null,
    p.statutAdm === "fonctionnaire" ? inp("anciennete","Années dans ce grade","ex. 4","number") : null);
}
function profilResume(){
  const p = state.profile;
  if (!profilComplet()) return "Profil incomplet";
  return [nivLabel(Number(p.niv)), p.domaine, (STATUTS.find(s=>s[0]===p.statutAdm)||["",""])[1].split(" (")[0], p.statutAdm==="fonctionnaire" && p.grade ? "grade " + p.grade.toUpperCase() : null, p.naissance ? ageOn(p.naissance, today()) + " ans" : null].filter(Boolean).join(" · ");
}

// ---------- Catalogue officiel de la Fonction publique (content/catalogue.json) ----------
let CATALOGUE = null, catLoading = null, catFailed = false;
function loadCatalogue(){
  if (CATALOGUE) return Promise.resolve(CATALOGUE);
  if (!catLoading) catLoading = fetch("content/catalogue.json", {cache:"no-store"}).then(r=>{ if (!r.ok) throw 0; return r.json(); })
    .then(d=>{ CATALOGUE = d; try { localStorage.setItem("capena.cat", JSON.stringify(d)); } catch(e){} return d; })
    .catch(()=>{ try { const c = localStorage.getItem("capena.cat"); if (c){ CATALOGUE = JSON.parse(c); return CATALOGUE; } } catch(e){} catLoading = null; catFailed = true; return null; });
  return catLoading;
}
function catToConcours(e){
  const tracks = [...new Set(e.ep.map(x=>x[3]).filter(Boolean))];
  if (tracks.some(k=>["sog","redac","cg","opaj","mop","sfp"].includes(k)) && !tracks.includes("fr")) tracks.push("fr");
  return {id:e.id, nom:e.nom + " (" + (ACCES[e.type]||e.type).toLowerCase() + ", " + e.grade + ")", court:e.nom, org:"Fonction publique", fp:true, prio:50,
    acces:e.type, niv:e.niv, spec:e.spec, age:e.age ? {max:e.age} : null, ageRef:e.age ? "2025-12-31" : null, grade:e.grade,
    conditions:(e.type==="pro"||e.type==="proexc"||e.type==="contractuels" ? "Peuvent concourir : " : "") + (e.cond ? e.cond.charAt(0) + e.cond.slice(1).toLowerCase() : "Conditions : voir le communiqué.") + (e.age ? " Âge limite : " + e.age + " ans au 31 décembre 2025 (session 2026)." : ""),
    epreuves:e.ep.map(x=>[x[0] + (x[3] ? "" : " (non couverte par l'appli)"), [x[1], x[2] ? "coef. " + x[2] : ""].filter(Boolean).join(" · "), x[3] ? [x[3]] : []]),
    dossierOnly:e.dossier, tracks, pdf:e.pdf, session2026:"Inscriptions en ligne sur le guichet unique des concours administratifs (en 2026 : de mi-mars ou mi-avril au 10 mai)"};
}
const concoursById = (id)=> CMAP[id] || (state.catSel||{})[id] || null;

function concoursCard(c, inCandidature){
  const el = eligibility(c), pill = ELIG_PILL[el.st], chk = ageCheck(c), on = (state.concours||[]).includes(c.id), cov = couverture(c);
  return card("stack tight concourscard",
    h("div",{class:"row spread"}, h("span",{class:"pill " + pill[1]}, pill[0]), h("span",{class:"row"}, c.acces && c.acces!=="direct" ? h("span",{class:"pill"}, ACCES[c.acces]) : null, c.id===state.concoursPrin ? h("span",{class:"pill cur"},"Prioritaire") : null)),
    h("h2",null, c.nom),
    h("p",{class:"small"}, c.conditions),
    el.why.length && el.st !== "ok" ? h("ul",{class:"small " + (el.st==="no" ? "bad" : "muted")}, el.why.map(w=>h("li",null,w))) : null,
    chk ? h("p",{class:"small " + (chk.ok ? "good" : "bad")}, "Âge : " + chk.a1 + " ans à la date de référence de la session 2026 ; " + chk.a2 + " ans à la date équivalente de la session suivante (limite " + chk.max + " ans, si la règle est reconduite).") : null,
    c.dossierOnly ? h("p",{class:"small"},"Recrutement sur étude de dossier : pas d'épreuve écrite.") : null,
    c.epreuves.length ? h("div",{class:"eplist"}, c.epreuves.map(([nom, dc, tr])=>h("div",{class:"eprow"}, h("span",{class:"grow"}, nom, dc ? h("span",{class:"muted small block"}, dc) : null), h("span",{class:"meta"}, tr.some(k=>TRACKS[k]) ? trackPct(tr) + " %" : "—")))) : null,
    cov != null && cov < 100 ? h("p",{class:"muted small"}, "L'appli prépare " + cov + " % des épreuves de ce concours. Les épreuves de spécialité (métier, mathématiques, sciences) se préparent avec les cours de votre formation.") : null,
    c.session2026 ? h("p",{class:"muted small"}, "Session 2026 : " + c.session2026 + ".") : null,
    c.note ? h("p",{class:"muted small"}, c.note) : null,
    h("p",{class:"src"}, "Source : ", c.pdf ? h("a",{href:c.pdf,target:"_blank",rel:"noopener"},"communiqué officiel du concours (guichet unique de la Fonction publique)") : c.src.map((k,i)=>[i?" · ":"", h("a",{href:CSRC[k].u,target:"_blank",rel:"noopener"}, CSRC[k].t)])),
    inCandidature ? null : h("div",{class:"row"},
      h("label",{class:"chk"}, h("input",{type:"checkbox",checked:on||null,onchange:(ev)=>toggleConcours(c, ev.target.checked)}), h("span",null,"Je prépare ce concours")),
      on && c.id!==state.concoursPrin ? h("button",{class:"btn small ghost",type:"button",onclick:()=>{ state.concoursPrin = c.id; save(); render(); }},"Rendre prioritaire") : null));
}
function toggleConcours(c, on, quiet){
  const id = c.id;
  let l = (state.concours||[]).filter(x=>x!==id);
  if (on){ l.push(id); if (c.fp){ state.catSel = state.catSel || {}; state.catSel[id] = c; } }
  else if (state.catSel) delete state.catSel[id];
  if (!l.length && !quiet){ toast("Gardez au moins un concours."); render(); return; }
  state.concours = l;
  if (!l.includes(state.concoursPrin)) state.concoursPrin = l[0];
  save();
  if (quiet) return;
  const miss = slotless();
  const el = eligibility(c);
  toast(on ? ("Concours ajouté." + (el.st==="no" ? " Attention : une condition n'est pas remplie." : "") + (miss.length ? " Donnez un créneau à : " + miss.map(k=>TRACKS[k].court).join(", ") + "." : "")) : "Concours retiré : votre progression dans ses matières est conservée.");
  render();
}
// Filtres de la page Concours (gardés pendant la session)
const CF = {q:"", mode:"moi", acces:"tous", n:25};
const normTxt = (s)=>String(s||"").normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
function catFiltered(){
  if (!CATALOGUE) return [];
  const q = normTxt(CF.q).split(/\s+/).filter(Boolean);
  return CATALOGUE.items.filter(e=>!CAT_DUP[e.id]).map(catToConcours).filter(c=>{
    if (CF.acces !== "tous" && c.acces !== CF.acces) return false;
    if (q.length){ const t = normTxt(c.nom + " " + c.conditions + " " + c.grade); if (!q.every(w=>t.includes(w))) return false; }
    if (CF.mode === "moi" && !(state.concours||[]).includes(c.id)){ const st = eligibility(c).st; if (st === "no") return false; }
    return true;
  }).sort((a,b)=>{ const r = {ok:0,check:1,unknown:2,no:3}; return (r[eligibility(a).st]-r[eligibility(b).st]) || (couverture(b)||0)-(couverture(a)||0) || a.nom.localeCompare(b.nom); });
}
function catRow(c){
  const el = eligibility(c), pill = ELIG_PILL[el.st], on = (state.concours||[]).includes(c.id);
  const box = h("div",{class:"catrow"});
  let open = false;
  const head = h("button",{class:"item",type:"button","aria-expanded":"false",onclick:()=>{ open = !open; head.setAttribute("aria-expanded", String(open)); body.replaceChildren(open ? concoursCard(c, false) : ""); }},
    h("span",{class:"grow"}, c.court, h("span",{class:"muted small block"}, [c.fp ? null : c.org, ACCES[c.acces||"direct"], c.grade ? "grade " + c.grade : null, c.age && c.age.max ? c.age.max + " ans max." : null, couverture(c)==null ? "sur dossier" : couverture(c) + " % préparé ici"].filter(Boolean).join(" · "))),
    h("span",{class:"pill " + pill[1]}, on ? "✓ Préparé" : pill[0]));
  const body = h("div");
  box.append(head, body);
  return box;
}
function vConcours(){
  const listBox = h("div",{class:"stack"});
  const drawList = ()=>{
    if (!CATALOGUE){ listBox.replaceChildren(h("p",{class:"muted"}, catFailed ? "Catalogue indisponible : connectez-vous à Internet une première fois pour le télécharger, puis il restera disponible hors connexion." : "Chargement du catalogue officiel…")); return; }
    const all = catFiltered();
    listBox.replaceChildren(...[
      h("p",{class:"muted small"}, all.length + " concours de la Fonction publique " + (CF.mode==="moi" ? "ouverts ou à vérifier pour votre profil" : "au total") + "."),
      h("div",{class:"list"}, all.slice(0, CF.n).map(catRow)),
      all.length > CF.n ? h("button",{class:"btn",type:"button",onclick:()=>{ CF.n += 25; drawList(); }},"Afficher plus (" + (all.length - CF.n) + " restants)") : null].filter(Boolean));
  };
  loadCatalogue().then(()=>{ if (view === "concours") drawList(); });
  const detailed = CONCOURS.slice().filter(c=>CF.mode!=="moi" || eligibility(c).st!=="no" || (state.concours||[]).includes(c.id)).sort((a,b)=>{ const r = {ok:0,check:1,unknown:2,no:3}; return (r[eligibility(a).st]-r[eligibility(b).st]) || a.prio-b.prio; });
  const search = h("input",{type:"search",placeholder:"Rechercher : greffes, santé, B3, comptable…",value:CF.q,"aria-label":"Rechercher un concours",oninput:(ev)=>{ CF.q = ev.target.value; CF.n = 25; drawList(); }});
  drawList();
  return h("div",{class:"stack"},
    h("div",null, h("p",{class:"lbl"},"Catalogue"), h("h1",null,"Mes concours")),
    card("stack tight",
      h("div",{class:"row spread"}, h("div",null, h("p",{class:"lbl"},"Votre profil"), h("b",null, profilResume())), h("button",{class:"btn small",type:"button",onclick:()=>go("profil")},"Modifier")),
      profilComplet() ? null : profilFields(()=>render())),
    h("div",{class:"row"},
      h("button",{class:"segbtn" + (CF.mode==="moi"?" on":""),type:"button","aria-pressed":String(CF.mode==="moi"),onclick:()=>{ CF.mode="moi"; render(); }},"Accessibles pour moi"),
      h("button",{class:"segbtn" + (CF.mode==="tous"?" on":""),type:"button","aria-pressed":String(CF.mode==="tous"),onclick:()=>{ CF.mode="tous"; render(); }},"Tous les concours")),
    h("p",{class:"muted small"},"Cochez les concours que vous préparez : le parcours, l'emploi du temps et le dossier s'adaptent. Les matières communes (culture générale, logique, sujet d'ordre général, statut de la fonction publique…) ne se travaillent qu'une fois et servent à tous vos concours."),
    h("h2",{class:"sec"},"Préparation complète : ENA et INFJ"),
    h("p",{class:"muted small"},"Vos concours s'affichent en entier ; touchez un autre concours pour voir ses conditions et ses épreuves."),
    detailed.length ? [detailed.filter(c=>(state.concours||[]).includes(c.id)).map(c=>concoursCard(c, false)), h("div",{class:"list"}, detailed.filter(c=>!(state.concours||[]).includes(c.id)).map(catRow))] : h("p",{class:"muted"},"Aucun de ces concours n'est ouvert à votre profil : regardez le catalogue de la Fonction publique ci-dessous."),
    h("h2",{class:"sec"},"Fonction publique : catalogue officiel 2026"),
    h("p",{class:"muted small"},"Les 460 concours du guichet unique des concours administratifs (directs, recrutements sur titre, professionnels, santé, diaspora, contractuels), relevés sur les communiqués officiels de 2026. Touchez un concours pour voir ses conditions et ses épreuves."),
    search,
    h("label",{class:"field"}, h("span",{class:"lbl"},"Type de concours"),
      h("select",{onchange:(ev)=>{ CF.acces = ev.target.value; CF.n = 25; drawList(); }}, [["tous","Tous les types"], ...Object.entries(ACCES)].map(([v,l])=>h("option",{value:v,selected:CF.acces===v||null}, l)))),
    listBox,
    h("p",{class:"src"},"Source : ", h("a",{href:"https://gucaci.ciconcours.com/",target:"_blank",rel:"noopener"},"Guichet unique des concours administratifs de Côte d'Ivoire"), " (communiqués 2026). Les conditions de la prochaine session peuvent changer : l'appli les met à jour dès leur publication.")
  );
}

// ---------- Dossier des concours de l'INFJ (arrêté d'ouverture du concours d'Attaché des greffes, 9 janvier 2026) ----------
const DOSSIER_INFJ = [
  {id:"i-dem", t:"Demande manuscrite adressée au Ministre de la Justice et des Droits de l'Homme, avec votre adresse exacte, et sa photocopie"},
  {id:"i-nais", t:"Extrait d'acte de naissance de moins de 6 mois", check:{mois:6}},
  {id:"i-nat", t:"Certificat de nationalité ivoirienne"},
  {id:"i-casier", t:"Extrait de casier judiciaire de moins de 3 mois", check:{mois:3}},
  {id:"i-cv", t:"Curriculum vitae"},
  {id:"i-dip", t:"Copie légalisée du diplôme exigé, authentifiée par l'établissement qui l'a délivré"},
  {id:"i-decl", t:"Attestation sur l'honneur de non-fonctionnaire"},
  {id:"i-fiche", t:"Fiche de candidature"},
  {id:"i-med", t:"Certificat de visite et de contre-visite médicale délivré par les médecins désignés par l'INFJ"},
  {id:"i-frais", t:"Frais 2026 : inscription 17 500 F, pochette 5 000 F, prise de vue 2 500 F, visite médicale 25 000 F (payée à l'agence comptable de l'INFJ)"}
];
function dInfj(id){ return (state.dossierInfj||{})[id] || {st:0}; }
function infjWarn(it){ const s = dInfj(it.id); if (!s.date || !it.check) return null; const lim = new Date(); lim.setMonth(lim.getMonth() - it.check.mois); return parseYmd(s.date) < lim ? "Délivré il y a plus de " + it.check.mois + " mois : à refaire au moment du dépôt." : null; }
function infjDossierCard(){
  if (!myConcours().some(c=>c.org==="INFJ")) return null;
  const ok = DOSSIER_INFJ.filter(it=>dInfj(it.id).st===2 && !infjWarn(it)).length;
  return card("stack",
    h("div",{class:"row spread"}, h("h2",null,"Dossier des concours de l'INFJ"), h("b",null, ok + "/" + DOSSIER_INFJ.length)),
    bar(Math.round(ok/DOSSIER_INFJ.length*100)),
    h("p",{class:"muted small"},"En 2026 : inscriptions en ligne sur infj.ci entre le 19 janvier et le 1er mars (attachés et administrateurs) ou le 27 mars (protection judiciaire de l'enfance et de la jeunesse) ; visite médicale à partir du 19 janvier ; dépôt des dossiers du 2 mars au 10 avril. Les inscriptions de l'INFJ ouvrent plus tôt que celles de l'ENA."),
    h("div",{class:"list"}, DOSSIER_INFJ.map(it=>{
      const s = dInfj(it.id), w = infjWarn(it);
      return h("div",{class:"ditem"},
        h("button",{class:"dst s"+s.st,type:"button",onclick:()=>{ const d = state.dossierInfj || (state.dossierInfj = {}); const x = d[it.id] || (d[it.id] = {st:0}); x.st = (x.st+1)%3; save(); render(); }}, DST[s.st]),
        h("div",{class:"grow"}, h("b",null,it.t), s.st!==2 ? echNote(it, "INFJ") : null, w ? h("p",{class:"small bad"}, w) : null,
          it.check ? h("div",{class:"row"}, h("span",{class:"muted small"},"Délivré le"), h("input",{type:"date",value:s.date||"",onchange:(ev)=>{ const d = state.dossierInfj || (state.dossierInfj = {}); const x = d[it.id] || (d[it.id] = {st:0}); x.date = ev.target.value; save(); render(); }})) : null));
    })),
    h("p",{class:"src"},"Source : ", h("a",{href:CSRC.agp.u,target:"_blank",rel:"noopener"}, CSRC.agp.t), ". Les arrêtés des autres concours de l'INFJ peuvent différer : vérifiez celui de votre concours."));
}

// ---------- Dossier des concours de la Fonction publique (communiqué du concours direct de Secrétaire administratif, 2026) ----------
const DOSSIER_FP = [
  {id:"f-cni", t:"Carte nationale d'identité ou première page du passeport, en cours de validité (version numérique)"},
  {id:"f-nais", t:"Extrait d'acte de naissance ou jugement supplétif de l'année du concours (en 2026 : de l'année 2026)", check:{annee:true}},
  {id:"f-dip", t:"Diplôme requis (version numérique de l'original)"},
  {id:"f-equiv", t:"Pour un diplôme obtenu à l'étranger : décision ou attestation provisoire d'équivalence (sinon, marquez « Prêt »)"},
  {id:"f-cmu", t:"Carte ou récépissé d'enrôlement à la CMU"},
  {id:"f-frais", t:"Frais 2026 payables en ligne : inscription 23 500 F CFA, kit numérique 7 500 F CFA"},
  {id:"f-vue", t:"Prise de vue (photo d'identité numérique) et déclaration sur l'honneur de non-engagement à la Fonction publique, dans une direction régionale de la Fonction publique pendant les inscriptions"}
];
const FP_SRC = {t:"Communiqué du concours direct de Secrétaire administratif 2026 (Ministère de la Fonction publique)", u:"https://gucaci.ciconcours.com/uploads/communiques/1/CD%20SECRETAIRE%20ADMINISTRATIF.PDF"};
function dFp(id){ return (state.dossierFp||{})[id] || {st:0}; }
function fpWarn(it){ const s = dFp(it.id); if (!s.date || !it.check) return null; return s.date.slice(0,4) < String(new Date().getFullYear()) ? "Délivré une année antérieure : la règle de 2026 exigeait un acte de l'année du concours." : null; }
const hasFp = ()=> myConcours().some(c=>c.org==="Fonction publique");
function fpDossierCard(){
  if (!hasFp()) return null;
  const ok = DOSSIER_FP.filter(it=>dFp(it.id).st===2 && !fpWarn(it)).length;
  const upd = (id, f)=>{ const d = state.dossierFp || (state.dossierFp = {}); const x = d[id] || (d[id] = {st:0}); f(x); save(); render(); };
  return card("stack",
    h("div",{class:"row spread"}, h("h2",null,"Dossier des concours de la Fonction publique"), h("b",null, ok + "/" + DOSSIER_FP.length)),
    bar(Math.round(ok/DOSSIER_FP.length*100)),
    h("p",{class:"muted small"},"En 2026, inscription en ligne sur la plateforme unifiée des concours administratifs (fonctionpublique.gouv.ci), avec les pièces numérisées aux formats JPEG, PNG ou PDF. Les recrutements sur titre, les concours professionnels et les concours de santé peuvent demander d'autres pièces : vérifiez le communiqué de votre concours."),
    h("div",{class:"list"}, DOSSIER_FP.map(it=>{
      const s = dFp(it.id), w = fpWarn(it);
      return h("div",{class:"ditem"},
        h("button",{class:"dst s"+s.st,type:"button",onclick:()=>upd(it.id, x=>{ x.st = (x.st+1)%3; })}, DST[s.st]),
        h("div",{class:"grow"}, h("b",null,it.t), s.st!==2 ? echNote(it, "FP") : null, w ? h("p",{class:"small bad"}, w) : null,
          it.check ? h("div",{class:"row"}, h("span",{class:"muted small"},"Délivré le"), h("input",{type:"date",value:s.date||"",onchange:(ev)=>upd(it.id, x=>{ x.date = ev.target.value; })})) : null));
    })),
    h("p",{class:"src"},"Source : ", h("a",{href:FP_SRC.u,target:"_blank",rel:"noopener"}, FP_SRC.t), "."));
}


// ---------- Échéances des pièces du dossier ----------
// Chaque pièce est rattachée à la date où elle sera exigée. Tant que le communiqué de la session n'est pas publié,
// la date est estimée en reportant d'un an le calendrier de 2026 (à vérifier). Dès que la veille passe une étape
// en « officiel » avec une date, c'est cette date qui est utilisée.
const ALERTE_JOURS = 30;
const ECHEANCES = {
  "ena-insc":   {lbl:"l'ouverture des inscriptions à l'ENA", est:"2027-03-16", ref:"16 mars 2026", veille:[null, /^Inscriptions/i, "debut"]},
  "ena-inscf":  {lbl:"la clôture des inscriptions à l'ENA", est:"2027-04-30", ref:"30 avril 2026", veille:[null, /^Inscriptions/i, "fin"]},
  "ena-photo":  {lbl:"la fin des prises de vue de l'ENA", est:"2027-05-06", ref:"6 mai 2026", veille:[null, /^Prise de vue/i, "fin"]},
  "ena-presel": {lbl:"la présélection de l'ENA", est:"2027-05-29", ref:"samedi 30 mai 2026", veille:[null, /^Présélection/i, "debut"]},
  "ena-phys":   {lbl:"le dépôt du dossier physique des admissibles à l'ENA", est:"2027-07-07", ref:"mercredi 8 juillet 2026", veille:[null, /^Dépôt du dossier physique/i, "debut"]},
  "ena-ecrits": {lbl:"les écrits d'admissibilité de l'ENA", est:"2027-07-22", ref:"jeudi 23 juillet 2026", veille:[null, /^Écrits/i, "debut"]},
  "ena-ecritsf": {lbl:"la fin des écrits d'admissibilité de l'ENA", est:"2027-07-23", ref:"vendredi 24 juillet 2026", veille:[null, /^Écrits/i, "fin"]},
  "ena-result": {lbl:"les résultats définitifs de l'ENA", est:"2027-08-14", ref:"samedi 15 août 2026", veille:[null, /^Résultats définitifs/i, "debut"]},
  "infj-insc":  {lbl:"l'ouverture des inscriptions à l'INFJ", est:"2027-01-19", ref:"19 janvier 2026", veille:["infj", /^Inscriptions/i, "debut"]},
  "infj-depot": {lbl:"le dépôt des dossiers à l'INFJ", est:"2027-03-02", ref:"2 mars 2026", veille:["infj", /^Dépôt des dossiers/i, "debut"]},
  "fp-insc":    {lbl:"l'ouverture des inscriptions de la Fonction publique", est:"2027-03-16", ref:"16 mars 2026", veille:["fp", /^Inscriptions/i, "debut"]},
  "fp-inscf":   {lbl:"la clôture des inscriptions de la Fonction publique", est:"2027-04-30", ref:"30 avril 2026", veille:["fp", /^Inscriptions/i, "fin"]}
};
// pièce -> échéance (les pièces non listées suivent leur source : inscription ou dossier physique)
const ECH_ITEM = {
  insc:"ena-inscf", frais:"ena-inscf", photo:"ena-photo", prepa:"ena-presel", comm:"ena-insc",
  fiche:"ena-phys", recus:"ena-phys", poch:"ena-phys", depot:"ena-phys", conv:"ena-ecrits", kit:"ena-ecrits",
  "i-fiche":"infj-insc", "i-frais":"infj-insc", "f-vue":"fp-inscf"
};
// Pièces dont la validité impose une date de délivrance au plus tôt
const ECH_VALID = {
  casier: (d)=>"2027-01-01",                        // règle 2026 : délivré après le 1er janvier de l'année
  "i-nais": (d)=>addDays(d, -182),                   // moins de 6 mois au dépôt
  "i-casier": (d)=>addDays(d, -91),                  // moins de 3 mois au dépôt
  "f-nais": (d)=>d.slice(0,4) + "-01-01"             // de l'année du concours
};
function echDate(key){
  const e = ECHEANCES[key];
  const [src, re, champ] = e.veille;
  let cal = null;
  if (VEILLE){
    if (!src) cal = VEILLE.calendrier;
    else { const a = (VEILLE.autres||[]).find(x=>x.id===src); cal = a && a.calendrier; }
  }
  const c = Array.isArray(cal) ? cal.find(x=>re.test(x.etape||"")) : null;
  if (c && c.statut === "officiel" && (c[champ] || c.debut)) return {d: c[champ] || c.debut, officiel:true, lbl:e.lbl};
  return {d: e.est, officiel:false, lbl:e.lbl, ref:e.ref};
}
function echKey(it, org){
  if (ECH_ITEM[it.id]) return ECH_ITEM[it.id];
  if (org === "INFJ") return "infj-depot";
  if (org === "FP") return "fp-insc";
  return it.s === "phys" ? "ena-phys" : "ena-insc";
}
// Toutes les pièces des concours choisis, avec leur échéance
function echeancesPieces(){
  const cs = (typeof myConcours === "function") ? myConcours() : [];
  const out = [];
  const add = (org, list, st)=>{ for (const it of list){ const s = st(it.id); const e = echDate(echKey(it, org)); out.push({it, org, st:s.st, date:s.date, e}); } };
  if (cs.some(c=>c.org==="ENA")) add("ENA", DITEMS, dState);
  if (cs.some(c=>c.org==="INFJ")) add("INFJ", DOSSIER_INFJ, dInfj);
  if (cs.some(c=>c.org==="Fonction publique")) add("FP", DOSSIER_FP, dFp);
  const td = today();
  for (const x of out){
    x.n = Math.round((parseYmd(x.e.d) - parseYmd(td))/86400000);
    const v = ECH_VALID[x.it.id]; x.auPlusTot = v ? v(x.e.d) : null;
  }
  return out;
}
// Pièces non prêtes dont l'échéance arrive dans 30 jours au plus (ou est passée depuis moins de 30 jours)
function echAlertes(){
  return echeancesPieces().filter(x=>x.st !== 2 && x.n <= ALERTE_JOURS && x.n >= -ALERTE_JOURS).sort((a,b)=>a.n-b.n);
}
function echTexte(x){
  const quand = x.n > 1 ? "dans " + x.n + " jours" : x.n === 1 ? "demain" : x.n === 0 ? "aujourd'hui" : "date passée depuis " + (-x.n) + " jour" + (x.n<-1?"s":"");
  return (x.e.officiel ? "le " : "vers le ") + frDate(x.e.d) + " (" + quand + ")";
}
const ucf = (t)=>t.charAt(0).toUpperCase() + t.slice(1);
// Regroupe les pièces par échéance : une ligne par date, avec la liste des pièces à réunir
function echGroupes(al){
  const g = new Map();
  for (const x of al){ const k = x.org + "|" + x.e.lbl; if (!g.has(k)) g.set(k, {e:x.e, n:x.n, xs:[]}); g.get(k).xs.push(x); }
  return [...g.values()].sort((a,b)=>a.n-b.n);
}
function echGroupe(gr){
  return h("div",{class:"ech"},
    h("b",null, ucf(gr.e.lbl) + " : " + echTexte(gr)),
    h("ul",{class:"pts small"}, gr.xs.map(x=>{
      const lim = x.auPlusTot && x.auPlusTot > today() ? " (à demander à partir du " + frDate(x.auPlusTot) + " pour rester valable)" : "";
      return h("li",null, x.it.t + (x.st===1 ? " · en cours" : "") + lim);
    })),
    !gr.e.officiel ? h("p",{class:"muted small"},"Date estimée d'après la session 2026 (" + gr.e.ref + ") : à vérifier dans le communiqué officiel.") : null);
}
function echBanner(){
  const al = echAlertes(); if (!al.length) return null;
  const gs = echGroupes(al);
  return card("warnc stack tight",
    h("h2",null, "Dossier : " + al.length + " pièce" + (al.length>1?"s":"") + " à réunir dans moins d'un mois"),
    gs.slice(0, 2).map(echGroupe),
    gs.length > 2 ? h("p",{class:"small"}, "Et " + (gs.length-2) + " autre" + (gs.length>3?"s":"") + " échéance" + (gs.length>3?"s":"") + " dans le mois.") : null,
    h("button",{class:"btn accent",type:"button",onclick:()=>go("candidature")},"Voir mon dossier"));
}
function echCard(){
  const al = echAlertes();
  const prochaine = echeancesPieces().filter(x=>x.st !== 2 && x.n > ALERTE_JOURS).sort((a,b)=>a.n-b.n)[0];
  if (!al.length && !prochaine) return null;
  if (!al.length) return card("soft stack tight",
    h("h2",null,"Prochaine échéance du dossier"),
    h("p",{class:"small"}, ucf(prochaine.e.lbl) + " : " + echTexte(prochaine) + ". Les pièces à réunir pour cette date seront signalées sur l'écran d'accueil à partir du " + frDate(addDays(prochaine.e.d, -ALERTE_JOURS)) + "." + (prochaine.e.officiel ? "" : " Date estimée d'après la session 2026, à vérifier dans le communiqué officiel.")));
  return card("warnc stack tight",
    h("h2",null,"Pièces à réunir dans moins d'un mois"),
    echGroupes(al).map(echGroupe),
    h("p",{class:"muted small"},"Marquez une pièce « Prêt » ci-dessous pour retirer son alerte."));
}
// Rappel affiché sous chaque pièce non prête
function echNote(it, org){
  const e = echDate(echKey(it, org));
  const n = Math.round((parseYmd(e.d) - parseYmd(today()))/86400000);
  if (n < -ALERTE_JOURS) return null;
  const v = ECH_VALID[it.id], tot = v ? v(e.d) : null;
  return h("p",{class:"small " + (n <= ALERTE_JOURS ? "bad" : "muted")}, "À réunir pour " + e.lbl + (e.officiel ? ", le " : ", estimé au ") + frDate(e.d) + "." + (tot && tot > today() ? " À demander à partir du " + frDate(tot) + "." : ""));
}


// ---------- Sécurité : code d'accès et empreinte digitale ----------
// On ne stocke que l'empreinte SHA-256 du code normalisé (majuscules, sans accents, espaces simples).
const CODE_H = "522838e9be5927e3c59cef95ae651daebaa9f975ecd8b6276a47beee2941e62c";
const CODE_FB = "bhqwk6";
const UKEY = "capena.unlock", CKEY = "capena.cred";
const normCode = (x)=>x.normalize("NFD").replace(/[̀-ͯ]/g,"").toUpperCase().replace(/[^A-Z0-9]+/g," ").trim();
async function digest(x){
  try { if (window.crypto && crypto.subtle){ const b = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(x)); return {sha:[...new Uint8Array(b)].map(v=>v.toString(16).padStart(2,"0")).join("")}; } } catch(e){}
  return {fb:hash(x)};
}
// Code personnel choisi au premier lancement ; les installations antérieures gardent leur code d'origine.
const PKEY = "capena.code";
function myCode(){ try { const c = JSON.parse(localStorage.getItem(PKEY) || "null"); if (c && (c.sha || c.fb)) return c; } catch(e){} return {sha:CODE_H, fb:CODE_FB, legacy:true}; }
const codeTag = ()=>{ const c = myCode(); return c.sha || c.fb; };
// Nouveau code : dérivation PBKDF2 (150 000 tours, sel aléatoire), bien plus lente à attaquer qu'une simple empreinte.
async function pbkdf2(code, saltB64){
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(normCode(code)), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({name:"PBKDF2", hash:"SHA-256", salt:unb64(saltB64), iterations:150000}, key, 256);
  return [...new Uint8Array(bits)].map(v=>v.toString(16).padStart(2,"0")).join("");
}
async function setMyCode(code){
  let o;
  try { const salt = b64(crypto.getRandomValues(new Uint8Array(16))); o = {v:2, salt, sha: await pbkdf2(code, salt), fb:null}; }
  catch(e){ const d = await digest(normCode(code)); o = {sha:d.sha||null, fb:d.sha ? null : d.fb}; } try { localStorage.setItem(PKEY, JSON.stringify(o)); if (localStorage.getItem(UKEY)) localStorage.setItem(UKEY, o.sha || o.fb); } catch(e){ return false; } return true; }
async function checkCode(code){
  const c = myCode();
  if (c.v === 2){ try { return await pbkdf2(code, c.salt) === c.sha; } catch(e){ return false; } }
  const d = await digest(normCode(code));
  const ok = d.sha ? (c.sha ? d.sha === c.sha : false) : (c.fb ? d.fb === c.fb : false);
  // ancien format : converti au nouveau dès la première ouverture réussie (le code ne change pas)
  if (ok && d.sha && crypto.subtle){ try { await setMyCode(code); } catch(e){} }
  return ok;
}
// Essais de code limités : après 5 erreurs, attente croissante (30 s, 2 min, 5 min, puis 15 min)
const FKEY = "capena.fails";
function failState(){ try { return JSON.parse(localStorage.getItem(FKEY) || '{"n":0,"until":0}'); } catch(e){ return {n:0, until:0}; } }
function noteFail(){ const f = failState(); f.n++; if (f.n >= 5){ const w = [30, 120, 300, 900][Math.min(3, f.n-5)]; f.until = Date.now() + w*1000; } try { localStorage.setItem(FKEY, JSON.stringify(f)); } catch(e){} return f; }
function clearFails(){ try { localStorage.removeItem(FKEY); } catch(e){} }
function rememberOn(){ try { return localStorage.getItem(UKEY) === codeTag(); } catch(e){ return false; } }
function setRemember(on){ try { if (on) localStorage.setItem(UKEY, codeTag()); else localStorage.removeItem(UKEY); } catch(e){} }
const codeValid = (x)=> normCode(x).replace(/ /g,"").length >= 4;
const b64 = (buf)=>btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = (s)=>Uint8Array.from(atob(s), c=>c.charCodeAt(0));
function credId(){ try { return localStorage.getItem(CKEY); } catch(e){ return null; } }
const bioSupported = ()=> !!(window.PublicKeyCredential && navigator.credentials && window.isSecureContext);
async function bioAvailable(){ try { return bioSupported() && await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable(); } catch(e){ return false; } }
async function bioEnroll(){
  try {
    const cred = await navigator.credentials.create({publicKey:{
      challenge: crypto.getRandomValues(new Uint8Array(32)),
      rp: {name:"Cap ENA"},
      user: {id: crypto.getRandomValues(new Uint8Array(16)), name:"cap-ena", displayName: ((state.profile.nom||"") + " " + (state.profile.prenoms||"")).trim() || "Candidat Cap ENA"},
      pubKeyCredParams: [{type:"public-key", alg:-7}, {type:"public-key", alg:-257}],
      authenticatorSelection: {authenticatorAttachment:"platform", userVerification:"required", residentKey:"discouraged"},
      timeout: 60000, attestation: "none"}});
    if (!cred) throw 0;
    localStorage.setItem(CKEY, b64(cred.rawId));
    toast("Empreinte activée : l'appli s'ouvrira avec votre doigt.");
    return true;
  } catch(e){ toast("Activation annulée ou impossible sur ce téléphone."); return false; }
}
async function bioVerify(){
  const id = credId(); if (!id) return false;
  try {
    const a = await navigator.credentials.get({publicKey:{challenge: crypto.getRandomValues(new Uint8Array(32)), allowCredentials:[{type:"public-key", id: unb64(id)}], userVerification:"required", timeout:60000}});
    return !!a;
  } catch(e){ return false; }
}
function securityCard(){
  const has = !!credId();
  const c = card("stack",
    h("h2",null,"Sécurité"),
    h("p",{class:"muted small"}, "Code d'accès : " + (rememberOn() ? "non demandé sur ce téléphone." : "demandé à chaque ouverture.")),
    h("label",{class:"chk"}, h("input",{type:"checkbox",checked:rememberOn()||null,onchange:(ev)=>{ setRemember(ev.target.checked); render(); }}), h("span",null,"Ne plus demander de déverrouillage sur ce téléphone")),
    h("div",{class:"row"},
      has ? h("button",{class:"btn",type:"button",onclick:()=>{ try{ localStorage.removeItem(CKEY); }catch(e){} toast("Empreinte désactivée."); render(); }},"Désactiver l'empreinte")
          : h("button",{class:"btn primary",type:"button",id:"bioBtn",onclick:async()=>{ if (await bioEnroll()) render(); }},"Activer l'empreinte digitale"),
      h("button",{class:"btn",type:"button",onclick:logout},"Se déconnecter")),
    h("p",{class:"muted small"}, "L'empreinte utilise le capteur et le verrouillage d'écran du téléphone (Android peut proposer votre code PIN si le doigt n'est pas reconnu). Votre code d'accès reste toujours valable."),
    changeCodeForm());
  bioAvailable().then(ok=>{ if (!ok && !has){ const b = c.querySelector("#bioBtn"); if (b){ b.disabled = true; b.textContent = "Empreinte indisponible ici"; } } });
  return c;
}
function showLock(){
  clearTimers(); document.body.classList.add("locked");
  const inp = h("input",{type:"password",id:"code",autocomplete:"off",autocapitalize:"characters",spellcheck:"false","aria-describedby":"codeMsg",placeholder:"Votre code"});
  const rem = h("input",{type:"checkbox",id:"rem"});
  const msg = h("p",{id:"codeMsg",class:"small muted","aria-live":"polite"}, credId() ? "Touchez « Empreinte digitale » ou saisissez votre code." : "Saisissez votre code d'accès pour ouvrir l'appli.");
  const show = h("button",{class:"btn ghost small",type:"button",onclick:()=>{ inp.type = inp.type==="password" ? "text" : "password"; show.textContent = inp.type==="password" ? "Afficher" : "Masquer"; inp.focus(); }},"Afficher");
  let form;
  const unlock = ()=>{ if (rem.checked) setRemember(true); document.body.classList.remove("locked"); startApp(); };
  const submit = async(ev)=>{
    ev.preventDefault();
    const fs = failState();
    if (fs.until > Date.now()){ msg.textContent = "Trop d'essais : réessayez dans " + Math.ceil((fs.until-Date.now())/1000) + " s."; msg.className = "small err"; return; }
    const ok = await checkCode(inp.value);
    if (ok) clearFails();
    if (!ok){ const f = noteFail(); msg.textContent = f.until > Date.now() ? "Code incorrect. Trop d'essais : attendez " + Math.ceil((f.until-Date.now())/1000) + " s." : "Code incorrect. Vérifiez l'orthographe, puis réessayez."; msg.className = "small err"; inp.value = ""; inp.focus(); form.classList.remove("shake"); void form.offsetWidth; form.classList.add("shake"); return; }
    unlock();
  };
  const bio = credId() ? h("button",{class:"btn primary big",type:"button",onclick:async()=>{ if (await bioVerify()) unlock(); else { msg.textContent = "Empreinte non reconnue : réessayez ou saisissez votre code."; msg.className = "small err"; } }}, "Empreinte digitale") : null;
  form = h("form",{class:"card stack lockcard",onsubmit:submit},
    bio,
    h("label",{class:"lbl",for:"code"}, bio ? "Ou code d'accès" : "Code d'accès"),
    h("div",{class:"codebox"}, inp, show),
    msg,
    h("label",{class:"chk"}, rem, h("span",null,"Ne plus demander de déverrouillage sur ce téléphone")),
    h("button",{class: bio ? "btn" : "btn primary",type:"submit"},"Ouvrir Cap ENA"),
    h("button",{class:"link small",type:"button",onclick:forgotCode},"Code oublié ?"));
  $("#view").replaceChildren(h("div",{class:"lock"},
    state.profile.photo ? avatar(96) : h("div",{class:"lockmark","aria-hidden":"true"},"ENA"),
    h("div",{class:"center"}, h("p",{class:"lbl"},"Accès réservé"), h("h1",null,"Cap ENA 2027"), h("p",{class:"muted"},"Préparation aux concours de l'ENA, de l'INFJ et de la Fonction publique de Côte d'Ivoire")),
    state.pendingSanction ? h("p",{class:"box warn"},"Vous avez quitté l'appli pendant une épreuve : déverrouillez pour voir la sanction.") : state.interrupt ? h("p",{class:"box warn"},"Une épreuve a été interrompue : déverrouillez pour en déclarer la cause.") : null,
    form));
  window.scrollTo({top:0});
  if (!bio) setTimeout(()=>inp.focus(), 50);
}

function changeCodeForm(){
  const a = h("input",{type:"password",class:"fld",autocomplete:"off",placeholder:"Code actuel"}), b = h("input",{type:"password",class:"fld",autocomplete:"new-password",placeholder:"Nouveau code (4 caractères au moins)"}), c = h("input",{type:"password",class:"fld",autocomplete:"new-password",placeholder:"Nouveau code, à nouveau"});
  const msg = h("p",{class:"small muted","aria-live":"polite"});
  const box = h("details",{class:"codechg"}, h("summary",null,"Changer mon code d'accès"),
    h("form",{class:"stack tight",onsubmit:async(ev)=>{ ev.preventDefault();
      if (!(await checkCode(a.value))){ msg.textContent = "Code actuel incorrect."; msg.className = "small err"; return; }
      if (!codeValid(b.value)){ msg.textContent = "Le nouveau code doit compter au moins 4 lettres ou chiffres."; msg.className = "small err"; return; }
      if (normCode(b.value) !== normCode(c.value)){ msg.textContent = "Les deux saisies du nouveau code sont différentes."; msg.className = "small err"; return; }
      if (await setMyCode(b.value)){ toast("Nouveau code enregistré. Retenez-le bien."); render(); } else { msg.textContent = "Enregistrement impossible."; msg.className = "small err"; } }},
      a, b, c, msg, h("button",{class:"btn",type:"submit"},"Enregistrer le nouveau code")));
  return box;
}
// Code oublié : l'appli ne connaît que l'empreinte du code, elle ne peut pas le retrouver.
function forgotCode(){
  const conf = h("input",{type:"text",class:"fld",autocomplete:"off",placeholder:"Tapez EFFACER"});
  $("#view").replaceChildren(h("div",{class:"lock"}, card("stack",
    h("h1",null,"Code oublié"),
    h("p",null,"Pour protéger vos données, l'appli ne conserve pas votre code en clair : personne ne peut le retrouver, pas même l'appli."),
    h("ul",{class:"pts"},
      h("li",null, credId() ? "Votre empreinte digitale est activée : revenez en arrière et touchez « Empreinte digitale »." : "Si vous aviez activé l'empreinte digitale, elle permet d'ouvrir l'appli sans le code."),
      h("li",null,"Sinon, la seule solution est d'effacer les données de l'appli sur ce téléphone, puis de recommencer. Si vous avez une sauvegarde de votre progression, vous pourrez la restaurer dans le profil.")),
    h("p",{class:"small bad"},"L'effacement supprime définitivement la progression enregistrée sur ce téléphone."),
    conf,
    h("div",{class:"row"},
      h("button",{class:"btn primary",type:"button",onclick:showLock},"Retour"),
      h("button",{class:"btn",type:"button",onclick:()=>{ if (conf.value.trim().toUpperCase() !== "EFFACER") return toast("Tapez EFFACER pour confirmer."); try { [KEY, PKEY, UKEY, CKEY, FKEY, "capena.v2", INBOX].forEach(k=>localStorage.removeItem(k)); indexedDB.deleteDatabase("capena-copies"); } catch(e){} location.reload(); }},"Effacer et recommencer")))));
}

// ---------- Installation ----------
let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", (e)=>{ e.preventDefault(); deferredPrompt = e; if (view==="home" && !state.exam) render(); });
const isStandalone = ()=> (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
function installSteps(){
  return h("ol",{class:"pts"},
    h("li",null,"Ouvrez cette page dans ", h("b",null,"Chrome"), " sur votre téléphone Android."),
    h("li",null,"Touchez le menu ", h("b",null,"⋮"), " en haut à droite."),
    h("li",null,"Choisissez ", h("b",null,"« Installer l'application »"), " (ou « Ajouter à l'écran d'accueil »), puis confirmez."),
    h("li",null,"Ouvrez ensuite toujours Cap ENA depuis son icône."));
}
function installButton(){
  return deferredPrompt ? h("button",{class:"btn primary",type:"button",onclick:async()=>{ deferredPrompt.prompt(); const c = await deferredPrompt.userChoice; deferredPrompt=null; if (c && c.outcome==="accepted") toast("Installation lancée."); render(); }},"Installer Cap ENA sur ce téléphone") : null;
}
function installCard(){
  if (isStandalone()) return null;
  return card("stack soft", h("h2",null,"Installer l'appli sur le téléphone"), installButton(), installSteps());
}
window.addEventListener("appinstalled", ()=>{ deferredPrompt=null; toast("Cap ENA est installée sur ce téléphone."); });

// ---------- Déconnexion ----------
function logout(){
  if (state.exam) return toast("Épreuve en cours : remettez votre copie avant de vous déconnecter.");
  setRemember(false); NAV = []; clearTimers();
  showLock();
  toast("Vous êtes déconnecté. Code ou empreinte pour revenir.");
}


// ---------- Tutoriel ----------
let tutoI = 0;
function openTuto(i){ tutoI = i||0; go("tuto"); }
const TUTO = [
  { t:"Bienvenue dans Cap ENA", lbl:"Le principe",
    txt:["Cap ENA vous prépare aux concours administratifs de Côte d'Ivoire (ENA, INFJ, Fonction publique) comme un jeu à niveaux, avec les exigences des concours, quel que soit votre niveau d'études.",
         "- Un emploi du temps fixe vos séances ; chaque matière avance niveau par niveau.",
         "- Un niveau ne s'ouvre que si le précédent est réussi : pas de raccourci.",
         "- Les évaluations se passent en conditions d'examen. Quitter l'appli pendant une épreuve sans raison valable est sanctionné.",
         "- Une séance manquée coûte des points ; un rattrapage les rend.",
         "- En parallèle, l'appli suit la préparation de votre dossier de candidature.",
         "> Comptez 4 minutes pour ce tutoriel. Il reste accessible dans Profil > Tutoriel."] },
  { t:"Installer l'appli sur votre téléphone", lbl:"Installation", install:true,
    txt:["Installée, Cap ENA s'ouvre en plein écran depuis son icône et fonctionne hors connexion avec les contenus déjà téléchargés."] },
  { t:"Votre profil et l'empreinte digitale", lbl:"Profil et sécurité",
    txt:["Onglet Profil : renseignez votre identité, votre date de naissance, votre diplôme et votre situation (fonctionnaire ou non) : l'appli s'en sert pour vérifier les conditions d'accès aux concours. Ces informations restent dans le téléphone.",
         "- Ajoutez votre photo (galerie ou appareil photo) : elle s'affiche sur l'accueil et sur l'écran de verrouillage.",
         "- « Activer l'empreinte digitale » : l'appli s'ouvrira ensuite avec votre doigt.",
         "- Le bouton rond en haut à droite vous déconnecte ; « ← Retour » (ou le bouton retour du téléphone) ramène à la page précédente.",
         "- Votre code d'accès reste toujours valable si le capteur ne répond pas.",
         "- L'empreinte n'est disponible que dans l'appli installée sur un téléphone équipé d'un verrouillage d'écran."] },
  { t:"L'écran « Aujourd'hui »", lbl:"L'emploi du temps du jour",
    txt:["Il affiche les séances du jour, dans l'ordre de l'emploi du temps, avec leur état : à venir, en cours, à faire avant minuit, fait.",
         "- Touchez « Commencer » : l'appli ouvre le bon niveau de la bonne matière.",
         "- Une séance est validée quand l'évaluation (ou la copie) de sa matière est terminée le jour même, même à une autre heure.",
         "- En haut : l'indice de préparation sur 100 (programme, maîtrise, assiduité, dossier) et votre grade.",
         "~ « Ma semaine » montre toute la semaine : séances faites, manquées, rattrapées."] },
  { t:"Le parcours à niveaux", lbl:"Progression", demo:"steps",
    txt:["Onglet Parcours : les matières dans l'ordre de l'emploi du temps. Chaque niveau se déroule en quatre étapes.",
         "- Technique, puis Cours, puis À retenir : un temps de lecture minimum est imposé avant de passer à l'étape suivante.",
         "- Évaluation : il faut 14/20 au QCM pour valider le niveau.",
         "- Dans les matières d'écrit (dissertation, résumé, droit, rédaction administrative…), il faut aussi une copie notée au moins 10/20 avec la grille du jury.",
         "- En cas d'échec, relisez « À retenir » puis repassez : les questions changent.",
         "~ Symboles : ✓ validé, ▶ en cours, 🔒 verrouillé, … leçon en préparation (publiée par la production de nuit)."] },
  { t:"Retenir dans la durée", lbl:"Mémorisation",
    txt:["Valider un niveau ne suffit pas : il faut s'en souvenir le jour du concours. L'appli vous réinterroge donc sur chaque niveau validé, à intervalles croissants : 1, 3, 7, 16, 35 puis 90 jours.",
         "- Le rappel se fait au début de la séance de la matière : 3 questions par niveau dû, mélangées, en conditions d'examen.",
         "- 2 bonnes réponses sur 3 : l'intervalle s'allonge. Sinon, le niveau revient le lendemain.",
         "- Deux rappels ratés de suite : le niveau est « à réapprendre ». Il ne compte plus dans l'indice tant que vous n'avez pas relu la leçon et repassé l'évaluation à 14/20.",
         "- Le dernier niveau de chaque matière est un bilan cumulatif : 20 questions tirées de tous les niveaux, avec la fiche de synthèse de toute la matière.",
         "- Entraînement > Mes fiches : récitez de mémoire ce qu'il faut retenir, puis vérifiez. Se tester fixe mieux que relire.",
         "~ Un niveau est « ancré » quand vous l'avez retenu après au moins 16 jours."] },
  { t:"Faire corriger ses copies, poser ses questions", lbl:"Correction et échanges",
    txt:["L'auto-évaluation ne voit pas tout. Après chaque copie, si vous le souhaitez (c'est facultatif), « Envoyer à un correcteur » partage un lien (WhatsApp, e-mail) qui contient la copie, le sujet et la grille du jury.",
         "- Le correcteur note chaque critère, écrit ses remarques (paragraphe par paragraphe s'il le souhaite) et vous renvoie la correction d'un geste : elle s'ajoute à la copie.",
         "- Vous pouvez composer sur papier, comme au concours, et photographier vos pages à la fin si vous voulez les faire corriger.",
         "- Dès deux copies corrigées par un formateur, un ancien admis ou un professionnel, l'appli mesure si vous vous surnotez et corrige vos auto-évaluations.",
         "- Si un tel correcteur juge insuffisante une copie qui avait validé un niveau, l'écrit de ce niveau est à refaire.",
         "- « Avis de Claude » prépare une demande de correction stricte à coller dans Claude : utile tout de suite, mais indicatif.",
         "- « Poser une question » (leçons, corrections de QCM, copies) écrit à vos formateurs ou à Claude ; notez la réponse, elle s'affiche dans la leçon."] },
  { t:"Plusieurs concours, une seule préparation", lbl:"Mes concours",
    txt:["Parcours > « Choisir mes concours » : cochez les concours que vous préparez et choisissez votre concours prioritaire. Le filtre « Accessibles pour moi » ne montre que les concours ouverts à votre profil ; la recherche couvre les 460 concours du catalogue officiel de la Fonction publique.",
         "- Chaque concours affiche ses conditions, ses épreuves avec durées et coefficients officiels, et votre progression par épreuve.",
         "- Les matières communes (sujet d'ordre général, culture générale, droit administratif…) ne se travaillent qu'une fois et servent à tous vos concours.",
         "- Une nouvelle matière doit recevoir un créneau dans l'emploi du temps, sinon elle n'avance pas : l'appli vous le signale.",
         "- Les concours bloqués par le diplôme (Master) restent visibles, pour vous préparer à l'avance.",
         "> Lecture à voix haute : dans chaque leçon, « 🔊 Écouter » fait lire la technique, le cours ou l'essentiel par la voix du téléphone, à la vitesse choisie."] },
  { t:"Les conditions d'examen", lbl:"Pas de passe-droit", demo:"qcm",
    txt:["Avant chaque évaluation, vous vous engagez à composer seul. Ensuite :",
         "- Le chrono tourne sans pause ; à la fin, la copie est ramassée.",
         "- Aucune correction pendant l'épreuve : elle s'affiche à la remise de la copie.",
         "- Barème officiel : +1 / 0 / −1, et +2 / 0 / −2 en logique. « Je ne réponds pas » vaut 0.",
         "! Quitter l'appli pendant une épreuve (autre appli, écran d'accueil, bouton marche, rechargement) annule l'épreuve. Au retour, vous en déclarez la cause.",
         "- Sortie volontaire : vos deux derniers niveaux validés sont reverrouillés, −150 XP, appli bloquée 3 minutes.",
         "- Appel entrant : déclarez-le ; pas de sanction, l'épreuve est simplement à refaire (3 interruptions justifiées par 30 jours).",
         "- Urgence : le bouton « Urgence » en bas de chaque épreuve suspend l'épreuve sans sanction et affiche les numéros des secours (police 170, 110, 111 ; pompiers 180 ; assistance médicale 185).",
         "> Avant chaque épreuve : mode « Ne pas déranger », batterie chargée, appels coupés. L'écran reste allumé pendant l'épreuve."] },
  { t:"Séances manquées et rattrapages", lbl:"Assiduité",
    txt:["À minuit, chaque séance non faite retire 2 XP par minute prévue : 60 XP pour un créneau de 30 minutes, 240 XP pour 2 heures.",
         "- Votre assiduité baisse, votre indice aussi, et votre grade peut redescendre.",
         "- Chaque séance manquée se rattrape dans les 14 jours : relecture complète du cours de la matière depuis le début (avec les temps de lecture), puis épreuve en conditions d'examen.",
         "- Réussie (12/20 au QCM, 10/20 à l'écrit ou à l'oral), elle rend les points perdus.",
         "~ Le vendredi soir est réservé aux rattrapages et à la révision des erreurs."] },
  { t:"Votre dossier de candidature", lbl:"Candidature",
    txt:["Onglet Candidature : toutes les pièces et étapes relevées sur les communiqués de la session 2026, dans l'ordre où les préparer.",
         "- Touchez l'état d'une pièce pour la passer de « À faire » à « En cours » puis « Prêt ».",
         "- Notez la date de délivrance : l'appli signale une pièce trop ancienne (casier, extrait de naissance, certificat de nationalité).",
         "- Les conditions d'accès sont calculées à partir de votre date de naissance.",
         "! Le communiqué officiel de la session suivante prime sur cette liste : vérifiez-le dès sa parution."] },
  { t:"L'entraînement", lbl:"En plus du parcours",
    txt:["Onglet Entraînement :",
         "- Présélection blanche : 45 questions en 45 minutes, en conditions (le samedi après-midi dans l'emploi du temps).",
         "- Révision des erreurs : vos questions ratées, en conditions.",
         "- Séries libres : correction immédiate, seulement sur les niveaux validés, sans enjeu.",
         "- Écrits en conditions et simulation d'oral, qui s'ouvrent avec les niveaux de méthode.",
         "- Mes annales : ajoutez les questions des cours préparatoires officiels."] },
  { t:"Rappels et horaires", lbl:"Ne rien rater",
    txt:["Profil > « Modifier mes horaires » : changez jours, heures et matières quand vos horaires de travail évoluent.",
         "- Les rappels passent par l'agenda du téléphone, avec sonnerie, même appli fermée.",
         "- Touchez chaque créneau pour l'ajouter à Google Agenda, puis réglez le son des notifications de l'agenda.",
         "- Après un changement d'horaires, supprimez les anciens événements et ajoutez les nouveaux."] },
  { t:"Les contenus de chaque nuit", lbl:"Prêt à commencer", final:true,
    txt:["Chaque nuit, la production de contenus publie de nouvelles leçons et questions qui remplissent les niveaux du parcours, dans l'ordre du programme.",
         "- Chaque fait cite sa source ; les règles de langue et les calculs sont contrôlés avant publication.",
         "- Une erreur ? « Signaler une erreur » dans la correction : elle est vérifiée la nuit suivante.",
         "> Pour commencer : Aujourd'hui > la première séance du jour, ou Parcours > Français > niveau 1."] }
];
function tutoDemo(kind){
  if (kind==="steps") return h("ol",{class:"steps"}, ["Technique","Cours","À retenir","Évaluation"].map((s,i)=>h("li",{class:i===1?"cur":i<1?"done":""},s)));
  if (kind==="qcm") return h("div",{class:"opts demo"}, h("p",{class:"lbl"},"Exemple pendant l'épreuve : la réponse choisie est surlignée, sans correction"),
    h("div",{class:"opt"}, h("span",{class:"k"},"a)"), h("span",null,"des chou-fleurs")), h("div",{class:"opt sel"}, h("span",{class:"k"},"b)"), h("span",null,"des choux-fleurs")), h("div",{class:"opt"}, h("span",{class:"k"},"c)"), h("span",null,"des choux-fleur")));
  return null;
}
function vTuto(){
  const T = TUTO[tutoI], last = tutoI===TUTO.length-1;
  const done = ()=>{ state.tuto3 = today(); save(); if (!(state.concours||[]).length){ toast("Choisissez maintenant les concours que vous préparez."); go("concours"); } else go("home"); };
  const move = (d)=>{ tutoI += d; render(); window.scrollTo({top:0}); };
  return h("div",{class:"stack tuto"},
    h("div",{class:"row spread"}, h("p",{class:"lbl"},"Tutoriel " + (tutoI+1) + "/" + TUTO.length + " · " + T.lbl), h("button",{class:"btn ghost small",type:"button",onclick:done}, last ? "Fermer" : "Passer")),
    h("div",{class:"tdots","aria-label":"Étapes du tutoriel"}, TUTO.map((x,i)=>h("button",{type:"button",class:i===tutoI?"cur":i<tutoI?"done":"","aria-label":"Étape "+(i+1)+" : "+x.t,onclick:()=>{tutoI=i; render();}}))),
    h("h1",{class:"h-l"}, T.t),
    card("stack read", blocks(T.txt), T.demo ? tutoDemo(T.demo) : null,
      T.install ? (isStandalone() ? h("p",{class:"box"},"C'est fait : vous utilisez l'appli installée.") : h("div",{class:"stack"}, installButton(), installSteps())) : null),
    h("div",{class:"row spread"},
      tutoI>0 ? h("button",{class:"btn ghost",type:"button",onclick:()=>move(-1)},"Précédent") : h("span"),
      last ? h("button",{class:"btn primary",type:"button",onclick:done},"Commencer ma préparation") : h("button",{class:"btn primary",type:"button",onclick:()=>move(1)},"Suivant")));
}

// ---------- Démarrage ----------
let started = false;
function startApp(){
  const r = processMissed();
  setTimeout(()=>processInbox(), 300);
  if (state.pendingSanction || state.blockUntil > Date.now()) view = "sanction";
  else if (state.interrupt) view = "interruption";
  else if (!state.tuto3) { view = "tuto"; tutoI = 0; }
  else if (view === "tuto") view = "home";
  render();
  if (r.n && view !== "sanction" && view !== "interruption") toast(r.n + " séance(s) manquée(s) : −" + r.lost + " XP. Rattrapez-les dans les 14 jours.");
  if (!started){
    started = true; loadContent(); setTimeout(()=>annCheckNotice(), 1500);
    // à minuit, l'appli ouverte compte aussi les séances manquées
    setInterval(()=>{ if (!state.exam && state.lastProc !== addDays(today(), -1)){ const x = processMissed(); if (x.n) { toast(x.n + " séance(s) manquée(s) : −" + x.lost + " XP."); if (!inExamView()) render(); } } }, 60000);
  }
}
indexLevels();
captureInbox();
window.addEventListener("hashchange", ()=>{ if (!/^#corr=/.test(location.hash)) return; captureInbox(); if (!document.body.classList.contains("locked") && started) processInbox(); });
// une épreuve restée ouverte (appli fermée de force, page rechargée) est une sortie pendant l'épreuve
if (state.exam) interruptExam();
// Mises à jour : vérification à chaque ouverture ; la nouvelle version s'installe et l'appli se recharge (jamais pendant une épreuve)
if ("serviceWorker" in navigator){
  const hadController = !!navigator.serviceWorker.controller;
  let reloading = false;
  navigator.serviceWorker.addEventListener("controllerchange", ()=>{
    if (reloading || !hadController) return;
    if (state.exam || state.interrupt) return;
    reloading = true; location.reload();
  });
  window.addEventListener("load", ()=>navigator.serviceWorker.register("sw.js").then(reg=>{
    reg.update().catch(()=>{});
    document.addEventListener("visibilitychange", ()=>{ if (!document.hidden && !state.exam) reg.update().catch(()=>{}); });
  }).catch(()=>{}));
}
if (!state.onboarded) showAccueil();
else if (rememberOn() && !state.pendingSanction && !state.interrupt) startApp(); else showLock();
})();
