// ==================== GESTION DU JEU C.R.O.F.T. ====================

class Game {
    constructor() {
        // État du jeu
        this.currentScreen = 'home';
        this.category = 'culture_generale';
        this.difficulty = 'moyen';
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.timeLeft = 15;
        this.timerInterval = null;
        this.totalTime = 0;
        this.startTime = null;
        this.gameActive = false;
        this.answered = false;
        
        // Thème
        this.darkMode = localStorage.getItem('darkMode') === 'true';
        
        // Initialisation
        this.init();
    }
    
    init() {
        // Appliquer le thème
        if (this.darkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.getElementById('theme-toggle').innerHTML = '<i class="fas fa-sun"></i><span>Mode clair</span>';
        }
        
        // Écouteurs d'événements
        this.setupEventListeners();
        
        // Charger les meilleurs scores
        this.loadHighScores();
        
        // Afficher l'écran d'accueil
        this.showScreen('home');
        
        // Initialiser l'audio context pour les effets sonores
        this.initAudio();
    }
    
    setupEventListeners() {
        // Navigation
        document.getElementById('play-btn').addEventListener('click', () => this.showScreen('selection'));
        document.getElementById('rules-btn').addEventListener('click', () => this.showScreen('rules'));
        document.getElementById('scores-btn').addEventListener('click', () => {
            this.showScreen('scores');
            this.displayHighScores();
        });
        document.getElementById('back-from-rules').addEventListener('click', () => this.showScreen('home'));
        document.getElementById('back-from-scores').addEventListener('click', () => this.showScreen('home'));
        document.getElementById('back-from-selection').addEventListener('click', () => this.showScreen('home'));
        
        // Sélection
        document.getElementById('category-select').addEventListener('change', (e) => {
            this.category = e.target.value;
        });
        document.getElementById('difficulty-select').addEventListener('change', (e) => {
            this.difficulty = e.target.value;
        });
        document.getElementById('start-game-btn').addEventListener('click', () => this.startGame());
        
        // Résultats
        document.getElementById('replay-btn').addEventListener('click', () => this.startGame());
        document.getElementById('change-category-btn').addEventListener('click', () => this.showScreen('selection'));
        document.getElementById('home-btn').addEventListener('click', () => this.showScreen('home'));
        
        // Thème
        document.getElementById('theme-toggle').addEventListener('click', () => this.toggleTheme());
    }
    
    showScreen(screenName) {
        // Cacher tous les écrans
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        // Afficher l'écran demandé
        const screenMap = {
            'home': 'home-screen',
            'rules': 'rules-screen',
            'scores': 'scores-screen',
            'selection': 'selection-screen',
            'game': 'game-screen',
            'results': 'results-screen'
        };
        
        const screenId = screenMap[screenName];
        if (screenId) {
            document.getElementById(screenId).classList.add('active');
            this.currentScreen = screenName;
        }
    }
    
    startGame() {
        // Réinitialiser les variables
        this.score = 0;
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        this.combo = 0;
        this.maxCombo = 0;
        this.currentQuestionIndex = 0;
        this.answered = false;
        this.gameActive = true;
        this.startTime = Date.now();
        
        // Récupérer les questions
        this.questions = getRandomQuestions(this.category, this.difficulty, 10);
        
        // Mettre à jour l'interface
        document.getElementById('current-score').textContent = '0 pts';
        document.getElementById('combo-display').textContent = '';
        document.getElementById('progress-fill').style.width = '0%';
        
        // Afficher l'écran de jeu
        this.showScreen('game');
        
        // Afficher la première question
        this.displayQuestion();
    }
    
