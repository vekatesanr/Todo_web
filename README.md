# React + Express Todo App 📝

A beginner-friendly full-stack application with React frontend and Express.js backend.

## Project Structure

```
.
├── backend/           # Express.js API server
│   ├── server.js      # Main server file
│   └── package.json   # Dependencies
├── frontend/          # React application
│   ├── src/
│   │   ├── App.js         # Main component
│   │   ├── App.css        # App styles
│   │   ├── index.js       # Entry point
│   │   └── components/    # Reusable components
│   ├── public/
│   │   └── index.html     # HTML template
│   └── package.json       # Dependencies
└── README.md

```

## Features

- ✅ Create tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Fetch tasks from backend API
- ✅ Error handling
- ✅ Loading states
- ✅ Beautiful UI with gradient background

## Getting Started

### Prerequisites
- Node.js and npm installed

### Backend Setup

1. Navigate to backend folder:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the server:
   ```bash
   npm start
   ```
   Server will run on `http://localhost:5000`

   For development with auto-reload:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Open a new terminal and navigate to frontend folder:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React app:
   ```bash
   npm start
   ```
   App will open at `http://localhost:3000`

## API Endpoints

### Tasks

- **GET** `/api/tasks` - Get all tasks
- **GET** `/api/tasks/:id` - Get a specific task
- **POST** `/api/tasks` - Create a new task
  - Body: `{ "title": "Task title" }`
- **PUT** `/api/tasks/:id` - Update a task
  - Body: `{ "title": "New title", "completed": true }`
- **DELETE** `/api/tasks/:id` - Delete a task
- **GET** `/api/health` - Health check

## Learning Resources

This project teaches:
- React hooks (useState, useEffect)
- Fetch API for HTTP requests
- Express.js routing
- CORS handling
- REST API design
- Component composition

## Troubleshooting

**Port already in use?**
- Change the PORT in `backend/server.js`
- Update the proxy in `frontend/package.json`

**Can't connect to backend?**
- Make sure backend is running on port 5000
- Check CORS is enabled in Express server
- Check browser console for errors

## Next Steps

- Add a database (MongoDB or PostgreSQL)
- Add authentication (JWT)
- Add task categories/tags
- Add due dates
- Deploy to production

Happy coding! 🚀
