const { sequelize, Category, Article } = require("./models");

async function main() {
  await sequelize.sync({ force: true });

  const categories = await Category.bulkCreate([
    { name: "Спорт" },
    { name: "Политика" },
    { name: "Технологии" },
    { name: "Культура" },
  ]);

  await Article.bulkCreate([
    {
      title: "Победа в финале",
      content: "Команда выиграла чемпионат.",
      categoryId: categories[0].id,
    },
    {
      title: "Новый закон",
      content: "Принят важный закон.",
      categoryId: categories[1].id,
    },
    {
      title: "Прорыв в ИИ",
      content: "Новая модель показала рекорд.",
      categoryId: categories[2].id,
    },
    {
      title: "Фестиваль искусств",
      content: "Открылся ежегодный фестиваль.",
      categoryId: categories[3].id,
    },
    {
      title: "Ещё одна победа",
      content: "Сборная выиграла матч.",
      categoryId: categories[0].id,
    },
  ]);

  await sequelize.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
