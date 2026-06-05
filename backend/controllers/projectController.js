import Project from '../models/Project.js';
import Analytics from '../models/Analytics.js';
import mongoose from 'mongoose';
import { uploadToCloudinary } from '../middleware/upload.js';

export const getProjects = async (req, res) => {
  try {
    const { featured, search } = req.query;
    const filter = {};
    if (featured === 'true') filter.featured = true;
    if (search) filter.title = { $regex: search, $options: 'i' };

    const projects = await Project.find(filter).sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: projects });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getProject = async (req, res) => {
  try {
    const { id } = req.params;
    const isObjectId = mongoose.isValidObjectId(id) && String(new mongoose.Types.ObjectId(id)) === id;
    const query = isObjectId ? { $or: [{ _id: id }, { slug: id }] } : { slug: id };

    const project = await Project.findOne(query);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });

    project.views += 1;
    await project.save();

    await Analytics.create({
      type: 'project_view',
      resourceId: project._id,
      resourceSlug: project.slug,
      ip: req.ip,
      userAgent: req.get('User-Agent'),
    });

    res.json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createProject = async (req, res) => {
  try {
    const data = { ...req.body };
    if (typeof data.techStack === 'string') data.techStack = JSON.parse(data.techStack);
    if (typeof data.features === 'string') data.features = JSON.parse(data.features);
    if (typeof data.images === 'string') data.images = JSON.parse(data.images);

    if (req.files?.cover?.[0]) {
      const result = await uploadToCloudinary(req.files.cover[0], 'portfolio/projects');
      data.coverImage = result.secure_url;
    }

    if (req.files?.gallery) {
      const uploads = await Promise.all(
        req.files.gallery.map((file) => uploadToCloudinary(file, 'portfolio/projects'))
      );
      data.images = [...(data.images || []), ...uploads.map((r) => r.secure_url)];
    }

    const project = await Project.create(data);
    res.status(201).json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });

    const fields = ['title', 'shortDescription', 'fullDescription', 'githubUrl', 'liveUrl', 'category', 'semester', 'order'];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) project[field] = req.body[field];
    });

    if (req.body.featured !== undefined) {
      project.featured = req.body.featured === true || req.body.featured === 'true';
    }

    if (req.body.techStack) project.techStack = typeof req.body.techStack === 'string' ? JSON.parse(req.body.techStack) : req.body.techStack;
    if (req.body.features) project.features = typeof req.body.features === 'string' ? JSON.parse(req.body.features) : req.body.features;
    if (req.body.images) project.images = typeof req.body.images === 'string' ? JSON.parse(req.body.images) : req.body.images;

    if (req.files?.cover?.[0]) {
      const result = await uploadToCloudinary(req.files.cover[0], 'portfolio/projects');
      project.coverImage = result.secure_url;
    }

    if (req.files?.gallery) {
      const uploads = await Promise.all(
        req.files.gallery.map((file) => uploadToCloudinary(file, 'portfolio/projects'))
      );
      project.images = [...project.images, ...uploads.map((r) => r.secure_url)];
    }

    await project.save();
    res.json({ success: true, data: project });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) return res.status(404).json({ success: false, message: 'Project not found' });
    res.json({ success: true, message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
