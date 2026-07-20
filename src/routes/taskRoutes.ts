import { createTask , getAllTasks } from "../handlers/taskHandler";

export async function routeRequest(req: Request): Promise<Response> {
  const url = new URL(req.url);
  
  if (req.method === "GET" && url.pathname === "/tasks") {
    return getAllTasks();
  }

  if (req.method === "POST" && url.pathname === "/tasks") {
    return createTask(req);
  }

  

  return Response.json(
    { error: "Route not found" },
    { status: 404 }
  );
}