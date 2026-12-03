const express = require("express");
const { body, validationResult } = require("express-validator");
const { Task, Subject, Category, TaskCategory } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.use(requireAuth);

// LISTAR TAREFAS
router.get("/", async (req, res) => {
  try {
    const tasks = await Task.findAll({
      where: { userId: req.user.id },
      include: [
        {
          model: Subject,
          attributes: ["id", "name"]
        },
        {
          model: Category,
          through: { attributes: [] },
          attributes: ["id", "name", "color"]
        }
      ],
      order: [["dueDate", "ASC"]]
    });

    res.json({ success: true, tasks });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao listar tarefas."
    });
  }
});

// CADASTRAR TAREFA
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
        description,
        subjectId,
        dueDate,
        status,
        priority,
        categoryIds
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

      const categories = await verificarCategorias(
        categoryIds,
        req.user.id
      );

      if (categories === null) {
        return res.status(400).json({
          success: false,
          message: "Uma ou mais categorias são inválidas."
        });
      }

      const task = await Task.create({
        userId: req.user.id,
        subjectId,
        title,
        description,
        dueDate,
        status,
        priority
      });

      if (categories.length) {
        await task.setCategories(categories);
      }

      const taskCompleta = await Task.findByPk(task.id, {
        include: [
          { model: Subject, attributes: ["id", "name"] },
          {
            model: Category,
            through: { attributes: [] },
            attributes: ["id", "name", "color"]
          }
        ]
      });

      res.status(201).json({
        success: true,
        message: "Tarefa cadastrada!",
        task: taskCompleta
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Erro ao cadastrar tarefa."
      });
    }
  }
);

// EDITAR TAREFA
router.put("/:id", async (req, res) => {
  try {
    const task = await Task.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Tarefa não encontrada."
      });
    }

    const {
      title,
      description,
      subjectId,
      dueDate,
      status,
      priority,
      categoryIds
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

    let categories;

    if (categoryIds !== undefined) {
      categories = await verificarCategorias(
        categoryIds,
        req.user.id
      );

      if (categories === null) {
        return res.status(400).json({
          success: false,
          message: "Uma ou mais categorias são inválidas."
        });
      }
    }

    await task.update({
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      ...(subjectId !== undefined && { subjectId }),
      ...(dueDate !== undefined && { dueDate }),
      ...(status !== undefined && { status }),
      ...(priority !== undefined && { priority })
    });

    if (categories !== undefined) {
      await task.setCategories(categories);
    }

    const taskAtualizada = await Task.findByPk(task.id, {
      include: [
        { model: Subject, attributes: ["id", "name"] },
        {
          model: Category,
          through: { attributes: [] },
          attributes: ["id", "name", "color"]
        }
      ]
    });

    res.json({
      success: true,
      message: "Tarefa atualizada!",
      task: taskAtualizada
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao editar tarefa."
    });
  }
});

// EXCLUIR TAREFA
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Tarefa não encontrada."
      });
    }

    await task.destroy();

    res.json({
      success: true,
      message: "Tarefa excluída!"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao excluir tarefa."
    });
  }
});

// VALIDAR CATEGORIAS DO USUÁRIO
async function verificarCategorias(categoryIds, userId) {
  if (categoryIds === undefined) return [];

  if (!Array.isArray(categoryIds)) return null;

  const ids = [...new Set(categoryIds.map(Number))];

  if (ids.some(id => !Number.isInteger(id) || id < 1)) {
    return null;
  }

  const categories = await Category.findAll({
    where: {
      id: ids,
      userId
    }
  });

  if (categories.length !== ids.length) {
    return null;
  }

  return categories;
}

module.exports = router;
