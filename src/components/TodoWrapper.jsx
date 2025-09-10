import { useState } from "react";
import TodoForm from "./TodoForm";
import EditTodoForm from "./EditTodoForm";
import Todo from "./Todo";

export default function TodoWrapper() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  const addTodo = () => {
    if (input.trim() === "") return;
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: input.trim(),
        completed: false,
        isEditing: false,
      },
    ]);
    setInput("");
  };
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (id, updates) => {
    setTodos(
      todos.map((todo) => (todo.id === id ? { ...todo, ...updates } : todo))
    );
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (input) {
      addTodo(input);
      setInput("");
    }
  };
  return (
    <div className="bg-blue-950 rounded-lg w-full max-w-sm text-white min-h-52 ">
      <h1 className="font-extrabold text-3xl text-center mt-6">Tasks Await!</h1>

      <TodoForm
        input={input}
        setInput={setInput}
        addTodo={addTodo}
        handleSubmit={handleSubmit}
      />

      <ul className="space-y-2 px-6 mb-8 ">
        {todos.map((todo) =>
          todo.isEditing ? (
            <EditTodoForm
              todo={todo}
              key={todo.id}
              editTodo={editTodo}
              handleSubmit={handleSubmit}
            />
          ) : (
            <Todo
              key={todo.id}
              todo={todo}
              deleteTodo={deleteTodo}
              editTodo={editTodo}
            />
          )
        )}
      </ul>
    </div>
  );
}
