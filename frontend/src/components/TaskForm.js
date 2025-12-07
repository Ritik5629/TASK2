import React, { useState } from "react";

function TaskForm() {
  const [title, setTitle] = useState("");

  const addTask = () => {
    fetch("/tasks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title }),
    })
      .then((r) => r.json())
      .then(() => window.location.reload());
  };

  return (
    <div>
      <input value={title} onChange={(e)=>setTitle(e.target.value)} />
      <button onClick={addTask}>Add Task</button>
    </div>
  );
}
export default TaskForm;
