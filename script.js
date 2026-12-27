// Calculadora
// Projeto da aula "Construindo uma calculadora" do curso
// "Introdução ao Desenvolvimento Web: HTML, CSS e JavaScript"
// Programa Trilhas Inova - Trilha Desenvolvimento Frontend
//
// A estrutura (HTML) e o visual (CSS) seguem a aula. A lógica abaixo
// aplica o conteúdo das aulas de manipulação do DOM e eventos:
// clicar nos botões monta a expressão no visor, "C" limpa e "=" calcula.

const display = document.getElementById("display");
const botoes = document.querySelectorAll(".botoes button");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    const valor = botao.dataset.valor;

    if (valor === "C") {
      display.value = "";
    } else if (valor === "=") {
      calcular();
    } else {
      display.value += valor;
    }
  });
});

function calcular() {
  const expressao = display.value;

  if (expressao === "") {
    return;
  }

  try {
    // A expressão só contém dígitos, ponto e operadores,
    // pois é montada apenas pelos botões da calculadora.
    const resultado = Function(`"use strict"; return (${expressao})`)();
    display.value = resultado;
  } catch (erro) {
    display.value = "Erro";
  }
}
