import React, { useState } from "react";
import { useParams } from "react-router-dom";
import QrScanner from "react-qr-barcode-scanner";
import api from "../utils/api";

const EventScanner = () => {
  const { id } = useParams();
  const [scanResult, setScanResult] = useState("");
  const [studentsPresent, setStudentsPresent] = useState([]);
  const [message, setMessage] = useState("");
  const [scanning, setScanning] = useState(false);

  const handleScan = async (qrData) => {
    if (!qrData) {
      setMessage("❌ No QR detected");
      setScanning(false);
      return;
    }

    setScanResult(qrData);
    setMessage("⏳ Processing...");

    try {
      const token = localStorage.getItem("token");
      const res = await api.post(
        `/events/${id}/mark-attendance`,
        { qr: qrData },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (res.data.success) {
        const student = res.data.student;

        if (!student) {
          setMessage("❌ No student info returned from server");
          return;
        }

        const normalized = {
          register_no: student.register_no ?? "",
          name: student.name ?? "",
          dept: student.dept ?? "",
          year: student.year ?? "-",
        };

        if (studentsPresent.some((s) => s.register_no === normalized.register_no)) {
          setMessage("❌ Attendance already marked for this student");
        } else {
          setStudentsPresent((prev) => [...prev, normalized]);
          setMessage(`✅ ${normalized.name} marked present`);
        }
      } else {
        setMessage(`❌ ${res.data.message}`);
      }
    } catch (err) {
      if (err.response?.data) {
        setMessage(`❌ ${err.response.data.message}`);
      } else {
        setMessage("❌ Failed to mark attendance");
      }
      console.error("Attendance error:", err);
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="container mt-4">
      <div className="row">
        {/* Left Side: Scanner (Fixed height) */}
        <div className="col-md-6 text-center">
          <h2>📷 QR Scanner</h2>
          <p>Click "Start Scanner" for each student to scan QR code</p>

          <button
            className="btn btn-primary mb-3"
            onClick={() => setScanning(true)}
            disabled={scanning}
          >
            {scanning ? "Scanning..." : "Start Scanner"}
          </button>

          {scanning && (
            <div
              style={{
                width: "450px",
                height: "450px",
                margin: "auto",
                border: "3px solid #007bff",
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <QrScanner
                delay={300}
                onUpdate={(err, result) => {
                  if (err) return;
                  if (result) handleScan(result.text);
                }}
                style={{ width: "100%", height: "100%" }}
              />
            </div>
          )}

          {message && <p className="mt-3">{message}</p>}
        </div>

        {/* Right Side: Scrollable Table */}
        <div className="col-md-6">
          <h4 className="mb-3">✅ Students Present List</h4>
          <div
            style={{
              maxHeight: "500px", // table height limit
              overflowY: "auto",  // scroll only vertically
              border: "1px solid #ddd",
              borderRadius: "5px",
            }}
          >
            <table className="table table-bordered table-striped mb-0">
              <thead style={{ position: "sticky", top: 0, backgroundColor: "#f8f9fa" }}>
                <tr>
                  <th>Sno</th>
                  <th>Register No</th>
                  <th>Student Name</th>
                  <th>Department</th>
                  <th>Year</th>
                </tr>
              </thead>
              <tbody>
                {studentsPresent.map((student, i) => (
                  <tr key={i}>
                    <td>{i + 1}</td>
                    <td>{student.register_no}</td>
                    <td>{student.name}</td>
                    <td>{student.dept}</td>
                    <td>{student.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {studentsPresent.length === 0 && (
            <p className="text-muted mt-2">No students marked present yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default EventScanner;
