import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import { blocksAPI } from '../../services/api';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import Badge from '../../components/ui/Badge';

const blockTypes = ['research', 'gallery', 'achievements', 'events', 'timeline', 'custom'];
const empty = { type: 'achievements', title: '', subtitle: '', visible: true, items: [{ title: '', description: '', date: '' }] };

const AdminBlocks = () => {
  const [blocks, setBlocks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);

  const fetch = () => blocksAPI.getAll({ admin: true }).then((res) => setBlocks(res.data.data)).finally(() => setLoading(false));
  useEffect(() => { fetch(); }, []);

  const handleSave = async () => {
    try {
      const data = { ...form, items: form.items.filter((i) => i.title) };
      if (editId) await blocksAPI.update(editId, data);
      else await blocksAPI.create(data);
      toast.success(editId ? 'Block updated' : 'Block created');
      setModal(false);
      fetch();
    } catch { toast.error('Failed to save block'); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this block?')) return;
    await blocksAPI.delete(id);
    toast.success('Block deleted');
    fetch();
  };

  const toggleVisibility = async (id) => {
    await blocksAPI.toggle(id);
    toast.success('Visibility toggled');
    fetch();
  };

  const addItem = () => setForm({ ...form, items: [...form.items, { title: '', description: '', date: '' }] });
  const updateItem = (i, field, value) => {
    const items = [...form.items];
    items[i] = { ...items[i], [field]: value };
    setForm({ ...form, items });
  };
  const removeItem = (i) => setForm({ ...form, items: form.items.filter((_, idx) => idx !== i) });

  if (loading) return <Loader />;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Dynamic Blocks</h2>
        <Button onClick={() => { setForm(empty); setEditId(null); setModal(true); }}>
          <Plus className="w-5 h-5" /> Add Block
        </Button>
      </div>

      <div className="space-y-3">
        {blocks.map((block) => (
          <div key={block._id} className="glass-card p-4 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-bold">{block.title}</h3>
                <Badge>{block.type}</Badge>
                <Badge variant={block.visible ? 'success' : 'warning'}>{block.visible ? 'Visible' : 'Hidden'}</Badge>
              </div>
              <p className="text-sm text-gray-500">{block.subtitle}</p>
              <p className="text-xs text-gray-400 mt-1">{block.items?.length || 0} items • Order: {block.order}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => toggleVisibility(block._id)} className="p-2 rounded-lg hover:bg-primary-500/10">
                {block.visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
              <button onClick={() => { setForm(block); setEditId(block._id); setModal(true); }} className="p-2 rounded-lg hover:bg-primary-500/10"><Pencil className="w-4 h-4" /></button>
              <button onClick={() => handleDelete(block._id)} className="p-2 rounded-lg hover:bg-red-500/10 text-red-500"><Trash2 className="w-4 h-4" /></button>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={modal} onClose={() => setModal(false)} title={editId ? 'Edit Block' : 'Create Block'} size="lg">
        <div className="space-y-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="block text-sm font-medium mb-2">Block Type</label>
            <select className="input-field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              {blockTypes.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <Input label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <Input label="Subtitle" value={form.subtitle} onChange={(e) => setForm({ ...form, subtitle: e.target.value })} />
          <Input label="Order" type="number" value={form.order || 0} onChange={(e) => setForm({ ...form, order: +e.target.value })} />

          <div className="border-t border-gray-200 dark:border-white/10 pt-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold">Items</h4>
              <Button variant="secondary" size="sm" onClick={addItem}><Plus className="w-4 h-4" /> Add Item</Button>
            </div>
            {form.items?.map((item, i) => (
              <div key={i} className="glass p-4 rounded-xl mb-3 space-y-2">
                <Input placeholder="Title" value={item.title} onChange={(e) => updateItem(i, 'title', e.target.value)} />
                <Textarea placeholder="Description" value={item.description} onChange={(e) => updateItem(i, 'description', e.target.value)} rows={2} />
                <Input placeholder="Date" value={item.date} onChange={(e) => updateItem(i, 'date', e.target.value)} />
                <button onClick={() => removeItem(i)} className="text-red-500 text-sm">Remove</button>
              </div>
            ))}
          </div>

          <Button onClick={handleSave} className="w-full">{editId ? 'Update' : 'Create'} Block</Button>
        </div>
      </Modal>
    </div>
  );
};

export default AdminBlocks;
