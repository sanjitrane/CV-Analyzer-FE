import { useImproveCV } from "../hooks/useImproveCV";

export const ImproveButton = () => {
  const { handleImprove, loading } = useImproveCV();
  return (
    <button
      className="bg-teal-600 text-white px-4 py-2 rounded-xl hover:bg-teal-700 disabled:bg-gray-400"
      disabled={loading}
      onClick={handleImprove}
    >
      {loading ? "Improving..." : "Improve Resume"}
    </button>
  );
};
