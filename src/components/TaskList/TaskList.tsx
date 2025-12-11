import type { Task } from "../../types";
import TaskItem from "./TaskItem";

export interface TaskListProps {
  tasks: Task[];
  onCompleteTask: (taskId: string) => void;
}

const TaskList = (props: TaskListProps) => {
  return (
    <section>
      <h2>Workout Sessions</h2>

      <ul>
        {props.tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            onComplete={() => props.onCompleteTask(task.id)}
          />
        ))}
      </ul>

    </section>
  );
};

export default TaskList;

