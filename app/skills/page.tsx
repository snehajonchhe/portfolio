import { portfolioData } from '@/data/portfolioData';
import { Cpu, Layout, Database, Wrench } from 'lucide-react';

export default function Skills() {
    const getIcon = (category: string) => {
        switch (category) {
            case 'languages': return <Cpu size={24} />;
            case 'frontend': return <Layout size={24} />;
            case 'backend': return <Database size={24} />;
            case 'tools': return <Wrench size={24} />;
            default: return <Cpu size={24} />;
        }
    };

    const getTitle = (category: string) => {
        return category.charAt(0).toUpperCase() + category.slice(1);
    };

    return (
        <div className="container page-transition" style={{ padding: '6rem 2rem' }}>
            <div className="animate-slide-up">
                <h1 className="title text-gradient">Technical Skills</h1>
                <p className="subtitle" style={{ marginBottom: '4rem' }}>
                    Technologies and tools I have picked up over my academic courses and personal projects.
                </p>

                <div className="grid-2">
                    {Object.entries(portfolioData.skills).map(([category, skills], idx) => (
                        <div key={category} className="glass-panel" style={{ animationDelay: `${idx * 0.1}s` }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
                                <div style={{ padding: '0.8rem', background: 'rgba(99, 102, 241, 0.1)', borderRadius: '12px', color: 'var(--primary)' }}>
                                    {getIcon(category)}
                                </div>
                                <h2 style={{ fontSize: '1.5rem' }}>{getTitle(category)}</h2>
                            </div>

                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                                {skills.map((skill) => (
                                    <span key={skill} className="badge" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
