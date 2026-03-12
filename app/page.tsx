import Link from 'next/link';
import { portfolioData } from '@/data/portfolioData';
import {
  MapPin, Mail, Phone, ChevronRight, Github, Linkedin, Twitter,
  Code, Database, Layout, Wrench, GraduationCap, ArrowRight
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
    <div className="container page-transition">
      <div className="bento-grid">

        {/* ── Profile Card ── */}
        <div className="bento-card bento-profile">
          <img
            src="https://garimabanepali.com.np/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fgarima-profile.6b67f4da.png&w=640&q=75"
            alt="Muskan Jonchhe"
            className="bento-profile-img"
          />
          <h1 className="bento-profile-name">{portfolioData.name}</h1>
          <p className="bento-profile-role">{portfolioData.role}</p>
          <p className="bento-profile-bio">{portfolioData.description}</p>

          <div className="bento-profile-actions">
            <Link href="/resume" className="btn btn-primary" style={{ fontSize: '0.82rem', padding: '0.55rem 1.1rem' }}>
              View Resume
            </Link>
            <Link href="/projects" className="btn btn-outline" style={{ fontSize: '0.82rem', padding: '0.55rem 1.1rem' }}>
              My Projects
            </Link>
          </div>

          <div className="bento-socials">
            <a href={portfolioData.socials.github} target="_blank" rel="noreferrer" className="bento-social-icon" aria-label="GitHub">
              <Github size={16} />
            </a>
            <a href={portfolioData.socials.linkedin} target="_blank" rel="noreferrer" className="bento-social-icon" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
            {/* <a href={portfolioData.socials.twitter} target="_blank" rel="noreferrer" className="bento-social-icon" aria-label="Twitter">
              <Twitter size={16} />
            </a> */}
          </div>
        </div>

        {/* ── Education Card ── */}
        <div className="bento-card bento-education">
          <div className="bento-card-header">
            <h2 className="bento-card-title">Education</h2>
            <Link href="/education" className="bento-card-link">
              Details <ArrowRight size={14} />
            </Link>
          </div>

          <div className="bento-edu-list">
            {portfolioData.education.slice(0, 3).map((edu) => (
              <div key={edu.id} className="bento-edu-item">
                <span className="bento-edu-date">{edu.duration.split(' - ')[0]}–{edu.duration.split(' - ')[1] || 'Present'}</span>
                <div className="bento-edu-info">
                  <h4>{edu.degree}</h4>
                  <p>{edu.institution}</p>
                </div>
              </div>
            ))}
          </div>
        </div>



        {/* ── Projects Card ── */}
        <div className="bento-card bento-projects">
          <div className="bento-card-header">
            <h2 className="bento-card-title">Recent Projects</h2>
            <Link href="/projects" className="bento-card-link">
              All Projects <ArrowRight size={14} />
            </Link>
          </div>

          <div className="bento-project-list">
            {portfolioData.projects.slice(0, 4).map((project) => (
              <div key={project.id} className="bento-project-thumb">
                <img src={project.image} alt={project.title} />
                <span className="bento-project-label">{project.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Stats Card ── */}
        <div className="bento-card bento-stats">
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-value">+3</span>
              <span className="stat-label">Years Study</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">+12</span>
              <span className="stat-label">Projects</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">+15</span>
              <span className="stat-label">Skills</span>
            </div>
            <div className="stat-item">
              <span className="stat-value">3.8</span>
              <span className="stat-label">GPA Score (+2)</span>
            </div>
          </div>
        </div>

        {/* ── Skills Card ── */}
        <div className="bento-card bento-skills">
          <div className="bento-card-header">
            <h2 className="bento-card-title">My Skills</h2>
            <Link href="/skills" className="bento-card-link">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="bento-skills-grid">
            {allSkills.map((skill) => (
              <div key={skill} className="bento-skill-item">
                <div className="bento-skill-icon">
                  {skillIcons[skill] || <Code size={18} />}
                </div>
                <span className="bento-skill-name">{skill}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Contact Card ── */}
        <div className="bento-card bento-contact">
          <div className="bento-contact-marquee">
            Available for Opportunities · Open to Collaborate
          </div>

          <h2 className="bento-contact-heading">
            Let&apos;s 👋<br />Work Together
          </h2>

          <div className="bento-contact-details">
            <div className="bento-contact-item">
              <Mail size={15} />
              <span>{portfolioData.email}</span>
            </div>
            <div className="bento-contact-item">
              <Phone size={15} />
              <span>{portfolioData.phone}</span>
            </div>
            <div className="bento-contact-item">
              <MapPin size={15} />
              <span>{portfolioData.location}</span>
            </div>
          </div>

          <div className="bento-contact-cta">
            <a href={`mailto:${portfolioData.email}`} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Get In Touch <ChevronRight size={16} />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
