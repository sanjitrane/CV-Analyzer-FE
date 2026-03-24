type Props = {
  title: string;
  items: string[];
};

export const ResultSection = ({ title, items }: Props) => {
  if (!items?.length) return null;
  return (
    <div className="bg-white p-5 rounded-2xl shadow-md">
      <h3 className="text-lg font-semibold mb-3">{title}</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
        {items.map((item, idx) => (
          <li key={idx}>{item}</li>
        ))}
      </ul>
    </div>
  );
};
