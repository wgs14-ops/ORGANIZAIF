const sequelize = require("../config/database");

const User = require("./User");
const Profile = require("./Profile");
const Subject = require("./Subject");
const Task = require("./Task");
const Exam = require("./Exam");
const Material = require("./Material");
const Category = require("./Category");
const TaskCategory = require("./TaskCategory");

// USUÁRIO E PERFIL (1:1)
User.hasOne(Profile, {
  foreignKey: "userId",
  onDelete: "CASCADE"
});

Profile.belongsTo(User, {
  foreignKey: "userId"
});

// USUÁRIO E MATÉRIAS (1:N)
User.hasMany(Subject, {
  foreignKey: "userId",
  onDelete: "CASCADE"
});

Subject.belongsTo(User, {
  foreignKey: "userId"
});

// USUÁRIO E TAREFAS (1:N)
User.hasMany(Task, {
  foreignKey: "userId",
  onDelete: "CASCADE"
});

Task.belongsTo(User, {
  foreignKey: "userId"
});

// MATÉRIAS E TAREFAS (1:N)
Subject.hasMany(Task, {
  foreignKey: "subjectId",
  onDelete: "CASCADE"
});

Task.belongsTo(Subject, {
  foreignKey: "subjectId"
});

// USUÁRIO E AVALIAÇÕES (1:N)
User.hasMany(Exam, {
  foreignKey: "userId",
  onDelete: "CASCADE"
});

Exam.belongsTo(User, {
  foreignKey: "userId"
});

// MATÉRIAS E AVALIAÇÕES (1:N)
Subject.hasMany(Exam, {
  foreignKey: "subjectId",
  onDelete: "CASCADE"
});

Exam.belongsTo(Subject, {
  foreignKey: "subjectId"
});

// USUÁRIO E MATERIAIS (1:N)
User.hasMany(Material, {
  foreignKey: "userId",
  onDelete: "CASCADE"
});

Material.belongsTo(User, {
  foreignKey: "userId"
});

// MATÉRIAS E MATERIAIS (1:N)
Subject.hasMany(Material, {
  foreignKey: "subjectId",
  onDelete: "CASCADE"
});

Material.belongsTo(Subject, {
  foreignKey: "subjectId"
});

// USUÁRIO E CATEGORIAS (1:N)
User.hasMany(Category, {
  foreignKey: "userId",
  onDelete: "CASCADE"
});

Category.belongsTo(User, {
  foreignKey: "userId"
});

// TAREFAS E CATEGORIAS (N:N)
Task.belongsToMany(Category, {
  through: TaskCategory,
  foreignKey: "taskId",
  otherKey: "categoryId"
});

Category.belongsToMany(Task, {
  through: TaskCategory,
  foreignKey: "categoryId",
  otherKey: "taskId"
});

module.exports = {
  sequelize,
  User,
  Profile,
  Subject,
  Task,
  Exam,
  Material,
  Category,
  TaskCategory
};
