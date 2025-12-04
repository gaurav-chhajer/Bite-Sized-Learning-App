
import { useState } from 'react';
import { useQuiz } from '../../../state/useQuiz';

const FloatingQuizButton = ({ clipId }: { clipId: string }) => {
  const [visible, setVisible] = useState(true);
  const quizMutation = useQuiz();

  if (!visible) return null;

  return (
    <button
      className="absolute bottom-6 right-6 bg-neonGreen text-black font-semibold px-4 py-2 rounded-full shadow-lg"
      onClick={() => {
        quizMutation.mutate(clipId);
        setVisible(false);
      }}
    >
       Quiz Me
    </button>
  );
};

export default FloatingQuizButton;
