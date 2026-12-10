import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";

// Pages are downloaded only when first visited, for a faster first load
const AboutMe = lazy(() => import("./pages/AboutMe"));
const Projects = lazy(() => import("./pages/Projects"));
const Education = lazy(() => import("./pages/Education"));
const Services = lazy(() => import("./pages/Services"));
const ContactMe = lazy(() => import("./pages/ContactMe"));
const AuthForm = lazy(() => import("./pages/AuthForm"));
const Messages = lazy(() => import("./pages/Messages"));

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
        <Suspense fallback={<p className="container section">Loading…</p>}>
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
        </Suspense>
      </main>
      <Footer />
    </>
  );
}

export default App;
