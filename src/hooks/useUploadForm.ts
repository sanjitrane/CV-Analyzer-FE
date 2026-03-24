import axios from "axios";
import { useCVStore } from "../store/useCVStore";
import { baseURL } from "../constant";

export const useUploadForm = () => {
  const {
    file,
    parsedText,
    setFile,
    setParsedText,
    setLoading,
    setStep,
    loading,
    result,
  } = useCVStore();

  const handleFileSelect = (e: File | null) => {
    setFile(e);
  };

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append("cv", file);
    try {
      setLoading(true);
      const res = await axios.post(`${baseURL}/parse`, formData);
      setParsedText(res.data.text);
      //setResult(res.data.feedback);
      setStep("actions");
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  return {
    handleFileSelect,
    handleUpload,
    loading,
    result,
    file,
    parsedText,
  };
};
