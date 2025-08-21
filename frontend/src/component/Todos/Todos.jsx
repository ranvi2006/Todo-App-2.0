import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import Todo from "./Todo";
import { useSelector } from "react-redux";

export default function Todos({ user }) {
    const date=useSelector(state => state.todos.date);
  const todos = useSelector((state) => state.todos.todos);
  // Filter todos for selected user
  const userTodos = todos.filter((todo) => todo.user === user &&todo.date==date);

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <ul className="list-group">
        {userTodos.length > 0 ? (
          userTodos.map((todo) => <Todo key={todo._id} todo={todo} />)
        ) : (
          <li className="list-group-item text-center text-muted">
            No todos available for {user}.
          </li>
        )}
      </ul>
    </div>
  );
}
