import { createContext, useContext, useState, type ReactNode } from "react";
import { apiRequest } from "./api";

interface AuthContextValue {
  token: string | null;
  login: (email: string, password: string) => Promise<void>;
  registro: (email: string, password: string) => Promise<void>;
  logout: () => void;
  estaAutenticado: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(
    localStorage.getItem("series_token")
  );

  const login = async (email: string, password: string) => {
    const resultado = await apiRequest<{ token: string }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
    localStorage.setItem("series_token", resultado.token);
    setToken(resultado.token);
  };

  const registro = async (email: string, password: string) => {
    await apiRequest("/api/auth/registro", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });
  };

  const logout = () => {
    localStorage.removeItem("series_token");
    setToken(null);
  };

  return (
    <AuthContext.Provider
      value={{ token, login, registro, logout, estaAutenticado: Boolean(token) }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return context;
}
