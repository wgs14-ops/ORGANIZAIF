
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Profile = sequelize.define("Profile", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  phone: {
    type: DataTypes.STRING,
    allowNull: true
  },

  course: {
    type: DataTypes.STRING,
    allowNull: true
  },

  semester: {
    type: DataTypes.STRING,
    allowNull: true
  }
});

module.exports = Profile;
