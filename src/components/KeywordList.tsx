type Props = {
  title: string;
  items: string[];
};

export const KeywordList = ({ title, items }: Props) => {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-md">
      <h3 className="font-semibold mb-2">{title}</h3>
      <ul className="list-disc pl-5 text-sm">
        {items.map((item, idx) => (
          <li key={idx} className="py-3">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
};
