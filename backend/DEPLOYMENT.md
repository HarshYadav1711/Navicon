# Deployment Guide - Render

## Prerequisites

1. Render account (free tier)
2. Supabase project with database set up
3. Database migrations run

## Steps

### 1. Set up Supabase Database

1. Create a new Supabase project
2. Run the SQL migrations from `database/migrations/`:
   - `001_create_tasks_table.sql`
   - `002_create_task_history_table.sql`
3. Copy your Supabase URL and anon key

### 2. Deploy to Render

1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Connect your Git repository
4. Configure the service:
   - **Name**: `smart-site-task-manager-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free

### 3. Environment Variables

Add these environment variables in Render dashboard:

- `NODE_ENV`: `production`
- `PORT`: `10000` (or leave empty, Render will auto-assign)
- `SUPABASE_URL`: Your Supabase project URL
- `SUPABASE_KEY`: Your Supabase anon key

### 4. Deploy

Click "Create Web Service" and wait for deployment to complete.

### 5. Verify

Once deployed, test the health endpoint:
```
GET https://your-service-name.onrender.com/health
```

## Notes

- Free tier services spin down after 15 minutes of inactivity
- First request after spin-down may take 30-60 seconds
- Consider upgrading to paid tier for production use

