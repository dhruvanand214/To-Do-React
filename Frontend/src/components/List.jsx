import { useEffect, useState } from "react";
import axios from "axios";
import "../style/list.css";

const List = () => {
  const [todos, setTodos] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [hideDelete, setHideDelete] = useState(false);
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  useEffect(() => {
    const fetchTodos = async () => {
      const res = await axios.get("http://localhost:5000/api/todos");
      setTodos(res.data);
      setCurrentPage(1);
    };

    fetchTodos();
  }, [search]);

  const startEdit = (todo) => {
    setHideDelete(true);
    setEditingId(todo._id);
    setEditTitle(todo.title);
    setEditDescription(todo.description || "");
  };

  const cancelEdit = () => {
    setHideDelete(false);
    setEditingId(null);
  };

  const updateTodo = async (id) => {
    await axios.put(`http://localhost:5000/api/todos/${id}`, {
      title: editTitle,
      description: editDescription,
    });

    setTodos((prev) =>
      prev.map((t) =>
        t._id === id
          ? { ...t, title: editTitle, description: editDescription }
          : t
      )
    );

    cancelEdit();
  };

  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:5000/api/todos/${id}`);

    setTodos((prev) => prev.filter((t) => t._id !== id));
  };

  const filteredTodos = todos.filter((todo) =>
    todo.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.ceil(filteredTodos.length / itemsPerPage);

  const paginatedTodos = filteredTodos.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className='table-container'>
      <h2 className='table-title'>Task List</h2>

      <input
        className='search-input'
        placeholder='Search tasks...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className='table-wrapper'>
        <table className='task-table'>
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Description</th>
              <th className='actions-col'>Actions</th>
            </tr>
          </thead>

          <tbody>
            {paginatedTodos.map((todo, index) => (
              <tr key={todo._id}>
                <td>{index + 1}</td>

                <td data-label='Title'>
                  {editingId === todo._id ? (
                    <input
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                  ) : (
                    todo.title
                  )}
                </td>

                <td data-label='Description'>
                  {editingId === todo._id ? (
                    <input
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                    />
                  ) : (
                    todo.description || "—"
                  )}
                </td>

                <td data-label='Actions' className='actions-col'>
                  {editingId === todo._id ? (
                    <>
                      <button
                        className='save-btn'
                        onClick={() => updateTodo(todo._id)}
                      >
                        Save
                      </button>
                      <button className='cancel-btn' onClick={cancelEdit}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      className='edit-btn'
                      onClick={() => startEdit(todo)}
                    >
                      Edit
                    </button>
                  )}
                  {!hideDelete && (
                    <button
                      onClick={() => deleteTodo(todo._id)}
                      className='delete-btn'
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className='pagination'>
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => p - 1)}
          >
            Prev
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={page === currentPage ? "active" : ""}
              onClick={() => setCurrentPage(page)}
            >
              {page}
            </button>
          ))}

          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default List;
