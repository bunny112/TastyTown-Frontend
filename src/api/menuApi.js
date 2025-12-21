import axios from "axios";

const API_URL = `${process.env.REACT_APP_API_URL}/api/menu`;

export const getMenu = (restaurantId) => {
  return axios.get(`${API_URL}/${restaurantId}`);
};
