
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Exam = sequelize.define("Exam", {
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
        msg: "O título da avaliação é obrigatório."
      }
    }
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },

  examDate: {
    type: DataTypes.DATEONLY,
    allowNull: false,
    field: "exam_date"
  },

  location: {
    type: DataTypes.STRING(150),
    allowNull: true
  },

  content: {
    type: DataTypes.TEXT,
    allowNull: true
  },

  status: {
    type: DataTypes.ENUM(
      "agendada",
      "realizada",
      "cancelada"
    ),
    allowNull: false,
    defaultValue: "agendada"
  }
}, {
  tableName: "Exams",
  timestamps: true
});

module.exports = Exam;
