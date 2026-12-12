const pesquisa = document.getElementById("pesquisaMonstro");
const monstros = document.querySelectorAll("#monstros .card");

pesquisa.addEventListener("input", function() {
    const texto = pesquisa.value.toLowerCase();

    monstros.forEach(function(monstro) {
        const nome = monstro.textContent.toLowerCase();

        if (nome.includes(texto)) {
            monstro.parentElement.style.display = "";
        } else {
            monstro.parentElement.style.display = "none";
        }
    });
});