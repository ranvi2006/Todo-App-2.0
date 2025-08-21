// const res1 = await axios.post("https://raju-todo.onrender.com/todo", { user: user1, date: selectedDate });  // user all todo

// await axios.post("https://raju-todo.onrender.com/add", { user, data: todo, date });// add todo
// const res = await axios.post("https://raju-todo.onrender.com/done", { todoId });// dono

import React, { useEffect, useState } from 'react'
import Loading from './component/Loading/Loading';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { setTodos, addTodo, deleteTodo, markDone } from "./store/todoSlice";
import { useDispatch } from 'react-redux';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './component/pages/HomePage';
import Navbar from './component/Navbar/Navbar';
import HomePage1 from './component/pages/HomePage1';


export default function App({ user1, user2 }) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);



  useEffect(() => {


    async function getTodos() {
      try {
        setLoading(true);
        const res = await axios.post("https://raju-todo.onrender.com/todo");
        dispatch(setTodos(res.data.todos));
        console.log(res.data.todos);
      }
      catch {
        console.log("Some Error Occur");
      }
      finally {
        setLoading(false);
      }
    }
    getTodos();
  }, []);

  return (
   <>
  {loading ? <Loading /> :
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/raju" element={<HomePage1/>} />
      </Routes>
    </BrowserRouter>
  }
</>

  )
}
