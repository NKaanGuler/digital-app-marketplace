import { Brain } from "lucide-react";

type Props = {
  score: number;
  compact?: boolean;
};

export function AIScoreBadge({ score, compact }: Props) {
  return (
    <span className="ai-badge">
      <Brain size={14} />
      {compact ? `${score}%` : `AI score ${score}%`}
    </span>
  );
}
