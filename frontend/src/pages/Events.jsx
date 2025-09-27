import React, { useState,useEffect} from "react";

import { useNavigate, useParams } from "react-router-dom";
import NewEvent from "./NewEvents";
import UpcomingEvents from "./UpcomingEvents";
import { motion } from "framer-motion";
import "../style.css";
import api from "../utils/api";

const Events = () => {
  const [view, setView] = useState("choose"); 
  const navigate = useNavigate();
  const { clubId } = useParams();
  const [club, setClub] = useState(null); // ✅ store club details
useEffect(() => {
  const fetchClub = async () => {
    try {
      const res = await api.get(`/dashboard/clubs/${clubId}`);
      setClub(res.data);
    } catch (error) {
      if (error.response) {
        // Server responded with a status
        console.error("❌ Error fetching club:");
        console.error("Status:", error.response.status);
        console.error("Data:", error.response.data);
        console.error("Headers:", error.response.headers);
      } else if (error.request) {
        // Request made but no response
        console.error("❌ No response received:", error.request);
      } else {
        // Something else happened
        console.error("❌ Request setup error:", error.message);
      }
    }
  };
  fetchClub();
}, [clubId]);


  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  // Background style for club
// Background style for club
// Add an overlay wrapper
const backgroundStyle = {
  backgroundImage: club ? `url("http://localhost:3000${club.image}")` : "none",
  backgroundSize: "cover",
  backgroundPosition: "center",
  minHeight: "100vh",
  position: "relative",
 
};

const overlayStyle = {
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: "rgba(0, 0, 0, 0.6)", // ✅ makes background darker
};
return (
  <div style={backgroundStyle} className="d-flex flex-column">
    {/* Dark overlay */}
    <div style={overlayStyle}></div>

    {/* Top Navbar */}
    <div className="d-flex justify-content-between align-items-center p-3 shadow-sm bg-dark bg-opacity-75 text-white" style={{ zIndex: 2 }}>
      <h4 className="mb-0"> Events Page</h4>
      <button className="btn btn-danger" onClick={handleLogout}>
        Logout
      </button>
    </div>

    {/* Page Content */}
    <div className="flex-grow-1 d-flex justify-content-center align-items-start p-4" style={{ zIndex: 2 }}>
      {view === "choose" ? (
        <motion.div
          className="d-flex flex-column gap-4 text-center bg-dark bg-opacity-75 shadow-lg p-5 rounded-4 text-white"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="fw-bold mb-3">🎯 Select an Option</h3>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-primary btn-lg"
            onClick={() => navigate(`/${clubId}/past-events`)}
          >
             Past Events
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-success btn-lg"
            onClick={() => setView("new")}
          >
             Add New Event
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-danger btn-lg"
            onClick={() => setView("upcoming/ongoing")}
          >
             Upcoming / Ongoing Event
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn btn-warning btn-lg"
            onClick={() => setView("modify")}
          >
             Modify Event
          </motion.button>
        </motion.div>
      ) : view === "new" ? (
        <NewEvent clubId={clubId} />
      ) : view === "upcoming/ongoing" ? (
        <UpcomingEvents clubId={clubId} />
      ) : (
        <motion.div
          className="w-50 bg-dark bg-opacity-75 text-white shadow-lg rounded-4 p-4"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="mb-3 fw-bold"> Modify Event</h3>
          <form className="mt-3">
            <input type="text" placeholder="Event Name" className="form-control mb-3" />
            <input type="date" className="form-control mb-3" />
            <textarea placeholder="Description" className="form-control mb-3"></textarea>
            <button type="submit" className="btn btn-success w-100">
               Save Event
            </button>
          </form>
        </motion.div>
      )}
    </div>
  </div>
);
  
};

export default Events;
