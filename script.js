/* =========================================================
   APPLICATION DE PERSONNALITÉ
   SCRIPT COMPLET
========================================================= */


/* =========================================================
   QUESTIONS
========================================================= */

const QUESTIONS = {

    gouts: {
        nom: "Goûts & préférences",
        icon: "❤️",

        questions: [
            "Quel est mon plat préféré ?",
            "Quel est mon dessert préféré ?",
            "Quelle est ma couleur préférée ?",
            "Quel est mon animal préféré ?",
            "Quelle est ma boisson préférée ?",
            "Quel est mon fruit préféré ?",
            "Quel est mon légume préféré ?",
            "Quel est mon parfum de glace préféré ?",
            "Quel est mon bonbon préféré ?",
            "Quelle est ma pâtisserie préférée ?",
            "Quel est mon goût de chips préféré ?",
            "Quelle est ma saison préférée ?",
            "Quel est mon moment préféré de la journée ?",
            "Quelle est ma fête préférée ?",
            "Quel est mon magasin préféré ?",
            "Quel est mon vêtement préféré ?",
            "Quelle est ma fleur préférée ?",
            "Quel est mon endroit préféré pour manger ?",
            "Quel est mon petit-déjeuner préféré ?",
            "Quel est mon goûter préféré ?"
        ]
    },


    films: {
        nom: "Films, séries & musique",
        icon: "🎬",

        questions: [
            "Quel est mon film préféré ?",
            "Quelle est ma série préférée ?",
            "Quel est mon personnage de film préféré ?",
            "Quel est mon personnage de série préféré ?",
            "Quel est mon dessin animé préféré ?",
            "Quel est mon chanteur préféré ?",
            "Quelle est ma chanteuse préférée ?",
            "Quel est mon groupe de musique préféré ?",
            "Quelle est ma chanson préférée ?",
            "Quel est mon style musical préféré ?",
            "Quelle chanson pourrais-je écouter en boucle ?",
            "Quel est mon film que je pourrais revoir plusieurs fois ?",
            "Quel est mon acteur préféré ?",
            "Quelle est mon actrice préférée ?",
            "Quel est mon héros préféré ?",
            "Quel est mon méchant préféré ?",
            "Quel est mon film d'animation préféré ?",
            "Quel est mon concert rêvé ?",
            "Quel artiste aimerais-je rencontrer ?",
            "Quelle musique me met toujours de bonne humeur ?"
        ]
    },


    sports: {
        nom: "Sports & loisirs",
        icon: "🏀",

        questions: [
            "Quel est mon sport préféré ?",
            "Quelle est mon équipe de sport préférée ?",
            "Quel est mon joueur préféré ?",
            "Quel sport aimerais-je essayer ?",
            "Quel sport je regarde le plus ?",
            "Quelle est mon activité préférée pendant mon temps libre ?",
            "Quel est mon jeu préféré ?",
            "Quel est mon jeu vidéo préféré ?",
            "Quelle activité pourrais-je faire pendant des heures ?",
            "Quel est mon loisir créatif préféré ?",
            "Est-ce que je préfère jouer seul ou en équipe ?",
            "Quel sport aimerais-je pratiquer plus souvent ?",
            "Quelle activité me détend le plus ?",
            "Quelle activité me fait le plus rire ?",
            "Quel serait mon loisir idéal ?"
        ]
    },


    voyages: {
        nom: "Voyages & rêves",
        icon: "🌍",

        questions: [
            "Quel pays aimerais-je visiter ?",
            "Quelle ville aimerais-je découvrir ?",
            "Quelle est ma destination de rêve ?",
            "Préférerais-je la mer ou la montagne ?",
            "Quel endroit aimerais-je visiter en premier ?",
            "Avec qui aimerais-je voyager ?",
            "Quel serait mon voyage idéal ?",
            "Quel monument aimerais-je voir ?",
            "Dans quel pays pourrais-je vivre ?",
            "Quel endroit me ferait rêver ?",
            "Préférerais-je voyager en avion ou en voiture ?",
            "Quel type de vacances est-ce que je préfère ?",
            "Quel souvenir aimerais-je rapporter d'un voyage ?",
            "Quelle aventure aimerais-je vivre ?",
            "Quel est mon plus grand rêve de voyage ?"
        ]
    },


    personnalite: {
        nom: "Personnalité & habitudes",
        icon: "🧸",

        questions: [
            "Suis-je plutôt du matin ou du soir ?",
            "Suis-je plutôt timide ou extraverti(e) ?",
            "Quelle est ma plus grande qualité ?",
            "Quel est mon plus gros défaut ?",
            "Qu'est-ce qui me met facilement de bonne humeur ?",
            "Qu'est-ce qui m'énerve le plus ?",
            "Quelle est mon habitude la plus étrange ?",
            "Est-ce que je suis plutôt organisé(e) ou désordonné(e) ?",
            "Est-ce que je préfère rester chez moi ou sortir ?",
            "Est-ce que je suis plutôt calme ou énergique ?",
            "Quelle est ma plus grande peur ?",
            "Qu'est-ce qui me fait le plus rire ?",
            "Est-ce que je suis plutôt sérieux(se) ou drôle ?",
            "Est-ce que je préfère parler ou écouter ?",
            "Est-ce que je suis plutôt patient(e) ou impatient(e) ?",
            "Quelle chose est-ce que je fais tous les jours ?",
            "Qu'est-ce que je ne pourrais jamais abandonner ?",
            "Quelle est ma plus grande motivation ?",
            "Quel trait de caractère me décrit le mieux ?",
            "Comment réagis-je quand je suis stressé(e) ?"
        ]
    },


    souvenirs: {
        nom: "Souvenirs, rêves & questions amusantes",
        icon: "💭",

        questions: [
            "Quel est mon meilleur souvenir ?",
            "Quel était mon jeu préféré quand j'étais petit(e) ?",
            "Quel était mon dessin animé préféré enfant ?",
            "Quelle était ma matière préférée à l'école ?",
            "Quel était mon rêve quand j'étais petit(e) ?",
            "Quelle est la chose la plus drôle qui me soit arrivée ?",
            "Quel super-pouvoir aimerais-je avoir ?",
            "Si je pouvais rencontrer quelqu'un, qui choisirais-je ?",
            "Si je gagnais beaucoup d'argent, que ferais-je en premier ?",
            "Si je pouvais changer une chose dans le monde, laquelle ?"
        ]
    }

};


