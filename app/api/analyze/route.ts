import { NextResponse } from 'next/server';
import { getCompetitors, getPlaceDetails } from '@/lib/google';
import { getSearchTrends } from '@/lib/serpapi';
import { generateInsights } from '@/lib/ai';

export async function POST(req: Request) {
  try {
    const { business_name, category, location } = await req.json();

    if (!business_name || !category || !location) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // 1. Get competitors
    const competitors = await getCompetitors(location, category);

    // 2. Get reviews for the top competitor (or first few)
    let allReviews: any[] = [];
    for (const comp of competitors.slice(0, 2)) {
      const details = await getPlaceDetails(comp.place_id);
      if (details.reviews) {
        allReviews = allReviews.concat(details.reviews.slice(0, 3)); // Take top 3 reviews per competitor
      }
    }

    // 3. Get search trends
    const query = `${category} in ${location}`;
    const trends = await getSearchTrends(query);

    // 4. Generate insights
    const data = {
      competitors,
      reviews: allReviews,
      trends,
    };

    const insights = await generateInsights(data);

    return NextResponse.json(insights);
  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error' }, { status: 500 });
  }
}
