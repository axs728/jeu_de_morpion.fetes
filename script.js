const defaultConfig = {
    game_title: "Morpion Quiz Français",
    player1_name: "Joueur 1",
    player2_name: "Joueur 2"
};

const questions = [
    {
        question: "Quelle fête célèbre-t-on le 14 juillet en France?",
        answers: ["La fête de la Bastille", "Noël", "Pâques", "La Toussaint"],
        correct: 0
    },
    {
        question: "Quel gâteau traditionnel mange-t-on à l'Épiphanie?",
        answers: ["La bûche de Noël", "La galette des rois", "Le pain d'épices", "La tarte tatin"],
        correct: 1
    },
    {
        question: "Quand célèbre-t-on la Fête de la Musique?",
        answers: ["Le 1er mai", "Le 21 juin", "Le 25 décembre", "Le 1er janvier"],
        correct: 1
    },
    {
        question: "Que fait-on traditionnellement le 1er mai en France?",
        answers: ["On offre du chocolat", "On offre du muguet", "On offre des roses", "On offre des cadeaux"],
        correct: 1
    },
    {
        question: "Comment s'appelle le repas traditionnel de Noël en France?",
        answers: ["Le réveillon", "Le dîner", "Le banquet", "La fête"],
        correct: 0
    },
    {
        question: "Quelle est la spécialité culinaire de la Chandeleur?",
        answers: ["Les croissants", "Les crêpes", "Les baguettes", "Les macarons"],
        correct: 1
    },
    {
        question: "Le 11 novembre commémore quoi en France?",
        answers: ["La Révolution française", "L'Armistice de 1918", "La libération", "La République"],
        correct: 1
    },
    {
        question: "Qu'est-ce qu'on cache dans la galette des rois?",
        answers: ["Une pièce", "Une fève", "Un bonbon", "Une amande"],
        correct: 1
    },
    {
        question: "Quelle fête religieuse précède Pâques de 40 jours?",
        answers: ["Noël", "Le Carême", "La Pentecôte", "La Toussaint"],
        correct: 1
    },
    {
        question: "Que célèbre-t-on le 8 mai en France?",
        answers: ["La fête du travail", "La victoire de 1945", "La fête nationale", "L'Armistice"],
        correct: 1
    },
    {
        question: "Quelle est la capitale de la France?",
        answers: ["Lyon", "Marseille", "Paris", "Bordeaux"],
        correct: 2
    },
    {
        question: "Quel monument célèbre se trouve à Paris?",
        answers: ["La Tour Eiffel", "Le Colisée", "Big Ben", "La Statue de la Liberté"],
        correct: 0
    },
    {
        question: "Quelle est la langue officielle de la France?",
        answers: ["L'anglais", "L'espagnol", "Le français", "L'italien"],
        correct: 2
    },
    {
        question: "Quel fromage français est célèbre pour son odeur forte?",
        answers: ["Le camembert", "Le cheddar", "Le gouda", "Le parmesan"],
        correct: 0
    },
    {
        question: "Quelle pâtisserie française est en forme de croissant?",
        answers: ["La baguette", "Le croissant", "L'éclair", "Le macaron"],
        correct: 1
    },
    {
        question: "Quel fleuve traverse Paris?",
        answers: ["Le Rhône", "La Loire", "La Seine", "La Garonne"],
        correct: 2
    },
    {
        question: "Quel est le symbole de la France?",
        answers: ["L'aigle", "Le coq", "Le lion", "Le taureau"],
        correct: 1
    },
    {
        question: "Quelle couleur n'est PAS dans le drapeau français?",
        answers: ["Bleu", "Rouge", "Vert", "Blanc"],
        correct: 2
    },
    {
        question: "Quel musée célèbre se trouve à Paris?",
        answers: ["Le British Museum", "Le Louvre", "Le Prado", "L'Ermitage"],
        correct: 1
    },
    {
        question: "Quelle région française est connue pour le champagne?",
        answers: ["La Provence", "La Bretagne", "La Champagne", "La Normandie"],
        correct: 2
    },
    {
        question: "Quelle est la monnaie utilisée en France?",
        answers: ["Le dollar", "La livre", "L'euro", "Le franc"],
        correct: 2
    },
    {
        question: "Quel sport est très populaire en France?",
        answers: ["Le cricket", "Le baseball", "Le football", "Le hockey"],
        correct: 2
    },
    {
        question: "Quelle chaîne de montagnes sépare la France de l'Espagne?",
        answers: ["Les Alpes", "Les Pyrénées", "Les Apennins", "Les Carpates"],
        correct: 1
    },
    {
        question: "Quel peintre français est célèbre pour ses nymphéas?",
        answers: ["Picasso", "Van Gogh", "Monet", "Renoir"],
        correct: 2
    },
    {
        question: "Quelle ville française est connue pour son festival de cinéma?",
        answers: ["Nice", "Cannes", "Lyon", "Toulouse"],
        correct: 1
    }
];

