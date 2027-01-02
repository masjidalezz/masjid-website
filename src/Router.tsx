import React, { useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import EventCalendar from "@/pages/EventCalendar";
import Programs from "@/pages/Programs";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import DragonsDen from "@/pages/DragonsDen";
import { TempComponent, TempPage } from "@/lib/temp-page";

const DONATE_REDIRECT_URL = "https://app.irm.io/masjidalezz.com/help_masjidalezz_stay_open";
const FUNDRAISER_REDIRECT_URL = "https://app.irm.io/masjidalezz.com/buildersdinnerfundraising";

const AppRoutes: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Handle redirects from 404.html
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const redirect = params.get("redirect");
    if (redirect) {
      navigate(redirect, { replace: true });
    }
  }, [navigate]);

  // Handle hash-based routing for /#donate
  useEffect(() => {
    if (window.location.hash === "#donate") {
      window.location.href = DONATE_REDIRECT_URL;
    }
  }, [location.hash]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/calendar" element={<EventCalendar />} />
      <Route path="/programs" element={<Programs />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/donate" element={<DonateRedirect />} />
      <Route path="/fundraiser" element={<FundraiserRedirect />} />
      <Route path="/fundraise" element={<FundraiserRedirect />} />
      {TempComponent(<Route path={TempPage.pitch.path} element={<DragonsDen />} />, TempPage.pitch.expiry)}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

const DonateRedirect: React.FC = () => {
  useEffect(() => {
    window.location.href = DONATE_REDIRECT_URL;
  }, []);
  return null;
};

const FundraiserRedirect: React.FC = () => {
  useEffect(() => {
    window.location.href = FUNDRAISER_REDIRECT_URL;
  }, []);
  return null;
};

export default AppRoutes;
