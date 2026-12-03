
const { User } = require("../models");

// VERIFICA SE O USUÁRIO ESTÁ AUTENTICADO
async function requireAuth(req, res, next) {
  try {
    if (!req.session || !req.session.userId) {
      return res.status(401).json({
        success: false,
        message: "Faça login para acessar este recurso."
      });
    }

    const user = await User.findByPk(req.session.userId);

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "Usuário não autorizado."
      });
    }

    req.user = user;

    next();
  } catch (error) {
    console.error("Erro na autenticação:", error);

    return res.status(500).json({
      success: false,
      message: "Erro ao verificar autenticação."
    });
  }
}

// VERIFICA A PERMISSÃO DO USUÁRIO
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Usuário não autenticado."
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: "Você não tem permissão para acessar este recurso."
      });
    }

    next();
  };
}

module.exports = {
  requireAuth,
  requireRole
};
