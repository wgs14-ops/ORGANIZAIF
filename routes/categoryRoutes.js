const express = require("express");
const { body, validationResult } = require("express-validator");
const { Category } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.use(requireAuth);

// LISTAR CATEGORIAS
router.get("/", async (req, res) => {
  try {
    const categories = await Category.findAll({
      where: { userId: req.user.id },
      order: [["name", "ASC"]]
    });

    res.json({ success: true, categories });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao listar categorias."
    });
  }
});

// CADASTRAR CATEGORIA
router.post(
  "/",
  body("name").trim().notEmpty().withMessage("Informe o nome da categoria."),
  async (req, res) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      const { name, color, description } = req.body;

      const category = await Category.create({
        userId: req.user.id,
        name,
        color,
        description
      });

      res.status(201).json({
        success: true,
        message: "Categoria cadastrada!",
        category
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Erro ao cadastrar categoria."
      });
    }
  }
);

// EDITAR CATEGORIA
router.put("/:id", async (req, res) => {
  try {
    const category = await Category.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Categoria não encontrada."
      });
    }

    const { name, color, description } = req.body;

    await category.update({
      ...(name !== undefined && { name }),
      ...(color !== undefined && { color }),
      ...(description !== undefined && { description })
    });

    res.json({
      success: true,
      message: "Categoria atualizada!",
      category
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao editar categoria."
    });
  }
});

// EXCLUIR CATEGORIA
router.delete("/:id", async (req, res) => {
  try {
    const category = await Category.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!category) {
      return res.status(404).json({
        success: false,
        message: "Categoria não encontrada."
      });
    }

    await category.destroy();

    res.json({
      success: true,
      message: "Categoria excluída!"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao excluir categoria."
    });
  }
});

module.exports = router;
