const perguntas = [
  { pergunta: "O primeiro polonês registrado em terras brasileiras foi:",
    opcoes: ["Bronislau Rymkiewicz", "Adalberto Męciński", "Pedro Luís Chernoviz", "Alexandre Brodowski"],
    correta: 1 },
  { pergunta: "Em qual ano começou a imigração polonesa organizada para o Brasil?",
    opcoes: ["1822", "1869", "1889", "1918"],
    correta: 1 },
  { pergunta: "Qual estado brasileiro recebeu o maior número de imigrantes poloneses no final do século XIX e início do XX?",
    opcoes: ["Santa Catarina", "Paraná", "São Paulo", "Rio Grande do Sul"],
    correta: 1 },
  { pergunta: "Verdadeiro ou falso: O governo Vargas (anos 1930) proibiu o ensino do idioma polonês em escolas comunitárias.",
    opcoes: ["Verdadeiro", "Falso"],
    correta: 0 },
  { pergunta: "Entre 1890 e 1914, aproximadamente quantos poloneses desembarcaram no Brasil?",
    opcoes: ["8.000", "35.000", "96.000", "250.000"],
    correta: 2 },
  { pergunta: "Sobre a culinária polonesa no Brasil, qual das opções não pertence a essa tradição?",
    opcoes: ["Pierogi", "Bigos", "Sernik", "Feijoada"],
    correta: 3 },
  { pergunta: "Qual cidade é considerada um dos maiores centros da cultura polonesa fora da Europa?",
    opcoes: ["Porto Alegre", "São Mateus do Sul", "Curitiba", "Brasília"],
    correta: 2 },
  { pergunta: "Em 1918, o Brasil foi o primeiro país da América do Sul a:",
    opcoes: ["Criar colônias polonesas agrícolas", "Reconhecer a independência da Polônia", "Assinar acordo comercial com a Polônia", "Criar a BRASPOL"],
    correta: 1 },
  { pergunta: "Quem foi um médico polonês que se destacou no Brasil no século XIX, ajudando a fundar a Academia Imperial de Medicina do RJ?",
    opcoes: ["Pedro Luís Chernoviz", "Paweł Strzelecki", "Ricardo Lewandowski", "Norton Morozowicz"],
    correta: 0 },
  { pergunta: "Verdadeiro ou falso: Hoje existem cerca de 1,5 a 2 milhões de descendentes de poloneses no Brasil, embora algumas estimativas cheguem a 5 milhões.",
    opcoes: ["Verdadeiro", "Falso"],
    correta: 0 }
];

let perguntaAtual = 0;
let acertos = 0;

const startScreen = document.getElementById("startScreen");
const quizScreen = document.getElementById("quizScreen");
const quizDiv = document.getElementById("quiz");
const resultP = document.getElementById("result");
const nextBtn = document.getElementById("nextBtn");
const restartBtn = document.getElementById("restartBtn");
const scoreBtn = document.getElementById("scoreBtn");
const progress = document.getElementById("progress");

function iniciarQuiz() {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  mostrarPergunta();
}

function atualizarProgresso() {
  let pct = ((perguntaAtual + 1) / perguntas.length) * 100;
  progress.style.width = pct + "%";
}

function mostrarPergunta() {
  const q = perguntas[perguntaAtual];
  quizDiv.innerHTML = `
    <div class="question">${q.pergunta}</div>
    <div class="options">
      ${q.opcoes.map((op, i) => `<button class="optionBtn" onclick="verificarResposta(${i}, this)">${op}</button>`).join("")}
    </div>
  `;
  resultP.textContent = "";
  nextBtn.classList.add("hidden");
  atualizarProgresso();
}

function verificarResposta(opcao, btn) {
  const botoes = document.querySelectorAll(".optionBtn");
  botoes.forEach(b => b.disabled = true);

  if (opcao === perguntas[perguntaAtual].correta) {
    resultP.textContent = "✅ Resposta correta!";
    btn.classList.add("correct");
    acertos++;
  } else {
    resultP.textContent = "❌ Resposta errada!";
    btn.classList.add("wrong");
    botoes[perguntas[perguntaAtual].correta].classList.add("correct");
(navigator.vibrate) 
      navigator.vibrate(500);
    
     {
  
  nextBtn.classList.remove("hidden");
}
  }
  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  perguntaAtual++;
  if (perguntaAtual < perguntas.length) {
    mostrarPergunta();
  } else {
    mostrarResultadoFinal();
  }
});

function mostrarResultadoFinal() {
  quizDiv.innerHTML = `<p class="final-score">🏆 Você acertou <strong>${acertos}</strong> de <strong>${perguntas.length}</strong> perguntas! 🇵🇱</p>`;
  resultP.textContent = "";
  nextBtn.classList.add("hidden");
  restartBtn.classList.remove("hidden");
}

restartBtn.addEventListener("click", () => {
  perguntaAtual = 0;
  acertos = 0;
  restartBtn.classList.add("hidden");
  mostrarPergunta();
});

scoreBtn.addEventListener("click", () => {
  alert(`📊 Pontuação atual: ${acertos} acertos até agora.`);
});
