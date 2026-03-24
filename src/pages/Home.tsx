import { useCVStore } from "../store/useCVStore";
import { UploadForm } from "../components/UploadForm";
import { ActionSelector } from "../components/ActionSelector";
import { ResultCard } from "../components/ResultCard";
import { ATSResult } from "../components/ATSResult";
import { JobDescriptionInput } from "../components/JobDescriptionInput";
import { MatchButton } from "../components/MatchButton";
import { JobListing } from "../components/JobListing";

const Home = () => {
  const { step } = useCVStore();
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {step === "upload" && <UploadForm />}

      {step === "actions" && <ActionSelector />}

      {step === "analysis" && (
        <>
          <ActionSelector />
          <ResultCard />
        </>
      )}

      {step === "match" && (
        <>
          <ActionSelector />
          <JobDescriptionInput />
          <MatchButton />
          <ATSResult />
        </>
      )}

      {step === "job-search" && (
        <>
          <ActionSelector />
          <JobListing />
        </>
      )}
    </div>
  );
};

export default Home;