    displayQuestion() {
        if (this.currentQuestionIndex >= this.questions.length) {
            this.endGame();
            return;
        }
        
        const question = this.questions[this.currentQuestionIndex];
        this.answered = false;
        
        // Mettre à jour la barre de progression
        const progress = ((this.currentQuestionIndex) / this.questions.length) * 100;
        document.getElementById('progress-fill').style.width = progress + '%';
        
        // Afficher la catégorie et la difficulté
        document.getElementById('question-category').textContent = this.getCategoryName(this.category);
        document.getElementById('question-difficulty').textContent = this.difficulty.charAt(0).toUpperCase() + this.difficulty.slice(1);
        
        // Afficher la question
        document.getElementById('question-text').textContent = question.question;
        
        // Créer les boutons de réponse
        const answersContainer = document.getElementById('answers-container');
        answersContainer.innerHTML = '';
        
        // Mélanger les réponses pour les QCM
        let answers = [...question.answers];
        if (question.type === 'qcm' || question.type === 'devinette' || question.type === 'enigme' || question.type === 'piege') {
            // Créer un tableau d'indices et le mélanger
            let indices = Array.from({length: answers.length}, (_, i) => i);
            indices = this.shuffleArray(indices);
            
            // Réorganiser les réponses
            const shuffledAnswers = indices.map(i => answers[i]);
            const newCorrectIndex = indices.indexOf(question.correct);
            
            // Mettre à jour la question avec les réponses mélangées
            question.originalAnswers = question.answers;
            question.answers = shuffledAnswers;
            question.correct = newCorrectIndex;
        }
        
        // Créer les boutons
        question.answers.forEach((answer, index) => {
            const button = document.createElement('button');
            button.className = 'answer-btn';
            button.textContent = answer;
            button.addEventListener('click', () => this.selectAnswer(index));
            answersContainer.appendChild(button);
        });
        
        // Réinitialiser le feedback
        document.getElementById('feedback').textContent = '';
        
        // Démarrer le chronomètre
        this.startTimer();
        
        // Animation de la carte
        const questionCard = document.getElementById('question-card');
        questionCard.style.animation = 'none';
        questionCard.offsetHeight; // Trigger reflow
        questionCard.style.animation = 'fadeIn 0.5s ease';
    }
    
    selectAnswer(index) {
        if (this.answered || !this.gameActive) return;
        
        this.answered = true;
        this.stopTimer();
        
        const question = this.questions[this.currentQuestionIndex];
        const isCorrect = index === question.correct;
        
        // Désactiver tous les boutons
        const buttons = document.querySelectorAll('.answer-btn');
        buttons.forEach(button => button.disabled = true);
        
        // Mettre en évidence la bonne réponse
        buttons[question.correct].classList.add('correct');
        
        if (isCorrect) {
            this.handleCorrectAnswer();
        } else {
            this.handleWrongAnswer(index);
        }
        
        // Afficher l'explication
        document.getElementById('feedback').textContent = question.explanation || '';
        
        // Passer à la question suivante après un délai
        setTimeout(() => {
            this.currentQuestionIndex++;
            if (this.currentQuestionIndex < this.questions.length) {
                this.displayQuestion();
            } else {
                this.endGame();
            }
        }, 2000);
    }
    
    handleCorrectAnswer() {
        this.correctAnswers++;
        this.combo++;
        if (this.combo > this.maxCombo) {
            this.maxCombo = this.combo;
        }
        
        // Calcul du score
        let points = 10;
        
        // Bonus de rapidité
        if (this.timeLeft > 10) points += 5;
        if (this.timeLeft > 12) points += 3;
        
        // Bonus de combo
        if (this.combo >= 5) points += 10;
        else if (this.combo >= 3) points += 5;
        
        this.score += points;
        
        // Mettre à jour l'affichage
        document.getElementById('current-score').textContent = this.score + ' pts';
        if (this.combo > 1) {
            document.getElementById('combo-display').textContent = '🔥 Combo x' + this.combo;
        }
        
        // Effet sonore
        this.playSound('correct');
    }
    
    handleWrongAnswer(index) {
        this.wrongAnswers++;
        this.combo = 0;
        this.score = Math.max(0, this.score - 5);
        
        // Mettre en évidence la mauvaise réponse
        const buttons = document.querySelectorAll('.answer-btn');
        buttons[index].classList.add('wrong');
        
        // Mettre à jour l'affichage
        document.getElementById('current-score').textContent = this.score + ' pts';
        document.getElementById('combo-display').textContent = '';
        
        // Effet sonore
        this.playSound('wrong');
    }
    
