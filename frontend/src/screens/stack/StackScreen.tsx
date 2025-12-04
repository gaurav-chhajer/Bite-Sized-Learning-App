
import { useParams } from 'react-router-dom';
import StackGrid from '../../components/ui/StackGrid';
import { useStacks } from '../../state/useStacks';

const StackScreen = () => {
  const { stackId } = useParams();
  const { data: stacks } = useStacks();
  const activeStack = stacks?.find(stack => stack.id === stackId) || stacks?.[0];

  if (!activeStack) return null;

  return (
    <section className="space-y-6">
      <header className="space-y-2">
        <p className="text-sm text-white/70">Stack</p>
        <h1 className="text-3xl font-bold">{activeStack.title}</h1>
        <p className="text-xs text-white/60">Curated by @{activeStack.creator}</p>
        <div className="h-2 bg-white/10 rounded-full max-w-md">
          <div className="h-full rounded-full bg-neonGreen" style={{ width: `${activeStack.progress * 100}%` }} />
        </div>
      </header>
      <StackGrid stacks={stacks || []} />
    </section>
  );
};

export default StackScreen;
