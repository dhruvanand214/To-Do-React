import { useNavigate } from "react-router-dom";
import "../style/home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* HERO */}
      <section className="hero">
        <h1>
          Organize your work.<br />
          <span>Focus on what matters.</span>
        </h1>

        <p>
          A simple task manager built with MERN to help you plan, track,
          and complete your daily work efficiently.
        </p>

        <div className="hero-actions">
          <button onClick={() => navigate("/add-task")}>
            ➕ Add Task
          </button>
          <button
            className="secondary"
            onClick={() => navigate("/list")}
          >
            📋 View Tasks
          </button>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature-card">
          <h3>📝 Simple Task Management</h3>
          <p>Create, update, and delete tasks with a clean interface.</p>
        </div>

        <div className="feature-card">
          <h3>🔍 Search & Pagination</h3>
          <p>Quickly find tasks and manage large task lists easily.</p>
        </div>

        <div className="feature-card">
          <h3>⚡ Fast & Responsive</h3>
          <p>Optimized for desktop and mobile with instant feedback.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
