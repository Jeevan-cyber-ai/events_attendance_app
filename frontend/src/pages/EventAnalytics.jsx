import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from "recharts";

const EventAnalytics = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [showGraph, setShowGraph] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get(`/events/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEvent(res.data);
      } catch (err) {
        console.error("❌ Error fetching event analytics:", err);
      }
    };
    fetchEvent();
  }, [id]);

  if (!event) return <p>Loading analytics...</p>;

  // Prepare chart data
  const chartData = [
    { name: "Registered", count: event.registered_count || 0 },
    { name: "Attended", count: event.count_students_attended || 0 },
  ];

  return (
    <div className="container mt-4">
      <h2>📊 Analytics for {event.name}</h2>
      <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
      <p><strong>Venue:</strong> {event.venue}</p>
      <p><strong>Total Registered:</strong> {event.registered_count || 0}</p>
      <p><strong>Total Attended:</strong> {event.count_students_attended || 0}</p>

      <button 
        className="btn btn-primary mt-3"
        onClick={() => setShowGraph(!showGraph)}
      >
        {showGraph ? "Hide Graph" : "View Graphical Analytics"}
      </button>

      {showGraph && (
        <div className="mt-4" style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="count" fill="#007bff" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
};

export default EventAnalytics;
