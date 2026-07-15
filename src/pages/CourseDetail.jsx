import { useParams, useNavigate } from "react-router";
import { courses } from "../data/courses";
import "./CourseDetail.css";

function CourseDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const course = courses.find(
    (course) => course.slug === slug
  );

  if (!course) {
    return (
      <div className="course-detail">
        <h2>Course Not Found</h2>
        <button onClick={() => navigate("/")}>
          Back Home
        </button>
      </div>
    );
  }

  return (
    <div className="course-detail">

      <button
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h1>{course.title}</h1>

      <p>
        <strong>Category:</strong> {course.category}
      </p>

      <p>
        <strong>Duration:</strong> {course.duration}
      </p>

      <p>{course.description}</p>

      <h2>Topics Covered</h2>

      <ul>
        {course.topics.map((topic, index) => (
          <li key={index}>
            {topic}
          </li>
        ))}
      </ul>

    </div>
  );
}

export default CourseDetail;