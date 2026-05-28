import { BrowserRouter, Route, Routes } from "react-router-dom";

// Auth
import Login from "./Page/auth/Login";

// Manager Pages
import Dashboard from "./Page/manager/Dashboard";
import Booking from "./Page/manager/Booking";
import StockIn from "./Page/manager/StockIn";
import StockOut from "./Page/manager/StockOut";
import Analytics from "./Page/manager/Analytics";
import Report from "./Page/manager/Report";
import Categories from "./Page/manager/Categories";
import Users from "./Page/manager/Users";
import ActivityLogs from "./Page/manager/ActivityLogs";

// Admin Pages
import AdminDashboard from "./Page/admin/Dashboard";
import AdminBooking from "./Page/admin/Booking";
import AdminStockIn from "./Page/admin/StockIn";
import AdminStockOut from "./Page/admin/StockOut";

// Layouts
import AdminLayout from "./ui/layouts/AdminLayout";
import ManagerLayout from "./ui/layouts/ManagerLayout";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import ProtectedRoute from "./ui/ProtectedRoute";
import BookDetail from "./features/Admin-booking/BookDetail";
import { ContextProvider } from "./Context/context";
import Profile from "./Page/Profile";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 100000,
    },
  },
});

function App() {
  return (
    <ContextProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Login />} />

            {/* ================= ADMIN ================= */}
            <Route
              path="/staff"
              element={
                <ProtectedRoute allowedRoles={["staff"]}>
                  <AdminLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="booking" element={<AdminBooking />} />
              <Route path="booking/:id" element={<BookDetail />} />
              <Route path="stock-in" element={<AdminStockIn />} />
              <Route path="stock-out" element={<AdminStockOut />} />
              <Route path="profile" element={<Profile />} />
            </Route>

            {/* ================= MANAGER ================= */}
            <Route
              path="/manager"
              element={
                <ProtectedRoute allowedRoles={["manager"]}>
                  <ManagerLayout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="booking" element={<Booking />} />
              <Route path="booking/:id" element={<BookDetail />} />

              <Route path="stock-in" element={<StockIn />} />
              <Route path="stock-out" element={<StockOut />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="reports" element={<Report />} />
              <Route path="categories" element={<Categories />} />
              <Route path="users" element={<Users />} />
              <Route path="profile" element={<Profile />} />
              <Route path="activity-logs" element={<ActivityLogs />} />
            </Route>
          </Routes>
        </BrowserRouter>
        <Toaster
          position="top-right"
          gutter={12}
          containerStyle={{ margin: "8px" }}
          toastOptions={{
            // Define default options
            className: "",
            duration: 5000,
            removeDelay: 1000,
            style: {
              background: "#fffe",
              color: "#333",
              fontSize: "16px",
              padding: "16px 24px",
              maxWidth: "500px",
            },

            success: {
              duration: 3000,
            },
          }}
        />
      </QueryClientProvider>
    </ContextProvider>
  );
}

export default App;
