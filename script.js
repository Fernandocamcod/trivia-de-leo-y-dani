const questions = {
    fisica: [
        { q: "¿Cuál es la unidad de la fuerza?", a: ["Newton", "Joule", "Pascal", "Watt"], correct: 0, dif: "Fácil" },
        { q: "¿Partícula con carga negativa?", a: ["Protón", "Neutrón", "Electrón", "Positrón"], correct: 2, dif: "Fácil" },
        { q: "¿Qué mide un voltímetro?", a: ["Corriente", "Potencia", "Voltaje", "Calor"], correct: 2, dif: "Fácil" },
        { q: "¿Velocidad de la luz (aprox)?", a: ["300 mil km/s", "150 mil km/s", "1000 km/h", "300 mil m/s"], correct: 0, dif: "Medio" },
        { q: "¿Quién propuso E=mc²?", a: ["Newton", "Einstein", "Tesla", "Bohr"], correct: 1, dif: "Medio" },
        { q: "¿Qué mide la escala Kelvin?", a: ["Presión", "Masa", "Temperatura", "Fuerza"], correct: 2, dif: "Medio" },
        { q: "La gravedad en la Tierra es:", a: ["10.5 m/s²", "9.81 m/s²", "8.5 m/s²", "9.0 m/s²"], correct: 1, dif: "Medio" },
        { q: "¿Dispositivo que almacena carga?", a: ["Diodo", "Resistor", "Capacitor", "Switch"], correct: 2, dif: "Difícil" },
        { q: "¿Qué color tiene más energía?", a: ["Rojo", "Verde", "Azul", "Violeta"], correct: 3, dif: "Difícil" },
        { q: "¿Ley de acción y reacción es la...?", a: ["1ra", "2da", "3ra", "4ta"], correct: 2, dif: "Difícil" }
    ],
    quimica: [
        { q: "¿Símbolo del Oro?", a: ["Ag", "Fe", "Au", "Or"], correct: 2, dif: "Fácil" },
        { q: "¿pH del agua pura?", a: ["0", "14", "7", "5"], correct: 2, dif: "Fácil" },
        { q: "¿Gas vital para respirar?", a: ["Nitrógeno", "Oxígeno", "Helio", "Argón"], correct: 1, dif: "Fácil" },
        { q: "¿Cuántos protones tiene el Hidrógeno?", a: ["0", "1", "2", "3"], correct: 1, dif: "Medio" },
        { q: "¿Elemento de la vida orgánica?", a: ["Calcio", "Hierro", "Carbono", "Zinc"], correct: 2, dif: "Medio" },
        { q: "¿Estado del mercurio a 25°C?", a: ["Sólido", "Líquido", "Gaseoso", "Plasma"], correct: 1, dif: "Medio" },
        { q: "¿Quién creó la tabla periódica?", a: ["Dalton", "Mendeleiev", "Curie", "Nobel"], correct: 1, dif: "Medio" },
        { q: "¿Enlace que comparte electrones?", a: ["Iónico", "Metálico", "Covalente", "Puente"], correct: 2, dif: "Difícil" },
        { q: "¿Fórmula del Ácido Sulfúrico?", a: ["HCl", "H2O", "H2SO4", "NH3"], correct: 2, dif: "Difícil" },
        { q: "¿Partícula neutra del núcleo?", a: ["Protón", "Electrón", "Neutrón", "Quark"], correct: 2, dif: "Difícil" }
    ]
};

let game = {
    questions: [],
    index: 0,
    score: 0,
    timer: 15,
    interval: null
};

const pointsByDifficulty = { "Fácil": 100, "Medio": 200, "Difícil": 300 };

function startTrivia(category) {
    document.getElementById('home-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    
    game.questions = [...questions[category]].sort(() => Math.random() - 0.5);
    game.index = 0;
    game.score = 0;
    renderQuestion();
}

function renderQuestion() {
    clearInterval(game.interval);
    if (game.index >= game.questions.length) return endGame();

    const data = game.questions[game.index];
    document.getElementById('question-text').innerText = data.q;
    document.getElementById('difficulty').innerText = data.dif;
    
    const grid = document.getElementById('answer-grid');
    grid.innerHTML = '';
    
    data.a.forEach((option, i) => {
        const btn = document.createElement('button');
        btn.innerText = option;
        btn.onclick = () => checkAnswer(i, btn);
        grid.appendChild(btn);
    });

    game.timer = 15;
    startTimer();
    updateProgress();
}

function startTimer() {
    const display = document.getElementById('timer');
    display.innerText = game.timer;
    game.interval = setInterval(() => {
        game.timer--;
        display.innerText = game.timer;
        if (game.timer <= 0) checkAnswer(-1);
    }, 1000);
}

function checkAnswer(selected, btn) {
    clearInterval(game.interval);
    const correct = game.questions[game.index].correct;
    const diff = game.questions[game.index].dif;
    const allBtns = document.querySelectorAll('#answer-grid button');

    allBtns.forEach(b => b.disabled = true);

    if (selected === correct) {
        let pts = pointsByDifficulty[diff] + (game.timer * 10);
        game.score += pts;
        btn.classList.add('correct');
    } else {
        if (btn) btn.classList.add('incorrect');
        allBtns[correct].classList.add('correct');
    }

    document.getElementById('score').innerText = game.score;
    game.index++;
    setTimeout(renderQuestion, 1500);
}

function updateProgress() {
    const percent = (game.index / game.questions.length) * 100;
    document.getElementById('progress-fill').style.width = percent + '%';
}

function endGame() {
    document.getElementById('game-screen').classList.add('hidden');
    document.getElementById('result-screen').classList.remove('hidden');
    document.getElementById('final-score').innerText = game.score;
}