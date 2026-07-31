// Base de données de questions
const questionsDB = {
    culture_generale: {
        facile: [
            {
                type: "qcm",
                question: "Quelle est la capitale de la France ?",
                answers: ["Paris", "Lyon", "Marseille", "Bordeaux"],
                correct: 0,
                explanation: "Paris est la capitale de la France depuis le 6ème siècle."
            },
            {
                type: "vrai_faux",
                question: "La Terre est plate.",
                answers: ["Vrai", "Faux"],
                correct: 1,
                explanation: "La Terre est une sphère (plus précisément un géoïde)."
            },
            {
                type: "qcm",
                question: "Combien de continents y a-t-il sur Terre ?",
                answers: ["5", "6", "7", "8"],
                correct: 2,
                explanation: "Il y a 7 continents : Afrique, Amérique du Nord, Amérique du Sud, Antarctique, Asie, Europe, Océanie."
            }
        ],
        moyen: [
            {
                type: "qcm",
                question: "Qui a peint la Joconde ?",
                answers: ["Vincent Van Gogh", "Léonard de Vinci", "Pablo Picasso", "Michel-Ange"],
                correct: 1,
                explanation: "La Joconde a été peinte par Léonard de Vinci entre 1503 et 1519."
            },
            {
                type: "enigme",
                question: "Je suis né d'une mère, mais je ne suis pas un être vivant. J'ai des dents mais je ne mange pas. Qui suis-je ?",
                answers: ["Un peigne", "Une scie", "Un râteau", "Une fourchette"],
                correct: 1,
                explanation: "Une scie a des dents et est 'née' d'un arbre (sa mère)."
            }
        ],
        difficile: [
            {
                type: "qcm",
                question: "Quel est le seul pays à avoir quitté l'Union européenne ?",
                answers: ["Royaume-Uni", "Norvège", "Suisse", "Islande"],
                correct: 0,
                explanation: "Le Royaume-Uni a quitté l'UE le 31 janvier 2020 (Brexit)."
            }
        ],
        expert: [
            {
                type: "qcm",
                question: "Quelle est la phrase qui utilise toutes les lettres de l'alphabet ?",
                answers: ["Portez ce vieux whisky au juge blond qui fume", "Le vif zéphyr jubile sur les kumquats du clown gracieux", "Voyez le brick géant que j'examine près du wharf", "Toutes ces réponses"],
                correct: 3,
                explanation: "Ce sont tous des pangrammes, des phrases contenant toutes les lettres de l'alphabet."
            }
        ]
    },
    sciences: {
        facile: [
            {
                type: "qcm",
                question: "Quel est l'élément chimique le plus abondant dans l'univers ?",
                answers: ["Oxygène", "Carbone", "Hydrogène", "Azote"],
                correct: 2,
                explanation: "L'hydrogène constitue environ 75% de la masse baryonique de l'univers."
            }
        ],
        moyen: [
            {
                type: "vrai_faux",
                question: "Les humains utilisent seulement 10% de leur cerveau.",
                answers: ["Vrai", "Faux"],
                correct: 1,
                explanation: "C'est un mythe. Nous utilisons l'ensemble de notre cerveau, pas seulement 10%."
            }
        ],
        difficile: [
            {
                type: "qcm",
                question: "Quelle est la vitesse de la lumière dans le vide ?",
                answers: ["300 000 km/s", "150 000 km/s", "1 000 000 km/s", "299 792 458 m/s"],
                correct: 3,
                explanation: "La vitesse exacte est de 299 792 458 mètres par seconde."
            }
        ],
        expert: [
            {
                type: "qcm",
                question: "Qu'est-ce que le principe d'incertitude d'Heisenberg ?",
                answers: [
                    "On ne peut pas connaître simultanément la position et la vitesse d'une particule",
                    "L'énergie ne peut pas être créée ni détruite",
                    "La matière attire la matière",
                    "Le temps est relatif"
                ],
                correct: 0,
                explanation: "Le principe d'incertitude stipule qu'il est impossible de connaître avec précision à la fois la position et la quantité de mouvement d'une particule."
            }
        ]
    },
    histoire: {
        facile: [
            {
                type: "qcm",
                question: "En quelle année a eu lieu la Révolution française ?",
                answers: ["1789", "1799", "1776", "1804"],
                correct: 0,
                explanation: "La Révolution française a débuté en 1789 avec la prise de la Bastille."
            }
        ],
        moyen: [
            {
                type: "qcm",
                question: "Qui était le premier président des États-Unis ?",
                answers: ["Thomas Jefferson", "George Washington", "Abraham Lincoln", "Benjamin Franklin"],
                correct: 1,
                explanation: "George Washington a été le premier président des États-Unis de 1789 à 1797."
            }
        ],
        difficile: [
            {
                type: "vrai_faux",
                question: "Cléopâtre était égyptienne.",
                answers: ["Vrai", "Faux"],
                correct: 1,
                explanation: "Cléopâtre était d'origine grecque macédonienne, descendante de Ptolémée, général d'Alexandre le Grand."
            }
        ],
        expert: [
            {
                type: "qcm",
                question: "Quel traité a mis fin à la Première Guerre mondiale ?",
                answers: ["Traité de Versailles", "Traité de Paris", "Traité de Vienne", "Traité de Rome"],
                correct: 0,
                explanation: "Le Traité de Versailles a été signé le 28 juin 1919."
            }
        ]
    },
    geographie: {
        facile: [
            {
                type: "qcm",
                question: "Quel est le plus grand océan du monde ?",
                answers: ["Atlantique", "Indien", "Pacifique", "Arctique"],
                correct: 2,
                explanation: "L'océan Pacifique est le plus grand, couvrant environ 165 millions de km²."
            }
        ],
        moyen: [
            {
                type: "qcm",
                question: "Quel est le pays le plus peuplé du monde ?",
                answers: ["États-Unis", "Inde", "Chine", "Indonésie"],
                correct: 1,
                explanation: "L'Inde a dépassé la Chine en 2023 avec plus de 1,4 milliard d'habitants."
            }
        ],
        difficile: [
            {
                type: "qcm",
                question: "Quelle est la capitale de l'Australie ?",
                answers: ["Sydney", "Melbourne", "Canberra", "Perth"],
                correct: 2,
                explanation: "Canberra est la capitale de l'Australie depuis 1913, et non Sydney comme beaucoup le pensent."
            }
        ],
        expert: [
            {
                type: "qcm",
                question: "Quel pays a le plus de fuseaux horaires ?",
                answers: ["Russie", "États-Unis", "France", "Chine"],
                correct: 2,
                explanation: "La France a 12 fuseaux horaires grâce à ses territoires d'outre-mer."
            }
        ]
    },
    informatique: {
        facile: [
            {
                type: "qcm",
                question: "Quel langage est utilisé pour créer des pages web ?",
                answers: ["Python", "HTML", "Java", "C++"],
                correct: 1,
                explanation: "HTML (HyperText Markup Language) est le langage de base pour créer des pages web."
            }
        ],
        moyen: [
            {
                type: "vrai_faux",
                question: "Un octet est composé de 8 bits.",
                answers: ["Vrai", "Faux"],
                correct: 0,
                explanation: "Un octet (byte en anglais) est effectivement composé de 8 bits."
            }
        ],
        difficile: [
            {
                type: "qcm",
                question: "Qui a créé Linux ?",
                answers: ["Bill Gates", "Steve Jobs", "Linus Torvalds", "Mark Zuckerberg"],
                correct: 2,
                explanation: "Linus Torvalds a créé le noyau Linux en 1991."
            }
        ],
        expert: [
            {
                type: "qcm",
                question: "Qu'est-ce que le Big O notation ?",
                answers: [
                    "Une mesure de la complexité algorithmique",
                    "Une notation musicale",
                    "Un langage de programmation",
                    "Un type de base de données"
                ],
                correct: 0,
                explanation: "La notation Big O est utilisée pour décrire la performance ou la complexité d'un algorithme."
            }
        ]
    },
    cinema: {
        facile: [
            {
                type: "qcm",
                question: "Quel film a remporté le plus d'Oscars ?",
                answers: ["Titanic", "Ben-Hur", "Le Seigneur des Anneaux : Le Retour du Roi", "Tous ces films"],
                correct: 3,
                explanation: "Ces trois films ont remporté 11 Oscars chacun."
            }
        ],
        moyen: [
            {
                type: "qcm",
                question: "Qui a réalisé 'Inception' ?",
                answers: ["Steven Spielberg", "Christopher Nolan", "James Cameron", "Quentin Tarantino"],
                correct: 1,
                explanation: "Christopher Nolan a réalisé Inception en 2010."
            }
        ],
        difficile: [
            {
                type: "vrai_faux",
                question: "Le film 'Les Dents de la mer' a été tourné avec un vrai requin.",
                answers: ["Vrai", "Faux"],
                correct: 1,
                explanation: "Le requin était mécanique et s'appelait 'Bruce' sur le tournage."
            }
        ],
        expert: [
            {
                type: "qcm",
                question: "Quel est le premier film d'animation en couleur ?",
                answers: [
                    "Blanche-Neige et les Sept Nains",
                    "Fantasia",
                    "Le Voyage de Chihiro",
                    "Toy Story"
                ],
                correct: 0,
                explanation: "Blanche-Neige (1937) est le premier long-métrage d'animation en couleur."
            }
        ]
    },
    musique: {
        facile: [
            {
                type: "qcm",
                question: "Combien de notes y a-t-il dans une gamme musicale ?",
                answers: ["5", "7", "8", "12"],
                correct: 1,
                explanation: "Une gamme diatonique comporte 7 notes : Do, Ré, Mi, Fa, Sol, La, Si."
            }
        ],
        moyen: [
            {
                type: "qcm",
                question: "Quel instrument a 88 touches ?",
                answers: ["Orgue", "Piano", "Clavecin", "Synthétiseur"],
                correct: 1,
                explanation: "Un piano standard possède 88 touches (52 blanches et 36 noires)."
            }
        ],
        difficile: [
            {
                type: "vrai_faux",
                question: "Mozart a composé sa première symphonie à 4 ans.",
                answers: ["Vrai", "Faux"],
                correct: 1,
                explanation: "Mozart a composé sa première symphonie à 8 ans, pas à 4 ans."
            }
        ],
        expert: [
            {
                type: "qcm",
                question: "Qu'est-ce qu'un triton en musique ?",
                answers: [
                    "Un intervalle de trois tons",
                    "Un instrument de musique",
                    "Une note de musique",
                    "Un style musical"
                ],
                correct: 0,
                explanation: "Le triton est un intervalle de trois tons, aussi appelé quarte augmentée."
            }
        ]
    },
    sport: {
        facile: [
            {
                type: "qcm",
                question: "Combien de joueurs y a-t-il dans une équipe de football ?",
                answers: ["9", "10", "11", "12"],
                correct: 2,
                explanation: "Une équipe de football compte 11 joueurs sur le terrain."
            }
        ],
        moyen: [
            {
                type: "vrai_faux",
                question: "Les Jeux Olympiques ont lieu tous les 2 ans.",
                answers: ["Vrai", "Faux"],
                correct: 1,
                explanation: "Les Jeux Olympiques d'été et d'hiver alternent tous les 2 ans, mais chaque édition a lieu tous les 4 ans."
            }
        ],
        difficile: [
            {
                type: "qcm",
                question: "Quel pays a remporté le plus de médailles aux JO ?",
                answers: ["URSS", "Chine", "États-Unis", "Grande-Bretagne"],
                correct: 2,
                explanation: "Les États-Unis ont remporté le plus de médailles olympiques de l'histoire."
            }
        ],
        expert: [
            {
                type: "qcm",
                question: "Quel est le record du monde du 100m masculin ?",
                answers: ["9.58s", "9.69s", "9.79s", "9.63s"],
                correct: 0,
                explanation: "Usain Bolt détient le record du monde en 9.58 secondes depuis 2009."
            }
        ]
    },
    afrique: {
        facile: [
            {
                type: "qcm",
                question: "Quel est le plus grand pays d'Afrique ?",
                answers: ["Nigeria", "Algérie", "RDC", "Soudan"],
                correct: 1,
                explanation: "L'Algérie est le plus grand pays d'Afrique avec 2,38 millions de km²."
            }
        ],
        moyen: [
            {
                type: "qcm",
                question: "Combien de pays compte l'Afrique ?",
                answers: ["50", "54", "58", "47"],
                correct: 1,
                explanation: "L'Afrique compte 54 pays reconnus par l'ONU."
            }
        ],
        difficile: [
            {
                type: "vrai_faux",
                question: "L'Égypte est le pays le plus peuplé d'Afrique.",
                answers: ["Vrai", "Faux"],
                correct: 1,
                explanation: "Le Nigeria est le pays le plus peuplé d'Afrique avec plus de 220 millions d'habitants."
            }
        ],
        expert: [
            {
                type: "qcm",
                question: "Quel est le seul pays africain à n'avoir jamais été colonisé ?",
                answers: ["Éthiopie", "Liberia", "Égypte", "Maroc"],
                correct: 0,
                explanation: "L'Éthiopie (avec le Liberia) est l'un des seuls pays africains à n'avoir jamais été colonisé."
            }
        ]
    },
    rdc: {
        facile: [
            {
                type: "qcm",
                question: "Quelle est la capitale de la RDC ?",
                answers: ["Lubumbashi", "Kinshasa", "Goma", "Kisangani"],
                correct: 1,
                explanation: "Kinshasa est la capitale et la plus grande ville de la République Démocratique du Congo."
            }
        ],
        moyen: [
            {
                type: "qcm",
                question: "Quel fleuve traverse la RDC ?",
                answers: ["Nil", "Congo", "Niger", "Zambèze"],
                correct: 1,
                explanation: "Le fleuve Congo est le deuxième plus long fleuve d'Afrique après le Nil."
            }
        ],
        difficile: [
            {
                type: "vrai_faux",
                question: "La RDC est le plus grand pays d'Afrique.",
                answers: ["Vrai", "Faux"],
                correct: 1,
                explanation: "L'Algérie est le plus grand pays d'Afrique. La RDC est le deuxième."
            }
        ],
        expert: [
            {
                type: "qcm",
                question: "Quel est l'ancien nom de la RDC ?",
                answers: ["Congo-Brazzaville", "Zaïre", "Afrique-Équatoriale", "Katanga"],
                correct: 1,
                explanation: "La RDC s'appelait le Zaïre de 1971 à 1997 sous Mobutu."
            }
        ]
    },
    devinettes: {
        facile: [
            {
                type: "devinette",
                question: "Je suis grand quand je suis jeune et petit quand je suis vieux. Qui suis-je ?",
                answers: ["Une bougie", "Un arbre", "Un crayon", "Un bonhomme de neige"],
                correct: 0,
                explanation: "Une bougie fond et devient plus petite en brûlant."
            }
        ],
        moyen: [
            {
                type: "devinette",
                question: "Plus je sèche, plus je deviens mouillé. Qui suis-je ?",
                answers: ["Une serviette", "Un parapluie", "Une éponge", "Un chiffon"],
                correct: 0,
                explanation: "Une serviette devient mouillée en séchant quelque chose."
            }
        ],
        difficile: [
            {
                type: "devinette",
                question: "Qu'est-ce qui peut remplir une pièce entière sans prendre de place ?",
                answers: ["La lumière", "L'air", "L'odeur", "Le son"],
                correct: 0,
                explanation: "La lumière peut illuminer toute une pièce sans occuper d'espace physique."
            }
        ],
        expert: [
            {
                type: "devinette",
                question: "Je n'ai pas de bouche mais je peux manger, pas de jambes mais je peux marcher, pas de dents mais je peux mordre. Qui suis-je ?",
                answers: ["Un ordinateur", "Un livre", "Le temps", "Un virus"],
                correct: 3,
                explanation: "Un virus informatique peut 'manger' des données, 'marcher' dans le système et 'mordre' en causant des dégâts."
            }
        ]
    },
    enigmes: {
        facile: [
            {
                type: "enigme",
                question: "Un fermier a 17 vaches. Toutes meurent sauf 9. Combien en reste-t-il ?",
                answers: ["8", "9", "17", "0"],
                correct: 1,
                explanation: "Si toutes meurent sauf 9, il en reste 9."
            }
        ],
        moyen: [
            {
                type: "enigme",
                question: "Je suis toujours devant vous mais vous ne pouvez jamais me rattraper. Qui suis-je ?",
                answers: ["Votre ombre", "L'horizon", "Le futur", "Votre nez"],
                correct: 2,
                explanation: "Le futur est toujours devant nous mais nous ne pouvons jamais l'atteindre."
            }
        ],
        difficile: [
            {
                type: "enigme",
                question: "Si vous avez un cube de glace dans un verre d'eau et que la glace fond, que fait le niveau de l'eau ?",
                answers: ["Il monte", "Il descend", "Il reste le même", "Dépend de la température"],
                correct: 2,
                explanation: "Le niveau reste le même car la glace déplace exactement son poids en eau."
            }
        ],
        expert: [
            {
                type: "enigme",
                question: "Un homme regarde un portrait. Quelqu'un lui demande : 'Qui regardez-vous ?' Il répond : 'Je n'ai ni frère ni sœur, mais le père de cet homme est le fils de mon père.' Qui est sur le portrait ?",
                answers: ["Lui-même", "Son fils", "Son père", "Son neveu"],
                correct: 1,
                explanation: "Le fils de mon père = moi-même. Donc je suis le père de l'homme sur le portrait. C'est mon fils."
            }
        ]
    },
    questions_pieges: {
        facile: [
            {
                type: "piege",
                question: "Combien de mois ont 28 jours ?",
                answers: ["1", "2", "Tous", "Aucun"],
                correct: 2,
                explanation: "Tous les mois ont au moins 28 jours !"
            }
        ],
        moyen: [
            {
                type: "piege",
                question: "Si un avion s'écrase exactement à la frontière entre la France et l'Allemagne, où enterre-t-on les survivants ?",
                answers: ["En France", "En Allemagne", "On n'enterre pas les survivants", "Dans les deux pays"],
                correct: 2,
                explanation: "On n'enterre pas les survivants, car ils sont... vivants !"
            }
        ],
        difficile: [
            {
                type: "piege",
                question: "Quel mot est toujours mal orthographié dans le dictionnaire ?",
                answers: ["Orthographié", "Mal", "Toujours", "Aucun"],
                correct: 0,
                explanation: "Le mot 'mal' n'est pas toujours mal orthographié, mais 'orthographié' est toujours écrit de la même façon."
            }
        ],
        expert: [
            {
                type: "piege",
                question: "Si vous participez à une course et que vous dépassez le deuxième, à quelle position êtes-vous ?",
                answers: ["Premier", "Deuxième", "Troisième", "Dernier"],
                correct: 1,
                explanation: "Si vous dépassez le deuxième, vous prenez sa place. Vous êtes donc deuxième."
            }
        ]
    }
};

