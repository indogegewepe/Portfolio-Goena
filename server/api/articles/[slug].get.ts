export default defineEventHandler(async event => findEntry(event, await getArticles()))
