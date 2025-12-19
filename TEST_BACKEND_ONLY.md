# Testing Backend API Without Flutter

If Flutter is not installed, you can still test the backend API using these methods:

## Prerequisites

- Backend server running (see QUICK_START.md Step 2)
- Any HTTP client (browser, Postman, curl, etc.)

## Method 1: Using Browser (GET requests only)

1. Start the backend server:
```bash
cd backend
npm start
```

2. Open browser and test:
   - Health check: `http://localhost:3000/health`
   - Get all tasks: `http://localhost:3000/api/tasks`
   - Get task by ID: `http://localhost:3000/api/tasks/{task-id}`

## Method 2: Using curl (Command Line)

### Health Check
```bash
curl http://localhost:3000/health
```

### Create a Task
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Test Task\",\"description\":\"Urgent: Schedule a safety meeting with John Smith on 12/25/2024\"}"
```

### Get All Tasks
```bash
curl http://localhost:3000/api/tasks
```

### Get Tasks with Filters
```bash
curl "http://localhost:3000/api/tasks?status=pending&category=safety&priority=high"
```

### Update a Task
```bash
curl -X PATCH http://localhost:3000/api/tasks/{task-id} \
  -H "Content-Type: application/json" \
  -d "{\"status\":\"in_progress\"}"
```

### Delete a Task
```bash
curl -X DELETE http://localhost:3000/api/tasks/{task-id}
```

## Method 3: Using PowerShell (Invoke-WebRequest)

### Health Check
```powershell
Invoke-WebRequest -Uri http://localhost:3000/health | Select-Object -ExpandProperty Content
```

### Create a Task
```powershell
$body = @{
    title = "Test Task"
    description = "Urgent: Schedule a safety meeting with John Smith on 12/25/2024"
} | ConvertTo-Json

Invoke-WebRequest -Uri http://localhost:3000/api/tasks -Method POST -Body $body -ContentType "application/json" | Select-Object -ExpandProperty Content
```

### Get All Tasks
```powershell
Invoke-WebRequest -Uri http://localhost:3000/api/tasks | Select-Object -ExpandProperty Content
```

## Method 4: Using Postman

1. Download [Postman](https://www.postman.com/downloads/)
2. Create a new request
3. Set method and URL (e.g., `POST http://localhost:3000/api/tasks`)
4. Add headers: `Content-Type: application/json`
5. Add JSON body:
```json
{
  "title": "Test Task",
  "description": "Urgent: Schedule a safety meeting with John Smith on 12/25/2024"
}
```
6. Send request

## Expected Responses

### Successful Task Creation (201)
```json
{
  "success": true,
  "message": "Task created successfully",
  "data": {
    "id": "uuid-here",
    "title": "Test Task",
    "description": "...",
    "status": "pending",
    "category": "safety",
    "priority": "high",
    "extracted_entities": {
      "dates": ["12/25/2024"],
      "person_names": ["John Smith"],
      "locations": [],
      "action_verbs": ["schedule"]
    },
    "suggested_actions": [
      "Conduct safety assessment",
      "Review compliance requirements",
      ...
    ]
  }
}
```

### Get Tasks (200)
```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "total": 1,
    "limit": 20,
    "offset": 0,
    "has_more": false
  }
}
```

## Testing Auto-Classification

Try creating tasks with different descriptions to see auto-classification:

1. **Scheduling**: "Schedule a meeting tomorrow"
2. **Finance**: "Review the budget for Q4"
3. **Technical**: "Repair the equipment in building A"
4. **Safety**: "Conduct safety inspection"
5. **High Priority**: "Urgent task that needs immediate attention"
6. **Low Priority**: "Minor issue, handle when possible"

The system will automatically classify category, priority, and extract entities!

