'use client';

import { portfolioData } from '@/data/portfolioData';
import { Mail, MapPin, Phone, Github, Linkedin, ExternalLink, Download } from 'lucide-react';

export default function Resume() {
    return (
        <div className="container reveal" style={{ padding: '6rem 1.5rem' }}>
            <div style={{ maxWidth: '900px', margin: '0 auto' }}>

                <div className="print-hide" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <h1 className="title">Resume</h1>
                    <button className="btn btn-primary" onClick={() => window.print()}>
                        <Download size={18} /> DOWNLOAD PDF
                    </button>
                </div>

                <div className="card" style={{ padding: '4rem' }}>
                    <header style={{ textAlign: 'center', marginBottom: '3.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '3rem' }}>
                        <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>{portfolioData.name}</h1>
                        <p className="mono" style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>{portfolioData.role}</p>

                        <div className="contact-info" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '2rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            <span className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Mail size={16} /> {portfolioData.email}</span>
                            <span className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Phone size={16} /> {portfolioData.phone}</span>
                            <span className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={16} /> {portfolioData.location}</span>
                        </div>
                        <div className="header-socials" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '1.5rem', fontSize: '0.9rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
                            <span className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Github size={16} /> <a href={portfolioData.socials.github} target="_blank" rel="noreferrer" className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none' }}> GitHub</a></span>
                            <span className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Linkedin size={16} /> <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" className="contact-item" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', textDecoration: 'none' }}> LinkedIn</a></span>
                        </div>
                    </header>

                    <section style={{ marginBottom: '3.5rem' }}>
                        <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Summary</h2>
                        <p style={{ lineHeight: '1.8', color: 'var(--text-secondary)' }}>
                            Highly motivated Computer Engineering student with a strong foundation in software development and specialized interest in Natural Language Processing. Proven ability to build practical applications using modern tech stacks.
                        </p>
                    </section>

                    <section style={{ marginBottom: '3.5rem' }}>
                        <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Education</h2>
                        {portfolioData.education.map((edu) => (
                            <div key={edu.id} style={{ marginBottom: '2rem' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                                    <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>{edu.degree}</h3>
                                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>{edu.duration}</span>
                                </div>
                                <div style={{ color: 'var(--primary)', fontWeight: 600, marginBottom: '0.8rem' }}>{edu.institution}</div>
                                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{edu.description}</p>
                            </div>
                        ))}
                    </section>

                    <section style={{ marginBottom: '3.5rem' }}>
                        <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Technical Skills</h2>
                        <div className="skills-grid" style={{ display: 'grid', gridTemplateColumns: '150px 1fr', gap: '1rem' }}>
                            {Object.entries(portfolioData.skills).map(([cat, skills]) => (
                                <React.Fragment key={cat}>
                                    <div className="mono skills-cat" style={{ fontSize: '0.7rem', color: 'var(--text-muted)', paddingTop: '0.2rem' }}>{cat}</div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{skills.join(', ')}</div>
                                </React.Fragment>
                            ))}
                        </div>
                    </section>

                    <section>
                        <h2 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '0.5rem' }}>Technical Experience</h2>
                        {portfolioData.projects.slice(0, 3).map((project) => (
                            <div key={project.id} style={{ marginBottom: '2rem' }}>
                                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.4rem' }}>{project.title}</h3>
                                <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>{project.description}</p>
                                <div style={{ marginTop: '0.5rem', color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>
                                    Stack: {project.techStack.join(', ')}
                                </div>
                            </div>
                        ))}
                    </section>
                </div>
            </div>
        </div>
    );
}

import React from 'react';
