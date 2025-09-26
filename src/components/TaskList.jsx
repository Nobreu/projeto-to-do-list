import { useEffect, useRef, useState } from "react";

function TaskItem({ task, toggleComplete, updateTimeSpent }) {
  const [timeLeft, setTimeLeft] = useState(task.duration * 60); // em segundos
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef(null);

  // Controla o cronômetro
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            return 0;
          }
          updateTimeSpent(task.id, 1);
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning, task.id, updateTimeSpent]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <li className="flex justify-between items-center p-2 border rounded mb-2">
      <div>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleComplete(task.id)}
          className="mr-2"
        />
        <span className={task.completed ? "line-through" : ""}>{task.title}</span>
        <p className="text-sm text-gray-500">Tempo gasto: {task.timeSpent}s</p>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-sm">
          ⏱ {minutes}:{seconds.toString().padStart(2, "0")}
        </span>
        <button
          onClick={() => setIsRunning(!isRunning)}
          className={`px-2 rounded ${isRunning ? "bg-red-500 text-white" : "bg-green-500 text-white"}`}
        >
          {isRunning ? "Pausar" : "Iniciar"}
        </button>
      </div>
    </li>
  );
}

export default function TaskList({ tasks, toggleComplete, updateTimeSpent }) {
  return (
    <ul>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          toggleComplete={toggleComplete}
          updateTimeSpent={updateTimeSpent}
        />
      ))}
    </ul>
  );
}
