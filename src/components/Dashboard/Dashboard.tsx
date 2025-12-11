import { useState } from "react";
import TaskForm from "../TaskForm/TaskForm";
import TaskFilter from "../TaskFilter/TaskFilter";
import TaskList from "../TaskList/TaskList";
import type { Task, TaskFormData } from "../../types";

const Dashboard = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleAddTask = (formData: TaskFormData) => {
    const newTask: Task = {
      id: crypto.randomUUID(), 
      title: formData.title,
      description: formData.description,
      status: formData.status,
      intensity: formData.intensity,
      date: formData.date,
    };

    setTasks([...tasks, newTask]);

    console.log("New workout added:", newTask);
  };

  return (
    <main>
      <TaskForm onSubmit={handleAddTask} />
      <TaskFilter />
      <TaskList />
    </main>
  );
};

export default Dashboard;

