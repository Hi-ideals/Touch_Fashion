import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { getToken, setToken as persistToken } from "../api/client";
import { login as loginApi, me as meApi } from "../api/admin";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setLoading(false);
      return;
    }
    meApi()
      .then(setAdmin)
      .catch(() => persistToken(null))
      .finally(() => setLoading(false));
  }, []);

  const login = useCallback(async (email, password) => {
    const { token, admin: adminData } = await loginApi(email, password);
    persistToken(token);
    setAdmin(adminData);
    return adminData;
  }, []);

  const logout = useCallback(() => {
    persistToken(null);
    setAdmin(null);
  }, []);

  const hasRole = useCallback(
    (...roles) => !!admin && (admin.role === "SUPER_ADMIN" || roles.includes(admin.role)),
    [admin]
  );

  return (
    <AuthContext.Provider value={{ admin, loading, login, logout, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
