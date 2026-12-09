
// Pequena interação: destaca o link da postagem ao clicar.
document.querySelectorAll(".botao").forEach((botao) => {
  botao.addEventListener("click", (evento) => {
    evento.preventDefault();

    const artigo = botao.closest("article");
    const titulo = artigo.querySelector("h2").textContent;

    alert(`Você selecionou: ${titulo}`);
  });
});

// Botão para alternar entre tema claro e escuro.
const btnTemaEscuro = document.querySelector(".btn-tema-escuro");

btnTemaEscuro.addEventListener("click", mudaTema);

function mudaTema() {
  const corpoPagina = document.body;

  if (corpoPagina.classList.contains("tema-escuro")) {
    corpoPagina.classList.remove("tema-escuro");
    btnTemaEscuro.textContent = "🌙";
  } else {
    corpoPagina.classList.add("tema-escuro");
    btnTemaEscuro.textContent = "☀️";
  }
}

// Botão para voltar ao topo da página.
const btnVoltarTopo = document.querySelector(".btn-voltar-topo");

btnVoltarTopo.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});
