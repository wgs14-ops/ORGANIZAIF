
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Task = sequelize.define("Task", {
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
        msg: "O título da tarefa é obrigatório."
      }
    }
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },

  dueDate: {
    type: DataTypes.DATEONLY,
    allowNull: true,
    field: "due_date"
  },

  status: {
    type: DataTypes.ENUM(
      "pendente",
      "em andamento",
      "concluida"
    ),
    allowNull: false,
    defaultValue: "pendente"
  },

  priority: {
    type: DataTypes.ENUM(
      "baixa",
      "normal",
      "alta"
    ),
    allowNull: false,
    defaultValue: "normal"
  }
}, {
  tableName: "Tasks",
  timestamps: true
});

module.exports = Task;
