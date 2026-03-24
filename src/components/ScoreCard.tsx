import { getScoreColor } from "../utils/utilFunctions";

type Props = {
  score: number;
};

export const ScoreCard = ({ score }: Props) => {
  return (
    <div className="bg-white text-black p-6 rounded-2xl shadow-md text-center">
      <h2 className="text-lg">Overall Score</h2>
      <p className="text-4xl font-bold p-2">
        <span className={getScoreColor(score)}>{score}</span>/10
      </p>
    </div>
  );
};
