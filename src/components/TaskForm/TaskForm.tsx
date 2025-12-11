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
  
  return (
    <section>
      <h2>Add / Edit Workout</h2>
      <p>Create a new workout or update an existing one.</p>
      {/* Form fields will go here */}
    </section>
  );
};

export default TaskForm;
