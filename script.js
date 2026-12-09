// Pequena interação: destaca o link da postagem ao clicar.
document.querySelectorAll(".botao").forEach((botao) => {
  botao.addEventListener("click", (evento) => {
    evento.preventDefault();
    const artigo = botao.closest("article");
    const titulo = artigo.querySelector("h2").textContent;
    alert(`Você selecionou: ${titulo}`);
  });
});
