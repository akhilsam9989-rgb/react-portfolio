import { useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutMe from "./pages/AboutMe";
import Projects from "./pages/Projects";
import Education from "./pages/Education";
import Services from "./pages/Services";
import ContactMe from "./pages/ContactMe";
import AuthForm from "./pages/AuthForm";
import Messages from "./pages/Messages";

/** Scrolls to the top whenever the route changes. */
function ScrollToTop() {
  const { pathname } = useLocation();
  // Block body (no return value) so React never treats scrollTo's result as a cleanup function
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/education" element={<Education />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<ContactMe />} />
          <Route path="/signin" element={<AuthForm key="in" />} />
          <Route path="/signup" element={<AuthForm key="up" isSignUp />} />
          <Route path="/messages" element={<Messages />} />
          {/* Any unknown URL goes back to Home instead of a blank page */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
