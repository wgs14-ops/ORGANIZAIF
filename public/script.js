const API = "/api";

let usuarioAtual = null;
let materias = [];
let tarefas = [];
let provas = [];
let materiais = [];
let categorias = [];

async function api(url, options = {}) {
  const resposta = await fetch(`${API}${url}`, {
    ...options,
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {})
    }
  });

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    throw new Error(dados.message || "Ocorreu um erro.");
  }

  return dados;
}

function mostrarMensagem(mensagem, tipo = "success") {
  const alerta = document.createElement("div");
  alerta.className = `alert alert-${tipo} alert-dismissible fade show`;
  alerta.setAttribute("role", "alert");
  alerta.textContent = mensagem;

  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = "btn-close";
  botao.setAttribute("data-bs-dismiss", "alert");
  botao.setAttribute("aria-label", "Fechar");

  alerta.appendChild(botao);

  const container = document.querySelector("main") || document.body;
  container.prepend(alerta);

  setTimeout(() => alerta.remove(), 5000);
}

function escapar(valor) {
  return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[caractere]);
}

function mostrarTela(tela) {
  document.querySelectorAll(".page-section").forEach(secao => {
    secao.classList.remove("active");
  });

  const destino = document.getElementById(tela);
  if (destino) destino.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === tela
    );
  });
}

async function carregarDados() {
  const resultados = await Promise.all([
    api("/subjects"),
    api("/tasks"),
    api("/exams"),
    api("/materials"),
    api("/categories")
  ]);

  materias = resultados[0].data || resultados[0];
  tarefas = resultados[1].data || resultados[1];
  provas = resultados[2].data || resultados[2];
  materiais = resultados[3].data || resultados[3];
  categorias = resultados[4].data || resultados[4];

  atualizarInterface();
}

function atualizarInterface() {
  atualizarDashboard();
  listarMaterias();
  listarTarefas();
  listarProvas();
  listarMateriais();
  listarCategorias();
  preencherSelects();
}

function atualizarDashboard() {
  const elementos = {
    totalMaterias: materias.length,
    totalTarefas: tarefas.length,
    totalProvas: provas.length,
    totalMateriais: materiais.length
  };

  Object.entries(elementos).forEach(([id, valor]) => {
    const elemento = document.getElementById(id);
    if (elemento) elemento.textContent = valor;
  });

  const lista = document.getElementById("tarefasPendentes");
  if (lista) {
    const pendentes = tarefas.filter(
      tarefa => tarefa.status !== "concluida"
    );

    lista.innerHTML = pendentes.length
      ? pendentes.slice(0, 5).map(tarefa => `
          <div class="list-group-item">
            <strong>${escapar(tarefa.title)}</strong>
            <div class="text-muted small">
              Prazo: ${formatarData(tarefa.dueDate)}
            </div>
          </div>
        `).join("")
      : '<div class="empty-state">Nenhuma tarefa pendente.</div>';
  }

  const listaProvas = document.getElementById("provasProximas");
  if (listaProvas) {
    const proximas = provas.filter(
      prova => prova.status === "agendada"
    );

    listaProvas.innerHTML = proximas.length
      ? proximas.slice(0, 5).map(prova => `
          <div class="list-group-item">
            <strong>${escapar(prova.title)}</strong>
            <div class="text-muted small">
              Data: ${formatarData(prova.examDate)}
            </div>
          </div>
        `).join("")
      : '<div class="empty-state">Nenhuma prova agendada.</div>';
  }
}

function formatarData(data) {
  if (!data) return "Não informada";

  const dataFormatada = new Date(data);

  if (Number.isNaN(dataFormatada.getTime())) {
    return "Não informada";
  }

  return dataFormatada.toLocaleDateString("pt-BR", {
    timeZone: "UTC"
  });
}

function preencherSelects() {
  const selects = [
    "taskSubjectId",
    "examSubjectId",
    "materialSubjectId"
  ];

  selects.forEach(id => {
    const select = document.getElementById(id);
    if (!select) return;

    const valorAtual = select.value;

    select.innerHTML = `
      <option value="">Selecione uma matéria</option>
      ${materias.map(materia => `
        <option value="${materia.id}">
          ${escapar(materia.name)}
        </option>
      `).join("")}
    `;

    select.value = valorAtual;
  });
}

function listarMaterias() {
  const container = document.getElementById("subjectsList");
  if (!container) return;

  container.innerHTML = materias.length
    ? materias.map(materia => `
        <div class="list-group-item">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <strong>${escapar(materia.name)}</strong>
              <div class="text-muted small">
                Professor: ${escapar(materia.teacher || "Não informado")}
              </div>
            </div>
            <div class="action-buttons">
              <button class="btn btn-outline-primary btn-sm"
                onclick="editarMateria(${materia.id})">Editar</button>
              <button class="btn btn-outline-danger btn-sm"
                onclick="excluirMateria(${materia.id})">Excluir</button>
            </div>
          </div>
        </div>
      `).join("")
    : '<div class="empty-state">Nenhuma matéria cadastrada.</div>';
}

