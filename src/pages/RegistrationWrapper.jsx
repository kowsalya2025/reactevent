import React from "react";
import RegistrationFormClass from "../components/RegistrationFormClass";
import { useUserContext } from "../contexts/UserContext";
import { useParams, useNavigate } from "react-router-dom";
import { registerParticipant } from "../api/mockApi";

export default function RegistrationWrapper() {
  const { user, registerForEvent } = useUserContext();
  const { eventId } = useParams();
  const navigate = useNavigate();

  async function onSubmitForm(formData) {
    try {
      // if not logged in, require login
      if (!user) {
        alert("Please login first.");
        navigate("/login");
        return;
      }

      const participant = await registerParticipant(eventId, { name: formData.name, contact: formData.contact });
      registerForEvent(eventId); // update user context state
      alert("Registered successfully: " + participant.id);
      navigate(`/events/${eventId}`);
    } catch (err) {
      alert("Registration failed: " + err.message);
    }
  }

  return <RegistrationFormClass onSubmit={onSubmitForm} />;
}
