import type { Task } from "../../types";

export interface TaskItemProps {
  task: Task;
}

const TaskItem = (props: TaskItemProps) => {
  const t = props.task;

  return (
    <li>
      <h3>{t.title}</h3>
      <p>{t.description}</p>
      <p>Status: {t.status}</p>
      <p>Intensity: {t.intensity}</p>
      <p>Date: {t.date}</p>
    </li>
  );
};

export default TaskItem;

