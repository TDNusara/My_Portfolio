import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Trophy, Calendar, ExternalLink, X } from 'lucide-react';
import { AdminAPI, PortfolioAPI } from '../../services/api';
import { Achievement } from '../../types/portfolio';
import { ConfirmModal } from '../../components/admin/ConfirmModal';

export const AchievementsManagePage: React.FC = () => {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAch, setEditingAch] = useState<Achievement | null>(null);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Karate',
    dateAchieved: '',
    description: '',
    evidenceUrl: '',
    displayOrder: 0,
  });

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const categories = ['Karate', 'Sports', 'Academic', 'Leadership', 'Competitions', 'Awards'];

  const fetchAchievements = async () => {
    setLoading(true);
    try {
      const data = await PortfolioAPI.getAchievements();
      setAchievements(data || []);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAchievements();
  }, []);

  const openAddModal = () => {
    setEditingAch(null);
    setFormData({
      title: '',
      category: 'Karate',
      dateAchieved: '',
      description: '',
      evidenceUrl: '',
      displayOrder: 0,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (ach: Achievement) => {
    setEditingAch(ach);
    setFormData({
      title: ach.title,
      category: ach.category,
      dateAchieved: ach.dateAchieved ? ach.dateAchieved.split('T')[0] : '',
      description: ach.description,
      evidenceUrl: ach.evidenceUrl || '',
      displayOrder: ach.displayOrder,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      displayOrder: Number(formData.displayOrder),
      dateAchieved: new Date(formData.dateAchieved).toISOString(),
    };

    try {
      if (editingAch) {
        await AdminAPI.updateAchievement(editingAch.id, payload);
      } else {
        await AdminAPI.createAchievement(payload);
      }
      setIsModalOpen(false);
      fetchAchievements();
    } catch (err: any) {
      alert('Failed to save achievement');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await AdminAPI.deleteAchievement(deleteId);
      setDeleteId(null);
      fetchAchievements();
    } catch (err: any) {
      alert('Failed to delete achievement');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Achievements & Honors
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Showcase Karate tournament accolades, sports achievements, and academic awards
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-white shadow-md shadow-brand-500/25 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Achievement</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <div className="p-8 text-center text-slate-500 col-span-2">Loading achievements...</div>
        ) : achievements.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-[#0E1526] rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 text-sm col-span-2">
            No achievements added yet.
          </div>
        ) : (
          achievements.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono text-brand-500 bg-brand-500/10 border border-brand-500/20">
                    {item.category === 'Karate' ? '🥋 Karate' : item.category}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {new Date(item.dateAchieved).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                  </span>
                </div>

                <h3 className="font-bold text-slate-900 dark:text-white text-base mt-2">
                  {item.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(item)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-brand-500"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteId(item.id)}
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
                {editingAch ? 'Edit Achievement' : 'Add Achievement'}
              </h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Title *</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. Karate Regional Championship Gold Medal"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Category *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Date Achieved *</label>
                  <input
                    type="date"
                    required
                    value={formData.dateAchieved}
                    onChange={(e) => setFormData({ ...formData, dateAchieved: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Description *</label>
                <textarea
                  required
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Details of the achievement, competition, or merit..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Evidence / Certificate URL</label>
                <input
                  type="text"
                  value={formData.evidenceUrl}
                  onChange={(e) => setFormData({ ...formData, evidenceUrl: e.target.value })}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                />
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
                  Save Achievement
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteId}
        title="Delete Achievement"
        message="Are you sure you want to delete this achievement record?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
