/**
 * Dados das 20 atividades da prova.
 * Cada objeto contém: pergunta, resposta, explicação e código comentado.
 */
const ATIVIDADES = [
  {
    id: 1,
    titulo: "O que é um algoritmo?",
    resposta: "B",
    respostaTexto: "Sequência finita de passos lógicos para resolver um problema.",
    explicacao: `
      Um <strong>algoritmo</strong> não é um programa pronto nem uma variável.
      É a receita: passos ordenados, finitos e bem definidos para chegar a um resultado.
      Em JavaScript, traduzimos o algoritmo em código.
    `,
    codigo: `// ALGORITMO: calcular a média de 3 notas
// Passo 1 — receber as notas
const nota1 = 7.5;
const nota2 = 8.0;
const nota3 = 6.5;

// Passo 2 — somar as notas
const soma = nota1 + nota2 + nota3;

// Passo 3 — dividir pela quantidade de notas
const quantidade = 3;
const media = soma / quantidade;

// Passo 4 — exibir o resultado
console.log("Média:", media); // Saída: Média: 7.333...`
  },
  {
    id: 2,
    titulo: "Palavra-chave const",
    resposta: "D",
    respostaTexto: "const — constante que não pode ser reatribuída.",
    explicacao: `
      Use <code>const</code> quando o valor não deve mudar depois de criado.
      <code>let</code> permite reatribuição; <code>var</code> é a forma antiga.
      Não existe <code>constant</code> em JavaScript.
    `,
    codigo: `// const: valor fixo após a declaração
const PI = 3.14159;
const nomeAluno = "Maria";

// PI = 3.14;  // ERRO! Não pode reatribuir uma constante

// let: pode mudar
let contador = 0;
contador = contador + 1; // OK — agora contador vale 1

// var: forma antiga (evite em código novo)
var idade = 20;
idade = 21; // funciona, mas prefira let/const

console.log({ PI, nomeAluno, contador, idade });`
  },
  {
    id: 3,
    titulo: "Vantagem do Bootstrap 5",
    resposta: "C",
    respostaTexto: "Acelera o desenvolvimento com componentes prontos e responsivos.",
    explicacao: `
      Bootstrap oferece grid, botões, cards, navbar e formulários já estilizados.
      Você ainda precisa de HTML e JavaScript — ele não substitui nada disso.
    `,
    codigo: `<!-- HTML com Bootstrap: componentes prontos + responsividade -->
<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">

<!-- Navbar pronta -->
<nav class="navbar navbar-expand-lg navbar-dark bg-dark">
  <div class="container">
    <a class="navbar-brand" href="#">Meu Site</a>
  </div>
</nav>

<!-- Card pronto -->
<div class="container mt-4">
  <div class="card col-md-6 shadow-sm">
    <div class="card-body">
      <h5 class="card-title">Título</h5>
      <p class="card-text">Texto do card.</p>
      <button class="btn btn-primary">Ação</button>
    </div>
  </div>
</div>

<!-- Sem Bootstrap, você teria que escrever todo o CSS manualmente -->`
  },
  {
    id: 4,
    titulo: "Índice do primeiro elemento do array",
    resposta: "B",
    respostaTexto: "O índice do primeiro elemento é 0 (zero).",
    explicacao: `
      Arrays em JavaScript começam no índice <strong>0</strong>, não no 1.
      O último índice é sempre <code>length - 1</code>.
    `,
    codigo: `const frutas = ["maçã", "banana", "laranja"];

// Índices:     0        1         2
// length = 3 (quantidade de elementos)

console.log(frutas[0]); // "maçã" — PRIMEIRO elemento (índice 0)
console.log(frutas[1]); // "banana"
console.log(frutas[2]); // "laranja" — último (índice length - 1)

// frutas[3] seria undefined — não existe esse índice`
  },
  {
    id: 5,
    titulo: "Método push()",
    resposta: "A",
    respostaTexto: "push() adiciona elemento(s) ao FINAL do array.",
    explicacao: `
      <code>push()</code> → adiciona no final.
      <code>unshift()</code> → adiciona no início.
      <code>pop()</code> e <code>shift()</code> removem elementos.
    `,
    codigo: `const lista = ["HTML", "CSS"];

// push adiciona no FINAL e retorna o novo tamanho
const novoTamanho = lista.push("JavaScript");

console.log(lista);        // ["HTML", "CSS", "JavaScript"]
console.log(novoTamanho);  // 3

// Também aceita vários elementos de uma vez
lista.push("Bootstrap", "Git");
console.log(lista); // ["HTML", "CSS", "JavaScript", "Bootstrap", "Git"]`
  },
  {
    id: 6,
    titulo: "Propriedade length",
    resposta: "B",
    respostaTexto: "length retorna o número total de elementos.",
    explicacao: `
      <code>length</code> conta quantos itens existem no array.
      Muito usada em loops <code>for</code> para percorrer todos os elementos.
    `,
    codigo: `const numeros = [10, 20, 30, 40, 50];

// length = quantidade de elementos (não o último índice!)
console.log(numeros.length); // 5

// Percorrer o array com for usando length
for (let i = 0; i < numeros.length; i++) {
  // i vai de 0 até 4 (length - 1)
  console.log("Índice", i, "→ valor", numeros[i]);
}

// Array vazio
const vazio = [];
console.log(vazio.length); // 0`
  },
  {
    id: 7,
    titulo: "Operador lógico && (AND)",
    resposta: "C",
    respostaTexto: "&& retorna true só se TODAS as condições forem verdadeiras.",
    explicacao: `
      <code>&&</code> = E (AND) — todas verdadeiras → true.
      <code>||</code> = OU (OR) — pelo menos uma verdadeira → true.
      <code>!</code> = NÃO (NOT) — inverte o valor lógico.
    `,
    codigo: `const idade = 18;
const temDocumento = true;

// && exige que AMBAS sejam true
if (idade >= 18 && temDocumento) {
  console.log("Pode votar"); // Esta linha executa
}

// Exemplos da tabela verdade do &&
console.log(true && true);   // true
console.log(true && false);  // false
console.log(false && false); // false

// || (OU) — basta uma ser true
console.log(true || false);  // true

// ! (NÃO) — inverte
console.log(!true);          // false`
  },
  {
    id: 8,
    titulo: "Laço for — repetições conhecidas",
    resposta: "C",
    respostaTexto: "for é ideal quando sabemos quantas vezes repetir.",
    explicacao: `
      O <code>for</code> concentra em uma linha: inicialização, condição e incremento.
      Use <code>while</code> quando o número de repetições é incerto.
    `,
    codigo: `// for (início; condição; incremento)

// Imprimir números de 1 a 5
for (let i = 1; i <= 5; i++) {
  // i++ é o mesmo que i = i + 1
  console.log("Número:", i);
}

// Percorrer array — sabemos que são 4 elementos
const dias = ["Seg", "Ter", "Qua", "Qui"];
for (let i = 0; i < dias.length; i++) {
  console.log(dias[i]);
}

// while seria melhor quando NÃO sabemos quantas vezes:
// while (condicaoDesconhecida) { ... }`
  },
  {
    id: 9,
    titulo: "Loop infinito no while",
    resposta: "C",
    respostaTexto: "Sem atualizar a variável de controle → loop infinito.",
    explicacao: `
      No <code>while</code>, a condição precisa eventualmente ficar falsa.
      Se você esquece de incrementar/decrementar a variável, o loop nunca para.
      <strong>Não execute o exemplo abaixo sem o comentário de segurança!</strong>
    `,
    codigo: `// EXEMPLO CORRETO — a variável é atualizada
let contador = 0;

while (contador < 3) {
  console.log("Contador:", contador);
  contador++; // ESSENCIAL: sem isso → loop infinito!
}

// EXEMPLO PERIGOSO (comentado — NÃO descomente!)
// let x = 0;
// while (x < 3) {
//   console.log(x);
//   // Esqueceu x++ → condição sempre true → trava o navegador
// }

console.log("Loop terminou com sucesso.");`
  },
  {
    id: 10,
    titulo: "event.preventDefault()",
    resposta: "A",
    respostaTexto: "Impede o recarregamento da página ao enviar o formulário.",
    explicacao: `
      Por padrão, ao clicar em "Enviar", o navegador recarrega a página.
      <code>preventDefault()</code> cancela esse comportamento para validar com JavaScript primeiro.
      Veja o demo interativo na Atividade 10 da página.
    `,
    codigo: `// HTML necessário:
// <form id="meuForm">
//   <input type="email" id="email" class="form-control">
//   <button type="submit">Enviar</button>
// </form>

const form = document.getElementById("meuForm");

form.addEventListener("submit", function (event) {
  // Impede o reload da página
  event.preventDefault();

  const email = document.getElementById("email").value;

  if (email.includes("@")) {
    console.log("E-mail válido:", email);
  } else {
    console.log("E-mail inválido!");
  }
  // Só depois da validação você decidiria enviar de verdade
});`
  },
  {
    id: 11,
    titulo: "getElementById()",
    resposta: "B",
    respostaTexto: "Seleciona um elemento HTML pelo atributo id.",
    explicacao: `
      Cada <code>id</code> deve ser único na página.
      Retorna um único elemento ou <code>null</code> se não encontrar.
    `,
    codigo: `// HTML: <p id="mensagem">Olá!</p>
//         <p class="texto">Outro parágrafo</p>

// getElementById — busca pelo id (retorna 1 elemento)
const paragrafo = document.getElementById("mensagem");
paragrafo.style.color = "blue";

// Outros seletores comuns:
// getElementsByClassName("texto") → coleção (pode ter vários)
// querySelector("#mensagem")      → igual ao id com #
// querySelectorAll(".texto")      → todos com a classe

console.log(paragrafo.innerText); // "Olá!"`
  },
  {
    id: 12,
    titulo: "Grid Bootstrap — 12 colunas",
    resposta: "C",
    respostaTexto: "O grid divide a tela em 12 colunas por padrão.",
    explicacao: `
      12 colunas permitem frações fáceis: 6 = metade, 4 = um terço, 3 = um quarto.
      Sempre use <code>row</code> + <code>col-*</code> dentro de um <code>container</code>.
    `,
    codigo: `<!-- 12 colunas = 100% da largura -->
<div class="container">
  <div class="row">
    <!-- col-12 = ocupa todas as 12 colunas (100%) -->
    <div class="col-12 bg-primary text-white p-2">Largura total</div>
  </div>

  <div class="row mt-2">
    <!-- 6 + 6 = 12 → duas colunas iguais (50% cada) -->
    <div class="col-6 bg-success text-white p-2">Metade</div>
    <div class="col-6 bg-info text-white p-2">Metade</div>
  </div>

  <div class="row mt-2">
    <!-- 4 + 4 + 4 = 12 → três colunas (33% cada) -->
    <div class="col-4 bg-warning p-2">1/3</div>
    <div class="col-4 bg-warning p-2">1/3</div>
    <div class="col-4 bg-warning p-2">1/3</div>
  </div>
</div>`
  },
  {
    id: 13,
    titulo: "Classe .form-control",
    resposta: "C",
    respostaTexto: ".form-control estiliza inputs e textareas.",
    explicacao: `
      A classe correta no Bootstrap 5 é <code>form-control</code>.
      Não existem <code>form-input</code>, <code>form-field</code> ou <code>form-style</code> oficiais.
    `,
    codigo: `<!-- Campos estilizados com Bootstrap -->
<form class="container mt-3">
  <div class="mb-3">
    <label for="nome" class="form-label">Nome</label>
    <!-- form-control aplica borda, foco azul e largura 100% -->
    <input type="text" id="nome" class="form-control" placeholder="Digite seu nome">
  </div>

  <div class="mb-3">
    <label for="msg" class="form-label">Mensagem</label>
    <textarea id="msg" class="form-control" rows="3"></textarea>
  </div>

  <button type="submit" class="btn btn-primary">Enviar</button>
</form>`
  },
  {
    id: 14,
    titulo: "Classe col-md-6",
    resposta: "B",
    respostaTexto: "Em telas ≥768px, ocupa 6 de 12 colunas (50%).",
    explicacao: `
      O sufixo <code>md</code> é o breakpoint "medium" (≥768px).
      Em telas menores, sem <code>col-*</code> base, cada coluna empilha (100% largura).
    `,
    codigo: `<!-- col-md-6: metade da tela em dispositivos médios/grandes -->
<div class="container">
  <div class="row">
    <!-- Mobile: empilha (100%). Tablet/desktop: 50% cada -->
    <div class="col-md-6 bg-light border p-3">
      Coluna esquerda (50% em ≥768px)
    </div>
    <div class="col-md-6 bg-light border p-3">
      Coluna direita (50% em ≥768px)
    </div>
  </div>
</div>

<!-- Breakpoints Bootstrap 5:
     sm ≥576px | md ≥768px | lg ≥992px | xl ≥1200px | xxl ≥1400px -->`
  },
  {
    id: 15,
    titulo: "Instrução break",
    resposta: "C",
    respostaTexto: "break interrompe o loop imediatamente.",
    explicacao: `
      <code>break</code> sai do loop por completo.
      <code>continue</code> pula apenas a iteração atual e continua o loop.
      <code>return</code> sai de uma função, não só do loop.
    `,
    codigo: `const notas = [5, 7, 3, 9, 2];

// Buscar a primeira nota >= 7
for (let i = 0; i < notas.length; i++) {
  if (notas[i] >= 7) {
    console.log("Aprovado na posição", i, "nota:", notas[i]);
    break; // PARA o loop — não verifica o restante
  }
}

// continue pula só esta volta
for (let n of notas) {
  if (n < 5) {
    continue; // pula reprovados, mas continua o loop
  }
  console.log("Nota ok:", n);
}`
  },
  {
    id: 16,
    titulo: "Método pop()",
    resposta: "C",
    respostaTexto: "pop() remove e retorna o ÚLTIMO elemento do array.",
    explicacao: `
      <code>pop()</code> → remove do final.
      <code>shift()</code> → remove do início.
      Ambos retornam o elemento removido e reduzem o <code>length</code>.
    `,
    codigo: `const pilha = ["A", "B", "C", "D"];

// pop remove do FINAL
const removido = pilha.pop();

console.log(removido); // "D" — elemento retornado
console.log(pilha);      // ["A", "B", "C"]
console.log(pilha.length); // 3

// shift remove do INÍCIO (contrário do pop)
const primeiro = pilha.shift();
console.log(primeiro); // "A"
console.log(pilha);    // ["B", "C"]`
  },
  {
    id: 17,
    titulo: "Matriz (array de arrays)",
    resposta: "B",
    respostaTexto: "Matriz = array que contém outros arrays (2 dimensões).",
    explicacao: `
      Pense em linhas e colunas, como uma tabela.
      Acesso: <code>matriz[linha][coluna]</code>.
    `,
    codigo: `// Matriz 3x3 (3 linhas, 3 colunas)
const tabuleiro = [
  ["X", "O", "X"],  // linha 0
  ["O", "X", "O"],  // linha 1
  ["X", "O", "X"]   // linha 2
];

// Acessar elemento: matriz[linha][coluna]
console.log(tabuleiro[0][0]); // "X" — linha 0, coluna 0
console.log(tabuleiro[1][2]); // "O" — linha 1, coluna 2

// Percorrer matriz com for aninhado
for (let linha = 0; linha < tabuleiro.length; linha++) {
  for (let coluna = 0; coluna < tabuleiro[linha].length; coluna++) {
    console.log(\`[\${linha}][\${coluna}] = \${tabuleiro[linha][coluna]}\`);
  }
}`
  },
  {
    id: 18,
    titulo: "console.log() — depuração",
    resposta: "B",
    respostaTexto: "Exibe mensagens no console do navegador (F12) para debug.",
    explicacao: `
      Use para inspecionar valores durante o desenvolvimento.
      Não envia dados ao servidor nem cria variáveis automaticamente.
    `,
    codigo: `// Mensagem simples
console.log("Programa iniciado");

// Exibir variáveis
const usuario = "João";
const pontos = 150;
console.log("Usuário:", usuario, "Pontos:", pontos);

// Exibir objeto completo
console.log({ usuario, pontos });

// Debug dentro de função
function dobrar(n) {
  const resultado = n * 2;
  console.log("dobrar(", n, ") =", resultado); // acompanha o fluxo
  return resultado;
}

dobrar(5); // abra F12 → Console para ver as saídas`
  },
  {
    id: 19,
    titulo: "Classe shadow-sm",
    resposta: "A",
    respostaTexto: "shadow-sm adiciona sombra suave ao elemento.",
    explicacao: `
      Classes de sombra: <code>shadow-sm</code> (pequena), <code>shadow</code>, <code>shadow-lg</code>.
      <code>rounded</code> arredonda bordas; <code>border</code> adiciona borda; <code>bg-dark</code> muda fundo.
    `,
    codigo: `<!-- Comparação visual de utilitários Bootstrap -->
<div class="container">
  <div class="p-4 mb-3 bg-white shadow-sm border rounded">
    shadow-sm — sombra suave
  </div>
  <div class="p-4 mb-3 bg-white shadow border rounded">
    shadow — sombra média
  </div>
  <div class="p-4 mb-3 bg-white shadow-lg border rounded">
    shadow-lg — sombra grande
  </div>
  <div class="p-4 bg-dark text-white rounded">
    bg-dark + rounded (sem sombra)
  </div>
</div>`
  },
  {
    id: 20,
    titulo: "innerText vs innerHTML",
    resposta: "C",
    respostaTexto: "innerText = texto puro | innerHTML = interpreta tags HTML.",
    explicacao: `
      Com <code>innerHTML</code>, tags como <code>&lt;strong&gt;</code> viram formatação real.
      Com <code>innerText</code>, as tags aparecem como texto na tela.
      Cuidado: innerHTML com dados do usuário pode causar problemas de segurança.
    `,
    codigo: `// HTML: <div id="caixa"></div>
const caixa = document.getElementById("caixa");

// innerText — trata tudo como texto (tags visíveis)
caixa.innerText = "<strong>Olá</strong>";
// Tela mostra literalmente: <strong>Olá</strong>

// innerHTML — interpreta as tags HTML
caixa.innerHTML = "<strong>Olá</strong>";
// Tela mostra: Olá (em negrito)

// Resumo:
// innerText  → seguro para texto simples
// innerHTML  → use quando precisar de HTML real`
  }
];

