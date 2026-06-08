import { HashRouter, Route, Routes } from "react-router-dom";
import Home from "@/pages/Home";
import LearningSystem from "@/pages/LearningSystem";
import Projects from "@/pages/Projects";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/learning-system" element={<LearningSystem />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </HashRouter>
  );
}
