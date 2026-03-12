import Link from 'next/link';
import { portfolioData } from '@/data/portfolioData';
import { MapPin, Mail, Phone, ChevronRight, Github, Linkedin, Twitter } from 'lucide-react';

export default function Home() {
  return (
    <div className="container page-transition">
      <section className="section grid-2" style={{ alignItems: 'center' }}>
        <div className="animate-slide-up">
          <span className="badge">Welcome to my portfolio</span>
          <h1 className="title">
            Hi, I'm <span className="text-gradient">{portfolioData.name}</span>
          </h1>
          <h2 className="subtitle" style={{ marginBottom: '1.5rem', color: 'var(--text-main)', fontSize: '1.5rem' }}>
            {portfolioData.role}
          </h2>
          <p className="text-muted" style={{ marginBottom: '2rem', fontSize: '1.1rem', maxWidth: '500px' }}>
            {portfolioData.description}
          </p>

          <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
            <Link href="/projects" className="btn btn-primary">
              View Work <ChevronRight size={18} />
            </Link>
            <Link href="/resume" className="btn btn-outline">
              Review Resume
            </Link>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--text-muted)' }}>
              <Mail size={18} /> <span>{portfolioData.email}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', color: 'var(--text-muted)' }}>
              <MapPin size={18} /> <span>{portfolioData.location}</span>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <a href={portfolioData.socials.github} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.6rem', borderRadius: '50%' }}>
                <Github size={20} />
              </a>
              <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.6rem', borderRadius: '50%' }}>
                <Linkedin size={20} />
              </a>
              <a href={portfolioData.socials.twitter} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.6rem', borderRadius: '50%' }}>
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
          <div className="hero-image-wrapper">
            <img
              src="https://garimabanepali.com.np/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fgarima-profile.6b67f4da.png&w=640&q=75"
              alt="Muskan Profile"
              className="hero-image"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
