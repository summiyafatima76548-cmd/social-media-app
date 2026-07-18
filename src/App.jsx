import { Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import RequireAuth from "./components/RequireAuth";

import FeedPage from "./pages/FeedPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import PostDetailPage from "./pages/PostDetailPage";
import ProfilePage from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";

import DashboardLayout from "./pages/dashboard/DashboardLayout";
import CreatePost from "./pages/dashboard/CreatePost";
import PostsDashboard from "./pages/dashboard/PostsDashboard";
import EditPost from "./pages/dashboard/EditPost";
import ProfileSettings from "./pages/dashboard/ProfileSettings";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* Public Routes */}

        <Route
          path="/"
          element={<FeedPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/signup"
          element={<SignupPage />}
        />

        <Route
          path="/posts/:postId"
          element={<PostDetailPage />}
        />

        <Route
          path="/profile/:userId"
          element={<ProfilePage />}
        />

        {/* Protected Routes */}

        <Route element={<RequireAuth />}>

          <Route
            path="/dashboard"
            element={<DashboardLayout />}
          />

          <Route
            path="/dashboard/create"
            element={<CreatePost />}
          />

          <Route
            path="/dashboard/posts"
            element={<PostsDashboard />}
          />

          <Route
            path="/dashboard/edit/:postId"
            element={<EditPost />}
          />

          <Route
            path="/dashboard/settings"
            element={<ProfileSettings />}
          />

        </Route>

        {/* 404 Route */}

        <Route
          path="*"
          element={<NotFoundPage />}
        />

      </Routes>
    </>
  );
}

export default App;