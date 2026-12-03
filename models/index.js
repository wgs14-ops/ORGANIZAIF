
const sequelize = require("../config/database");

const User = require("./User");
const Profile = require("./Profile");
const Subject = require("./Subject");
const Task = require("./Task");
const Exam = require("./Exam");
const Material = require("./Material");
const Category = require("./Category");
const TaskCategory = require("./TaskCategory");

// RELACIONAMENTO 1:1
User.hasOne(Profile, {
  foreignKey: "userId",
  as: "profile",
  onDelete: "CASCADE"
});

Profile.belongsTo(User, {
  foreignKey: "userId",
  as: "user"
});

// RELACIONAMENTO 1:N - USUÁRIO E MATÉRIAS
User.hasMany(Subject, {
  foreignKey: "userId",
  as: "subjects",
  onDelete: "CASCADE"
});

Subject.belongsTo(User, {
  foreignKey: "userId",
  as: "user"
});

// RELACIONAMENTO 1:N - USUÁRIO E TAREFAS
User.hasMany(Task, {
  foreignKey: "userId",
  as: "tasks",
  onDelete: "CASCADE"
});

Task.belongsTo(User, {
  foreignKey: "userId",
  as: "user"
});

// RELACIONAMENTO 1:N - MATÉRIAS E TAREFAS
Subject.hasMany(Task, {
  foreignKey: "subjectId",
  as: "tasks",
  onDelete: "CASCADE"
});

Task.belongsTo(Subject, {
  foreignKey: "subjectId",
  as: "subject"
});

// RELACIONAMENTO 1:N - USUÁRIO E PROVAS
User.hasMany(Exam, {
  foreignKey: "userId",
  as: "exams",
  onDelete: "CASCADE"
});

Exam.belongsTo(User, {
  foreignKey: "userId",
  as: "user"
});

// RELACIONAMENTO 1:N - MATÉRIAS E PROVAS
Subject.hasMany(Exam, {
  foreignKey: "subjectId",
  as: "exams",
  onDelete: "CASCADE"
});

Exam.belongsTo(Subject, {
  foreignKey: "subjectId",
  as: "subject"
});

// RELACIONAMENTO 1:N - USUÁRIO E MATERIAIS
User.hasMany(Material, {
  foreignKey: "userId",
  as: "materials",
  onDelete: "CASCADE"
});

Material.belongsTo(User, {
  foreignKey: "userId",
  as: "user"
});

// RELACIONAMENTO 1:N - MATÉRIAS E MATERIAIS
Subject.hasMany(Material, {
  foreignKey: "subjectId",
  as: "materials",
  onDelete: "CASCADE"
});

Material.belongsTo(Subject, {
  foreignKey: "subjectId",
  as: "subject"
});

// RELACIONAMENTO 1:N - USUÁRIO E CATEGORIAS
User.hasMany(Category, {
  foreignKey: "userId",
  as: "categories",
  onDelete: "CASCADE"
});

Category.belongsTo(User, {
  foreignKey: "userId",
  as: "user"
});

// RELACIONAMENTO N:N - TAREFAS E CATEGORIAS
Task.belongsToMany(Category, {
  through: TaskCategory,
  foreignKey: "taskId",
  otherKey: "categoryId",
  as: "categories"
});

Category.belongsToMany(Task, {
  through: TaskCategory,
  foreignKey: "categoryId",
  otherKey: "taskId",
  as: "tasks"
});

// EXPORTAÇÃO DOS MODELS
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
