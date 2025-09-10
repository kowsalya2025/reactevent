import React, { createContext, useContext, useState } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(null); // { id, name, registeredEventIds: [] }

  const login = (payload) => setUser(payload);
  const logout = () => setUser(null);
  const registerForEvent = (eventId) => {
    setUser(u => {
      if (!u) return u;
      const set = new Set(u.registeredEventIds || []);
      set.add(eventId);
      return { ...u, registeredEventIds: Array.from(set) };
    });
  };

  return (
    <UserContext.Provider value={{ user, login, logout, registerForEvent }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUserContext = () => useContext(UserContext);
