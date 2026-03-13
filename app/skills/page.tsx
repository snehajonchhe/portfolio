'use client';

import { portfolioData } from '@/data/portfolioData';
import { Code, Database, Layout, Wrench } from 'lucide-react';

export default function Skills() {
    const getIcon = (category: string) => {
        switch (category.toLowerCase()) {
            case 'languages': return <Code size={22} />;
            case 'frontend': return <Layout size={22} />;
            case 'backend': return <Database size={22} />;
            case 'tools': return <Wrench size={22} />;
            default: return <Code size={22} />;
        }
    };

    return (
        <div className="container reveal" style={{ padding: '6rem 2rem' }}>
            <h1 className="title" style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Technical Skills</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '4rem', maxWidth: '600px' }}>
                Technologies and tools I have picked up over my academic courses and personal projects.
            </p>

            <div className="grid-2">
                {Object.entries(portfolioData.skills).map(([category, skills]) => (
                    <div key={category} className="card">
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                            <div style={{ padding: '0.8rem', background: 'var(--background)', borderRadius: '12px', color: 'var(--primary)' }}>
                                {getIcon(category)}
                            </div>
                            <h2 style={{ fontSize: '1.4rem', textTransform: 'capitalize' }}>{category}</h2>
                        </div>

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                            {skills.map((skill) => (
                                <span key={skill} className="badge" style={{ fontSize: '0.9rem', padding: '0.5rem 1rem' }}>
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
