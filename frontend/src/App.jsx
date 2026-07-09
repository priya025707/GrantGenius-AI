import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Dashboard from "./pages/Dashboard";
import Proposal from "./pages/Proposal";
import ProposalHistory from "./pages/ProposalHistory";

import GrantExplorer from "./pages/GrantExplorer";
import SavedGrants from "./pages/SavedGrants";
import Analytics from "./pages/Analytics";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";

import ProtectedRoute from "./components/auth/ProtectedRoute";

import Copilot from "./pages/Copilot";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Landing */}
        <Route path="/" element={<Landing />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/grant-explorer"
          element={
            <ProtectedRoute>
              <GrantExplorer />
            </ProtectedRoute>
          }
        />

        <Route
          path="/proposal"
          element={
            <ProtectedRoute>
              <Proposal />
            </ProtectedRoute>
          }
        />

        <Route
          path="/proposal-history"
          element={
            <ProtectedRoute>
              <ProposalHistory />
            </ProtectedRoute>
          }
        />

        <Route
          path="/saved-grants"
          element={
            <ProtectedRoute>
              <SavedGrants />
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <Analytics />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />
        <Route
  path="/copilot"
  element={
    <ProtectedRoute>
      <Copilot />
    </ProtectedRoute>
  }
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;