import axios from "axios";

const API_URL = "https://api.escuelajs.co/api/v1/users";

export const getUsuarios = async () => {
  const res = await axios.get(API_URL);
  return res.data;
};
