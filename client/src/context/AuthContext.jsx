import { createContext, useContext, useState, useEffect } from "react";
import API from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("taskflow_user");
    if (stored) {
      const parsed = JSON.parse(stored);
      setUser(parsed);
      API.get("/auth/me")
        .then((res) => {
          const updated = { ...parsed, ...res.data };
          setUser(updated);
          localStorage.setItem("taskflow_user", JSON.stringify(updated));
        })
        .catch(() => {
          localStorage.removeItem("taskflow_user");
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const { data } = await API.post("/auth/login", { email, password });
    setUser(data);
    localStorage.setItem("taskflow_user", JSON.stringify(data));
    return data;
  };

  const register = async (formData) => {
    const { data } = await API.post("/auth/register", formData);
    setUser(data);
    localStorage.setItem("taskflow_user", JSON.stringify(data));
    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("taskflow_user");
  };

  const updateUser = (data) => {
    setUser(data);
    localStorage.setItem("taskflow_user", JSON.stringify(data));
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, updateUser, isAdmin: user?.role === "admin" }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
