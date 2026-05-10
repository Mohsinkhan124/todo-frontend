import React, { useState } from 'react';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';

function App() {
  const [todos, setTodos] = useState([]);  // Empty start karo

  const addTodo = (newTodo) => {
    setTodos([newTodo, ...todos]);
  };

  const updateTodoInList = (updatedTodo) => {
    setTodos(todos.map(todo => 
      todo._id === updatedTodo._id ? updatedTodo : todo
    ));
  };

  const deleteTodoFromList = (id) => {
    setTodos(todos.filter(todo => todo._id !== id));
  };

  return (
    <div className="min-h-screen bg-black py-6 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-light text-center text-white mb-6 tracking-wide">
          TODO APP
        </h1>
        
        <div className="backdrop-blur-md bg-white/10 rounded-2xl p-5 shadow-2xl border border-white/20">
          <TodoForm onTodoCreated={addTodo} />
          <TodoList 
            todos={todos} 
            onTodoUpdated={updateTodoInList}
            onTodoDeleted={deleteTodoFromList}
          />
        </div>
      </div>
    </div>
  );
}

export default App;