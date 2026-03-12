import { portfolioData } from '@/data/portfolioData';
import { GraduationCap, Calendar, Award } from 'lucide-react';

export default function Education() {
    return (
        <div className="container page-transition" style={{ padding: '6rem 2rem' }}>
            <div className="animate-slide-up">
                <h1 className="title" style={{ color: 'var(--primary)' }}>Education</h1>
                <p className="subtitle" style={{ marginBottom: '4rem' }}>
                    My academic background and milestones in my engineering journey.
                </p>

                <div className="timeline">
                    {portfolioData.education.map((edu, idx) => (
                        <div key={edu.id} className="timeline-item">
                            <div className="glass-panel" style={{ padding: '2rem', marginLeft: '1rem', animationDelay: `${idx * 0.15}s` }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', marginBottom: '0.8rem' }}>
                                    <h2 style={{ fontSize: '1.3rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                                        <GraduationCap size={22} style={{ color: 'var(--primary)' }} />
                                        {edu.degree}
                                    </h2>
                                    <span className="badge" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', alignSelf: 'flex-start' }}>
                                        <Calendar size={14} /> {edu.duration}
                                    </span>
                                </div>

                                <h3 style={{ fontSize: '1.1rem', color: 'var(--primary)', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Award size={16} /> {edu.institution}
                                </h3>

                                <p className="text-muted" style={{ fontSize: '1rem', lineHeight: '1.7' }}>
                                    {edu.description}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
