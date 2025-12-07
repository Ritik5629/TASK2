import React from "react";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Tasks</h1>
      <TaskForm />
      <TaskList />
    </div>
  );
}
export default App;
