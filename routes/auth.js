const express = require('express');
const router = express.Router();
const supabase = require('../supabase');

// --- Sign Up Endpoint ---
router.post('/signup', async (request, response) => {
    const { email, password } = request.body;

    const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password
    });

    if (error) {
        return response.status(400).json({ error: error.message });
    }

    response.json({ message: "User created successfully!", user: data.user });
});

// --- Login Endpoint ---
router.post('/login', async (request, response) => {
    const { email, password } = request.body;

    const { data, error } = await supabase.auth.signInWithPassword({
        email: email,
        password: password
    });

    if (error) {
        return response.status(400).json({ error: error.message });
    }

    response.json({
        message: "Logged in successfully!",
        token: data.session.access_token
    });
});

module.exports = router;