/* =========================================================
   ÉTAT DE L'APPLICATION
========================================================= */

let etat = {

    categorieActuelle: null,

    questionsSelectionnees: [],

    reponses: {},

    questionnaire: null,

    quiz: null

};


/* =========================================================
   INITIALISATION
========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    initialiserMenu();

    initialiserBoutons();

    chargerProfil();

    afficherQuestionnaires();

    afficherPage("accueil");

});


/* =========================================================
   NAVIGATION
========================================================= */

function afficherPage(id) {

    document.querySelectorAll(".page").forEach(page => {

        page.style.display = "none";

    });


    const page = document.getElementById(`page-${id}`);

    if (!page) {

        console.warn("Page introuvable :", id);

        return;

    }


    page.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });


    fermerMenu();


    if (id === "questionnaires") {

        afficherQuestionnaires();

    }


    if (id === "statistiques") {

        afficherStatistiques();

    }


    if (id === "profil") {

        chargerProfil();

    }

}


/* =========================================================
   NAVIGATION MENU
========================================================= */

function navigationMenu(page) {

    afficherPage(page);

}


/* =========================================================
   MENU
========================================================= */

function initialiserMenu() {

    const boutonMenu =
        document.getElementById("bouton-menu");

    const boutonFermer =
        document.getElementById("bouton-fermer-menu");

    const overlay =
        document.getElementById("overlay-menu");


    if (boutonMenu) {

        boutonMenu.addEventListener("click", ouvrirMenu);

    }


    if (boutonFermer) {

        boutonFermer.addEventListener(
            "click",
            fermerMenu
        );

    }


    if (overlay) {

        overlay.addEventListener(
            "click",
            fermerMenu
        );

    }

}


function ouvrirMenu() {

    const menu =
        document.getElementById("menu-lateral");

    const overlay =
        document.getElementById("overlay-menu");

    const bouton =
        document.getElementById("bouton-menu");


    menu?.classList.add("menu-ouvert");

    overlay?.classList.add("menu-ouvert");

    bouton?.setAttribute(
        "aria-expanded",
        "true"
    );

}


function fermerMenu() {

    const menu =
        document.getElementById("menu-lateral");

    const overlay =
        document.getElementById("overlay-menu");

    const bouton =
        document.getElementById("bouton-menu");


    menu?.classList.remove("menu-ouvert");

    overlay?.classList.remove("menu-ouvert");

    bouton?.setAttribute(
        "aria-expanded",
        "false"
    );

}


/* =========================================================
   CRÉATION D'UN QUESTIONNAIRE
========================================================= */

function nouveauQuestionnaire() {

    etat = {

        categorieActuelle: null,

        questionsSelectionnees: [],

        reponses: {},

        questionnaire: null,

        quiz: null

    };


    document.getElementById(
        "titre-questionnaire"
    ).value = "";

    document.getElementById(
        "description-questionnaire"
    ).value = "";


    document.getElementById(
        "etape-categories"
    ).style.display = "block";


    document.getElementById(
        "etape-questions"
    ).style.display = "none";


    document.getElementById(
        "etape-reponses"
    ).style.display = "none";


    document.getElementById(
        "actions-creation"
    ).style.display = "none";


    afficherPage("creer");

}


/* =========================================================
   OUVRIR CATÉGORIE
========================================================= */

function ouvrirCategorie(categorie) {

    if (!QUESTIONS[categorie]) {

        console.error(
            "Catégorie inconnue :",
            categorie
        );

        return;

    }


    etat.categorieActuelle = categorie;


    const data = QUESTIONS[categorie];


    document.getElementById(
        "etape-categories"
    ).style.display = "none";


    document.getElementById(
        "etape-questions"
    ).style.display = "block";


    document.getElementById(
        "etape-reponses"
    ).style.display = "none";


    document.getElementById(
        "actions-creation"
    ).style.display = "none";


    document.getElementById(
        "categorie-actuelle-icon"
    ).textContent = data.icon;


    document.getElementById(
        "categorie-actuelle-titre"
    ).textContent = data.nom;


    afficherQuestionsCategorie();


    mettreAJourCompteurs();

}


