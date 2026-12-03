
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Category = sequelize.define("Category", {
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
    type: DataTypes.STRING(80),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: "O nome da categoria é obrigatório."
      }
    }
  },

  color: {
    type: DataTypes.STRING(20),
    allowNull: true,
    defaultValue: "#4F8A70"
  },

  description: {
    type: DataTypes.TEXT,
    allowNull: true
  }
}, {
  tableName: "Categories",
  timestamps: true
});

module.exports = Category;
