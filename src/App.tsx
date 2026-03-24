import "./App.css";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import Home from "./pages/Home";

function App() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-100 p-6 mb-2 flex flex-col items-center">
        <Home />
      </div>
      <Footer />
    </>
  );
}

export default App;
