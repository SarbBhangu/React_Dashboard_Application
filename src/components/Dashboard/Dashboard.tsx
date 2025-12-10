import TaskForm from '../TaskForm/TaskForm';
import TaskFilter from '../TaskFilter/TaskFilter';
import TaskList from '../TaskList/TaskList';

const Dashboard = () => {
  return (
    <main>
      <TaskForm />
      <TaskFilter />
      <TaskList />
    </main>
  );
};

export default Dashboard;
