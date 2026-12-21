import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import "./App.css";

import Homepage from "./Pages/Homepage";
import Aboutpage from "./Pages/Aboutpage";
import Modulepage from "./Pages/Modulepage";
import FAQpage from "./Pages/FAQpage";
import Contact from "./Pages/Contact";
import Loginpage from "./Pages/Loginpage";
import Signuppage from "./Pages/Signuppage";
import Forgotpage from "./Pages/Forgotpage";
import Privacypage from "./Pages/Privacypage";
import Termspage from "./Pages/Termspage";
import Thankyoupage from "./Pages/Thankyoupage";
import StudentDashboard from "./Pages/StudentDashboard";
import FacultyDashboard from "./Pages/FacultyDashboard";
import AdminDashboard from "./Pages/AdminDashboard";
import Submissionspage from "./Pages/Submissionspage";

// The responsive rules must load after every page stylesheet.
import "./styles/responsive.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/about" element={<Aboutpage />} />
        <Route path="/modules" element={<Modulepage />} />
        <Route path="/faq" element={<FAQpage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Loginpage />} />
        <Route path="/signup" element={<Signuppage />} />
        <Route path="/forgot-password" element={<Forgotpage />} />
        <Route path="/privacy" element={<Privacypage />} />
        <Route path="/terms" element={<Termspage />} />
        <Route path="/thank-you" element={<Thankyoupage />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/faculty-dashboard" element={<FacultyDashboard />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/submissions" element={<Submissionspage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
