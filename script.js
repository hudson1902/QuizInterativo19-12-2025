// --- Dados do Jogo (10 Perguntas por Nível) ---
const allQuestions = {
    fácil: [
        { q: "Qual o nome do planeta que habitamos?", options: ["Marte", "Vênus", "Terra", "Júpiter"], a: "Terra" },
        { q: "Quantos dias tem uma semana?", options: ["5", "7", "10", "12"], a: "7" },
        { q: "Qual cor resulta da mistura de azul e amarelo?", options: ["Vermelho", "Laranja", "Verde", "Roxo"], a: "Verde" },
        { q: "O Sol é uma estrela ou um planeta?", options: ["Estrela", "Planeta", "Cometa", "Lua"], a: "Estrela" },
        { q: "Quantos ovos uma dúzia tem?", options: ["10", "12", "6", "15"], a: "12" },
        { q: "Qual o animal mais alto do mundo?", options: ["Elefante", "Hipopótamo", "Girafa", "Urso"], a: "Girafa" },
        { q: "Qual é o oposto de 'quente'?", options: ["Morno", "Frio", "Gelo", "Cozido"], a: "Frio" },
        { q: "Onde se localiza a Torre Eiffel?", options: ["Roma", "Londres", "Paris", "Berlim"], a: "Paris" },
        { q: "Qual número vem depois de 9?", options: ["11", "8", "10", "12"], a: "10" },
        { q: "Qual estação do ano vem depois do Inverno?", options: ["Verão", "Primavera", "Outono", "Chuva"], a: "Primavera" }
    ],
    médio: [
        { q: "Quem pintou a 'Mona Lisa'?", options: ["Van Gogh", "Michelangelo", "Leonardo da Vinci", "Picasso"], a: "Leonardo da Vinci" },
        { q: "Qual o maior oceano do mundo?", options: ["Atlântico", "Índico", "Pacífico", "Ártico"], a: "Pacífico" },
        { q: "Em que ano a Proclamação da República do Brasil ocorreu?", options: ["1822", "1889", "1900", "1500"], a: "1889" },
        { q: "Qual elemento químico é representado pelo símbolo 'Fe'?", options: ["Flúor", "Ferro", "Fósforo", "Fermium"], a: "Ferro" },
        { q: "Qual país é conhecido como 'Terra do Sol Nascente'?", options: ["China", "Coreia do Sul", "Japão", "Vietnã"], a: "Japão" },
        { q: "Quantos lados tem um hexágono?", options: ["5", "6", "7", "8"], a: "6" },
        { q: "Qual o nome da moeda oficial do Japão?", options: ["Dólar", "Yuan", "Euro", "Yen"], a: "Yen" },
        { q: "Qual é a capital do Canadá?", options: ["Toronto", "Vancouver", "Montreal", "Ottawa"], a: "Ottawa" },
        { q: "O que estuda a Botânica?", options: ["Animais", "Plantas", "Rochas", "Estrelas"], a: "Plantas" },
        { q: "Qual a fórmula da água?", options: ["CO2", "O2", "H2O", "NaCl"], a: "H2O" }
    ],
    difícil: [
        { q: "Qual é o principal gás responsável pelo efeito estufa?", options: ["Oxigênio", "Nitrogênio", "Metano", "Dióxido de Carbono"], a: "Dióxido de Carbono" },
        { q: "Quem escreveu 'Dom Quixote'?", options: ["Gabriel García Márquez", "Miguel de Cervantes", "Jorge Luis Borges", "Pablo Neruda"], a: "Miguel de Cervantes" },
        { q: "O que significa a sigla 'URL' na internet?", options: ["Universal Remote Link", "Uniform Resource Locator", "User Retrieval License", "Unique Reference Locator"], a: "Uniform Resource Locator" },
        { q: "Qual o metal mais abundante na crosta terrestre?", options: ["Ferro", "Cobre", "Alumínio", "Ouro"], a: "Alumínio" },
        { q: "Quem formulou a Teoria da Relatividade Geral?", options: ["Isaac Newton", "Niels Bohr", "Albert Einstein", "Galileu Galilei"], a: "Albert Einstein" },
        { q: "Qual é o maior órgão do corpo humano?", options: ["Coração", "Fígado", "Cérebro", "Pele"], a: "Pele" },
        { q: "Em que ano foi construído o Muro de Berlim?", options: ["1945", "1961", "1989", "1953"], a: "1961" },
        { q: "Qual é a unidade de medida de resistência elétrica?", options: ["Ampère", "Volt", "Ohm", "Watt"], a: "Ohm" },
        { q: "Qual civilização antiga construiu Machu Picchu?", options: ["Maias", "Astecas", "Incas", "Egípcios"], a: "Incas" },
        { q: "Quem é considerado o 'Pai da Computação'?", options: ["Bill Gates", "Alan Turing", "Steve Jobs", "Tim Berners-Lee"], a: "Alan Turing" }
    ]
};

// --- Variáveis Globais ---
let currentQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let playerName = "";
let timer;
// TEMPO OBRIGATÓRIO: 30 segundos
const TIME_LIMIT_SECONDS = 30; 

