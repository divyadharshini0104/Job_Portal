import React from "react";
import "./JobCard.css";

const JobCard = ({ job }) => {
  const saveJob = () => {
    let saved = JSON.parse(localStorage.getItem("savedJobs")) || [];
    saved.push(job);
    localStorage.setItem("savedJobs", JSON.stringify(saved));
    alert("Job saved!");
  };

  return (
    <div className="card">
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>{job.location}</p>
      <div>
        <button onClick={saveJob}>Save Job</button>
        {job.email && <a href={`mailto:${job.email}`}>Email</a>}
        {job.phone && <a href={`tel:${job.phone}`}>Call</a>}
        {job.whatsapp && <a href={`https://wa.me/${job.whatsapp}`}>WhatsApp</a>}
        {job.website && <a href={job.website} target="_blank">Website</a>}
      </div>
    </div>
  );
}

export default JobCard;
