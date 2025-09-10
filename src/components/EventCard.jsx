import React from "react";

const EventCard = ({ event, isRegistered, onRegister }) => {
  const { id, name, date, location } = event;

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      borderRadius: "8px",
      margin: "10px",
      width: "250px"
    }}>
      <h3>{name}</h3>
      <p><strong>Date:</strong> {date}</p>
      <p><strong>Location:</strong> {location}</p>

      {!isRegistered ? (
        <button onClick={() => onRegister(id)}>Register</button>
      ) : (
        <p style={{ color: "green" }}>✅ Registered</p>
      )}
    </div>
  );
};

export default EventCard;
