import axios from "axios";

export const fetchEvents = async () => {
  const API_KEY = import.meta.env.VITE_TICKETMASTER_API_KEY ;
  
  try {
    const response = await axios.get(
      'https://app.ticketmaster.com/discovery/v2/events.json',
      {
        params: {
          apikey: API_KEY,
          keyword: 'seminar',
          city: 'New York,Las Vegas,San Francisco,Chicago,Seattle',
          countryCode: 'US',
          size: 20,
          sort: 'date,asc'
        }
      }
    );
    console.log("✅ Ticketmaster API Response:", response.data);
    return response.data._embedded?.events || [];
  } catch (error) {
    console.error("Ticketmaster Error:", error.message);
    return [];
  }
};