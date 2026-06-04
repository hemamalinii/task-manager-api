const { createClient } = require('@supabase/supabase-js');
require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

// Create a single 'supabase' object that we will use to talk to our database globally
const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = supabase;