/* =========================================================
   AFFICHER LES QUESTIONS
========================================================= */

function afficherQuestionsCategorie() {

    const container =
        document.getElementById(
            "liste-questions-categorie"
        );


    container.innerHTML = "";


    const categorie =
        QUESTIONS[etat.categorieActuelle];


    categorie.questions.forEach(
        (question, index) => {

            const id =
                `${etat.categorieActuelle}-${index}`;


            const selectionnee =
                etat.questionsSelectionnees
                    .some(q => q.id === id);


            const div =
                document.createElement("div");


            div.className =
                "question-selection" +
                (selectionnee
                    ? " selectionnee"
                    : "");


            div.dataset.id = id;


            div.innerHTML = `

                <input
                    type="checkbox"
                    ${selectionnee ? "checked" : ""}
                >

                <span class="question-checkbox">
                    ${selectionnee ? "✓" : ""}
                </span>

                <span class="question-numero">
                    ${index + 1}.
                </span>

                <span class="question-texte">
                    ${echapperHTML(question)}
                </span>

            `;


            div.addEventListener(
                "click",
                () => {

                    basculerQuestion(
                        id,
                        question,
                        etat.categorieActuelle,
                        index
                    );

                }
            );


            container.appendChild(div);

        }
    );

}


/* =========================================================
   SÉLECTIONNER / DÉSÉLECTIONNER UNE QUESTION
========================================================= */

function basculerQuestion(
    id,
    texte,
    categorie,
    index
) {

    const position =
        etat.questionsSelectionnees
            .findIndex(q => q.id === id);


    if (position >= 0) {

        etat.questionsSelectionnees
            .splice(position, 1);


        delete etat.reponses[id];

    }

    else {

        etat.questionsSelectionnees.push({

            id,

            texte,

            categorie,

            index

        });

    }


    afficherQuestionsCategorie();

    mettreAJourCompteurs();

}


/* =========================================================
   TOUT SÉLECTIONNER
========================================================= */

function selectionnerToutesQuestions() {

    const categorie =
        QUESTIONS[etat.categorieActuelle];


    const toutesSelectionnees =
        categorie.questions.every(
            (_, index) =>
                etat.questionsSelectionnees.some(
                    q =>
                        q.id ===
                        `${etat.categorieActuelle}-${index}`
                )
        );


    if (toutesSelectionnees) {

        etat.questionsSelectionnees =
            etat.questionsSelectionnees.filter(
                q =>
                    q.categorie !==
                    etat.categorieActuelle
            );


        categorie.questions.forEach(
            (_, index) => {

                delete etat.reponses[
                    `${etat.categorieActuelle}-${index}`
                ];

            }
        );

    }

    else {

        categorie.questions.forEach(
            (question, index) => {

                const id =
                    `${etat.categorieActuelle}-${index}`;


                if (
                    !etat.questionsSelectionnees
                        .some(q => q.id === id)
                ) {

                    etat.questionsSelectionnees
                        .push({

                            id,

                            texte: question,

                            categorie:
                                etat.categorieActuelle,

                            index

                        });

                }

            }
        );

    }


    afficherQuestionsCategorie();

    mettreAJourCompteurs();

}


/* =========================================================
   COMPTEURS
========================================================= */

function mettreAJourCompteurs() {

    const total =
        etat.questionsSelectionnees.length;


    const compteur =
        document.getElementById(
            "compteur-selection"
        );


    if (compteur) {

        compteur.textContent = total;

    }


    const compteurCategorie =
        document.getElementById(
            "categorie-actuelle-compteur"
        );


    if (compteurCategorie) {

        const nombre =
            etat.questionsSelectionnees
                .filter(
                    q =>
                        q.categorie ===
                        etat.categorieActuelle
                )
                .length;


        compteurCategorie.textContent =
            `${nombre} question${nombre > 1 ? "s" : ""} sélectionnée${nombre > 1 ? "s" : ""}`;

    }

}


/* =========================================================
   RETOUR CATÉGORIES
========================================================= */

function retourCategories() {

    document.getElementById(
        "etape-categories"
    ).style.display = "block";


    document.getElementById(
        "etape-questions"
    ).style.display = "none";


    document.getElementById(
        "etape-reponses"
    ).style.display = "none";


    document.getElementById(
        "actions-creation"
    ).style.display = "none";

}


/* =========================================================
   PASSER AUX RÉPONSES
========================================================= */

function passerAuxReponses() {

    if (
        etat.questionsSelectionnees.length === 0
    ) {

        alert(
            "⚠️ Sélectionne au moins une question."
        );

        return;

    }


    document.getElementById(
        "etape-categories"
    ).style.display = "none";


    document.getElementById(
        "etape-questions"
    ).style.display = "none";


    document.getElementById(
        "etape-reponses"
    ).style.display = "block";


    document.getElementById(
        "actions-creation"
    ).style.display = "none";


    afficherQuestionsReponses();


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}


/* =========================================================
   AFFICHER LES CHAMPS DE RÉPONSES
========================================================= */

