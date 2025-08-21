import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { markDone, deleteTodo, addTodo } from "../../store/todoSlice";
import axios from "axios";

export default function Todo({ todo }) {
  const date = useSelector((state) => state.todos.date);
  const dispatch = useDispatch();

  // Check if date is in the past
  const isPastDate = new Date(date) < new Date(new Date().toDateString());

  // Mark Todo as Done
  function todoDone(todoId) {
    dispatch(markDone(todoId)); // update UI immediately

    async function updateDone() {
      try {
        await axios.post("https://raju-todo.onrender.com/done", { todoId });
      } catch {
        dispatch(markDone(todoId)); // rollback if request fails
      }
    }
    updateDone();
  }

  // Delete Todo
  async function delTodo(todo) {
    dispatch(deleteTodo(todo._id)); // update UI immediately

    try {
      await axios.post("https://raju-todo.onrender.com/delete", { todoId: todo._id });
    } catch {
      dispatch(addTodo(todo)); // rollback if request fails
    }
  }

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center mb-2 p-1">
      {/* Scrollable Todo Text */}
      <div
        style={{
          maxWidth: "65%",
          overflowX: "auto",
          whiteSpace: "nowrap",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          margin: 0,
          padding: "0 2px",
        }}
        className="hide-scroll"
      >
        {todo.data}
      </div>

      {/* Action Buttons */}
      <div className="d-flex">
        {todo.completed ? (
          <span
            className="me-2"
            style={{
              fontSize: "20px",
              color: "green",
              fontWeight: "bold",
            }}
          >
            ✔
          </span>
        ) : (
          <button
            className="btn btn-success btn-sm me-2"
            onClick={() => todoDone(todo._id)}
            disabled={isPastDate}
            style={{
              opacity: isPastDate ? 0.5 : 1,
              pointerEvents: isPastDate ? "none" : "auto",
            }}
          >
            Done
          </button>
        )}

        <button
          onClick={() => delTodo(todo)}
          className="btn btn-danger btn-sm"
          disabled={isPastDate}
          style={{
            opacity: isPastDate ? 0.5 : 1,
            pointerEvents: isPastDate ? "none" : "auto",
          }}
        >
          Delete
        </button>
      </div>
    </li>
  );
}
