import { routeRequest } from "./routes/taskRoutes";

Bun.serve({
  port: 3000,
  fetch(req) {
    return routeRequest(req);
  },
});

console.log("🚀 Task Service running at http://localhost:3000");