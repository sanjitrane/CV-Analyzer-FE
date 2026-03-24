import axios from "axios";
import { useCVStore, type Step } from "../store/useCVStore";
import { baseURL } from "../constant";

export const useActionSelector = () => {
  const {
    setStep,
    step,
    reset,
    parsedText,
    loading,
    setLoading,
    setResult,
    setJobList,
  } = useCVStore();

  const handleAnalysis = async () => {
    try {
      setLoading(true);
      setStep("actions");
      const res = await axios.post(`${baseURL}/analyze`, {
        text: parsedText,
      });
      setResult(res.data.feedback);
      setStep("analysis");
    } catch (err) {
      console.error(err);
      alert("Analysis failed");
    } finally {
      setLoading(false);
    }
  };

  const handleJobSearch = async () => {
    try {
      setLoading(true);
      setStep("actions");
      const res = await axios.post(`${baseURL}/jobSearch`, {
        cvText: parsedText,
      });
      console.log(res);
      setJobList(res.data.jobs);
      setStep("job-search");
    } catch (err) {
      console.error(err);
      alert("Job Search failed");
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (action: Step) => {
    setStep(action);
  };

  const handleChangeCV = () => {
    reset();
  };

  return {
    handleAction,
    handleChangeCV,
    handleAnalysis,
    handleJobSearch,
    loading,
    step,
  };
};
