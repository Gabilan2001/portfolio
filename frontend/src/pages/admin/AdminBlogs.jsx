import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { blogsAPI } from '../../services/api';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import FileUpload from '../../components/ui/FileUpload';
import Badge from '../../components/ui/Badge';

const empty = { title: '', excerpt: '', content: '', tags: '', status: 'draft', readTime: 5 };

const AdminBlogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [cover, setCover] = useState(null);
  const [coverPreview, setCoverPreview] = useState('');

  const fetch = () => blogsAPI.getAll({ admin: true }).then((res) => setBlogs(res.data.data)).finally(() => setLoading(false));
  useEffect(() => { fetch(); }, []);

  const openCreate = () => { setForm(empty); setEditId(null); setCover(null); setCoverPreview(''); setModal(true); };
  const openEdit = (b) => {
    setForm({ ...b, tags: b.tags?.join(', ') || '' });
    setEditId(b._id);
    setCover(null);
    setCoverPreview(b.coverImage || '');
    setModal(true);
  };

  const handleSave = async () => {
    try {
      const formData = new FormData();
      formData.append('title', form.title);
      formData.append('excerpt', form.excerpt);
      formData.append('content', form.content);
      formData.append('status', form.status);
      formData.append('readTime', form.readTime);
      formData.append('tags', JSON.stringify(form.tags.split(',').map((t) => t.trim()).filter(Boolean)));
      if (cover) formData.append('coverImage', cover);

      if (editId) await blogsAPI.update(editId, formData);
      else await blogsAPI.create(formData);

      toast.success(editId ? 'Blog updated' : 'Blog created');
      setModal(false);
      fetch();
    } catch { toast.error('Failed to save blog'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this blog?')) return;
    await blogsAPI.delete(id);
    toast.success('Blog deleted');
    fetch();
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Blog Management</h2>
        <Button onClick={openCreate}><Plus className="w-5 h-5" /> New Post</Button>
      </div>

      <div className="space-y-3">
        {blogs.map((b) => (
          <div key={b._id} className="glass-card p-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold">{b.title}</h3>
                <Badge variant={b.status === 'published' ? 'success' : 'warning'}>{b.status}</Badge>
              </div>
              <p className="text-sm text-gray-500">{b.excerpt}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => openEdit(b)} className="p-2 rounded-lg hover:bg-primary-500/10"><Pencil className="w-4 h-4" /></button>
              <button onClick={() => handleDelete(b._id)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-500"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? 'Edit Blog' : 'New Blog'} size="lg">
        <div className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Textarea label="Excerpt" value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} />
          <Textarea label="Content (Markdown supported)" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={12} />
          <Input label="Tags (comma separated)" value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} />
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Status</label>
              <select className="input-field" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>
            <Input label="Read Time (min)" type="number" value={form.readTime} onChange={(e) => setForm({ ...form, readTime: +e.target.value })} />
          </div>
          {coverPreview && (
            <div className="w-full h-40 rounded-xl overflow-hidden mb-3 border border-gray-200 dark:border-white/10">
              <img src={cover ? URL.createObjectURL(cover) : coverPreview} alt="Cover preview" className="w-full h-full object-cover" />
            </div>
          )}
          <FileUpload
            label="Cover Image"
            buttonText="Choose Cover Image"
            accept="image/*"
            selectedFiles={cover}
            onChange={(e) => {
              const file = e.target.files[0];
              setCover(file);
              if (file) setCoverPreview(URL.createObjectURL(file));
            }}
          />
          <Button onClick={handleSave} className="w-full">{editId ? 'Update' : 'Create'} Blog</Button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminBlogs;
