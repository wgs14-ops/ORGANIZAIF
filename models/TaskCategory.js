
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const TaskCategory = sequelize.define("TaskCategory", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  taskId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: "task_id"
  },

  categoryId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: "category_id"
  }
}, {
  tableName: "TaskCategories",
  timestamps: false,
  indexes: [
    {
      unique: true,
      fields: ["task_id", "category_id"]
    }
  ]
});

module.exports = TaskCategory;
