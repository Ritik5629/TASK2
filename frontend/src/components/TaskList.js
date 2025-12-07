import React, { useState, useEffect } from "react";

function TaskList() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("/tasks").then(r=>r.json()).then(setTasks);
  }, []);

  const del = (id) => {
    fetch(`/tasks/${id}`, { method: "DELETE" })
      .then(()=>window.location.reload());
  };

  return (
    <ul>
      {tasks.map(t => (
        <li key={t.id}>{t.title}
          <button onClick={()=>del(t.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
export default TaskList;
