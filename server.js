require('dotenv').config();
const express = require('express');

// Import our newly organized route files
const authRoutes = require('./routes/auth');
const taskRoutes = require('./routes/tasks');

const app = express();
app.use(express.json()); // Allow our app to read JSON data

// 1. Root Endpoint (just to say hello)
app.get('/', (request, response) => {
    response.send('Hello from the refactored Task Manager API!');
});

// 2. Attach our organized routes to the main app
// Any request starting with /auth will go to the authRoutes file (e.g. /auth/signup)
app.use('/auth', authRoutes);

// Any request starting with /tasks will go to the taskRoutes file
app.use('/tasks', taskRoutes);

// 3. Start the server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running beautifully on http://localhost:${PORT}`);
});