// --- Elementos do DOM ---
const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const endScreen = document.getElementById('end-screen');
const startButton = document.getElementById('start-button');
const restartButton = document.getElementById('restart-button');
const playerNameInput = document.getElementById('player-name');
const levelButtons = document.querySelectorAll('.level-btn');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const scoreDisplay = document.getElementById('score-display');
const timerDisplay = document.getElementById('timer-display');
const timerBar = document.getElementById('timer-bar');
const questionCounterDisplay = document.getElementById('question-counter');
const finalPlayerName = document.getElementById('final-player-name');
const finalScore = document.getElementById('final-score');
const soundCorrect = document.getElementById('sound-correct');
const soundIncorrect = document.getElementById('sound-incorrect');

let selectedLevel = null;

// --- Funções de Controle de Tela ---

function showScreen(screenId) {
    const screens = [startScreen, quizScreen, endScreen];
    screens.forEach(screen => {
        screen.classList.remove('active');
        if (screen.id === screenId) {
            screen.classList.add('active');
        }
    });
}

function updateScoreDisplay() {
    scoreDisplay.textContent = `🏅 Pontos: ${score}`;
}

// --- Funções do Timer ---

function startTimer() {
    let timeLeft = TIME_LIMIT_SECONDS;
    updateTimerDisplay(timeLeft);
    
    clearInterval(timer);

    timer = setInterval(() => {
        timeLeft--;
        updateTimerDisplay(timeLeft);

        if (timeLeft <= 0) {
            clearInterval(timer);
            handleAnswer(null, true); // Tempo esgotado
        }
    }, 1000);
}

function updateTimerDisplay(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    timerDisplay.textContent = `⏱️ ${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
    
    // Atualiza a barra de progresso
    const percentage = (seconds / TIME_LIMIT_SECONDS) * 100;
    timerBar.style.width = `${percentage}%`;
    
    // Alerta visual quando o tempo está acabando (últimos 5 segundos)
    if (seconds <= 5) {
        timerBar.style.backgroundColor = 'var(--incorrect-color)';
    } else {
        timerBar.style.backgroundColor = 'var(--secondary-color)';
    }
}

// --- Funções do Quiz ---

function loadQuestion() {
    if (currentQuestionIndex < currentQuestions.length) {
        startTimer();
        const qData = currentQuestions[currentQuestionIndex];
        
        questionCounterDisplay.textContent = `Pergunta ${currentQuestionIndex + 1} de ${currentQuestions.length}`;
        questionText.textContent = qData.q;
        optionsContainer.innerHTML = ''; 

        qData.options.forEach(option => {
            const button = document.createElement('button');
            button.className = 'option-btn';
            button.textContent = option;
            button.onclick = () => handleAnswer(option, false);
            optionsContainer.appendChild(button);
        });
    } else {
        endGame();
    }
}

function handleAnswer(selectedOption, isTimeout) {
    clearInterval(timer); 
    const qData = currentQuestions[currentQuestionIndex];
    const isCorrect = selectedOption === qData.a;
    const buttons = optionsContainer.querySelectorAll('.option-btn');

    // Desabilita e marca botões
    buttons.forEach(button => {
        button.onclick = null;
        button.classList.add('disabled');
        if (button.textContent === qData.a) {
            button.classList.add('correct');
        } else if (button.textContent === selectedOption) {
            button.classList.add('incorrect');
        }
    });

    if (isTimeout) {
        soundIncorrect.play();
        questionText.textContent = `⏰ Tempo Esgotado! A resposta correta era: ${qData.a}`;
    } else if (isCorrect) {
        score++;
        soundCorrect.play();
    } else {
        soundIncorrect.play();
        questionText.textContent = `❌ Incorreto! A resposta correta era: ${qData.a}`;
    }

    updateScoreDisplay();

    // Avança após 1.8s
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < currentQuestions.length) {
            loadQuestion();
        } else {
            endGame();
        }
    }, 1800); 
}

function startGame() {
    playerName = playerNameInput.value.trim();
    if (!playerName || !selectedLevel) return; // Garante que o nome e nível foram escolhidos

    // Reseta estado do jogo
    currentQuestions = allQuestions[selectedLevel];
    currentQuestionIndex = 0;
    score = 0;
    updateScoreDisplay();

    showScreen('quiz-screen');
    loadQuestion();
}

function endGame() {
    showScreen('end-screen');
    finalPlayerName.textContent = playerName;
    finalScore.textContent = score;
}

// --- Event Listeners ---

// Validação e Nível (Nome e Nível são obrigatórios para habilitar o Iniciar)
function checkStartButton() {
    startButton.disabled = playerNameInput.value.trim() === "" || selectedLevel === null;
}

playerNameInput.addEventListener('input', checkStartButton);

levelButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        levelButtons.forEach(btn => btn.classList.remove('selected'));
        selectedLevel = e.target.getAttribute('data-level');
        e.target.classList.add('selected');
        checkStartButton();
    });
});

startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', () => {
    // Limpa estado da tela inicial
    playerNameInput.value = "";
    levelButtons.forEach(btn => btn.classList.remove('selected'));
    selectedLevel = null;
    checkStartButton(); // Desabilita Iniciar
    
    showScreen('start-screen');
});

// Inicialização
document.addEventListener('DOMContentLoaded', () => {
    showScreen('start-screen');
    // Força a desabilitação ao carregar, pois o nome está vazio
    startButton.disabled = true; 
});