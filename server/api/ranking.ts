export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const config = useRuntimeConfig(event);

  const filter = query.filter || 'pvpkills';
  const search = query.search || '';
  const page = Number(query.page) || 1;
  const limit = Number(query.limit) || 20;

  try {
    const response = await $fetch(`${config.public.API_ULTRA_URL}/ranking/get`, {
      method: 'GET',
      params: { filter, search, page, limit },
      headers: {
        'Content-Type': 'application/json',
      },
    });

    return response;
  } catch (error) {
    console.error('Error fetching rankings:', error);
    throw createError({ statusCode: 500, statusMessage: 'Failed to fetch rankings' });
  }
});
