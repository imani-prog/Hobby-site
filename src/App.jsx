import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import Food from "./Pages/Food";
import Place from "./Pages/Place";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/food" element={<Food />} />
        <Route path="/place" element={<Place />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;