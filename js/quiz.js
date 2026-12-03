document.addEventListener("DOMContentLoaded", () => {
  const questions = [
    {q:"Qual é a principal diferença entre UX e UI?", options:["UX trata da experiência geral; UI trata dos elementos da interface.","UX é programação e UI é apenas desenho.","UX e UI significam exatamente a mesma coisa.","UI só existe em aplicativos de celular."], answer:0, explanation:"UX (User Experience) considera como a pessoa vivencia o produto. UI (User Interface) reúne os elementos visuais e interativos, como botões, menus e campos."},
    {q:"Qual prática ajuda pessoas com baixa visão a ler um texto?", options:["Usar letras muito pequenas para caber mais conteúdo.","Usar texto e fundo com contraste suficiente.","Transmitir avisos apenas com a cor vermelha.","Colocar todo o texto em itálico."], answer:1, explanation:"Contraste adequado, tamanho confortável e espaçamento ajudam na leitura. Para texto comum, a WCAG recomenda razão de contraste de pelo menos 4,5:1 no nível AA."},
    {q:"Para que serve o texto alternativo (alt) em uma imagem informativa?", options:["Para repetir sempre o nome do arquivo.","Para deixar a página mais colorida.","Para comunicar o significado relevante da imagem a quem não consegue vê-la.","Para substituir todos os títulos da página."], answer:2, explanation:"Um atributo alt contextualizado pode comunicar o conteúdo ou a função da imagem a pessoas que usam leitores de tela ou quando a imagem não carrega."},
    {q:"Como testar a navegação por teclado?", options:["Desconectar a internet.","Usar apenas o mouse.","Aumentar o brilho da tela.","Percorrer links, campos e botões com Tab e ativá-los com as teclas apropriadas."], answer:3, explanation:"A navegação por teclado permite usar a interface sem mouse. O foco deve estar visível e a ordem deve ser lógica."},
    {q:"Qual texto de botão é mais claro para enviar um cadastro?", options:["Clique aqui","Enviar inscrição","Avançar talvez","Botão 1"], answer:1, explanation:"Um rótulo específico descreve a ação e ajuda a pessoa a prever o que vai acontecer."}
  ];
  let current = 0, score = 0, answered = false;
  const count = document.querySelector("#question-count"), fill = document.querySelector("#progress-fill");
  const number = document.querySelector("#question-number"), title = document.querySelector("#question-title");
  const options = document.querySelector("#answer-options"), form = document.querySelector("#answer-form");
  const check = document.querySelector("#check-answer"), feedback = document.querySelector("#answer-feedback"), next = document.querySelector("#next-question");
  const area = document.querySelector("#question-area"), finish = document.querySelector("#quiz-finish");
  function render() {
    answered = false; const q = questions[current];
    count.textContent = `Pergunta ${current + 1} de ${questions.length}`;
    fill.style.width = `${((current + 1) / questions.length) * 100}%`;
    number.textContent = current + 1; title.textContent = q.q;
    options.innerHTML = '<legend class="visually-hidden">Selecione uma resposta</legend>';
    q.options.forEach((option, i) => {
      const label = document.createElement("label"); label.className = "answer-option";
      const input = document.createElement("input"); input.type = "radio"; input.name = "answer"; input.value = i; input.required = true;
      const text = document.createElement("span"); text.textContent = option;
      label.append(input, text); options.append(label);
    });
    check.hidden = false; check.disabled = false; feedback.hidden = true; feedback.textContent = ""; next.hidden = true;
    next.textContent = current === questions.length - 1 ? "Ver resultado final →" : "Próxima pergunta →";
  }
  form.addEventListener("submit", event => {
    event.preventDefault(); if (answered) return;
    const selected = form.querySelector('input[name="answer"]:checked');
    if (!selected) { feedback.hidden = false; feedback.className = "feedback incorrect"; feedback.textContent = "Escolha uma resposta antes de continuar."; return; }
    answered = true; const q = questions[current]; const correct = Number(selected.value) === q.answer;
    if (correct) score++;
    feedback.hidden = false; feedback.className = `feedback ${correct ? "correct" : "incorrect"}`;
    feedback.innerHTML = `<strong>${correct ? "Resposta correta!" : "Ainda não. Vamos aprender:"}</strong><p>${q.explanation}</p>`;
    check.hidden = true; next.hidden = false;
    options.querySelectorAll("input").forEach(input => input.disabled = true);
  });
  next.addEventListener("click", () => {
    if (current < questions.length - 1) { current++; render(); title.focus?.(); }
    else {
      area.hidden = true; finish.hidden = false;
      document.querySelector("#final-score").textContent = `Você acertou ${score} de ${questions.length} perguntas (${Math.round(score / questions.length * 100)}%).`;
      document.querySelector("#final-message").textContent = score === questions.length ? "Excelente! Você concluiu todas as perguntas corretamente." : score >= 3 ? "Bom trabalho! Revise as explicações das perguntas para consolidar o aprendizado." : "Continue praticando. Volte aos conteúdos e tente novamente — aprender leva tempo.";
    }
  });
  document.querySelector("#restart-quiz").addEventListener("click", () => { current = 0; score = 0; finish.hidden = true; area.hidden = false; render(); });
  render();
});