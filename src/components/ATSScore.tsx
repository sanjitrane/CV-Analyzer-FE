import { getScoreColor } from "../utils/utilFunctions";

type Props = {
  score: number;
};
export const ATSScore = ({ score }: Props) => {
  return (
    <div className="bg-gray-600 text-white p-6 rounded-2xl text-center">
      <h2>ATS Match Score</h2>
      <p className={`text-4xl font-bold ${getScoreColor(score)}`}>{score}%</p>
    </div>
  );
};
