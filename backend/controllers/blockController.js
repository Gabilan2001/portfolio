import Block from '../models/Block.js';
import { uploadToCloudinary } from '../middleware/upload.js';

export const getBlocks = async (req, res) => {
  try {
    const { admin } = req.query;
    const filter = admin ? {} : { visible: true };
    const blocks = await Block.find(filter).sort({ order: 1 });
    res.json({ success: true, data: blocks });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createBlock = async (req, res) => {
  try {
    const data = { ...req.body };
    if (typeof data.items === 'string') data.items = JSON.parse(data.items);
    if (typeof data.content === 'string') data.content = JSON.parse(data.content);

    if (req.files) {
      for (let i = 0; i < (data.items?.length || 0); i++) {
        const fileKey = `item_${i}`;
        if (req.files[fileKey]?.[0]) {
          const result = await uploadToCloudinary(req.files[fileKey][0], 'portfolio/blocks');
          data.items[i].image = result.secure_url;
        }
      }
    }

    const block = await Block.create(data);
    res.status(201).json({ success: true, data: block });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateBlock = async (req, res) => {
  try {
    const block = await Block.findById(req.params.id);
    if (!block) return res.status(404).json({ success: false, message: 'Block not found' });

    ['type', 'title', 'subtitle', 'visible', 'order', 'icon', 'bgColor'].forEach((field) => {
      if (req.body[field] !== undefined) block[field] = req.body[field];
    });

    if (req.body.items) block.items = typeof req.body.items === 'string' ? JSON.parse(req.body.items) : req.body.items;
    if (req.body.content) block.content = typeof req.body.content === 'string' ? JSON.parse(req.body.content) : req.body.content;

    await block.save();
    res.json({ success: true, data: block });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteBlock = async (req, res) => {
  try {
    const block = await Block.findByIdAndDelete(req.params.id);
    if (!block) return res.status(404).json({ success: false, message: 'Block not found' });
    res.json({ success: true, message: 'Block deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const reorderBlocks = async (req, res) => {
  try {
    const { items } = req.body;
    await Promise.all(items.map(({ id, order }) => Block.findByIdAndUpdate(id, { order })));
    res.json({ success: true, message: 'Blocks reordered' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const toggleBlockVisibility = async (req, res) => {
  try {
    const block = await Block.findById(req.params.id);
    if (!block) return res.status(404).json({ success: false, message: 'Block not found' });
    block.visible = !block.visible;
    await block.save();
    res.json({ success: true, data: block });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