let currentPlayer = 1; // 1 pour '❌', 2 pour '⭕'
let board = Array(9).fill(null);
let player1Wins = 0;
let player2Wins = 0;
let gameActive = true;
let canPlaceMarker = false;
let usedQuestions = [];
let currentQuestion = null;
let currentShuffledAnswers = []; // Pour stocker les réponses mélangées de la question actuelle

// DOM elements (simplification)
const player1WinsElement = document.getElementById('player1-wins');
const player2WinsElement = document.getElementById('player2-wins');
const turnIndicatorElement = document.getElementById('turn-indicator');
const quizSectionElement = document.getElementById('quiz-section');
const gameOverElement = document.getElementById('game-over');
const winnerTextElement = document.getElementById('winner-text');
const answersContainer = document.getElementById('answers');
const feedbackElement = document.getElementById('feedback');

function initGame() {
    updateTurnIndicator();
    updateActivePlayer();
    loadNewQuestion();
}

/**
 * Charge et affiche une nouvelle question, en mélangeant les réponses.
 */
function loadNewQuestion() {
    if (usedQuestions.length === questions.length) {
        usedQuestions = []; // Réinitialiser le pool de questions
    }

    let availableQuestions = questions.filter((_, index) => !usedQuestions.includes(index));
    if (availableQuestions.length === 0) {
        usedQuestions = [];
        availableQuestions = questions;
    }
    
    let randomIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[randomIndex];
    
    // Ajoute l'index de la question originale (avant filtrage)
    usedQuestions.push(questions.indexOf(currentQuestion));

    document.getElementById('question').textContent = currentQuestion.question;
    
    // Mélange les réponses
    const correctAnswerText = currentQuestion.answers[currentQuestion.correct];
    currentShuffledAnswers = [...currentQuestion.answers].sort(() => Math.random() - 0.5);
    const newCorrectIndex = currentShuffledAnswers.indexOf(correctAnswerText);
    
    answersContainer.innerHTML = '';
    
    currentShuffledAnswers.forEach((answer, index) => {
        const btn = document.createElement('button');
        btn.className = 'answer-btn';
        btn.textContent = answer;
        // La fonction checkAnswer prend maintenant l'index de la réponse mélangée et l'index correct dans le tableau mélangé
        btn.onclick = () => checkAnswer(index, newCorrectIndex, correctAnswerText);
        answersContainer.appendChild(btn);
    });

    feedbackElement.classList.add('hidden');
    quizSectionElement.classList.remove('hidden');
    canPlaceMarker = false;
    disableBoard();
    updateTurnIndicator(); // Met à jour l'indicateur pour 'Répondez à la question'
}

/**
 * Vérifie la réponse et gère le flux de jeu.
 */
function checkAnswer(selectedIndex, correctIndex, correctAnswerText) {
    const answerButtons = document.querySelectorAll('.answer-btn');
    
    answerButtons.forEach(btn => btn.disabled = true); // Désactive tous les boutons après le choix

    if (selectedIndex === correctIndex) {
        feedbackElement.textContent = '✓ Correct! Placez votre marqueur sur le plateau.';
        feedbackElement.className = 'feedback correct';
        canPlaceMarker = true;
        enableBoard();
        updateTurnIndicator(); // Met à jour l'indicateur pour 'Placez votre marqueur'
    } else {
        feedbackElement.innerHTML = `❌ Incorrect! La bonne réponse était: **${correctAnswerText}**<br><button class="continue-btn" onclick="continueToNextPlayer()">Joueur Suivant</button>`;
        feedbackElement.className = 'feedback incorrect';
    }
    feedbackElement.classList.remove('hidden');
}

/**
 * Passe la main au joueur suivant et charge une nouvelle question.
 */
function continueToNextPlayer() {
    if (!gameActive) return;

    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateTurnIndicator();
    updateActivePlayer();
    loadNewQuestion();
}