// Fonction pour obtenir des questions aléatoires
function getRandomQuestions(category, difficulty, count = 10) {
    try {
        // Vérifier si la catégorie et la difficulté existent
        if (!questionsDB[category] || !questionsDB[category][difficulty]) {
            // Fallback : utiliser des questions mélangées de toutes les catégories
            return getMixedQuestions(count);
        }
        
        const availableQuestions = questionsDB[category][difficulty];
        const shuffled = [...availableQuestions].sort(() => Math.random() - 0.5);
        
        // Si pas assez de questions, mélanger avec d'autres catégories
        if (shuffled.length < count) {
            const remaining = count - shuffled.length;
            const extraQuestions = getMixedQuestions(remaining);
            return [...shuffled, ...extraQuestions];
        }
        
        return shuffled.slice(0, count);
    } catch (error) {
        console.error('Erreur lors de la récupération des questions:', error);
        return getMixedQuestions(count);
    }
}

// Fonction pour obtenir des questions mélangées de toutes les catégories
function getMixedQuestions(count = 10) {
    const allQuestions = [];
    
    for (const category in questionsDB) {
        for (const difficulty in questionsDB[category]) {
            allQuestions.push(...questionsDB[category][difficulty]);
        }
    }
    
    const shuffled = allQuestions.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, count);
}
