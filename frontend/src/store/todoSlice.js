import { createSlice } from "@reduxjs/toolkit";

const today = new Date().toISOString().split("T")[0]; 
const todoSlice = createSlice({
  
  name: "todos",
  initialState: {
    todos: ["Kaju"],
    date:today
  },
  reducers: {
    setTodos: (state, action) => {
      state.todos = action.payload; // Replace entire todos list
    },
    addTodo: (state, action) => {
  state.todos.push({
    id: Date.now(),      // unique id
    data: action.payload.data,
    user: action.payload.user,
    date: action.payload.date || state.date, // add date
    completed: false
  });
}
,
     deleteTodo: (state, action) => {
      state.todos = state.todos.filter(todo => todo._id !== action.payload);
    },
    markDone: (state, action) => {
      const todo = state.todos.find(todo => todo._id === action.payload);
      if (todo) {
        todo.completed = !todo.completed;// toggle done status
      }
    },
    updateDate:(state,action)=>{
      state.date=action.payload;
    }
  }
});

export const {setTodos,addTodo,deleteTodo,markDone,updateDate}=todoSlice.actions;
export default todoSlice.reducer;