import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Briefcase, Calendar, MapPin, X } from 'lucide-react';
import { AdminAPI, PortfolioAPI } from '../../services/api';
import { Experience } from '../../types/portfolio';
import { ConfirmModal } from '../../components/admin/ConfirmModal';

export const ExperienceManagePage: React.FC = () => {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExp, setEditingExp] = useState<Experience | null>(null);

  const [formData, setFormData] = useState({
    organization: '',
    position: '',
    location: '',
    employmentType: 'Full-time',
    description: '',
    responsibilities: '',
    logoUrl: '',
    startDate: '',
    endDate: '',
    isCurrent: false,
    displayOrder: 0,
  });

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchExperiences = async () => {
    setLoading(true);
    try {
      const data = await PortfolioAPI.getExperience();
      setExperiences(data || []);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExperiences();
  }, []);

  const openAddModal = () => {
    setEditingExp(null);
    setFormData({
      organization: '',
      position: '',
      location: 'Matara, Sri Lanka',
      employmentType: 'Full-time',
      description: '',
      responsibilities: '',
      logoUrl: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      displayOrder: 0,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (exp: Experience) => {
    setEditingExp(exp);
    setFormData({
      organization: exp.organization,
      position: exp.position,
      location: exp.location || '',
      employmentType: exp.employmentType,
      description: exp.description,
      responsibilities: exp.responsibilities || '',
      logoUrl: exp.logoUrl || '',
      startDate: exp.startDate ? exp.startDate.split('T')[0] : '',
      endDate: exp.endDate ? exp.endDate.split('T')[0] : '',
      isCurrent: exp.isCurrent,
      displayOrder: exp.displayOrder,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      displayOrder: Number(formData.displayOrder),
      startDate: new Date(formData.startDate).toISOString(),
      endDate: formData.isCurrent || !formData.endDate ? null : new Date(formData.endDate).toISOString(),
    };

    try {
      if (editingExp) {
        await AdminAPI.updateExperience(editingExp.id, payload);
      } else {
        await AdminAPI.createExperience(payload);
      }
      setIsModalOpen(false);
      fetchExperiences();
    } catch (err: any) {
      alert('Failed to save experience record');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await AdminAPI.deleteExperience(deleteId);
      setDeleteId(null);
      fetchExperiences();
    } catch (err: any) {
      alert('Failed to delete experience');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Experience Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Maintain your career timeline, engineering roles, and company affiliations
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-white shadow-md shadow-brand-500/25 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Experience</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading experiences...</div>
        ) : experiences.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-[#0E1526] rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 text-sm">
            No work experience records added yet. Click 'Add Experience' to create one.
          </div>
        ) : (
          experiences.map((exp) => (
            <div
              key={exp.id}
              className="p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    {exp.position}
                  </h3>
                  <span className="text-slate-400">•</span>
                  <span className="font-semibold text-brand-600 dark:text-brand-400 text-sm">
                    {exp.organization}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 mt-1">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(exp.startDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                    {' - '}
                    {exp.isCurrent ? 'Present' : exp.endDate ? new Date(exp.endDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : 'Present'}
                  </span>
                  {exp.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  )}
                  <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px]">
                    {exp.employmentType}
                  </span>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 line-clamp-2 max-w-2xl">
                  {exp.description}
                </p>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  onClick={() => openEditModal(exp)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-brand-500"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteId(exp.id)}
                  className="p-2 rounded-lg hover:bg-rose-500/10 text-slate-400 hover:text-rose-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white dark:bg-[#0E1526] rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 max-w-lg w-full my-8 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800 mb-6">
              <h3 className="font-extrabold text-lg text-slate-900 dark:text-white">
                {editingExp ? 'Edit Experience' : 'Add Experience'}
              </h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Organization *</label>
                  <input
                    type="text"
                    required
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Position *</label>
                  <input
                    type="text"
                    required
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Type</label>
                  <select
                    value={formData.employmentType}
                    onChange={(e) => setFormData({ ...formData, employmentType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  >
                    <option value="Full-time">Full-time</option>
                    <option value="Internship">Internship</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Freelance">Freelance</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Start Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">End Date</label>
                  <input
                    type="date"
                    disabled={formData.isCurrent}
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white disabled:opacity-40"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isCurrent"
                  checked={formData.isCurrent}
                  onChange={(e) => setFormData({ ...formData, isCurrent: e.target.checked })}
                  className="w-4 h-4 text-brand-500 rounded"
                />
                <label htmlFor="isCurrent" className="font-mono text-slate-700 dark:text-slate-300 cursor-pointer">
                  Currently Working Here
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-6 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl font-semibold bg-brand-500 hover:bg-brand-600 text-white"
                >
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteId}
        title="Delete Experience Record"
        message="Are you sure you want to delete this experience record?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
