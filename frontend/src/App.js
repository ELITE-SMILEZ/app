import { useEffect } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Toaster } from "./components/ui/sonner";

import EnvelopePage from "./pages/EnvelopePage";
import SurprisePage from "./pages/SurprisePage";
import LoveLetterPage from "./pages/LoveLetterPage";
import GalleryPage from "./pages/GalleryPage";
import ReasonsPage from "./pages/ReasonsPage";
import HeartGamePage from "./pages/HeartGamePage";
import QuizPage from "./pages/QuizPage";
import PuzzlePage from "./pages/PuzzlePage";
import GiftBoxPage from "./pages/GiftBoxPage";
import TimelinePage from "./pages/TimelinePage";
import KittenPuppyPage from "./pages/KittenPuppyPage";
import LilyGardenPage from "./pages/LilyGardenPage";
import StrangerThingsPage from "./pages/StrangerThingsPage";
import FutureWishesPage from "./pages/FutureWishesPage";
import FinalePage from "./pages/FinalePage";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Home = () => {
  const helloWorldApi = async () => {
    try {
      const response = await axios.get(`${API}/`);
      console.log(response.data.message);
    } catch (e) {
      console.error(e, `errored out requesting / api`);
    }
  };

  useEffect(() => {
    helloWorldApi();
  }, []);

  return <EnvelopePage />;
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/surprise" element={<SurprisePage />} />
          <Route path="/love-letter" element={<LoveLetterPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/reasons" element={<ReasonsPage />} />
          <Route path="/heart-game" element={<HeartGamePage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/puzzle" element={<PuzzlePage />} />
          <Route path="/gift-box" element={<GiftBoxPage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/kitten-puppy" element={<KittenPuppyPage />} />
          <Route path="/lily-garden" element={<LilyGardenPage />} />
          <Route path="/stranger-things" element={<StrangerThingsPage />} />
          <Route path="/future-wishes" element={<FutureWishesPage />} />
          <Route path="/finale" element={<FinalePage />} />
        </Routes>
      </BrowserRouter>
      <Toaster />
    </div>
  );
}

export default App;