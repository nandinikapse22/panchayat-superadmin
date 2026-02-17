import './App.css';
import './i18n';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { I18nextProvider } from 'react-i18next';
import { useEffect } from 'react';
import i18n from './i18n';
import Home from './pages/Home';
import AboutVillage from './pages/AboutVillage';
import Services from './pages/Services';
import Schemes from './pages/Schemes';
import Notices from './pages/Notices';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import AdminLogin from './components/admin/AdminLogin';
import AdminLayout from './components/admin/AdminLayout';
import AdminDashboard from './components/admin/AdminDashboard';
import AdminSchemes from './components/admin/AdminSchemes';
import AdminContact from './components/admin/AdminContact';
import AdminNotices from './components/admin/AdminNotices';
import AdminGallery from './components/admin/AdminGallery';
import AdminMeetings from './components/admin/AdminMeetings';
import AdminMedia from './components/admin/AdminMedia';
import SuperAdminLogin from './components/admin/SuperAdminLogin';
import SuperAdminDashboard from './components/admin/SuperAdminDashboard';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <I18nextProvider i18n={i18n}>
      <Router>
        <ScrollToTop />
        <div className="App">
          <Routes>
            <Route path="/" element={<SuperAdminLogin />} />
            <Route path="/super-admin/login" element={<SuperAdminLogin />} />
            <Route path="/super-admin/dashboard" element={<SuperAdminDashboard />} />
            <Route path="/about-village" element={<AboutVillage />} />
            <Route path="/services" element={<Services />} />
            <Route path="/schemes" element={<Schemes />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin/login" element={<AdminLogin />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboard />} />
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="schemes" element={<AdminSchemes />} />
              <Route path="notices" element={<AdminNotices />} />
              <Route path="gallery" element={<AdminGallery />} />
              <Route path="contact" element={<AdminContact />} />
              <Route path="meetings" element={<AdminMeetings />} />
              <Route path="media" element={<AdminMedia />} />
            </Route>
          </Routes>
        </div>
      </Router>
    </I18nextProvider>
  );
}

export default App;