import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../utils/api"; // axios wrapper
import "../style.css";
import { motion } from "framer-motion"; // ✅ animation

const Dashboard = () => {
  const navigate = useNavigate();
  const [clubs, setClubs] = useState([]);
  const [selectedClub, setSelectedClub] = useState("");
  const [clubPassword, setClubPassword] = useState("");
  const [error, setError] = useState("");

  // logout function
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  // fetch clubs
  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/dashboard/clubs", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setClubs(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("❌ Error fetching clubs:", err);
      }
    };
    fetchClubs();
  }, []);

  const handleGoToEvents = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.post(
        "/dashboard/verify-club-password",
        { clubId: selectedClub, password: clubPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.message === "✅ Access granted") {
        navigate(`/${selectedClub}/events`);
      }
    } catch (err) {
      setError(err.response?.data?.error || "Access denied");
    }
  };

  return (
    <div
      className="min-vh-100 d-flex flex-column"
      style={{
        background: "linear-gradient(135deg, #246cb4ff 0%, #05060eff 100%)",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      {/* Top bar */}
      <div className="d-flex justify-content-between align-items-center p-3 text-white">
        <h3 className="fw-bold"> REGISTERED CLUBS</h3>
        <button className="btn btn-danger" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Page content */}
      <div className="d-flex flex-grow-1 p-4 text-dark">
        {/* Left section */}
        <div className="flex-fill pe-3">

          <div className="d-flex flex-wrap gap-4 mt-3">
            {clubs.map((club) => (
              <motion.div
                key={club._id}
                className="text-center bg-white rounded shadow-lg p-3"
                style={{ width: "220px", cursor: "pointer" }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <img
                  src={`http://localhost:3000${club.image}`}
                  alt={club.name}
                  className="img-fluid rounded"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <p className="fw-bold mt-2">{club.name}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right section */}
        <motion.div
          className="flex-fill ps-4 bg-white rounded shadow-lg p-4 d-flex flex-column gap-3"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h4 className="fw-bold"> Club Actions</h4>

          <button
            className="btn btn-success"
            onClick={() => navigate("/dashboard/register-clubs")}
          >
             Register for Club
          </button>

          <div>
            <label className="form-label">Select a Club</label>
            <select
              className="form-select"
              value={selectedClub}
              onChange={(e) => {
                setSelectedClub(e.target.value);
                setError("");
                setClubPassword("");
              }}
            >
              <option value="">-- Choose a club --</option>
              {clubs.map((club) => (
                <option key={club._id} value={club._id}>
                  {club.name}
                </option>
              ))}
            </select>
          </div>

          {selectedClub && (
            <div>
              <label className="form-label">Enter Club Password</label>
              <input
                type="password"
                className="form-control"
                value={clubPassword}
                onChange={(e) => setClubPassword(e.target.value)}
              />
            </div>
          )}

          <button
            className="btn btn-primary"
            onClick={handleGoToEvents}
            disabled={!selectedClub || !clubPassword}
          >
            Go to Events ➡️
          </button>

          {error && <p className="text-danger mt-2">{error}</p>}
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;
