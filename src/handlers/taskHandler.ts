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


export function getAllTasks(status?: string): Response {
  if (status) {
    const filteredTasks = tasks.filter(
      (task) => task.status === status
    );

    return Response.json(filteredTasks, {
      status: 200,
    });
  }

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
export async function updateTask(
  req: Request,
  id: number
): Promise<Response> {
  const task = tasks.find((task) => task.id === id);

  if (!task) {
    return Response.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  const body = await req.json() as any;

  if (body.title !== undefined) {
    task.title = body.title;
  }

  if (body.description !== undefined) {
    task.description = body.description;
  }

  if (body.priority !== undefined) {
    task.priority = body.priority;
  }

  if (body.status !== undefined) {
    task.status = body.status;
  }

  task.updatedAt = new Date();

  return Response.json(task, { status: 200 });
}
export function deleteTask(id: number): Response {
  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return Response.json(
      { error: "Task not found" },
      { status: 404 }
    );
  }

  tasks.splice(index, 1);

  return Response.json(
    { message: "Task deleted successfully" },
    { status: 200 }
  );
}