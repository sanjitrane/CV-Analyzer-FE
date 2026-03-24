import { useCVStore } from "../store/useCVStore";
import { ATSScore } from "./ATSScore";
import { ImprovedCV } from "./ImprovedCV";
import { KeywordList } from "./KeywordList";
import { MockTestButton } from "./MockTestButton";
import { MockTestResult } from "./MockTestResult";
import { TailorCVButton } from "./TailorCVButton";

export const ATSResult = () => {
  const { atsResult, tailorCVResult, mockTest } = useCVStore();
  if (!atsResult) return null;
  return (
    <div className="mt-10 space-y-6 max-w-5xl mx-auto">
      <ATSScore score={atsResult.matchScore} />
      <div className="grid md:grid-cols-2 gap-6">
        <KeywordList
          title="✅ Matched Keywords"
          items={atsResult.matchedKeywords}
        />
        <KeywordList
          title="❌ Missing Keywords"
          items={atsResult.missingKeywords}
        />
        <KeywordList title="💡 Improvements" items={atsResult.improvements} />
      </div>
      <div className="flex gap-2">
        {atsResult.matchScore < 95 && <TailorCVButton />}
        <MockTestButton />
      </div>
      {tailorCVResult && <ImprovedCV storeKey={"tailorCVResult"} />}
      {mockTest && <MockTestResult />}
    </div>
  );
};
