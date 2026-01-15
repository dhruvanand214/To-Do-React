import "../style/navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-logo">📝 TodoApp</div>

      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/list">List</a></li>
        <li><a href="/add-task">Add Task</a></li>
      </ul>
    </nav>
  );
}
