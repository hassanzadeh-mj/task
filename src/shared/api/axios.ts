import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL || "";
console.log('🔍 Axios baseURL from env:', process.env.NEXT_PUBLIC_API_BASE_URL);
console.log('🔍 Axios baseURL final:', baseURL);

export const api = axios.create({
  baseURL,
  timeout: 15000,
});
