import './globals.css';
import { Sora, DM_Sans } from 'next/font/google';
import { profile } from '@/lib/data';

const sora = Sora({ subsets: ['latin'], variable: '--font-sora', display: 'swap' });
const dm = DM_Sans({ subsets: ['latin'], variable: '--font-dm', display: 'swap' });

export const metadata = {
  title: `${profile.name} | ${profile.title}`,
  description: `${profile.name}: entry-level Data Analyst portfolio. SQL, Python, Power BI, Tableau and machine learning projects.`,
};

export const viewport = { themeColor: '#080B18' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${dm.variable}`}>
      <body className="font-body">
        {children}
        <noscript>
          <style>{'.rv{opacity:1!important;translate:none!important}'}</style>
        </noscript>
      </body>
    </html>
  );
}
