import { useState } from "react";

function TodoItem({ todo, todos, setTodos }) {
  const [isEdit, setIsEdit] = useState(false);
  const [newTitle, setNewTitle] = useState(todo.title);

  const saveEdit = () => {
    setTodos(
      todos.map((t) => (t.id === todo.id ? { ...t, title: newTitle } : t))
    );
    setIsEdit(false);
  };

  return (
    <div style={{ marginBottom: "8px" }}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() =>
          setTodos(
            todos.map((t) =>
              t.id === todo.id ? { ...t, completed: !t.completed } : t
            )
          )
        }
      />

      {isEdit ? (
        <>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <button onClick={saveEdit}>Lưu</button>
        </>
      ) : (
        <span
          style={{
            textDecoration: todo.completed ? "line-through" : "none",
            margin: "0 8px",
          }}
        >
          {todo.title}
        </span>
      )}

      <button onClick={() => setIsEdit(true)}>Sửa</button>
      <button onClick={() => setTodos(todos.filter((t) => t.id !== todo.id))}>
        Xóa
      </button>
    </div>
  );
}

export default TodoItem;
