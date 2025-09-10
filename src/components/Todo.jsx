

export default function Todo({ editTodo, deleteTodo, todo }) {
  return (
    <div className="flex justify-between items-center bg-blue-500 px-3 py-2 w-full">
      <p className="">{todo.text}</p>
      <div className="space-x-2">
        <button className="bg-blue-950 px-2 py-1.5 text-sm rounded-1" onClick={() => editTodo(todo.id, {isEditing: true})}>Edit</button>
        <button className="bg-blue-950 px-2 py-1.5 text-sm rounded-1" onClick={() => deleteTodo(todo.id)}>Delete</button>
      </div>
    </div>
  );
}
