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

    setTasks((prevTasks) => [...prevTasks, newTask]);
  };

 const handleCompleteTask = (taskId: string) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => task.id === taskId ? { ...task, status: "completed" } : task
      )
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
  };


  return (
   <main>
      <section>
        <h2>Workout Dashboard</h2>
        <p>Plan and track your training sessions.</p>
      </section>

      <TaskForm onSubmit={handleAddTask} />
      <TaskFilter />

      <TaskList
        tasks={tasks}
        onCompleteTask={handleCompleteTask}
        onDeleteTask={handleDeleteTask}
      />
    </main>
  );
};

export default Dashboard;

