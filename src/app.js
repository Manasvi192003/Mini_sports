import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Matches from "./pages/Matches";
import Favorites from "./pages/Favorites";
import CricketMatches from "./pages/CricketMatches";

import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";
import SportMatches from "./pages/SportMatches";



export default function App() {
  return (
    <Router>
      <Routes>

        {/* 🔓 PUBLIC ROUTES */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 🔐 PROTECTED ROUTES */}
        <Route
          path="/matches"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Matches />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/favorites"
          element={
            <ProtectedRoute>
              <AppLayout>
                <Favorites />
              </AppLayout>
            </ProtectedRoute>
          }
        />

        {/* 🏏 CRICKET PAGE (THIS WAS MISSING / WRONG) */}
        <Route
          path="/sports/cricket"
          element={
            <ProtectedRoute>
              <AppLayout>
                <CricketMatches />
              </AppLayout>
            </ProtectedRoute>
          }
        />
        <Route
  path="/sports/:sport"
  element={
    <ProtectedRoute>
      <AppLayout>
        <SportMatches />
      </AppLayout>
    </ProtectedRoute>
  }
/>

        {/* 🔁 DEFAULT */}
        <Route path="*" element={<Navigate to="/matches" />} />

      </Routes>
    </Router>
  );
}



