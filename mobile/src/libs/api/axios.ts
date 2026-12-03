import axios from "axios";
import * as SecureStore from "expo-secure-store";

export const api = axios.create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

// Ajouter automatiquement le JWT
api.interceptors.request.use(
  async (config) => {
    const token = await SecureStore.getItemAsync("access_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// Gestion des erreurs
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.log("Erreur API :", error.response.data);
    } else if (error.request) {
      console.log("Serveur inaccessible :", error.message);
    }

    return Promise.reject(error);
  },
);
