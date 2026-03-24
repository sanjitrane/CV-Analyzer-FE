import { useTailorCVButton } from "../hooks/useTailorCVButton";

export const TailorCVButton = () => {
  const { loading, handleTailorCV } = useTailorCVButton();
  return (
    <button
      className="bg-teal-600 text-white px-4 py-2 rounded-xl hover:bg-teal-700"
      disabled={loading}
      onClick={handleTailorCV}
    >
      Tailor CV as per JD
    </button>
  );
};
