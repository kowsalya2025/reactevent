import React from "react";
import { useUserContext } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useUserContext();
  const navigate = useNavigate();

  function handleDemo() {
    login({ id: "u1", name: "Demo User", registeredEventIds: [] });
    navigate("/events");
  }

  return (
    <div>
      <h2>Login</h2>
      <p>For demo, click below to login</p>
      <button onClick={handleDemo}>Login as Demo</button>
    </div>
  );
}
