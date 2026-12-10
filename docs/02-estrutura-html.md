02 — Estrutura HTML do Projeto

 1. Introdução

Nesta etapa foi desenvolvida a estrutura principal do site institucional utilizando HTML5.

O HTML é responsável por organizar os elementos da página, definir sua hierarquia e estruturar as informações apresentadas ao visitante.

 2. Configuração inicial

O documento utiliza:

- `<!DOCTYPE html>`: declara o padrão HTML5.
- `lang="pt-BR"`: define o idioma português brasileiro.
- `meta charset="UTF-8"`: permite a utilização de caracteres especiais.
- `meta name="viewport"`: auxilia na adaptação para diferentes tamanhos de tela.
- `title`: define o título apresentado na aba do navegador.
- `link`: conecta o documento HTML ao arquivo CSS.

 3. Organização da página

O site foi dividido nas seguintes áreas:

Cabeçalho (header)

Apresenta o nome do profissional e uma breve descrição dos serviços oferecidos.

Menu de navegação (nav)

Contém links internos para facilitar o acesso às seções:

- Início
- Serviços
- Sobre
- Contato

 Seção inicial (hero)

Apresenta a proposta principal do site, uma descrição dos serviços e uma imagem ilustrativa do profissional.

Também possui um botão para solicitação de orçamento.

 Seção de serviços

Apresenta os serviços oferecidos por meio de cartões individuais, utilizando as classes `servicos-container` e `card-servico`.

Seção sobre

Contém uma apresentação institucional sobre o trabalho realizado e o compromisso com a segurança.

Seção de contato

Possui um formulário para solicitação de orçamento, com campos para:

- Nome.
- Telefone.
- Serviço desejado.

Os campos obrigatórios utilizam o atributo `required`.

 Rodapé (footer)

Apresenta a identificação institucional e o ano de referência do projeto.

4. Integração com outros arquivos

O HTML está conectado a dois arquivos principais:

- `style.css`: responsável pela apresentação visual e estilização.
- `script.js`: destinado à implementação das interações e funcionalidades com JavaScript.

A imagem principal está armazenada na pasta `imagens`, com o nome `eletricista.jpg`.

 5. Recursos HTML utilizados

Durante a construção da página foram utilizados:

- Elementos semânticos do HTML5.
- Títulos e parágrafos.
- Links internos com identificadores.
- Imagens com descrição alternativa (`alt`).
- Formulários.
- Campos de texto e telefone.
- Listas de opções com `select`.
- Botões de interação.
- Identificadores (`id`) e classes (`class`).

6. Considerações técnicas

A estrutura foi desenvolvida buscando organização, clareza e facilidade de manutenção.

A separação entre HTML, CSS e JavaScript permite que cada tecnologia desempenhe sua função específica no projeto.

7. Status

Estrutura HTML inicial desenvolvida e publicada no GitHub Pages. Melhorias e novas funcionalidades previstas para as próximas etapas.