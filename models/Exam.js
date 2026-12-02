
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Exam = sequelize.define("Exam", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false
  },

  examDate: {
    type: DataTypes.DATEONLY,
    allowNull: false
  },

  content: {
    type: DataTypes.TEXT,
    allowNull: true
  },

  location: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

module.exports = Exam;
