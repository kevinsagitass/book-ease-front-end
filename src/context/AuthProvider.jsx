import React, { useState } from "react";
import { AuthContext } from "./AuthContext";
import { registerUser } from "../services/AuthService";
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
        navigate("/dashboard");
      } else {
        toast.error(result.data.message);
      }
    } catch (err) {
      toast.error(err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
