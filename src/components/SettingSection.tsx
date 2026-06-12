import type { ReactNode } from 'react';

interface SettingSectionProps {
  title: string;
  children: ReactNode;
}

export default function SettingSection({
  title,
  children,
}: SettingSectionProps) {
  return (
    <section className="space-y-4">
      <h2 className="text-xs font-semibold uppercase text-slate-500">
        {title}
      </h2>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {children}
      </div>
    </section>
  );
}
