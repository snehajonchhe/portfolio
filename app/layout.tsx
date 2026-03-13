import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';
import { Github, Linkedin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Muskan Jonchhe | Portfolio',
  description: 'Portfolio of Muskan Jonchhe, a Computer Engineering Student',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Instrument+Sans:ital,wght@0,400..700;1,400..700&family=DM+Mono:ital,wght@0,300..500;0,300..500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Navbar />
        <main style={{ paddingTop: '80px' }}>{children}</main>
        <footer>
          <div className="container footer-content">
            <div className="footer-info">
              <p>&copy; {new Date().getFullYear()} Muskan Jonchhe. All rights reserved.</p>
              <p style={{ fontSize: '0.8rem', marginTop: '0.4rem' }}>Based in Bhaktapur, Nepal</p>
            </div>
            <div className="footer-socials">
              <a href="https://github.com/snehajonchhe" target="_blank" rel="noreferrer" className="footer-link">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/muskan-jonchhe-3839753b6/" target="_blank" rel="noreferrer" className="footer-link">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
