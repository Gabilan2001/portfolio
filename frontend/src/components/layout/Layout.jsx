import { Outlet } from 'react-router-dom';
import { useEffect, useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { profileAPI } from '../../services/api';
import { usePageTracking } from '../../hooks/usePageTracking';

const Layout = () => {
  const [profile, setProfile] = useState(null);
  usePageTracking();

  useEffect(() => {
    profileAPI.get().then((res) => setProfile(res.data.data)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex flex-col grid-bg">
      <Navbar />
      <main className="flex-1 pt-16 md:pt-20">
        <Outlet context={{ profile }} />
      </main>
      <Footer profile={profile} />
    </div>
  );
};

export default Layout;
