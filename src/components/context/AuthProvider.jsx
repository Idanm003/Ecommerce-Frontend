import { createContext, useEffect, useState } from "react";
import { getProfile, logoutUser } from "../services/api";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  const login = (username) => {
    setAuth(username);
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch (e) {
      console.error(e);
    }
    setAuth(null);
  };

  useEffect(() => {
    getProfile()
      .then((res) => setAuth(res.data.username))
      .catch(() => setAuth(null))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return null;

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
