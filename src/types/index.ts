export type TaskStatus = "planned" | "in_progress" | "completed";
export type WorkoutIntensity = "low" | "medium" | "high";

export interface Task {
  id: string;
  title: string;               
  description: string;         
  status: TaskStatus;          
  intensity: WorkoutIntensity; 
  date: string;                
}

export interface TaskFormData {
  title: string;
  description: string;
  status: TaskStatus;
  intensity: WorkoutIntensity;
  date: string;
}

export interface FilterOptions {
  status?: TaskStatus;
  intensity?: WorkoutIntensity;
  search?: string;
}