function listarTarefas() {
  const container = document.getElementById("tasksList");
  if (!container) return;

  container.innerHTML = tarefas.length
    ? tarefas.map(tarefa => `
        <div class="list-group-item">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <strong>${escapar(tarefa.title)}</strong>
              <div class="text-muted small">
                Prazo: ${formatarData(tarefa.dueDate)}
              </div>
              <span class="badge text-bg-secondary">
                ${escapar(tarefa.status)}
              </span>
            </div>
            <div class="action-buttons">
              <button class="btn btn-outline-primary btn-sm"
                onclick="editarTarefa(${tarefa.id})">Editar</button>
              <button class="btn btn-outline-danger btn-sm"
                onclick="excluirTarefa(${tarefa.id})">Excluir</button>
            </div>
          </div>
        </div>
      `).join("")
    : '<div class="empty-state">Nenhuma tarefa cadastrada.</div>';
}

function listarProvas() {
  const container = document.getElementById("examsList");
  if (!container) return;

  container.innerHTML = provas.length
    ? provas.map(prova => `
        <div class="list-group-item">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <strong>${escapar(prova.title)}</strong>
              <div class="text-muted small">
                Data: ${formatarData(prova.examDate)}
              </div>
            </div>
            <div class="action-buttons">
              <button class="btn btn-outline-primary btn-sm"
                onclick="editarProva(${prova.id})">Editar</button>
              <button class="btn btn-outline-danger btn-sm"
                onclick="excluirProva(${prova.id})">Excluir</button>
            </div>
          </div>
        </div>
      `).join("")
    : '<div class="empty-state">Nenhuma prova cadastrada.</div>';
}

function listarMateriais() {
  const container = document.getElementById("materialsList");
  if (!container) return;

  container.innerHTML = materiais.length
    ? materiais.map(material => `
        <div class="list-group-item">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <div>
              <strong>${escapar(material.title)}</strong>
              <div class="text-muted small">
                Tipo: ${escapar(material.type)}
              </div>
            </div>
            <div class="action-buttons">
              <button class="btn btn-outline-primary btn-sm"
                onclick="editarMaterial(${material.id})">Editar</button>
              <button class="btn btn-outline-danger btn-sm"
                onclick="excluirMaterial(${material.id})">Excluir</button>
            </div>
          </div>
        </div>
      `).join("")
    : '<div class="empty-state">Nenhum material cadastrado.</div>';
}

function listarCategorias() {
  const container = document.getElementById("categoriesList");
  if (!container) return;

  container.innerHTML = categorias.length
    ? categorias.map(categoria => `
        <div class="list-group-item">
          <div class="d-flex justify-content-between align-items-center flex-wrap gap-2">
            <strong>${escapar(categoria.name)}</strong>
            <div class="action-buttons">
              <button class="btn btn-outline-primary btn-sm"
                onclick="editarCategoria(${categoria.id})">Editar</button>
              <button class="btn btn-outline-danger btn-sm"
                onclick="excluirCategoria(${categoria.id})">Excluir</button>
            </div>
          </div>
        </div>
      `).join("")
    : '<div class="empty-state">Nenhuma categoria cadastrada.</div>';
}

function obterFormulario(id) {
  const formulario = document.getElementById(id);
  return formulario ? Object.fromEntries(new FormData(formulario)) : {};
}

async function salvarRecurso(url, dados, id = null) {
  const metodo = id ? "PUT" : "POST";
  const endereco = id ? `${url}/${id}` : url;

  await api(endereco, {
    method: metodo,
    body: JSON.stringify(dados)
  });

  await carregarDados();
  mostrarMensagem("Informações salvas com sucesso!");
}

async function excluirRecurso(url, id) {
  if (!confirm("Tem certeza que deseja excluir este registro?")) {
    return;
  }

  await api(`${url}/${id}`, {
    method: "DELETE"
  });

  await carregarDados();
  mostrarMensagem("Registro excluído com sucesso!");
}

function configurarFormulario(id, url, callback) {
  const formulario = document.getElementById(id);
  if (!formulario) return;

  formulario.addEventListener("submit", async evento => {
    evento.preventDefault();

    try {
      const dados = obterFormulario(id);
      await callback(url, dados);
      formulario.reset();
    } catch (erro) {
      mostrarMensagem(erro.message, "danger");
    }
  });
}

let editando = {};

async function editarRegistro(tipo, id, lista, formularioId) {
  const registro = lista.find(item => item.id === id);
  const formulario = document.getElementById(formularioId);

  if (!registro || !formulario) return;

  editando[tipo] = id;

  Object.entries(registro).forEach(([chave, valor]) => {
    const campo = formulario.elements.namedItem(chave);

    if (campo && valor !== null && typeof valor !== "object") {
      campo.value = valor;
    }
  });

  formulario.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });
}

