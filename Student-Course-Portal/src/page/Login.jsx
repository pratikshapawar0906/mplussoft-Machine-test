import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      user.email === "admin@gmail.com" &&
      user.password === "1234"
    ) {
      localStorage.setItem("isAuth", true);
      navigate("/dashboard");
    } else {
      alert("Invalid Credentials");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" value={user.email} onChange={(e) =>   setUser({     ...user,     email: e.target.value,   }) }
        />

        <input type="password" placeholder="Password" value={user.password} onChange={(e) =>setUser({  ...user,  password: e.target.value,})}
        />

        <button type="submit">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;