import { useState } from "react";

export default function EditTodoForm({ todo, editTodo, handleSubmit }) {
  const [updateInput, setUpdateInput] = useState(todo.text);
 
  return (
    <form onSubmit={handleSubmit} className="flex justify-center">
      <input
        type="text"
        value={updateInput}
        onChange={(e) => setUpdateInput(e.target.value)}
        className="flex-1 border border-blue-500 px-3 py-1.5 outline-none"
        placeholder="Update your task..."
      />
      <button
        onClick={() =>
          editTodo(todo.id, { text: updateInput, isEditing: false })
        }
        className="bg-blue-500 p-2"
        type="submit"
      >
        Add Task
      </button>
    </form>
  );
}
