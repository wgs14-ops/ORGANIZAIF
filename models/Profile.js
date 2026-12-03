
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Profile = sequelize.define("Profile", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
    field: "user_id"
  },

  phone: {
    type: DataTypes.STRING(20),
    allowNull: true
  },

  course: {
    type: DataTypes.STRING(100),
    allowNull: true
  },

  semester: {
    type: DataTypes.STRING(30),
    allowNull: true
  }
}, {
  tableName: "Profiles",
  timestamps: true
});

module.exports = Profile;