function afficherQuestionsReponses() {

    const container =
        document.getElementById(
            "questions-reponses"
        );


    container.innerHTML = "";


    etat.questionsSelectionnees
        .forEach((question, index) => {

            const card =
                document.createElement("div");


            card.className =
                "question-reponse-card";


            const ancienneReponse =
                etat.reponses[question.id] || "";


            const categorie =
                QUESTIONS[question.categorie];


            card.innerHTML = `

                <div class="question-reponse-header">

                    <span>
                        ${categorie?.icon || "❓"}
                    </span>

                    <strong>
                        Question ${index + 1}
                    </strong>

                </div>

                <h3>
                    ${echapperHTML(question.texte)}
                </h3>

                <label
                    for="reponse-${question.id}"
                >
                    ✏️ Ta réponse
                </label>

                <input
                    type="text"
                    id="reponse-${question.id}"
                    class="champ-vraie-reponse"
                    data-question-id="${question.id}"
                    value="${echapperAttribut(ancienneReponse)}"
                    placeholder="Écris ta vraie réponse..."
                    autocomplete="off"
                >

            `;


            container.appendChild(card);

        });


    document
        .querySelectorAll(".champ-vraie-reponse")
        .forEach(input => {

            input.addEventListener(
                "input",
                () => {

                    etat.reponses[
                        input.dataset.questionId
                    ] = input.value;

                }
            );

        });

}


/* =========================================================
   RETOUR QUESTIONS
========================================================= */

function retourQuestions() {

    document.getElementById(
        "etape-reponses"
    ).style.display = "none";


    document.getElementById(
        "etape-questions"
    ).style.display = "block";


    document.getElementById(
        "actions-creation"
    ).style.display = "none";


    afficherQuestionsCategorie();

}


/* =========================================================
   CONSTRUIRE LE QUESTIONNAIRE
========================================================= */

function construireQuestionnaire() {

    const titre =
        document.getElementById(
            "titre-questionnaire"
        ).value.trim();


    const description =
        document.getElementById(
            "description-questionnaire"
        ).value.trim();


    if (!titre) {

        alert(
            "⚠️ Donne un nom à ton questionnaire."
        );

        return null;

    }


    if (
        etat.questionsSelectionnees.length === 0
    ) {

        alert(
            "⚠️ Sélectionne au moins une question."
        );

        return null;

    }


    const reponsesManquantes =
        etat.questionsSelectionnees.filter(
            q =>
                !etat.reponses[q.id] ||
                !etat.reponses[q.id].trim()
        );


    if (reponsesManquantes.length > 0) {

        alert(
            `⚠️ Il manque ${reponsesManquantes.length} réponse(s).`
        );

        return null;

    }


    return {

        id:
            "q_" +
            Date.now(),

        code:
            genererCode(),

        titre,

        description:
            description ||
            "Découvre qui me connaît vraiment !",

        questions:
            etat.questionsSelectionnees.map(
                q => ({

                    id: q.id,

                    texte: q.texte,

                    categorie:
                        q.categorie,

                    reponse:
                        etat.reponses[q.id].trim()

                })
            ),

        participants: [],

        date:
            new Date().toISOString()

    };

}


/* =========================================================
   PRÉVISUALISATION
========================================================= */

function passerAPreview() {

    const questionnaire =
        construireQuestionnaire();


    if (!questionnaire) {

        return;

    }


    etat.questionnaire =
        questionnaire;


    document.getElementById(
        "apercu-titre"
    ).textContent =
        questionnaire.titre;


    document.getElementById(
        "apercu-description"
    ).textContent =
        questionnaire.description;


    const container =
        document.getElementById(
            "apercu-questions"
        );


    container.innerHTML = "";


    questionnaire.questions
        .forEach((question, index) => {

            const div =
                document.createElement("div");


            div.className =
                "apercu-question";


            div.innerHTML = `

                <div class="apercu-question-numero">
                    Question ${index + 1}
                </div>

                <strong>
                    ${echapperHTML(question.texte)}
                </strong>

                <div class="apercu-fausse-reponse">
                    ✏️ Réponse libre
                </div>

            `;


            container.appendChild(div);

        });


    afficherPage("apercu");

}


/* =========================================================
   RETOUR CRÉATION
========================================================= */

function retourCreation() {

    afficherPage("creer");


    document.getElementById(
        "etape-categories"
    ).style.display = "none";


    document.getElementById(
        "etape-questions"
    ).style.display = "none";


    document.getElementById(
        "etape-reponses"
    ).style.display = "block";


    document.getElementById(
        "actions-creation"
    ).style.display = "none";


    afficherQuestionsReponses();

}


/* =========================================================
   PUBLICATION
========================================================= */

function publierQuestionnaire() {

    const questionnaire =
        etat.questionnaire ||
        construireQuestionnaire();


    if (!questionnaire) {

        return;

    }


    etat.questionnaire =
        questionnaire;


    const questionnaires =
        recupererQuestionnaires();


    questionnaires.push(questionnaire);


    sauvegarderQuestionnaires(
        questionnaires
    );


    afficherPublication(
        questionnaire
    );

}


/* =========================================================
   AFFICHER PUBLICATION
========================================================= */

