import type { Task } from "../../types";

export interface TaskItemProps {
  task: Task;
  onComplete?: () => void;
  onDelete?: () => void;
}

const TaskItem = (props: TaskItemProps) => {
  const t = props.task;
  const isCompleted = t.status === "completed";

  return (
      <li>
      <h3>{t.title}</h3>
      <p>{t.description}</p>
      <p>Status: {t.status}</p>
      <p>Intensity: {t.intensity}</p>
      <p>Date: {t.date}</p>

      {!isCompleted && props.onComplete && (
        <button type="button" onClick={props.onComplete}>
          Mark as Completed
        </button>
      )}

      {isCompleted && <p>✅ Completed</p>}

      {props.onDelete && (
        <button type="button" onClick={props.onDelete}>
          Delete
        </button>
      )}
    </li>
  );
};

export default TaskItem;