function editarMateria(id) {
  editarRegistro("materia", id, materias, "subjectForm");
}

function editarTarefa(id) {
  editarRegistro("tarefa", id, tarefas, "taskForm");
}

function editarProva(id) {
  editarRegistro("prova", id, provas, "examForm");
}

function editarMaterial(id) {
  editarRegistro("material", id, materiais, "materialForm");
}

function editarCategoria(id) {
  editarRegistro("categoria", id, categorias, "categoryForm");
}

function excluirMateria(id) {
  excluirRecurso("/subjects", id).catch(erro =>
    mostrarMensagem(erro.message, "danger")
  );
}

function excluirTarefa(id) {
  excluirRecurso("/tasks", id).catch(erro =>
    mostrarMensagem(erro.message, "danger")
  );
}

function excluirProva(id) {
  excluirRecurso("/exams", id).catch(erro =>
    mostrarMensagem(erro.message, "danger")
  );
}

function excluirMaterial(id) {
  excluirRecurso("/materials", id).catch(erro =>
    mostrarMensagem(erro.message, "danger")
  );
}

function excluirCategoria(id) {
  excluirRecurso("/categories", id).catch(erro =>
    mostrarMensagem(erro.message, "danger")
  );
}

function configurarCadastros() {
  const cadastros = [
    ["subjectForm", "/subjects", "materia"],
    ["taskForm", "/tasks", "tarefa"],
    ["examForm", "/exams", "prova"],
    ["materialForm", "/materials", "material"],
    ["categoryForm", "/categories", "categoria"]
  ];

  cadastros.forEach(([formularioId, url, tipo]) => {
    configurarFormulario(formularioId, url, async (endereco, dados) => {
      const id = editando[tipo] || null;

      await salvarRecurso(endereco, dados, id);

      delete editando[tipo];
    });
  });
}

async function entrar(evento) {
  evento.preventDefault();

  try {
    const dados = obterFormulario("loginForm");

    await api("/auth/login", {
      method: "POST",
      body: JSON.stringify(dados)
    });

    await iniciarAplicacao();
    mostrarMensagem("Login realizado com sucesso!");
  } catch (erro) {
    mostrarMensagem(erro.message, "danger");
  }
}

async function cadastrar(evento) {
  evento.preventDefault();

  try {
    const dados = obterFormulario("registerForm");

    await api("/auth/register", {
      method: "POST",
      body: JSON.stringify(dados)
    });

    await iniciarAplicacao();
    mostrarMensagem("Cadastro realizado com sucesso!");
  } catch (erro) {
    mostrarMensagem(erro.message, "danger");
  }
}

async function sair() {
  try {
    await api("/auth/logout", {
      method: "POST"
    });

    usuarioAtual = null;
    mostrarAutenticacao();
    mostrarMensagem("Você saiu da sua conta.");
  } catch (erro) {
    mostrarMensagem(erro.message, "danger");
  }
}

function mostrarAutenticacao() {
  const autenticacao = document.getElementById("authSection");
  const aplicacao = document.getElementById("appSection");

  if (autenticacao) autenticacao.classList.remove("hidden");
  if (aplicacao) aplicacao.classList.add("hidden");
}

function mostrarAplicacao() {
  const autenticacao = document.getElementById("authSection");
  const aplicacao = document.getElementById("appSection");

  if (autenticacao) autenticacao.classList.add("hidden");
  if (aplicacao) aplicacao.classList.remove("hidden");
}

async function iniciarAplicacao() {
  const resultado = await api("/auth/me");
  usuarioAtual = resultado.user || resultado;

  mostrarAplicacao();
  configurarCadastros();

  await carregarDados();

  mostrarTela("dashboard");
}

async function verificarLogin() {
  try {
    await iniciarAplicacao();
  } catch (erro) {
    mostrarAutenticacao();
  }
}

function configurarNavegacao() {
  document.querySelectorAll("[data-page]").forEach(link => {
    link.addEventListener("click", evento => {
      evento.preventDefault();
      mostrarTela(link.dataset.page);
    });
  });

  const botaoSair = document.getElementById("logoutButton");
  if (botaoSair) {
    botaoSair.addEventListener("click", sair);
  }

  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", entrar);
  }

  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", cadastrar);
  }

  const showRegister = document.getElementById("showRegister");
  const showLogin = document.getElementById("showLogin");

  if (showRegister) {
    showRegister.addEventListener("click", () => {
      document.getElementById("loginFormContainer").hidden = true;
      document.getElementById("registerFormContainer").hidden = false;
    });
  }

  if (showLogin) {
    showLogin.addEventListener("click", () => {
      document.getElementById("registerFormContainer").hidden = true;
      document.getElementById("loginFormContainer").hidden = false;
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  configurarNavegacao();
  verificarLogin();
});
