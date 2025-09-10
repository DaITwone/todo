

export default function TodoForm({ input, setInput, addTodo, handleSubmit }) {
  
  return (
    <form onSubmit={handleSubmit} className="flex justify-center m-6">
      <input
        className="flex-1 border border-blue-500 px-3 py-2 outline-none"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type your task..."
      />
      <button onClick={addTodo} type="submit" className="bg-blue-500 p-2">
        Add Task
      </button>
    </form>
  );
}
