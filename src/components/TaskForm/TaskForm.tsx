import React, { useState } from "react";
import type { TaskFormData } from "../../types";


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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); 

    if (!formData.title.trim()) {
      alert("Please enter a workout title before saving.");
      return;
    }

    props.onSubmit(formData);

    setFormData({
      title: "",
      description: "",
      status: "planned",
      intensity: "medium",
      date: "",
    });
  };

 return (
  <section>
    <h2>Add / Edit Workout</h2>
    <p>Create a new workout or update an existing one.</p>

  <form onSubmit={handleSubmit}>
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
        placeholder="Describe the workout"
      />
    </div>

    <div>
      <label htmlFor="status">Status</label>
      <select
        id="status"
        name="status"
        value={formData.status}
        onChange={handleChange}
      >
        <option value="planned">Planned</option>
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
      </div>

    <div>
      <label htmlFor="intensity">Intensity</label>
      <select
        id="intensity"
        name="intensity"
        value={formData.intensity}
        onChange={handleChange}
      >
        <option value="low">Low (easy / recovery)</option>
        <option value="medium">Medium (normal training)</option>
        <option value="high">High (hard session)</option>
      </select>
    </div>

    <div>
      <label htmlFor="date">Workout Date</label>
      <input
        type="date"
        id="date"
        name="date"
        value={formData.date}
        onChange={handleChange}
      />
    </div>

    <button type="submit">Save Workout</button>

  </form>

  </section>

  );
};

export default TaskForm;
