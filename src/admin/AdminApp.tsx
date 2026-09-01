import { Route, Routes } from "react-router-dom";
import { AdminAuthProvider } from "./AdminAuthContext";
import { AdminLayout } from "./AdminLayout";
import { ApplicationsAdmin } from "./pages/ApplicationsAdmin";
import { Dashboard } from "./pages/Dashboard";
import { JobsAdmin } from "./pages/JobsAdmin";
import { AdminLogin } from "./pages/Login";
import { MessagesAdmin } from "./pages/MessagesAdmin";
import { NewsAdmin } from "./pages/NewsAdmin";
import { ProtectedRoute } from "./ProtectedRoute";

export function AdminApp() {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route path="login" element={<AdminLogin />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="actualites" element={<NewsAdmin />} />
            <Route path="postes" element={<JobsAdmin />} />
            <Route path="candidatures" element={<ApplicationsAdmin />} />
            <Route path="messages" element={<MessagesAdmin />} />
          </Route>
        </Route>
      </Routes>
    </AdminAuthProvider>
  );
}
