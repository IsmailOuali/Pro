import type { ReactNode } from 'react';

interface LegalPageProps {
  eyebrow: string;
  title: string;
  children: ReactNode;
}

export default function LegalPage({ eyebrow, title, children }: LegalPageProps) {
  return (
    <div className="bg-[#FAFAFA] min-h-screen">
      <section className="pt-48 md:pt-56 pb-12 px-6 text-center">
        <h3 className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-light text-[#9cb2c1] mb-6">{eyebrow}</h3>
        <h1 className="text-4xl md:text-6xl font-heading font-light text-[#1e2d3d] tracking-wide">{title}</h1>
      </section>
      <section className="pb-24 md:pb-32 px-6">
        <div className="max-w-3xl mx-auto space-y-12 text-[#4a6072] font-light leading-relaxed text-[15px]">
          {children}
        </div>
      </section>
    </div>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="text-xl md:text-2xl font-heading font-light text-[#1e2d3d] mb-4">{title}</h2>
      <div className="space-y-4">{children}</div>
    </div>
  );
}
