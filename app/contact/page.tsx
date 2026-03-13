'use client';

import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '@/data/portfolioData';

export default function Contact() {
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');

        // Construct Gmail compose URL for a new tab
        const recipient = portfolioData.email;
        const subject = encodeURIComponent(formData.subject);
        const body = encodeURIComponent(`${formData.message}\n\nRegards,\n${formData.fullName}\n${formData.email}`);

        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;

        // Open Gmail in a new tab
        window.open(gmailUrl, '_blank');

        // Show success state
        setTimeout(() => setStatus('success'), 1000);
    };

    if (status === 'success') {
        return (
            <div className="container reveal" style={{ padding: '8rem 2rem', textAlign: 'center' }}>
                <div style={{ maxWidth: '500px', margin: '0 auto' }} className="card">
                    <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem', color: 'var(--primary)' }}>
                        <CheckCircle2 size={64} />
                    </div>
                    <h2 className="title" style={{ fontSize: '2rem', marginBottom: '1rem' }}>Gmail Opened!</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>
                        A new tab has been opened with Gmail ready to send your message. If it didn't open (check your popup blocker), you can contact me directly at {portfolioData.email}.
                    </p>
                    <button onClick={() => { setStatus('idle'); setFormData({ fullName: '', email: '', subject: '', message: '' }); }} className="btn btn-primary">
                        SEND ANOTHER MESSAGE
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container reveal" style={{ padding: '6rem 2rem' }}>
            <div style={{ marginBottom: '4rem' }}>
                <h1 className="title" style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Get in Touch</h1>
                <p style={{ color: 'var(--text-muted)', maxWidth: '600px', fontSize: '1.1rem' }}>
                    Have a question or want to work together? Feel free to reach out using the form below or through my contact information.
                </p>
            </div>

            <div className="grid-2" style={{ alignItems: 'start' }}>
                {/* ── Contact Information ── */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    <div className="card glass-panel" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <div style={{ padding: '1rem', background: 'rgba(168, 137, 108, 0.1)', borderRadius: '12px', color: 'var(--primary)' }}>
                            <Mail size={24} />
                        </div>
                        <div>
                            <p className="mono" style={{ color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Email Me</p>
                            <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>{portfolioData.email}</p>
                        </div>
                    </div>

                    <div className="card glass-panel" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <div style={{ padding: '1rem', background: 'rgba(168, 137, 108, 0.1)', borderRadius: '12px', color: 'var(--primary)' }}>
                            <Phone size={24} />
                        </div>
                        <div>
                            <p className="mono" style={{ color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Call Me</p>
                            <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>{portfolioData.phone}</p>
                        </div>
                    </div>

                    <div className="card glass-panel" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <div style={{ padding: '1rem', background: 'rgba(168, 137, 108, 0.1)', borderRadius: '12px', color: 'var(--primary)' }}>
                            <MapPin size={24} />
                        </div>
                        <div>
                            <p className="mono" style={{ color: 'var(--text-muted)', marginBottom: '0.2rem' }}>Location</p>
                            <p style={{ fontWeight: 600, fontSize: '1.1rem' }}>{portfolioData.location}</p>
                        </div>
                    </div>
                </div>

                {/* ── Contact Form ── */}
                <div className="card">
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                            <div className="form-group">
                                <label className="mono" style={{ display: 'block', marginBottom: '0.6rem', color: 'var(--text-secondary)' }}>Full Name</label>
                                <input
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    required
                                    className="form-input"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="form-group">
                                <label className="mono" style={{ display: 'block', marginBottom: '0.6rem', color: 'var(--text-secondary)' }}>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="form-input"
                                    placeholder="john@example.com"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="mono" style={{ display: 'block', marginBottom: '0.6rem', color: 'var(--text-secondary)' }}>Subject</label>
                            <input
                                type="text"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="form-input"
                                placeholder="Project Inquiry"
                            />
                        </div>

                        <div className="form-group">
                            <label className="mono" style={{ display: 'block', marginBottom: '0.6rem', color: 'var(--text-secondary)' }}>Message</label>
                            <textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                className="form-input"
                                rows={5}
                                placeholder="Tell me about your project..."
                                style={{ resize: 'none' }}
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={status === 'submitting'}
                            style={{ width: '100%', justifyContent: 'center', height: '54px' }}
                        >
                            {status === 'submitting' ? 'PREPARING...' : (
                                <>
                                    OPEN MAIL CLIENT <Send size={18} />
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>

            <style jsx>{`
                .form-group {
                    width: 100%;
                }
                @media (max-width: 600px) {
                    .card form > div {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </div>
    );
}
