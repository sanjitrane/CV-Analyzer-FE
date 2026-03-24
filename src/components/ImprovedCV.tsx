import { useStoreData } from "../hooks/custom/useStoreData";
import type { CVState } from "../store/useCVStore";

type Props = {
  storeKey: keyof CVState;
};

export const ImprovedCV = ({ storeKey }: Props) => {
  const improvedCV = useStoreData(storeKey);
  if (!improvedCV) return null;

  return (
    <div className="mt-10 p-6 bg-white rounded-2xl shadow-md max-w-3xl mx-auto">
      <h2 className="text-lg font-semibold mb-4">Improved Resume</h2>
      <pre className="whitespace-pre-wrap text-sm">{improvedCV as string}</pre>
    </div>
  );
};
