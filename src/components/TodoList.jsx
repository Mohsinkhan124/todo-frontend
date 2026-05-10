import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ todos, onTodoUpdated }) {
  if (todos.length === 0) {
    return <div className="text-white/40 text-center py-8">No todos yet. Add one above!</div>;
  }

  return (
    <div className="space-y-2 max-h-96 overflow-y-auto">
      {todos.map((todo) => (
        <TodoItem key={todo._id} todo={todo} onTodoUpdated={onTodoUpdated} />
      ))}
    </div>
  );
}

export default TodoList;