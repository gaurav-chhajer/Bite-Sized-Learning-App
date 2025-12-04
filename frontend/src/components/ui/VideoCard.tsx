
import FloatingQuizButton from './buttons/FloatingQuizButton';
import { VideoClip } from '../../state/types';

interface Props {
  clip: VideoClip;
}

const VideoCard = ({ clip }: Props) => (
  <section className="relative aspect-[9/16] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
    <img src={clip.thumbnail} alt={clip.title} className="h-full w-full object-cover" />
    <div className="absolute inset-y-0 right-4 flex flex-col gap-3 justify-center">
      {['', '', '', ''].map(icon => (
        <button key={icon} className="bg-black/60 rounded-full h-11 w-11 text-xl">
          {icon}
        </button>
      ))}
    </div>
    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
      <p className="text-sm text-white/80">@{clip.creator}</p>
      <h3 className="font-semibold text-lg">{clip.title}</h3>
      <p className="text-xs text-neonGreen">{clip.hashtags.map(tag => `#${tag}`).join(' ')}</p>
    </div>
    <FloatingQuizButton clipId={clip.id} />
  </section>
);

export default VideoCard;
