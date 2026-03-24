import { useCVStore, type Job } from "../store/useCVStore";

export const JobListing = () => {
  const { jobList } = useCVStore();
  if (!jobList) return;
  console.log(jobList);

  return (
    <div className="max-w-5xl max-auto mt-10 space-y-6">
      {jobList.map((job: Job, idx: number) => (
        <div
          key={idx}
          className="bg-white text-black p-4 rounded-2xl shadow-md text-center"
        >
          <h3 className="text-lg">{job.title}</h3>
          <p>{job.url}</p>
          <a href={job.url} target="_blank">
            View Job
          </a>
        </div>
      ))}
    </div>
  );
};
