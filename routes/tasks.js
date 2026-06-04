const express = require('express');
const router = express.Router();
const authenticate = require('../middleware/auth');

// We apply the 'authenticate' middleware to ALL routes in this file!
// This means we don't have to write it in every single route.
router.use(authenticate);

// --- Create a Task Endpoint ---
router.post('/', async (request, response) => {
    const { title, description } = request.body;

    const { data, error } = await request.supabase
        .from('tasks')
        .insert([
            {
                title: title,
                description: description,
                user_id: request.user.id 
            }
        ])
        .select();

    if (error) {
        return response.status(400).json({ error: error.message });
    }

    response.status(201).json({ message: "Task created!", task: data[0] });
});

// --- Get All Tasks Endpoint ---
router.get('/', async (request, response) => {
    const { data, error } = await request.supabase
        .from('tasks')
        .select('*')
        .eq('user_id', request.user.id);

    if (error) {
        return response.status(400).json({ error: error.message });
    }

    response.json({ tasks: data });
});

// --- Update a Task Endpoint ---
router.put('/:id', async (request, response) => {
    const taskId = request.params.id;
    const updates = request.body;

    const { data, error } = await request.supabase
        .from('tasks')
        .update(updates)
        .eq('id', taskId)
        .eq('user_id', request.user.id)
        .select();

    if (error) {
        return response.status(400).json({ error: error.message });
    }

    if (data.length === 0) {
        return response.status(404).json({ error: "Task not found, or you don't own it!" });
    }

    response.json({ message: "Task updated!", task: data[0] });
});

// --- Delete All Completed Tasks Endpoint ---
// IMPORTANT: We put this BEFORE the /:id route, otherwise Express would think "completed" is an ID!
router.delete('/completed', async (request, response) => {
    // Delete all tasks where is_complete is true AND they belong to the user
    const { data, error } = await request.supabase
        .from('tasks')
        .delete()
        .eq('is_complete', true)
        .eq('user_id', request.user.id)
        .select();

    if (error) {
        return response.status(400).json({ error: error.message });
    }

    response.json({ message: `Successfully deleted ${data.length} completed task(s)!`, deleted: data });
});

// --- Delete a Task Endpoint ---
router.delete('/:id', async (request, response) => {
    const taskId = request.params.id;

    const { data, error } = await request.supabase
        .from('tasks')
        .delete()
        .eq('id', taskId)
        .eq('user_id', request.user.id)
        .select();

    if (error) {
        return response.status(400).json({ error: error.message });
    }

    if (data.length === 0) {
        return response.status(404).json({ error: "Task not found, or you don't own it!" });
    }

    response.json({ message: "Task deleted successfully!" });
});

module.exports = router;
