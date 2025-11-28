import { Routes, Route, Navigate } from "react-router-dom"
import ProtectedRoute from "@/routes/protected-route"

// Public pages
import LoginPage from "@/features/auth/pages/login"
import SignUpPage from "@/features/auth/pages/sign-up"

// Main protected page (page-details)
import PageDetails from "@/features/pages/pages/page-details"

export const AppRoutes = () => {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />

      {/* PROTECTED */}
      <Route element={<ProtectedRoute />}>
        {/* When selecting workspace, redirect to its first group */}
        <Route
          path="/workspace/:workspaceId"
          element={<Navigate to="group/1/page/1" replace />}
        />

        {/* When selecting a group, redirect to its first page */}
        <Route
          path="/workspace/:workspaceId/group/:groupId"
          element={<Navigate to="page/1" replace />}
        />

        {/* FINAL PAGE ROUTE */}
        <Route
          path="/workspace/:workspaceId/group/:groupId/page/:pageId"
          element={<PageDetails />}
        />
      </Route>

      {/* ROOT */}
      <Route path="/" element={<Navigate to="/workspace/1" replace />} />

      {/* NOT FOUND */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
