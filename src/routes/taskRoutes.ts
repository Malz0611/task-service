import { createTask , getAllTasks , getTaskById } from "../handlers/taskHandler";

export async function routeRequest(req: Request): Promise<Response> {
  const url = new URL(req.url);
  
  if (req.method === "GET" && url.pathname === "/tasks") {
    return getAllTasks();
  }
  if (req.method === "GET" && url.pathname.startsWith("/tasks/")) {
  const id = Number(url.pathname.split("/")[2]);

  return getTaskById(id);
}

  if (req.method === "POST" && url.pathname === "/tasks") {
    return createTask(req);
  }

  

  return Response.json(
    { error: "Route not found" },
    { status: 404 }
  );
}