import type { Metadata } from 'next';
import './globals.css';
import { Inter, Montserrat } from "next/font/google";
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import PageLoader from './components/PageLoader';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-heading', weight: ['300', '400', '500', '600', '700'] });

export const metadata: Metadata = {
  title: "Prouv - Audit - Accompagnement - Conseil en Qualité Nucléaire",
  description: "Cabinet de conseil spécialisé dans le domaine de la qualité pour le secteur du Nucléaire.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${inter.variable} ${montserrat.variable} light`} style={{ colorScheme: 'light' }} suppressHydrationWarning>
      <body className="font-sans antialiased bg-[#FAFAFA] text-[#1e2d3d] flex flex-col min-h-screen" suppressHydrationWarning>
        <PageLoader />
        <Header />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
