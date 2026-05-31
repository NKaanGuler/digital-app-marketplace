import { Brain, Sparkles } from "lucide-react";

type Props = {
  score: number;
  insight: string;
};

export function AIInsightCard({ score, insight }: Props) {
  return (
    <div className="ai-insight-card">
      <div className="ai-insight-header">
        <Sparkles size={18} className="ai-insight-sparkle" />
        <h3>Why AI recommends this</h3>
        <span className="ai-insight-score">{score}% match</span>
      </div>
      <p>{insight}</p>
      <div className="ai-insight-footer">
        <Brain size={14} />
        <span>Powered by marketplace intelligence</span>
      </div>
    </div>
  );
}
