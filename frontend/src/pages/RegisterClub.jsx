import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

const RegisterClub = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [secretPassword, setSecretPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false); // 👁️ toggle state
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", description);
      formData.append("secretPassword", secretPassword);
      if (image) formData.append("image", image);

      await api.post("/dashboard/register-clubs", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      alert("✅ Club registered successfully!");
      navigate("/dashboard");
    } catch (err) {
      console.error("❌ Error registering club:", err);
      if (err.response && err.response.data && err.response.data.error) {
        alert(`⚠️ ${err.response.data.error}`);
      } else {
        alert("Failed to register club. Please try again.");
      }
    }
  };

  return (
    <div className="container mt-5">
      <h2> Register a New Club</h2>
      <form className="mt-4" onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Club Name</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        {/* Image upload field */}
        <div className="mb-3">
          <label className="form-label">Club Image</label>
          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </div>

        {/* Secret Password field with eye button */}
        <div className="mb-3">
          <label className="form-label">Secret Password</label>
          <div className="input-group">
            <input
              type={showPassword ? "text" : "password"}
              className="form-control"
              value={secretPassword}
              onChange={(e) => setSecretPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="btn btn-outline-secondary"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "🙈 Hide" : "👁️ Show"}
            </button>
          </div>
        </div>

        <button type="submit" className="btn btn-success">
          Register Club
        </button>
      </form>
    </div>
  );
};

export default RegisterClub;
