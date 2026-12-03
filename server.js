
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

// Segurança e configurações gerais
app.use(helmet({
  contentSecurityPolicy: false
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configuração das sessões
const sessionStore = new SequelizeStore({
  db: sequelize,
  tableName: "Sessions",
  checkExpirationInterval: 15 * 60 * 1000,
  expiration: 24 * 60 * 60 * 1000
});

app.use(
  session({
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
  })
);

// Arquivos públicos
app.use(express.static(path.join(__dirname, "public")));

// Verificação do servidor
app.get("/api/status", (req, res) => {
  res.json({
    success: true,
    message: "Servidor ORGANIZAIF funcionando!"
  });
});

// Página inicial
app.get("/", (req, res) => {
  res.sendFile(
    path.join(__dirname, "public", "index.html")
  );
});

// Rota para páginas não encontradas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Página ou recurso não encontrado."
  });
});

// Tratamento de erros
app.use((err, req, res, next) => {
  console.error("Erro:", err);

  res.status(err.status || 500).json({
    success: false,
    message: "Ocorreu um erro no servidor."
  });
});

// Inicialização
async function iniciarServidor() {
  try {
    await sequelize.authenticate();

    await sessionStore.sync();

    console.log("Banco de dados conectado!");

    app.listen(PORT, () => {
      console.log(
        `ORGANIZAIF funcionando na porta ${PORT}`
      );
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
