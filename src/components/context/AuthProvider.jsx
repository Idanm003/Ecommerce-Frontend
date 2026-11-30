import { createContext, useEffect, useState } from "react";
import { getProfile } from "../services/api";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(sessionStorage.getItem("jwt"));
  //make sessionstorage -> cookies in next update

  const login = (jwt) => {
    sessionStorage.setItem("jwt", jwt);
    setAuth(jwt);
  };

  const logout = () => {
    sessionStorage.removeItem("jwt");
    setAuth(null);
  };

  useEffect(() => {
    if (!auth) return;

    getProfile(auth).catch((e) => {
      if (e.response?.status === 403) {
        logout();
      }
    });
  }, [auth]);

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
