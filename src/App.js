import React from "react";
import { Route, Routes } from "react-router-dom";

import Home from "./page/Home";
import About from "./page/About";
import Project from "./page/Project";
import Contact from "./page/Contact";
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/project" element={<Project />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  );
}

export default App;
