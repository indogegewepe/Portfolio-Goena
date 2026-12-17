export default defineEventHandler(async () => (await getProjects()).map(({ slug, title, summary, attribution, image }) =>
  ({ slug, title, summary, attribution, image })))
