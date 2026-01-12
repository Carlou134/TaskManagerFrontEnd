export interface Task {
  id: number;
  userId: number;
  name: string;
  description: string;
  priority: Priority;
  isCompleted: boolean;
  createDate: Date;
  userName: string;
}

enum Priority{
  Low = 1,
  Medium = 2,
  High = 3
}
