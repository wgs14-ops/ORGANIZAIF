
const sequelize = require("../config/database");

const User = require("./User");
const Profile = require("./Profile");
const Subject = require("./Subject");
const Task = require("./Task");
const Exam = require("./Exam");
const Material = require("./Material");
const Category = require("./Category");
const TaskCategory = require("./TaskCategory");

// Relacionamento 1:1
User.hasOne(Profile, {
  foreignKey: "userId",
  onDelete: "CASCADE"
});

Profile.belongsTo(User, {
  foreignKey: "userId"
});

// Relacionamento 1:N - usuário e matérias
User.hasMany(Subject, {
  foreignKey: "userId"
});

Subject.belongsTo(User, {
  foreignKey: "userId"
});

// Relacionamento 1:N - usuário e tarefas
User.hasMany(Task, {
  foreignKey: "userId"
});

Task.belongsTo(User, {
  foreignKey: "userId"
});

// Relacionamento 1:N - matéria e tarefas
Subject.hasMany(Task, {
  foreignKey: "subjectId"
});

Task.belongsTo(Subject, {
  foreignKey: "subjectId"
});

// Relacionamento 1:N - matérias e provas
Subject.hasMany(Exam, {
  foreignKey: "subjectId"
});

Exam.belongsTo(Subject, {
  foreignKey: "subjectId"
});

// Relacionamento 1:N - matérias e materiais
Subject.hasMany(Material, {
  foreignKey: "subjectId"
});

Material.belongsTo(Subject, {
  foreignKey: "subjectId"
});

// Relacionamento N:N - tarefas e categorias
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
