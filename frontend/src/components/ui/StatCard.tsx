
interface Props {
  title: string;
  value: string;
  description?: string;
  accent?: 'green' | 'purple';
}

const StatCard = ({ title, value, description, accent = 'green' }: Props) => (
  <div className="bg-surface rounded-2xl p-4 border border-white/5">
    <p className="text-xs uppercase tracking-wide text-white/60">{title}</p>
    <p className={`text-3xl font-bold ${accent === 'green' ? 'text-neonGreen' : 'text-neonPurple'}`}>
      {value}
    </p>
    {description && <p className="text-xs text-white/70">{description}</p>}
  </div>
);

export default StatCard;
