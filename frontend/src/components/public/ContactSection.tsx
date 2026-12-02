import React, { useState } from 'react';
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Github, Linkedin } from 'lucide-react';
import { SectionHeading } from '../common/SectionHeading';
import { Reveal } from '../common/Reveal';
import { PortfolioAPI } from '../../services/api';
import { Profile } from '../../types/portfolio';

interface ContactSectionProps {
  profile?: Profile | null;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ profile }) => {
  const [formData, setFormData] = useState({
    senderName: '',
    senderEmail: '',
    subject: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(null);
    setError(null);

    try {
      const response = await PortfolioAPI.sendMessage(formData);
      setSuccess(response.message || 'Your message has been sent successfully!');
      setFormData({ senderName: '', senderEmail: '', subject: '', message: '' });
    } catch (err: any) {
      const msg =
        err.response?.data?.errors?.[0]?.message ||
        err.response?.data?.message ||
        'Failed to send message. Please try again.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const email = profile?.email || 'nusarabiz@gmail.com';
  const location = profile?.location || 'Matara, Sri Lanka';
  const github = profile?.githubUrl || 'https://github.com/TDNusara';
  const rawLinkedin = profile?.linkedinUrl || 'https://www.linkedin.com/in/nusara-nuwanupul';
  const linkedin = rawLinkedin.startsWith('http') ? rawLinkedin : `https://${rawLinkedin}`;

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="LET'S CONNECT"
          title="Get In Touch"
          subtitle="Hiring for a Full-Stack Developer or Software Engineering role? Feel free to reach out to discuss opportunities or technical collaborations."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-5xl mx-auto">
          {/* Left: Contact Info Cards */}
          <Reveal direction="right" delay={80} className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 shadow-sm hover:border-brand-500/40 transition-all duration-300">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Contact Information
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                Actively seeking Full-Stack Development and Software Engineering roles (remote, hybrid, or onsite). Open to interviews, internships, and engineering collaborations.
              </p>

              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${email}`}
                  className="flex items-center gap-3 text-slate-600 dark:text-slate-300 hover:text-brand-500 transition-colors"
                >
                  <div className="p-2.5 rounded-xl bg-brand-500/10 text-brand-500 border border-brand-500/20">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block">Email</span>
                    <span className="font-medium text-xs sm:text-sm">{email}</span>
                  </div>
                </a>

                <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
                  <div className="p-2.5 rounded-xl bg-accent-purple/10 text-accent-purple border border-accent-purple/20">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-slate-400 block">Location</span>
                    <span className="font-medium text-xs sm:text-sm">{location}</span>
                  </div>
                </div>
              </div>

              {/* Social profiles */}
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-mono text-slate-400 block mb-3">Professional Profiles:</span>
                <div className="flex items-center gap-3">
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:text-brand-500 text-slate-700 dark:text-slate-300 transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-brand-500/50 hover:text-brand-500 text-slate-700 dark:text-slate-300 transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Interactive Contact Form */}
          <Reveal direction="left" delay={160} className="lg:col-span-7">
            <div className="p-8 rounded-3xl bg-white dark:bg-[#0E1526] border border-slate-200 dark:border-slate-800 shadow-sm">
              <form onSubmit={handleSubmit} className="space-y-5">
                {success && (
                  <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm flex items-center gap-2.5">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>{success}</span>
                  </div>
                )}

                {error && (
                  <div className="p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs sm:text-sm flex items-center gap-2.5">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="senderName"
                      required
                      value={formData.senderName}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="senderEmail"
                      required
                      value={formData.senderEmail}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Software Engineering Role / Full-Stack Opportunity / Inquiry"
                    className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-all"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Type your message here..."
                    className="w-full px-4 py-3 rounded-xl text-sm bg-slate-50 dark:bg-[#070A12] border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-brand-500 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold text-sm bg-brand-500 hover:bg-brand-600 disabled:opacity-50 text-white shadow-lg shadow-brand-500/25 transition-all flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <span>Sending Message...</span>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
