import axios from 'axios';

const SERPAPI_KEY = process.env.SERPAPI_KEY;

export async function getSearchTrends(query: string) {
  if (!SERPAPI_KEY) {
    throw new Error('SERPAPI_KEY environment variable is required');
  }

  // Using SerpApi Google Search for related searches
  const url = `https://serpapi.com/search.json?engine=google&q=${encodeURIComponent(query)}&api_key=${SERPAPI_KEY}`;
  
  try {
    const res = await axios.get(url);
    const relatedSearches = res.data.related_searches || [];
    return relatedSearches.map((item: any) => item.query);
  } catch (error) {
    console.error('SerpAPI error:', error);
    return [];
  }
}
