import Certificate from '../models/Certificate.js';
import { uploadToCloudinary } from '../middleware/upload.js';

export const getCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find().sort({ order: 1, createdAt: -1 });
    res.json({ success: true, data: certificates });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createCertificate = async (req, res) => {
  try {
    const data = { ...req.body };
    if (req.file) {
      const result = await uploadToCloudinary(req.file, 'portfolio/certificates');
      data.image = result.secure_url;
    }
    const certificate = await Certificate.create(data);
    res.status(201).json({ success: true, data: certificate });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findById(req.params.id);
    if (!certificate) return res.status(404).json({ success: false, message: 'Certificate not found' });

    ['title', 'issuer', 'date', 'description', 'credentialUrl', 'order'].forEach((field) => {
      if (req.body[field] !== undefined) certificate[field] = req.body[field];
    });

    if (req.file) {
      const result = await uploadToCloudinary(req.file, 'portfolio/certificates');
      certificate.image = result.secure_url;
    }

    await certificate.save();
    res.json({ success: true, data: certificate });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const deleteCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findByIdAndDelete(req.params.id);
    if (!certificate) return res.status(404).json({ success: false, message: 'Certificate not found' });
    res.json({ success: true, message: 'Certificate deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
