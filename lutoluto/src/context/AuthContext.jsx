import { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../lib/storage";
import { SAMPLE_USERS } from "../data/sample";

const USERS_KEY = "lutoluto.v2.users";
const SESSION_KEY = "lutoluto.v2.session";

const AuthContext = createContext(null);

// Front-end only stand-in for authentication. Accounts live in this browser's
// localStorage and passwords are NOT stored or checked.
// TODO: Replace with real requests to the backend (VITE_API_URL).
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => load(SESSION_KEY, null));

  useEffect(() => {
    save(SESSION_KEY, user);
  }, [user]);

  const signup = ({ email, username }) => {
    const users = load(USERS_KEY, SAMPLE_USERS);
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUsername = username.trim();
    if (users.some((u) => u.email === normalizedEmail)) {
      throw new Error("An account with that email already exists.");
    }
    if (users.some((u) => u.username.toLowerCase() === normalizedUsername.toLowerCase())) {
      throw new Error("That username is already taken.");
    }
    save(USERS_KEY, [...users, { email: normalizedEmail, username: normalizedUsername }]);
  };

  const login = ({ email }) => {
    const users = load(USERS_KEY, SAMPLE_USERS);
    const found = users.find((u) => u.email === email.trim().toLowerCase());
    if (!found) {
      throw new Error("No account found with that email. Sign up first.");
    }
    setUser(found);
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
