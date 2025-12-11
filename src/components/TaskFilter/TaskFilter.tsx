import type { FilterOptions, TaskStatus, WorkoutIntensity } from "../../types";

export interface TaskFilterProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

const TaskFilter = (props: TaskFilterProps) => {
  const handleChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    const name = e.target.name;   // "status", "intensity", or "search"
    const value = e.target.value;

    const newFilters: FilterOptions = {
      ...props.filters,
    };

    if (name === "status") {
      if (value === "") {
        newFilters.status = undefined;
      } else {
        newFilters.status = value as TaskStatus;
      }
    }

    if (name === "intensity") {
      if (value === "") {
        newFilters.intensity = undefined;
      } else {
        newFilters.intensity = value as WorkoutIntensity;
      }
    }

    if (name === "search") {
      if (value === "") {
        newFilters.search = undefined;
      } else {
        newFilters.search = value;
      }
    }

    props.onFilterChange(newFilters);
  };

  return (
    <section>
      <h2>Filter & Search Workouts</h2>
      <p>Filter by status, intensity, or search by workout name.</p>

      <form>
        <div>
          <label htmlFor="statusFilter">Status</label>
          <select
            id="statusFilter"
            name="status"
            value={props.filters.status ?? ""}
            onChange={handleChange}
          >
            <option value="">All</option>
            <option value="planned">Planned</option>
            <option value="in_progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        <div>
          <label htmlFor="intensityFilter">Intensity</label>
          <select
            id="intensityFilter"
            name="intensity"
            value={props.filters.intensity ?? ""}
            onChange={handleChange}
          >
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
            value={props.filters.search ?? ""}
            onChange={handleChange}
          />
        </div>
      </form>
    </section>
  );
};

export default TaskFilter;





