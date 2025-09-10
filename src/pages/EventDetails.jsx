import React, { useEffect, useState } from "react";
import { useParams, Outlet, Link } from "react-router-dom";
import { fetchEventById } from "../api/mockApi";

export default function EventDetails() {
  const { eventId } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    fetchEventById(eventId)
      .then(e => { if (mounted) setEvent(e); })
      .catch(() => setEvent(null))
      .finally(() => mounted && setLoading(false));
    return () => (mounted = false);
  }, [eventId]);

  if (loading) return <p>Loading event...</p>;
  if (!event) return <p>Event not found.</p>;

  return (
    <div>
      <h2>{event.name}</h2>
      <p><strong>Date:</strong> {event.date} • <strong>Location:</strong> {event.location}</p>
      <p>{event.description}</p>

      <h4>Schedule</h4>
      <ul>
        {event.schedule.map(s => <li key={s.id}>{s.time} - {s.title}</li>)}
      </ul>

      <div style={{ marginTop: 12 }}>
        <Link to="register">Register for this event</Link>
      </div>

      {/* nested route outlet renders RegistrationWrapper */}
      <Outlet />
    </div>
  );
}
