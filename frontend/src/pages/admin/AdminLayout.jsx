import { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, User, Code, FolderOpen, FileText, Briefcase,
  Award, Blocks, MessageSquare, BarChart3, Settings, LogOut, Menu, ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { messagesAPI } from '../../services/api';
import ThemeToggle from '../../components/ui/ThemeToggle';

const sidebarLinks = [
  { name: 'Dashboard', path: '/admin', icon: LayoutDashboard, end: true },
  { name: 'Profile', path: '/admin/profile', icon: User },
  { name: 'Skills', path: '/admin/skills', icon: Code },
  { name: 'Projects', path: '/admin/projects', icon: FolderOpen },
  { name: 'Blogs', path: '/admin/blogs', icon: FileText },
  { name: 'Experience', path: '/admin/experience', icon: Briefcase },
  { name: 'Certificates', path: '/admin/certificates', icon: Award },
  { name: 'Blocks', path: '/admin/blocks', icon: Blocks },
  { name: 'Messages', path: '/admin/messages', icon: MessageSquare },
  { name: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
  { name: 'Settings', path: '/admin/settings', icon: Settings },
];

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    messagesAPI.unreadCount()
      .then((res) => setUnreadCount(res.data.data.count))
      .catch(() => {});
    const interval = setInterval(() => {
      messagesAPI.unreadCount()
        .then((res) => setUnreadCount(res.data.data.count))
        .catch(() => {});
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-[#0a0a0f]">
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 glass border-r border-gray-200 dark:border-white/10 transform transition-transform lg:transform-none ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b border-gray-200 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center text-white font-bold text-sm">
                SG
              </div>
              <div>
                <p className="font-bold">Admin Panel</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
              </div>
            </div>
          </div>

          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {sidebarLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `admin-sidebar-link ${isActive ? 'active' : ''}`}
              >
                <link.icon className="w-5 h-5" />
                <span className="flex-1">{link.name}</span>
                {link.name === 'Messages' && unreadCount > 0 && (
                  <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-red-500 text-white text-xs font-bold flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t border-gray-200 dark:border-white/10 space-y-2">
            <a href="/" target="_blank" rel="noopener noreferrer" className="admin-sidebar-link">
              <ExternalLink className="w-5 h-5" /> View Site
            </a>
            <button onClick={handleLogout} className="admin-sidebar-link w-full text-red-500 hover:text-red-600">
              <LogOut className="w-5 h-5" /> Logout
            </button>
          </div>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 glass border-b border-gray-200 dark:border-white/10 flex items-center justify-between px-6">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/5">
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="font-semibold text-lg hidden sm:block">Portfolio Management</h1>
          <ThemeToggle />
        </header>

        <main className="flex-1 p-6 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
