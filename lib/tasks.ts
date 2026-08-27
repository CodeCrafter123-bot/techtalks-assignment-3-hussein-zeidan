export type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export const tasks: Task[] = [
  {
    id: 1,
    title: "Review Route Handlers",
    completed: false,
  },
  {
    id: 2,
    title: "Test the Tasks API",
    completed: true,
  },
];

export function getNextTaskId(): number {
  if (tasks.length === 0) {
    return 1;
  }

  return Math.max(...tasks.map((task) => task.id)) + 1;
}