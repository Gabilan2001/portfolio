import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { Save } from 'lucide-react';
import FileUpload from '../../components/ui/FileUpload';
import { profileAPI } from '../../services/api';
import Input from '../../components/ui/Input';
import Textarea from '../../components/ui/Textarea';
import Button from '../../components/ui/Button';
import Loader from '../../components/ui/Loader';

const AdminProfile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [photo, setPhoto] = useState(null);
  const [cv, setCv] = useState(null);

  useEffect(() => {
    profileAPI.get().then((res) => setProfile(res.data.data)).finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const formData = new FormData();
      const allowedFields = [
        'name', 'role', 'shortIntro', 'bio', 'location', 'email', 'phone',
        'linkedin', 'github', 'availableForWork', 'heroStats', 'socialLinks',
      ];

      allowedFields.forEach((key) => {
        const value = profile[key];
        if (value === undefined || value === null) return;
        if (Array.isArray(value)) {
          formData.append(key, JSON.stringify(value));
        } else if (typeof value === 'boolean') {
          formData.append(key, String(value));
        } else {
          formData.append(key, value);
        }
      });

      if (photo) formData.append('profilePhoto', photo);

      const res = await profileAPI.update(formData);
      setProfile(res.data.data);
      setPhoto(null);
      toast.success('Profile updated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleCVUpload = async () => {
    if (!cv) return;
    const formData = new FormData();
    formData.append('cv', cv);
    try {
      const res = await profileAPI.uploadCV(formData);
      setProfile(res.data.data);
      toast.success('CV uploaded!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to upload CV');
    }
  };

  if (loading || !profile) return <Loader />;

  const update = (field, value) => setProfile({ ...profile, [field]: value });

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Profile Settings</h2>

      <div className="glass-card p-6 space-y-6 max-w-3xl">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full overflow-hidden bg-gradient-to-br from-primary-500 to-purple-500 flex items-center justify-center">
            {profile.profilePhoto || photo ? (
              <img src={photo ? URL.createObjectURL(photo) : profile.profilePhoto} alt="" className="w-full h-full object-cover" />
            ) : (
              <span className="text-2xl font-bold text-white">SG</span>
            )}
          </div>
          <FileUpload
            label="Profile Photo"
            buttonText="Upload Photo"
            accept="image/*"
            selectedFiles={photo}
            onChange={(e) => setPhoto(e.target.files[0])}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Input label="Name" value={profile.name} onChange={(e) => update('name', e.target.value)} />
          <Input label="Role" value={profile.role} onChange={(e) => update('role', e.target.value)} />
          <Input label="Email" value={profile.email} onChange={(e) => update('email', e.target.value)} />
          <Input label="Phone" value={profile.phone} onChange={(e) => update('phone', e.target.value)} />
          <Input label="Location" value={profile.location} onChange={(e) => update('location', e.target.value)} />
          <Input label="LinkedIn URL" value={profile.linkedin} onChange={(e) => update('linkedin', e.target.value)} />
          <Input label="GitHub URL" value={profile.github} onChange={(e) => update('github', e.target.value)} />
        </div>

        <Textarea label="Short Introduction" value={profile.shortIntro} onChange={(e) => update('shortIntro', e.target.value)} rows={3} />
        <Textarea label="Biography" value={profile.bio} onChange={(e) => update('bio', e.target.value)} rows={8} />

        <div className="flex items-center gap-3">
          <input type="checkbox" id="available" checked={profile.availableForWork} onChange={(e) => update('availableForWork', e.target.checked)} className="w-4 h-4 rounded" />
          <label htmlFor="available">Available for work/internship</label>
        </div>

        <div className="border-t border-gray-200 dark:border-white/10 pt-6">
          <h3 className="font-bold mb-3">CV Upload</h3>
          {profile.cvUrl && (
            <a href={profile.cvUrl} target="_blank" rel="noopener noreferrer" className="text-primary-500 text-sm hover:underline mb-3 block">
              Current CV
            </a>
          )}
          <FileUpload
            label="CV Document"
            buttonText="Upload CV"
            accept=".pdf,image/*"
            variant="file"
            selectedFiles={cv}
            hint="PDF or image format, max 10MB"
            onChange={(e) => setCv(e.target.files[0])}
          />
          <Button variant="secondary" onClick={handleCVUpload} disabled={!cv} className="mt-3">
            Save CV to Profile
          </Button>
        </div>

        <Button onClick={handleSave} loading={saving}>
          <Save className="w-5 h-5" /> Save Profile
        </Button>
      </div>
    </div>
  );
};

export default AdminProfile;
