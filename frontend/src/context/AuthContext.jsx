import React from "react";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { api } from "../api/client";

const AuthContext = createContext(null);

const storage = {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage restrictions and keep the session in memory.
    }
  },
  remove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage restrictions.
    }
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(storage.get("fashionai_token"));

  useEffect(() => {
    if (!token) return;
    api.get("/auth/me").then((res) => setUser(res.data.user)).catch(() => logout());
  }, [token]);

  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", { email, password });
    storage.set("fashionai_token", data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    storage.set("fashionai_token", data.token);
    setToken(data.token);
    setUser(data.user);
  };

  const logout = () => {
    storage.remove("fashionai_token");
    setToken(null);
    setUser(null);
  };

  const value = useMemo(() => ({ user, setUser, token, login, register, logout }), [user, token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () =>
  useContext(AuthContext) || {
    user: null,
    token: null,
    login: async () => {},
    register: async () => {},
    logout: () => {},
    setUser: () => {}
  };
