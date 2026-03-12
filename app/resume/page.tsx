'use client';

import { portfolioData } from '@/data/portfolioData';
import { Mail, MapPin, Phone, Github, Linkedin, ExternalLink } from 'lucide-react';

export default function Resume() {
    return (
        <div className="container page-transition" style={{ padding: '6rem 1rem' }}>
            <div className="animate-slide-up">

                <div style={{ maxWidth: '800px', margin: '0 auto', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h1 className="title" style={{ marginBottom: 0, color: 'var(--primary)' }}>Resume</h1>
                    <button className="btn btn-outline" onClick={() => window.print()} style={{ cursor: 'pointer', padding: '0.6rem 1.2rem', gap: '0.5rem', display: 'flex', alignItems: 'center' }}>
                        <ExternalLink size={16} /> Print / Download PDF
                    </button>
                </div>

                <div className="glass-panel" style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem' }}>

                    <header className="resume-header">
                        <h1 style={{ fontSize: '2.2rem', margin: '0 0 0.4rem 0', fontFamily: 'var(--ff-heading)' }}>
                            {portfolioData.name}
                        </h1>
                        <h3 style={{ fontSize: '1.1rem', color: 'var(--primary)', fontWeight: 500, margin: '0 0 1.5rem 0' }}>
                            {portfolioData.role}
                        </h3>

                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Mail size={15} /> {portfolioData.email}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Phone size={15} /> {portfolioData.phone}</span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><MapPin size={15} /> {portfolioData.location}</span>
                        </div>
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', fontSize: '0.88rem', color: 'var(--text-muted)', marginTop: '0.6rem' }}>
                            <a href={portfolioData.socials.github} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Github size={15} /> GitHub</a>
                            <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Linkedin size={15} /> LinkedIn</a>
                        </div>
                    </header>

                    <section className="resume-section">
                        <h2 className="resume-section-title">Summary</h2>
                        <p style={{ lineHeight: '1.7', color: 'var(--text-muted)' }}>{portfolioData.description}</p>
                    </section>

                    <section className="resume-section">
                        <h2 className="resume-section-title">Education</h2>
                        {portfolioData.education.map((edu) => (
                            <div key={edu.id} className="resume-item">
                                <div className="resume-item-header">
                                    <span className="resume-degree">{edu.degree}</span>
                                    <span className="resume-date">{edu.duration}</span>
                                </div>
                                <div className="resume-institution" style={{ marginBottom: '0.4rem' }}>{edu.institution}</div>
                                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>{edu.description}</p>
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
                                <div style={{ fontSize: '0.88rem', color: 'var(--primary)', marginBottom: '0.4rem', fontWeight: 500 }}>
                                    Environment: {project.techStack.join(', ')}
                                </div>
                                <p style={{ fontSize: '0.92rem', color: 'var(--text-muted)' }}>{project.description}</p>
                            </div>
                        ))}
                    </section>

                </div>
            </div>
        </div>
    );
}
