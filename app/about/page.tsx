import { portfolioData } from '@/data/portfolioData';
import { Shield, Sparkles, Zap } from 'lucide-react';

export default function About() {
    return (
        <div className="container reveal" style={{ padding: '6rem 2rem' }}>
            <div className="grid-2">
                <div className="card">
                    <h1 className="title" style={{ color: 'var(--primary)', marginBottom: '1.5rem' }}>About Me</h1>
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
                        I&apos;m a Computer Engineering student with a passion for building intelligent systems. 
                        My journey started with a curiosity about how things work, which led me to the world of software development and AI.
                    </p>
                    <p style={{ fontSize: '1.05rem', lineHeight: '1.7', color: 'var(--text-muted)' }}>
                        Currently focusing on Natural Language Processing and Full-Stack Development, 
                        aiming to bridge the gap between complex algorithms and user-friendly applications.
                    </p>
                </div>

                <div style={{ display: 'grid', gap: '1.5rem' }}>
                    <div className="glass-panel" style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
                        <div className="badge"><Zap size={20} /></div>
                        <div>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Fast Learner</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Quick to adapt to new technologies and paradigms.</p>
                        </div>
                    </div>
                    <div className="glass-panel" style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
                        <div className="badge"><Shield size={20} /></div>
                        <div>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Reliable</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Committed to delivering high-quality, maintainable code.</p>
                        </div>
                    </div>
                    <div className="glass-panel" style={{ display: 'flex', gap: '1.2rem', alignItems: 'center' }}>
                        <div className="badge"><Sparkles size={20} /></div>
                        <div>
                            <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>Creative</h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Finding elegant solutions to complex problems.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
