
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Task = sequelize.define("Task", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  title: {
    type: DataTypes.STRING,
    allowNull: false
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: true
  },

  dueDate: {
    type: DataTypes.DATEONLY,
    allowNull: true
  },

  status: {
    type: DataTypes.STRING,
    defaultValue: "pendente"
  },

  priority: {
    type: DataTypes.STRING,
    defaultValue: "normal"
  }
});

module.exports = Task;
