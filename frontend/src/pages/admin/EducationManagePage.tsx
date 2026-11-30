import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, GraduationCap, Calendar, MapPin, X } from 'lucide-react';
import { AdminAPI, PortfolioAPI } from '../../services/api';
import { Education } from '../../types/portfolio';
import { ConfirmModal } from '../../components/admin/ConfirmModal';

export const EducationManagePage: React.FC = () => {
  const [educations, setEducations] = useState<Education[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEdu, setEditingEdu] = useState<Education | null>(null);

  const [formData, setFormData] = useState({
    institution: '',
    degree: '',
    fieldOfStudy: '',
    grade: '',
    startDate: '',
    endDate: '',
    expectedGraduation: '2027',
    description: '',
    location: 'Badulla, Sri Lanka',
    displayOrder: 0,
  });

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchEducation = async () => {
    setLoading(true);
    try {
      const data = await PortfolioAPI.getEducation();
      setEducations(data || []);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEducation();
  }, []);

  const openAddModal = () => {
    setEditingEdu(null);
    setFormData({
      institution: '',
      degree: 'BSc in Computer Science and Technology',
      fieldOfStudy: 'Computer Science',
      grade: '',
      startDate: '',
      endDate: '',
      expectedGraduation: '2027',
      description: '',
      location: 'Sri Lanka',
      displayOrder: 0,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (edu: Education) => {
    setEditingEdu(edu);
    setFormData({
      institution: edu.institution,
      degree: edu.degree,
      fieldOfStudy: edu.fieldOfStudy,
      grade: edu.grade || '',
      startDate: edu.startDate ? edu.startDate.split('T')[0] : '',
      endDate: edu.endDate ? edu.endDate.split('T')[0] : '',
      expectedGraduation: edu.expectedGraduation || '',
      description: edu.description || '',
      location: edu.location || '',
      displayOrder: edu.displayOrder,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      displayOrder: Number(formData.displayOrder),
      startDate: new Date(formData.startDate).toISOString(),
      endDate: formData.endDate ? new Date(formData.endDate).toISOString() : null,
    };

    try {
      if (editingEdu) {
        await AdminAPI.updateEducation(editingEdu.id, payload);
      } else {
        await AdminAPI.createEducation(payload);
      }
      setIsModalOpen(false);
      fetchEducation();
    } catch (err: any) {
      alert('Failed to save education record');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await AdminAPI.deleteEducation(deleteId);
      setDeleteId(null);
      fetchEducation();
    } catch (err: any) {
      alert('Failed to delete education record');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Education Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Manage your academic credentials, university qualifications, and graduation timeline
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-white shadow-md shadow-brand-500/25 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Education</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="p-8 text-center text-slate-500">Loading education records...</div>
        ) : educations.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-[#0E1526] rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 text-sm">
            No education records added.
          </div>
        ) : (
          educations.map((edu) => (
            <div
              key={edu.id}
              className="p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    {edu.degree}
                  </h3>
                  <span className="text-slate-400">•</span>
                  <span className="font-semibold text-brand-600 dark:text-brand-400 text-sm">
                    {edu.institution}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500 mt-1">
                  <span>Graduation: {edu.expectedGraduation || '2027'}</span>
                  {edu.location && <span>• {edu.location}</span>}
                  {edu.fieldOfStudy && <span>• Field: {edu.fieldOfStudy}</span>}
                </div>

                {edu.description && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-2 line-clamp-2 max-w-2xl">
                    {edu.description}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <button
                  onClick={() => openEditModal(edu)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-brand-500"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteId(edu.id)}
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
                {editingEdu ? 'Edit Education' : 'Add Education'}
              </h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Institution *</label>
                <input
                  type="text"
                  required
                  value={formData.institution}
                  onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                  placeholder="e.g. Uva Wellassa University"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Degree *</label>
                  <input
                    type="text"
                    required
                    value={formData.degree}
                    onChange={(e) => setFormData({ ...formData, degree: e.target.value })}
                    placeholder="BSc in Computer Science"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Field of Study</label>
                  <input
                    type="text"
                    value={formData.fieldOfStudy}
                    onChange={(e) => setFormData({ ...formData, fieldOfStudy: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Expected Grad Year</label>
                  <input
                    type="text"
                    value={formData.expectedGraduation}
                    onChange={(e) => setFormData({ ...formData, expectedGraduation: e.target.value })}
                    placeholder="2027"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Location</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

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
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Description</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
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
                  Save Record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteId}
        title="Delete Education Record"
        message="Are you sure you want to delete this education entry?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
