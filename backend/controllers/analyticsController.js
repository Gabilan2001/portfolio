import Analytics from '../models/Analytics.js';
import Project from '../models/Project.js';
import Blog from '../models/Blog.js';
import Message from '../models/Message.js';
import Skill from '../models/Skill.js';

export const trackPageView = async (req, res) => {
  try {
    const { page } = req.body;
    await Analytics.create({
      type: 'page_view',
      page: page || 'home',
      ip: req.ip,
      userAgent: req.get('User-Agent'),
    });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getDashboardStats = async (req, res) => {
  try {
    const now = new Date();
    const thirtyDaysAgo = new Date(now.setDate(now.getDate() - 30));

    const [
      totalVisitors,
      projectViews,
      blogViews,
      recentVisitors,
      topProjects,
      topBlogs,
      unreadMessages,
      totalProjects,
      totalSkills,
    ] = await Promise.all([
      Analytics.countDocuments({ type: 'page_view' }),
      Analytics.countDocuments({ type: 'project_view' }),
      Analytics.countDocuments({ type: 'blog_view' }),
      Analytics.countDocuments({ type: 'page_view', createdAt: { $gte: thirtyDaysAgo } }),
      Project.find().sort({ views: -1 }).limit(5).select('title views slug'),
      Blog.find({ status: 'published' }).sort({ views: -1 }).limit(5).select('title views slug'),
      Message.countDocuments({ read: false }),
      Project.countDocuments(),
      Skill.countDocuments(),
    ]);

    const dailyVisitors = await Analytics.aggregate([
      { $match: { type: 'page_view', createdAt: { $gte: thirtyDaysAgo } } },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          count: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json({
      success: true,
      data: {
        totalVisitors,
        projectViews,
        blogViews,
        recentVisitors,
        topProjects,
        topBlogs,
        unreadMessages,
        totalProjects,
        totalSkills,
        dailyVisitors,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
