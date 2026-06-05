import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Star, X } from 'lucide-react';
import FileUpload from '../../components/ui/FileUpload';
import { projectsAPI } from '../../services/api';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import Badge from '../../components/ui/Badge';

const empty = {
  title: '', shortDescription: '', fullDescription: '', techStack: '', features: '',
  githubUrl: '', liveUrl: '', featured: false, category: 'Web Development', semester: '',
};

const AdminProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [cover, setCover] = useState(null);
  const [coverPreview, setCoverPreview] = useState('');
  const [existingImages, setExistingImages] = useState([]);
  const [newGalleryFiles, setNewGalleryFiles] = useState([]);
  const [saving, setSaving] = useState(false);

  const fetch = () => projectsAPI.getAll().then((res) => setProjects(res.data.data)).finally(() => setLoading(false));
  useEffect(() => { fetch(); }, []);

  const resetMedia = () => {
    setCover(null);
    setCoverPreview('');
    setExistingImages([]);
    setNewGalleryFiles([]);
  };

  const openCreate = () => {
    setForm(empty);
    setEditId(null);
    resetMedia();
    setModal(true);
  };

  const openEdit = (p) => {
    setForm({
      ...p,
      techStack: p.techStack?.join(', ') || '',
      features: p.features?.join('\n') || '',
    });
    setEditId(p._id);
    setCover(null);
    setCoverPreview(p.coverImage || '');
    setExistingImages(p.images || []);
    setNewGalleryFiles([]);
    setModal(true);
  };

  const handleCoverChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCover(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleGalleryAdd = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length) setNewGalleryFiles((prev) => [...prev, ...files]);
    e.target.value = '';
  };

  const removeExistingImage = (index) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeNewGalleryFile = (index) => {
    setNewGalleryFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const formData = new FormData();
      const allowedFields = [
        'title', 'shortDescription', 'fullDescription', 'githubUrl', 'liveUrl',
        'featured', 'category', 'semester', 'order',
      ];

      allowedFields.forEach((key) => {
        const value = form[key];
        if (value === undefined || value === null) return;
        if (typeof value === 'boolean') formData.append(key, String(value));
        else formData.append(key, value);
      });

      formData.append('techStack', JSON.stringify(form.techStack.split(',').map((t) => t.trim()).filter(Boolean)));
      formData.append('features', JSON.stringify(form.features.split('\n').filter(Boolean)));
      formData.append('images', JSON.stringify(existingImages));

      if (cover) formData.append('cover', cover);
      newGalleryFiles.forEach((file) => formData.append('gallery', file));

      if (editId) await projectsAPI.update(editId, formData);
      else await projectsAPI.create(formData);

      toast.success(editId ? 'Project updated' : 'Project created');
      setModal(false);
      resetMedia();
      fetch();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to save project');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this project?')) return;
    await projectsAPI.delete(id);
    toast.success('Project deleted');
    fetch();
  };

  const totalGalleryCount = existingImages.length + newGalleryFiles.length;

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Projects Management</h2>
        <Button onClick={openCreate}><Plus className="w-5 h-5" /> Add Project</Button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div key={p._id} className="glass-card p-4 flex gap-4">
            <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-gradient-to-br from-primary-500/20 to-purple-500/20">
              {p.coverImage && <img src={p.coverImage} alt="" className="w-full h-full object-cover" />}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold truncate">{p.title}</h3>
                {p.featured && <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />}
              </div>
              <p className="text-sm text-gray-500 line-clamp-2">{p.shortDescription}</p>
              {(p.images?.length > 0) && (
                <p className="text-xs text-primary-500 mt-1">{p.images.length} gallery image{p.images.length !== 1 ? 's' : ''}</p>
              )}
              <div className="flex gap-2 mt-3">
                <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg hover:bg-primary-500/10"><Pencil className="w-4 h-4" /></button>
                <button onClick={() => handleDelete(p._id)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-500"><Trash2 className="w-4 h-4" /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? 'Edit Project' : 'Add Project'} size="lg">
        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input label="Semester/Context" value={form.semester} onChange={(e) => setForm({ ...form, semester: e.target.value })} />
          <Textarea label="Short Description" value={form.shortDescription} onChange={(e) => setForm({ ...form, shortDescription: e.target.value })} />
          <Textarea label="Full Description" value={form.fullDescription} onChange={(e) => setForm({ ...form, fullDescription: e.target.value })} rows={5} />
          <Input label="Tech Stack (comma separated)" value={form.techStack} onChange={(e) => setForm({ ...form, techStack: e.target.value })} />
          <Textarea label="Features (one per line)" value={form.features} onChange={(e) => setForm({ ...form, features: e.target.value })} />
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="GitHub URL" value={form.githubUrl} onChange={(e) => setForm({ ...form, githubUrl: e.target.value })} />
            <Input label="Live Demo URL" value={form.liveUrl} onChange={(e) => setForm({ ...form, liveUrl: e.target.value })} />
          </div>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
            Featured Project
          </label>

          {/* Cover Image */}
          <div>
            {coverPreview && (
              <div className="relative w-full h-40 rounded-xl overflow-hidden mb-3 border border-gray-200 dark:border-white/10">
                <img src={coverPreview} alt="Cover preview" className="w-full h-full object-cover" />
              </div>
            )}
            <FileUpload
              label="Cover Image"
              buttonText="Choose Cover Image"
              accept="image/*"
              selectedFiles={cover}
              onChange={handleCoverChange}
            />
          </div>

          {/* Gallery Images - Multiple */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium">
                Gallery Images
                {totalGalleryCount > 0 && (
                  <Badge className="ml-2">{totalGalleryCount} image{totalGalleryCount !== 1 ? 's' : ''}</Badge>
                )}
              </label>
            </div>
            {(existingImages.length > 0 || newGalleryFiles.length > 0) && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                {existingImages.map((url, i) => (
                  <div key={`existing-${i}`} className="relative group rounded-xl overflow-hidden border border-gray-200 dark:border-white/10 aspect-video">
                    <img src={url} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeExistingImage(i)}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <span className="absolute bottom-2 left-2 text-[10px] px-2 py-0.5 rounded bg-black/60 text-white">Saved</span>
                  </div>
                ))}
                {newGalleryFiles.map((file, i) => (
                  <div key={`new-${i}-${file.name}`} className="relative group rounded-xl overflow-hidden border-2 border-dashed border-primary-500/40 aspect-video">
                    <img src={URL.createObjectURL(file)} alt={file.name} className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => removeNewGalleryFile(i)}
                      className="absolute top-2 right-2 p-1.5 rounded-lg bg-red-500 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      title="Remove image"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <span className="absolute bottom-2 left-2 text-[10px] px-2 py-0.5 rounded bg-primary-500/80 text-white truncate max-w-[90%]">
                      {file.name}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <FileUpload
              multiple
              hint="Add multiple screenshots. You can select several files at once or add more in batches."
              onChange={handleGalleryAdd}
            />
          </div>

          <Button onClick={handleSave} loading={saving} className="w-full">
            {editId ? 'Update' : 'Create'} Project
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminProjects;
