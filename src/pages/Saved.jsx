import React, { useState, useEffect } from "react";
import JobCard from "../components/JobCard";
import "./Saved.css";

const Saved = () => {
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("savedJobs")) || [];
    setSavedJobs(data);
  }, []);

  return (
    <div className="page">
      <h2>Saved Jobs</h2>
      {savedJobs.length === 0 ? (
        <p>No saved jobs yet.</p>
      ) : (
        savedJobs.map((job, i) => <JobCard key={i} job={job} />)
      )}
    </div>
  );
}

export default Saved;
