import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Profile from "./pages/Profile";
import RegistrationWrapper from "./pages/RegistrationWrapper";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";

export default function App() {
  return (
    <div>
      <nav className="nav">
        <Link to="/">Home</Link> | <Link to="/events">Events</Link> | <Link to="/profile">Profile</Link>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={<h2>Welcome to EventPlatform</h2>} />
          <Route path="/login" element={<Login />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:eventId" element={<EventDetails />}>
            <Route path="register" element={<RegistrationWrapper />} />
          </Route>

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<h3>404 - Not Found</h3>} />
        </Routes>
      </main>
    </div>
  );
}

