import { Routes, Route, Navigate } from "react-router-dom"
import ProtectedRoute from "@/routes/protected-route"

// Public pages
import LoginPage from "@/features/auth/pages/login"
import SignUpPage from "@/features/auth/pages/sign-up"

// Main protected page (page-details)
import PageDetails from "@/features/pages/pages/page-details"
import { HomeIndex, ProjectIndex, WorkspaceIndex } from "./index-pages"

export const AppRoutes = () => {
  return (
    <Routes>
      {/* PUBLIC */}
      <Route path="/login" element={<LoginPage />} />
      <Route path="/sign-up" element={<SignUpPage />} />

      {/* PROTECTED */}
      <Route element={<ProtectedRoute />}>
        {/* First workspace, its first project, its first page */}
        <Route path="/" element={<HomeIndex />} />
        <Route path="/workspace/:workspaceId" element={<WorkspaceIndex />} />
        <Route path="/workspace/:workspaceId/group/:groupId" element={<ProjectIndex />} />

        {/* FINAL PAGE ROUTE */}
        <Route
          path="/workspace/:workspaceId/group/:groupId/page/:pageId"
          element={<PageDetails />}
        />
      </Route>

      {/* NOT FOUND */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
