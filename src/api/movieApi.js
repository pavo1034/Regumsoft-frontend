import axios from "axios";

const API_URL = "http://localhost:3000/api/movies";

export const fetchMovies = async (page = 1, search = "") => {
  try {
    const res = await axios.get(API_URL, {
      params: { page, search },
    });
    return res.data;
  } catch (error) {
    console.error("Error fetching movies:", error);
    return { results: [], total_pages: 0 };
  }
};
