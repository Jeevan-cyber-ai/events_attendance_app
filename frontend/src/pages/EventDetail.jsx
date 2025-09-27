import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../utils/api";
import * as XLSX from "xlsx";

const EventDetail = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [csvFile, setCsvFile] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchEvent() {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get(`/events/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setEvent(res.data);
      } catch (err) {
        console.error("❌ Error fetching event:", err);
      }
    }
    fetchEvent();
  }, [id]);

  const handleCsvChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.name.endsWith(".xlsx")) {
      const reader = new FileReader();
      reader.onload = (evt) => {
        const data = new Uint8Array(evt.target.result);
        const workbook = XLSX.read(data, { type: "array" });
        const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
        const csv = XLSX.utils.sheet_to_csv(firstSheet);
        const blob = new Blob([csv], { type: "text/csv" });
        setCsvFile(new File([blob], "converted.csv", { type: "text/csv" }));
      };
      reader.readAsArrayBuffer(file);
    } else {
      setCsvFile(file);
    }
  };

  const handleUploadCSV = async () => {
    if (!csvFile) return alert("Please select a CSV file first.");
    const formData = new FormData();
    formData.append("file", csvFile);

    try {
      const token = localStorage.getItem("token");
      const res = await api.post(`/events/${id}/upload-csv`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });
      alert(`✅ Uploaded ${res.data.length} students successfully!`);
    } catch (err) {
      console.error("❌ Upload failed:", err.response?.data || err.message);
      alert("❌ Error uploading CSV");
    }
  };

  const handleGenerateQR = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.post(`/events/${id}/generate-qr`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert("❌ Error generating QR codes");
    }
  };

  const handleSendQR = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.post(`/events/${id}/send-qr`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert(res.data.message);
    } catch (err) {
      console.error(err);
      alert("❌ Error sending QR codes");
    }
  };

  const handleMarkComplete = async () => {
    if (!window.confirm("Are you sure you want to mark this event as completed?")) return;

    try {
      const token = localStorage.getItem("token");
      const res = await api.patch(`/events/${id}/complete`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert(res.data.message);
      setEvent((prev) => ({ ...prev, status: "completed" }));
    } catch (err) {
      console.error("❌ Error marking event complete:", err.response?.data || err.message);
      alert("❌ Failed to mark event as completed");
    }
  };

  const handleDownloadAttendance = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await api.get(`/events/${id}/download-attendance`, {
        headers: { Authorization: `Bearer ${token}` },
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${event.name}_attendance.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      console.error("❌ Error downloading attendance:", err.response?.data || err.message);
      alert("❌ Failed to download attendance");
    }
  };

  const handleOpenScanner = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login");
    } else {
      navigate(`/events/${id}/scanner`, { state: { token } });
    }
  };

  if (!event) return <p>Loading...</p>;

  return (
    <div className="container mt-4">
      <div className="card shadow-lg p-3" style={{ borderRadius: "16px", backgroundColor: "#fef9f5" }}>
        {/* On-Spot Registration button (top-right) */}
        <div className="d-flex justify-content-end">
          <button className="btn btn-danger btn-sm text-white">On-Spot Registration</button>
        </div>

        <h2>{event.name}</h2>
<img
  src={`http://localhost:3000${event.img}`}
  alt={event.name}
  style={{
    width: "100%",
    maxHeight: "300px",   // ✅ limit height so image is smaller
    objectFit: "contain", // ✅ ensures full image fits
    borderRadius: "12px",
  }}
/>

        
        <p><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</p>
        <p><strong>Time:</strong> {event.time}</p>
        <p><strong>Venue:</strong> {event.venue}</p>
        <p><strong>Purpose:</strong> {event.purpose_event}</p>
        <p><strong>Students Attended:</strong> {event.count_students_attended}</p>

        <hr />

        {/* File Upload */}
        <input type="file" accept=".csv, .xls, .xlsx" onChange={handleCsvChange} className="form-control mb-3" />

        {/* Buttons in 2-column layout */}
        <div className="row g-2">
          <div className="col-md-6"><button className="btn btn-primary w-100" onClick={handleUploadCSV}>Upload CSV</button></div>
          <div className="col-md-6"><button className="btn btn-success w-100" onClick={handleGenerateQR}>Generate QR</button></div>
          <div className="col-md-6"><button className="btn btn-warning w-100" onClick={handleSendQR}>Send QR</button></div>
          <div className="col-md-6"><button className="btn btn-info w-100" onClick={handleOpenScanner}>Open Scanner</button></div>
          {event.status !== "completed" && (
            <div className="col-md-6"><button className="btn btn-danger w-100" onClick={handleMarkComplete}>Mark Completed</button></div>
          )}
          <div className="col-md-6"><button className="btn btn-secondary w-100" onClick={handleDownloadAttendance}>Download Attendance</button></div>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
