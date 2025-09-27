import { BrowserRouter as Router, Routes, Route, Link,Navigate } from "react-router-dom";
import Register from "./pages/Register.jsx"; // adjust path if needed
import Login from "./pages/Login.jsx";
import React from 'react';
import Dashboard from './pages/Dashboard.jsx';
import Events from './pages/Events.jsx';
import EventDetail from './pages/EventDetail.jsx';
import EventScanner from "./pages/EventScanner";
import './style.css';
import EventAnalytics from "./pages/EventAnalytics";
import PastEvents from "./pages/PastEvents.jsx";
import RegisterClub from "./pages/RegisterClub.jsx";

const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};


function App() {
  return (
    <Router>
        
      <div>
        {/* Bootstrap Navbar */}
        <nav className="navbar navbar-expand-lg navbar-dark my-navbar shadow-sm">
          <div className="container">
            <Link className="navbar-brand fw-bold" to="/">
             EVENT ATTENDANCE MANAGER
            </Link>

            {/* Toggler for mobile */}
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              aria-controls="navbarNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            {/* Collapsible links */}
            <div className="collapse navbar-collapse" id="navbarNav">
              <ul className="navbar-nav ms-auto">
                <li className="nav-item">
                  <Link className="nav-link" to="/auth/register">
                    Register
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/login">
                    Login
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </nav>

        {/* Pages */}
        <div className="container mt-4">
          <Routes>
            <Route path="/auth/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
             <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
         <Route path='/:clubId/events' element={<ProtectedRoute>
              <Events/>
            </ProtectedRoute>}/>
          <Route
              path="/events/:id"
              element={
                <ProtectedRoute>
                  <EventDetail />
                </ProtectedRoute>
              }
            />

             <Route path="/events/:id/scanner" element={<EventScanner />} />
            <Route path="/:clubId/past-events" element={<ProtectedRoute><PastEvents/></ProtectedRoute>} />
<Route path="/past-events/:id/analytics" element={<EventAnalytics />} />
<Route
  path="/dashboard/register-clubs"
  element={
    <ProtectedRoute>
      <RegisterClub />
    </ProtectedRoute>
  }
/>


             <Route path="*" element={<Navigate to="/login" />} />
    
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
