import { portfolioData } from '@/data/portfolioData';
import { ExternalLink, Github, Folder } from 'lucide-react';

export default function Projects() {
    return (
        <div className="container page-transition" style={{ padding: '6rem 2rem' }}>
            <div className="animate-slide-up">
                <h1 className="title text-gradient">Projects</h1>
                <p className="subtitle" style={{ marginBottom: '4rem' }}>
                    A selection of projects that showcase my learning, creativity, and problem-solving skills.
                </p>

                <div className="grid-3">
                    {portfolioData.projects.map((project, idx) => (
                        <div key={project.id} className="glass-panel project-card animate-fade-in" style={{ animationDelay: `${idx * 0.15}s` }}>
                            <div style={{ position: 'relative', overflow: 'hidden' }}>
                                <img src={project.image} alt={project.title} className="project-img" style={{ transition: 'transform 0.5s ease' }} />
                                <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(0,0,0,0.6)', padding: '0.5rem', borderRadius: '50%', backdropFilter: 'blur(5px)' }}>
                                    <Folder size={20} color="var(--primary)" />
                                </div>
                            </div>

                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>

                                <div style={{ marginBottom: '1.5rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {project.techStack.map(tech => (
                                        <span key={tech} className="badge" style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>

                                <div style={{ display: 'flex', gap: '1rem', marginTop: 'auto', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                                    <a href={project.link} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-main)', fontSize: '0.9rem', fontWeight: 500 }}>
                                        <Github size={16} /> Code
                                    </a>
                                    <a href={project.link} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary)', fontSize: '0.9rem', fontWeight: 500 }}>
                                        <ExternalLink size={16} /> Live Demo
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
