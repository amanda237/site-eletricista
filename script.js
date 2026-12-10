
const formulario = document.getElementById("form-orcamento");

formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefoneCliente = document.getElementById("telefone").value;
    const servico = document.getElementById("servico").value;

    const telefoneProfissional = "555194092695";

    const mensagem =
        `Olá! Meu nome é ${nome}. ` +
        `Meu telefone é ${telefoneCliente}. ` +
        `Gostaria de solicitar um orçamento para: ${servico}.`;

    const link = `https://wa.me/${telefoneProfissional}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");

});
