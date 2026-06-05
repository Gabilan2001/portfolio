import mongoose from 'mongoose';

const analyticsSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['page_view', 'project_view', 'blog_view'],
      required: true,
    },
    resourceId: { type: mongoose.Schema.Types.ObjectId, default: null },
    resourceSlug: { type: String, default: '' },
    page: { type: String, default: '' },
    ip: { type: String, default: '' },
    userAgent: { type: String, default: '' },
  },
  { timestamps: true }
);

const Analytics = mongoose.model('Analytics', analyticsSchema);
export default Analytics;
