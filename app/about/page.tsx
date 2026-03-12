import { portfolioData } from '@/data/portfolioData';
import { User, Code, Server, BookOpen, Coffee } from 'lucide-react';

export default function About() {
    return (
        <div className="container page-transition" style={{ padding: '6rem 2rem' }}>
            <div className="animate-slide-up">
                <h1 className="title text-gradient">About Me</h1>
                <p className="subtitle" style={{ marginBottom: '3rem' }}>
                    Discover who I am, what I do, and what drives me.
                </p>

                <div className="grid-2">
                    <div className="glass-panel">
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                            <User className="text-gradient" /> Personal Bio
                        </h2>
                        <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '1rem', lineHeight: '1.8' }}>
                            Hi, I am <strong>{portfolioData.name}</strong>, a driven {portfolioData.role} currently pursuing my degree in Computer Engineering.
                        </p>
                        <p className="text-muted" style={{ fontSize: '1.1rem', marginBottom: '1rem', lineHeight: '1.8' }}>
                            I am passionate about creating software that makes a difference. My journey involves experimenting with new technologies, building practical applications, and constantly challenging myself to solve meaningful problems in innovative ways.
                        </p>
                        <p className="text-muted" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                            As a student without formal professional experience yet, I treat my personal projects, academic coursework, and hackathon participations as my proving grounds. I am eager to transition from an enthusiastic learner to an impactful professional software engineer.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gap: '1.5rem' }}>
                        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                            <div style={{ padding: '1rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', color: 'var(--primary)' }}>
                                <Code size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Frontend Enthusiast</h3>
                                <p className="text-muted" style={{ fontSize: '0.9rem' }}>Crafting beautiful, responsive, and engaging user interfaces using modern web technologies.</p>
                            </div>
                        </div>

                        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                            <div style={{ padding: '1rem', background: 'rgba(236, 72, 153, 0.1)', borderRadius: '12px', color: 'var(--accent)' }}>
                                <Server size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Backend Learner</h3>
                                <p className="text-muted" style={{ fontSize: '0.9rem' }}>Developing robust APIs and diving deep into databases to manage data efficiently.</p>
                            </div>
                        </div>

                        <div className="glass-panel" style={{ padding: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                            <div style={{ padding: '1rem', background: 'rgba(139, 92, 246, 0.1)', borderRadius: '12px', color: 'var(--secondary)' }}>
                                <BookOpen size={24} />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Lifelong Student</h3>
                                <p className="text-muted" style={{ fontSize: '0.9rem' }}>Always open to learning new paradigms, algorithms, and exploring the expansive world of tech.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
