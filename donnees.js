/* Carte Finance : la source de vérité unique.
   La carte, la recherche, le glossaire, les favoris et les 36 pages lisent tous ce fichier.
   Tout ce qui suit le signe = est du JSON valide. C'est un fichier .js, et non .json,
   pour que le site s'ouvre aussi sans serveur, par un double-clic sur index.html. */
window.CARTE = {
  "lignes": [
    {
      "id": "personnelles",
      "numero": 1,
      "nom": "Finances personnelles",
      "question": "Comment gérer mon argent au quotidien et pour plus tard ?",
      "resume": "Les finances personnelles couvrent toutes les décisions d’un ménage : gagner, dépenser, emprunter, se protéger, épargner et transmettre. Tout part de l’écart entre ce qui entre et ce qui sort chaque mois.",
      "couleur": "#239B78",
      "encre": "#1A755B",
      "trace": [[420, 230], [420, 850], [360, 910], [240, 910]],
      "pastille": [420, 172],
      "sources": "Sources : ARC, Retraite Québec, CFFP (Université de Sherbrooke), EDSC. Exemples de calcul simplifiés. Décembre 2026."
    },
    {
      "id": "systeme",
      "numero": 2,
      "nom": "Système financier",
      "question": "Qui fait circuler l’argent et qui surveille ?",
      "resume": "Le système financier relie ceux qui ont de l’argent disponible à ceux qui en ont besoin. Il fixe aussi des prix, déplace les paiements et répartit les risques. Des règles existent parce que la confiance peut disparaître très vite.",
      "couleur": "#4386D5",
      "encre": "#3469A8",
      "trace": [[215, 600], [300, 600], [380, 520], [1440, 520], [1510, 450], [1510, 385]],
      "pastille": [215, 674],
      "sources": "Sources : Banque du Canada, AMF, BSIF, SADC. Taux en vigueur en décembre 2026. Décembre 2026."
    },
    {
      "id": "placements",
      "numero": 3,
      "nom": "Placements et trading",
      "question": "Comment faire fructifier un capital en maîtrisant le risque ?",
      "resume": "Investir, c’est accepter une incertitude aujourd’hui en échange d’un rendement espéré demain. L’investisseur vise des années et la croissance de l’économie. Le trader vise des écarts de prix à court terme.",
      "couleur": "#9569CC",
      "encre": "#7B57A9",
      "trace": [[485, 340], [795, 340], [915, 220], [1135, 220]],
      "pastille": [485, 276],
      "sources": "Exemples fictifs à but éducatif. Les rendements passés ne garantissent pas les rendements futurs. Décembre 2026."
    },
    {
      "id": "entreprise",
      "numero": 4,
      "nom": "Finance d’entreprise",
      "question": "Comment une entreprise finance-t-elle ses projets et crée-t-elle de la valeur ?",
      "resume": "La finance d’entreprise répond à trois questions : dans quoi investir, avec quel argent, et que faire des profits. Une entreprise crée de la valeur quand ses projets rapportent plus que le coût de l’argent utilisé.",
      "couleur": "#D49340",
      "encre": "#895F29",
      "trace": [[150, 770], [150, 230], [290, 90], [1135, 90]],
      "pastille": [150, 840],
      "sources": "Source du taux d’impôt : KPMG, budget du Québec 2026. Les autres chiffres sont des exemples fictifs. Décembre 2026."
    },
    {
      "id": "publiques",
      "numero": 5,
      "nom": "Finances publiques",
      "question": "D’où vient l’argent des gouvernements et où va-t-il ?",
      "resume": "Les finances publiques décrivent comment l’État perçoit de l’argent, le dépense, le redistribue et emprunte. À Montréal, vous contribuez à trois paliers en même temps : fédéral, provincial et municipal.",
      "couleur": "#D76770",
      "encre": "#A34E55",
      "trace": [[485, 890], [1270, 890], [1340, 820], [1340, 590]],
      "pastille": [485, 964],
      "sources": "Sources : ministère des Finances du Québec, rapport du 1er trimestre 2026-2027 (prévisions non auditées) ; Ville de Montréal ; La Presse et Le Devoir pour la part des taxes, novembre 2026. Décembre 2026."
    },
    {
      "id": "specialises",
      "numero": 6,
      "nom": "Domaines spécialisés",
      "question": "Quelles expertises repoussent les limites de la finance ?",
      "resume": "Ces domaines approfondissent un angle précis : les pays, les mathématiques, la psychologie, la technologie, la durabilité ou la théorie. Ils expliquent souvent pourquoi les cinq premières lignes fonctionnent comme elles le font.",
      "couleur": "#329CA6",
      "encre": "#247179",
      "trace": [[1200, 90], [1200, 690], [1130, 760], [980, 760]],
      "pastille": [1200, 32],
      "sources": "Exemples de calcul fictifs. Source ISSB : IFRS Foundation et ministère des Finances du Canada. Décembre 2026."
    }
  ],
  "stations": [
    {
      "id": "budget",
      "ligne": "personnelles",
      "numero": "1.1",
      "titre": "Budget",
      "question": "Où va votre argent chaque mois ?",
      "definition": "Le plan qui donne une destination à chaque dollar avant qu’il soit dépensé.",
      "notions": [
        {"terme": "Revenu net", "definition": "Ce qui arrive dans le compte après impôts et cotisations."},
        {"terme": "Dépenses fixes", "definition": "Loyer, assurances, forfaits : presque identiques chaque mois."},
        {"terme": "Dépenses variables", "definition": "Épicerie, sorties, vêtements : c’est là que vous avez le plus de contrôle."},
        {"terme": "Valeur nette", "definition": "Tout ce que vous possédez, moins tout ce que vous devez."}
      ],
      "exemple": "Vous possédez 25 000 $ et devez 10 000 $ : votre valeur nette est de 15 000 $.",
      "motsCles": "Paie, loyer, dépenses, valeur nette",
      "carte": {"x": 420, "y": 230, "etiquette": "d"},
      "schemas": [
        {
          "type": "etapes",
          "titre": "Le parcours d’une paie",
          "sous": "Un ordre courant pour répartir son argent. À adapter à votre situation.",
          "etapes": [
            ["Paie brute", "Le montant avant toute retenue"],
            ["Retenues", "Impôts, RRQ, assurance-emploi, RQAP"],
            ["Paie nette", "Ce que vous pouvez vraiment utiliser"],
            ["Besoins", "Logement, nourriture, transport"],
            ["Dettes", "Paiements minimums, puis taux élevés"],
            ["Sécurité", "Fonds d’urgence, assurances"],
            ["Avenir et plaisir", "CELI, REER, projets, sorties"]
          ]
        }
      ]
    },
    {
      "id": "epargne",
      "ligne": "personnelles",
      "numero": "1.2",
      "titre": "Épargne",
      "question": "Combien mettre de côté, et pour quand ?",
      "definition": "L’argent mis de côté, classé selon le moment où vous en aurez besoin.",
      "notions": [
        {"terme": "Fonds d’urgence", "definition": "Un repère courant : 3 à 6 mois de dépenses, dans un compte facile d’accès."},
        {"terme": "Court terme", "definition": "Moins de 3 ans : la sécurité passe avant le rendement."},
        {"terme": "Long terme", "definition": "Plus de 10 ans : le temps permet d’absorber les baisses des marchés."},
        {"terme": "Intérêt composé", "definition": "Vos intérêts rapportent à leur tour des intérêts."}
      ],
      "exemple": "Avec 2 500 $ de dépenses par mois, un fonds de 3 mois représente 7 500 $.",
      "motsCles": "Fonds d’urgence, CELI, REER, CELIAPP, REEE",
      "carte": {"x": 420, "y": 340, "etiquette": "g"},
      "schemas": [
        {
          "type": "barres",
          "titre": "La force du temps",
          "sous": "200 $ par mois à un rendement supposé de 5 % par an, avant inflation et frais.",
          "lignes": [
            {"nom": "10 ans", "valeur": 31056, "part": 24000, "affiche": "31 056 $"},
            {"nom": "20 ans", "valeur": 82207, "part": 48000, "affiche": "82 207 $"},
            {"nom": "30 ans", "valeur": 166452, "part": 72000, "affiche": "166 452 $"},
            {"nom": "40 ans", "valeur": 305204, "part": 96000, "affiche": "305 204 $"}
          ],
          "legende": ["Argent versé", "Intérêts composés"]
        }
      ],
      "piege": {"titre": "Dépasser le plafond du CELI", "texte": "L’excédent coûte 1 % par mois en pénalité."},
      "tableau": {
        "titre": "Quatre comptes à avantage fiscal",
        "colonnes": ["Compte", "Sert surtout à", "Cotisation déductible", "Retrait imposable", "Plafond"],
        "lignes": [
          ["CELI", "Tout projet", "Non", "Non", "7 500 $ en 2027"],
          ["REER", "Retraite", "Oui", "Oui", "18 % du revenu gagné, maximum 35 390 $ en 2027"],
          ["CELIAPP", "Première propriété", "Oui", "Non, pour un achat admissible", "8 000 $ par an, 40 000 $ à vie"],
          ["REEE", "Études d’un enfant", "Non", "Subventions et revenus : oui, pour l’étudiant", "50 000 $ à vie par enfant"]
        ],
        "note": "REEE : Ottawa ajoute 20 % et Québec 10 % sur les premiers 2 500 $ cotisés par an, soit jusqu’à 750 $."
      }
    },
    {
      "id": "credit",
      "ligne": "personnelles",
      "numero": "1.3",
      "titre": "Crédit",
      "question": "Que coûte vraiment l’argent emprunté ?",
      "definition": "Utiliser aujourd’hui l’argent de demain, contre des intérêts.",
      "notions": [
        {"terme": "Taux d’intérêt", "definition": "Le prix annuel de l’argent emprunté."},
        {"terme": "Amortissement", "definition": "La durée totale pour rembourser. Plus elle est longue, plus l’intérêt total monte."},
        {"terme": "Cote de crédit", "definition": "Une note de 300 à 900 qui résume votre historique de remboursement."},
        {"terme": "Taux fixe ou variable", "definition": "Le fixe est stable pour le terme. Le variable suit le taux préférentiel."}
      ],
      "exemple": "Hypothèque de 400 000 $ sur 25 ans : environ 2 104 $ par mois à 4 %, et 2 326 $ à 5 %.",
      "motsCles": "Hypothèque, carte, marge, prêt étudiant, cote de crédit",
      "carte": {"x": 420, "y": 455, "etiquette": "g"},
      "piege": {"titre": "Payer le minimum sur la carte", "texte": "À près de 20 % d’intérêt, la dette grossit plus vite que la plupart des placements."}
    },
    {
      "id": "protection",
      "ligne": "personnelles",
      "numero": "1.4",
      "titre": "Protection",
      "question": "Pourquoi payer pour un malheur qui n’arrivera peut-être pas ?",
      "definition": "Payer une petite somme connue pour éviter une grosse perte imprévue.",
      "notions": [
        {"terme": "Prime", "definition": "Le montant payé pour être assuré."},
        {"terme": "Franchise", "definition": "La part du sinistre que vous assumez vous-même."},
        {"terme": "Assurance invalidité", "definition": "Remplace une partie du revenu si vous ne pouvez plus travailler."},
        {"terme": "Assurance vie", "definition": "Verse un capital aux proches qui dépendent de votre revenu."}
      ],
      "exemple": "Au Québec, la SAAQ couvre les blessures de la route. Les dommages au véhicule relèvent de votre assureur privé.",
      "motsCles": "Assurance vie, invalidité, habitation, auto",
      "carte": {"x": 420, "y": 680, "etiquette": "d"}
    },
    {
      "id": "impots",
      "ligne": "personnelles",
      "numero": "1.5",
      "titre": "Impôts",
      "question": "Quelle part du prochain dollar gagné va à l’impôt ?",
      "definition": "Comprendre ce qui est imposé, et à quel moment.",
      "notions": [
        {"terme": "Taux marginal", "definition": "Le taux payé sur le prochain dollar gagné, pas sur tout le revenu."},
        {"terme": "Déduction", "definition": "Réduit le revenu imposable. Exemple : une cotisation REER."},
        {"terme": "Crédit d’impôt", "definition": "Réduit directement l’impôt à payer."},
        {"terme": "Gain en capital", "definition": "Profit à la vente d’un placement. En règle générale, la moitié est imposable."}
      ],
      "exemple": "Avec un taux marginal de 36 %, une cotisation REER de 1 000 $ réduit l’impôt d’environ 360 $.",
      "motsCles": "Déductions, crédits, gains en capital",
      "carte": {"x": 420, "y": 820, "etiquette": "g"},
      "piege": {
        "titre": "Confondre remboursement et cadeau",
        "texte": "Un remboursement d’impôt, c’est souvent votre propre argent payé en trop pendant l’année."
      },
      "montreal": "Vous produisez deux déclarations de revenus : une à Revenu Québec, une à l’ARC."
    },
    {
      "id": "retraite",
      "ligne": "personnelles",
      "numero": "1.6",
      "titre": "Retraite et succession",
      "question": "Qu’est-ce qui remplace le salaire quand il s’arrête ?",
      "definition": "Remplacer le salaire, puis transmettre ce qui reste.",
      "notions": [
        {"terme": "RRQ", "definition": "Rente liée au travail : dès 60 ans, 100 % à 65 ans, jusqu’à 158,8 % à 72 ans."},
        {"terme": "PSV", "definition": "Pension fédérale dès 65 ans, majorée de 36 % si elle est reportée à 70 ans."},
        {"terme": "Régime d’employeur", "definition": "À prestations déterminées (rente prévue) ou à cotisations déterminées (selon les marchés)."},
        {"terme": "Testament", "definition": "Notarié, olographe ou devant témoins. Sans lui, la loi décide du partage."}
      ],
      "exemple": "Une rente RRQ de 1 000 $ par mois à 65 ans devient 640 $ à 60 ans, ou 1 588 $ à 72 ans.",
      "motsCles": "RRQ, PSV, régime d’employeur, testament",
      "carte": {"x": 240, "y": 910, "etiquette": "b"}
    },
    {
      "id": "marches",
      "ligne": "systeme",
      "numero": "2.1",
      "titre": "Marchés",
      "question": "À qui va l’argent quand vous achetez une action ?",
      "definition": "Les lieux, surtout électroniques, où les prix se forment.",
      "notions": [
        {"terme": "Marché primaire", "definition": "Les titres sont vendus pour la première fois. L’émetteur reçoit l’argent."},
        {"terme": "Marché secondaire", "definition": "Les investisseurs s’échangent des titres déjà émis."},
        {"terme": "Marché monétaire", "definition": "Prêts de moins d’un an entre grands acteurs."},
        {"terme": "Marché des changes", "definition": "On y échange les devises."}
      ],
      "exemple": "Quand vous achetez une action en Bourse, l’argent va au vendeur, pas à l’entreprise.",
      "motsCles": "Monétaire, actions, obligations, devises, dérivés",
      "carte": {"x": 215, "y": 600, "etiquette": "b"}
    },
    {
      "id": "institutions",
      "ligne": "systeme",
      "numero": "2.2",
      "titre": "Institutions",
      "question": "Que fait la banque avec votre dépôt ?",
      "definition": "Les organisations qui collectent, prêtent, assurent et investissent.",
      "notions": [
        {"terme": "Banque", "definition": "Reçoit des dépôts et accorde des prêts, comme la Banque Nationale ou BMO."},
        {"terme": "Coopérative", "definition": "Appartient à ses membres, comme Desjardins."},
        {"terme": "Assureur", "definition": "Regroupe les primes pour payer les sinistres."},
        {"terme": "Caisse de retraite", "definition": "Investit pour payer des rentes. La Caisse (CDPQ) gère notamment les fonds du RRQ."}
      ],
      "exemple": "La marge d’intérêt d’une banque : elle prête à 6 %, paie 2 % sur les dépôts et garde 4 % avant ses frais.",
      "motsCles": "Banques, coopératives, assureurs, caisses de retraite",
      "carte": {"x": 485, "y": 520, "etiquette": "bd"},
      "schemas": [
        {
          "type": "chemins",
          "titre": "Comment l’argent circule",
          "sous": "Deux chemins mènent de l’épargne aux projets.",
          "depart": ["Ceux qui ont de l’argent", "Ménages, caisses de retraite, entreprises en surplus"],
          "voies": [
            ["Par une institution", "La banque reçoit le dépôt, puis prête. Elle assume le risque."],
            ["Par un marché", "L’investisseur achète directement l’action ou l’obligation."]
          ],
          "arrivee": ["Ceux qui en ont besoin", "Acheteurs de maison, entreprises, gouvernements"]
        }
      ],
      "piege": {"titre": "Penser que l’argent dort à la banque", "texte": "Une grande partie des dépôts est prêtée ou investie."}
    },
    {
      "id": "instruments",
      "ligne": "systeme",
      "numero": "2.3",
      "titre": "Instruments",
      "question": "Sous quelles formes l’argent et le risque voyagent-ils ?",
      "definition": "Les contrats qui transportent l’argent et le risque.",
      "notions": [
        {"terme": "Dépôt", "definition": "Votre argent, prêté à l’institution et remboursable."},
        {"terme": "Titre", "definition": "Une action ou une obligation négociable."},
        {"terme": "Option", "definition": "Le droit, sans obligation, d’acheter ou de vendre à un prix fixé."},
        {"terme": "Contrat à terme", "definition": "L’obligation d’acheter ou de vendre à une date et à un prix fixés."}
      ],
      "exemple": "Les produits dérivés tirent leur valeur d’un autre actif : une action, un taux, un baril de pétrole.",
      "motsCles": "Dépôts, prêts, titres, options, contrats à terme",
      "carte": {"x": 810, "y": 520, "etiquette": "h"},
      "montreal": "La Bourse de Montréal se spécialise dans les dérivés. Les actions canadiennes se négocient surtout à Toronto."
    },
    {
      "id": "services",
      "ligne": "systeme",
      "numero": "2.4",
      "titre": "Services",
      "question": "Que se passe-t-il entre l’achat d’un titre et sa livraison ?",
      "definition": "La tuyauterie qui fait fonctionner le reste.",
      "notions": [
        {"terme": "Paiements", "definition": "Virements, cartes et chèques passent d’une institution à l’autre."},
        {"terme": "Courtage", "definition": "Transmet vos ordres au marché."},
        {"terme": "Compensation", "definition": "Une chambre se place entre acheteur et vendeur pour garantir l’échange."},
        {"terme": "Garde de titres", "definition": "Conserve et enregistre qui possède quoi."}
      ],
      "exemple": "Une vente d’actions au Canada se règle un jour ouvrable après la transaction (T+1).",
      "motsCles": "Paiements, courtage, garde de titres, compensation",
      "carte": {"x": 1135, "y": 520, "etiquette": "b"}
    },
    {
      "id": "politique-monetaire",
      "ligne": "systeme",
      "numero": "2.5",
      "titre": "Politique monétaire",
      "question": "Comment une seule décision change-t-elle le prix de tous les prêts ?",
      "definition": "L’action de la banque centrale sur le coût de l’argent.",
      "notions": [
        {"terme": "Taux directeur", "definition": "Le taux cible pour les prêts d’un jour entre institutions."},
        {"terme": "Cible d’inflation", "definition": "2 %, au milieu d’une fourchette de 1 à 3 %."},
        {"terme": "Taux préférentiel", "definition": "Le taux de base des banques, qui suit le taux directeur."},
        {"terme": "Assouplissement quantitatif", "definition": "Acheter des obligations pour faire baisser les taux à long terme."}
      ],
      "exemple": "La Banque du Canada a porté son taux directeur à 2,75 % le 9 décembre 2026.",
      "motsCles": "Banque du Canada : taux directeur, inflation",
      "carte": {"x": 1340, "y": 520, "etiquette": "h"},
      "schemas": [
        {
          "type": "etapes",
          "titre": "Quand le taux directeur monte",
          "sous": "Une réaction en chaîne, avec des délais.",
          "etapes": [
            ["Le taux directeur monte", "La Banque du Canada agit"],
            ["Emprunter coûte plus", "Prêts et hypothèques"],
            ["On dépense moins", "Ménages et entreprises"],
            ["L’inflation ralentit", "Souvent après plus d’un an"]
          ]
        },
        {
          "type": "barres",
          "titre": "Et le prix des obligations baisse",
          "sous": "Obligation de 1 000 $ qui paie 4 % pendant 10 ans, selon le taux du marché.",
          "lignes": [
            {"nom": "Taux à 3 %", "valeur": 1085, "affiche": "1 085 $"},
            {"nom": "Taux à 4 %", "valeur": 1000, "affiche": "1 000 $"},
            {"nom": "Taux à 5 %", "valeur": 923, "affiche": "923 $"}
          ]
        }
      ],
      "piege": {"titre": "Confondre la Banque du Canada et le gouvernement", "texte": "Elle fixe le taux directeur de façon indépendante au quotidien."}
    },
    {
      "id": "surveillance",
      "ligne": "systeme",
      "numero": "2.6",
      "titre": "Surveillance",
      "question": "Qui empêche une faillite de se propager ?",
      "definition": "Prévenir les faillites, les abus et la panique.",
      "notions": [
        {"terme": "Capital réglementaire", "definition": "Le coussin exigé pour absorber les pertes."},
        {"terme": "Ruée bancaire", "definition": "Tous retirent en même temps, alors que l’argent est prêté."},
        {"terme": "Risque systémique", "definition": "La chute d’un acteur en entraîne d’autres."},
        {"terme": "Assurance-dépôts", "definition": "Protège les dépôts admissibles et réduit le risque de panique."}
      ],
      "exemple": "Un compte conjoint et un CELI forment deux catégories, chacune protégée jusqu’à 100 000 $.",
      "motsCles": "AMF (secteur financier québécois), BSIF (banques), OCRI (courtiers)",
      "carte": {"x": 1510, "y": 385, "etiquette": "h"},
      "piege": {"titre": "Croire que tout est garanti", "texte": "L’assurance-dépôts ne protège pas contre une baisse de vos placements."},
      "tableau": {
        "titre": "Qui surveille quoi au Québec ?",
        "colonnes": ["Organisme", "Palier", "Son rôle"],
        "lignes": [
          ["Banque du Canada", "Fédéral", "Taux directeur, inflation, stabilité du système"],
          ["BSIF", "Fédéral", "Solidité des banques et des assureurs fédéraux"],
          ["SADC", "Fédéral", "Protection des dépôts des institutions membres"],
          ["AMF", "Québec", "Encadrement du secteur financier québécois et protection des dépôts chez Desjardins"],
          ["OCRI", "Pancanadien", "Autoréglementation des courtiers et surveillance des marchés"]
        ],
        "note": "Les actions, les FNB (fonds négociés en Bourse) et les cryptoactifs ne sont pas couverts par l’assurance-dépôts."
      },
      "montreal": "Vos dépôts admissibles sont protégés jusqu’à 100 000 $ par catégorie et par institution : SADC pour les banques, AMF pour Desjardins."
    },
    {
      "id": "actifs",
      "ligne": "placements",
      "numero": "3.1",
      "titre": "Catégories d’actifs",
      "question": "Que peut-on acheter avec son épargne ?",
      "definition": "Les grandes familles de placements, avec des risques différents.",
      "notions": [
        {"terme": "Action", "definition": "Une part de propriété dans une entreprise."},
        {"terme": "Obligation", "definition": "Un prêt à un gouvernement ou à une entreprise, contre des intérêts."},
        {"terme": "FNB", "definition": "Un panier de titres qui se négocie en Bourse comme une action."},
        {"terme": "Actifs non traditionnels", "definition": "Immobilier, matières premières, capital privé, cryptoactifs."}
      ],
      "exemple": "Un seul FNB d’actions mondiales peut contenir des milliers d’entreprises.",
      "motsCles": "Actions, obligations, FNB, immobilier, matières premières, cryptoactifs",
      "carte": {"x": 485, "y": 340, "etiquette": "bd"},
      "schemas": [
        {
          "type": "barres",
          "titre": "L’escalier du risque",
          "sous": "Plus on descend dans la liste, plus le rendement espéré et les pertes possibles augmentent. Longueurs illustratives.",
          "lignes": [
            {"nom": "Compte d’épargne", "valeur": 1, "affiche": "Capital stable"},
            {"nom": "Obligations d’État", "valeur": 2, "affiche": "Sensibles aux taux"},
            {"nom": "Obligations de sociétés", "valeur": 3, "affiche": "Risque de défaut"},
            {"nom": "FNB d’actions", "valeur": 4, "affiche": "Risque de marché"},
            {"nom": "Actions individuelles", "valeur": 5, "affiche": "Risque d’entreprise"},
            {"nom": "Options, cryptoactifs", "valeur": 6, "affiche": "Perte totale possible"}
          ]
        }
      ]
    },
    {
      "id": "analyse",
      "ligne": "placements",
      "numero": "3.2",
      "titre": "Analyse",
      "question": "Comment savoir si une action est chère ?",
      "definition": "Trois façons d’évaluer un titre avant d’acheter.",
      "notions": [
        {"terme": "Fondamentale", "definition": "Étudier les profits, la dette et le secteur pour estimer une valeur."},
        {"terme": "Technique", "definition": "Étudier les prix et les volumes passés."},
        {"terme": "Quantitative", "definition": "Tester des règles avec des données et des statistiques."},
        {"terme": "Ratio cours-bénéfice", "definition": "Le prix payé pour chaque dollar de profit annuel."}
      ],
      "exemple": "Une action à 60 $ avec un bénéfice de 4 $ se négocie à 15 fois les bénéfices.",
      "motsCles": "Fondamentale, technique, quantitative",
      "carte": {"x": 640, "y": 340, "etiquette": "h"}
    },
    {
      "id": "portefeuille",
      "ligne": "placements",
      "numero": "3.3",
      "titre": "Portefeuille",
      "question": "Pourquoi ne pas tout miser sur le meilleur titre ?",
      "definition": "L’ensemble compte plus que chaque titre pris seul.",
      "notions": [
        {"terme": "Répartition d’actifs", "definition": "Le partage entre actions, obligations et liquidités."},
        {"terme": "Diversification", "definition": "Combiner des actifs qui ne bougent pas tous ensemble."},
        {"terme": "Rééquilibrage", "definition": "Revenir à la répartition cible après de fortes variations."},
        {"terme": "Horizon", "definition": "Le temps avant d’avoir besoin de l’argent."}
      ],
      "exemple": "Cible 60/40. Après une hausse des actions, vous êtes à 70/30 : rééquilibrer ramène le risque au niveau choisi.",
      "motsCles": "Répartition, diversification, rééquilibrage",
      "carte": {"x": 785, "y": 340, "etiquette": "b"},
      "piege": {"titre": "Tout miser sur un titre", "texte": "Une bonne entreprise peut quand même faire un mauvais placement."}
    },
    {
      "id": "strategies",
      "ligne": "placements",
      "numero": "3.4",
      "titre": "Stratégies",
      "question": "Suivre le marché, ou tenter de le battre ?",
      "definition": "La logique qui guide le choix des titres.",
      "notions": [
        {"terme": "Indicielle", "definition": "Suivre le marché entier à faible coût."},
        {"terme": "Valeur", "definition": "Acheter ce qui semble sous-évalué."},
        {"terme": "Croissance", "definition": "Payer plus cher pour des profits qui augmentent vite."},
        {"terme": "Revenu", "definition": "Rechercher des dividendes et des intérêts réguliers."}
      ],
      "exemple": "Achats périodiques : investir 200 $ chaque mois évite d’avoir à deviner le bon moment.",
      "motsCles": "Indicielle, valeur, croissance, revenu",
      "carte": {"x": 860, "y": 275, "etiquette": "d"},
      "schemas": [
        {
          "type": "barres",
          "titre": "Ce que coûtent les frais",
          "sous": "10 000 $ investis pendant 25 ans, à un rendement supposé de 6 % avant frais.",
          "lignes": [
            {"nom": "Frais de 0,2 %", "valeur": 40939, "affiche": "40 939 $"},
            {"nom": "Frais de 1 %", "valeur": 33864, "affiche": "33 864 $"},
            {"nom": "Frais de 2 %", "valeur": 26658, "affiche": "26 658 $"}
          ],
          "note": "Entre le premier et le dernier, l’écart est de 14 281 $. C’est plus que la mise de départ."
        }
      ],
      "piege": {"titre": "Ignorer les frais", "texte": "Un écart de 1 ou 2 points par an change fortement le résultat à long terme."}
    },
    {
      "id": "trading",
      "ligne": "placements",
      "numero": "3.5",
      "titre": "Styles de trading",
      "question": "Que se passe-t-il quand vous passez un ordre ?",
      "definition": "Même marché, mais des horizons très différents.",
      "notions": [
        {"terme": "Ordre au marché", "definition": "Exécuté tout de suite, au prix disponible."},
        {"terme": "Ordre à cours limité", "definition": "Exécuté seulement au prix fixé ou mieux."},
        {"terme": "Ordre stop", "definition": "Se déclenche à un seuil, souvent pour limiter une perte."},
        {"terme": "Vente à découvert", "definition": "Miser sur une baisse. La perte possible est illimitée."}
      ],
      "exemple": "Un stop à 48 $ peut s’exécuter plus bas si le prix ouvre brusquement à 45 $.",
      "motsCles": "Intrajournalier, swing, position, algorithmique",
      "carte": {"x": 985, "y": 220, "etiquette": "b"},
      "tableau": {
        "titre": "Investir ou négocier : quatre horizons",
        "colonnes": ["Style", "Durée typique", "Temps à y consacrer", "Risque principal"],
        "lignes": [
          ["Investissement", "Des années", "Quelques heures par an", "Vendre en panique pendant une baisse"],
          ["Position", "Semaines à mois", "Quelques heures par semaine", "Changement de tendance"],
          ["Swing", "Jours à semaines", "Environ une heure par jour", "Écart de prix pendant la nuit"],
          ["Intrajournalier", "Minutes à heures", "Des journées complètes", "Frais, levier et décisions rapides"]
        ],
        "note": "Pour regagner une perte de 20 %, il faut +25 %. Pour une perte de 50 %, il faut +100 %."
      }
    },
    {
      "id": "risque",
      "ligne": "placements",
      "numero": "3.6",
      "titre": "Gestion du risque",
      "question": "Combien êtes-vous prêt à perdre ?",
      "definition": "Décider combien vous pouvez perdre avant de penser au gain.",
      "notions": [
        {"terme": "Volatilité", "definition": "L’ampleur des variations du prix."},
        {"terme": "Perte maximale", "definition": "La plus forte baisse entre un sommet et un creux."},
        {"terme": "Taille de position", "definition": "Le nombre de titres, calculé selon la perte acceptée."},
        {"terme": "Ratio de Sharpe", "definition": "Le rendement excédentaire obtenu par unité de risque."}
      ],
      "exemple": "Capital de 10 000 $, risque de 1 % (100 $). Entrée à 50 $, stop à 48 $ : 100 ÷ 2 = 50 actions.",
      "motsCles": "Volatilité, perte maximale, taille de position",
      "carte": {"x": 1135, "y": 220, "etiquette": "hg"},
      "piege": {"titre": "Croire un rendement garanti élevé", "texte": "C’est un signe classique de fraude. Vérifiez l’inscription au registre de l’AMF."}
    },
    {
      "id": "choix-investissement",
      "ligne": "entreprise",
      "numero": "4.1",
      "titre": "Choix d’investissement",
      "question": "Comment savoir si un projet vaut sa mise ?",
      "definition": "Décider quels projets méritent l’argent de l’entreprise.",
      "notions": [
        {"terme": "VAN", "definition": "Valeur actuelle nette : les entrées d’argent futures ramenées à aujourd’hui, moins la mise."},
        {"terme": "TRI", "definition": "Taux de rendement interne : le taux qui rend la VAN égale à zéro."},
        {"terme": "Délai de récupération", "definition": "Le temps nécessaire pour regagner la mise de départ."},
        {"terme": "Analyse de sensibilité", "definition": "Tester le projet si les ventes ou les coûts changent."}
      ],
      "exemple": "Règle de base : une VAN positive crée de la valeur, une VAN négative en détruit.",
      "motsCles": "VAN, TRI, délai de récupération",
      "carte": {"x": 150, "y": 770, "etiquette": "b"},
      "schemas": [
        {
          "type": "barres",
          "titre": "Faut-il ouvrir ce café ?",
          "sous": "Mise de 100 000 $, puis 30 000 $ par an pendant 5 ans, avec un rendement exigé de 10 %. Chaque barre montre la valeur d’aujourd’hui.",
          "lignes": [
            {"nom": "An 1", "valeur": 27273, "affiche": "27 273 $"},
            {"nom": "An 2", "valeur": 24793, "affiche": "24 793 $"},
            {"nom": "An 3", "valeur": 22539, "affiche": "22 539 $"},
            {"nom": "An 4", "valeur": 20490, "affiche": "20 490 $"},
            {"nom": "An 5", "valeur": 18628, "affiche": "18 628 $"}
          ],
          "note": "Total actualisé : 123 724 $. Moins la mise de 100 000 $, la VAN est de +13 724 $ : le projet crée de la valeur. Son TRI est d’environ 15,2 %."
        }
      ],
      "piege": {"titre": "Oublier le temps", "texte": "100 $ reçus dans cinq ans valent moins que 100 $ aujourd’hui."}
    },
    {
      "id": "structure-capital",
      "ligne": "entreprise",
      "numero": "4.2",
      "titre": "Structure du capital",
      "question": "Emprunter ou partager la propriété ?",
      "definition": "Doser l’argent prêté et l’argent des propriétaires.",
      "notions": [
        {"terme": "Dette", "definition": "À rembourser avec intérêts, mais les prêteurs n’ont pas de part de propriété."},
        {"terme": "Capitaux propres", "definition": "Aucun remboursement obligatoire, mais la propriété est partagée."},
        {"terme": "CMPC", "definition": "Coût moyen pondéré du capital : le rendement minimal que les projets doivent dépasser."},
        {"terme": "Levier", "definition": "La dette amplifie les gains comme les pertes."}
      ],
      "exemple": "60 % d’actions à 10 % et 40 % de dette à 6 %, impôt de 26,5 % : le CMPC est d’environ 7,8 %.",
      "motsCles": "Actions, dette, capital de risque, coût du capital",
      "carte": {"x": 150, "y": 600, "etiquette": "h"},
      "schemas": [
        {
          "type": "colonnes",
          "titre": "Le bilan en une image",
          "sous": "Tout ce que l’entreprise possède a été financé par quelqu’un.",
          "colonnes": [
            {
              "titre": "Ce que l’entreprise possède",
              "lignes": [["Actif à court terme", "Encaisse, stocks, comptes clients"], ["Actif à long terme", "Équipement, immeubles, logiciels, brevets"]]
            },
            {
              "titre": "D’où vient l’argent",
              "lignes": [
                ["Dettes à court terme", "Fournisseurs, marge de crédit"],
                ["Dettes à long terme", "Prêts, obligations"],
                ["Capitaux propres", "Mise des propriétaires, profits gardés"]
              ]
            }
          ]
        }
      ],
      "piege": {
        "titre": "Croire que les actions sont gratuites",
        "texte": "Les actionnaires exigent un rendement, en général plus élevé que celui des prêteurs."
      },
      "tableau": {
        "titre": "Quatre façons de financer une entreprise",
        "colonnes": ["Source", "Remboursement", "Contrôle cédé", "Convient surtout à"],
        "lignes": [
          ["Prêt bancaire", "Oui, avec intérêts", "Aucun, mais des conditions", "Entreprise rentable avec des garanties"],
          ["Obligations", "Oui, à l’échéance", "Aucun, mais des conditions", "Grande entreprise connue des marchés"],
          ["Capital de risque", "Non", "Oui, souvent un siège au conseil", "Jeune entreprise à forte croissance"],
          ["Actions en Bourse", "Non", "Oui, partagé avec le public", "Entreprise mature, prête à publier ses résultats"]
        ],
        "note": "Au Québec, le taux général d’impôt combiné des sociétés est de 26,5 % en 2026. Les PME admissibles paient moins."
      },
      "montreal": "Une PME peut se tourner vers sa banque, la BDC, Investissement Québec ou le Fonds de solidarité FTQ."
    },
    {
      "id": "fonds-roulement",
      "ligne": "entreprise",
      "numero": "4.3",
      "titre": "Fonds de roulement",
      "question": "Pourquoi une entreprise rentable peut-elle manquer d’argent ?",
      "definition": "L’argent qui fait tourner les activités au jour le jour.",
      "notions": [
        {"terme": "Stocks", "definition": "De l’argent immobilisé sur les tablettes."},
        {"terme": "Comptes clients", "definition": "Les ventes faites, mais pas encore encaissées."},
        {"terme": "Comptes fournisseurs", "definition": "Les achats reçus, mais pas encore payés."},
        {"terme": "Cycle de conversion", "definition": "Le nombre de jours entre l’argent sorti et l’argent rentré."}
      ],
      "exemple": "40 jours en stock + 35 jours pour être payé − 30 jours pour payer = 45 jours à financer.",
      "motsCles": "Encaisse, stocks, comptes clients et fournisseurs",
      "carte": {"x": 150, "y": 400, "etiquette": "d"}
    },
    {
      "id": "partage-profits",
      "ligne": "entreprise",
      "numero": "4.4",
      "titre": "Partage des profits",
      "question": "Garder les profits ou les verser aux actionnaires ?",
      "definition": "Garder l’argent dans l’entreprise ou le remettre aux actionnaires.",
      "notions": [
        {"terme": "Bénéfices réinvestis", "definition": "Financent la croissance sans dette ni nouveaux actionnaires."},
        {"terme": "Dividende", "definition": "Une somme versée pour chaque action détenue."},
        {"terme": "Rachat d’actions", "definition": "Moins d’actions en circulation, donc une plus grande part pour chacune."},
        {"terme": "Ratio de distribution", "definition": "La part du bénéfice versée en dividendes."}
      ],
      "exemple": "Bénéfice de 4 $ par action et dividende de 1 $ : le ratio de distribution est de 25 %.",
      "motsCles": "Dividendes, rachat d’actions, réinvestissement",
      "carte": {"x": 420, "y": 90, "etiquette": "h"}
    },
    {
      "id": "evaluation",
      "ligne": "entreprise",
      "numero": "4.5",
      "titre": "Évaluation et transactions",
      "question": "Combien vaut une entreprise ?",
      "definition": "Estimer combien vaut une entreprise, puis l’acheter, la vendre ou la fusionner.",
      "notions": [
        {"terme": "Flux actualisés", "definition": "La valeur est la somme des liquidités futures, ramenées à aujourd’hui."},
        {"terme": "Multiples", "definition": "Comparer avec des entreprises semblables, par exemple 6 fois le BAIIA."},
        {"terme": "PAPE", "definition": "Premier appel public à l’épargne : l’entreprise entre en Bourse."},
        {"terme": "Rachat par emprunt", "definition": "Acheter une entreprise surtout avec de la dette."}
      ],
      "exemple": "BAIIA de 500 000 $ × 6 = 3 M$. Moins 800 000 $ de dette nette : les actions valent 2,2 M$.",
      "motsCles": "Flux actualisés, multiples, fusions, acquisitions",
      "carte": {"x": 760, "y": 90, "etiquette": "h"}
    },
    {
      "id": "tresorerie",
      "ligne": "entreprise",
      "numero": "4.6",
      "titre": "Trésorerie et contrôle",
      "question": "L’argent sera-t-il là au bon moment ?",
      "definition": "S’assurer que l’argent est là au bon moment, et que les chiffres sont fiables.",
      "notions": [
        {"terme": "État des flux de trésorerie", "definition": "Montre l’argent réel qui entre et qui sort."},
        {"terme": "Prévisions", "definition": "Le budget comparé aux résultats, mois après mois."},
        {"terme": "Couverture", "definition": "Fixer d’avance un taux de change ou un prix pour réduire l’incertitude."},
        {"terme": "Gouvernance", "definition": "Conseil d’administration, audit et contrôles internes."}
      ],
      "exemple": "Une PME montréalaise payée en dollars américains peut fixer son taux de change avec un contrat à terme.",
      "motsCles": "Prévisions, liquidité, couverture de change",
      "carte": {"x": 1135, "y": 90, "etiquette": "hg"},
      "piege": {"titre": "Confondre profit et liquidités", "texte": "Une entreprise rentable peut manquer d’argent si ses clients paient trop tard."}
    },
    {
      "id": "revenus-publics",
      "ligne": "publiques",
      "numero": "5.1",
      "titre": "Revenus de l’État",
      "question": "D’où vient l’argent des gouvernements ?",
      "definition": "Tout ce que les gouvernements perçoivent.",
      "notions": [
        {"terme": "Impôt sur le revenu", "definition": "Progressif : le taux augmente par paliers avec le revenu."},
        {"terme": "Taxes à la consommation", "definition": "TPS de 5 % et TVQ de 9,975 % sur la plupart des achats."},
        {"terme": "Taxe foncière", "definition": "Calculée selon la valeur de l’immeuble. Principale source de revenus des villes."},
        {"terme": "Sociétés d’État", "definition": "Hydro-Québec, la SAQ et Loto-Québec versent leurs profits à l’État."}
      ],
      "exemple": "Un achat de 100 $ coûte 114,98 $ : 5,00 $ de TPS et 9,98 $ de TVQ.",
      "motsCles": "Impôts, TPS, TVQ, taxes foncières, tarifs",
      "carte": {"x": 485, "y": 890, "etiquette": "b"},
      "schemas": [
        {
          "type": "barres",
          "titre": "D’où vient l’argent du Québec : 168,4 G$",
          "sous": "Budget 2026-2027, prévisions en milliards de dollars.",
          "lignes": [
            {"nom": "Impôt des particuliers", "valeur": 50.9, "affiche": "50,9 G$"},
            {"nom": "Transferts fédéraux", "valeur": 33.0, "affiche": "33,0 G$"},
            {"nom": "Taxes à la consommation", "valeur": 30.7, "affiche": "30,7 G$"},
            {"nom": "Impôts des sociétés", "valeur": 14.7, "affiche": "14,7 G$"},
            {"nom": "Cotisations santé", "valeur": 9.5, "affiche": "9,5 G$"},
            {"nom": "Sociétés d’État", "valeur": 5.9, "affiche": "5,9 G$"},
            {"nom": "Autres revenus", "valeur": 23.6, "affiche": "23,6 G$"}
          ]
        }
      ],
      "piege": {"titre": "Craindre le palier d’impôt supérieur", "texte": "Seuls les dollars au-dessus du seuil sont imposés au taux plus élevé."},
      "montreal": "Trois paliers se partagent la facture : Ottawa, Québec et la Ville, qui dépend surtout des taxes foncières."
    },
    {
      "id": "depenses-publiques",
      "ligne": "publiques",
      "numero": "5.2",
      "titre": "Dépenses de l’État",
      "question": "Que paie-t-on avec nos impôts ?",
      "definition": "Ce que les gouvernements paient, année après année.",
      "notions": [
        {"terme": "Dépenses courantes", "definition": "Salaires, médicaments, entretien : consommées dans l’année."},
        {"terme": "Dépenses en capital", "definition": "Hôpitaux, écoles, ponts : utilisés pendant des décennies."},
        {"terme": "Service de la dette", "definition": "Les intérêts sur les emprunts passés."},
        {"terme": "Portefeuille", "definition": "L’enveloppe confiée à un ministère."}
      ],
      "exemple": "La santé et les services sociaux représentent environ 41 % des dépenses du Québec en 2026-2027.",
      "motsCles": "Santé, éducation, transport, infrastructures",
      "carte": {"x": 680, "y": 890, "etiquette": "h"},
      "schemas": [
        {
          "type": "barres",
          "titre": "Où va l’argent du Québec : 171,6 G$",
          "sous": "Budget 2026-2027, prévisions en milliards de dollars.",
          "lignes": [
            {"nom": "Santé et services sociaux", "valeur": 70.0, "affiche": "70,0 G$"},
            {"nom": "Éducation", "valeur": 24.4, "affiche": "24,4 G$"},
            {"nom": "Enseignement supérieur", "valeur": 11.8, "affiche": "11,8 G$"},
            {"nom": "Service de la dette", "valeur": 10.5, "affiche": "10,5 G$"},
            {"nom": "Famille", "valeur": 10.1, "affiche": "10,1 G$"},
            {"nom": "Transports", "valeur": 7.9, "affiche": "7,9 G$"},
            {"nom": "Autres dépenses", "valeur": 36.9, "affiche": "36,9 G$"}
          ]
        }
      ],
      "piege": {"titre": "Comparer des milliards bruts", "texte": "Rapportez toujours les montants au PIB ou au nombre d’habitants."}
    },
    {
      "id": "transferts",
      "ligne": "publiques",
      "numero": "5.3",
      "titre": "Transferts",
      "question": "Pourquoi un gouvernement en paie-t-il un autre ?",
      "definition": "L’argent qui passe d’un gouvernement à l’autre, ou de l’État aux ménages.",
      "notions": [
        {"terme": "Péréquation", "definition": "Versement fédéral aux provinces dont la capacité fiscale est sous la moyenne."},
        {"terme": "Transfert en santé", "definition": "Contribution d’Ottawa aux systèmes de santé provinciaux."},
        {"terme": "Aide aux ménages", "definition": "Allocation famille, crédit pour la solidarité, pensions."},
        {"terme": "Subvention", "definition": "Somme versée pour soutenir une activité précise."}
      ],
      "exemple": "En 2026-2027, Québec prévoit recevoir 13,9 G$ en péréquation.",
      "motsCles": "Péréquation, allocations familiales, subventions",
      "carte": {"x": 870, "y": 890, "etiquette": "b"}
    },
    {
      "id": "budget-public",
      "ligne": "publiques",
      "numero": "5.4",
      "titre": "Budget de l’État",
      "question": "Que se passe-t-il quand l’État dépense plus qu’il ne reçoit ?",
      "definition": "Le plan annuel de revenus et de dépenses, débattu puis voté.",
      "notions": [
        {"terme": "Surplus", "definition": "Les revenus dépassent les dépenses."},
        {"terme": "Déficit", "definition": "Les dépenses dépassent les revenus sur une année."},
        {"terme": "Année financière", "definition": "Du 1er avril au 31 mars à Ottawa et à Québec. Année civile à Montréal."},
        {"terme": "Vérificateur général", "definition": "Contrôle de façon indépendante l’usage des fonds publics."}
      ],
      "exemple": "Montréal doit adopter un budget équilibré. Celui de 2027 s’élève à 7,95 G$.",
      "motsCles": "Surplus, équilibre, déficit, vérification",
      "carte": {"x": 1080, "y": 890, "etiquette": "h"},
      "schemas": [
        {
          "type": "calcul",
          "titre": "Comment naît un déficit",
          "sous": "Le même budget du Québec, en milliards de dollars.",
          "lignes": [["168,4", "Revenus"], ["− 171,6", "Dépenses"], ["− 2,0", "Provision pour imprévus"], ["= −5,2", "Déficit comptable"]],
          "note": "Le gouvernement emprunte pour combler ce manque, et l’emprunt s’ajoute à la dette. Une loi exige aussi des versements au Fonds des générations, qui sert à réduire la dette. En les comptant (2,5 G$), le solde passe à −7,7 G$."
        }
      ],
      "tableau": {
        "titre": "Qui fait quoi ? Les trois paliers",
        "colonnes": ["Palier", "Revenus principaux", "Responsabilités principales", "Déficit permis ?"],
        "lignes": [
          ["Ottawa", "Impôts, TPS", "Défense, pensions, assurance-emploi, transferts", "Oui"],
          ["Québec", "Impôts, TVQ, transferts fédéraux", "Santé, éducation, famille, routes", "Oui, encadré par une loi"],
          ["Montréal", "Taxes foncières, transferts, tarifs", "Eau, rues, police, parcs, transport collectif", "Non, au budget de fonctionnement"]
        ],
        "note": "À Montréal, les taxes représentent environ les deux tiers des revenus de la Ville."
      }
    },
    {
      "id": "dette-publique",
      "ligne": "publiques",
      "numero": "5.5",
      "titre": "Dette publique",
      "question": "À qui l’État emprunte-t-il ?",
      "definition": "L’accumulation des emprunts passés.",
      "notions": [
        {"terme": "Obligation", "definition": "Un prêt des investisseurs au gouvernement, remboursé à une date fixée."},
        {"terme": "Bon du Trésor", "definition": "Un emprunt de moins d’un an."},
        {"terme": "Dette sur PIB", "definition": "Compare la dette à la taille de l’économie."},
        {"terme": "Cote de crédit", "definition": "L’avis d’agences sur la capacité de rembourser."}
      ],
      "exemple": "La dette nette du Québec est prévue à 37,9 % du PIB au 31 mars 2027.",
      "motsCles": "Obligations, bons du Trésor, cote de crédit",
      "carte": {"x": 1340, "y": 740, "etiquette": "g"},
      "piege": {"titre": "Confondre déficit et dette", "texte": "Le déficit est le manque d’une année. La dette est le total accumulé."}
    },
    {
      "id": "politique-budgetaire",
      "ligne": "publiques",
      "numero": "5.6",
      "titre": "Politique budgétaire",
      "question": "Dépenser plus peut-il relancer l’économie ?",
      "definition": "Se servir des dépenses et des impôts pour influencer l’économie.",
      "notions": [
        {"terme": "Politique de relance", "definition": "Dépenser plus ou taxer moins pour soutenir la demande."},
        {"terme": "Politique de restriction", "definition": "Dépenser moins ou taxer plus pour réduire le déficit ou l’inflation."},
        {"terme": "Stabilisateurs automatiques", "definition": "L’assurance-emploi augmente d’elle-même en récession."},
        {"terme": "Effet multiplicateur", "definition": "L’effet total d’un dollar public. Son ampleur est débattue."}
      ],
      "exemple": "À ne pas confondre avec la politique monétaire, menée par la Banque du Canada avec les taux d’intérêt.",
      "motsCles": "Relance ou restriction selon l’économie",
      "carte": {"x": 1340, "y": 590, "etiquette": "d"}
    },
    {
      "id": "finance-internationale",
      "ligne": "specialises",
      "numero": "6.1",
      "titre": "Finance internationale",
      "question": "Que devient un gain quand il traverse une frontière ?",
      "definition": "Ce qui change quand l’argent traverse une frontière.",
      "notions": [
        {"terme": "Taux de change", "definition": "Le prix d’une devise exprimé dans une autre."},
        {"terme": "Balance des paiements", "definition": "Le relevé des échanges d’un pays avec le reste du monde."},
        {"terme": "Parité des pouvoirs d’achat", "definition": "L’idée qu’un même panier devrait coûter le même prix partout, une fois converti."},
        {"terme": "Risque pays", "definition": "Instabilité politique, contrôle des capitaux, défaut de paiement."}
      ],
      "exemple": "1 000 $ US achetés à 1,35 valent 1 350 $ CA. Placement : +8 %. Si le dollar US tombe à 1,28, il reste 1 382 $, soit +2,4 %.",
      "motsCles": "Taux de change, commerce, risque pays",
      "carte": {"x": 1200, "y": 90, "etiquette": "d"},
      "piege": {"titre": "Oublier la devise", "texte": "Un gain à l’étranger peut disparaître à la conversion."}
    },
    {
      "id": "finance-quantitative",
      "ligne": "specialises",
      "numero": "6.2",
      "titre": "Finance quantitative",
      "question": "Peut-on mettre l’incertitude en équation ?",
      "definition": "Transformer l’incertitude en modèles et en calculs.",
      "notions": [
        {"terme": "Black-Scholes", "definition": "Une formule pour estimer le prix d’une option."},
        {"terme": "Monte-Carlo", "definition": "Simuler des milliers de scénarios au hasard pour voir l’éventail des résultats."},
        {"terme": "Valeur à risque (VaR)", "definition": "La perte qui ne devrait pas être dépassée, à un niveau de confiance donné."},
        {"terme": "Surapprentissage", "definition": "Un modèle parfait sur le passé, mais mauvais dans le réel."}
      ],
      "exemple": "VaR d’un jour à 95 % de 1 000 $ : on s’attend à perdre plus de 1 000 $ environ un jour sur vingt.",
      "motsCles": "Black-Scholes, Monte-Carlo, apprentissage automatique",
      "carte": {"x": 1200, "y": 220, "etiquette": "d"},
      "piege": {"titre": "Prendre un modèle pour la réalité", "texte": "Un modèle simplifie. Les crises arrivent souvent hors de ses hypothèses."}
    },
    {
      "id": "finance-comportementale",
      "ligne": "specialises",
      "numero": "6.3",
      "titre": "Finance comportementale",
      "question": "Pourquoi des gens intelligents prennent-ils de mauvaises décisions d’argent ?",
      "definition": "Pourquoi des gens intelligents prennent de mauvaises décisions d’argent.",
      "notions": [
        {"terme": "Aversion aux pertes", "definition": "Perdre 100 $ fait plus mal que gagner 100 $ ne fait plaisir."},
        {"terme": "Excès de confiance", "definition": "Surestimer ses connaissances, donc prendre trop de risque."},
        {"terme": "Effet de troupeau", "definition": "Acheter parce que tout le monde achète."},
        {"terme": "Ancrage", "definition": "Rester accroché à un chiffre, comme son prix d’achat."}
      ],
      "exemple": "Garder un titre perdant « jusqu’à ce qu’il revienne à mon prix » combine ancrage et aversion aux pertes.",
      "motsCles": "Biais, aversion aux pertes, effet de troupeau",
      "carte": {"x": 1200, "y": 330, "etiquette": "d"},
      "schemas": [
        {
          "type": "courbe",
          "titre": "Pourquoi perdre fait si mal",
          "sous": "L’aversion aux pertes, en une courbe illustrative.",
          "note": "La douleur descend plus bas que la joie ne monte. Selon la théorie des perspectives de Kahneman et Tversky, une perte pèse environ deux fois plus qu’un gain égal. Résultat : on vend trop tôt ses gagnants et on garde trop longtemps ses perdants. Quelle spécialité répond à quelle question ?DomaineQuestion centraleOutilsMétiersInternationaleQue vaut cet argent ailleurs ?Taux de change, couvertureCambiste, trésorierQuantitativeQuelle est la probabilité ?Python, statistiques, simulationAnalyste quantitatifComportementalePourquoi agit-on ainsi ?Expériences, donnéesChercheur, conseillerFintechPeut-on faire plus simple ?API, IA, infonuagiqueDéveloppeur, chef de produitDurableQuel est l’impact réel ?Normes ISSB, données ESGAnalyste ESGThéorieQuel est le juste prix ?MEDAF, actualisationChercheur, évaluateurCes domaines se combinent : un robot-conseiller utilise la théorie, le calcul et la technologie."
        }
      ],
      "piege": {"titre": "Se croire à l’abri des biais", "texte": "Les connaître aide, mais des règles écrites d’avance aident davantage."}
    },
    {
      "id": "fintech",
      "ligne": "specialises",
      "numero": "6.4",
      "titre": "Fintech",
      "question": "Qu’est-ce que la technologie change aux services financiers ?",
      "definition": "La technologie qui refait les services financiers.",
      "notions": [
        {"terme": "Robot-conseiller", "definition": "Un portefeuille géré par des règles automatisées, à frais réduits."},
        {"terme": "Chaîne de blocs", "definition": "Un registre partagé, difficile à modifier après coup."},
        {"terme": "Système bancaire ouvert", "definition": "Partager ses données financières de façon sécurisée avec d’autres services."},
        {"terme": "Regtech", "definition": "Automatiser la conformité et la détection de fraude."}
      ],
      "exemple": "Montréal compte des acteurs connus du commerce et des paiements, dont Lightspeed et Nuvei.",
      "motsCles": "Paiements numériques, robots-conseillers, chaîne de blocs",
      "carte": {"x": 1200, "y": 455, "etiquette": "d"}
    },
    {
      "id": "finance-durable",
      "ligne": "specialises",
      "numero": "6.5",
      "titre": "Finance durable",
      "question": "Peut-on mesurer l’impact d’un placement ?",
      "definition": "Intégrer l’environnement et la société aux décisions financières.",
      "notions": [
        {"terme": "ESG", "definition": "Critères environnementaux, sociaux et de gouvernance."},
        {"terme": "Obligation verte", "definition": "Un emprunt réservé à des projets environnementaux."},
        {"terme": "Écoblanchiment", "definition": "Se présenter comme plus vert que la réalité."},
        {"terme": "Microfinance", "definition": "De petits prêts à des gens exclus du système bancaire."}
      ],
      "exemple": "Le bureau montréalais de l’ISSB travaille à des normes communes pour comparer les entreprises.",
      "motsCles": "ESG, obligations vertes, microfinance",
      "carte": {"x": 1200, "y": 640, "etiquette": "g"},
      "montreal": "La ville accueille un bureau de l’ISSB, l’organisme qui rédige des normes mondiales d’information sur la durabilité."
    },
    {
      "id": "theorie-financiere",
      "ligne": "specialises",
      "numero": "6.6",
      "titre": "Théorie financière",
      "question": "Pourquoi un dollar aujourd’hui vaut-il plus qu’un dollar demain ?",
      "definition": "Les idées de base derrière tous les calculs.",
      "notions": [
        {"terme": "Valeur temporelle", "definition": "Un dollar aujourd’hui vaut plus qu’un dollar demain."},
        {"terme": "Risque et rendement", "definition": "Espérer plus exige d’accepter plus d’incertitude."},
        {"terme": "MEDAF (CAPM)", "definition": "Rendement attendu = taux sans risque + bêta × prime de marché."},
        {"terme": "Efficience des marchés", "definition": "L’idée que les prix reflètent déjà l’information connue."}
      ],
      "exemple": "Taux sans risque de 3 %, bêta de 1,2 et prime de 5 % : rendement attendu de 9 %.",
      "motsCles": "Valeur temporelle, risque et rendement, MEDAF",
      "carte": {"x": 980, "y": 760, "etiquette": "h"},
      "schemas": [
        {
          "type": "etapes",
          "titre": "La machine à voyager dans le temps",
          "sous": "L’idée la plus utile de toute la finance : la valeur temporelle de l’argent.",
          "etapes": [["614 $ aujourd’hui", "Capitaliser : avancer dans le temps"], ["1 000 $ dans 10 ans", "Actualiser : ramener à aujourd’hui"]],
          "note": "À 5 % par an, recevoir 614 $ maintenant ou 1 000 $ dans 10 ans revient au même. C’est ce calcul qui sert à évaluer un projet, une obligation ou une entreprise."
        }
      ],
      "tableau": {
        "titre": "Quelle spécialité répond à quelle question ?",
        "colonnes": ["Domaine", "Question centrale", "Outils", "Métiers"],
        "lignes": [
          ["Internationale", "Que vaut cet argent ailleurs ?", "Taux de change, couverture", "Cambiste, trésorier"],
          ["Quantitative", "Quelle est la probabilité ?", "Python, statistiques, simulation", "Analyste quantitatif"],
          ["Comportementale", "Pourquoi agit-on ainsi ?", "Expériences, données", "Chercheur, conseiller"],
          ["Fintech", "Peut-on faire plus simple ?", "API, IA, infonuagique", "Développeur, chef de produit"],
          ["Durable", "Quel est l’impact réel ?", "Normes ISSB, données ESG", "Analyste ESG"],
          ["Théorie", "Quel est le juste prix ?", "MEDAF, actualisation", "Chercheur, évaluateur"]
        ],
        "note": "Ces domaines se combinent : un robot-conseiller utilise la théorie, le calcul et la technologie."
      }
    }
  ],
  "correspondances": [
    {"entre": ["epargne", "institutions"], "raison": "Votre épargne déposée à la banque devient un prêt pour quelqu’un d’autre."},
    {"entre": ["epargne", "surveillance"], "raison": "L’assurance-dépôts protège l’épargne admissible jusqu’à 100 000 $ par catégorie."},
    {"entre": ["credit", "institutions"], "raison": "Banques et coopératives accordent prêts, marges et hypothèques.", "majeure": true},
    {"entre": ["credit", "politique-monetaire"], "raison": "Quand le taux directeur bouge, les taux variables suivent."},
    {"entre": ["protection", "institutions"], "raison": "Les assureurs regroupent les primes de tous pour payer les sinistres de quelques-uns."},
    {"entre": ["budget", "services"], "raison": "Paie, loyer, épicerie : chaque paiement passe d’une institution à l’autre."},
    {"entre": ["retraite", "institutions"], "raison": "Les caisses de retraite investissent pour payer les rentes futures."},
    {"entre": ["epargne", "actifs"], "raison": "Au-delà de 10 ans, l’épargne peut devenir des actions ou des obligations.", "majeure": true},
    {"entre": ["epargne", "portefeuille"], "raison": "L’horizon de votre épargne guide le partage entre actions et obligations."},
    {"entre": ["epargne", "strategies"], "raison": "Investir une petite somme chaque mois : l’épargne devient une stratégie."},
    {"entre": ["retraite", "portefeuille"], "raison": "Plus la retraite approche, moins le portefeuille a le temps d’absorber une baisse."},
    {"entre": ["impots", "actifs"], "raison": "Hors CELI et REER, vendre un placement avec profit crée un gain en capital à déclarer."},
    {"entre": ["protection", "risque"], "raison": "S’assurer ou limiter une position : dans les deux cas, on borne la perte possible."},
    {"entre": ["credit", "structure-capital"], "raison": "Ménage ou entreprise, même question : combien emprunter sans se fragiliser ?"},
    {"entre": ["budget", "tresorerie"], "raison": "Prévoir les entrées et les sorties : le budget d’un ménage, la trésorerie d’une entreprise."},
    {"entre": ["epargne", "fonds-roulement"], "raison": "Le fonds d’urgence est au ménage ce que l’encaisse est à l’entreprise."},
    {"entre": ["impots", "revenus-publics"], "raison": "L’impôt des particuliers est la première source de revenus du Québec.", "majeure": true},
    {"entre": ["impots", "depenses-publiques"], "raison": "Santé, éducation, transports : voilà où vont vos impôts."},
    {"entre": ["impots", "politique-budgetaire"], "raison": "Baisser ou hausser les impôts est un outil de relance ou de restriction."},
    {"entre": ["retraite", "transferts"], "raison": "La PSV est une pension versée par le gouvernement fédéral."},
    {"entre": ["budget", "revenus-publics"], "raison": "La TPS et la TVQ s’ajoutent à la plupart de vos achats."},
    {"entre": ["budget", "transferts"], "raison": "L’Allocation famille et le crédit pour la solidarité s’ajoutent au revenu du ménage."},
    {"entre": ["epargne", "transferts"], "raison": "Ottawa et Québec ajoutent des subventions à l’argent versé dans un REEE."},
    {"entre": ["budget", "budget-public"], "raison": "Même logique de revenus et de dépenses, à une tout autre échelle."},
    {"entre": ["credit", "dette-publique"], "raison": "Les gouvernements aussi ont une cote de crédit, qui influence leurs taux."},
    {"entre": ["protection", "politique-budgetaire"], "raison": "L’assurance-emploi protège le ménage et stabilise l’économie."},
    {"entre": ["epargne", "theorie-financiere"], "raison": "L’intérêt composé, c’est la valeur temporelle de l’argent vue de votre compte."},
    {"entre": ["protection", "finance-quantitative"], "raison": "Une prime se calcule à partir de la probabilité d’un sinistre."},
    {"entre": ["marches", "actifs"], "raison": "Actions, obligations et FNB changent de mains sur les marchés."},
    {"entre": ["marches", "analyse"], "raison": "Les prix et les volumes du marché nourrissent l’analyse technique."},
    {"entre": ["instruments", "trading"], "raison": "Options et contrats à terme permettent de miser sur un prix sans détenir l’actif."},
    {"entre": ["services", "trading"], "raison": "Votre ordre passe par un courtier, puis par la compensation."},
    {"entre": ["politique-monetaire", "actifs"], "raison": "Quand les taux montent, le prix des obligations baisse."},
    {"entre": ["surveillance", "risque"], "raison": "Les banques gardent un coussin de capital ; l’investisseur limite la taille de ses positions."},
    {"entre": ["marches", "evaluation"], "raison": "Avec un PAPE, l’entreprise vend ses actions au public pour la première fois."},
    {
      "entre": ["marches", "structure-capital"],
      "raison": "Actions ou obligations : l’entreprise choisit ce qu’elle émet sur le marché.",
      "majeure": true
    },
    {"entre": ["institutions", "fonds-roulement"], "raison": "Une marge de crédit bancaire couvre l’attente entre les dépenses et les encaissements."},
    {"entre": ["services", "fonds-roulement"], "raison": "Plus un paiement arrive vite, plus le cycle de conversion raccourcit."},
    {"entre": ["instruments", "tresorerie"], "raison": "Un contrat à terme fixe d’avance un taux de change ou un prix."},
    {
      "entre": ["politique-monetaire", "choix-investissement"],
      "raison": "Un taux plus haut augmente le rendement exigé, et des projets cessent d’être rentables."
    },
    {
      "entre": ["politique-monetaire", "politique-budgetaire"],
      "raison": "Deux leviers sur l’économie : les taux d’un côté, les impôts et les dépenses de l’autre.",
      "majeure": true
    },
    {"entre": ["politique-monetaire", "depenses-publiques"], "raison": "Des taux plus élevés alourdissent peu à peu le service de la dette."},
    {"entre": ["marches", "dette-publique"], "raison": "L’État emprunte en vendant des obligations et des bons du Trésor."},
    {"entre": ["surveillance", "budget-public"], "raison": "Le vérificateur général surveille l’État ; l’AMF et le BSIF surveillent la finance."},
    {"entre": ["services", "fintech"], "raison": "Paiements, courtage, conformité : la fintech refait ces services.", "majeure": true},
    {"entre": ["surveillance", "fintech"], "raison": "La regtech automatise la conformité et la détection de fraude."},
    {"entre": ["instruments", "finance-quantitative"], "raison": "Black-Scholes sert à estimer le prix d’une option."},
    {"entre": ["marches", "finance-internationale"], "raison": "Le marché des changes fixe le prix des devises."},
    {"entre": ["politique-monetaire", "finance-internationale"], "raison": "Un écart de taux entre deux pays influence la valeur de leurs devises."},
    {"entre": ["surveillance", "finance-comportementale"], "raison": "Une ruée bancaire est un effet de troupeau."},
    {"entre": ["actifs", "partage-profits"], "raison": "Les dividendes que reçoit l’investisseur sont des profits distribués par l’entreprise."},
    {"entre": ["actifs", "structure-capital"], "raison": "L’obligation que vous détenez est la dette d’une entreprise."},
    {"entre": ["analyse", "evaluation"], "raison": "Investisseur ou acheteur : tous deux estiment ce que vaut l’entreprise."},
    {"entre": ["strategies", "partage-profits"], "raison": "La stratégie de revenu cherche des entreprises qui versent des dividendes réguliers."},
    {"entre": ["actifs", "dette-publique"], "raison": "Une obligation d’État est un prêt que vous faites au gouvernement."},
    {"entre": ["portefeuille", "theorie-financiere"], "raison": "Diversifier, c’est chercher moins de risque pour un même rendement espéré."},
    {"entre": ["analyse", "theorie-financiere"], "raison": "Si les prix reflètent déjà l’information connue, battre le marché devient difficile."},
    {"entre": ["analyse", "finance-quantitative"], "raison": "L’analyse quantitative teste ses règles sur des données."},
    {"entre": ["risque", "finance-quantitative"], "raison": "La valeur à risque chiffre la perte possible d’un portefeuille.", "majeure": true},
    {"entre": ["trading", "finance-comportementale"], "raison": "Fixer un ordre stop d’avance aide à ne pas s’accrocher à un titre perdant."},
    {"entre": ["strategies", "finance-comportementale"], "raison": "Investir à intervalles fixes aide à mettre les émotions de côté."},
    {"entre": ["portefeuille", "fintech"], "raison": "Un robot-conseiller répartit et rééquilibre le portefeuille automatiquement."},
    {"entre": ["portefeuille", "finance-internationale"], "raison": "Un placement à l’étranger dépend aussi du taux de change."},
    {"entre": ["strategies", "finance-durable"], "raison": "Les critères ESG peuvent guider le choix des titres."},
    {"entre": ["partage-profits", "revenus-publics"], "raison": "Avant d’être partagés, les profits sont imposés."},
    {"entre": ["choix-investissement", "depenses-publiques"], "raison": "Une usine ou un hôpital : on paie aujourd’hui pour des décennies d’usage."},
    {"entre": ["transferts", "choix-investissement"], "raison": "Une subvention peut rendre un projet rentable."},
    {
      "entre": ["tresorerie", "budget-public"],
      "raison": "Audit d’un côté, vérificateur général de l’autre : l’argent privé et l’argent public sont contrôlés."
    },
    {"entre": ["choix-investissement", "theorie-financiere"], "raison": "La VAN ramène chaque dollar futur à sa valeur d’aujourd’hui."},
    {"entre": ["choix-investissement", "finance-quantitative"], "raison": "Monte-Carlo pousse plus loin l’analyse de sensibilité."},
    {"entre": ["evaluation", "theorie-financiere"], "raison": "Actualiser des flux, c’est appliquer la valeur temporelle de l’argent."},
    {"entre": ["structure-capital", "theorie-financiere"], "raison": "Le MEDAF sert à estimer le rendement exigé par les actionnaires."},
    {"entre": ["tresorerie", "finance-internationale"], "raison": "Vendre en dollars américains oblige à gérer le taux de change.", "majeure": true},
    {"entre": ["tresorerie", "finance-durable"], "raison": "Gouvernance : le G d’ESG se joue au conseil d’administration."},
    {"entre": ["dette-publique", "finance-internationale"], "raison": "Le risque pays inclut le défaut d’un gouvernement."},
    {"entre": ["dette-publique", "finance-durable"], "raison": "Les gouvernements émettent aussi des obligations vertes."}
  ],
  "parcours": [
    {
      "id": "premiere-paie",
      "titre": "Comprendre sa première paie",
      "texte": "Du montant brut au compte de banque, puis au reste de la vie.",
      "etapes": [
        ["impots", "Ce qui est retenu, et à quel taux."],
        ["retraite", "Une cotisation au RRQ aujourd’hui, une rente plus tard."],
        ["revenus-publics", "Où arrivent vos retenues."],
        ["budget", "Répartir ce qui reste."],
        ["epargne", "En garder une part pour vous."]
      ]
    },
    {
      "id": "banque",
      "titre": "Comment fonctionne une banque ?",
      "texte": "Elle reçoit, elle prête, et quelqu’un la surveille.",
      "etapes": [
        ["epargne", "Vous déposez de l’argent."],
        ["institutions", "La banque en prête une grande partie."],
        ["credit", "Quelqu’un d’autre emprunte, avec intérêts."],
        ["politique-monetaire", "La Banque du Canada influence le taux."],
        ["surveillance", "Des organismes protègent les dépôts."]
      ]
    },
    {
      "id": "croissance",
      "titre": "Comment une entreprise finance sa croissance ?",
      "texte": "De l’idée de projet jusqu’à l’entrée en Bourse.",
      "etapes": [
        ["choix-investissement", "Vérifier que le projet crée de la valeur."],
        ["partage-profits", "Réinvestir d’abord ses propres profits."],
        ["structure-capital", "Doser la dette et les nouveaux actionnaires."],
        ["evaluation", "Estimer ce que vaut l’entreprise."],
        ["marches", "Vendre des titres au public."]
      ]
    },
    {
      "id": "taux",
      "titre": "Pourquoi les taux d’intérêt influencent-ils l’économie ?",
      "texte": "Un seul chiffre, et tout le réseau bouge.",
      "etapes": [
        ["politique-monetaire", "La banque centrale change le taux directeur."],
        ["credit", "Les prêts coûtent plus ou moins cher."],
        ["choix-investissement", "Des projets deviennent rentables, ou cessent de l’être."],
        ["actifs", "Le prix des obligations s’ajuste."],
        ["depenses-publiques", "Le service de la dette de l’État suit."]
      ]
    },
    {
      "id": "propriete",
      "titre": "Acheter une propriété au Québec",
      "texte": "Cinq arrêts entre la mise de fonds et la taxe foncière.",
      "etapes": [
        ["epargne", "Accumuler la mise de fonds, avec un CELIAPP si vous y êtes admissible."],
        ["credit", "Comparer amortissement, taux fixe et taux variable."],
        ["politique-monetaire", "Comprendre ce qui fait bouger ce taux."],
        ["protection", "Assurer l’habitation et le revenu qui la paie."],
        ["revenus-publics", "Payer la taxe foncière à la ville."]
      ]
    },
    {
      "id": "paie",
      "titre": "Le trajet de votre paie",
      "texte": "Un même dollar traverse les six lignes, dans l’ordre.",
      "etapes": [
        ["budget", "Votre paie arrive. Vous payez le loyer et gardez une part."],
        ["institutions", "Votre institution garde ce dépôt et le prête à d’autres."],
        ["actifs", "Dans votre CELI, vous achetez un fonds d’actions."],
        ["choix-investissement", "Ce fonds détient des entreprises, qui investissent et embauchent."],
        ["revenus-publics", "Salaires et profits sont imposés, ce qui finance les services publics."],
        ["finance-comportementale", "Taux de change, modèles et biais humains influencent le résultat."]
      ]
    }
  ],
  "glossaire": [
    {
      "terme": "Liquidité",
      "definition": "La facilité à transformer un actif en argent comptant sans perte importante de valeur.",
      "exemple": "Un compte d’épargne est très liquide. Une maison l’est beaucoup moins.",
      "station": "tresorerie"
    },
    {
      "terme": "Inflation",
      "definition": "La hausse générale des prix, qui réduit ce qu’un dollar permet d’acheter.",
      "exemple": "À 2 % par an, un panier de 100 $ coûte 102 $ un an plus tard.",
      "station": "politique-monetaire"
    },
    {
      "terme": "PIB",
      "definition": "Produit intérieur brut : la valeur de ce qu’un territoire produit en un an.",
      "exemple": "La dette nette du Québec est prévue à 37,9 % du PIB au 31 mars 2027.",
      "station": "dette-publique"
    },
    {
      "terme": "BAIIA",
      "definition": "Bénéfice avant intérêts, impôts et amortissement. Il sert souvent à comparer des entreprises.",
      "exemple": "Un BAIIA de 500 000 $ × 6 donne une valeur de 3 M$.",
      "station": "evaluation"
    },
    {
      "terme": "CELI",
      "definition": "Compte d’épargne libre d’impôt : les cotisations ne sont pas déductibles, les retraits ne sont pas imposables.",
      "exemple": "Plafond annuel : 7 500 $ en 2027.",
      "station": "epargne"
    },
    {
      "terme": "REER",
      "definition": "Régime enregistré d’épargne-retraite : les cotisations sont déductibles, les retraits sont imposables.",
      "exemple": "Avec un taux marginal de 36 %, cotiser 1 000 $ réduit l’impôt d’environ 360 $.",
      "station": "epargne"
    },
    {
      "terme": "CELIAPP",
      "definition": "Compte pour une première propriété : cotisations déductibles, retrait non imposable pour un achat admissible.",
      "exemple": "Plafond : 8 000 $ par an, 40 000 $ à vie.",
      "station": "epargne"
    },
    {
      "terme": "REEE",
      "definition": "Régime enregistré d’épargne-études, bonifié par des subventions publiques.",
      "exemple": "Ottawa ajoute 20 % et Québec 10 % sur les premiers 2 500 $ cotisés par an.",
      "station": "epargne"
    },
    {
      "terme": "Hypothèque",
      "definition": "Un prêt garanti par un immeuble.",
      "exemple": "400 000 $ sur 25 ans : environ 2 104 $ par mois à 4 %.",
      "station": "credit"
    },
    {
      "terme": "Produit dérivé",
      "definition": "Un contrat dont la valeur dépend d’un autre actif : une action, un taux, un baril de pétrole.",
      "exemple": "Les options et les contrats à terme sont des produits dérivés.",
      "station": "instruments"
    },
    {
      "terme": "AMF",
      "definition": "Autorité des marchés financiers : elle encadre le secteur financier québécois.",
      "exemple": "Elle protège aussi les dépôts chez Desjardins.",
      "station": "surveillance"
    },
    {
      "terme": "BSIF",
      "definition": "Bureau du surintendant des institutions financières : il veille à la solidité des banques et des assureurs fédéraux.",
      "exemple": "",
      "station": "surveillance"
    },
    {
      "terme": "SADC",
      "definition": "Société d’assurance-dépôts du Canada : elle protège les dépôts des institutions membres.",
      "exemple": "Jusqu’à 100 000 $ par catégorie et par institution.",
      "station": "surveillance"
    },
    {
      "terme": "OCRI",
      "definition": "Organisme canadien de réglementation des investissements : il encadre les courtiers et surveille les marchés.",
      "exemple": "",
      "station": "surveillance"
    },
    {
      "terme": "Bêta",
      "definition": "La sensibilité d’un titre aux mouvements du marché.",
      "exemple": "Avec un bêta de 1,2, un titre amplifie en moyenne de 20 % les variations du marché.",
      "station": "theorie-financiere"
    },
    {
      "terme": "Actualisation",
      "definition": "Ramener une somme future à sa valeur d’aujourd’hui.",
      "exemple": "À 5 % par an, 1 000 $ dans 10 ans valent 614 $ aujourd’hui.",
      "station": "theorie-financiere"
    }
  ],
  "reperes": [
    ["taux directeur", "Taux directeur"],
    ["taux préférentiel", "Taux préférentiel"],
    ["taux marginal", "Taux marginal"],
    ["intérêts? composés?", "Intérêt composé"],
    ["fonds d’urgence", "Fonds d’urgence"],
    ["gains? en capital", "Gain en capital"],
    ["assurance-dépôts", "Assurance-dépôts"],
    ["valeur temporelle", "Valeur temporelle"],
    ["aversion aux pertes", "Aversion aux pertes"],
    ["contrats? à terme", "Contrat à terme"],
    ["produits dérivés", "Produit dérivé"],
    ["service de la dette", "Service de la dette"],
    ["taux de change", "Taux de change"],
    ["effet de troupeau", "Effet de troupeau"],
    ["ruée bancaire", "Ruée bancaire"],
    ["bons? du Trésor", "Bon du Trésor"],
    ["obligations? vertes?", "Obligation verte"],
    ["ordre stop", "Ordre stop"],
    ["robot-conseiller", "Robot-conseiller"],
    ["hypothèques?", "Hypothèque"],
    ["liquidités?", "Liquidité"],
    ["actualis(?:er|és?|ée|ation)", "Actualisation"],
    ["dividendes?", "Dividende"],
    ["FNB", "FNB"],
    ["BAIIA", "BAIIA"],
    ["CMPC", "CMPC"],
    ["VAN", "VAN"],
    ["MEDAF", "MEDAF (CAPM)"],
    ["PAPE", "PAPE"],
    ["ESG", "ESG"],
    ["CELIAPP", "CELIAPP"],
    ["CELI", "CELI"],
    ["REER", "REER"],
    ["REEE", "REEE"],
    ["RRQ", "RRQ"],
    ["PSV", "PSV"],
    ["PIB", "PIB"],
    ["AMF", "AMF"],
    ["BSIF", "BSIF"],
    ["SADC", "SADC"],
    ["OCRI", "OCRI"],
    ["bêta", "Bêta"],
    ["inflation", "Inflation"],
    ["diversifi(?:er|cation)", "Diversification"],
    ["péréquation", "Péréquation"]
  ]
};
