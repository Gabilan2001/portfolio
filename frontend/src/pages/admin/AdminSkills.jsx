import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { skillsAPI } from '../../services/api';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import Badge from '../../components/ui/Badge';

const categories = ['Programming', 'Framework', 'Database', 'Tools', 'Concepts', 'Other'];
const empty = { name: '', category: 'Programming', percentage: 80, color: '#6366f1', order: 0 };

const AdminSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const fetch = () => skillsAPI.getAll().then((res) => setSkills(res.data.data)).finally(() => setLoading(false));
  useEffect(() => { fetch(); }, []);

  const openCreate = () => { setForm(empty); setEditId(null); setModal(true); };
  const openEdit = (skill) => { setForm(skill); setEditId(skill._id); setModal(true); };

  const handleSave = async () => {
    try {
      if (editId) await skillsAPI.update(editId, form);
      else await skillsAPI.create(form);
      toast.success(editId ? 'Skill updated' : 'Skill created');
      setModal(false);
      fetch();
    } catch { toast.error('Failed to save skill'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this skill?')) return;
    try {
      await skillsAPI.delete(id);
      toast.success('Skill deleted');
      fetch();
    } catch { toast.error('Failed to delete'); }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Skills Management</h2>
        <Button onClick={openCreate}><Plus className="w-5 h-5" /> Add Skill</Button>
      </div>

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-white/10 text-left text-sm text-gray-500">
              <th className="p-4">Name</th>
              <th className="p-4">Category</th>
              <th className="p-4">Level</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((skill) => (
              <tr key={skill._id} className="border-b border-gray-100 dark:border-white/5 hover:bg-gray-50 dark:hover:bg-white/5">
                <td className="p-4 font-medium">{skill.name}</td>
                <td className="p-4"><Badge>{skill.category}</Badge></td>
                <td className="p-4">{skill.percentage}%</td>
                <td className="p-4">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(skill)} className="p-2 rounded-lg hover:bg-primary-500/10"><Pencil className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(skill._id)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-500"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? 'Edit Skill' : 'Add Skill'}>
        <div className="space-y-4">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <div>
            <label className="block text-sm font-medium mb-2">Category</label>
            <select className="input-field" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <Input label="Percentage" type="number" min="0" max="100" value={form.percentage} onChange={(e) => setForm({ ...form, percentage: +e.target.value })} />
          <Input label="Color" type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
          <Button onClick={handleSave} className="w-full">{editId ? 'Update' : 'Create'} Skill</Button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminSkills;
