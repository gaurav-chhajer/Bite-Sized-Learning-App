
import StatCard from '../../components/ui/StatCard';
import { useAIInsights } from '../../state/useAI';

const AIDashboardScreen = () => {
  const { data } = useAIInsights();

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm text-white/70">Spark Intelligence</p>
        <h1 className="text-3xl font-bold">AI Dashboard</h1>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Daily watch" value={`${data?.dailyWatchMinutes ?? 0}m`} description="Goal: 20m" />
        <StatCard title="Streak" value={`${data?.streak ?? 0} days`} description="Keep it alive" accent="purple" />
        <StatCard title="Weak spots" value={(data?.weakSpots.length ?? 0).toString()} description={data?.weakSpots.join(', ')} />
      </div>
      <div className="bg-surface border border-white/5 rounded-2xl p-4 space-y-3">
        <h2 className="text-lg font-semibold">Personalized Guidance</h2>
        <ul className="list-disc pl-4 text-sm text-white/80">
          {data?.weakSpots.map(spot => (
            <li key={spot}>Revisit {spot} today</li>
          ))}
        </ul>
        {data?.resumeStack && (
          <button className="bg-neonPurple text-black font-semibold px-4 py-2 rounded-full">
            Resume {data.resumeStack}
          </button>
        )}
      </div>
    </section>
  );
};

export default AIDashboardScreen;
