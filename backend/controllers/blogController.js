import Blog from '../models/Blog.js';
import Analytics from '../models/Analytics.js';
import mongoose from 'mongoose';
import { uploadToCloudinary } from '../middleware/upload.js';

export const getBlogs = async (req, res) => {
  try {
    const { status, search, admin } = req.query;
    const filter = {};
    if (!admin) filter.status = 'published';
    else if (status) filter.status = status;
    if (search) filter.title = { $regex: search, $options: 'i' };

    const blogs = await Blog.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: blogs });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getBlog = async (req, res) => {
  try {
    const { id } = req.params;
    const isObjectId = mongoose.isValidObjectId(id) && String(new mongoose.Types.ObjectId(id)) === id;
    const query = isObjectId ? { $or: [{ _id: id }, { slug: id }] } : { slug: id };

    const blog = await Blog.findOne(query);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });

    if (blog.status === 'published') {
      blog.views += 1;
      await blog.save();
      await Analytics.create({
        type: 'blog_view',
        resourceId: blog._id,
        resourceSlug: blog.slug,
        ip: req.ip,
        userAgent: req.get('User-Agent'),
      });
    }

    res.json({ success: true, data: blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createBlog = async (req, res) => {
  try {
    const data = { ...req.body };
    if (typeof data.tags === 'string') data.tags = JSON.parse(data.tags);

    if (req.file) {
      const result = await uploadToCloudinary(req.file, 'portfolio/blogs');
      data.coverImage = result.secure_url;
    }

    const blog = await Blog.create(data);
    res.status(201).json({ success: true, data: blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });

    const fields = ['title', 'excerpt', 'content', 'status', 'readTime'];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) blog[field] = req.body[field];
    });

    if (req.body.tags) blog.tags = typeof req.body.tags === 'string' ? JSON.parse(req.body.tags) : req.body.tags;

    if (req.file) {
      const result = await uploadToCloudinary(req.file, 'portfolio/blogs');
      blog.coverImage = result.secure_url;
    }

    await blog.save();
    res.json({ success: true, data: blog });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, message: 'Blog deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
