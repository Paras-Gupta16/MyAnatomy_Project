import { useState } from "react";

export default function App() {
  const [taskId, setTaskId] = useState("");
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const BASE_URL = "http://localhost:8080/app";

  // Add Task
  const addTask = async () => {
    if (!taskId || !task) return alert("Enter both fields");

    await fetch(
      `${BASE_URL}/add/task?taskId=${taskId}&task=${task}`,
      { method: "POST" }
    );

    alert("Task Added");
    setTask("");
  };

  //  Get Task
  const getTask = async () => {
    const res = await fetch(`${BASE_URL}/get/task?taskId=${taskId}`);
    const data = await res.json().catch(() => null);

    if (!data) {
      const text = await res.text();
      alert(text);
      return;
    }

    setTasks(data);
  };

  //  Delete Task
  const deleteTask = async () => {
    const res = await fetch(
      `${BASE_URL}/delete/task?taskId=${taskId}`,
      { method: "DELETE" }
    );

    const msg = await res.text();
    alert(msg);
    setTasks([]);
  };

  return (
    <div style={styles.container}>
      <h1> Note Taking</h1>
      <h3>Make your life Eazy</h3>

      <div style={styles.card}>
        <input
          type="number"
          placeholder="Enter Task ID"
          value={taskId}
          onChange={(e) => setTaskId(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Enter Task"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          style={styles.input}
        />

        <div style={styles.buttonGroup}>
          <button onClick={addTask} style={styles.button}>
            Add Task
          </button>
          <button onClick={getTask} style={styles.button}>
            Get Tasks
          </button>
          <button onClick={deleteTask} style={styles.deleteButton}>
            Delete Tasks
          </button>
        </div>
      </div>

      {/* Task List */}
      <div style={styles.taskContainer}>
        <h3>Tasks:</h3>
        {tasks.length === 0 ? (
          <p>No tasks found</p>
        ) : (
          <ul>
            {tasks.map((t, index) => (
              <li key={index}>{t}</li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    fontFamily: "Arial",
    padding: "30px",
  },
  card: {
    margin: "20px auto",
    padding: "20px",
    width: "300px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    boxShadow: "0px 2px 10px rgba(0,0,0,0.1)",
  },
  input: {
    width: "90%",
    padding: "8px",
    margin: "10px 0",
  },
  buttonGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  button: {
    padding: "10px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  deleteButton: {
    padding: "10px",
    backgroundColor: "red",
    color: "white",
    border: "none",
    cursor: "pointer",
  },
  taskContainer: {
    marginTop: "20px",
  },
};