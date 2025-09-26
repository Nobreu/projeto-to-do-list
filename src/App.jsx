import { useState, useMemo } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Stats from "./components/Stats";

export default function App() {
  const [tasks, setTasks] = useState([]);

  const addTask = (title, duration) => {
    const newTask = {
      id: Date.now(),
      title,
      duration, // em minutos
      completed: false,
      timeSpent: 0 // acumulado em segundos
    };
    setTasks([...tasks, newTask]);
  };

  const toggleComplete = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const updateTimeSpent = (id, seconds) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, timeSpent: task.timeSpent + seconds } : task
    ));
  };

  // Estatísticas com useMemo
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const avgTime = tasks.length > 0
      ? (tasks.reduce((acc, t) => acc + t.timeSpent, 0) / tasks.length).toFixed(0)
      : 0;

    return { total, completed, avgTime };
  }, [tasks]);

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">To-Do List com Timer</h1>

      <TaskForm addTask={addTask} />
      <TaskList tasks={tasks} toggleComplete={toggleComplete} updateTimeSpent={updateTimeSpent} />
      <Stats stats={stats} />
    </div>
  );
}
