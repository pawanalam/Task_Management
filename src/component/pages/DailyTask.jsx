
import React, { useState } from 'react';
import './DailyTask.css';

export default function DailyTask() {

  const [task, setTask] = useState("");

  const [tasks, setTasks] = useState(() => {
    return JSON.parse(localStorage.getItem("myTasks")) || [];
  });

  // Add Task
  const addTask = () => {

    if (task.trim() === "") {
      alert("Please enter your task");
      return;
    }

    let newTasks = task
      .split("\n")
      .map(item => item.trim())
      .filter(item => item !== "")
      .map(item => ({ text: item, completed: false }));

    let updatedTasks = [...tasks, ...newTasks];

    setTasks(updatedTasks);

    localStorage.setItem("myTasks", JSON.stringify(updatedTasks));

    setTask("");
  };

  // Delete Task
  const deleteTask = (index) => {

    let updatedTasks = tasks.filter((item, i) => i !== index);

    setTasks(updatedTasks);

    localStorage.setItem("myTasks", JSON.stringify(updatedTasks));
  };

  // Complete Task
  const completeTask = (index) => {

    let updatedTasks = tasks.map((item, i) => {
      if (i === index) {
        return { ...item, completed: !item.completed };
      }
      return item;
    });

    setTasks(updatedTasks);

    localStorage.setItem("myTasks", JSON.stringify(updatedTasks));
  };

  return (
    <div className="container">

      <h1>Daily Task Manager</h1>

      <textarea
        placeholder="Write your daily tasks..."
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <button onClick={addTask}>Submit</button>

      <div className="taskList">

        <h2>My Tasks</h2>

        {tasks.map((item, index) => (

          <div className="task" key={index}>

            <span style={{
              textDecoration: item.completed ? "line-through" : "none",
              color: item.completed ? "gray" : "black"
            }}>
              {index + 1}. {item.text}
            </span>

            <button onClick={() => completeTask(index)}>
              {item.completed ? "Undo" : "Complete"}
            </button>

            <button onClick={() => deleteTask(index)}>
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}
