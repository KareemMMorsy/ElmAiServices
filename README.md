# FirstElmTask - REST API Backend

Node.js + Express backend with clean service-based architecture for remote API integration.

## Setup

### Prerequisites
- Node.js 18+ (for built-in fetch API support)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set environment variables (optional):
```bash
# Server port (default: 3000)
PORT=3000

# Remote server base URL (default: http://localhost:7070/Smart2Go)
REMOTE_SERVER_BASE_URL=http://localhost:7070/Smart2Go
```

3. Start the server:
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port you configured).

## API Endpoints

### Base URL
```
http://localhost:3000/api
```

### 1. Login

**POST** `/api/auth/login`

Authenticates user and saves session token for subsequent API calls.

**Request Body:**
```json
{
  "username": "your_username",
  "password": "your_password"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "sessionToken": "token_value",
    "user": "User Full Name"
  }
}
```

**Note:** Session token is automatically saved and used for all other API calls.

---

### 2. Create Rest Config

**POST** `/api/integration/create-rest-config`

Creates a REST operation configuration on the remote server.

**Request Body:**
```json
{
  "headers": [
    { "key": "HeaderName", "value": "HeaderValue" }
  ],
  "params": [
    {
      "name": "paramName",
      "value": "paramValue",
      "isQueryParam": false,
      "isFile": false,
      "isFormData": false
    }
  ],
  "requestBodyParams": [],
  "httpMethod": "POST",
  "url": "https://example.com/api",
  "operationName": "MyOperation",
  "requestBody": "{}",
  "response": "",
  "recId": 1075,
  "contentType": 3,
  "readTimeout": 0,
  "maximumRetries": 0,
  "retryDelay": 0,
  "multiPartRequest": false,
  "downloadFile": false,
  "multipleCalls": false
}
```

**Response:**
```json
{
  "success": true,
  "message": "Rest operation saved successfully",
  "data": { /* remote API response */ }
}
```

**Note:** Requires login first. Uses saved session token automatically.

---

### 3. Create Menu

**POST** `/api/integration/create-menu`

Uploads `Menu.NTGapps` file and imports it as a new menu app.

**Request Body:** None (no body required)

**Response:**
```json
{
  "success": true,
  "message": "Menu file uploaded successfully",
  "data": { /* remote importApp API response */ }
}
```

**How it works:**
1. Reads `Menu.NTGapps` file from project root
2. Uploads file to remote server
3. Gets existing menu apps
4. Generates next menu number (e.g., Menu1, Menu2 → Menu3)
5. Imports app with generated identifier (e.g., MN3)

**Note:** 
- Requires login first
- File `Menu.NTGapps` must exist in project root directory
- Automatically generates unique menu number based on existing menus

---

## Error Responses

All endpoints return errors in this format:

```json
{
  "success": false,
  "message": "Error message",
  "data": null
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `400` - Bad Request
- `401` - Unauthorized (session token missing or invalid)
- `404` - Not Found
- `500` - Internal Server Error
- `502` - Bad Gateway (remote server error)

---

## Health Check

**GET** `/health`

Check if server is running.

**Response:**
```json
{
  "success": true,
  "message": "Server is running",
  "data": {
    "timestamp": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## Session Token

After login, the session token is automatically:
- Saved in memory (persists during server runtime)
- Saved to `src/config/session.json` (persists across restarts)
- Used automatically in all subsequent API calls

**Note:** `src/config/session.json` is excluded from git for security.
