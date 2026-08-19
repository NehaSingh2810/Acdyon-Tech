import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import PracticeModes from "./components/PracticeModes";
import ReadinessDashboard from "./components/ReadinessDashboard";
import InterviewQuestion from "./components/InterviewQuestion";
import HowItWorks from "./components/HowItWorks";
import CTA from "./components/CTA";

// Pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Practice from "./pages/Practice";
import Interview from "./pages/Interview";
import Behavioral from "./pages/Behavioral";
import MockInterview from "./pages/MockInterview";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";


// ===============================
// HOME PAGE
// ===============================
function Home() {
  return (
    <div className="min-h-screen bg-[#08090d] text-white">
      
      <Navbar />

      <main>
        <Hero />

        <PracticeModes />

        <ReadinessDashboard />

        <InterviewQuestion />

        <HowItWorks />

        <CTA />
      </main>

    </div>
  );
}


// ===============================
// APP
// ===============================
function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* SIGNUP */}
        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* PRACTICE MODES */}
        <Route
          path="/practice"
          element={<Practice />}
        />

        {/* TECHNICAL INTERVIEW */}
        <Route
          path="/interview"
          element={<Interview />}
        />

        <Route path="/behavioral" element={<Behavioral />} />
        <Route path="/mock" element={<MockInterview />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />

        {/* Keep a mistyped or stale URL from rendering an empty route. */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;