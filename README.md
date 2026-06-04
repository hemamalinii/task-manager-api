# Task Manager API 🚀

A complete backend API for managing tasks, built from scratch to learn Node.js, Express, and Supabase.

## 🛠️ Tools Used
* **Node.js**: The runtime environment that allows us to run Javascript on the server (outside of a browser).
* **Express.js**: A framework for Node.js that makes it incredibly easy to create "endpoints" (URLs) that listen for web requests.
* **Supabase**: A Backend-as-a-Service that provides our PostgreSQL Database and Authentication (User Signup/Login). We interact with it using the `@supabase/supabase-js` library.
* **Dotenv**: A tiny library used to load secret variables (like our database passwords) from a `.env` file so we don't hardcode them into our app.

---

## ⚙️ Setup Instructions

### 1. Supabase Setup
1. Create a free account at [Supabase](https://supabase.com/).
2. Create a new project.
3. Once created, go to **Project Settings -> API** to find your **Project URL** and **anon public key**.
4. Go to **Authentication -> Providers -> Email** and turn OFF "Confirm email" (so we can test easily).
5. Go to the **SQL Editor** in Supabase and run this exact SQL to create the table and enable Row-Level Security:

```sql
create table tasks (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  is_complete boolean default false,
  user_id uuid references auth.users not null
);

alter table tasks enable row level security;

create policy "Users can view their own tasks" on tasks for select using ( auth.uid() = user_id );
create policy "Users can create their own tasks" on tasks for insert with check ( auth.uid() = user_id );
create policy "Users can update their own tasks" on tasks for update using ( auth.uid() = user_id );
create policy "Users can delete their own tasks" on tasks for delete using ( auth.uid() = user_id );
```

### 2. Local Setup
1. Make sure Node.js is installed (`node -v`).
2. Run `npm install express @supabase/supabase-js dotenv`.
3. Create a `.env` file in the root of the project and add your Supabase credentials:
```env
PORT=3000
SUPABASE_URL=your_project_url_here
SUPABASE_KEY=your_anon_key_here
```
4. Start the server: `node server.js`

---

## 🏗️ How the Code Works (The Architecture)

Our code is split into several files to keep it organized, just like a real company would do it!

* `server.js`: The "Boss". It starts the server, accepts incoming requests, and routes them to the correct department (auth or tasks).
* `supabase.js`: Sets up our main connection to Supabase.
* `middleware/auth.js`: The **Bouncer**. Before a user can access their tasks, this function checks their headers for a "VIP wristband" (a Token). If the token is real, it creates a special, personalized connection to Supabase (`request.supabase`) so the database knows exactly who is making the request. This is what makes our Row-Level Security work!
* `routes/auth.js`: Handles user Signup and Login.
* `routes/tasks.js`: Handles all the CRUD operations (Create, Read, Update, Delete) for tasks. It runs everything through the Bouncer first.

---

## 🧪 How to Validate (Test) the API

Open a new terminal window and run these `curl` commands to test your API!

### 1. Sign Up a New User
```bash
curl -X POST http://localhost:3000/auth/signup \
-H "Content-Type: application/json" \
-d '{"email": "mytest@example.com", "password": "SuperSecretPassword123"}'
```

### 2. Log In (To get your Token!)
```bash
curl -X POST http://localhost:3000/auth/login \
-H "Content-Type: application/json" \
-d '{"email": "mytest@example.com", "password": "SuperSecretPassword123"}'
```
*Copy the giant `"token"` from the response for the next steps!*

### 3. Create a Task
*(Replace `YOUR_TOKEN` with the token you just copied)*
```bash
curl -X POST http://localhost:3000/tasks \
-H "Content-Type: application/json" \
-H "Authorization: Bearer YOUR_TOKEN" \
-d '{"title": "Learn Node", "description": "It is going great!"}'
```

### 4. Get All Tasks
```bash
curl -X GET http://localhost:3000/tasks \
-H "Authorization: Bearer YOUR_TOKEN"
```

### 5. Mark a Task as Complete (Update)
*(Replace `YOUR_TASK_ID` with the id from step 3 or 4)*
```bash
curl -X PUT http://localhost:3000/tasks/YOUR_TASK_ID \
-H "Content-Type: application/json" \
-H "Authorization: Bearer YOUR_TOKEN" \
-d '{"is_complete": true}'
```

### 6. Delete all Completed Tasks (The New Feature!)
```bash
curl -X DELETE http://localhost:3000/tasks/completed \
-H "Authorization: Bearer YOUR_TOKEN"
```

### 7. Delete a Single Task
```bash
curl -X DELETE http://localhost:3000/tasks/YOUR_TASK_ID \
-H "Authorization: Bearer YOUR_TOKEN"
```
