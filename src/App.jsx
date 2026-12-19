import React from "react";
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import { Toaster } from "./components/ui/toaster";
import ScrollToTop from "./components/ScrollToTop";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import ServicesPage from "./pages/ServicesPage";
import PortfolioPage from "./pages/PortfolioPage";
import ProjectDetailsPage from "./pages/ProjectDetailsPage";
import ContactPage from "./pages/ContactPage";
import TermsConditionsPage from "./pages/TermsConditionsPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import AllVideoPrivacyPage from "./pages/privacy/allvideoprivacy";
import AboutUsPage from "./pages/AboutUsPage";
import FAQsPage from "./pages/FAQsPage";
import LicensingPage from "./pages/LicensingPage";
import CareersPage from "./pages/CareersPage";
import WebDevelopmentPage from "./pages/WebDevelopmentPage";
import MobileDevelopmentPage from "./pages/MobileDevelopmentPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {

  return (
    
      <Router>
        <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/web-development" element={<WebDevelopmentPage />} />
              <Route path="/mobile-development" element={<MobileDevelopmentPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/portfolio/:projectId" element={<ProjectDetailsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/faqs" element={<FAQsPage />} />
              <Route path="/licensing" element={<LicensingPage />} />
              <Route path="/careers" element={<CareersPage />} />
              <Route path="/terms" element={<TermsConditionsPage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/terms-and-conditions" element={<TermsConditionsPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/allvideo-privacy" element={<AllVideoPrivacyPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
          <Toaster />
        </div>
      </Router>
    
  );
}

export default App;