    startTimer() {
        this.timeLeft = this.getTimeForDifficulty();
        document.getElementById('timer-display').textContent = this.timeLeft + 's';
        
        this.timerInterval = setInterval(() => {
            this.timeLeft--;
            document.getElementById('timer-display').textContent = this.timeLeft + 's';
            
            // Changer la couleur du timer quand il ne reste plus beaucoup de temps
            if (this.timeLeft <= 3) {
                document.getElementById('timer-display').style.color = 'var(--danger)';
            }
            
            if (this.timeLeft <= 0) {
                this.timeUp();
            }
        }, 1000);
    }
    
    stopTimer() {
        clearInterval(this.timerInterval);
        document.getElementById('timer-display').style.color = 'var(--warning)';
    }
    
    timeUp() {
        if (this.answered) return;
        
        this.answered = true;
        this.stopTimer();
        this.wrongAnswers++;
        this.combo = 0;
        this.score = Math.max(0, this.score - 5);
        
        // Désactiver les boutons
        const buttons = document.querySelectorAll('.answer-btn');
        buttons.forEach(button => button.disabled = true);
        
        // Mettre en évidence la bonne réponse
        const question = this.questions[this.currentQuestionIndex];
        buttons[question.correct].classList.add('correct');
        
        document.getElementById('feedback').textContent = '⏰ Temps écoulé ! ' + (question.explanation || '');
        document.getElementById('current-score').textContent = this.score + ' pts';
        document.getElementById('combo-display').textContent = '';
        
        setTimeout(() => {
            this.currentQuestionIndex++;
            if (this.currentQuestionIndex < this.questions.length) {
                this.displayQuestion();
            } else {
                this.endGame();
            }
        }, 2000);
    }
    
    endGame() {
        this.gameActive = false;
        this.stopTimer();
        
        // Calculer le temps total
        this.totalTime = Math.floor((Date.now() - this.startTime) / 1000);
        
        // Sauvegarder le score
        this.saveHighScore();
        
        // Afficher les résultats
        this.showResults();
        
        // Afficher l'écran de résultats
        this.showScreen('results');
        
        // Effets de confettis pour les bons scores
        if (this.score >= 80) {
            this.createConfetti();
            this.playSound('victory');
        } else if (this.score < 50) {
            this.playSound('defeat');
        }
    }
    
    showResults() {
        const totalQuestions = this.questions.length;
        const successRate = Math.round((this.correctAnswers / totalQuestions) * 100);
        
        document.getElementById('final-score').textContent = this.score + ' pts';
        document.getElementById('success-rate').textContent = successRate + '%';
        document.getElementById('correct-answers').textContent = this.correctAnswers;
        document.getElementById('wrong-answers').textContent = this.wrongAnswers;
        document.getElementById('total-time').textContent = this.totalTime + 's';
        
        // Animation du score final
        const finalScoreElement = document.getElementById('final-score');
        finalScoreElement.style.animation = 'none';
        finalScoreElement.offsetHeight;
        finalScoreElement.style.animation = 'pulse 1s ease 3';
    }
    
    // Fonctions utilitaires
    getTimeForDifficulty() {
        const times = {
            'facile': 20,
            'moyen': 15,
            'difficile': 12,
            'expert': 10
        };
        return times[this.difficulty] || 15;
    }
    
