import axios from "axios";
import { useCVStore } from "../store/useCVStore";
import { baseURL } from "../constant";

export const useMatchButton = () => {
  const { parsedText, jobDescription, setATSResult, setLoading, loading } =
    useCVStore();

  const handleMatch = async () => {
    try {
      setLoading(true);
      const res = await axios.post(`${baseURL}/match`, {
        cvText: parsedText,
        jobDescription: jobDescription,
      });
      setATSResult(res.data);
    } catch (err) {
      console.error(err);
      alert("Matching Failed");
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    handleMatch,
  };
};
