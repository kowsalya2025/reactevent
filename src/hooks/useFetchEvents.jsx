import { useEffect, useState } from "react";
import { fetchEvents } from "../api/mockApi";

export default function useFetchEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetchEvents()
      .then(data => { if (mounted) setEvents(data); })
      .catch(err => { if (mounted) setError(err); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => (mounted = false);
  }, []);

  return { events, loading, error, setEvents };
}
