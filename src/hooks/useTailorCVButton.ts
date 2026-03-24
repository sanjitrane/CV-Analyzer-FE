import axios from "axios";
import { useCVStore } from "../store/useCVStore";
import { baseURL } from "../constant";

export const useTailorCVButton = () => {
  const { parsedText, jobDescription, setTailorCVResult, setLoading, loading } =
    useCVStore();

  const handleTailorCV = async () => {
    try {
      setLoading(true);
      const res = await axios.post(`${baseURL}/tailorCV`, {
        cvText: parsedText,
        jobDescription: jobDescription,
      });
      setTailorCVResult(res.data.modifiedCV);
    } catch (err) {
      console.error(err);
      alert("Could not modify CV");
    } finally {
      setLoading(false);
    }
  };

  return {
    handleTailorCV,
    loading,
  };
};
