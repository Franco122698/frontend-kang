import { createContext, useContext, useMemo, useState } from "react";
import { loginUser, registerUser, logoutUser } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);

  const login = async (username, password) => {
    try {
      const response = await loginUser({ username, password });
      const data = response?.data ?? {};
      const loggedUser = data.data || data.user || data;
      const token = data.token;

      if (token) {
        localStorage.setItem("token", token);
      }

      setUser(loggedUser);
      return { success: true };
    } catch (error) {
      console.error("Login failed", error);
      const message =
        error?.response?.data?.message || error.message || "Login failed";
      return { success: false, message };
    }
  };

  const signup = async (
    username,
    email,
    password,
    firstName,
    lastName,
    address,
    gender,
    phoneNumber,
    role,
  ) => {
    try {
      const response = await registerUser({
        username,
        email,
        password,
        firstName,
        lastName,
        address,
        gender,
        phoneNumber,
        role,
      });
      const data = response?.data ?? {};
      const createdUser = data.data || data.user || data;
      const token = data.token;

      if (token) {
        localStorage.setItem("token", token);
      }

      setUser(createdUser);
      return { success: true };
    } catch (error) {
      console.error("Registration failed", error);
      const message =
        error?.response?.data?.message ||
        error.message ||
        "Registration failed";
      return { success: false, message };
    }
  };

  const logout = async () => {
    try {
      await logoutUser();
    } catch (error) {
      console.warn("Logout request failed, continuing locally", error);
    } finally {
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  const value = useMemo(
    () => ({ user, users, setUsers, login, signup, logout }),
    [user, users],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
