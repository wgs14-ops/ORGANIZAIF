const express = require("express");
const { body, validationResult } = require("express-validator");
const { Profile } = require("../models");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

router.use(requireAuth);

// VISUALIZAR PERFIL
router.get("/", async (req, res) => {
  try {
    const profile = await Profile.findOne({
      where: { userId: req.user.id }
    });

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Perfil não encontrado."
      });
    }

    res.json({ success: true, profile });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Erro ao buscar perfil."
    });
  }
});

// ATUALIZAR PERFIL
router.put(
  "/",
  body("phone").optional({ nullable: true }).isLength({ max: 20 }),
  body("course").optional({ nullable: true }).isLength({ max: 100 }),
  body("semester").optional({ nullable: true }).isLength({ max: 30 }),
  async (req, res) => {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          errors: errors.array()
        });
      }

      const profile = await Profile.findOne({
        where: { userId: req.user.id }
      });

      if (!profile) {
        return res.status(404).json({
          success: false,
          message: "Perfil não encontrado."
        });
      }

      const { phone, course, semester } = req.body;

      await profile.update({
        ...(phone !== undefined && { phone }),
        ...(course !== undefined && { course }),
        ...(semester !== undefined && { semester })
      });

      res.json({
        success: true,
        message: "Perfil atualizado!",
        profile
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        message: "Erro ao atualizar perfil."
      });
    }
  }
);

module.exports = router;
