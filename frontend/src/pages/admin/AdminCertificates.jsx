import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { certificatesAPI } from '../../services/api';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import FileUpload from '../../components/ui/FileUpload';

const empty = { title: '', issuer: '', date: '', description: '', credentialUrl: '' };

const AdminCertificates = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const fetch = () => certificatesAPI.getAll().then((res) => setItems(res.data.data)).finally(() => setLoading(false));
  useEffect(() => { fetch(); }, []);

  const handleSave = async () => {
    try {
      const formData = new FormData();
      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      if (image) formData.append('image', image);
      if (editId) await certificatesAPI.update(editId, formData);
      else await certificatesAPI.create(formData);
      toast.success(editId ? 'Updated' : 'Created');
      setModal(false);
      fetch();
    } catch { toast.error('Failed to save'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    await certificatesAPI.delete(id);
    toast.success('Deleted');
    fetch();
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Certificates Management</h2>
        <Button onClick={() => { setForm(empty); setEditId(null); setImage(null); setImagePreview(''); setModal(true); }}>
          <Plus className="w-5 h-5" /> Add Certificate
        </Button>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item._id} className="glass-card p-4">
            <h3 className="font-bold">{item.title}</h3>
            <p className="text-sm text-primary-500">{item.issuer}</p>
            <p className="text-xs text-gray-500 mt-1">{item.date}</p>
            <div className="flex gap-2 mt-3">
              <button onClick={() => { setForm(item); setEditId(item._id); setImage(null); setImagePreview(item.image || ''); setModal(true); }} className="p-1.5 rounded-lg hover:bg-primary-500/10"><Pencil className="w-4 h-4" /></button>
              <button onClick={() => handleDelete(item._id)} className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-500"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? 'Edit Certificate' : 'Add Certificate'}>
        <div className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input label="Issuer" value={form.issuer} onChange={(e) => setForm({ ...form, issuer: e.target.value })} />
          <Input label="Date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Input label="Credential URL" value={form.credentialUrl} onChange={(e) => setForm({ ...form, credentialUrl: e.target.value })} />
          {(imagePreview || image) && (
            <div className="w-full h-32 rounded-xl overflow-hidden mb-3 border border-gray-200 dark:border-white/10">
              <img
                src={image ? URL.createObjectURL(image) : imagePreview}
                alt="Certificate preview"
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <FileUpload
            label="Certificate Image"
            buttonText="Upload Certificate Image"
            accept="image/*"
            selectedFiles={image}
            onChange={(e) => {
              const file = e.target.files[0];
              setImage(file);
              if (file) setImagePreview(URL.createObjectURL(file));
            }}
          />
          <Button onClick={handleSave} className="w-full">{editId ? 'Update' : 'Create'}</Button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminCertificates;
