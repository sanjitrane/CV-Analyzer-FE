import { useMockTest } from "../hooks/useMockTest";

export const MockTestButton = () => {
  const { loading, handleMockTest } = useMockTest();
  return (
    <button
      className="bg-blue-300 text-white px-4 py-2 rounded-xl hover:bg-blue-400"
      disabled={loading}
      onClick={handleMockTest}
    >
      Mock Test
    </button>
  );
};
