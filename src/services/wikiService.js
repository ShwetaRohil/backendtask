import axios from "axios";
export async function getWikiDescription(city) {
  try {
    const response = await axios.get(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(city)}`
    );

    return response.data?.description || null;
  } catch (error) {
    console.error(`Error fetching Wikipedia description for ${city}:`, error.message);
    return null;
  }
}