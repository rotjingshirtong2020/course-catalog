import { courses } from "../data/courses";
import CourseCard from "../components/CourseCard";
import "./Home.css";

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <h1>Course Catalog</h1>

        <p>
          Explore our collection of beginner and intermediate courses to improve
          your web development skills.
        </p>
      </section>

      <section className="course-grid">
        {courses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
          />
        ))}
      </section>
    </main>
  );
}

export default Home;