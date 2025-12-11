import type { TaskFormData } from "../../types";
import { useState } from "react";

export interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
}

const TaskForm = (props: TaskFormProps) => {
   
  const [formData, setFormData] = useState<TaskFormData>({
    title: "",
    description: "",
    status: "planned",
    intensity: "medium",
    date: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

 return (
  <section>
    <h2>Add / Edit Workout</h2>
    <p>Create a new workout or update an existing one.</p>

    <div>
      <label htmlFor="title">Workout Title</label>
      <input
        type="text"
        id="title"
        name="title"
        value={formData.title}
        onChange={handleChange}
        placeholder="e.g. Upper Body Strength"
      />
    </div>

    <div>
      <label htmlFor="description">Description</label>
      <textarea
        id="description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Describe the workout... e.g. 4 sets of 12 bench press"
      />
    </div>

  </section>

  );
};

export default TaskForm;
