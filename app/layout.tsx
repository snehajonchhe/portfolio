import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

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
      <body>
        <Navbar />
        <main style={{ paddingTop: '80px' }}>{children}</main>
        <footer>
          <div className="container">
            <p>&copy; {new Date().getFullYear()} Muskan Jonchhe. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
