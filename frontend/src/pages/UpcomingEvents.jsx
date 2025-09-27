import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../utils/api";

const UpcomingEvents = ({ clubId }) => {
  const [events, setEvents] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchEvents() {
      try {
        const token = localStorage.getItem("token");
        if (!token) return console.error("No token found in localStorage");

        const res = await api.get(`/events/${clubId}/upcoming-events`, {
          headers: { Authorization: `Bearer ${token}` },
          withCredentials: true,
        });

        const data = Array.isArray(res.data) ? res.data : res.data.events || [];
        setEvents(data);
      } catch (err) {
        console.error("Error fetching upcoming events:", err);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    }

    if (clubId) fetchEvents();
  }, [clubId]);

  if (loading) return <p>Loading events...</p>;
  if (!events || events.length === 0) return <p>No upcoming events found</p>;

  return (
    <div className="row">
      {events.map((event) => (
        <div key={event._id} className="col-md-4 mb-4">
          <Link
            to={`/events/${event._id}`}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div
              className="card shadow"
              style={{
                borderRadius: "12px",
                height: "500px",
                display: "flex",
                flexDirection: "column",
                backgroundColor: "#d0e7ff", // light blue
                color: "#000",
                border: "2px solid #a0c4ff", // subtle darker blue border
              }}
            >
              <div
                style={{
                  height: "250px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "rgba(255,255,255,0.3)",
                  borderTopLeftRadius: "12px",
                  borderTopRightRadius: "12px",
                }}
              >
                <img
                  src={`http://localhost:3000${event.img}`}
                  alt={event.name}
                  style={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "contain",
                    borderRadius: "8px",
                  }}
                />
              </div>
              <div className="card-body" style={{ flex: 1 }}>
                <h5 className="card-title">{event.name}</h5>
                <p className="card-text">
                  <strong>Date:</strong>{" "}
                  {new Date(event.date).toLocaleDateString()}
                </p>
                <p className="card-text">
                  <strong>Venue:</strong> {event.venue}
                </p>
                <p className="card-text">
                  <strong>Status:</strong>{" "}
                  <span className="badge bg-light text-dark">{event.status}</span>
                </p>
                <p className="card-text">{event.purpose_event}</p>
              </div>
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
};

export default UpcomingEvents;
