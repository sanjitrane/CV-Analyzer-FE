import { useActionSelector } from "../hooks/useActionSelector";

export const ActionSelector = () => {
  const {
    handleAction,
    handleChangeCV,
    loading,
    handleAnalysis,
    handleJobSearch,
    step,
  } = useActionSelector();
  console.log("Step:", step);
  return (
    <div className="flex flex-col items-center gap-4 mt-8">
      <h2 className="text-xl font-semibold">What would you like to do?</h2>

      <div className="flex gap-4">
        <button
          disabled={loading}
          onClick={() => handleAnalysis()}
          className="bg-teal-600 text-white px-6 py-3 rounded-xl hover:bg-teal-700"
        >
          {loading && step === "actions" ? "Analyzing..." : "Analyze CV"}
        </button>

        <button
          disabled={loading}
          onClick={() => handleAction("match")}
          className="bg-teal-600 text-white px-6 py-3 rounded-xl hover:bg-teal-700"
        >
          Match with Job Description
        </button>
        <button
          disabled={loading}
          onClick={() => handleJobSearch()}
          className="bg-teal-600 text-white px-6 py-3 rounded-xl hover:bg-teal-700"
        >
          Search Job
        </button>
        <button
          className="px-6 py-3 bg-gray-100 rounded-xl border border-gray-300 hover:border-gray-400 hover:bg-gray-500"
          disabled={loading}
          onClick={() => handleChangeCV()}
        >
          Upload New CV
        </button>
      </div>
    </div>
  );
};
