import { useJobDescription } from "../hooks/useJobDescription";

export const JobDescriptionInput = () => {
  const { jobDescription, handleJobDescription } = useJobDescription();
  return (
    <div className="py-4">
      <textarea
        className="w-full p-4 border rounded-xl min-h-[150px]"
        placeholder="Paste job description here..."
        value={jobDescription}
        onChange={(e) => handleJobDescription(e.target.value)}
      />
    </div>
  );
};
