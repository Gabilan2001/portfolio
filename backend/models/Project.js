import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, sparse: true },
    shortDescription: { type: String, required: true },
    fullDescription: { type: String, default: '' },
    coverImage: { type: String, default: '' },
    images: [{ type: String }],
    techStack: [{ type: String }],
    features: [{ type: String }],
    githubUrl: { type: String, default: '' },
    liveUrl: { type: String, default: '' },
    featured: { type: Boolean, default: false },
    category: { type: String, default: 'Web Development' },
    semester: { type: String, default: '' },
    views: { type: Number, default: 0 },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

projectSchema.pre('save', function (next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  }
  next();
});

const Project = mongoose.model('Project', projectSchema);
export default Project;
