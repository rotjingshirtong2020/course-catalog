import { Link } from "react-router";
import "./CourseCard.css";

function CourseCard({ course }) {
  return (
    <div className="course-card">
      <span className="badge">
        {course.category}
      </span>

      <h2>{course.title}</h2>

      <p>
        <strong>Duration:</strong> {course.duration}
      </p>

      <Link to={`/courses/${course.slug}`}>
        View Details →
      </Link>
    </div>
  );
}

export default CourseCard;