function afficherPublication(questionnaire) {

    document.getElementById(
        "publication-titre"
    ).textContent =
        questionnaire.titre;


    document.getElementById(
        "publication-description"
    ).textContent =
        questionnaire.description;


    document.getElementById(
        "publication-code"
    ).textContent =
        questionnaire.code;


    const lien =
        creerLienQuestionnaire(
            questionnaire.code
        );


    document.getElementById(
        "lien-questionnaire"
    ).value = lien;


    const qr =
        document.getElementById(
            "qr-code"
        );


    qr.innerHTML = "";


    if (typeof QRCode !== "undefined") {

        new QRCode(qr, {

            text: lien,

            width: 200,

            height: 200

        });

    }


    afficherPage("publie");

}


/* =========================================================
   GÉNÉRER UN CODE
========================================================= */

function genererCode() {

    const caracteres =
        "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";


    let code = "";


    for (let i = 0; i < 6; i++) {

        code +=
            caracteres[
                Math.floor(
                    Math.random() *
                    caracteres.length
                )
            ];

    }


    const existe =
        recupererQuestionnaires()
            .some(q => q.code === code);


    return existe
        ? genererCode()
        : code;

}


/* =========================================================
   LIEN
========================================================= */

function creerLienQuestionnaire(code) {

    const url =
        new URL(
            window.location.href
        );


    url.searchParams.set(
        "quiz",
        code
    );


    return url.toString();

}


/* =========================================================
   REJOINDRE
========================================================= */

function rejoindreQuestionnaire() {

    const input =
        document.getElementById(
            "code-questionnaire"
        );


    const erreur =
        document.getElementById(
            "erreur-code"
        );


    const code =
        input.value
            .trim()
            .toUpperCase();


    erreur.textContent = "";


    if (!code) {

        erreur.textContent =
            "⚠️ Entre un code.";

        return;

    }


    const questionnaires =
        recupererQuestionnaires();


    const questionnaire =
        questionnaires.find(
            q => q.code === code
        );


    if (!questionnaire) {

        erreur.textContent =
            "❌ Questionnaire introuvable.";

        return;

    }


    demarrerQuiz(questionnaire);

}


/* =========================================================
   DÉMARRER LE QUIZ
========================================================= */

function demarrerQuiz(questionnaire) {

    etat.quiz = {

        questionnaire,

        index: 0,

        reponses: {}

    };


    afficherPage("repondre");

    afficherQuestionQuiz();

}


/* =========================================================
   AFFICHER QUESTION DU QUIZ
========================================================= */

function afficherQuestionQuiz() {

    const quiz =
        etat.quiz;


    if (!quiz) return;


    const questions =
        quiz.questionnaire.questions;


    const question =
        questions[quiz.index];


    document.getElementById(
        "progression-question"
    ).textContent =
        `Question ${quiz.index + 1} / ${questions.length}`;


    document.getElementById(
        "nom-questionnaire"
    ).textContent =
        quiz.questionnaire.titre;


    document.getElementById(
        "question-texte"
    ).textContent =
        question.texte;


    const categorie =
        QUESTIONS[question.categorie];


    document.getElementById(
        "quiz-categorie"
    ).textContent =
        categorie?.icon || "❓";


    const container =
        document.getElementById(
            "reponses"
        );


    container.innerHTML = "";


    const ancienneReponse =
        quiz.reponses[question.id] || "";


    const wrapper =
        document.createElement("div");


    wrapper.className =
        "reponse-libre";


    wrapper.innerHTML = `

        <input
            type="text"
            id="reponse-joueur"
            placeholder="Écris ta réponse..."
            value="${echapperAttribut(ancienneReponse)}"
            autocomplete="off"
        >

    `;


    container.appendChild(wrapper);


    const input =
        document.getElementById(
            "reponse-joueur"
        );


    input.addEventListener(
        "input",
        () => {

            quiz.reponses[
                question.id
            ] = input.value;

        }
    );


    document.getElementById(
        "bouton-question-precedente"
    ).disabled =
        quiz.index === 0;


    document.getElementById(
        "bouton-question-suivante"
    ).textContent =
        quiz.index === questions.length - 1
            ? "🏆 Terminer"
            : "Suivante →";


    setTimeout(() => {

        input.focus();

    }, 50);

}


/* =========================================================
   QUESTION PRÉCÉDENTE
========================================================= */

function questionPrecedente() {

    if (!etat.quiz) return;


    sauvegarderReponseActuelle();


    if (etat.quiz.index > 0) {

        etat.quiz.index--;

        afficherQuestionQuiz();

    }

}


/* =========================================================
   QUESTION SUIVANTE
========================================================= */

function questionSuivante() {

    if (!etat.quiz) return;


    sauvegarderReponseActuelle();


    if (
        etat.quiz.index <
        etat.quiz.questionnaire.questions.length - 1
    ) {

        etat.quiz.index++;

        afficherQuestionQuiz();

    }

    else {

        terminerQuiz();

    }

}


/* =========================================================
   SAUVEGARDER LA RÉPONSE ACTUELLE
========================================================= */

function sauvegarderReponseActuelle() {

    const input =
        document.getElementById(
            "reponse-joueur"
        );


    if (
        !input ||
        !etat.quiz
    ) {

        return;

    }


    const question =
        etat.quiz.questionnaire
            .questions[etat.quiz.index];


    etat.quiz.reponses[
        question.id
    ] = input.value.trim();

}


