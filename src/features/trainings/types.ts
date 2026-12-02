export interface IWorkout {
  id: number;
  title: string;
  description: string;
  duration: number;
  difficulty: string;
  category: string;
}

export interface ILevel {
  id: number;
  title: string;
  description: string;
  required_xp: number;
  workouts: IWorkout[];
}

export interface TrainingLevel {
  id: number;
  title: string;
  description: string;
  workoutCount: number;
  difficulty: string;
  xp: number;
}
