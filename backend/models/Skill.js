import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    category: {
      type: String,
      required: true,
      enum: ['Programming', 'Framework', 'Database', 'Tools', 'Concepts', 'Other'],
      default: 'Other',
    },
    percentage: { type: Number, required: true, min: 0, max: 100 },
    icon: { type: String, default: '' },
    color: { type: String, default: '#6366f1' },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Skill = mongoose.model('Skill', skillSchema);
export default Skill;
