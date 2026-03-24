import { useCVStore, type CVState } from "../../store/useCVStore";

export const useStoreData = <K extends keyof CVState>(
  key: K,
): ReturnType<typeof useCVStore>[K] => {
  const store = useCVStore();
  return store[key];
};
