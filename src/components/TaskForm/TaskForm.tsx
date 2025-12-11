import type { TaskFormData } from "../../types";

export interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
}

const TaskForm = (props: TaskFormProps) => {
  return (
    <section>
      <h2>Add / Edit Workout</h2>
      <p>Create a new workout or update an existing one.</p>
      {/* Form fields will go here */}
    </section>
  );
};

export default TaskForm;
