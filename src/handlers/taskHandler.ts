import { randomUUID } from "crypto";
import { tasks } from "../data/taskstore";
import  type { Task, CreateTaskDTO } from "../models/Task";

export async function createTask(req: Request): Promise<Response> {
  const body = (await req.json()) as CreateTaskDTO;

  if (!body.title || !body.description) {
    return Response.json(
      { error: "Title and description are required" },
      { status: 400 }
    );
  }

  const task: Task = {
    id: tasks.length + 1,
    uuid: randomUUID(),
    title: body.title,
    description: body.description,
    priority: body.priority ?? "medium",
    status: "pending",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  tasks.push(task);

  return Response.json(task, { status: 201 });
}
export function getAllTasks(): Response {
  return Response.json(tasks, {
    status: 200,
  });
}
export function getTaskById(id: number): Response {
  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return Response.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  return Response.json(task, { status: 200 });
}