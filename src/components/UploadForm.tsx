import { useUploadForm } from "../hooks/useUploadForm";

export const UploadForm = () => {
  const { handleFileSelect, handleUpload, loading, file } = useUploadForm();
  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-white shadow-xl rounded-2xl w-full max-w-md mx-auto mt-10 ">
      <h1 className="text-xl font-semibold">Upload your CV</h1>
      <input
        type="file"
        accept=".pdf,.doc,.docx"
        onChange={(e) => handleFileSelect(e.target.files?.[0] || null)}
      />
      {file && (
        <p className="text-sm text-gray-600">
          Selected: <span className="font-medium">{file?.name}</span>
        </p>
      )}
      <button
        className="bg-blue-600 text-white px-4 py-2 rounded-xl w-full hover:bg-blue-700 disabled:bg-gray-400"
        disabled={!file || loading}
        onClick={handleUpload}
      >
        {loading ? "Uploading..." : "Upload CV"}
      </button>
    </div>
  );
};
