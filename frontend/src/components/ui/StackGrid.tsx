
import { StackSummary } from '../../state/types';

interface Props {
  stacks: StackSummary[];
}

const StackGrid = ({ stacks }: Props) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
    {stacks.map(stack => (
      <div key={stack.id} className="bg-surface rounded-2xl p-4 border border-white/5">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold">{stack.title}</h3>
          <span className="text-xs text-white/60">{Math.round(stack.progress * 100)}%</span>
        </div>
        <div className="h-2 bg-white/10 rounded-full mb-3">
          <div className="h-full rounded-full bg-neonPurple" style={{ width: `${stack.progress * 100}%` }} />
        </div>
        <p className="text-xs text-white/70">
          {stack.clips - stack.locked} unlocked  {stack.locked} locked  @{stack.creator}
        </p>
      </div>
    ))}
  </div>
);

export default StackGrid;
