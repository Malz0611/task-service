import { createTask , getAllTasks , getTaskById, updateTask, deleteTask } from "../handlers/taskHandler";

export async function routeRequest(req: Request): Promise<Response> {
  const url = new URL(req.url);
  const method = req.method;
  
  if (req.method === "GET" && url.pathname === "/tasks") {
  const status = url.searchParams.get("status");

  return getAllTasks(status ?? undefined);
}
  
  if (req.method === "GET" && url.pathname.startsWith("/tasks/")) {
  const id = Number(url.pathname.split("/")[2]);

  return getTaskById(id);
}


  if (req.method === "PUT" && url.pathname.startsWith("/tasks/")) {
    const id = Number(url.pathname.split("/")[2]);
    return updateTask(req, id);
  }

  if (req.method === "DELETE" && url.pathname.startsWith("/tasks/")) {
    const id = Number(url.pathname.split("/")[2]);
    return deleteTask(id);
  }

  if (req.method === "POST" && url.pathname === "/tasks") {
    return createTask(req);
  }
  if (req.method === "GET" && url.pathname === "/health") {
  return Response.json(
    {
      status: "ok",
    },
    { status: 200 }
  );
}

  return  Response.json(
    { error: "Route not found" },
    { status: 404 }
  );
}