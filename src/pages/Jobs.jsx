import React, { useEffect, useState } from "react";
// import jobsData from "../data/jobs.json"; 
import {fetchJobs} from "../api/fetchJobs"
import "./Jobs.css";

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadJobs = async () => {
      try {
        const data = await fetchJobs("fresher developer");
        setJobs(data);
      } catch (error) {
        console.error("Error loading jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    loadJobs();
  }, []);

  if (loading) return <p className="loading">Loading jobs...</p>;

  return (
    <div className="jobs-container">
      <h1>Job Opportunities</h1>
      <div className="jobs-grid">
        {jobs.length > 0 ? (
          jobs.map((job, index) => (
            <div className="job-card" key={index}>
              <h3>{job.job_title}</h3>
              <p><strong>Company:</strong> {job.employer_name}</p>
              <p><strong>Location:</strong> {job.job_city}, {job.job_country}</p>
              <p><strong>Type:</strong> {job.job_employment_type}</p>
              <p>{job.job_description?.slice(0, 150)}...</p>

              <div className="job-contact">
                {job.employer_website && (
                  <a
                    href={job.employer_website}
                    target="_blank"
                    rel="noreferrer"
                    className="btn"
                  >
                    Website
                  </a>
                )}
                {job.job_apply_link && (
                  <a
                    href={job.job_apply_link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn apply"
                  >
                    Apply
                  </a>
                )}
              </div>
            </div>
          ))
        ) : (
          <p>No jobs found.</p>
        )}
      </div>
    </div>
  );
};

export default Jobs;



























//   return (
//     <div className="jobs-container">
//       <h1>Job Opportunities</h1>
//       <div className="jobs-grid">
//         {jobsData.map((job, index) => (
//           <div className="job-card" key={index}>
//             <h3>{job.title}</h3>
//             <p><strong>Company:</strong> {job.company}</p>
//             <p><strong>Location:</strong> {job.location}</p>
//             <p><strong>Type:</strong> {job.type}</p>
//             <p>{job.description}</p>
//             <div className="job-contact">
//               <a href={`mailto:${job.email}`} className="btn">Email</a>
//               <a href={`tel:${job.phone}`} className="btn">Call</a>
//               <a href={`https://wa.me/${job.whatsapp}`} className="btn">WhatsApp</a>
//               <a href={job.website} target="_blank" className="btn">Website</a>
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Jobs;
