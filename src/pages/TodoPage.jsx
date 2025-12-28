import { useEffect, useState } from "react";
import TodoForm from "../components/TodoForm";
import TodoItem from "../components/TodoItem";
import Stats from "../components/Stats";

function TodoPage() {
  const user = localStorage.getItem("currentUser");
  const [todos, setTodos] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem(`todos_${user}`)) || [];
    setTodos(data);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(`todos_${user}`, JSON.stringify(todos));
  }, [todos, user]);

  return (
    <div>
      <h2>Danh sách công việc</h2>

      <TodoForm setTodos={setTodos} />

      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} todos={todos} setTodos={setTodos} />
      ))}

      <Stats todos={todos} />

      <button
        style={{ marginTop: "20px" }}
        onClick={() => {
          localStorage.removeItem("currentUser");
          window.location.href = "/login";
        }}
      >
        Đăng xuất
      </button>
    </div>
  );
}

export default TodoPage;
