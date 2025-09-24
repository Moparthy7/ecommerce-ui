import axios from "axios";

const client = axios.create({
  baseURL: "https://fakestoreapi.com",
  timeout: 10000,
});

export default client;
