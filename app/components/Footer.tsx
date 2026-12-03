import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-[#1a2b3d] text-white py-12 border-t border-[#344f6b]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col items-center justify-center gap-6">
          
          {/* Brand */}
          <div className="flex justify-center items-center gap-2">
            <Logo variant="light" className="h-[35px] w-auto" />
          </div>
          
          {/* Links */}
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-sm text-[#9cb2c1]">
            <Link href="/mentions-legales" className="hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white after:transition-all hover:after:w-full">
              Mentions légales
            </Link>
            <Link href="/cga" className="hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white after:transition-all hover:after:w-full">
              Conditions générales d&apos;achat (CGA)
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-white after:transition-all hover:after:w-full">
              Contact
            </Link>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-[#344f6b]/50 text-center text-xs text-[#9cb2c1] space-y-2">
          <p>PROUV — SASU au capital social de 1 000 €</p>
          <p>11 Boulevard de la Grande Thumine, 13090 Aix-en-Provence</p>
          <p className="mt-4">&copy; {new Date().getFullYear()} Prouv — Audit · Accompagnement · Conseil en Qualité Nucléaire. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}
