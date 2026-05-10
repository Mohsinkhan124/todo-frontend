import React, { useState } from 'react';
import { createTodo } from '../utils/api';

function TodoForm({ onTodoCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    setSubmitting(true);
    const result = await createTodo({ title, description });
    
    if (result.success) {
      onTodoCreated(result.data);  // ← Naya todo parent ko bhejo
      setTitle('');
      setDescription('');
    }
    setSubmitting(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 space-y-2">
      <input
        type="text"
        placeholder="Enter title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full px-3 py-1.5 text-sm bg-black/50 border border-white/30 rounded-md 
                   text-white placeholder-white/50 focus:outline-none focus:border-white/60"
        required
      />
      <textarea
        placeholder="Description (optional)"
        rows="1"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full px-3 py-1.5 text-sm bg-black/50 border border-white/30 rounded-md 
                   text-white placeholder-white/50 focus:outline-none focus:border-white/60 resize-none"
      />
      <button
        type="submit"
        disabled={submitting}
        className="w-full bg-white/20 text-white text-sm font-medium py-1.5 rounded-md 
                   hover:bg-white/30 transition border border-white/30 disabled:opacity-50"
      >
        {submitting ? 'ADDING...' : 'ADD TODO'}
      </button>
    </form>
  );
}

export default TodoForm;