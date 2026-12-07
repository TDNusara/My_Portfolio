import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Calendar, ExternalLink, X, Upload, FileText, AlertCircle } from 'lucide-react';
import { AdminAPI, PortfolioAPI } from '../../services/api';
import { Certification } from '../../types/portfolio';
import { ConfirmModal } from '../../components/admin/ConfirmModal';
import { PdfThumbnail, getCertificationThumbnailEndpoint } from '../../components/common/PdfThumbnail';
import { getCertificateUrlInfo } from '../../utils/certificateUrl';

export const CertificationsManagePage: React.FC = () => {
  const [certifications, setCertifications] = useState<Certification[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCert, setEditingCert] = useState<Certification | null>(null);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [failedThumbs, setFailedThumbs] = useState<Record<string, boolean>>({});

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
    setErrorMsg(null);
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
    setErrorMsg(null);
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

  const handleCertificateUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadingFile(true);
      setErrorMsg(null);
      try {
        const result = await AdminAPI.uploadImage(e.target.files[0]);
        setFormData((prev) => ({ ...prev, certificateUrl: result.url }));
      } catch (err: any) {
        setErrorMsg(err.response?.data?.message || 'Failed to upload certificate file.');
      } finally {
        setUploadingFile(false);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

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
      const msg =
        err.response?.data?.errors?.[0]?.message ||
        err.response?.data?.message ||
        'Failed to save certification. Please check your inputs.';
      setErrorMsg(msg);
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
            Add course certificates, upload certificate images or PDFs, and attach verification links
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
            No certifications added yet. Click 'Add Certificate' to add your course certificates.
          </div>
        ) : (
          certifications.map((cert) => {
            const urlInfo = getCertificateUrlInfo(cert.certificateUrl);
            const showThumb = Boolean(urlInfo?.thumbnailUrl && !failedThumbs[cert.id]);

            return (
              <div
                key={cert.id}
                className="p-5 rounded-2xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 flex items-start justify-between gap-4 shadow-sm"
              >
                <div className="min-w-0 flex-1">
                  {urlInfo?.kind === 'pdf' ? (
                    <div className="w-full h-32 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 mb-3">
                      <PdfThumbnail
                        certId={cert.id}
                        certificateUrl={cert.certificateUrl}
                        alt={cert.name}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ) : urlInfo?.kind === 'google-drive' ? (
                    !failedThumbs[cert.id] ? (
                      <img
                        src={getCertificationThumbnailEndpoint(cert.id)}
                        alt={cert.name}
                        onError={() => setFailedThumbs((prev) => ({ ...prev, [cert.id]: true }))}
                        className="w-full h-32 object-cover object-top rounded-xl border border-slate-200 dark:border-slate-800 mb-3"
                      />
                    ) : (
                      <div className="w-full h-32 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 mb-3">
                        <PdfThumbnail
                          certId={cert.id}
                          certificateUrl={cert.certificateUrl}
                          alt={cert.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    )
                  ) : showThumb && urlInfo?.thumbnailUrl ? (
                    <img
                      src={urlInfo.thumbnailUrl}
                      alt={cert.name}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedThumbs((prev) => ({ ...prev, [cert.id]: true }))}
                      className="w-full h-32 object-cover object-top rounded-xl border border-slate-200 dark:border-slate-800 mb-3"
                    />
                  ) : null}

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

                  <div className="flex flex-wrap items-center gap-4 mt-2">
                    {urlInfo && (
                      <a
                        href={urlInfo.openUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-emerald-500 font-mono hover:underline"
                      >
                        <FileText className="w-3 h-3" />
                        <span>View Certificate</span>
                      </a>
                    )}
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs text-brand-500 font-mono hover:underline"
                      >
                        <span>Verify Link</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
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
            );
          })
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

            {errorMsg && (
              <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Certificate / Course Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Full-Stack Web Development / Java Programming"
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Issuing Organization / Platform *
                </label>
                <input
                  type="text"
                  required
                  value={formData.issuingOrg}
                  onChange={(e) => setFormData({ ...formData, issuingOrg: e.target.value })}
                  placeholder="e.g. Coursera, Udemy, University of Moratuwa, AWS"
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
                    placeholder="Optional"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>

              <div>
                <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Credential Verification URL
                </label>
                <input
                  type="text"
                  value={formData.credentialUrl}
                  onChange={(e) => setFormData({ ...formData, credentialUrl: e.target.value })}
                  placeholder="https://coursera.org/verify/..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              {/* Certificate Link / Image / PDF Upload */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Certificate URL (Website / Drive / File)
                  </label>
                  <input
                    type="text"
                    value={formData.certificateUrl}
                    onChange={(e) => setFormData({ ...formData, certificateUrl: e.target.value })}
                    placeholder="https://coursera.org/... or Drive link"
                    className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block font-mono font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Upload Image or PDF
                  </label>
                  <label className="flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-dashed border-slate-300 dark:border-slate-700 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-700/80 transition-colors">
                    <Upload className="w-4 h-4 text-brand-500" />
                    <span className="font-mono text-xs">
                      {uploadingFile ? 'Uploading...' : 'Choose image / PDF'}
                    </span>
                    <input
                      type="file"
                      accept="image/*,application/pdf"
                      onChange={handleCertificateUpload}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                Supports online certificate website links (Coursera, Udemy, Credly, etc.), Google Drive links (set to &ldquo;Anyone with the link&rdquo;), or direct image/PDF uploads.
              </p>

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
