import axios from "axios";
import { useCVStore } from "../store/useCVStore";
import { baseURL } from "../constant";

export const useImproveCV = () => {
  const { parsedText, setImprovedCV, setLoading, loading } = useCVStore();

  const handleImprove = async () => {
    try {
      setLoading(true);
      const res = await axios.post(`${baseURL}/improve`, {
        text: parsedText,
      });
      setImprovedCV(res.data.improved);
    } catch (err) {
      console.log(err);
      alert("Failed to improve CV");
    } finally {
      setLoading(false);
    }
  };

  return {
    handleImprove,
    loading,
  };
};
