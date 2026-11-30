import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Award, Calendar, ExternalLink, X } from 'lucide-react';
import { AdminAPI, PortfolioAPI } from '../../services/api';
import { Certification } from '../../types/portfolio';
import { ConfirmModal } from '../../components/admin/ConfirmModal';

export const CertificationsManagePage: React.FC = () => {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<Certification | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    issuingOrg: '',
    issueDate: '',
    expiryDate: '',
    credentialId: '',
    credentialUrl: '',
    certificateUrl: '',
    displayOrder: 0,
  });

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchCertifications = async () => {
    setLoading(true);
    try {
      const data = await PortfolioAPI.getCertifications();
      setCertifications(data || []);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCertifications();
  }, []);

  const openAddModal = () => {
    setEditingCert(null);
    setFormData({
      name: '',
      issuingOrg: '',
      issueDate: '',
      expiryDate: '',
      credentialId: '',
      credentialUrl: '',
      certificateUrl: '',
      displayOrder: 0,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (cert: Certification) => {
    setEditingCert(cert);
    setFormData({
      name: cert.name,
      issuingOrg: cert.issuingOrg,
      issueDate: cert.issueDate ? cert.issueDate.split('T')[0] : '',
      expiryDate: cert.expiryDate ? cert.expiryDate.split('T')[0] : '',
      credentialId: cert.credentialId || '',
      credentialUrl: cert.credentialUrl || '',
      certificateUrl: cert.certificateUrl || '',
      displayOrder: cert.displayOrder,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...formData,
      displayOrder: Number(formData.displayOrder),
      issueDate: new Date(formData.issueDate).toISOString(),
      expiryDate: formData.expiryDate ? new Date(formData.expiryDate).toISOString() : null,
    };

    try {
      if (editingCert) {
        await AdminAPI.updateCertification(editingCert.id, payload);
      } else {
        await AdminAPI.createCertification(payload);
      }
      setIsModalOpen(false);
      fetchCertifications();
    } catch (err: any) {
      alert('Failed to save certification');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await AdminAPI.deleteCertification(deleteId);
      setDeleteId(null);
      fetchCertifications();
    } catch (err: any) {
      alert('Failed to delete certification');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Certifications Management
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Display your professional certificates, badges, and verification links
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-brand-500 hover:bg-brand-600 text-white shadow-md shadow-brand-500/25 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Certificate</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {loading ? (
          <div className="p-8 text-center text-slate-500 col-span-2">Loading certificates...</div>
        ) : certifications.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-[#0E1526] rounded-2xl border border-slate-200 dark:border-slate-800 text-slate-500 text-sm col-span-2">
            No certifications added yet. Click 'Add Certificate' to upload your credentials.
          </div>
        ) : (
          certifications.map((cert) => (
            <div
              key={cert.id}
              className="p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 shadow-sm"
            >
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base">
                  {cert.name}
                </h3>
                <p className="text-xs font-semibold text-brand-600 dark:text-brand-400 mt-0.5">
                  {cert.issuingOrg}
                </p>

                <div className="flex items-center gap-2 text-xs font-mono text-slate-400 mt-2">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>
                    {new Date(cert.issueDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}
                  </span>
                  {cert.credentialId && <span>• ID: {cert.credentialId}</span>}
                </div>

                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-brand-500 font-mono mt-2"
                  >
                    <span>View Credential</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(cert)}
                  className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-brand-500"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setDeleteId(cert.id)}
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
                {editingCert ? 'Edit Certificate' : 'Add Certificate'}
              </h3>
              <button onClick={() => setIsModalOpen(false)}>
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Certificate Name *</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. AWS Certified Developer"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Issuing Organization *</label>
                <input
                  type="text"
                  required
                  value={formData.issuingOrg}
                  onChange={(e) => setFormData({ ...formData, issuingOrg: e.target.value })}
                  placeholder="e.g. Amazon Web Services, Coursera"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Issue Date *</label>
                  <input
                    type="date"
                    required
                    value={formData.issueDate}
                    onChange={(e) => setFormData({ ...formData, issueDate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Credential ID</label>
                  <input
                    type="text"
                    value={formData.credentialId}
                    onChange={(e) => setFormData({ ...formData, credentialId: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">Credential URL</label>
                <input
                  type="text"
                  value={formData.credentialUrl}
                  onChange={(e) => setFormData({ ...formData, credentialUrl: e.target.value })}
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
                  Save Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteId}
        title="Delete Certification"
        message="Are you sure you want to delete this certification?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
