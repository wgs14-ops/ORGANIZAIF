const express = require("express");
const { body, validationResult } = require("express-validator");
const { Exam, Subject } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.use(requireAuth);

// LISTAR AVALIAÇÕES
router.get("/", async (req, res) => {
  try {
    const exams = await Exam.findAll({
      where: { userId: req.user.id },
      include: [{
        model: Subject,
        attributes: ["id", "name"]
      }],
      order: [["examDate", "ASC"]]
    });

    res.json({ success: true, exams });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao listar avaliações."
    });
  }
});

// CADASTRAR AVALIAÇÃO
router.post(
  "/",
  body("title").trim().notEmpty(),
  body("subjectId").isInt({ min: 1 }),
  body("examDate").isDate(),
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
        examDate,
        location,
        content,
        status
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

      const exam = await Exam.create({
        userId: req.user.id,
        subjectId,
        title,
        description,
        examDate,
        location,
        content,
        status
      });

      res.status(201).json({
        success: true,
        message: "Avaliação cadastrada!",
        exam
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Erro ao cadastrar avaliação."
      });
    }
  }
);

// EDITAR AVALIAÇÃO
router.put("/:id", async (req, res) => {
  try {
    const exam = await Exam.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Avaliação não encontrada."
      });
    }

    const {
      title,
      description,
      subjectId,
      examDate,
      location,
      content,
      status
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

    await exam.update({
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      ...(subjectId !== undefined && { subjectId }),
      ...(examDate !== undefined && { examDate }),
      ...(location !== undefined && { location }),
      ...(content !== undefined && { content }),
      ...(status !== undefined && { status })
    });

    res.json({
      success: true,
      message: "Avaliação atualizada!",
      exam
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao editar avaliação."
    });
  }
});

// EXCLUIR AVALIAÇÃO
router.delete("/:id", async (req, res) => {
  try {
    const exam = await Exam.findOne({
      where: {
        id: req.params.id,
        userId: req.user.id
      }
    });

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Avaliação não encontrada."
      });
    }

    await exam.destroy();

    res.json({
      success: true,
      message: "Avaliação excluída!"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao excluir avaliação."
    });
  }
});

module.exports = router;
