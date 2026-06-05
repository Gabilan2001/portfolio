import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Mail, Trash2, CheckCircle } from 'lucide-react';
import { messagesAPI } from '../../services/api';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';
import Badge from '../../components/ui/Badge';

const AdminMessages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);

  const fetch = () => messagesAPI.getAll().then((res) => setMessages(res.data.data)).finally(() => setLoading(false));
  useEffect(() => { fetch(); }, []);

  const markRead = async (id) => {
    await messagesAPI.markRead(id);
    fetch();
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return;
    await messagesAPI.delete(id);
    toast.success('Message deleted');
    setSelected(null);
    fetch();
  };

  if (loading) return <Loader />;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-2">Messages</h2>
      <p className="text-gray-500 text-sm mb-6">
        Contact form submissions appear here. They are saved in your database — not sent to your Gmail inbox automatically.
      </p>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-2 max-h-[70vh] overflow-y-auto">
          {messages.length === 0 ? (
            <p className="text-gray-500 text-center py-12">No messages yet</p>
          ) : (
            messages.map((msg) => (
              <button
                key={msg._id}
                onClick={() => { setSelected(msg); if (!msg.read) markRead(msg._id); }}
                className={`w-full text-left glass-card p-4 transition-all ${selected?._id === msg._id ? 'ring-2 ring-primary-500' : ''} ${!msg.read ? 'border-l-4 border-primary-500' : ''}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-bold text-sm">{msg.name}</span>
                  {!msg.read && <Badge variant="warning">New</Badge>}
                </div>
                <p className="text-xs text-gray-500 truncate">{msg.email}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400 truncate mt-1">{msg.subject || msg.message}</p>
                <p className="text-xs text-gray-400 mt-2">{new Date(msg.createdAt).toLocaleDateString()}</p>
              </button>
            ))
          )}
        </div>

        <div className="lg:col-span-2">
          {selected ? (
            <div className="glass-card p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-bold">{selected.name}</h3>
                  <a href={`mailto:${selected.email}`} className="text-primary-500 text-sm">{selected.email}</a>
                  {selected.subject && <p className="text-gray-500 mt-1">Subject: {selected.subject}</p>}
                  <p className="text-xs text-gray-400 mt-2">{new Date(selected.createdAt).toLocaleString()}</p>
                </div>
                <Button variant="danger" size="sm" onClick={() => handleDelete(selected._id)}>
                  <Trash2 className="w-4 h-4" /> Delete
                </Button>
              </div>
              <div className="bg-gray-50 dark:bg-white/5 rounded-xl p-6">
                <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line leading-relaxed">{selected.message}</p>
              </div>
              <a href={`mailto:${selected.email}?subject=Re: ${selected.subject || 'Your message'}`} className="inline-block mt-4">
                <Button variant="secondary"><Mail className="w-4 h-4" /> Reply via Email</Button>
              </a>
            </div>
          ) : (
            <div className="glass-card p-12 text-center text-gray-500">
              <Mail className="w-12 h-12 mx-auto mb-4 opacity-30" />
              Select a message to read
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminMessages;
