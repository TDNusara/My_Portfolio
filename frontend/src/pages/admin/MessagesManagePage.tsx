import React, { useState, useEffect } from 'react';
import { Mail, CheckCircle2, Trash2, Calendar, User, Search, RefreshCw, MailOpen } from 'lucide-react';
import { AdminAPI } from '../../services/api';
import { ConfirmModal } from '../../components/admin/ConfirmModal';

export const MessagesManagePage: React.FC = () => {
  const [messages, setMessages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterUnreadOnly, setFilterUnreadOnly] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const data = await AdminAPI.getMessages(filterUnreadOnly ? { isRead: false } : undefined);
      setMessages(data || []);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, [filterUnreadOnly]);

  const toggleReadStatus = async (id: string, currentStatus: boolean) => {
    try {
      await AdminAPI.markMessageRead(id, !currentStatus);
      fetchMessages();
    } catch (err: any) {
      alert('Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      await AdminAPI.deleteMessage(deleteId);
      setDeleteId(null);
      fetchMessages();
    } catch (err: any) {
      alert('Failed to delete message');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white">
            Visitor Messages Inbox
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Inquiries and connection messages submitted via your portfolio contact form
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setFilterUnreadOnly(!filterUnreadOnly)}
            className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-colors ${
              filterUnreadOnly
                ? 'bg-brand-500 text-white'
                : 'bg-white dark:bg-[#0E1526] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {filterUnreadOnly ? 'Showing Unread Only' : 'Show All Messages'}
          </button>

          <button
            onClick={fetchMessages}
            className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1526] text-slate-600 dark:text-slate-300 hover:text-brand-500"
            title="Refresh"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="p-12 text-center text-slate-500">Loading messages...</div>
        ) : messages.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-[#0E1526] rounded-3xl border border-slate-200 dark:border-slate-800 text-slate-500 text-sm">
            No messages found. Any messages sent through the portfolio contact form will appear here.
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`p-6 rounded-3xl bg-white dark:bg-[#0E1526] border transition-all ${
                !msg.isRead
                  ? 'border-brand-500/50 shadow-md shadow-brand-500/5'
                  : 'border-slate-200 dark:border-slate-800 opacity-90'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100 dark:border-slate-800/80 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-brand-500/10 text-brand-500 flex items-center justify-center font-bold text-xs shrink-0">
                    {msg.senderName.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white">
                      {msg.senderName}
                    </h3>
                    <a
                      href={`mailto:${msg.senderEmail}`}
                      className="text-xs text-brand-600 dark:text-brand-400 hover:underline"
                    >
                      {msg.senderEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3 text-xs font-mono text-slate-400 self-start sm:self-auto">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {new Date(msg.createdAt).toLocaleString(undefined, {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </span>
                  {!msg.isRead && (
                    <span className="px-2 py-0.5 rounded-full bg-brand-500 text-white text-[10px] font-bold">
                      NEW
                    </span>
                  )}
                </div>
              </div>

              <div className="mb-4">
                <span className="text-xs font-mono font-semibold text-slate-500 block mb-1">
                  Subject: {msg.subject}
                </span>
                <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-[#070A12] p-4 rounded-2xl border border-slate-100 dark:border-slate-800/60">
                  {msg.message}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 text-xs">
                <a
                  href={`mailto:${msg.senderEmail}?subject=Re: ${encodeURIComponent(msg.subject)}`}
                  className="px-3.5 py-1.5 rounded-xl font-medium bg-brand-500/10 hover:bg-brand-500/20 text-brand-600 dark:text-brand-400 transition-colors"
                >
                  Reply via Email
                </a>

                <button
                  onClick={() => toggleReadStatus(msg.id, msg.isRead)}
                  className="px-3.5 py-1.5 rounded-xl font-medium bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 transition-colors"
                >
                  {msg.isRead ? 'Mark as Unread' : 'Mark as Read'}
                </button>

                <button
                  onClick={() => setDeleteId(msg.id)}
                  className="p-2 rounded-xl hover:bg-rose-500/10 text-slate-400 hover:text-rose-500 transition-colors"
                  title="Delete message"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmModal
        isOpen={!!deleteId}
        title="Delete Message"
        message="Are you sure you want to permanently delete this message?"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
};
