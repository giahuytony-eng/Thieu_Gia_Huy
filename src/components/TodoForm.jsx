import { useState } from "react";

function TodoForm({ setTodos }) {
  const [text, setText] = useState("");

  const addTodo = () => {
    setTodos((prev) => [
      ...prev,
      { id: Date.now(), title: text, completed: false },
    ]);
    setText("");
  };

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={addTodo}>Thêm</button>
    </div>
  );
}

export default TodoForm;
