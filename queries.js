const { sequelize, Category, Article } = require("./models");

async function main() {
  const allArticles = await Article.findAll();
  console.log(
    "1. Все статьи:",
    allArticles.map((a) => a.toJSON()),
  );

  const one = await Article.findByPk(1);
  console.log("2. Статья по id=1:", one ? one.toJSON() : "Не найдено");

  const sport = await Category.findOne({ where: { name: "Спорт" } });
  const sportArticles = await Article.findAll({
    where: { categoryId: sport.id },
    include: [{ model: Category }],
  });
  console.log(
    "3. Статьи категории Спорт:",
    sportArticles.map((a) => a.toJSON()),
  );

  const created = await Article.create({
    title: "Свежая новость",
    content: "Только что опубликовано.",
    categoryId: sport.id,
  });
  console.log("4. Создана статья:", created.toJSON());

  const allCategories = await Category.findAll();
  console.log(
    "5. Все категории:",
    allCategories.map((c) => c.toJSON()),
  );

  await sequelize.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
