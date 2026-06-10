/**
 * Demos interativos que complementam as atividades.
 * Abra o Console (F12) para ver os logs das atividades em JavaScript.
 */

document.addEventListener("DOMContentLoaded", () => {
  executarDemosConsole();
  montarDemosVisuais();
});

/** Executa exemplos no console — atividades 1 a 20 */
function executarDemosConsole() {
  console.clear();
  console.log("=== REVISÃO UC2 — Exemplos no Console ===\n");

  // Atividade 1 — Algoritmo (média)
  const nota1 = 7.5, nota2 = 8.0, nota3 = 6.5;
  const media = (nota1 + nota2 + nota3) / 3;
  console.log("1) Média:", media);

  // Atividade 2 — const
  const PI = 3.14159;
  let contador = 0;
  contador++;
  console.log("2) PI:", PI, "| contador:", contador);

  // Atividade 4 — índice 0
  const frutas = ["maçã", "banana", "laranja"];
  console.log("4) Primeiro elemento:", frutas[0]);

  // Atividade 5 — push
  const lista = ["HTML", "CSS"];
  lista.push("JavaScript");
  console.log("5) Após push:", lista);

  // Atividade 6 — length
  console.log("6) length:", frutas.length);

  // Atividade 7 — &&
  console.log("7) 18>=18 && true =", 18 >= 18 && true);

  // Atividade 8 — for
  console.log("8) Contagem 1 a 3:");
  for (let i = 1; i <= 3; i++) console.log("  ", i);

  // Atividade 9 — while correto
  let c = 0;
  while (c < 2) { console.log("9) while:", c); c++; }

  // Atividade 15 — break
  const notas = [5, 7, 3];
  for (let i = 0; i < notas.length; i++) {
    if (notas[i] >= 7) { console.log("15) break em nota:", notas[i]); break; }
  }

  // Atividade 16 — pop
  const pilha = ["A", "B", "C"];
  console.log("16) pop retornou:", pilha.pop(), "| restante:", pilha);

  // Atividade 17 — matriz
  const m = [["X","O"],["O","X"]];
  console.log("17) matriz[0][1]:", m[0][1]);

  // Atividade 18
  console.log("18) Debug ativo — você está vendo este console.log!");

  console.log("\n=== Fim dos exemplos automáticos ===");
}

/** Cria demos visuais em HTML para algumas atividades */
function montarDemosVisuais() {
  demoBootstrapGrid();      // 12, 13, 14, 19
  demoFormulario();         // 10, 13
  demoInnerTextHtml();      // 20
  demoGetElementById();     // 11
}

function demoBootstrapGrid() {
  const el12 = document.getElementById("demo-12");
  const el14 = document.getElementById("demo-14");
  const el19 = document.getElementById("demo-19");

  if (el12) {
    el12.innerHTML = `
      <p class="small text-muted mb-2">Demo visual — Grid 12 colunas</p>
      <div class="row g-1">
        ${Array.from({ length: 12 }, (_, i) =>
          `<div class="col-1 bg-primary text-white text-center small py-1">${i + 1}</div>`
        ).join("")}
      </div>`;
  }

  if (el14) {
    el14.innerHTML = `
      <p class="small text-muted mb-2">Demo — col-md-6 (redimensione a janela)</p>
      <div class="row g-2">
        <div class="col-md-6"><div class="p-3 bg-success text-white rounded">50% em ≥768px</div></div>
        <div class="col-md-6"><div class="p-3 bg-info text-white rounded">50% em ≥768px</div></div>
      </div>`;
  }

  if (el19) {
    el19.innerHTML = `
      <p class="small text-muted mb-2">Demo — sombras Bootstrap</p>
      <div class="d-flex flex-wrap gap-3">
        <div class="p-3 bg-white shadow-sm border rounded">shadow-sm</div>
        <div class="p-3 bg-white shadow border rounded">shadow</div>
        <div class="p-3 bg-white shadow-lg border rounded">shadow-lg</div>
      </div>`;
  }

  const el3 = document.getElementById("demo-3");
  if (el3) {
    el3.innerHTML = `
      <p class="small text-muted mb-2">Demo — componentes Bootstrap prontos</p>
      <button class="btn btn-primary me-2">Primary</button>
      <button class="btn btn-outline-secondary">Outline</button>
      <span class="badge bg-warning text-dark ms-2">Badge</span>`;
  }

  const el13 = document.getElementById("demo-13");
  if (el13) {
    el13.innerHTML = `
      <p class="small text-muted mb-2">Demo — .form-control</p>
      <input type="text" class="form-control mb-2" placeholder="Input com form-control">
      <textarea class="form-control" rows="2" placeholder="Textarea com form-control"></textarea>`;
  }
}

function demoFormulario() {
  const el = document.getElementById("demo-10");
  if (!el) return;

  el.innerHTML = `
    <p class="small text-muted mb-2">Demo interativa — preventDefault()</p>
    <form id="formDemo10" class="row g-2 align-items-end">
      <div class="col-md-8">
        <label class="form-label" for="emailDemo">E-mail</label>
        <input type="email" id="emailDemo" class="form-control" placeholder="nome@email.com">
      </div>
      <div class="col-md-4">
        <button type="submit" class="btn btn-primary w-100">Validar (sem reload)</button>
      </div>
    </form>
    <p id="resultadoDemo10" class="mt-2 small"></p>`;

  document.getElementById("formDemo10").addEventListener("submit", (event) => {
    event.preventDefault(); // Atividade 10 — impede recarregar a página
    const email = document.getElementById("emailDemo").value;
    const resultado = document.getElementById("resultadoDemo10");

    if (email.includes("@") && email.includes(".")) {
      resultado.className = "mt-2 small text-success";
      resultado.textContent = "✓ E-mail válido! A página NÃO recarregou.";
    } else {
      resultado.className = "mt-2 small text-danger";
      resultado.textContent = "✗ E-mail inválido. Corrija e tente de novo.";
    }
  });
}

function demoInnerTextHtml() {
  const el = document.getElementById("demo-20");
  if (!el) return;

  el.innerHTML = `
    <p class="small text-muted mb-2">Demo — clique nos botões</p>
    <div class="d-flex gap-2 mb-2">
      <button class="btn btn-sm btn-outline-primary" id="btnInnerText">Usar innerText</button>
      <button class="btn btn-sm btn-outline-success" id="btnInnerHTML">Usar innerHTML</button>
    </div>
    <div id="caixaDemo20" class="p-3 border rounded bg-white">Área de teste</div>`;

  const caixa = document.getElementById("caixaDemo20");

  document.getElementById("btnInnerText").addEventListener("click", () => {
    caixa.innerText = "<strong>Texto em negrito?</strong>";
  });

  document.getElementById("btnInnerHTML").addEventListener("click", () => {
    caixa.innerHTML = "<strong>Texto em negrito!</strong>";
  });
}

function demoGetElementById() {
  const el = document.getElementById("demo-11");
  if (!el) return;

  el.innerHTML = `
    <p class="small text-muted mb-2">Demo — getElementById altera o elemento abaixo</p>
    <p id="mensagemDemo11" class="p-2 border rounded">Texto original</p>
    <button class="btn btn-sm btn-secondary" id="btnDemo11">Mudar cor via getElementById</button>`;

  document.getElementById("btnDemo11").addEventListener("click", () => {
    const paragrafo = document.getElementById("mensagemDemo11"); // Atividade 11
    paragrafo.style.color = "white";
    paragrafo.style.backgroundColor = "#0d6efd";
    paragrafo.innerText = "Elemento selecionado com getElementById('mensagemDemo11')!";
  });
}