/* =========================================================
   TERMINER LE QUIZ
========================================================= */

function terminerQuiz() {

    sauvegarderReponseActuelle();


    const quiz =
        etat.quiz;


    const questions =
        quiz.questionnaire.questions;


    let bonnes = 0;


    const details = [];


    questions.forEach(question => {

        const reponseJoueur =
            (quiz.reponses[question.id] || "")
                .trim();


        const vraieReponse =
            question.reponse.trim();


        const correct =
            comparerReponses(
                reponseJoueur,
                vraieReponse
            );


        if (correct) {

            bonnes++;

        }


        details.push({

            question:
                question.texte,

            joueur:
                reponseJoueur,

            vraie:
                vraieReponse,

            correct

        });

    });


    const total =
        questions.length;


    const pourcentage =
        total > 0
            ? Math.round(
                (bonnes / total) * 100
            )
            : 0;


    enregistrerParticipant(
        quiz.questionnaire.code,
        bonnes,
        total,
        pourcentage
    );


    afficherResultat(
        bonnes,
        total,
        pourcentage,
        details
    );

}


/* =========================================================
   COMPARER LES RÉPONSES
========================================================= */

function comparerReponses(
    reponse1,
    reponse2
) {

    const normaliser = texte => {

        return texte
            .toLowerCase()
            .normalize("NFD")
            .replace(
                /[\u0300-\u036f]/g,
                ""
            )
            .replace(
                /[^a-z0-9\s]/g,
                ""
            )
            .replace(
                /\s+/g,
                " "
            )
            .trim();

    };


    const a =
        normaliser(reponse1);


    const b =
        normaliser(reponse2);


    if (!a || !b) {

        return false;

    }


    if (a === b) {

        return true;

    }


    const motsA =
        new Set(a.split(" "));


    const motsB =
        new Set(b.split(" "));


    let communs = 0;


    motsA.forEach(mot => {

        if (motsB.has(mot)) {

            communs++;

        }

    });


    const total =
        Math.max(
            motsA.size,
            motsB.size
        );


    return total > 0 &&
        communs / total >= 0.7;

}


/* =========================================================
   AFFICHER RÉSULTAT
========================================================= */

function afficherResultat(
    bonnes,
    total,
    pourcentage,
    details
) {

    document.getElementById(
        "score-pourcentage"
    ).textContent =
        `${pourcentage} %`;


    document.getElementById(
        "score-fraction"
    ).textContent =
        `${bonnes} / ${total}`;


    document.getElementById(
        "bonnes-reponses"
    ).textContent =
        bonnes;


    document.getElementById(
        "mauvaises-reponses"
    ).textContent =
        total - bonnes;


    let message;


    if (pourcentage === 100) {

        message =
            "🎉 Incroyable ! Tu connais cette personne par cœur !";

    }

    else if (pourcentage >= 80) {

        message =
            "💜 Excellent ! Tu la connais vraiment très bien !";

    }

    else if (pourcentage >= 60) {

        message =
            "😊 Pas mal du tout ! Tu la connais plutôt bien !";

    }

    else if (pourcentage >= 40) {

        message =
            "🙂 Tu as encore quelques choses à découvrir !";

    }

    else {

        message =
            "😅 Il va falloir mieux apprendre à la connaître !";

    }


    document.getElementById(
        "message-resultat"
    ).textContent =
        message;


    const container =
        document.getElementById(
            "liste-resultats"
        );


    container.innerHTML = "";


    details.forEach(detail => {

        const div =
            document.createElement("div");


        div.className =
            "resultat-question";


        div.innerHTML = `

            <span>
                ${detail.correct ? "✅" : "❌"}
            </span>

            <div>

                <strong>
                    ${echapperHTML(detail.question)}
                </strong>

                <p>
                    Ta réponse :
                    ${echapperHTML(
                        detail.joueur || "Aucune réponse"
                    )}
                </p>

                ${
                    !detail.correct
                        ? `
                        <p>
                            Bonne réponse :
                            ${echapperHTML(detail.vraie)}
                        </p>
                        `
                        : ""
                }

            </div>

        `;


        container.appendChild(div);

    });


    afficherPage("resultat");

}


/* =========================================================
   STOCKAGE QUESTIONNAIRES
========================================================= */

function recupererQuestionnaires() {

    try {

        return JSON.parse(
            localStorage.getItem(
                "mesQuestionnaires"
            )
        ) || [];

    }

    catch {

        return [];

    }

}


function sauvegarderQuestionnaires(
    questionnaires
) {

    localStorage.setItem(
        "mesQuestionnaires",
        JSON.stringify(questionnaires)
    );

}


/* =========================================================
   MES QUESTIONNAIRES
========================================================= */

