import axios from "axios";

const API_URL = "https://jsearch.p.rapidapi.com/search";

export async function fetchJobs(query = "fresher developer") {
  try {
    const response = await axios.get(API_URL, {
      params: { query, num_pages: 1 },
      headers: {
        "X-RapidAPI-Key": import.meta.env.VITE_REACT_APP_JSEARCH_API_KEY,
        "X-RapidAPI-Host": "jsearch.p.rapidapi.com",
      },
    });
    console.log("✅ JSearch API Response:", response.data);
    return response.data.data;
  } catch (error) {
    console.error("Error fetching jobs:", error);
    return [];
  }
}
