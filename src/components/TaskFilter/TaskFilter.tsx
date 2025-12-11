import type { FilterOptions } from "../../types";

export interface TaskFilterProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

const TaskFilter = (props: TaskFilterProps) => {
  return (
    <section>
      <h2>Filter & Search Workouts</h2>
      <p>Filter by status, intensity, or search by workout name.</p>

      <form>
        <div>
          <label htmlFor="statusFilter">Status</label>
          <select id="statusFilter" name="status">
            <option value="">All</option>
            <option value="planned">Planned</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div>
          <label htmlFor="intensityFilter">Intensity</label>
          <select id="intensityFilter" name="intensity">
            <option value="">All</option>
            <option value="low">Low (easy / recovery)</option>
            <option value="medium">Medium (normal training)</option>
            <option value="high">High (hard session)</option>
          </select>
        </div>

        <div>
          <label htmlFor="searchFilter">Search</label>
          <input
            id="searchFilter"
            name="search"
            type="text"
            placeholder="Search by workout title"
          />
        </div>
      </form>
    </section>
  );
};

export default TaskFilter;



