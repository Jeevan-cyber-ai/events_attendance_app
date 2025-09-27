import React, { useState, useEffect } from "react";
import api from "../utils/api";
import { GoogleLogin } from '@react-oauth/google';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Check if user is redirected back from Google with token
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get("token");
    if (token) {
      localStorage.setItem("token", token);
      window.location.href = "/dashboard";
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/dashboard";
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      minHeight: "100vh",
      position: "relative",
      overflow: "hidden"
    }}>
      
      {/* Background with reduced opacity */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        backgroundImage: "url('/images/clubs.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        opacity: 0.8,   // 👈 adjust this value (0.1 = very dim, 1 = normal)
        zIndex: -1
      }} />
      <h1 style={{
    position: "absolute",
    top: "10%",    // adjust vertical position
    left: "50%",
    transform: "translateX(-50%)",
    color: "white",
    fontSize: "3rem",
    fontWeight: "bold",
    textShadow: "2px 2px 8px rgba(0,0,0,0.6)"
  }}>
    EVENT MANAGEMENT APP
  </h1>

      {/* Login Card */}
      <div className='login-card' style={{
        background: "#fff",
        padding: "2rem",
        borderRadius: "10px",
        boxShadow: "0px 4px 15px rgba(0,0,0,0.3)",
        zIndex: 1
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "1rem" }}>Login</h2>

        {/* Email/Password Login */}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: "10px", borderRadius: "5px", border: "1px solid #ccc" }}
            required
          />
          <button type="submit" style={{
            padding: "10px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}>
            Login
          </button>
        </form>

        {/* Divider */}
        <div style={{ textAlign: "center", margin: "1rem 0", color: "#888" }}>or</div>

        {/* Google Button */}
        <GoogleLogin
          onSuccess={credentialResponse => {
            const token = credentialResponse.credential;
            api.post("/auth/google", { token })
              .then(res => {
                localStorage.setItem("token", res.data.token);
                window.location.href = "/dashboard";
              })
              .catch(err => {
                console.error(err);
                alert("Google login failed");
              });
          }}
          onError={() => {
            console.log('Login Failed');
          }}
        />

      </div>
    </div>
  );
};

export default Login;
