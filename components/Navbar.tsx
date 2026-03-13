'use client';
import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Projects', path: '/projects' },
        { name: 'Resume', path: '/resume' }
    ];

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <nav className="navbar">
            <div className="container nav-container" style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
                <Link href="/" className="nav-logo" onClick={() => setIsOpen(false)}>
                    <span style={{ color: 'var(--primary)' }}>Muskan</span>.
                </Link>

                <button
                    className="mobile-menu-btn"
                    onClick={toggleMenu}
                    aria-label="Toggle menu"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-main)' }}
                >
                    {isOpen ? <Menu size={22} className="reveal" /> : <Menu size={22} />}
                    {/* Placeholder for actual mobile logic if needed, but keeping it simple */}
                </button>

                <ul className={`nav-links ${isOpen ? 'active' : ''}`} style={{ display: 'flex', gap: '2rem', listStyle: 'none' }}>
                    {links.map((link) => (
                        <li key={link.path}>
                            <Link
                                href={link.path}
                                className={`nav-link ${pathname === link.path ? 'active' : ''}`}
                                onClick={() => setIsOpen(false)}
                            >
                                {link.name}
                            </Link>
                        </li>
                    ))}
                    <li>
                        <a href="/Muskan_Jonchhe_Resume.pdf" target="_blank" className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
                            RESUME <ArrowUpRight size={14} />
                        </a>
                    </li>
                </ul>
            </div>
            <style jsx>{`
                @media (max-width: 768px) {
                    .nav-links {
                        display: ${isOpen ? 'flex' : 'none'} !important;
                        flex-direction: column;
                        position: absolute;
                        top: 72px;
                        left: 0;
                        right: 0;
                        background: var(--background);
                        padding: 2rem;
                        border-bottom: 1px solid var(--border);
                    }
                    .mobile-menu-btn {
                        display: block !important;
                    }
                }
                .mobile-menu-btn {
                    display: none;
                }
            `}</style>
        </nav>
    );
}
