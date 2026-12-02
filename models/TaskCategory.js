
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const TaskCategory = sequelize.define("TaskCategory", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  }
});

module.exports = TaskCategory;
