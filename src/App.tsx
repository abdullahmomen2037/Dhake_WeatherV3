import { useCallback, useEffect } from "react";
import { Route, Routes, useLocation, useNavigate } from "react-router-dom";
import { HeaderPart } from "./app/layout/HeaderPart";
import { FooterPart } from "./app/layout/FooterPart";
import { HomeScreen } from "./features/home/HomeScreen";
import { WeekAheadScreen } from "./features/week-ahead/WeekAheadScreen";
import { AboutScreen } from "./features/about/AboutScreen";
import { ContactScreen } from "./features/contact/ContactScreen";
import { useThemeSwitch } from "./app/theme";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const onNavigate = useCallback((path: string) => navigate(path), [navigate]);

  useThemeSwitch(location.pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <div className="app-shell">
      <HeaderPart onNavigate={onNavigate} current={location.pathname} />
      <main>
        <Routes>
          <Route path="/" element={<HomeScreen onNavigate={onNavigate} />} />
          <Route path="/week-ahead" element={<WeekAheadScreen onNavigate={onNavigate} />} />
          <Route path="/about" element={<AboutScreen onNavigate={onNavigate} />} />
          <Route path="/contact" element={<ContactScreen />} />
        </Routes>
      </main>
      <FooterPart onNavigate={onNavigate} />
    </div>
  );
}
