import Experience from '../models/Experience.js';

export const getExperiences = async (req, res) => {
  try {
    const { type } = req.query;
    const filter = type ? { type } : {};
    const experiences = await Experience.find(filter).sort({ order: 1, startDate: -1 });
    res.json({ success: true, data: experiences });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createExperience = async (req, res) => {
  try {
    const data = { ...req.body };
    if (typeof data.highlights === 'string') data.highlights = JSON.parse(data.highlights);
    const experience = await Experience.create(data);
    res.status(201).json({ success: true, data: experience });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateExperience = async (req, res) => {
  try {
    const data = { ...req.body };
    if (typeof data.highlights === 'string') data.highlights = JSON.parse(data.highlights);
    const experience = await Experience.findByIdAndUpdate(req.params.id, data, { new: true, runValidators: true });
    if (!experience) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.json({ success: true, data: experience });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteExperience = async (req, res) => {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id);
    if (!experience) return res.status(404).json({ success: false, message: 'Experience not found' });
    res.json({ success: true, message: 'Experience deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
