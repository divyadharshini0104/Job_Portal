import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Jobs from "./pages/Jobs";
import Saved from "./pages/Saved";
import Events from "./pages/Events";
import Courses from "./pages/Courses";
import "./App.css";

const App = () => {
  return (
    <Router basename="Job_Portal">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/saved" element={<Saved />} />
        <Route path="/events" element={<Events />} />
        <Route path="/courses" element={<Courses />} />
      </Routes>
    </Router>
  );
}

export default App;