/**
 * Monta o menu lateral e o conteúdo de cada atividade na página.
 */
function renderizarAtividades() {
  const menu = document.getElementById("menu-atividades");
  const conteudo = document.getElementById("conteudo");

  ATIVIDADES.forEach((atv) => {
    // Link no menu
    const link = document.createElement("a");
    link.href = `#atividade-${atv.id}`;
    link.className = "list-group-item list-group-item-action py-2";
    link.textContent = `${atv.id}. ${atv.titulo}`;
    menu.appendChild(link);

    // Card da atividade
    const card = document.createElement("article");
    card.id = `atividade-${atv.id}`;
    card.className = "atividade-card card shadow-sm mb-4";

    card.innerHTML = `
      <div class="card-header">
        <h2 class="h5 mb-0">Atividade ${atv.id} — ${atv.titulo}</h2>
      </div>
      <div class="card-body">
        <p>${atv.explicacao}</p>
        <h3 class="h6 text-muted">Código comentado</h3>
        <pre class="bg-dark text-light p-3 rounded"><code>${escapeHtml(atv.codigo)}</code></pre>
        <div id="demo-${atv.id}" class="demo-area mt-3"></div>
      </div>
    `;

    conteudo.appendChild(card);
  });
}

/** Evita que tags HTML dentro do código quebrem a página */
function escapeHtml(texto) {
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

document.addEventListener("DOMContentLoaded", renderizarAtividades);
