# Task Service

A simple REST API built with Bun.js and TypeScript for managing tasks.

## Features

- Create a task
- List all tasks
- Get a task by ID
- Update a task
- Delete a task
- Health check
- Filter tasks by status

## Installation

```bash
bun install
```

## Run the application

```bash
bun run src/index.ts
```

The server runs on:

```
http://localhost:3000
```

## API Endpoints

### Create Task

POST /tasks

Example:

```bash
curl -X POST http://localhost:3000/tasks \
-H "Content-Type: application/json" \
-d '{
"title":"Study Bun",
"description":"Complete assignment",
"priority":"high"
}'
```

### Get All Tasks

```bash
curl http://localhost:3000/tasks
```

### Get Task By ID

```bash
curl http://localhost:3000/tasks/1
```

### Update Task

```bash
curl -X PUT http://localhost:3000/tasks/1 \
-H "Content-Type: application/json" \
-d '{"status":"completed"}'
```

### Delete Task

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

### Health Check

```bash
curl http://localhost:3000/health
```

### Filter Tasks

```bash
curl http://localhost:3000/tasks?status=pending
```