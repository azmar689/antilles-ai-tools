
/* =========================================
   ANTILLES AI TOOLS
   GENERATEUR INTELLIGENT DE PROMPTS
========================================= */


/* RÉCUPÉRATION DES ÉLÉMENTS HTML */

const categoryInput = document.getElementById("category");
const ideaInput = document.getElementById("idea");
const styleInput = document.getElementById("style");
const detailInput = document.getElementById("detail");

const generateButton = document.getElementById("generate-button");
const copyButton = document.getElementById("copy-button");

const resultContainer = document.getElementById("result-container");
const resultElement = document.getElementById("result");

const copyMessage = document.getElementById("copy-message");
const characterCount = document.getElementById("character-count");
const currentYear = document.getElementById("current-year");


/* ANNÉE AUTOMATIQUE */

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* COMPTEUR DE CARACTÈRES */

ideaInput.addEventListener("input", function () {

    const length = ideaInput.value.length;

    characterCount.textContent = length + " / 1500 caractères";

});


/* MODÈLES DE PROMPTS */

const promptTemplates = {

    image: {
        role: "un expert en création d'images par intelligence artificielle",
        instruction: "Crée une description visuelle détaillée permettant de générer une image",
        elements: [
            "le sujet principal",
            "l'environnement",
            "la composition de l'image",
            "l'éclairage",
            "les couleurs",
            "l'ambiance visuelle"
        ]
    },

    video: {
        role: "un réalisateur spécialisé dans la création vidéo par intelligence artificielle",
        instruction: "Imagine une vidéo correspondant à cette demande",
        elements: [
            "le sujet principal",
            "le décor",
            "les mouvements de caméra",
            "les transitions",
            "l'éclairage",
            "l'ambiance sonore"
        ]
    },

    text: {
        role: "un expert en rédaction et communication",
        instruction: "Rédige un texte adapté à cette demande",
        elements: [
            "une structure claire",
            "un vocabulaire adapté",
            "un ton cohérent",
            "une présentation agréable",
            "une conclusion pertinente"
        ]
    },

    project: {
        role: "un consultant spécialisé dans la création de projets",
        instruction: "Construis un plan de projet complet et réaliste",
        elements: [
            "l'objectif",
            "les étapes de réalisation",
            "les outils nécessaires",
            "le budget estimatif",
            "les difficultés possibles",
            "les résultats attendus"
        ]
    },

    learning: {
        role: "un professeur pédagogue",
        instruction: "Explique ce sujet de manière simple et progressive",
        elements: [
            "une définition simple",
            "des explications étape par étape",
            "des exemples concrets",
            "les erreurs à éviter",
            "un petit résumé final"
        ]
    }

};


/* CONSTRUCTION DU PROMPT */

function createPrompt() {

    const category = categoryInput.value;
    const idea = ideaInput.value.trim();
    const style = styleInput.value;
    const detail = detailInput.value;

    if (!idea) {
        alert("Merci de décrire ton idée avant de générer un prompt.");
        ideaInput.focus();
        return;
    }

    if (idea.length < 5) {
        alert("Décris un peu plus ton idée pour obtenir un meilleur résultat.");
        ideaInput.focus();
        return;
    }

    const template = promptTemplates[category];

    if (!template) {
        alert("Cette catégorie n'est pas disponible.");
        return;
    }

    const elements = template.elements
        .map((element, index) => (index + 1) + ". " + element)
        .join("\n");

    let prompt = `
Tu es ${template.role}.

OBJECTIF :
${template.instruction}.

DEMANDE DE L'UTILISATEUR :
${idea}

STYLE SOUHAITÉ :
${style}.

NIVEAU DE DÉTAIL :
${detail}.

ÉLÉMENTS À PRENDRE EN COMPTE :
${elements}

CONSIGNES :
- Respecte précisément la demande.
- Évite les informations inventées.
- Organise clairement le résultat.
- Propose un résultat pertinent et de qualité.
- Demande une précision si une information essentielle manque.

Produis maintenant le résultat demandé.
`.trim();

    resultElement.textContent = prompt;

    resultContainer.hidden = false;

    copyMessage.textContent = "";

    copyButton.textContent = "📋 Copier mon prompt";

    resultContainer.scrollIntoView({
        behavior: "smooth",
        block: "nearest"
    });

}


/* BOUTON DE GÉNÉRATION */

generateButton.addEventListener("click", createPrompt);


/* COPIER LE PROMPT */

async function copyPrompt() {

    const prompt = resultElement.textContent;

    if (!prompt) {
        copyMessage.textContent = "Génère d'abord un prompt.";
        return;
    }

    try {

        await navigator.clipboard.writeText(prompt);

        copyButton.textContent = "✓ Prompt copié !";

        copyMessage.textContent = "Ton prompt a été copié avec succès.";

    } catch (error) {

        copyMessage.textContent =
            "La copie automatique n'a pas fonctionné. Sélectionne le texte pour le copier manuellement.";

    }

}


/* TÉLÉCHARGER LE PROMPT */

const downloadButton = document.createElement("button");
downloadButton.type = "button";
downloadButton.id = "download-button";
downloadButton.className = "copy-button";
downloadButton.textContent = "⬇️ Télécharger mon prompt (.txt)";
downloadButton.addEventListener("click", function () {
    const prompt = resultElement.textContent;

    if (!prompt) {
        copyMessage.textContent = "Génère d'abord un prompt.";
        return;
    }

    const file = new Blob(["\uFEFF", prompt], { type: "text/plain;charset=utf-8" });
    const fileUrl = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = "mon-prompt-antilles-ai-tools.txt";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(fileUrl);

    copyMessage.textContent = "Ton fichier .txt a été téléchargé.";
});
copyButton.insertAdjacentElement("afterend", downloadButton);
/* BOUTON DE COPIE */

copyButton.addEventListener("click", copyPrompt);


/* RÉINITIALISATION DU RÉSULTAT LORS D'UNE MODIFICATION */

ideaInput.addEventListener("input", function () {
    resultContainer.hidden = true;
});

categoryInput.addEventListener("change", function () {
    resultContainer.hidden = true;
});

styleInput.addEventListener("change", function () {
    resultContainer.hidden = true;
});

detailInput.addEventListener("change", function () {
    resultContainer.hidden = true;
});


/* MESSAGE DE DÉMARRAGE */

console.log("Antilles AI Tools est prêt !");
console.log("Générateur de prompts initialisé.");

