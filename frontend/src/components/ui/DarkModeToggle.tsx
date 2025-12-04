
import { useState } from 'react';

const DarkModeToggle = () => {
  const [mode, setMode] = useState<'deep' | 'glow'>('deep');
  return (
    <button
      onClick={() => setMode(mode === 'deep' ? 'glow' : 'deep')}
      className="text-xs border border-white/20 rounded-full px-3 py-1 flex items-center gap-2"
    >
      <span>{mode === 'deep' ? 'Deep Focus' : 'Glow Pulse'}</span>
      <span className={mode === 'deep' ? 'text-neonPurple' : 'text-neonGreen'}></span>
    </button>
  );
};

export default DarkModeToggle;
