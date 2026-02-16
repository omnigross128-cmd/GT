import { useEffect, useState } from "react";
import axios from "axios";

export default function Career() {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/careers")
      .then(res => setJobs(res.data));
  }, []);

  return (
    <div>
      <h1>Careers</h1>
      {jobs.map(job => (
        <div key={job.id}>
          <h3>{job.job_title}</h3>
          <p>{job.description}</p>
          <small>{job.location}</small>
        </div>
      ))}
    </div>
  );
}
