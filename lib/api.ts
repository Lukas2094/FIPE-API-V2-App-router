import axios from "axios";

export const api = axios.create({
    baseURL: `${process.env.NEXT_URL_BASE}` || "http://localhost:3000",
    timeout: 8000,
});
    