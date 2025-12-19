# Environment Variables Setup

Create a `.env` file in the `backend` directory with the following variables:

```env
# Database Configuration
DATABASE_URL=your_supabase_connection_string
SUPABASE_URL=your_supabase_project_url
SUPABASE_KEY=your_supabase_anon_key

# Server Configuration
PORT=3000
NODE_ENV=development
```

## How to get Supabase credentials:

1. Go to your Supabase project dashboard
2. Navigate to Settings → API
3. Copy:
   - **Project URL** → `SUPABASE_URL`
   - **anon/public key** → `SUPABASE_KEY`
4. Navigate to Settings → Database
5. Copy the connection string → `DATABASE_URL`

