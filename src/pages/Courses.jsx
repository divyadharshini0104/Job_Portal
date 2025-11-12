import React, { useState, useEffect } from "react";
import { fetchCourses } from "../api/courseAPI";
import "./Courses.css";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [topic, setTopic] = useState("programming");

  useEffect(() => {
    fetchCourses(topic).then(setCourses);
  }, [topic]);

  return (
    <div className="page courses">
      <h2>Free Learning Resources</h2>
      <input
        className="search"
        type="text"
        placeholder="Search topic..."
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      />
      <div className="grid">
        {courses.map((book, i) => (
          <div key={i} className="course-card">
            <h3>{book.volumeInfo.title}</h3>
            <p>{book.volumeInfo.authors?.join(", ")}</p>
            <a href={book.volumeInfo.previewLink} target="_blank" rel="noreferrer">
              View
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Courses;
