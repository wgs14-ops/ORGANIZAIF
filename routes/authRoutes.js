
const express = require("express");
const bcrypt = require("bcryptjs");
const { body, validationResult } = require("express-validator");

const { User, Profile } = require("../models");

const router = express.Router();

// CADASTRO
router.post(
  "/register",
  [
    body("name")
      .trim()
      .notEmpty()
      .withMessage("Informe seu nome."),

    body("email")
      .trim()
      .isEmail()
      .withMessage("Informe um e-mail válido.")
      .normalizeEmail(),

    body("password")
      .isLength({ min: 8 })
      .withMessage("A senha deve ter pelo menos 8 caracteres.")
  ],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { name, email, password } = req.body;

    try {
      const existingUser = await User.findOne({
        where: { email }
      });

      if (existingUser) {
        return res.status(409).json({
          success: false,
          message: "Este e-mail já está cadastrado."
        });
      }

      const passwordHash = await bcrypt.hash(password, 12);

      const user = await User.create({
        name,
        email,
        passwordHash,
        role: "student"
      });

      await Profile.create({
        userId: user.id
      });

      req.session.userId = user.id;

      return res.status(201).json({
        success: true,
        message: "Cadastro realizado com sucesso!",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      });
    } catch (error) {
      console.error("Erro no cadastro:", error);

      return res.status(500).json({
        success: false,
        message: "Não foi possível realizar o cadastro."
      });
    }
  }
);

// LOGIN
router.post(
  "/login",
  [
    body("email")
      .trim()
      .isEmail()
      .withMessage("Informe um e-mail válido.")
      .normalizeEmail(),

    body("password")
      .notEmpty()
      .withMessage("Informe sua senha.")
  ],
  async (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { email, password } = req.body;

    try {
      const user = await User.findOne({
        where: { email }
      });

      if (!user || !user.isActive) {
        return res.status(401).json({
          success: false,
          message: "E-mail ou senha incorretos."
        });
      }

      const passwordMatches = await bcrypt.compare(
        password,
        user.passwordHash
      );

      if (!passwordMatches) {
        return res.status(401).json({
          success: false,
          message: "E-mail ou senha incorretos."
        });
      }

      req.session.regenerate((err) => {
        if (err) {
          return res.status(500).json({
            success: false,
            message: "Não foi possível iniciar a sessão."
          });
        }

        req.session.userId = user.id;

        return req.session.save((saveError) => {
          if (saveError) {
            return res.status(500).json({
              success: false,
              message: "Erro ao salvar a sessão."
            });
          }

          return res.json({
            success: true,
            message: "Login realizado com sucesso!",
            user: {
              id: user.id,
              name: user.name,
              email: user.email,
              role: user.role
            }
          });
        });
      });
    } catch (error) {
      console.error("Erro no login:", error);

      return res.status(500).json({
        success: false,
        message: "Não foi possível realizar o login."
      });
    }
  }
);

// USUÁRIO LOGADO
router.get("/me", async (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        success: false,
        message: "Usuário não autenticado."
      });
    }

    const user = await User.findByPk(req.session.userId, {
      attributes: ["id", "name", "email", "role", "isActive"]
    });

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Sessão inválida."
      });
    }

    return res.json({
      success: true,
      user
    });
  } catch (error) {
    console.error("Erro ao consultar usuário:", error);

    return res.status(500).json({
      success: false,
      message: "Erro ao consultar usuário."
    });
  }
});

// LOGOUT
router.post("/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        success: false,
        message: "Não foi possível encerrar a sessão."
      });
    }

    res.clearCookie("connect.sid");

    return res.json({
      success: true,
      message: "Logout realizado com sucesso!"
    });
  });
});

module.exports = router;
