
import VideoCard from '../../components/ui/VideoCard';
import { useFeed } from '../../state/useFeed';

const FeedScreen = () => {
  const { data: clips } = useFeed();

  return (
    <section className="space-y-10">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-white/70 text-sm">Stop doomscrolling. Start smartscrolling.</p>
          <h1 className="text-3xl font-bold">Learning Feed</h1>
        </div>
        <button className="border border-white/20 rounded-full px-4 py-2 text-xs">Filters</button>
      </header>
      <div className="space-y-12">
        {clips?.map(clip => (
          <VideoCard key={clip.id} clip={clip} />
        ))}
      </div>
    </section>
  );
};

export default FeedScreen;
