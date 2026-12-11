
const formulario = document.getElementById("form-orcamento");
const campoTelefone = document.getElementById("telefone");

// MÁSCARA DO TELEFONE
campoTelefone.addEventListener("input", function () {

    let numero = campoTelefone.value.replace(/\D/g, "").slice(0, 11);

    if (numero.length > 2) {
        numero = "(" + numero.slice(0, 2) + ") " + numero.slice(2);
    }

    if (numero.replace(/\D/g, "").length > 10) {
        numero = numero.replace(
            /^(\(\d{2}\) )(\d{5})(\d+)/,
            "$1$2-$3"
        );
    } else {
        numero = numero.replace(
            /^(\(\d{2}\) )(\d{4})(\d+)/,
            "$1$2-$3"
        );
    }

    campoTelefone.value = numero;

});

// ENVIO DO FORMULÁRIO
formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const telefoneCliente = campoTelefone.value.replace(/\D/g, "");
    const servico = document.getElementById("servico").value;

    // Validação do telefone
    if (telefoneCliente.length !== 10 && telefoneCliente.length !== 11) {
        alert("Digite um telefone válido com DDD.");
        campoTelefone.focus();
        return;
    }

    const telefoneProfissional = "555194092695";

    const mensagem =
        `Olá! Meu nome é ${nome}. ` +
        `Meu telefone é ${telefoneCliente}. ` +
        `Gostaria de solicitar um orçamento para: ${servico}.`;

    const link = `https://wa.me/${telefoneProfissional}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");

const confirmacao = document.getElementById("mensagem-confirmacao");

confirmacao.style.display = "block";

formulario.reset();
});
// MENU HAMBÚRGUER

const menuBotao = document.getElementById("menu-botao");
const menuLinks = document.getElementById("menu-links");

// Abrir e fechar o menu
menuBotao.addEventListener("click", function () {

    menuLinks.classList.toggle("ativo");

    const menuAberto = menuLinks.classList.contains("ativo");

    menuBotao.setAttribute("aria-expanded", menuAberto);

    menuBotao.setAttribute(
        "aria-label",
        menuAberto ? "Fechar menu" : "Abrir menu"
    );

    menuBotao.textContent = menuAberto ? "✕" : "☰";

});

// Fechar o menu ao selecionar uma seção
menuLinks.querySelectorAll("a").forEach(function (link) {

    link.addEventListener("click", function () {

        menuLinks.classList.remove("ativo");

        menuBotao.setAttribute("aria-expanded", "false");

        menuBotao.setAttribute("aria-label", "Abrir menu");

        menuBotao.textContent = "☰";

    });

});
