//const dev = import.meta.env.ENVIRONMENT === "dev";
const dev = true;

const BASE_URL = dev ? "http://localhost:3000" : "https://api.elimin.net";
const VERSION = "/v1";
export const API_URL = BASE_URL;
