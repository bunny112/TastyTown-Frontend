import axios from "axios";

const API_URL = `${process.env.REACT_APP_API_URL}/api/restaurants`;

export const getRestaurants = async () => {
  return await axios.get(API_URL);
};
