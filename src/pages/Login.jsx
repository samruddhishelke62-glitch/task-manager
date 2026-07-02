import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (email === "admin@gmail.com" && password === "1234") {
      localStorage.setItem("isLoggedIn", true);
      navigate("/dashboard");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <div className="center-page">
      <div className="card" style={{ width: "380px" }}>
        <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
          Task Manager
        </h1>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          style={{ width: "100%" }}
          onClick={handleLogin}
        >
          Login
        </button>

        <p
          style={{
            textAlign: "center",
            marginTop: "15px",
            color: "#666",
          }}
        >
          Demo Login
          <br />
          admin@gmail.com
          <br />
          Password: 1234
        </p>
      </div>
    </div>
  );
}

export default Login;