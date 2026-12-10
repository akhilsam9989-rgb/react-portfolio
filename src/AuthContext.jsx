import { createContext, useContext, useState } from "react";
import { api } from "./api";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

function stored() {
  const auth = JSON.parse(localStorage.getItem("auth") || "null");
  if (!auth) return null;
  // Drop expired tokens (they last one day)
  const { exp } = JSON.parse(atob(auth.token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/")));
  if (exp * 1000 > Date.now()) return auth;
  localStorage.removeItem("auth");
  return null;
}

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(stored);

  const signin = async (email, password) => {
    const data = await api("/auth/signin", "POST", { email, password });
    localStorage.setItem("auth", JSON.stringify(data));
    setAuth(data);
  };

  const signout = async () => {
    localStorage.removeItem("auth");
    setAuth(null);
    await api("/auth/signout").catch(() => {});
  };

  return (
    <AuthContext.Provider value={{ user: auth?.user, signin, signout }}>
      {children}
    </AuthContext.Provider>
  );
}
