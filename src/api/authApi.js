import axios from "axios";

const API_URL = `${process.env.REACT_APP_API_URL}/api/auth`;

export const registerUser = async (data) => {
  return await axios.post(`${API_URL}/register`, data);
};

export const loginUser = async (data) => {
  return await axios.post(`${API_URL}/login`, data); // backend లో login route create అయిన తర్వాత
};
