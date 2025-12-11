# Workout Dashboard

This project is a Workout Management Dashboard built for the Per Scholas SBA (Skills-Based Assessment).  
It demonstrates understanding of:

- React components  
- Props & state  
- Lifting state up  
- Controlled forms  
- Filtering data  
- Utility functions  
- TypeScript typing  
- Local storage persistence (optional feature)  
- Component composition  

The app allows users to add workouts, filter them, mark them as completed, and delete them.

---
## Project File Structure

```
task-dashboard/
├── src/
│ ├── components/
│ │ ├── TaskList/
│ │ │ ├── TaskList.tsx
│ │ │ └── TaskItem.tsx
│ │ ├── TaskForm/
│ │ │ └── TaskForm.tsx
│ │ ├── TaskFilter/
│ │ │ └── TaskFilter.tsx
│ │ └── Dashboard/
│ │ └── Dashboard.tsx
│ ├── types/
│ │ └── index.ts
│ ├── utils/
│ │ └── taskUtils.ts
│ ├── App.tsx
│ └── main.tsx
├── package.json
```

---

##  Props 

### **TaskForm Component**

**Props:**

```ts
export interface TaskFormProps {
  onSubmit: (data: TaskFormData) => void;
}
```

### **TaskFilter Component**

**Props:**

```ts
export interface TaskFilterProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}
```

### **TaskList Component**

**Props:**

```ts
export interface TaskListProps {
  tasks: Task[];
  onCompleteTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
}
```
### **TaskItem Component**

**Props:**

```ts
export interface TaskItemProps {
  task: Task;
  onComplete?: () => void;
  onDelete?: () => void;
}
```
## How To Run
- npm install
- npm run dev

## Reflection
In this project, I used React by creating small components and managing state both globally in the Dashboard and locally inside the form and filters. TypeScript helped me keep my data organized and avoid errors. My biggest challenge was learning how to pass data and functions between components, but lifting the main state to the Dashboard made everything easier to understand. I also chose to keep prop types inside each component file so the code stayed cleaner and easier to follow

