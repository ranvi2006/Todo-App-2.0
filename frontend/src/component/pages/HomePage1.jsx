import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Todos from '../Todos/Todos';
import { addTodo } from '../../store/todoSlice';
import axios from 'axios';

export default function HomePage1() {
  const dispatch = useDispatch();
  const todos = useSelector(state => state.todos.todos);
  const date = useSelector(state => state.todos.date);
  const [user, setUser] = useState("raju");
  const [todo, setTodo] = useState("");

  // Check if the selected date is in the past
  const isPastDate = new Date(date) < new Date(new Date().toDateString());

  async function addTodoF() {
    if (date && user && todo.trim() !== "" && !isPastDate) {
      // Update Redux immediately
      dispatch(addTodo({
        data: todo,
        user: user,
        date: date,
        completed: false
      }));

      try {
        await axios.post("https://raju-todo.onrender.com/add", { user, data: todo, date });
        setTodo(""); // Clear input after adding
      } catch {
        console.log("some error found");
      }
    }
  }

  function onChange(e) {
    setTodo(e.target.value);
  }

  return (
    <div className="container mt-4" style={{ maxWidth: "500px" }}>
      <h3 className="text-center mb-3">Raju's Todo List</h3>

      {/* Add Todo Input */}
      <div className="input-group mb-3">
        <input
          onChange={onChange}
          type="text"
          className="form-control"
          placeholder="Enter new todo..."
          value={todo}
          disabled={isPastDate} // also disable input if date is past
          style={{
            backgroundColor: isPastDate ? "#f5f5f5" : "white",
            cursor: isPastDate ? "not-allowed" : "text"
          }}
        />
        <button
          onClick={addTodoF}
          className="btn btn-primary"
          disabled={isPastDate}
          style={{
            opacity: isPastDate ? 0.5 : 1,
            pointerEvents: isPastDate ? "none" : "auto"
          }}
        >
          Add
        </button>
      </div>

      <Todos user={user} />
    </div>
  )
}
