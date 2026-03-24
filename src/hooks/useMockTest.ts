import axios from "axios";
import { useCVStore } from "../store/useCVStore";
import { baseURL } from "../constant";

export const useMockTest = () => {
  const { jobDescription, loading, setLoading, setMockTestResult } =
    useCVStore();

  const handleMockTest = async () => {
    try {
      setLoading(true);
      const res = await axios.post(`${baseURL}/mockTest`, {
        jobDescription,
      });
      setMockTestResult(res.data);
    } catch (err) {
      console.error(err);
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    handleMockTest,
  };
};
