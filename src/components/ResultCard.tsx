import { useCVStore } from "../store/useCVStore";
import { ImproveButton } from "./ImproveButton";
import { ImprovedCV } from "./ImprovedCV";
import { ResultSection } from "./ResultSection";
import { ScoreCard } from "./ScoreCard";

export const ResultCard = () => {
  const { result } = useCVStore();
  if (!result) return null;
  return (
    <div className="max-w-5xl max-auto mt-10 space-y-6">
      <ScoreCard score={result.score} />
      <div className="grid md:grid-cols-2 gap-6">
        <ResultSection title="✅ Strengths" items={result.strengths} />
        <ResultSection title="⚠️ Weaknesses" items={result.weaknesses} />
        <ResultSection title="💡 Suggestions" items={result.suggestions} />
        <ResultSection title="🔍 Missing Keywords" items={result.keywords} />
        <ResultSection
          title="🧾 Formatting Issues"
          items={result.formatIssues}
        />
        <ResultSection title="📦 Package Range" items={result.package} />
        <ResultSection title="📦 AI Tools" items={result.aiTools} />
      </div>
      <ImproveButton />
      <ImprovedCV storeKey="improvedCV" />
    </div>
  );
};
