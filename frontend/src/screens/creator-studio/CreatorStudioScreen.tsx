
import { useState } from 'react';

const CreatorStudioScreen = () => {
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [stackClips, setStackClips] = useState<string[]>([]);

  const addTag = (tag: string) => {
    if (!tag) return;
    setTags(prev => Array.from(new Set([...prev, tag])));
  };

  const addClip = () => setStackClips(prev => [...prev, `Clip ${prev.length + 1}`]);

  return (
    <section className="space-y-6">
      <header>
        <p className="text-sm text-white/70">Creators</p>
        <h1 className="text-3xl font-bold">Creator Studio</h1>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-surface rounded-2xl p-4 border border-white/5 space-y-4">
          <h2 className="font-semibold">Upload / Record</h2>
          <button className="w-full border border-dashed border-white/30 rounded-2xl py-10 text-white/60">
            Record or Drop 30?90s clip
          </button>
          <button className="bg-neonGreen text-black font-semibold w-full py-2 rounded-full">
            Auto-generate captions
          </button>
        </div>
        <div className="bg-surface rounded-2xl p-4 border border-white/5 space-y-4">
          <h2 className="font-semibold">Stack Builder</h2>
          <input
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="Stack title"
            className="w-full bg-black/30 border border-white/10 rounded-xl px-3 py-2"
          />
          <div>
            <label className="text-xs text-white/50">Tags</label>
            <div className="flex gap-2 mt-2">
              <input
                placeholder="#Topic"
                className="flex-1 bg-black/30 border border-white/10 rounded-xl px-3 py-2"
                onKeyDown={e => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addTag((e.target as HTMLInputElement).value);
                    (e.target as HTMLInputElement).value = '';
                  }
                }}
              />
              <button className="px-4 py-2 text-sm border border-white/20 rounded-xl" onClick={() => addTag('SparkTips')}>
                +
              </button>
            </div>
            <div className="flex flex-wrap gap-2 mt-2 text-xs">
              {tags.map(tag => (
                <span key={tag} className="bg-white/10 px-3 py-1 rounded-full">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
          <div>
            <label className="text-xs text-white/50">Clips</label>
            <div className="space-y-2 mt-2">
              {stackClips.map(name => (
                <div key={name} className="bg-black/30 rounded-xl px-3 py-2 text-sm flex justify-between">
                  {name}
                  <span className="text-white/40">90s</span>
                </div>
              ))}
            </div>
            <button className="mt-2 text-sm text-neonPurple" onClick={addClip}>
              + Add clip placeholder
            </button>
          </div>
          <button className="bg-neonPurple text-black font-semibold w-full py-2 rounded-full">
            Publish Stack  Monetize
          </button>
        </div>
      </div>
    </section>
  );
};

export default CreatorStudioScreen;
