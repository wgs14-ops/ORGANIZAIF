
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Subject = sequelize.define("Subject", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  name: {
    type: DataTypes.STRING,
    allowNull: false
  },

  teacher: {
    type: DataTypes.STRING,
    allowNull: true
  },

  color: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

module.exports = Subject;
