'use client';

import Link from 'next/link';
import { portfolioData } from '@/data/portfolioData';
import {
  MapPin, Mail, Phone, ChevronRight, Github, Linkedin,
  Code, Database, Layout, Wrench, ArrowRight, ArrowUpRight
} from 'lucide-react';

/* Map skill names to icons */
const skillIcons: Record<string, React.ReactNode> = {
  'Python': <Code size={18} />,
  'C++': <Code size={18} />,
  'JavaScript': <Code size={18} />,
  'TypeScript': <Code size={18} />,
  'Java': <Code size={18} />,
  'React.js': <Layout size={18} />,
  'Next.js': <Layout size={18} />,
  'HTML': <Layout size={18} />,
  'CSS': <Layout size={18} />,
  'UI/UX Design': <Layout size={18} />,
  'Node.js': <Database size={18} />,
  'Express': <Database size={18} />,
  'SQL': <Database size={18} />,
  'MongoDB': <Database size={18} />,
  'Git': <Wrench size={18} />,
  'Figma': <Wrench size={18} />,
  'Docker': <Wrench size={18} />,
  'VS Code': <Wrench size={18} />,
};

/* Flatten all skills into a single list */
const allSkills = Object.values(portfolioData.skills).flat();

export default function Home() {
  return (
    <div className="container reveal" style={{ padding: '6rem 0' }}>
      <div className="bento-grid">

        {/* ── Profile Card ── */}
        <div className="card bento-profile" style={{ gridColumn: 'span 4', gridRow: 'span 2' }}>
          <div style={{ position: 'relative', width: '120px', height: '120px', margin: '0 auto 1.5rem' }}>
            <div className="initial-avatar" style={{ width: '100%', height: '100%' }}>MJ</div>
          </div>
          <h1 style={{ textAlign: 'center', fontSize: '2rem', marginBottom: '0.5rem' }}>{portfolioData.name}</h1>
          <p className="mono" style={{ textAlign: 'center', color: 'var(--primary)', marginBottom: '1.5rem' }}>{portfolioData.role}</p>
          <p style={{ textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
            {portfolioData.description}
          </p>
          <div style={{ textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <MapPin size={14} style={{ display: 'inline', marginRight: '0.4rem' }} /> {portfolioData.location}
          </div>
        </div>

        {/* ── Education Card ── */}
        <div className="card bento-education" style={{ gridColumn: 'span 8' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 className="title" style={{ fontSize: '1.5rem', margin: 0 }}>Education</h2>
            <Link href="/resume" style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              DETAILS <ArrowRight size={14} />
            </Link>
          </div>

          <div style={{ display: 'grid', gap: '1rem' }}>
            {portfolioData.education.map((edu) => (
              <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '1rem', background: 'var(--background)', borderRadius: '12px' }}>
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ padding: '0.6rem', background: '#dcfce7', borderRadius: '10px', color: '#1a6b4a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <GraduationCap size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>{edu.degree}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{edu.institution}</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="mono" style={{ fontSize: '0.7rem', display: 'block', marginBottom: '0.2rem' }}>{edu.duration}</span>
                  {edu.id === 1 && <span className="badge" style={{ fontSize: '0.65rem', background: 'var(--surface)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>IN PROGRESS</span>}
                  {edu.id === 2 && <span className="badge" style={{ fontSize: '0.65rem', background: 'var(--surface)', color: 'var(--primary)', border: '1px solid var(--primary)' }}>3.8 GPA</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Stats Box ── */}
        <div className="card bento-stats" style={{ gridColumn: 'span 4', padding: '1.5rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', height: '100%', alignItems: 'center' }}>
            <div style={{ textAlign: 'center', borderRight: '1px solid var(--border)' }}>
              <span style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary)', display: 'block', lineHeight: 1 }}>3.8</span>
              <span className="mono" style={{ fontSize: '0.75rem', marginTop: '0.5rem', display: 'block', letterSpacing: '1px' }}>GPA (+2)</span>
            </div>
            <div style={{ textAlign: 'center' }}>
              <span style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary)', display: 'block', lineHeight: 1 }}>+10</span>
              <span className="mono" style={{ fontSize: '0.75rem', marginTop: '0.5rem', display: 'block', letterSpacing: '1px' }}>PROJECTS</span>
            </div>
          </div>
        </div>

        {/* ── Skills Card ── */}
        <div className="card bento-skills" style={{ gridColumn: 'span 4' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 className="title" style={{ fontSize: '1.5rem', margin: 0 }}>Skills</h2>
            <Link href="/skills" style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600 }}>
              <ArrowRight size={18} />
            </Link>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {allSkills.slice(0, 8).map(s => (
              <span key={s} className="badge" style={{ fontSize: '0.7rem' }}>{s}</span>
            ))}
            <span className="badge" style={{ fontSize: '0.7rem', opacity: 0.5 }}>+{allSkills.length - 8} MORE</span>
          </div>
        </div>

        {/* ── Projects Preview (Expanded) ── */}
        <div className="card bento-projects" style={{ gridColumn: 'span 12' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h2 className="title" style={{ fontSize: '1.5rem', margin: 0 }}>Featured Work</h2>
            <Link href="/projects" style={{ color: 'var(--primary)', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              VIEW ALL <ArrowRight size={18} />
            </Link>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            {portfolioData.projects.slice(0, 4).map(p => (
              <div key={p.id} style={{ background: 'var(--background)', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border)' }}>
                <div style={{ aspectRatio: '16/9', overflow: 'hidden' }}>
                  <img src={p.image} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ padding: '1rem' }}>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.4rem' }}>{p.title}</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {p.techStack.slice(0, 3).map(tech => (
                      <span key={tech} className="mono" style={{ fontSize: '0.65rem', color: 'var(--primary)' }}>#{tech}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Contact Card (Expanded) ── */}
        <div className="card bento-contact" style={{ gridColumn: 'span 12', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
          <div>
            <h2 className="title" style={{ fontSize: '2.5rem', marginBottom: '0.8rem', color: 'var(--primary)' }}>Let&apos;s Work Together</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: '1.6' }}>
              Currently seeking new opportunities and collaborations. Have a project in mind or just want to say hi?
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.8rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'rgba(168, 137, 108, 0.1)', padding: '0.6rem', borderRadius: '10px', color: 'var(--primary)', display: 'flex' }}><Mail size={18} /></div>
                <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{portfolioData.email}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ background: 'rgba(168, 137, 108, 0.1)', padding: '0.6rem', borderRadius: '10px', color: 'var(--primary)', display: 'flex' }}><Phone size={18} /></div>
                <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>{portfolioData.phone}</span>
              </div>
            </div>

            <div className="divider desktop-only" style={{ height: '60px', width: '1px', background: 'var(--border)' }}></div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
              <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--text-main)' }}>
                <div style={{ background: 'rgba(168, 137, 108, 0.1)', padding: '0.6rem', borderRadius: '10px', color: 'var(--primary)', display: 'flex' }}><Linkedin size={18} /></div>
                <span style={{ fontSize: '0.95rem', fontWeight: 500 }}>LinkedIn</span>
              </a>
              <Link href="/contact" className="btn btn-primary" style={{ padding: '0.7rem 1.8rem', fontSize: '0.85rem' }}>
                GET IN TOUCH <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>

      </div>

      <style jsx>{`
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(12, 1fr);
          grid-template-rows: repeat(2, auto);
          gap: 1.5rem;
        }
        @media (max-width: 900px) {
          .bento-grid {
            grid-template-columns: 1fr;
          }
          .bento-contact {
            flex-direction: column;
            align-items: flex-start !important;
            padding: 2rem !important;
          }
          .desktop-only {
            display: none;
          }
        }
      `}</style>
    </div>
  );
}

import { GraduationCap } from 'lucide-react';
