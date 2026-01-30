import axios from "axios";

export const fetchProducts = async () => {
  const res = await axios.get("https://api.oluwasetemi.dev/products");
  return res.data;
};
