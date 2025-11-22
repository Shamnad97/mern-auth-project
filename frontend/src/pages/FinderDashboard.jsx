import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../contexts/AuthContext";
import API from "../api/api";

const FinderDashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [message, setMessage] = useState("");

  useEffect(() => {
    API.get("/dashboard/finder")
      .then((res) => setMessage(res.data.message))
      .catch(() => setMessage("Unauthorized"));
  }, []);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Job Finder Dashboard</h2>
      <p>{message}</p>
      <button onClick={logout}>Logout</button>
    </div>
  );
};

export default FinderDashboard;
