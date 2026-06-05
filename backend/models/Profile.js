import mongoose from 'mongoose';

const statSchema = new mongoose.Schema({
  label: { type: String, required: true },
  value: { type: Number, required: true },
  suffix: { type: String, default: '' },
});

const profileSchema = new mongoose.Schema(
  {
    name: { type: String, default: 'Sivanesan Gabilan' },
    role: { type: String, default: 'Software Engineering Student' },
    shortIntro: { type: String, default: '' },
    bio: { type: String, default: '' },
    profilePhoto: { type: String, default: '' },
    location: { type: String, default: 'Colombo, Sri Lanka' },
    email: { type: String, default: 'sivanesangabilan2001@gmail.com' },
    phone: { type: String, default: '+94 776914430' },
    linkedin: { type: String, default: '' },
    github: { type: String, default: '' },
    cvUrl: { type: String, default: '' },
    availableForWork: { type: Boolean, default: true },
    heroStats: [statSchema],
    socialLinks: [
      {
        platform: String,
        url: String,
        icon: String,
      },
    ],
  },
  { timestamps: true }
);

const Profile = mongoose.model('Profile', profileSchema);
export default Profile;
