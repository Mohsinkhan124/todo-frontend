import React, { useState } from 'react';
import { updateTodo, deleteTodo } from '../utils/api';

function TodoItem({ todo, onTodoUpdated, onTodoDeleted }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(todo.title);
  const [description, setDescription] = useState(todo.description || '');

  // Toggle complete status
  const handleToggle = async () => {
    const result = await updateTodo(todo._id, { completed: !todo.completed });
    if (result.success) {
      onTodoUpdated(result.data);
    }
  };

  // Delete todo
  const handleDelete = async () => {
    if (window.confirm('Delete this todo?')) {
      const result = await deleteTodo(todo._id);
      if (result.success) {
        onTodoDeleted(todo._id);
      }
    }
  };

  // Update todo
  const handleUpdate = async () => {
    if (!title.trim()) return;
    const result = await updateTodo(todo._id, { title, description });
    if (result.success) {
      onTodoUpdated(result.data);
      setIsEditing(false);
    }
  };

  // Edit mode ke liye
  if (isEditing) {
    return (
      <div className="bg-black/50 border border-white/30 rounded-md p-3 space-y-2">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-3 py-1.5 text-sm bg-black/50 border border-white/30 rounded-md text-white focus:outline-none focus:border-white/60"
          placeholder="Title"
        />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="2"
          className="w-full px-3 py-1.5 text-sm bg-black/50 border border-white/30 rounded-md text-white focus:outline-none focus:border-white/60 resize-none"
          placeholder="Description"
        />
        <div className="flex gap-2">
          <button 
            onClick={handleUpdate} 
            className="px-3 py-1 text-xs bg-green-500/60 text-white rounded hover:bg-green-500/80 transition"
          >
            Save
          </button>
          <button 
            onClick={() => setIsEditing(false)} 
            className="px-3 py-1 text-xs bg-white/20 text-white rounded hover:bg-white/30 transition"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  // Normal display mode
  return (
    <div className={`flex items-start gap-2 p-2 rounded-md border ${
      todo.completed 
        ? 'bg-white/5 border-white/20' 
        : 'bg-black/30 border-white/20'
    }`}>
      {/* Checkbox */}
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={handleToggle}
        className="mt-0.5 w-4 h-4 accent-white cursor-pointer"
      />

      {/* Content */}
      <div className="flex-1">
        <h3 className={`text-sm font-normal ${
          todo.completed ? 'line-through text-white/40' : 'text-white'
        }`}>
          {todo.title}
        </h3>
        {todo.description && (
          <p className={`text-xs mt-0.5 ${
            todo.completed ? 'text-white/30' : 'text-white/60'
          }`}>
            {todo.description}
          </p>
        )}
        <span className="text-[10px] text-white/30 block mt-1">
          {todo.createdAt ? new Date(todo.createdAt).toLocaleDateString() : 'Just now'}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-1.5">
        <button 
          onClick={() => setIsEditing(true)} 
          className="px-2 py-0.5 text-xs bg-white/20 text-white rounded hover:bg-white/30 transition"
        >
          Edit
        </button>
        <button 
          onClick={handleDelete} 
          className="px-2 py-0.5 text-xs bg-red-500/60 text-white rounded hover:bg-red-500/80 transition"
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default TodoItem;