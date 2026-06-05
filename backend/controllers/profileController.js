import Profile from '../models/Profile.js';
import { uploadToCloudinary } from '../middleware/upload.js';

export const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) {
      profile = await Profile.create({});
    }
    res.json({ success: true, data: profile });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne();
    if (!profile) profile = await Profile.create({});

    const fields = [
      'name', 'role', 'shortIntro', 'bio', 'location', 'email', 'phone',
      'linkedin', 'github', 'cvUrl', 'availableForWork', 'heroStats', 'socialLinks',
    ];

    fields.forEach((field) => {
      if (req.body[field] === undefined) return;

      const value = req.body[field];

      if (field === 'availableForWork') {
        profile[field] = value === true || value === 'true';
      } else if (typeof value === 'string' && ['heroStats', 'socialLinks'].includes(field)) {
        profile[field] = JSON.parse(value);
      } else {
        profile[field] = value;
      }
    });

    if (req.file) {
      const result = await uploadToCloudinary(req.file, 'portfolio/profile');
      profile.profilePhoto = result.secure_url;
    }

    await profile.save();
    res.json({ success: true, data: profile });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const uploadCV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    let profile = await Profile.findOne();
    if (!profile) profile = await Profile.create({});

    const result = await uploadToCloudinary(req.file, 'portfolio/cv');
    profile.cvUrl = result.secure_url;
    await profile.save();

    res.json({ success: true, data: profile });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
