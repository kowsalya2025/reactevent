import React from "react";
import { Link } from "react-router-dom";

export default function EventCard({ event, isRegistered = false }) {
  const { id, name, date, location, description } = event;
  return (
    <article style={{ border: "1px solid #ddd", padding: 12, borderRadius: 8, width: 320 }}>
      <h3>{name}</h3>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Location:</strong> {location}</p>
      <p>{description}</p>
      <div style={{ marginTop: 8 }}>
        <Link to={`/events/${id}`}>View</Link>{" "}
        {!isRegistered ? <Link to={`/events/${id}/register`} style={{ marginLeft: 12 }}>Register</Link> : <span style={{ color: "green", marginLeft: 12 }}>Registered</span>}
      </div>
    </article>
  );
}