/**
 * Désactive la sélection de cases sur le plateau.
 */
function disableBoard() {
    document.querySelectorAll('.cell').forEach(cell => {
        if (!cell.classList.contains('taken')) {
            cell.classList.add('disabled');
        }
    });
}

/**
 * Active la sélection de cases sur le plateau.
 */
function enableBoard() {
    document.querySelectorAll('.cell').forEach(cell => {
        if (!cell.classList.contains('taken')) {
            cell.classList.remove('disabled');
        }
    });
}

/**
 * Met à jour le message d'indicateur de tour.
 */
function updateTurnIndicator() {
    const playerName = currentPlayer === 1
        ? defaultConfig.player1_name
        : defaultConfig.player2_name;
    
    turnIndicatorElement.textContent = canPlaceMarker
        ? `Tour de ${playerName} - Placez votre marqueur!`
        : `Tour de ${playerName} - Répondez à la question!`;
}

/**
 * Met à jour la carte du joueur actif.
 */
function updateActivePlayer() {
    const player1Card = document.getElementById('player1-card');
    const player2Card = document.getElementById('player2-card');
    
    if (currentPlayer === 1) {
        player1Card.classList.add('active');
        player2Card.classList.remove('active');
    } else {
        player2Card.classList.add('active');
        player1Card.classList.remove('active');
    }
}

/**
 * Gestionnaire d'événements pour le clic sur les cellules du plateau.
 */
document.getElementById('board').addEventListener('click', (e) => {
    if (!e.target.classList.contains('cell') || !gameActive || !canPlaceMarker) return;
    
    const cell = e.target;
    const index = parseInt(cell.dataset.index);
    
    if (board[index] !== null) return;

    // Placer le marqueur
    board[index] = currentPlayer;
    cell.textContent = currentPlayer === 1 ? '❌' : '⭕';
    cell.classList.add('taken');
    cell.classList.add('disabled');
    cell.classList.add(currentPlayer === 1 ? 'player1' : 'player2');
    canPlaceMarker = false; // Le marqueur a été placé

    if (checkWinner()) {
        endGame();
        return;
    }

    if (board.every(cell => cell !== null)) {
        endGame(true); // Match nul
        return;
    }

    // Passer au joueur suivant
    currentPlayer = currentPlayer === 1 ? 2 : 1;
    updateTurnIndicator();
    updateActivePlayer();
    loadNewQuestion();
});

/**
 * Vérifie les conditions de victoire.
 */
function checkWinner() {
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        return board[a] !== null && board[a] === board[b] && board[a] === board[c];
    });
}

/**
 * Termine la partie.
 * @param {boolean} isDraw - Indique si c'est un match nul.
 */
function endGame(isDraw = false) {
    gameActive = false;
    quizSectionElement.classList.add('hidden');
    gameOverElement.classList.remove('hidden');
    disableBoard(); // Assurez-vous que le plateau est désactivé

    if (isDraw) {
        winnerTextElement.textContent = "Match nul! 🤝";
    } else {
        const playerName = currentPlayer === 1
            ? defaultConfig.player1_name
            : defaultConfig.player2_name;
        
        winnerTextElement.textContent = `${playerName} gagne! 🎉`;
        
        if (currentPlayer === 1) {
            player1Wins++;
            player1WinsElement.textContent = player1Wins;
        } else {
            player2Wins++;
            player2WinsElement.textContent = player2Wins;
        }
    }
}

/**
 * Réinitialise la partie (laisse les scores intacts).
 */
function resetRound() {
    currentPlayer = 1;
    board = Array(9).fill(null);
    gameActive = true;
    canPlaceMarker = false;
    usedQuestions = []; // Réinitialise les questions pour la nouvelle partie
    
    document.querySelectorAll('.cell').forEach(cell => {
        cell.textContent = '';
        cell.classList.remove('taken', 'player1', 'player2'); // Retire toutes les classes de marqueur
    });
    
    gameOverElement.classList.add('hidden');
    updateTurnIndicator();
    updateActivePlayer();
    loadNewQuestion();
}

/**
 * Réinitialise le jeu (partie + scores).
 * @param {boolean} resetScores - Si true, réinitialise également les scores de victoire.
 */
function resetGame(resetScores = false) {
    if (resetScores) {
        player1Wins = 0;
        player2Wins = 0;
        player1WinsElement.textContent = 0;
        player2WinsElement.textContent = 0;
    }
    resetRound();
}

// Lancement du jeu
initGame();