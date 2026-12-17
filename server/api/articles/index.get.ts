export default defineEventHandler(async () => (await getArticles()).map(({ slug, title, summary, category, date, image }) =>
  ({ slug, title, summary, category, date, image })))