    getCategoryName(category) {
        const names = {
            'culture_generale': 'Culture Générale',
            'sciences': 'Sciences',
            'histoire': 'Histoire',
            'geographie': 'Géographie',
            'informatique': 'Informatique',
            'cinema': 'Cinéma',
            'musique': 'Musique',
            'sport': 'Sport',
            'afrique': 'Afrique',
            'rdc': 'RDC',
            'devinettes': 'Devinettes',
            'enigmes': 'Énigmes',
            'questions_pieges': 'Questions Pièges'
        };
        return names[category] || category;
    }
    
    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }
    
    // Gestion du thème
    toggleTheme() {
        this.darkMode = !this.darkMode;
        localStorage.setItem('darkMode', this.darkMode);
        
        if (this.darkMode) {
            document.documentElement.setAttribute('data-theme', 'dark');
            document.getElementById('theme-toggle').innerHTML = '<i class="fas fa-sun"></i><span>Mode clair</span>';
        } else {
            document.documentElement.removeAttribute('data-theme');
            document.getElementById('theme-toggle').innerHTML = '<i class="fas fa-moon"></i><span>Mode sombre</span>';
        }
    }
    
    // Gestion des scores
    saveHighScore() {
        let highScores = JSON.parse(localStorage.getItem('highScores') || '[]');
        
        highScores.push({
            score: this.score,
            category: this.category,
            difficulty: this.difficulty,
            date: new Date().toISOString(),
            correct: this.correctAnswers,
            wrong: this.wrongAnswers,
            time: this.totalTime,
            combo: this.maxCombo
        });
        
        // Trier et garder les 10 meilleurs
        highScores.sort((a, b) => b.score - a.score);
        highScores = highScores.slice(0, 10);
        
        localStorage.setItem('highScores', JSON.stringify(highScores));
    }
    
    loadHighScores() {
        return JSON.parse(localStorage.getItem('highScores') || '[]');
    }
    
    displayHighScores() {
        const scoresList = document.getElementById('high-scores-list');
        const highScores = this.loadHighScores();
        
        if (highScores.length === 0) {
            scoresList.innerHTML = '<p style="text-align: center; color: var(--gray);">Aucun score enregistré pour le moment. Jouez votre première partie !</p>';
            return;
        }
        
        scoresList.innerHTML = highScores.map((score, index) => `
            <div class="score-item">
                <span class="score-rank">#${index + 1}</span>
                <span class="score-info">${this.getCategoryName(score.category)} - ${score.difficulty}</span>
                <span class="score-points">${score.score} pts</span>
                <span class="score-date">${new Date(score.date).toLocaleDateString()}</span>
            </div>
        `).join('');
    }
    
    // Effets sonores
    initAudio() {
        this.audioContext = null;
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Audio non supporté');
        }
    }
    
    playSound(type) {
        if (!this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        const now = this.audioContext.currentTime;
        
        switch(type) {
            case 'correct':
                oscillator.frequency.setValueAtTime(523.25, now); // Do
                oscillator.frequency.setValueAtTime(659.25, now + 0.1); // Mi
                oscillator.frequency.setValueAtTime(783.99, now + 0.2); // Sol
                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
                oscillator.start(now);
                oscillator.stop(now + 0.3);
                break;
                
            case 'wrong':
                oscillator.frequency.setValueAtTime(200, now);
                oscillator.frequency.setValueAtTime(150, now + 0.1);
                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.2);
                oscillator.start(now);
                oscillator.stop(now + 0.2);
                break;
                
            case 'victory':
                const notes = [523.25, 659.25, 783.99, 1046.50];
                notes.forEach((freq, i) => {
                    oscillator.frequency.setValueAtTime(freq, now + i * 0.15);
                });
                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
                oscillator.start(now);
                oscillator.stop(now + 0.6);
                break;
                
            case 'defeat':
                oscillator.frequency.setValueAtTime(400, now);
                oscillator.frequency.linearRampToValueAtTime(100, now + 0.5);
                gainNode.gain.setValueAtTime(0.3, now);
                gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5);
                oscillator.start(now);
                oscillator.stop(now + 0.5);
                break;
        }
    }
    
    // Confettis
    createConfetti() {
        const container = document.getElementById('confetti-container');
        const colors = ['#6c5ce7', '#00cec9', '#00b894', '#fdcb6e', '#e17055', '#a29bfe'];
        
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDelay = Math.random() * 2 + 's';
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            container.appendChild(confetti);
            
            // Nettoyer après l'animation
            setTimeout(() => {
                confetti.remove();
            }, 4000);
        }
    }
}

// Initialiser le jeu quand la page est chargée
document.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
    console.log('🎮 C.R.O.F.T. - Quiz Culture Générale initialisé !');
    console.log('💡 Catégories disponibles : Culture Générale, Sciences, Histoire, Géographie, Informatique, Cinéma, Musique, Sport, Afrique, RDC, Devinettes, Énigmes, Questions Pièges');
    console.log('🎯 Difficultés : Facile, Moyen, Difficile, Expert');
    console.log('📱 Compatible mobile et desktop');
});
