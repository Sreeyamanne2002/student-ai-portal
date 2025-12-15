import {  Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Home from "./pages/Home";
import Subjects from "./pages/Subjects";
import Chat from "./pages/Chat";
import Performance from "./pages/Performance";
import AcademicYear from "./pages/AcademicYear";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/Home" element={<Home />} />
      <Route path="/Subjects" element={<Subjects />} />
       <Route path="/chat" element={<Chat />} />
      <Route path="/performance" element={<Performance />} />
      <Route path="/academic-year" element={<AcademicYear />} />
    </Routes>
  );
}

export default App;
