
import { useState, useEffect } from "react";
import "./App.css";

import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";

function App() {
  const [task, setTask] = useState("");
  const [activeView, setActiveView] = useState("Dashboard");

  // Load saved tasks
  const [tasks, setTasks] = useState(() => {
    try {
      const savedTasks = localStorage.getItem("tasks");

      if (savedTasks) {
        return JSON.parse(savedTasks).map((item, index) => ({
          ...item,
          id: item.id ?? `old-${index}`,
          important: item.important ?? false
        }));
      }

      return [];
    } catch (error) {
      console.error("Error loading tasks:", error);
      return [];
    }
  });

  // Save tasks automatically
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  // Add task
  function addTask() {
    if (task.trim() !== "") {
      setTasks((prevTasks) => [
        ...prevTasks,
        {
          id: crypto.randomUUID(),
          text: task.trim(),
          completed: false,
          important: false,
          createdAt: new Date().toISOString()
        }
      ]);

      setTask("");
    }
  }

  // Delete task
  function deleteTask(id) {
    setTasks((prevTasks) =>
      prevTasks.filter((item) => item.id !== id)
    );
  }

  // Complete or uncomplete task
  function toggleTask(id) {
    setTasks((prevTasks) =>
      prevTasks.map((item) =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  }

  // Edit task
  function editTask(id, newText) {
    setTasks((prevTasks) =>
      prevTasks.map((item) =>
        item.id === id
          ? { ...item, text: newText }
          : item
      )
    );
  }

  // Mark important
  function toggleImportant(id) {
    setTasks((prevTasks) =>
      prevTasks.map((item) =>
        item.id === id
          ? { ...item, important: !item.important }
          : item
      )
    );
  }

  // Statistics
  const totalTasks = tasks.length;

  const completedTasks = tasks.filter(
    (item) => item.completed
  ).length;

  const pendingTasks = totalTasks - completedTasks;

  // Progress percentage
  const progress =
    totalTasks === 0
      ? 0
      : Math.round((completedTasks / totalTasks) * 100);

  // Dynamic greeting
  const currentHour = new Date().getHours();

  const greeting =
    currentHour < 12
      ? "Good morning"
      : currentHour < 17
      ? "Good afternoon"
      : "Good evening";

  // Today's date
  const formattedDate = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

  // Display tasks based on selected menu
  const displayedTasks =
    activeView === "Dashboard"
      ? tasks.filter((item) => !item.completed)
      : activeView === "Completed"
      ? tasks.filter((item) => item.completed)
      : activeView === "Important"
      ? tasks.filter((item) => item.important)
      : tasks.filter((item) => !item.completed);

  return (
    <div className="dashboard">

      {/* Left Spider-Man */}
      <div className="spiderman-container spiderman-left">
        <img src="/spiderman-left.png" alt="Spider-Man left" />
      </div>

      {/* Right Spider-Man */}
      <div className="spiderman-container spiderman-right">
        <img src="/spiderman.png" alt="Spider-Man right" />
      </div>

      {/* Sidebar */}
      <aside className="sidebar">

        <h2 className="logo">✦ FocusFlow</h2>

        <nav>
          <p className="nav-heading">MENU</p>

          <button
            className={activeView === "Dashboard" ? "active" : ""}
            onClick={() => setActiveView("Dashboard")}
          >
            ▦ Dashboard
          </button>

          <button
            className={activeView === "My Tasks" ? "active" : ""}
            onClick={() => setActiveView("My Tasks")}
          >
            ◷ My Tasks
          </button>

          <button
            className={activeView === "Important" ? "active" : ""}
            onClick={() => setActiveView("Important")}
          >
            ☆ Important
          </button>

          <button
            className={activeView === "Completed" ? "active" : ""}
            onClick={() => setActiveView("Completed")}
          >
            ✓ Completed
          </button>
        </nav>

        <div className="sidebar-bottom">
          <h3>Stay focused.</h3>
          <p>Make every day count.</p>
        </div>

      </aside>

      {/* Main content */}
      <main className="main-content">

        {/* Welcome */}
        <header className="top-bar">

          <div className="welcome-content">

            <p className="welcome">
              YOUR PRODUCTIVITY SPACE
            </p>

            <h1>{greeting}! 👋</h1>

            <p className="subtitle">
              Let's make today productive.
            </p>

            <p className="current-date">
              📅 {formattedDate}
            </p>

          </div>

        </header>

        {/* Statistics */}
        <section className="task-stats">

          <div className="stat-box total">
            <div className="stat-icon">📋</div>
            <p>Total Tasks</p>
            <h2>{totalTasks}</h2>
            <small>All your tasks</small>
          </div>

          <div className="stat-box completed-stat">
            <div className="stat-icon">✓</div>
            <p>Completed</p>
            <h2>{completedTasks}</h2>
            <small>Tasks finished</small>
          </div>

          <div className="stat-box pending">
            <div className="stat-icon">⏳</div>
            <p>Pending</p>
            <h2>{pendingTasks}</h2>
            <small>Tasks remaining</small>
          </div>

        </section>

        {/* Daily progress */}
        <section className="progress-section">

          <div className="progress-info">

            <p className="welcome">
              YOUR DAILY ACHIEVEMENT
            </p>

            <h2>Daily Progress</h2>

            <p className="subtitle">
              {progress === 100
                ? "Amazing! You completed all your tasks! 🎉"
                : progress >= 50
                ? "Great work! Keep going. 💪"
                : "Every completed task brings you closer."}
            </p>

            <div className="progress-details">
              <span>
                {completedTasks} of {totalTasks} tasks completed
              </span>

              <span>{progress}%</span>
            </div>

          </div>

          <div
            className="progress-circle"
            style={{
              background: `conic-gradient(
                #a78bfa ${progress * 3.6}deg,
                #302744 ${progress * 3.6}deg
              )`
            }}
          >
            <div className="progress-inner">
              <h2>{progress}%</h2>
              <p>Completed</p>
            </div>
          </div>

        </section>

        {/* Tasks section */}
        <section className="tasks-section">

          <div className="section-heading">

            <div>
              <h2>{activeView}</h2>

              <p className="subtitle">
                {activeView === "Dashboard"
                  ? "Your productivity overview."
                  : activeView === "My Tasks"
                  ? "Here are your pending tasks."
                  : activeView === "Important"
                  ? "Your most important tasks."
                  : "Here are your completed tasks."}
              </p>
            </div>

          </div>

          {/* Add task */}
          {(activeView === "Dashboard" ||
            activeView === "My Tasks") && (
            <TaskInput
              task={task}
              setTask={setTask}
              addTask={addTask}
            />
          )}

          {/* Task cards */}
          <TaskList
            tasks={displayedTasks}
            deleteTask={deleteTask}
            toggleTask={toggleTask}
            editTask={editTask}
            toggleImportant={toggleImportant}
          />

          {/* Empty state */}
          {displayedTasks.length === 0 && (
            <div className="empty-state">

              <div className="empty-icon">✦</div>

              <h3>No tasks here</h3>

              <p>
                {activeView === "Important"
                  ? "Mark a task with a star to see it here."
                  : activeView === "Completed"
                  ? "Your completed tasks will appear here."
                  : "Add a task and start being productive!"}
              </p>

            </div>
          )}

        </section>

      </main>
    </div>
  );
}

export default App;
