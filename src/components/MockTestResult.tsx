import { useCVStore } from "../store/useCVStore";
import { KeywordList } from "./KeywordList";

type MockTestResult = {
  theoritical: string[];
  problem: string[];
  algo: string[];
  team: string[];
  leadership: string[];
};

const keyMapping: Record<keyof MockTestResult, string> = {
  theoritical: "Theoritical",
  problem: "Problem Solving",
  algo: "DS Algorithm",
  team: "Team Player",
  leadership: "Leadership / Ownership",
};

export const MockTestResult = () => {
  const { mockTest } = useCVStore();
  if (!mockTest) return null;
  return (
    <div className="mt-10 space-y-6 max-w-5xl mx-auto">
      <h2 className="font-semibold mb-2">Mock Test</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {Object.entries(mockTest).map(([key, value]) => (
          <KeywordList
            key={key}
            title={keyMapping[key as keyof MockTestResult]}
            items={value}
          />
        ))}
      </div>
    </div>
  );
};
