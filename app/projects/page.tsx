import { portfolioData } from '@/data/portfolioData';
import { ExternalLink, Github, Folder } from 'lucide-react';

export default function Projects() {
    return (
        <div className="container reveal" style={{ padding: '6rem 2rem' }}>
            <h1 className="title" style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Projects</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '600px' }}>
                A selection of projects that showcase my learning, creativity, and problem-solving skills.
            </p>

            <div className="grid-2" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))' }}>
                {portfolioData.projects.map((project) => (
                    <div key={project.id} className="card" style={{ display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden' }}>
                        <div style={{ position: 'relative', height: '200px', width: '100%' }}>
                            <img src={project.image} alt={project.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(255,255,255,0.9)', padding: '0.5rem', borderRadius: '8px' }}>
                                <Folder size={18} color="var(--primary)" />
                            </div>
                        </div>

                        <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{project.title}</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1 }}>{project.description}</p>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
                                {project.techStack.map(tech => (
                                    <span key={tech} className="badge" style={{ fontSize: '0.75rem' }}>{tech}</span>
                                ))}
                            </div>

                            <div style={{ display: 'flex', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
                                <a href={project.link} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600 }}>
                                    <Github size={16} /> CODE
                                </a>
                                <a href={project.link} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', fontWeight: 600, color: 'var(--primary)' }}>
                                    <ExternalLink size={16} /> DEMO
                                </a>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
