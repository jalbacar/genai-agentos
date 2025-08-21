import { useState } from 'react';
import './App.css';

function App() {
  // State for the input value
  const [inputValue, setInputValue] = useState('');

  // State for the list of todos, pre-filled with examples from the screenshot
  const [todos, setTodos] = useState([
    { id: 1, text: 'Complete online JavaScript course', completed: true },
    { id: 2, text: 'Jog around the park 3x', completed: false },
    { id: 3, text: '10 minutes meditation', completed: false },
    { id: 4, text: 'Read for 1 hour', completed: false },
    { id: 5, text: 'Pick up groceries', completed: false },
    { id: 6, text: 'Complete Todo App on Frontend Mentor', completed: false },
  ]);

  // Handle input change
  const handleInputChange = (e) => {
    setInputValue(e.target.value);
  };

  // Handle adding a new todo
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return; // Don't add empty todos
    const newTodo = {
      id: Date.now(), // Simple unique ID
      text: inputValue,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setInputValue(''); // Clear input field
  };

  // Handle toggling a todo's completed status
  const handleToggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  return (
    <div className="app">
      <header>
        <h1>TODO</h1>
      </header>
      <main>
        <form className="todo-input-form" onSubmit={handleAddTodo}>
          <span className="add-btn-placeholder"></span>
          <input
            type="text"
            placeholder="Create a new todo..."
            value={inputValue}
            onChange={handleInputChange}
          />
          <button type="submit" className="add-btn" aria-label="Add todo">+</button>
        </form>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li
              key={todo.id}
              onClick={() => handleToggleTodo(todo.id)}
              className={todo.completed ? 'completed' : ''}
            >
              <div className="circle"></div>
              <span>{todo.text}</span>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

export default App;
