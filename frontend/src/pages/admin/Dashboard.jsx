import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Users, Eye, FolderOpen, FileText, MessageSquare, Code, TrendingUp, ArrowRight,
} from 'lucide-react';
import { analyticsAPI, messagesAPI } from '../../services/api';
import Loader from '../../components/ui/Loader';

const statCards = [
  { key: 'totalVisitors', label: 'Total Visitors', icon: Users, color: 'from-blue-500 to-cyan-500' },
  { key: 'projectViews', label: 'Project Views', icon: FolderOpen, color: 'from-purple-500 to-pink-500' },
  { key: 'blogViews', label: 'Blog Views', icon: FileText, color: 'from-green-500 to-emerald-500' },
  { key: 'recentVisitors', label: 'Visitors (30d)', icon: TrendingUp, color: 'from-orange-500 to-red-500' },
];

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [unread, setUnread] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([analyticsAPI.dashboard(), messagesAPI.unreadCount()])
      .then(([statsRes, unreadRes]) => {
        setStats(statsRes.data.data);
        setUnread(unreadRes.data.data.count);
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-1">Dashboard</h2>
        <p className="text-gray-500">Welcome back! Here's an overview of your portfolio.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((card, i) => (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                <card.icon className="w-6 h-6 text-white" />
              </div>
            </div>
            <p className="text-3xl font-bold mb-1">{stats?.[card.key] || 0}</p>
            <p className="text-sm text-gray-500">{card.label}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-8">
        <div className="glass-card p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <FolderOpen className="w-5 h-5 text-primary-500" /> Top Projects
          </h3>
          <div className="space-y-3">
            {stats?.topProjects?.map((project) => (
              <div key={project._id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-white/5">
                <span className="font-medium text-sm">{project.title}</span>
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <Eye className="w-4 h-4" /> {project.views}
                </span>
              </div>
            ))}
            {(!stats?.topProjects || stats.topProjects.length === 0) && (
              <p className="text-gray-500 text-sm">No project views yet</p>
            )}
          </div>
        </div>

        <div className="glass-card p-6">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-purple-500" /> Top Blogs
          </h3>
          <div className="space-y-3">
            {stats?.topBlogs?.map((blog) => (
              <div key={blog._id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-white/5">
                <span className="font-medium text-sm">{blog.title}</span>
                <span className="text-sm text-gray-500 flex items-center gap-1">
                  <Eye className="w-4 h-4" /> {blog.views}
                </span>
              </div>
            ))}
            {(!stats?.topBlogs || stats.topBlogs.length === 0) && (
              <p className="text-gray-500 text-sm">No blog views yet</p>
            )}
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Manage Projects', path: '/admin/projects', count: stats?.totalProjects, icon: FolderOpen },
          { label: 'Manage Skills', path: '/admin/skills', count: stats?.totalSkills, icon: Code },
          { label: 'Messages', path: '/admin/messages', count: unread, icon: MessageSquare },
          { label: 'Analytics', path: '/admin/analytics', icon: TrendingUp },
        ].map((item) => (
          <Link key={item.path} to={item.path} className="glass-card p-5 hover:shadow-lg transition-all group">
            <item.icon className="w-6 h-6 text-primary-500 mb-3" />
            <p className="font-medium mb-1">{item.label}</p>
            {item.count !== undefined && (
              <p className="text-2xl font-bold gradient-text">{item.count}</p>
            )}
            <ArrowRight className="w-4 h-4 text-primary-500 mt-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
