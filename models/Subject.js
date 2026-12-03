
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Subject = sequelize.define("Subject", {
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

  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: "O nome da matéria é obrigatório."
      }
    }
  },

  teacher: {
    type: DataTypes.STRING(100),
    allowNull: true
  },

  color: {
    type: DataTypes.STRING(20),
    allowNull: true,
    defaultValue: "#4F8A70"
  }
}, {
  tableName: "Subjects",
  timestamps: true
});

module.exports = Subject;
