import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { experienceAPI } from '../../services/api';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import Badge from '../../components/ui/Badge';

const empty = { title: '', company: '', location: '', type: 'work', startDate: '', endDate: '', current: false, description: '', highlights: '' };

const AdminExperience = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const fetch = () => experienceAPI.getAll().then((res) => setItems(res.data.data)).finally(() => setLoading(false));
  useEffect(() => { fetch(); }, []);

  const openCreate = () => { setForm(empty); setEditId(null); setModal(true); };
  const openEdit = (item) => {
    setForm({ ...item, highlights: item.highlights?.join('\n') || '' });
    setEditId(item._id);
    setModal(true);
  };

  const handleSave = async () => {
    try {
      const data = {
        ...form,
        highlights: form.highlights.split('\n').filter(Boolean),
      };
      if (editId) await experienceAPI.update(editId, data);
      else await experienceAPI.create(data);
      toast.success(editId ? 'Updated' : 'Created');
      setModal(false);
      fetch();
    } catch { toast.error('Failed to save'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete?')) return;
    await experienceAPI.delete(id);
    toast.success('Deleted');
    fetch();
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Experience Management</h2>
        <Button onClick={openCreate}><Plus className="w-5 h-5" /> Add Experience</Button>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <div key={item._id} className="glass-card p-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold">{item.title}</h3>
                <Badge variant="purple">{item.type}</Badge>
              </div>
              <p className="text-sm text-primary-500">{item.company}</p>
              <p className="text-xs text-gray-500">{item.startDate} - {item.current ? 'Present' : item.endDate}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => openEdit(item)} className="p-2 rounded-lg hover:bg-primary-500/10"><Pencil className="w-4 h-4" /></button>
              <button onClick={() => handleDelete(item._id)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-500"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? 'Edit Experience' : 'Add Experience'} size="lg">
        <div className="space-y-4">
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input label="Company/Institution" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
          <Input label="Location" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <div>
            <label className="block text-sm font-medium mb-2">Type</label>
            <select className="input-field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option value="work">Work</option>
              <option value="education">Education</option>
              <option value="internship">Internship</option>
            </select>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <Input label="Start Date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} />
            <Input label="End Date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} disabled={form.current} />
          </div>
          <label className="flex items-center gap-2">
            <input type="checkbox" checked={form.current} onChange={(e) => setForm({ ...form, current: e.target.checked })} />
            Currently here
          </label>
          <Textarea label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <Textarea label="Highlights (one per line)" value={form.highlights} onChange={(e) => setForm({ ...form, highlights: e.target.value })} />
          <Button onClick={handleSave} className="w-full">{editId ? 'Update' : 'Create'}</Button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminExperience;
