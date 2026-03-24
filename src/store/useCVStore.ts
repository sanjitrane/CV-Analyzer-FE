import { create } from "zustand";

export type Job = {
  title: string;
  url: string;
};

type CVResult = {
  score: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  keywords: string[];
  formatIssues: string[];
  package: string[];
  aiTools: string[];
};

type ATSResult = {
  matchScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  improvements: string[];
};

type MockTestResult = {
  theoritical: string[];
  problem: string[];
  algo: string[];
  team: string[];
  leadership: string[];
};

export type Step =
  | "upload"
  | "actions"
  | "analysis"
  | "match"
  | "job-search"
  | "improved";

export type CVState = {
  file: File | null;
  parsedText: string;
  result: CVResult | null;
  improvedCV: string;
  jobDescription: string;
  atsResult: ATSResult | null;
  tailorCVResult: string | null;
  jobList: Job[] | null;
  mockTest: MockTestResult | null;
  loading: boolean;
  step: Step;
  setFile: (file: File | null) => void;
  setResult: (result: CVResult) => void;
  setLoading: (loading: boolean) => void;
  setParsedText: (text: string) => void;
  setImprovedCV: (text: string) => void;
  setJobDescription: (jd: string) => void;
  setATSResult: (res: ATSResult) => void;
  setTailorCVResult: (res: string | null) => void;
  setStep: (step: Step) => void;
  setJobList: (jobList: Job[] | null) => void;
  setMockTestResult: (res: MockTestResult) => void;
  reset: () => void;
};

const initialState = {
  file: null,
  parsedText: "",
  result: null,
  improvedCV: "",
  jobDescription: "",
  atsResult: null,
  tailorCVResult: null,
  loading: false,
  step: "upload" as const,
  jobList: null,
  mockTest: null,
};

export const useCVStore = create<CVState>((set) => ({
  ...initialState,
  setFile: (file) => set({ file }),
  setResult: (result) => set({ result }),
  setLoading: (loading) => set({ loading }),
  setParsedText: (parsedText) => set({ parsedText }),
  setImprovedCV: (improvedCV) => set({ improvedCV }),
  setJobDescription: (jobDescription) => set({ jobDescription }),
  setATSResult: (atsResult) => set({ atsResult }),
  setTailorCVResult: (tailorCVResult) => set({ tailorCVResult }),
  setStep: (step) => set({ step }),
  setJobList: (jobList) => set({ jobList }),
  setMockTestResult: (mockTest) => set({ mockTest }),
  reset: () => set(initialState),
}));