function afficherQuestionnaires() {

    const container =
        document.getElementById(
            "liste-mes-questionnaires"
        );


    if (!container) return;


    const questionnaires =
        recupererQuestionnaires();


    if (questionnaires.length === 0) {

        container.innerHTML = `

            <div class="aucun-element">

                <span>📝</span>

                <h2>
                    Aucun questionnaire
                </h2>

                <p>
                    Tu n'as pas encore créé
                    de questionnaire.
                </p>

                <button
                    type="button"
                    class="btn btn-primary"
                    onclick="nouveauQuestionnaire()"
                >
                    ✏️ Créer mon premier questionnaire
                </button>

            </div>

        `;

        return;

    }


    container.innerHTML = "";


    questionnaires.forEach(questionnaire => {

        const carte =
            document.createElement("div");


        carte.className =
            "carte-questionnaire";


        carte.innerHTML = `

            <div class="carte-questionnaire-icon">
                🧠
            </div>

            <div class="carte-questionnaire-info">

                <h2>
                    ${echapperHTML(questionnaire.titre)}
                </h2>

                <p>
                    ${echapperHTML(questionnaire.description)}
                </p>

                <span>
                    ${questionnaire.questions.length}
                    question(s)
                    • Code :
                    <strong>
                        ${questionnaire.code}
                    </strong>
                </span>

            </div>

            <div class="carte-questionnaire-actions">

                <button
                    type="button"
                    onclick="lancerQuestionnaire('${questionnaire.code}')"
                >
                    👀 Voir
                </button>

                <button
                    type="button"
                    onclick="supprimerQuestionnaire('${questionnaire.id}')"
                >
                    🗑️
                </button>

            </div>

        `;


        container.appendChild(carte);

    });

}


/* =========================================================
   LANCER QUESTIONNAIRE
========================================================= */

function lancerQuestionnaire(code) {

    const questionnaire =
        recupererQuestionnaires()
            .find(q => q.code === code);


    if (!questionnaire) return;


    afficherPublication(
        questionnaire
    );

}


/* =========================================================
   SUPPRIMER QUESTIONNAIRE
========================================================= */

function supprimerQuestionnaire(id) {

    if (
        !confirm(
            "Supprimer ce questionnaire ?"
        )
    ) {

        return;

    }


    const questionnaires =
        recupererQuestionnaires()
            .filter(q => q.id !== id);


    sauvegarderQuestionnaires(
        questionnaires
    );


    afficherQuestionnaires();

}


/* =========================================================
   PARTICIPANTS
========================================================= */

function enregistrerParticipant(
    code,
    bonnes,
    total,
    pourcentage
) {

    const questionnaires =
        recupererQuestionnaires();


    const questionnaire =
        questionnaires.find(
            q => q.code === code
        );


    if (!questionnaire) return;


    if (!questionnaire.participants) {

        questionnaire.participants = [];

    }


    questionnaire.participants.push({

        nom:
            "Participant",

        bonnes,

        total,

        pourcentage,

        date:
            new Date().toISOString()

    });


    sauvegarderQuestionnaires(
        questionnaires
    );

}


/* =========================================================
   STATISTIQUES
========================================================= */

function afficherStatistiques() {

    const questionnaires =
        recupererQuestionnaires();


    const participants =
        questionnaires.flatMap(
            q => q.participants || []
        );


    const total =
        participants.length;


    const moyenne =
        total
            ? Math.round(
                participants.reduce(
                    (s, p) =>
                        s + p.pourcentage,
                    0
                ) / total
            )
            : 0;


    const meilleur =
        total
            ? Math.max(
                ...participants.map(
                    p => p.pourcentage
                )
            )
            : 0;


    document.getElementById(
        "total-participants"
    ).textContent =
        total;


    document.getElementById(
        "score-moyen"
    ).textContent =
        `${moyenne} %`;


    document.getElementById(
        "meilleur-score"
    ).textContent =
        `${meilleur} %`;


    const liste =
        document.getElementById(
            "liste-classement"
        );


    if (!participants.length) {

        liste.innerHTML = `

            <div class="aucun-element">

                <span>🏆</span>

                <h2>
                    Pas encore de participants
                </h2>

                <p>
                    Partage ton questionnaire
                    pour commencer.
                </p>

            </div>

        `;

        return;

    }


    participants.sort(
        (a, b) =>
            b.pourcentage -
            a.pourcentage
    );


    liste.innerHTML =
        participants.map(
            (p, index) => `

                <div class="resultat-question">

                    <span>
                        ${
                            index === 0
                                ? "🥇"
                                : index === 1
                                    ? "🥈"
                                    : index === 2
                                        ? "🥉"
                                        : "🏆"
                        }
                    </span>

                    <div>

                        <strong>
                            ${p.nom}
                        </strong>

                        <p>
                            ${p.bonnes} / ${p.total}
                            bonnes réponses —
                            ${p.pourcentage} %
                        </p>

                    </div>

                </div>

            `
        )
        .join("");

}


/* =========================================================
   PROFIL
========================================================= */

function chargerProfil() {

    const profil =
        JSON.parse(
            localStorage.getItem(
                "profil"
            )
        ) || {};


    const pseudo =
        document.getElementById(
            "pseudo"
        );


    const description =
        document.getElementById(
            "description-profil"
        );


    if (pseudo) {

        pseudo.value =
            profil.pseudo || "";

    }


    if (description) {

        description.value =
            profil.description || "";

    }


    const questionnaires =
        recupererQuestionnaires();


    const participants =
        questionnaires.reduce(
            (
                total,
                q
            ) =>
                total +
                (q.participants?.length || 0),
            0
        );


    const qElement =
        document.getElementById(
            "profil-questionnaires"
        );


    const pElement =
        document.getElementById(
            "profil-participants"
        );


    if (qElement) {

        qElement.textContent =
            questionnaires.length;

    }


    if (pElement) {

        pElement.textContent =
            participants;

    }

}


