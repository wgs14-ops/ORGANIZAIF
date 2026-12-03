const express = require("express");
const { body, validationResult } = require("express-validator");
const { Subject } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.use(requireAuth);

// LISTAR MATÉRIAS
router.get("/", async (req, res) => {
  try {
    const subjects = await Subject.findAll({
      where: { userId: req.user.id },
      order: [["name", "ASC"]]
    });

    res.json({ success: true, subjects });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erro ao listar matérias."
    });
  }
});

// CADASTRAR MATÉRIA
router.post(
  "/",
  body("name").trim().notEmpty().withMessage("Informe o nome da matéria."),
  async (req, res) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      const { name, teacher, color } = req.body;

      const subject = await Subject.create({
        userId: req.user.id,
        name,
        teacher,
        color
      });

      res.status(201).json({
        success: true,
        message: "Matéria cadastrada!",
        subject
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: "Erro ao cadastrar matéria."
      });
    }
  }
);

// EDITAR MATÉRIA
router.put("/:id", async (req, res) => {
  try {
    const subject = await Subject.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!subject) {
      return res.status(404).json({
        success: false,
        message: "Matéria não encontrada."
      });
    }

    const { name, teacher, color } = req.body;

    await subject.update({
      ...(name !== undefined && { name }),
      ...(teacher !== undefined && { teacher }),
      ...(color !== undefined && { color })
    });

    res.json({
      success: true,
      message: "Matéria atualizada!",
      subject
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erro ao editar matéria."
    });
  }
});

// EXCLUIR MATÉRIA
router.delete("/:id", async (req, res) => {
  try {
    const subject = await Subject.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!subject) {
      return res.status(404).json({
        success: false,
        message: "Matéria não encontrada."
      });
    }

    await subject.destroy();

    res.json({
      success: true,
      message: "Matéria excluída!"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Erro ao excluir matéria."
    });
  }
});

module.exports = router;
