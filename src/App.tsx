
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Learn from "./pages/Learn";
import Practice from "./pages/Practice";
import Exam from "./pages/Exam";
import Results from "./pages/Results";
import Login from "./pages/Login";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden">
        {/* 装饰性背景元素 */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-blue-300 blur-3xl"></div>
          <div className="absolute top-40 right-20 w-60 h-60 rounded-full bg-purple-300 blur-3xl"></div>
          <div className="absolute bottom-20 left-1/4 w-52 h-52 rounded-full bg-pink-300 blur-3xl"></div>
          <div className="absolute bottom-40 right-1/3 w-48 h-48 rounded-full bg-green-300 blur-3xl"></div>
        </div>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/exam" element={<Exam />} />
          <Route path="/results" element={<Results />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}
