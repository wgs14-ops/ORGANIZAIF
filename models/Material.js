
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Material = sequelize.define("Material", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: "user_id"
  },

  subjectId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: "subject_id"
  },

  title: {
    type: DataTypes.STRING(150),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: "O título do material é obrigatório."
      }
    }
  },

  type: {
    type: DataTypes.ENUM(
      "pdf",
      "video",
      "link",
      "livro",
      "outro"
    ),
    allowNull: false,
    defaultValue: "outro"
  },

  url: {
    type: DataTypes.STRING(500),
    allowNull: true,
    validate: {
      isUrl: {
        msg: "Informe um endereço válido."
      }
    }
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: "Materials",
  timestamps: true
});

module.exports = Material;
