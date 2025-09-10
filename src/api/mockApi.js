// simple mock events for demo
const EVENTS = [
  {
    id: "e1",
    name: "React Conf 2025",
    date: "2025-11-15",
    location: "Bengaluru, India",
    description: "A conference about React and ecosystem.",
    schedule: [
      { id: "s1", time: "10:00", title: "Keynote" },
      { id: "s2", time: "11:30", title: "Hooks Deep Dive" },
    ],
    capacity: 200,
    participants: []
  },
  {
    id: "e2",
    name: "UX Workshop",
    date: "2025-10-05",
    location: "Chennai, India",
    description: "Hands-on workshop on user experience.",
    schedule: [
      { id: "s1", time: "09:00", title: "Design Thinking" },
      { id: "s2", time: "13:00", title: "Prototyping" },
    ],
    capacity: 50,
    participants: []
  }
];

export function fetchEvents() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(EVENTS.map(e => ({ ...e }))), 400);
  });
}

export function fetchEventById(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const ev = EVENTS.find(x => x.id === id);
      if (ev) resolve({ ...ev });
      else reject(new Error("Event not found"));
    }, 300);
  });
}

export function registerParticipant(eventId, participant) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const ev = EVENTS.find(x => x.id === eventId);
      if (!ev) return reject(new Error("Event not found"));
      if (ev.participants.length >= ev.capacity) return reject(new Error("Event full"));
      const p = { id: `p${Date.now()}`, ...participant };
      ev.participants.push(p);
      resolve(p);
    }, 300);
  });
}
