import axios from "axios";

const API_URL = "http://localhost:4000/api/menu";

export const getMenu = (restaurantId) => {
  return axios.get(`${API_URL}/${restaurantId}`);
};
