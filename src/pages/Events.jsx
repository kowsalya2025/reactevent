import React from "react";
import useFetchEvents from "../hooks/useFetchEvents";
import EventCard from "../components/EventCard";
import { useUserContext } from "../contexts/UserContext";

export default function Events() {
  const { events, loading, error } = useFetchEvents();
  const { user } = useUserContext();

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>Error loading events.</p>;

  return (
    <div>
      <h2>Upcoming Events</h2>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
        {events.map(ev => (
          <EventCard key={ev.id} event={ev} isRegistered={user && (user.registeredEventIds || []).includes(ev.id)} />
        ))}
      </div>
    </div>
  );
}
