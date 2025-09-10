import React from "react";
import { useUserContext } from "../contexts/UserContext";

// We'll wrap this class with a small function to access context.
class ProfileClass extends React.Component {
  render() {
    const { user } = this.props;
    return (
      <div>
        <h2>Profile</h2>
        {!user ? <p>No user info</p> : (
          <div>
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Registered Events:</strong></p>
            <ul>
              {(user.registeredEventIds || []).map(eid => <li key={eid}>{eid}</li>)}
            </ul>
          </div>
        )}
      </div>
    );
  }
}

// wrapper to use context hook for class component
export default function Profile() {
  const ctx = useUserContext();
  return <ProfileClass user={ctx.user} />;
}
