import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";

import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import ProviderDashboard from "./pages/ProviderDashboard.jsx";
import FinderDashboard from "./pages/FinderDashboard.jsx";
import Unauthorized from "./pages/Unauthorized.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <nav style={{ padding: 20 }}>
          <Link to="/register" style={{ marginRight: 10 }}>Register</Link>
          <Link to="/login">Login</Link>
        </nav>

        <Routes>
          <Route path="/" element={<div>Home</div>} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />

          <Route
            path="/dashboard/provider"
            element={
              <ProtectedRoute role="Job Provider">
                <ProviderDashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/finder"
            element={
              <ProtectedRoute role="Job Finder">
                <FinderDashboard />
              </ProtectedRoute>
            }
          />

          <Route path="/unauthorized" element={<Unauthorized />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
