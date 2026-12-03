require("dotenv").config();

const express = require("express");
const path = require("path");
const helmet = require("helmet");
const session = require("express-session");

const SequelizeStore = require("connect-session-sequelize")(
  session.Store
);

const { sequelize } = require("./models");

const app = express();
const PORT = process.env.PORT || 3000;

// CONFIGURAÇÕES
app.set("trust proxy", 1);

app.use(helmet({
  contentSecurityPolicy: false
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// SESSÕES
const sessionStore = new SequelizeStore({
  db: sequelize,
  tableName: "Sessions",
  checkExpirationInterval: 15 * 60 * 1000,
  expiration: 24 * 60 * 60 * 1000
});

app.use(session({
  secret: process.env.SESSION_SECRET,
  store: sessionStore,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000
  }
}));

// ARQUIVOS PÚBLICOS
app.use(express.static(path.join(__dirname, "public")));

// ROTAS DA API
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/subjects", require("./routes/subjectRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));
app.use("/api/exams", require("./routes/examRoutes"));
app.use("/api/materials", require("./routes/materialRoutes"));
app.use("/api/categories", require("./routes/categoryRoutes"));
app.use("/api/profile", require("./routes/profileRoutes"));

// VERIFICAR SERVIDOR
app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    message: "Servidor ORGANIZAIF funcionando!"
  });
});

// PÁGINA INICIAL
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ROTA NÃO ENCONTRADA
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Página ou recurso não encontrado."
  });
});

// TRATAMENTO DE ERROS
app.use((err, req, res, next) => {
  console.error("Erro:", err);

  res.status(err.status || 500).json({
    success: false,
    message: "Ocorreu um erro no servidor."
  });
});

// INICIAR SERVIDOR
async function iniciarServidor() {
  try {
    if (!process.env.SESSION_SECRET) {
      throw new Error("SESSION_SECRET não foi configurado.");
    }

    await sequelize.authenticate();

    // Cria as tabelas que ainda não existem.
    await sequelize.sync();

    // Cria a tabela de sessões.
    await sessionStore.sync();

    console.log("Banco de dados conectado!");

    app.listen(PORT, () => {
      console.log(`ORGANIZAIF funcionando na porta ${PORT}`);
    });

  } catch (error) {
    console.error(
      "Erro ao iniciar o ORGANIZAIF:",
      error.message
    );

    process.exit(1);
  }
}

iniciarServidor();
