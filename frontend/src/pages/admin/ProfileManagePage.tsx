import React, { useState, useEffect } from 'react';
import { User, Mail, MapPin, Globe, Github, Linkedin, Save, CheckCircle2, AlertCircle, Upload, KeyRound } from 'lucide-react';
import { AdminAPI, AuthAPI, PortfolioAPI } from '../../services/api';
import { Profile } from '../../types/portfolio';

export const ProfileManagePage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    brandName: 'NSR',
    headline: '',
    shortBio: '',
    fullBio: '',
    location: '',
    email: '',
    phone: '',
    avatarUrl: '',
    resumeUrl: '',
    githubUrl: '',
    linkedinUrl: '',
    twitterUrl: '',
    openForWork: true,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [passwordFeedback, setPasswordFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data: Profile = await PortfolioAPI.getProfile();
        if (data) {
          setFormData({
            fullName: data.fullName || '',
            brandName: data.brandName || 'NSR',
            headline: data.headline || '',
            shortBio: data.shortBio || '',
            fullBio: data.fullBio || '',
            location: data.location || '',
            email: data.email || '',
            phone: data.phone || '',
            avatarUrl: data.avatarUrl || '',
            resumeUrl: data.resumeUrl || '',
            githubUrl: data.githubUrl || '',
            linkedinUrl: data.linkedinUrl || '',
            twitterUrl: data.twitterUrl || '',
            openForWork: data.openForWork ?? true,
          });
        }
      } catch (err: any) {
        console.error('Failed to load profile', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadingAvatar(true);
      try {
        const result = await AdminAPI.uploadImage(e.target.files[0]);
        setFormData((prev) => ({ ...prev, avatarUrl: result.url }));
        setFeedback({ type: 'success', message: 'Avatar uploaded successfully!' });
      } catch (err: any) {
        setFeedback({ type: 'error', message: 'Failed to upload avatar image.' });
      } finally {
        setUploadingAvatar(false);
      }
    }
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadingCv(true);
      try {
        const result = await AdminAPI.uploadImage(e.target.files[0]);
        setFormData((prev) => ({ ...prev, resumeUrl: result.url }));
        setFeedback({ type: 'success', message: 'CV uploaded successfully! Click Save Profile Changes to publish.' });
      } catch (err: any) {
        setFeedback({ type: 'error', message: 'Failed to upload CV PDF.' });
      } finally {
        setUploadingCv(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      await AdminAPI.updateProfile(formData);
      setFeedback({ type: 'success', message: 'Profile details updated in PostgreSQL successfully!' });
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to update profile';
      setFeedback({ type: 'error', message: msg });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-black text-slate-900 dark:text-white">
          Profile & Portfolio Settings
        </h1>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Update your public identity, bio narratives, social media handles, and career status
        </p>
      </div>

      {feedback && (
        <div
          className={`p-4 rounded-2xl border text-xs sm:text-sm flex items-center gap-2.5 ${
            feedback.type === 'success'
              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
              : 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400'
          }`}
        >
          {feedback.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 shrink-0" />
          )}
          <span>{feedback.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 shadow-sm space-y-6 text-xs">
        {/* Basic Identity */}
        <div className="space-y-4">
          <h3 className="font-mono uppercase font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-2">
            1. Core Developer Identity
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Brand Monogram *
              </label>
              <input
                type="text"
                required
                value={formData.brandName}
                onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                placeholder="NSR"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Professional Headline *
            </label>
            <input
              type="text"
              required
              value={formData.headline}
              onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Location *
              </label>
              <input
                type="text"
                required
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="Matara, Sri Lanka"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Contact Email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>
        </div>

        {/* Narrative & Bio */}
        <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <h3 className="font-mono uppercase font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-2">
            2. Bio & Narrative
          </h3>

          <div>
            <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Short Hero Introduction *
            </label>
            <textarea
              required
              rows={2}
              value={formData.shortBio}
              onChange={(e) => setFormData({ ...formData, shortBio: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
            />
          </div>

          <div>
            <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Full About Description *
            </label>
            <textarea
              required
              rows={5}
              value={formData.fullBio}
              onChange={(e) => setFormData({ ...formData, fullBio: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        {/* Social Media & URLs */}
        <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
          <h3 className="font-mono uppercase font-bold text-slate-800 dark:text-slate-200 border-b border-slate-100 dark:border-slate-800 pb-2">
            3. Social Links, Avatar & CV
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                GitHub Profile URL
              </label>
              <input
                type="text"
                value={formData.githubUrl}
                onChange={(e) => setFormData({ ...formData, githubUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                LinkedIn Profile URL
              </label>
              <input
                type="text"
                value={formData.linkedinUrl}
                onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Avatar Image URL
              </label>
              <input
                type="text"
                value={formData.avatarUrl}
                onChange={(e) => setFormData({ ...formData, avatarUrl: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Or Upload Avatar
              </label>
              <label className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-700 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/80 transition-colors">
                <Upload className="w-4 h-4 text-brand-500" />
                <span className="font-mono text-xs">
                  {uploadingAvatar ? 'Uploading...' : 'Choose avatar image'}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
            <div>
              <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                CV / Resume URL
              </label>
              <input
                type="text"
                value={formData.resumeUrl}
                onChange={(e) => setFormData({ ...formData, resumeUrl: e.target.value })}
                placeholder="https://... or upload PDF"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
              />
            </div>

            <div>
              <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Or Upload CV (PDF)
              </label>
              <label className="flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-700 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/80 transition-colors">
                <Upload className="w-4 h-4 text-brand-500" />
                <span className="font-mono text-xs">
                  {uploadingCv ? 'Uploading...' : 'Choose PDF file'}
                </span>
                <input
                  type="file"
                  accept="application/pdf"
                  onChange={handleCvUpload}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.openForWork}
                onChange={(e) => setFormData({ ...formData, openForWork: e.target.checked })}
                className="w-4 h-4 rounded text-brand-500 focus:ring-brand-500"
              />
              <span className="font-mono font-semibold text-slate-900 dark:text-white">
                Show "Available for Opportunities" Status Pill
              </span>
            </label>
          </div>
        </div>

        <div className="flex items-center justify-end pt-6 border-t border-slate-200 dark:border-slate-800">
          <button
            type="submit"
            disabled={saving}
            className="px-8 py-3 rounded-xl font-semibold bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white shadow-lg shadow-brand-500/25 transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? 'Updating...' : 'Save Profile Changes'}</span>
          </button>
        </div>
      </form>

      {/* Admin Security / Password Update */}
      <form
        onSubmit={async (e) => {
          e.preventDefault();
          setPasswordFeedback(null);

          if (passwordData.newPassword.length < 8) {
            setPasswordFeedback({ type: 'error', message: 'New password must be at least 8 characters long.' });
            return;
          }
          if (passwordData.newPassword !== passwordData.confirmPassword) {
            setPasswordFeedback({ type: 'error', message: 'New password and confirmation do not match.' });
            return;
          }

          setUpdatingPassword(true);
          try {
            await AuthAPI.updatePassword({
              currentPassword: passwordData.currentPassword,
              newPassword: passwordData.newPassword,
            });
            setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setPasswordFeedback({ type: 'success', message: 'Admin password updated successfully!' });
          } catch (err: any) {
            setPasswordFeedback({
              type: 'error',
              message: err.response?.data?.message || 'Failed to update password.',
            });
          } finally {
            setUpdatingPassword(false);
          }
        }}
        className="bg-white dark:bg-[#0E1526] rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm space-y-5 text-xs"
      >
        <div className="flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800 pb-3">
          <KeyRound className="w-4 h-4 text-brand-500" />
          <div>
            <h3 className="font-mono uppercase font-bold text-slate-800 dark:text-slate-200">
              Admin Account Security — Change Password
            </h3>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
              Replace any default password with a strong personal password
            </p>
          </div>
        </div>

        {passwordFeedback && (
          <div
            className={`p-3.5 rounded-2xl border flex items-center gap-2.5 ${
              passwordFeedback.type === 'success'
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                : 'bg-rose-500/10 border-rose-500/20 text-rose-600 dark:text-rose-400'
            }`}
          >
            {passwordFeedback.type === 'success' ? (
              <CheckCircle2 className="w-4 h-4 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 shrink-0" />
            )}
            <span>{passwordFeedback.message}</span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Current Password *
            </label>
            <input
              type="password"
              required
              value={passwordData.currentPassword}
              onChange={(e) => setPasswordData({ ...passwordData, currentPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
            />
          </div>
          <div>
            <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              New Password (8+ chars) *
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={passwordData.newPassword}
              onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
            />
          </div>
          <div>
            <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Confirm New Password *
            </label>
            <input
              type="password"
              required
              minLength={8}
              value={passwordData.confirmPassword}
              onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={updatingPassword}
            className="px-6 py-2.5 rounded-xl font-semibold bg-slate-900 dark:bg-brand-500 hover:bg-slate-800 dark:hover:bg-brand-600 disabled:opacity-50 text-white transition-all flex items-center gap-2"
          >
            <KeyRound className="w-4 h-4" />
            <span>{updatingPassword ? 'Updating Password...' : 'Update Admin Password'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
