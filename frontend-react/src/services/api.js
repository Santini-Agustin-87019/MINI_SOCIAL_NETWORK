import axios from "axios";

// Configurar la instancia de Axios con la URL base de la API
const api = axios.create({
  baseURL: "http://localhost:4000/api",
});

export default api;
