import axios from 'axios';

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;

export async function getCompetitors(location: string, category: string) {
  if (!GOOGLE_API_KEY) {
    throw new Error('GOOGLE_API_KEY environment variable is required');
  }

  // First, geocode the location to get lat/lng
  const geocodeUrl = `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(location)}&key=${GOOGLE_API_KEY}`;
  const geocodeRes = await axios.get(geocodeUrl);
  
  if (geocodeRes.data.status !== 'OK' || geocodeRes.data.results.length === 0) {
    throw new Error(`Failed to geocode location: ${geocodeRes.data.status}`);
  }

  const { lat, lng } = geocodeRes.data.results[0].geometry.location;

  // Now, search for competitors
  const placesUrl = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=5000&keyword=${encodeURIComponent(category)}&key=${GOOGLE_API_KEY}`;
  const placesRes = await axios.get(placesUrl);

  if (placesRes.data.status !== 'OK' && placesRes.data.status !== 'ZERO_RESULTS') {
    throw new Error(`Places API error: ${placesRes.data.status}`);
  }

  const competitors = placesRes.data.results.slice(0, 5).map((place: any) => ({
    place_id: place.place_id,
    name: place.name,
    rating: place.rating,
    user_ratings_total: place.user_ratings_total,
    vicinity: place.vicinity,
  }));

  return competitors;
}

export async function getPlaceDetails(place_id: string) {
  if (!GOOGLE_API_KEY) {
    throw new Error('GOOGLE_API_KEY environment variable is required');
  }

  const detailsUrl = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${place_id}&fields=name,rating,reviews&key=${GOOGLE_API_KEY}`;
  const detailsRes = await axios.get(detailsUrl);

  if (detailsRes.data.status !== 'OK') {
    return { reviews: [] };
  }

  return {
    reviews: detailsRes.data.result.reviews || [],
  };
}
