import { useParams } from "react-router";
import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";
import "./Category.css";

function Category() {
  const { category } = useParams();

  const filteredCourses = courses.filter(
    (course) => course.category === category
  );

  return (
    <main className="category-page">
      <h1>{category} Courses</h1>

      {filteredCourses.length === 0 ? (
        <p>No courses found in this category.</p>
      ) : (
        <section className="course-grid">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
            />
          ))}
        </section>
      )}
    </main>
  );
}

export default Category;