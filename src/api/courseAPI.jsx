import axios from "axios";

export async function fetchCourses(topic = "programming") {
  try {
    const response = await axios.get(
      `https://www.googleapis.com/books/v1/volumes?q=${topic}+free+learning`
    );
    return response.data.items || [];
  } catch (error) {
    console.error("Error fetching courses:", error);
    return [];
  }
}
