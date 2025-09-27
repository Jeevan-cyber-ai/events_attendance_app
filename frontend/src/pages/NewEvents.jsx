import React, { useState } from "react";
import api from "../utils/api";

const NewEvent = ({ clubId }) => {
  const [form, setForm] = useState({
    name: "",
    date: "",
    alumni_count: 0,
    count_students_attended: 0,
    registered_count: 0,
    time: "",
    venue: "",
    purpose_event: "",
    alumni_names: "",
    status: ""
  });

  const [file, setFile] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => {
        formData.append(key, form[key]);
      });
      if (file) {
        formData.append("img", file); // 👈 attach file
      }

      await api.post(`events/${clubId}/new-events`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Event created successfully!");
      setForm({
      name: "",
      date: "",
      alumni_count: 0,
      count_students_attended: 0,
      registered_count: 0,
      time: "",
      venue: "",
      purpose_event: "",
      alumni_names: "",
      status: ""
    });
    setFile(null);
    document.querySelector("form").reset();

    } catch (err) {
      console.error(err);
      alert("Failed to create event");
    }
  };

  return (
    <div className="container">
      <div className="card shadow p-5 col-12 col-lg-10 mx-auto" style={{ borderRadius: "15px" }}>
        <h3 className="mb-4 text-center">Add New Event</h3>
        <form onSubmit={handleSubmit} className="row g-4">
          {/* Event Name + Date */}
          <div className="col-md-6">
            <label className="form-label">Event Name</label>
            <input
              type="text"
              name="name"
              
              onChange={handleChange}
              className="form-control"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Date</label>
            <input
              type="date"
              name="date"
              onChange={handleChange}
              className="form-control"
            />
          </div>

          {/* Alumni Count + Registered Count */}
          <div className="col-md-4">
            <label className="form-label">Alumni Count</label>
            <input
              type="number"
              name="alumni_count"
              
              onChange={handleChange}
              className="form-control"
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Registered Count</label>
            <input
              type="number"
              name="registered_count"
             
              onChange={handleChange}
              className="form-control"
            />
          </div>
          <div className="col-md-4">
            <label className="form-label">Students Attended</label>
            <input
              type="number"
              name="count_students_attended"
             
              onChange={handleChange}
              className="form-control"
            />
          </div>

          {/* Time + Venue */}
          <div className="col-md-6">
            <label className="form-label">Time</label>
            <input
              type="time"
              name="time"
              onChange={handleChange}
              className="form-control"
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Venue</label>
            <input
              type="text"
              name="venue"
            
              onChange={handleChange}
              className="form-control"
            />
          </div>

          {/* Purpose of Event */}
          <div className="col-md-6">
            <label className="form-label">Purpose of Event</label>
            <textarea
              name="purpose_event"
             
              onChange={handleChange}
              className="form-control"
            ></textarea>
          </div>

          {/* Image File Upload */}
          <div className="col-md-6">
            <label className="form-label">Event Image</label>
            <input
              type="file"
              name="img"
              onChange={handleFileChange}
              className="form-control"
            />
          </div>

          {/* Alumni Names */}
          <div className="col-12">
            <label className="form-label">Alumni Names (comma separated)</label>
            <input
              type="text"
              name="alumni_names"
              placeholder="e.g. John Doe, Jane Smith"
              onChange={handleChange}
              className="form-control"
            />
          </div>

          {/* Event Status */}
          <div className="col-12">
            <label className="form-label">Event Status</label>
            <select
              name="status"
              onChange={handleChange}
              className="form-control"
            >
              <option value="">Select Status</option>
              <option value="upcoming">Upcoming</option>
              <option value="ongoing">Ongoing</option>
              <option value="completed">Completed</option>
            </select>
          </div>

          {/* Submit button */}
          <div className="col-12">
            <button type="submit" className="btn btn-success w-100 py-2">
              Save Event
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewEvent;
