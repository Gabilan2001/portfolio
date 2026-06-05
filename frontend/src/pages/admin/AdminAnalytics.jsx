import { useEffect, useState } from 'react';
import { Users, Eye, FolderOpen, FileText, TrendingUp } from 'lucide-react';
import { analyticsAPI } from '../../services/api';
import Loader from '../../components/ui/Loader';

const AdminAnalytics = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsAPI.dashboard().then((res) => setStats(res.data.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const maxDaily = Math.max(...(stats?.dailyVisitors?.map((d) => d.count) || [1]), 1);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Analytics</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {[
          { label: 'Total Visitors', value: stats?.totalVisitors, icon: Users, color: 'from-blue-500 to-cyan-500' },
          { label: 'Project Views', value: stats?.projectViews, icon: FolderOpen, color: 'from-purple-500 to-pink-500' },
          { label: 'Blog Views', value: stats?.blogViews, icon: FileText, color: 'from-green-500 to-emerald-500' },
          { label: 'Last 30 Days', value: stats?.recentVisitors, icon: TrendingUp, color: 'from-orange-500 to-red-500' },
        ].map((item) => (
          <div key={item.label} className="glass-card p-6">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-4`}>
              <item.icon className="w-6 h-6 text-white" />
            </div>
            <p className="text-3xl font-bold mb-1">{item.value || 0}</p>
            <p className="text-sm text-gray-500">{item.label}</p>
          </div>
        ))}
      </div>

      <div className="glass-card p-6 mb-8">
        <h3 className="font-bold mb-6 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary-500" /> Daily Visitors (Last 30 Days)
        </h3>
        {stats?.dailyVisitors?.length > 0 ? (
          <div className="flex items-end gap-1 h-48">
            {stats.dailyVisitors.map((day) => (
              <div key={day._id} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-xs text-gray-500">{day.count}</span>
                <div
                  className="w-full bg-gradient-to-t from-primary-500 to-purple-500 rounded-t-md transition-all min-h-[4px]"
                  style={{ height: `${(day.count / maxDaily) * 100}%` }}
                />
                <span className="text-[10px] text-gray-400 rotate-45 origin-left whitespace-nowrap">
                  {day._id.slice(5)}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-center py-12">No visitor data yet. Views will appear as people visit your site.</p>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="font-bold mb-4">Top Projects</h3>
          {stats?.topProjects?.map((p, i) => (
            <div key={p._id} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-white/5 last:border-0">
              <span className="text-sm"><span className="text-primary-500 font-bold mr-2">#{i + 1}</span>{p.title}</span>
              <span className="text-sm text-gray-500 flex items-center gap-1"><Eye className="w-4 h-4" />{p.views}</span>
            </div>
          ))}
        </div>
        <div className="glass-card p-6">
          <h3 className="font-bold mb-4">Top Blogs</h3>
          {stats?.topBlogs?.map((b, i) => (
            <div key={b._id} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-white/5 last:border-0">
              <span className="text-sm"><span className="text-purple-500 font-bold mr-2">#{i + 1}</span>{b.title}</span>
              <span className="text-sm text-gray-500 flex items-center gap-1"><Eye className="w-4 h-4" />{b.views}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminAnalytics;