function sauvegarderProfil() {

    const pseudo =
        document.getElementById(
            "pseudo"
        ).value.trim();


    const description =
        document.getElementById(
            "description-profil"
        ).value.trim();


    localStorage.setItem(
        "profil",
        JSON.stringify({

            pseudo,

            description

        })
    );


    alert(
        "💜 Profil sauvegardé !"
    );

}


/* =========================================================
   BOUTONS
========================================================= */

function initialiserBoutons() {

    document.getElementById(
        "bouton-rejoindre"
    )?.addEventListener(
        "click",
        rejoindreQuestionnaire
    );


    document.getElementById(
        "bouton-question-precedente"
    )?.addEventListener(
        "click",
        questionPrecedente
    );


    document.getElementById(
        "bouton-question-suivante"
    )?.addEventListener(
        "click",
        questionSuivante
    );


    document.getElementById(
        "bouton-sauvegarder-profil"
    )?.addEventListener(
        "click",
        sauvegarderProfil
    );


    document.getElementById(
        "bouton-publier-apercu"
    )?.addEventListener(
        "click",
        publierQuestionnaire
    );


    document.getElementById(
        "bouton-publier"
    )?.addEventListener(
        "click",
        publierQuestionnaire
    );


    document.getElementById(
        "bouton-apercu"
    )?.addEventListener(
        "click",
        passerAPreview
    );


    document.getElementById(
        "bouton-copier-lien"
    )?.addEventListener(
        "click",
        copierLien
    );


    document.getElementById(
        "bouton-partager"
    )?.addEventListener(
        "click",
        partagerQuestionnaire
    );


    document.getElementById(
        "bouton-theme"
    )?.addEventListener(
        "click",
        changerTheme
    );


    document.getElementById(
        "code-questionnaire"
    )?.addEventListener(
        "keydown",
        event => {

            if (event.key === "Enter") {

                rejoindreQuestionnaire();

            }

        }
    );

}


/* =========================================================
   COPIER LE LIEN
========================================================= */

async function copierLien() {

    const input =
        document.getElementById(
            "lien-questionnaire"
        );


    const message =
        document.getElementById(
            "message-copie"
        );


    try {

        await navigator.clipboard.writeText(
            input.value
        );


        message.textContent =
            "✅ Lien copié !";

    }

    catch {

        input.select();

        document.execCommand("copy");

        message.textContent =
            "✅ Lien copié !";

    }


    setTimeout(() => {

        message.textContent = "";

    }, 2500);

}


/* =========================================================
   PARTAGER
========================================================= */

async function partagerQuestionnaire() {

    const lien =
        document.getElementById(
            "lien-questionnaire"
        ).value;


    const titre =
        document.getElementById(
            "publication-titre"
        ).textContent;


    if (
        navigator.share
    ) {

        try {

            await navigator.share({

                title: titre,

                text:
                    "Viens répondre à mon questionnaire 💜",

                url: lien

            });

        }

        catch {

            // Partage annulé

        }

    }

    else {

        await navigator.clipboard.writeText(
            lien
        );


        alert(
            "🔗 Le lien a été copié !"
        );

    }

}


/* =========================================================
   THÈME
========================================================= */

function changerTheme() {

    document.body.classList.toggle(
        "mode-sombre"
    );


    const sombre =
        document.body.classList.contains(
            "mode-sombre"
        );


    localStorage.setItem(
        "modeSombre",
        sombre
    );


    document.getElementById(
        "bouton-theme"
    ).textContent =
        sombre
            ? "☀️ Mode clair"
            : "🌙 Mode sombre";

}


function chargerTheme() {

    const sombre =
        localStorage.getItem(
            "modeSombre"
        ) === "true";


    if (sombre) {

        document.body.classList.add(
            "mode-sombre"
        );

    }

}


/* =========================================================
   URL : OUVRIR DIRECTEMENT UN QUIZ
========================================================= */

function verifierLienQuiz() {

    const params =
        new URLSearchParams(
            window.location.search
        );


    const code =
        params.get("quiz");


    if (!code) return;


    const questionnaire =
        recupererQuestionnaires()
            .find(
                q =>
                    q.code ===
                    code.toUpperCase()
            );


    if (questionnaire) {

        demarrerQuiz(questionnaire);

    }

}


/* =========================================================
   SÉCURITÉ HTML
========================================================= */

function echapperHTML(texte) {

    return String(texte)
        .replace(
            /&/g,
            "&amp;"
        )
        .replace(
            /</g,
            "&lt;"
        )
        .replace(
            />/g,
            "&gt;"
        )
        .replace(
            /"/g,
            "&quot;"
        )
        .replace(
            /'/g,
            "&#039;"
        );

}


function echapperAttribut(texte) {

    return echapperHTML(
        texte || ""
    );

}


/* =========================================================
   INITIALISATION FINALE
========================================================= */

chargerTheme();

verifierLienQuiz();