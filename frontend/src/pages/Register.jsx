import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../utils/api";

const Register = () => {
  const [form, setForm] = useState({
    name: "",
    dept: "",
    register_no: "",
    year: "",
    role: "",
    team_name: "",
    email: "",
    password: "",
    personal_email: ""
  });

  const [showPassword, setShowPassword] = useState(false); // 👁 toggle state
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/auth/register", form);
      alert("Registered Successfully");
      console.log(res.data);
      navigate("/login");
    } catch (err) {
      console.log("error", err.response?.data);
      alert("Error: " + err.response?.data);
    }
  };

  return (
    <div className="register-page d-flex justify-content-center align-items-center min-vh-100">
      <div className="register-card shadow-lg p-4 col-12 col-md-6">
        <h2 className="mb-3 text-center fade-in ">Members Registration</h2>
        <form onSubmit={handleSubmit} className="fade-in-up">
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Department</label>
              <input
                type="text"
                className="form-control"
                name="dept"
                value={form.dept}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Register Number</label>
              <input
                type="number"
                className="form-control"
                name="register_no"
                value={form.register_no}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Year</label>
              <input
                type="number"
                className="form-control"
                name="year"
                value={form.year}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Role</label>
              <input
                type="text"
                className="form-control"
                name="role"
                value={form.role}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Team Name</label>
              <input
                type="text"
                className="form-control"
                name="team_name"
                value={form.team_name}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Official Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            {/* Password with eye button */}
            <div className="col-md-6 mb-3">
              <label className="form-label">Password</label>
              <div className="input-group">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label">Personal Email ID</label>
            <input
              type="email"
              className="form-control"
              name="personal_email"
              value={form.personal_email}
              onChange={handleChange}
              placeholder="Enter your personal email"
              required
            />
          </div>

          <button type="submit" className="btn btn-gradient w-100 mt-2">
            Register
          </button>
        </form>
        <p className="mt-3 text-center fade-in">
          Already have an account?{" "}
          <Link className="text-light fw-bold" to="/login">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
