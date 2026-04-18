import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { loginUser, registerUser } from "../services/AuthService";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function AuthProvider({ children }) {
  const [user, setUser] = useState();
  const [token, setToken] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const navigate = useNavigate();
  
  const register = async (user) => {
    try {
      const result = await registerUser(user);

      if (result.status === "Success") {
        setUser(result.data.user);
        setToken(result.data.token);
        localStorage.setItem("token", result.data.token);
        setIsAuthenticated(true);
        toast.success("Success!");
        navigate("/");
      } else {
        toast.error(result.data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something is wrong");
    }
  };

  const login = async (email, password) => {
    try {
      const result = await loginUser(email, password);

      if (result.status === "Success") {
        setUser(result.data.user);
        setToken(result.data.token);
        localStorage.setItem("token", result.data.token);
        setIsAuthenticated(true);
        toast.success("Success!");
        navigate("/");
      } else {
        toast.error(result.data.message);
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Something is wrong");
    }
  };

  const logout = () => {
    setUser(null);
    setToken("");
    localStorage.removeItem("token");
    setIsAuthenticated(false);
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{ user, token, isAuthenticated, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
