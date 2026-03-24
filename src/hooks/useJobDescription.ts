import { useCVStore } from "../store/useCVStore";

export const useJobDescription = () => {
  const { jobDescription, setJobDescription } = useCVStore();

  const handleJobDescription = (jd: string) => {
    setJobDescription(jd);
  };
  return {
    jobDescription,
    handleJobDescription,
  };
};
