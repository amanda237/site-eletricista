# Etapa 4 — JavaScript e funcionalidades

 1. Introdução

Nesta etapa, foi desenvolvido o JavaScript responsável por adicionar funcionalidades e interatividade ao site do eletricista.

O objetivo principal foi permitir que os visitantes solicitem orçamentos diretamente pelo formulário, com encaminhamento automático das informações para o WhatsApp do profissional.

Tecnologias utilizadas:
- HTML5
- CSS3
- JavaScript

 2. Integração com o formulário

O JavaScript identifica o formulário HTML por meio do método `getElementById()`.

```javascript
const formulario = document.getElementById("form-orcamento");
const campoTelefone = document.getElementById("telefone");
```

O formulário coleta três informações:
- Nome do cliente.
- Telefone para contato.
- Serviço desejado.

 3. Máscara automática de telefone

Foi implementada uma máscara para organizar automaticamente os números digitados pelo visitante.

Exemplos:

- Telefone celular: (51) 99999-9999.
- Telefone fixo: (51) 3333-9999.

O código utiliza:

- `addEventListener("input")`: acompanha a digitação.
- `replace(/\D/g, "")`: remove caracteres que não sejam números.
- `slice(0, 11)`: limita a entrada a 11 dígitos.
- `replace()`: organiza o número no formato brasileiro.

 4. Validação do telefone

O JavaScript verifica se o telefone possui 10 ou 11 dígitos.

```javascript
if (telefoneCliente.length !== 10 && telefoneCliente.length !== 11) {
    alert("Digite um telefone válido com DDD.");
    campoTelefone.focus();
    return;
}
```

Essa validação impede o envio de números incompletos.

O formulário HTML também utiliza o atributo `required` para exigir o preenchimento dos campos.

5. Integração com WhatsApp

Após o preenchimento correto, o JavaScript captura as informações e constrói uma mensagem automática.

```javascript
const mensagem =
    `Olá! Meu nome é ${nome}. ` +
    `Meu telefone é ${telefoneCliente}. ` +
    `Gostaria de solicitar um orçamento para: ${servico}.`;
```

O link de integração é criado utilizando:

```javascript
const link = `https://wa.me/${telefoneProfissional}?text=${encodeURIComponent(mensagem)}`;
```

O método `encodeURIComponent()` prepara o texto para ser utilizado na URL.

O método `window.open(link, "_blank")` abre o WhatsApp em uma nova aba.

 6. Limpeza automática do formulário

Depois de preparar a solicitação, o formulário é reiniciado.

```javascript
formulario.reset();
```

Isso limpa os campos e permite que outro visitante faça uma nova solicitação.

 7. Mensagem de confirmação

Foi planejada uma mensagem visual para informar ao visitante que o WhatsApp foi aberto e que a mensagem está pronta para ser enviada.

Texto utilizado:

"Solicitação preparada com sucesso! O WhatsApp foi aberto para você enviar sua mensagem."

O elemento HTML utiliza inicialmente `display: none`, e o JavaScript altera sua exibição para `block`.

Importante: essa confirmação indica que o WhatsApp foi aberto, não que o profissional já recebeu a mensagem.

 8. Código JavaScript completo

O código reúne as funcionalidades desenvolvidas:

```javascript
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

    // VALIDAÇÃO DO TELEFONE
    if (telefoneCliente.length !== 10 && telefoneCliente.length !== 11) {
        alert("Digite um telefone válido com DDD.");
        campoTelefone.focus();
        return;
    }

    const telefoneProfissional = "555194092695";

    // MONTAGEM DA MENSAGEM
    const mensagem =
        `Olá! Meu nome é ${nome}. ` +
        `Meu telefone é ${telefoneCliente}. ` +
        `Gostaria de solicitar um orçamento para: ${servico}.`;

    // LINK DO WHATSAPP
    const link = `https://wa.me/${telefoneProfissional}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, "_blank");

    // CONFIRMAÇÃO VISUAL
    const confirmacao = document.getElementById("mensagem-confirmacao");
    confirmacao.style.display = "block";

    // LIMPEZA DO FORMULÁRIO
    formulario.reset();

});
```

 9. Testes e resultados

| Funcionalidade | Resultado |
|---|---|
| Preenchimento obrigatório | Funcionando |
| Máscara automática | Funcionando |
| Formatação de celular | Funcionando |
| Formatação de telefone fixo | Funcionando |
| Limite de 11 dígitos | Implementado |
| Validação de quantidade de dígitos | Implementada |
| Integração com WhatsApp | Funcionando |
| Limpeza automática | Funcionando |
| Mensagem de confirmação | Implementada, validar visualmente |

10. Conceitos de JavaScript aprendidos

Durante esta etapa foram utilizados:

- `const`: declaração de constantes.
- `let`: declaração de variáveis que podem mudar.
- `addEventListener()`: captura eventos.
- `function()`: criação de funções.
- `if / else`: estruturas condicionais.
- `replace()`: substituição de caracteres.
- `slice()`: seleção de partes de uma string.
- `.value`: captura valores de campos HTML.
- `preventDefault()`: impede o comportamento padrão do formulário.
- `window.open()`: abertura de uma nova aba.
- `encodeURIComponent()`: codificação de texto para URLs.
- `reset()`: reinicialização do formulário.

 11. Conclusão

Nesta etapa, o site passou a contar com funcionalidades interativas, permitindo que o visitante solicite um orçamento sem precisar copiar manualmente as informações ou procurar o contato do profissional.

A integração entre HTML, CSS, JavaScript e WhatsApp representa a primeira versão funcional do sistema de solicitação de orçamentos.

Próxima etapa: aprimoramento da experiência do usuário, melhorias visuais e novas funcionalidades para o site.
