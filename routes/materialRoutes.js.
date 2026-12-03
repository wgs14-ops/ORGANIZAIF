const express = require("express");
const { body, validationResult } = require("express-validator");
const { Material, Subject } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.use(requireAuth);

// LISTAR MATERIAIS
router.get("/", async (req, res) => {
  try {
    const materials = await Material.findAll({
      where: { userId: req.user.id },
      include: [{
        model: Subject,
        attributes: ["id", "name"]
      }],
      order: [["createdAt", "DESC"]]
    });

    res.json({ success: true, materials });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao listar materiais."
    });
  }
});

// CADASTRAR MATERIAL
router.post(
  "/",
  body("title").trim().notEmpty().withMessage("Informe o título."),
  body("subjectId").isInt({ min: 1 }).withMessage("Selecione uma matéria."),
  async (req, res) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      const {
        title,
        subjectId,
        type,
        url,
        description
      } = req.body;

      const subject = await Subject.findOne({
        where: {
          id: subjectId,
          userId: req.user.id
        }
      });

      if (!subject) {
        return res.status(400).json({
          success: false,
          message: "Matéria inválida."
        });
      }

      const material = await Material.create({
        userId: req.user.id,
        subjectId,
        title,
        type,
        url,
        description
      });

      res.status(201).json({
        success: true,
        message: "Material cadastrado!",
        material
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Erro ao cadastrar material."
      });
    }
  }
);

// EDITAR MATERIAL
router.put("/:id", async (req, res) => {
  try {
    const material = await Material.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Material não encontrado."
      });
    }

    const {
      title,
      subjectId,
      type,
      url,
      description
    } = req.body;

    if (subjectId !== undefined) {
      const subject = await Subject.findOne({
        where: {
          id: subjectId,
          userId: req.user.id
        }
      });

      if (!subject) {
        return res.status(400).json({
          success: false,
          message: "Matéria inválida."
        });
      }
    }

    await material.update({
      ...(title !== undefined && { title }),
      ...(subjectId !== undefined && { subjectId }),
      ...(type !== undefined && { type }),
      ...(url !== undefined && { url }),
      ...(description !== undefined && { description })
    });

    res.json({
      success: true,
      message: "Material atualizado!",
      material
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao editar material."
    });
  }
});

// EXCLUIR MATERIAL
router.delete("/:id", async (req, res) => {
  try {
    const material = await Material.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!material) {
      return res.status(404).json({
        success: false,
        message: "Material não encontrado."
      });
    }

    await material.destroy();

    res.json({
      success: true,
      message: "Material excluído!"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao excluir material."
    });
  }
});

module.exports = router;
