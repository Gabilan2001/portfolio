import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Phone, MapPin, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { messagesAPI, profileAPI } from '../../services/api';
import { useEffect } from 'react';
import SectionHeading from '../../components/common/SectionHeading';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';

const Contact = () => {
  const [profile, setProfile] = useState(null);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    profileAPI.get().then((res) => setProfile(res.data.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await messagesAPI.create(form);
      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      toast.success('Message sent successfully!');
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-padding">
      <div className="container-custom">
        <SectionHeading
          subtitle="Contact"
          title="Get In Touch"
          description="Have a question or want to work together? I'd love to hear from you."
        />

        <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            <div className="glass-card p-6">
              <Mail className="w-8 h-8 text-primary-500 mb-3" />
              <h3 className="font-bold mb-1">Email</h3>
              <a href={`mailto:${profile?.email}`} className="text-gray-600 dark:text-gray-400 hover:text-primary-500">
                {profile?.email || 'sivanesangabilan2001@gmail.com'}
              </a>
            </div>
            <div className="glass-card p-6">
              <Phone className="w-8 h-8 text-primary-500 mb-3" />
              <h3 className="font-bold mb-1">Phone</h3>
              <p className="text-gray-600 dark:text-gray-400">{profile?.phone || '+94 776914430'}</p>
            </div>
            <div className="glass-card p-6">
              <MapPin className="w-8 h-8 text-primary-500 mb-3" />
              <h3 className="font-bold mb-1">Location</h3>
              <p className="text-gray-600 dark:text-gray-400">{profile?.location || 'Colombo, Sri Lanka'}</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-3"
          >
            {sent ? (
              <div className="glass-card p-12 text-center">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  Thank you for reaching out. Your message has been saved and I will get back to you as soon as possible.
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  Note: Messages are delivered to the portfolio admin inbox, not directly to email.
                </p>
                <Button variant="secondary" onClick={() => setSent(false)}>Send Another</Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-card p-8 space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <Input
                    label="Your Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    placeholder="John Doe"
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    placeholder="john@example.com"
                  />
                </div>
                <Input
                  label="Subject"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Project Inquiry"
                />
                <Textarea
                  label="Message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={6}
                  placeholder="Tell me about your project..."
                />
                <Button type="submit" loading={loading} className="w-full sm:w-auto">
                  <Send className="w-5 h-5" />
                  Send Message
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
