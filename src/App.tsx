import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { Toaster } from "./components/ui/toaster";
import { LanguageProvider } from "./contexts/LanguageContext";
import LandingPage from "./pages/LandingPage";
import BookingPage from "./pages/BookingPage";
import StaffLogin from "./pages/StaffLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ReceptionistDashboard from "./pages/receptionist/ReceptionistDashboard";
import DoctorDashboard from "./pages/doctor/DoctorDashboard";

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/book" element={<BookingPage />} />
          <Route path="/staff/login" element={<StaffLogin />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/receptionist" element={<ReceptionistDashboard />} />
          <Route path="/doctor" element={<DoctorDashboard />} />
        </Routes>
        <Toaster />
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;