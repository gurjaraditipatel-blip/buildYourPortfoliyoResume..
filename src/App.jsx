import { Routes, Route } from "react-router-dom";

import Navbar from "./components/nav.jsx";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import PortfolioPreview from "./pages/PortfolioPreview";
import ResumePreview from "./pages/ResumePreview";
import Templates from "./pages/Templates";
import ResumeTemplates from "./pages/ResumeTemplates";
import Dashboard from "./pages/Dashboard.jsx";
import Profile from "./pages/Profile.jsx";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/templates" element={<Templates />} />
          <Route path="/preview" element={<PortfolioPreview />} />
          <Route path="/resume-templates" element={<ResumeTemplates />} />
          <Route path="/resume-preview" element={<ResumePreview />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
