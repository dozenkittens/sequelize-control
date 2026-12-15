const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "sqlite",
  storage: "./database.sqlite",
  logging: false,
});

const Category = require("./Category")(sequelize);
const Article = require("./Article")(sequelize);

Category.hasMany(Article, { foreignKey: "categoryId" });
Article.belongsTo(Category, { foreignKey: "categoryId" });

module.exports = { sequelize, Category, Article };
