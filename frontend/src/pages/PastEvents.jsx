import React, { useState, useEffect } from "react";
import { FaSearch } from "react-icons/fa";
import api from "../utils/api";
import { useNavigate,useParams } from "react-router-dom";

const PastEvents = () => {
  const { clubId } = useParams();
  const [query, setQuery] = useState("");
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null); // 👉 Track clicked event
  const navigate = useNavigate();

  // Fetch events from DB
  const fetchEvents = async (search = "") => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");
      if (!token) {
        console.error("No token found in localStorage");
        setLoading(false);
        return;
      }
    
      const res = await api.get(`/events/${clubId}/past-events`, {
        params: { q: search },
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      });

      console.log("✅ API Response:", res.data);

      const data = Array.isArray(res.data) ? res.data : res.data.events || [];
      setEvents(data);
    } catch (err) {
      console.error("❌ Error fetching events:", err);
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleSearch = () => {
    fetchEvents(query);
  };

  // If an event is selected → show details
  if (selectedEvent) {
    return (
      <div className="p-4">
        <button
          className="btn btn-secondary mb-3"
          onClick={() => setSelectedEvent(null)}
        >
          ← Back
        </button>

        <div className="card shadow p-4" style={{ borderRadius: "12px" }}>
          <div
            style={{
              height: "300px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#f8f9fa",
            }}
          >
            <img
              src={`http://localhost:3000${selectedEvent.img}`}
              alt={selectedEvent.name}
              style={{
                maxHeight: "100%",
                maxWidth: "100%",
                objectFit: "contain",
                borderRadius: "12px",
              }}
            />
          </div>

          <div className="card-body mt-3">
            <h3>{selectedEvent.name}</h3>
            <p>
              <strong>Date:</strong>{" "}
              {new Date(selectedEvent.date).toLocaleDateString()}
            </p>
            <p>
              <strong>Venue:</strong> {selectedEvent.venue}
            </p>
            <p>
              <strong>Status:</strong>{" "}
              <span className="badge bg-secondary">{selectedEvent.status}</span>
            </p>
            <p>{selectedEvent.purpose_event}</p>

            {/* ✅ Analytics button */}
            <button
              className="btn btn-primary mt-3"
              onClick={() => navigate(`/past-events/${selectedEvent._id}/analytics`)}
            >
              📊 View Analytics
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Default list view
  return (
    <div className="p-4">
      <h3 className="mb-4">📅 Past Events</h3>

      {/* Search box */}
      <div className="d-flex mb-4" style={{ maxWidth: "400px" }}>
        <input
          type="text"
          className="form-control"
          placeholder="Search event..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSearch()}
        />
        <button className="btn btn-primary ms-2" onClick={handleSearch}>
          <FaSearch />
        </button>
      </div>

      {loading ? (
        <p>Loading events...</p>
      ) : events.length === 0 ? (
        <p>No past events found</p>
      ) : (
        <div className="row">
          {events.map((event) => (
            <div
              key={event._id}
              className="col-md-4 mb-4"
              onClick={() => setSelectedEvent(event)} // 👉 Click event
              style={{ cursor: "pointer" }}
            >
              <div
                className="card shadow"
                style={{
                  borderRadius: "12px",
                  height: "500px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div
                  style={{
                    height: "250px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#f8f9fa",
                  }}
                >
                  <img
                    src={`http://localhost:3000${event.img}`}
                    alt={event.name}
                    style={{
                      maxHeight: "100%",
                      maxWidth: "100%",
                      objectFit: "contain",
                      borderTopLeftRadius: "12px",
                      borderTopRightRadius: "12px",
                    }}
                  />
                </div>
                <div className="card-body" style={{ flex: 1 }}>
                  <h5 className="card-title">{event.name}</h5>
                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(event.date).toLocaleDateString()}
                  </p>
                  <p>
                    <strong>Venue:</strong> {event.venue}
                  </p>
                  <p>
                    <strong>Status:</strong>{" "}
                    <span className="badge bg-secondary">{event.status}</span>
                  </p>
                  <p>{event.purpose_event}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PastEvents;
