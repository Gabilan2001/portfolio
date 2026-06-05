import mongoose from 'mongoose';

const blockSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: true,
      enum: ['research', 'gallery', 'achievements', 'events', 'timeline', 'custom'],
    },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, default: '' },
    content: { type: mongoose.Schema.Types.Mixed, default: {} },
    items: [
      {
        title: String,
        description: String,
        image: String,
        date: String,
        link: String,
        metadata: mongoose.Schema.Types.Mixed,
      },
    ],
    visible: { type: Boolean, default: true },
    order: { type: Number, default: 0 },
    icon: { type: String, default: '' },
    bgColor: { type: String, default: '' },
  },
  { timestamps: true }
);

const Block = mongoose.model('Block', blockSchema);
export default Block;
