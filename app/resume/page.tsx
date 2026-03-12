'use client';

import { portfolioData } from '@/data/portfolioData';
import { Mail, MapPin, Phone, Github, Linkedin, ExternalLink } from 'lucide-react';

export default function Resume() {
    return (
        <div className="container page-transition" style={{ padding: '6rem 1rem' }}>
            <div className="animate-slide-up">

                <div style={{ maxWidth: '800px', margin: '0 auto', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 className="title text-gradient" style={{ marginBottom: 0 }}>Resume</h1>
                    <button className="btn btn-outline" onClick={() => window.print()} style={{ cursor: 'pointer', padding: '0.6rem 1.2rem', gap: '0.5rem', display: 'flex', alignItems: 'center' }}>
                        <ExternalLink size={16} /> Print/Download PDF
                    </button>
                </div>

                {/* Note: I'm adding standard inline styles instead of fully putting everything in globals.css so the resume prints well too, though it still relies on the design system */}
                <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem', background: 'var(--surface)' }}>

                    <header className="resume-header">
                        <h1 style={{ fontSize: '2.5rem', margin: '0 0 0.5rem 0', fontFamily: 'var(--ff-heading)', color: 'var(--text-main)' }}>
                            {portfolioData.name}
                        </h1>
                        <h3 style={{ fontSize: '1.2rem', color: 'var(--primary)', fontWeight: 500, margin: '0 0 1.5rem 0' }}>
                            {portfolioData.role}
                        </h3>

                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Mail size={16} /> {portfolioData.email}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Phone size={16} /> {portfolioData.phone}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={16} /> {portfolioData.location}</span>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '0.8rem' }}>
                            <a href={portfolioData.socials.github} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Github size={16} /> GitHub</a>
                            <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Linkedin size={16} /> LinkedIn</a>
                        </div>
                    </header>

                    <section className="resume-section">
                        <h2 className="resume-section-title">Summary</h2>
                        <p style={{ lineHeight: '1.6', color: 'var(--text-muted)' }}>{portfolioData.description}</p>
                    </section>

                    <section className="resume-section">
                        <h2 className="resume-section-title">Education</h2>
                        {portfolioData.education.map((edu) => (
                            <div key={edu.id} className="resume-item">
                                <div className="resume-item-header">
                                    <span className="resume-degree">{edu.degree}</span>
                                    <span className="resume-date">{edu.duration}</span>
                                </div>
                                <div className="resume-institution" style={{ marginBottom: '0.5rem' }}>{edu.institution}</div>
                                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>{edu.description}</p>
                            </div>
                        ))}
                    </section>

                    <section className="resume-section">
                        <h2 className="resume-section-title">Technical Skills</h2>
                        <div className="resume-skills-grid">
                            <span className="resume-skill-category">Languages :</span>
                            <span style={{ color: 'var(--text-muted)' }}>{portfolioData.skills.languages.join(', ')}</span>

                            <span className="resume-skill-category">Frontend :</span>
                            <span style={{ color: 'var(--text-muted)' }}>{portfolioData.skills.frontend.join(', ')}</span>

                            <span className="resume-skill-category">Backend :</span>
                            <span style={{ color: 'var(--text-muted)' }}>{portfolioData.skills.backend.join(', ')}</span>

                            <span className="resume-skill-category">Tools :</span>
                            <span style={{ color: 'var(--text-muted)' }}>{portfolioData.skills.tools.join(', ')}</span>
                        </div>
                    </section>

                    <section className="resume-section" style={{ marginBottom: 0 }}>
                        <h2 className="resume-section-title">Key Projects</h2>
                        {portfolioData.projects.map((project) => (
                            <div key={project.id} className="resume-item" style={{ marginBottom: '1.2rem' }}>
                                <div className="resume-item-header">
                                    <span className="resume-degree">{project.title}</span>
                                </div>
                                <div style={{ fontSize: '0.9rem', color: 'var(--primary)', marginBottom: '0.5rem', fontWeight: 500 }}>
                                    Environment: {project.techStack.join(', ')}
                                </div>
                                <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>{project.description}</p>
                            </div>
                        ))}
                    </section>

                </div>
            </div>
        </div>
    );
}
