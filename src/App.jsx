import Dashboard from "./pages/Dashboard";
import JobDetails from "./pages/JobDetails";
import About from "./pages/About";
import GenerateJD from "./pages/GenerateJD";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jobs/:jobId" element={<JobDetails />} />
         <Route path="/about" element={<About />} />
         <Route path="/generateJD" element={<GenerateJD />} />
      </Routes>
    </Layout>
  );
}

export default App;
