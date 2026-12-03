import { AuthContext } from "@/context/auth-context";
import { api } from "@/libs/api/axios";
import { User } from "@/models/user";
import axios from "axios";
import * as SecureStore from "expo-secure-store";
import { ReactNode, useEffect, useState } from "react";

type Props = {
  children: ReactNode;
};

export interface LoginResponse {
  message: string;
  access: string;
  refresh: string;
  user: {
    id: number;
    username: string;
    email: string;
  };
}

export default function AuthProvider({ children }: Props) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
      const restoreSession = async () =>{
        try {
          const access = await SecureStore.getItemAsync("access_token")
          const savedUser = await SecureStore.getItemAsync("user")

          if(access && savedUser){
            const parsedUser: User = JSON.parse(savedUser)
            setUser(parsedUser);
            setIsAuthenticated(true)
          }
        } catch (error) {
          console.error("Erreur de restauration de session :", error)
        }finally{
          setLoading(false)
        }
      };

      restoreSession()
  }, [])


  const login = async (email: string, password: string) =>{
    try {

    const data = { "email":email, "password":password }
    const response = await api.post<LoginResponse>('/account/login/', data)
    const { access, refresh, user } = response.data;

    // Stocker les tokens et l'utilisateur dans SecureStore
    await SecureStore.setItemAsync("access_token", access);
    await SecureStore.setItemAsync("refresh_token", refresh);
    await SecureStore.setItemAsync("user", JSON.stringify(user));
    setUser(user);
    setIsAuthenticated(true);

    } catch (error) {
      throw new Error("Erreur lors de la connexion : " + error);
    }
      
  }

  // register
  const register = async (username: string, email: string, password: string) => {
    try {
      const data = { username, email, password };
      await api.post('/account/register/', data);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.log("STATUT :", error.response?.status);
        console.log("ERREUR DJANGO :", error.response?.data);
        

        throw new Error(
          JSON.stringify(error.response?.data ?? error.message)
        );
      }
    }
  };

  // logout
  const logout = async () =>{
    try {
      const refreshToken = await SecureStore.getItemAsync("refresh_token");
      if (!refreshToken) {
        throw new Error("Aucun token de rafraîchissement trouvé.");
      }
      //await api.post('/account/logout/', { refresh: refreshToken });

      // Supprimer les tokens et l'utilisateur de SecureStore
      await SecureStore.deleteItemAsync("access_token");
      await SecureStore.deleteItemAsync("refresh_token");
      await SecureStore.deleteItemAsync("user");
      setUser(null);
      setIsAuthenticated(false);
    } catch (error) {
      throw new Error("Erreur lors de la déconnexion : " + error);
    }
  }

  return (
    <AuthContext.Provider value={{
        user,
        isAuthenticated,
        loading,
        login,
        register,
        logout
    }}>
      {children}
    </AuthContext.Provider>
  );
}