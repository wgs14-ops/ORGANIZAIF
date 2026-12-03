
const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const User = sequelize.define("User", {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },

  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: {
        msg: "O nome é obrigatório."
      }
    }
  },

  email: {
    type: DataTypes.STRING(150),
    allowNull: false,
    unique: {
      msg: "Este e-mail já está cadastrado."
    },
    set(value) {
      this.setDataValue(
        "email",
        value ? value.trim().toLowerCase() : value
      );
    },
    validate: {
      isEmail: {
        msg: "Informe um e-mail válido."
      },
      notEmpty: {
        msg: "O e-mail é obrigatório."
      }
    }
  },

  passwordHash: {
    type: DataTypes.STRING,
    allowNull: false,
    field: "password_hash"
  },

  role: {
    type: DataTypes.ENUM("student", "admin"),
    allowNull: false,
    defaultValue: "student"
  },

  isActive: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
    field: "is_active"
  }
}, {
  tableName: "Users",
  timestamps: true
});

module.exports = User;
