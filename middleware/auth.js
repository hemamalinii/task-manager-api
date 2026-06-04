const { createClient } = require('@supabase/supabase-js');
const supabase = require('../supabase'); // Import our global supabase client

// --- Authentication Middleware ---
// Think of this like a bouncer at a club. Every time someone tries to access a protected route (like creating a task),
// this function checks if they have a valid VIP wristband (the token).
const authenticate = async (request, response, next) => {
    // 1. Look for the token in the headers of the request (usually sent as "Authorization: Bearer <token>")
    const authHeader = request.headers['authorization'];
    
    if (!authHeader) {
        return response.status(401).json({ error: "Missing authorization header. Please log in." });
    }

    // 2. Extract just the token part (remove the "Bearer " word)
    const token = authHeader.split(' ')[1];

    // 3. Ask Supabase to verify if this token is real and belongs to a user
    const { data, error } = await supabase.auth.getUser(token);

    if (error || !data.user) {
        return response.status(401).json({ error: "Invalid token. Please log in again." });
    }

    // 4. Create a special Supabase client JUST for this request, using the user's token!
    // This is important so the database knows exactly who is making the request for Row Level Security.
    request.supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY, {
        global: { headers: { Authorization: `Bearer ${token}` } }
    });

    // 5. If the token is good, attach the user's details to the 'request' so our next functions can use it
    request.user = data.user;
    
    // 6. Tell Express to move on to the actual endpoint function (the 'next' step)
    next();
};

module.exports = authenticate;
