import type { ReactNode } from 'react';
import { Card } from 'antd';

interface SettingCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  onClick?: () => void;
}

export default function SettingCard({
  icon,
  title,
  description,
  onClick,
}: SettingCardProps) {
  return (
    <Card
      hoverable
      onClick={onClick}
      className="rounded-xl border border-slate-200"
      style={{padding: '20px'}}
      // bodyStyle={{ padding: 20 }}
    >
      <div className="flex gap-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-lg text-slate-600">
          {icon}
        </div>

        <div>
          <h3 className="font-semibold text-slate-800">{title}</h3>
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        </div>
      </div>
    </Card>
  );
}
