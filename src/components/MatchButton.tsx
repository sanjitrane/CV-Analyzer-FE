import { useMatchButton } from "../hooks/useMatchButton";

export const MatchButton = () => {
  const { loading, handleMatch } = useMatchButton();
  return (
    <button
      className="bg-teal-600 text-white px-4 py-2 rounded-xl hover:bg-teal-700"
      disabled={loading}
      onClick={handleMatch}
    >
      {loading ? "Matching..." : "Start Match"}
    </button>
  );
};
