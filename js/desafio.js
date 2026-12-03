document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#challenge-form");
  const result = document.querySelector("#challenge-result");
  const scoreCopy = document.querySelector("#score-copy");
  const reset = document.querySelector("#reset-challenge");
  if (!form || !result) return;
  const issues = {
    contrast: ["Contraste insuficiente", "O texto do botão tem pouco contraste com o fundo. Use uma combinação que seja fácil de ler."],
    label: ["Rótulos e campos", "Os campos têm rótulos visíveis na simulação, mas a interface pode ser melhorada com instruções claras e associação programática entre rótulo e campo. Observe também se o nome do campo é fácil de identificar."],
    button: ["Texto do botão", "“Clique aqui” não informa o resultado da ação. Prefira um texto específico, como “Enviar inscrição”."],
    error: ["Mensagem de erro", "“Erro!” não explica o que aconteceu nem como corrigir. Uma mensagem útil diz, por exemplo, “Informe um e-mail válido”."]
  };
  const correct = ["contrast", "button", "error"];
  form.addEventListener("submit", event => {
    event.preventDefault();
    const chosen = [...form.querySelectorAll('input[name="issue"]:checked')].map(input => input.value);
    const found = chosen.filter(value => correct.includes(value)).length;
    const missed = correct.filter(value => !chosen.includes(value));
    const extra = chosen.filter(value => !correct.includes(value));
    result.hidden = false;
    let html = `<h3>Você identificou ${found} de ${correct.length} barreiras principais.</h3>`;
    if (!chosen.length) html += "<p>Você ainda não selecionou nenhuma opção. Leia novamente e tente identificar as barreiras.</p>";
    html += "<ul>";
    correct.forEach(key => {
      html += `<li><strong>${issues[key][0]}:</strong> ${issues[key][1]} ${chosen.includes(key) ? "✓ Você marcou esta opção." : "↗ Esta era uma barreira a identificar."}</li>`;
    });
    if (extra.length) html += `<li><strong>Boa observação:</strong> ${issues.label[1]}</li>`;
    html += "</ul>";
    result.innerHTML = html;
    scoreCopy.textContent = `Você marcou ${found} de ${correct.length} barreiras principais. Use as explicações para revisar suas escolhas.`;
  });
  reset.addEventListener("click", () => {
    form.reset(); result.hidden = true; result.innerHTML = "";
    scoreCopy.textContent = "Você pode identificar até 3 barreiras principais nesta demonstração.";
    form.querySelector("input").focus();
  });
});