document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const scoreEl = document.getElementById('score');
    const comboEl = document.getElementById('combo');
    const comboBox = document.getElementById('combo-box');
    const num1El = document.getElementById('num1');
    const num2El = document.getElementById('num2');
    const answerBtns = [
        document.getElementById('btn0'),
        document.getElementById('btn1'),
        document.getElementById('btn2'),
        document.getElementById('btn3')
    ];
    const feedbackText = document.getElementById('feedback-text');
    const questionCard = document.getElementById('question-card');
    const gameModal = document.getElementById('game-modal');
    const finalScoreEl = document.getElementById('final-score');
    const restartBtn = document.getElementById('restart-btn');

    // Game state
    let score = 0;
    let combo = 0;
    let currentQuestionCount = 0;
    const MAX_QUESTIONS = 10;
    let correctAnswer = 0;
    let isClickable = true;

    // Utility: random int
    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // Initialize Game
    function initGame() {
        score = 0;
        combo = 0;
        currentQuestionCount = 0;
        updateScoreAndCombo();
        gameModal.classList.add('hidden');
        feedbackText.style.opacity = '0'; // Hide feedback
        nextQuestion();
    }

    function nextQuestion() {
        if (currentQuestionCount >= MAX_QUESTIONS) {
            endGame();
            return;
        }

        isClickable = true;
        
        const num1 = getRandomInt(2, 9);
        const num2 = getRandomInt(1, 9);
        correctAnswer = num1 * num2;

        num1El.textContent = num1;
        num2El.textContent = num2;

        const options = new Set();
        options.add(correctAnswer);
        
        while(options.size < 4) {
            let offset = getRandomInt(-10, 10);
            if (offset === 0) continue;
            let wrongAnswer = correctAnswer + offset;
            if (wrongAnswer > 0 && !options.has(wrongAnswer)) {
                options.add(wrongAnswer);
            }
        }

        const shuffledOptions = Array.from(options).sort(() => Math.random() - 0.5);

        answerBtns.forEach((btn, index) => {
            btn.textContent = shuffledOptions[index];
            btn.dataset.value = shuffledOptions[index];
            btn.classList.remove('shake-animation');
        });
        
        currentQuestionCount++;
    }

    function showFeedback(text, color) {
        feedbackText.textContent = text;
        feedbackText.style.color = color;
        
        feedbackText.classList.remove('feedback-animation');
        void feedbackText.offsetWidth; // trigger reflow
        feedbackText.classList.add('feedback-animation');
    }

    function handleAnswerClick(e) {
        if (!isClickable) return;
        
        const btn = e.currentTarget;
        const selectedAnswer = parseInt(btn.dataset.value, 10);

        if (selectedAnswer === correctAnswer) {
            // 정답
            isClickable = false;
            combo++;
            score += 10 + (combo * 2); 
            updateScoreAndCombo();
            
            showFeedback('정답! 🎉', 'var(--accent-color)');
            
            setTimeout(() => {
                nextQuestion();
            }, 1000);
        } else {
            // 오답
            combo = 0;
            updateScoreAndCombo();
            
            showFeedback('앗! 😵‍💫', 'var(--primary-color)');
            
            questionCard.classList.remove('shake-animation');
            void questionCard.offsetWidth;
            questionCard.classList.add('shake-animation');
            
            btn.classList.remove('shake-animation');
            void btn.offsetWidth;
            btn.classList.add('shake-animation');
        }
    }

    function updateScoreAndCombo() {
        scoreEl.textContent = score;
        comboEl.textContent = combo;

        comboBox.classList.remove('active');
        void comboBox.offsetWidth;
        if (combo > 1) {
            comboBox.classList.add('active');
        }
    }

    function endGame() {
        finalScoreEl.textContent = score;
        gameModal.classList.remove('hidden');
    }

    answerBtns.forEach(btn => {
        btn.addEventListener('click', handleAnswerClick);
    });

    restartBtn.addEventListener('click', initGame);

    initGame();
});
