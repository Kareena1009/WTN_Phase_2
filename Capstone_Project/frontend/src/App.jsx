import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './layouts/DashboardLayout';

// Public pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BrowseEventsPage from './pages/BrowseEventsPage';
import EventDetailPage from './pages/EventDetailPage';
import PaymentPage from './pages/PaymentPage';

// Student pages
import MyBookingsPage from './pages/student/MyBookingsPage';
import MyTicketsPage from './pages/student/MyTicketsPage';
import NotificationsPage from './pages/student/NotificationsPage';
import ProfilePage from './pages/student/ProfilePage';

// Organizer pages
import OrganizerDashboardPage from './pages/organizer/OrganizerDashboardPage';
import EventFormPage from './pages/organizer/EventFormPage';
import ManageEventsPage from './pages/organizer/ManageEventsPage';
import ManageCategoriesPage from './pages/organizer/ManageCategoriesPage';
import ManageBookingsPage from './pages/organizer/ManageBookingsPage';
import QrCheckInPage from './pages/organizer/QrCheckInPage';
import ReportsPage from './pages/organizer/ReportsPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              borderRadius: '12px',
              background: '#0F172A',
              color: '#F8FAFC',
              fontSize: '13px',
              fontWeight: 600,
            },
          }}
        />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/events" element={<BrowseEventsPage />} />
          <Route path="/events/:id" element={<EventDetailPage />} />

          {/* Authenticated Payment Route */}
          <Route
            path="/payment/:bookingId"
            element={
              <ProtectedRoute>
                <PaymentPage />
              </ProtectedRoute>
            }
          />

          {/* Student Dashboard Routes */}
          <Route
            path="/student"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="events" replace />} />
            <Route path="events" element={<BrowseEventsPage embedded />} />
            <Route path="bookings" element={<MyBookingsPage />} />
            <Route path="tickets" element={<MyTicketsPage />} />
            <Route path="notifications" element={<NotificationsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Organizer Dashboard Routes */}
          <Route
            path="/organizer"
            element={
              <ProtectedRoute allowedRole="ORGANIZER">
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<OrganizerDashboardPage />} />
            <Route path="events" element={<ManageEventsPage />} />
            <Route path="events/new" element={<EventFormPage />} />
            <Route path="events/:id/edit" element={<EventFormPage />} />
            <Route path="categories" element={<ManageCategoriesPage />} />
            <Route path="bookings" element={<ManageBookingsPage />} />
            <Route path="checkin" element={<QrCheckInPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
