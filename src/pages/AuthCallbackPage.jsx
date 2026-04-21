import React, { useContext, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import toast from "react-hot-toast";
import { getMe } from "../services/AuthService";

function AuthCallbackPage() {
  const [params] = useSearchParams();
  const { setAuth } = useContext(AuthContext);

  const navigate = useNavigate();

  useEffect(() => {
    const token = params.get("token");

    if (token) {
      setAuth({}, token, false);
      getMe().then((res) => {
        const user = res.data?.user;
        setAuth(user, token, true);
        toast.success(`Welcome ${user.name.split(" ")[0]}!`);
        navigate("/");
      });
    } else {
      toast.error("Sign In Failed");
      navigate("/login");
    }
  }, []);

  return <div>AuthCallbackPage</div>;
}

export default AuthCallbackPage;
